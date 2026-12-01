// Cloudflare Pages Function: /api/uye  — Kuryetex üyelik (1. aşama: kayıt / giriş / hesabım)
// Depolama: KV "AYAR" (anahtar: "uye:<telefon>"). Gizli anahtar: UYE_GIZLI (yoksa KV'de kendiliğinden üretilir).
// POST {islem:"kayit", ad, tel, sifre, tur:"bireysel"|"isletme"|"restoran", eposta?, firma?, vkn?, vd?, adres?, ilce?, kvkk:true}
// POST {islem:"giris", tel, sifre}        -> {ok, token, uye}
// GET  /api/uye  (Authorization: Bearer <token>) -> {ok, uye}
// Bireysel üye kayıtla birlikte aktif olur; işletme/restoran başvuruları yönetici onayını bekler.
// Sadakat kuralları KV "uye_kural" anahtarında tutulur (yoksa aşağıdaki VARSAYILAN = canlıda çalışan mevcut kurallar).
// Ek işlemler: sifre_iste / sifre_yenile (e-posta ile), gonderi / gonderilerim (üye), admin_kural_oku / admin_kural_yaz / admin_log / admin_bugun / admin_gonderi_iptal / admin_red.
// Ortam değişkenleri (hepsi isteğe bağlı): RESEND_KEY, MAIL_FROM, ADMIN_MAIL, TG_TOKEN, TG_CHAT, UYE_GIZLI, YONETIM_SIFRE.

const TURLER = { bireysel: "Bireysel", isletme: "İşletme", restoran: "Restoran" };
const json = (o, status = 200) => new Response(JSON.stringify(o), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
const temiz = (s, n) => String(s || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const enc = new TextEncoder();
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

function telNorm(t) {
  const s = String(t || "").trim();
  let d = s.replace(/\D/g, "");
  const yurtdisi = /^(\+|00)/.test(s);
  if (s.startsWith("00")) d = d.slice(2);
  if (yurtdisi && !d.startsWith("90")) return /^[1-9]\d{7,14}$/.test(d) ? d : "";   // uluslararası: ülke kodu + numara
  if (d.startsWith("90") && d.length === 12) d = d.slice(2);
  if (d.startsWith("0")) d = d.slice(1);
  return /^5\d{9}$/.test(d) ? "90" + d : "";
}
function telGoster(t) { return /^90\d{10}$/.test(t) ? "0" + t.slice(2) : "+" + t; }
const EPOSTA_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
const hex = buf => [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, "0")).join("");
async function sha256(t) { return hex(await crypto.subtle.digest("SHA-256", enc.encode(t))); }
async function sinirDolu(env, anahtar, max) { return +(await env.AYAR.get("rl:" + anahtar) || 0) >= max; }
async function sinirArtir(env, anahtar, ttl) {
  const k = "rl:" + anahtar; const n = +(await env.AYAR.get(k) || 0);
  await env.AYAR.put(k, String(n + 1), { expirationTtl: Math.max(60, ttl) });
}
async function hashle(sifre, tuz) {
  const k = await crypto.subtle.importKey("raw", enc.encode(sifre), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(tuz), iterations: 100000 }, k, 256);
  return b64(bits);
}
async function gizliAl(env) {
  if (env.UYE_GIZLI) return env.UYE_GIZLI;
  let g = await env.AYAR.get("uye_gizli");
  if (!g) { g = crypto.randomUUID() + crypto.randomUUID(); await env.AYAR.put("uye_gizli", g); }
  return g;
}
async function imza(env, veri) {
  const gizli = await gizliAl(env);
  const k = await crypto.subtle.importKey("raw", enc.encode(gizli), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64(await crypto.subtle.sign("HMAC", k, enc.encode(veri)));
}
async function tokenVer(env, tel) {
  const veri = tel + "." + (Date.now() + 90 * 864e5);
  return veri + "." + await imza(env, veri);
}
async function tokenCoz(env, tok) {
  const p = String(tok || "").split(".");
  if (p.length !== 3) return "";
  const veri = p[0] + "." + p[1];
  if (+p[1] < Date.now()) return "";
  return (await imza(env, veri)) === p[2] ? p[0] : "";
}
// ---- Sadakat kuralları (KV: uye_kural, yönetici panelinden değişir) ----
// Günlük kademe: aynı gün içindeki gönderi sırasına göre indirim; gece yarısı (İstanbul saati) sıfırlanır.
// Bireysel, işletme ve restoran için aynı kural. İşletme/restoran indirimi yönetici onayından sonra başlar.
const VARSAYILAN = {
  gunluk: [[2, 10], [10, 15], [20, 20], [30, 25]],   // [günün kaçıncı gönderisinden itibaren, indirim %]
  tavan: 25,                                         // en yüksek indirim
  bireyselOtomatik: true,                            // bireysel hesap kayıtla birlikte aktif
  minAra: 1,                                         // iki sayım arası en az (dakika); daha sık kayıt sayaca eklenmez
  saatlikMax: 20,                                    // bir saatte sayaca eklenen en fazla gönderi
  iptalDk: 15                                        // müşterinin kendi gönderisini iptal edebileceği süre (dakika)
};
function kuralTemizle(k) {
  const v = JSON.parse(JSON.stringify(VARSAYILAN));
  const n = (x, a, b, d) => { x = Math.round(+x); return isFinite(x) ? Math.max(a, Math.min(b, x)) : d; };
  if (k && Array.isArray(k.gunluk) && k.gunluk.length) {
    v.gunluk = k.gunluk.slice(0, 8).map(r => [n(r[0], 1, 500, 2), n(r[1], 0, 50, 0)]).sort((a, b) => a[0] - b[0]);
  }
  if (k && k.tavan != null) v.tavan = n(k.tavan, 0, 50, 25);
  if (k && typeof k.bireyselOtomatik === "boolean") v.bireyselOtomatik = k.bireyselOtomatik;
  if (k && k.minAra != null) v.minAra = n(k.minAra, 0, 60, 1);
  if (k && k.saatlikMax != null) v.saatlikMax = n(k.saatlikMax, 1, 500, 20);
  if (k && k.iptalDk != null) v.iptalDk = n(k.iptalDk, 0, 240, 15);
  return v;
}
async function kuralAl(env) {
  try { return kuralTemizle(JSON.parse(await env.AYAR.get("uye_kural") || "null")); } catch (e) { return kuralTemizle(null); }
}
// sira: günün kaçıncı gönderisi (1 = ilk)
function kademe(k, sira) { let o = 0; for (const [m, p] of k.gunluk) if (sira >= m) o = p; return Math.min(o, k.tavan); }
const gunKey = () => new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);   // İstanbul (UTC+3) günü
function gunDevir(u) { const g = gunKey(); if (u.gun !== g) { u.gun = g; u.gunSay = 0; } return u; }
// Bireysel hesap kayıtla aktiftir; işletme/restoran yönetici onayı bekler.
function durumEtkin(u, k) { return u.tur === "bireysel" && k.bireyselOtomatik && u.durum !== "red" ? "onayli" : u.durum; }
function disaAc(u, k) {
  gunDevir(u);
  const bugun = u.gunSay || 0, durum = durumEtkin(u, k), sira = bugun + 1;
  let oran = 0;
  if (durum === "onayli") oran = Math.min(k.tavan, Math.max(kademe(k, sira), u.oran || 0));   // elle verilen oran varsa büyük olan
  let sonraki = null;
  for (const [m, p] of k.gunluk) if (m > sira && Math.min(p, k.tavan) > oran) { sonraki = { kalan: m - sira, oran: Math.min(p, k.tavan) }; break; }
  return { ad: u.ad, tel: u.tel, telG: telGoster(u.tel), tur: u.tur, turAd: TURLER[u.tur], firma: u.firma || "", durum,
    oran, bugun, sira, sonraki, toplam: u.toplam || 0, kayit: u.kayit, gunluk: k.gunluk, tavan: k.tavan, iptalDk: k.iptalDk, sinirsiz: !!u.sinirsiz, dogrulanmadi: u.dogrulandi === false };
}
const gonKey = tel => "gon:" + tel;
const gunListeKey = g => "gonler:" + g;

// ---- E-posta (Resend) ve yönetici bildirimi ----
async function posta(env, to, konu, html) {
  if (!env.RESEND_KEY) return { ok: false, yok: true };
  try {
    const r = await fetch("https://api.resend.com/emails", { method: "POST",
      headers: { Authorization: "Bearer " + env.RESEND_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.MAIL_FROM || "Kuryetex <info@kuryetex.com.tr>", to: [to], subject: konu, html, reply_to: "info@kuryetex.com.tr" }) });
    if (!r.ok) await hataLogla(env, "posta " + r.status);
    return { ok: r.ok };
  } catch (e) { await hataLogla(env, "posta " + String(e).slice(0, 80)); return { ok: false }; }
}
async function hataLogla(env, m) {
  try {
    const l = JSON.parse(await env.AYAR.get("uye_hatalar") || "[]");
    l.unshift({ t: new Date().toISOString(), m }); await env.AYAR.put("uye_hatalar", JSON.stringify(l.slice(0, 50)));
  } catch (e) {}
}
async function yoneticiyeBildir(env, metin) {
  const isler = [];
  if (env.TG_TOKEN && env.TG_CHAT) isler.push(fetch("https://api.telegram.org/bot" + env.TG_TOKEN + "/sendMessage", { method: "POST",
    headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: env.TG_CHAT, text: metin }) }).catch(e => hataLogla(env, "telegram")));
  if (env.ADMIN_MAIL) isler.push(posta(env, env.ADMIN_MAIL, "Kuryetex: " + metin.split("\n")[0], "<pre style='font:15px/1.5 Arial'>" + metin.replace(/[<>&]/g, "") + "</pre>"));
  await Promise.all(isler);
}
const SARMAL = (baslik, govde) => '<div style="font:16px/1.55 Arial,sans-serif;max-width:520px;margin:auto;color:#14293f"><div style="background:#16314b;padding:16px 20px;border-radius:14px 14px 0 0;color:#fff;font-size:22px;font-weight:800;font-style:italic">Kurye<span style="color:#ff7a1a">TEX</span></div><div style="border:1px solid #e3e8ee;border-top:0;padding:20px;border-radius:0 0 14px 14px"><h2 style="margin:0 0 10px;font-size:19px">' + baslik + '</h2>' + govde + '<p style="color:#5a6b7c;font-size:13px;margin-top:20px">Kuryetex · 0551 531 52 34 · info@kuryetex.com.tr</p></div></div>';
function hosgeldinMail(u, kuralMetin) {
  const aktif = u.tur === "bireysel";
  const g = aktif
    ? "<p>Hesabınız aktif. Giriş yapıp fiyat hesaplayabilir, gönderi geçmişinizi ve avantajlarınızı hesabınızdan görebilirsiniz. " + kuralMetin + "</p>"
    : "<p>" + (u.tur === "restoran" ? "Restoran" : "İşletme") + " üyelik başvurunuzu aldık. İnceledikten sonra size bilgi vereceğiz; onaydan sonra avantajlarınız hesabınızda aktif olur.</p>";
  return SARMAL("Kuryetex ailesine hoş geldiniz, " + u.ad.replace(/[<>&]/g, ""), g + '<p><a href="https://kuryetex.com.tr/fiyatlar/#hesapla" style="background:#ff7a1a;color:#fff;padding:12px 18px;border-radius:10px;text-decoration:none;font-weight:700">Fiyat hesapla</a></p>');
}
function kuralMetin(k) { return "Aynı gün içindeki 2. gönderinizden itibaren indirim başlar ve gönderi sayınız arttıkça yükselir (en fazla %" + k.tavan + "). Sayaç her gece sıfırlanır."; }

// ---- Yönetim paneli işlemleri (şifre: YONETIM_SIFRE) ----
async function logla(env, islem, tel) {
  try {
    const l = JSON.parse(await env.AYAR.get("uye_log") || "[]");
    l.unshift({ t: new Date().toISOString(), islem, tel: tel || "" }); await env.AYAR.put("uye_log", JSON.stringify(l.slice(0, 200)));
  } catch (e) {}
}
async function yonetim(env, b) {
  if (!env.YONETIM_SIFRE || String(b.sifre || "") !== String(env.YONETIM_SIFRE)) {
    await new Promise(r => setTimeout(r, 800));
    return json({ ok: false, hata: "Şifre yanlış." }, 401);
  }
  const k = await kuralAl(env);
  if (b.islem === "admin_kural_oku") return json({ ok: true, kural: k, servis: { eposta: !!env.RESEND_KEY, telegram: !!(env.TG_TOKEN && env.TG_CHAT), yoneticiEposta: !!env.ADMIN_MAIL } });
  if (b.islem === "admin_kural_yaz") {
    const y = kuralTemizle(b.kural);
    await env.AYAR.put("uye_kural", JSON.stringify(y)); await logla(env, "kural_yaz", "");
    return json({ ok: true, kural: y });
  }
  if (b.islem === "admin_log") return json({ ok: true, log: JSON.parse(await env.AYAR.get("uye_log") || "[]"), hatalar: JSON.parse(await env.AYAR.get("uye_hatalar") || "[]") });
  const liste = JSON.parse(await env.AYAR.get("uyeler") || "[]");
  if (b.islem === "admin_liste") {
    const uyeler = [], tels = liste.slice(0, 1000);
    for (let i = 0; i < tels.length; i += 40) {
      const grup = await Promise.all(tels.slice(i, i + 40).map(t => env.AYAR.get("uye:" + t)));
      for (const g of grup) { const u = JSON.parse(g || "null");
        if (u) uyeler.push(Object.assign(disaAc(u, k), { eposta: u.eposta || "", ilce: u.ilce || "", vkn: u.vkn || "", vd: u.vd || "", adres: u.adres || "", hacim: u.hacim || "", odeme: u.odeme || "", ticari: !!u.ticari, elleOran: u.oran || 0 })); }
    }
    return json({ ok: true, uyeler });
  }
  if (b.islem === "admin_bugun") {
    const g = /^\d{4}-\d{2}-\d{2}$/.test(b.gun || "") ? b.gun : gunKey();
    return json({ ok: true, gun: g, gonderiler: JSON.parse(await env.AYAR.get(gunListeKey(g)) || "[]") });
  }
  const tel = String(b.tel || "").replace(/\D/g, "");
  const anahtar = "uye:" + tel;
  const u = JSON.parse(await env.AYAR.get(anahtar) || "null");
  if (!u) return json({ ok: false, hata: "Üye bulunamadı." });
  gunDevir(u);
  if (b.islem === "admin_onay") u.durum = b.on === false ? "bekliyor" : "onayli";
  else if (b.islem === "admin_red") u.durum = "red";
  else if (b.islem === "admin_sinirsiz") u.sinirsiz = b.on !== false;
  else if (b.islem === "admin_gonderi") {          // telefonla gelen işler için bugünkü sayıyı elle düzelt
    const n = Math.max(-5, Math.min(20, Math.round(+b.adet) || 1));
    u.gunSay = Math.max(0, (u.gunSay || 0) + n); u.toplam = Math.max(0, (u.toplam || 0) + n);
  } else if (b.islem === "admin_gonderi_iptal") {
    const id = String(b.id || "");
    const l = JSON.parse(await env.AYAR.get(gonKey(tel)) || "[]");
    const x = l.find(o => o.id === id);
    if (!x) return json({ ok: false, hata: "Gönderi bulunamadı." });
    if (!x.iptal) {
      x.iptal = true;
      if (!x.sayilmadi && x.gun === u.gun) u.gunSay = Math.max(0, (u.gunSay || 0) - 1);
      if (!x.sayilmadi) u.toplam = Math.max(0, (u.toplam || 0) - 1);
      await env.AYAR.put(gonKey(tel), JSON.stringify(l));
      const gl = JSON.parse(await env.AYAR.get(gunListeKey(x.gun)) || "[]");
      const y = gl.find(o => o.id === id); if (y) { y.iptal = true; await env.AYAR.put(gunListeKey(x.gun), JSON.stringify(gl), { expirationTtl: 86400 * 120 }); }
    }
  } else if (b.islem === "admin_sifre_sifirla") {
    const AL = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ", RK = "23456789";
    const r = crypto.getRandomValues(new Uint8Array(8));
    let g = ""; for (let i = 0; i < 5; i++) g += AL[r[i] % AL.length];
    g += RK[r[5] % RK.length] + RK[r[6] % RK.length] + RK[r[7] % RK.length];
    u.tuz = crypto.randomUUID(); u.hash = await hashle(g, u.tuz); u.gecici = true; u.sifreDeg = new Date().toISOString();
    await env.AYAR.put(anahtar, JSON.stringify(u));
    await logla(env, "sifre_sifirla", tel);
    return json({ ok: true, gecici: g, uye: Object.assign(disaAc(u, k), { elleOran: u.oran || 0 }) });
  } else if (b.islem === "admin_oran") u.oran = Math.max(0, Math.min(50, Math.round(+b.oran) || 0));
  else if (b.islem === "admin_sil") {
    await env.AYAR.delete(anahtar);
    await env.AYAR.delete(gonKey(tel));
    if (u.eposta) await env.AYAR.delete("uyeep:" + String(u.eposta).toLowerCase());
    await env.AYAR.put("uyeler", JSON.stringify(liste.filter(x => x !== tel)));
    await logla(env, "sil", tel);
    return json({ ok: true, silindi: true });
  } else return json({ ok: false, hata: "Bilinmeyen işlem." });
  await env.AYAR.put(anahtar, JSON.stringify(u));
  await logla(env, b.islem, tel);
  return json({ ok: true, uye: Object.assign(disaAc(u, k), { elleOran: u.oran || 0 }) });
}

// ---- Üyenin gönderileri: "Gönder" düğmesine basıldığında kaydedilir; iptali yönetici panelden düşer ----
async function gonderiKaydet(env, b) {
  const tel = await tokenCoz(env, b.token);
  if (!tel) return json({ ok: false, hata: "Oturum süresi doldu, tekrar giriş yapın." }, 401);
  const anahtar = "uye:" + tel;
  const u = JSON.parse(await env.AYAR.get(anahtar) || "null");
  if (!u) return json({ ok: false, hata: "Üyelik bulunamadı." }, 404);
  const k = await kuralAl(env);
  gunDevir(u);
  const hizmet = temiz(b.hizmet, 60), rota = temiz(b.rota, 200), fiyat = temiz(b.fiyat, 30);
  const l = JSON.parse(await env.AYAR.get(gonKey(tel)) || "[]");
  // Aynı gönderi için düğmeye tekrar basılırsa (10 dk içinde, aynı hizmet/rota/fiyat) ikinci kez sayma
  const son = l[0];
  if (son && !son.iptal && son.hizmet === hizmet && son.rota === rota && son.fiyat === fiyat && Date.now() - Date.parse(son.t) < 600000)
    return json({ ok: true, tekrar: true, uye: disaAc(u, k) });
  if (l.length && Date.now() - Date.parse(l[0].t) < 5000) return json({ ok: true, tekrar: true, uye: disaAc(u, k) });
  const once = disaAc(u, k);
  const x = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t: new Date(Date.now()).toISOString(), gun: u.gun,
    sira: once.sira, oran: once.oran, hizmet, rota, fiyat };
  // Kötüye kullanım sınırı: çok sık ya da saatte çok fazla kayıt sayaca eklenmez (listeye "sayılmadı" olarak düşer)
  if (!u.sinirsiz) {
    const sayilan = l.filter(o => !o.iptal && !o.sayilmadi);
    const sonS = sayilan[0], simdi = Date.now();
    const saatte = sayilan.filter(o => simdi - Date.parse(o.t) < 36e5).length;
    if ((sonS && simdi - Date.parse(sonS.t) < k.minAra * 6e4) || saatte >= k.saatlikMax || (u.gunSay || 0) >= 300) x.sayilmadi = true;
  }
  l.unshift(x);
  if (!x.sayilmadi) { u.gunSay = (u.gunSay || 0) + 1; u.toplam = (u.toplam || 0) + 1; }
  await env.AYAR.put(gonKey(tel), JSON.stringify(l.slice(0, 200)));
  await env.AYAR.put(anahtar, JSON.stringify(u));
  const gl = JSON.parse(await env.AYAR.get(gunListeKey(u.gun)) || "[]");
  gl.unshift(Object.assign({ tel, ad: u.ad, firma: u.firma || "", tur: u.tur }, x));
  await env.AYAR.put(gunListeKey(u.gun), JSON.stringify(gl.slice(0, 2000)), { expirationTtl: 86400 * 120 });
  return json({ ok: true, gonderi: x, uye: disaAc(u, k) });
}
async function gonderiIptal(env, b) {
  const tel = await tokenCoz(env, b.token);
  if (!tel) return json({ ok: false, hata: "Oturum süresi doldu, tekrar giriş yapın." }, 401);
  const u = JSON.parse(await env.AYAR.get("uye:" + tel) || "null");
  if (!u) return json({ ok: false, hata: "Üyelik bulunamadı." }, 404);
  const k = await kuralAl(env); gunDevir(u);
  const l = JSON.parse(await env.AYAR.get(gonKey(tel)) || "[]");
  const x = l.find(o => o.id === String(b.id || ""));
  if (!x) return json({ ok: false, hata: "Gönderi bulunamadı." });
  if (x.iptal) return json({ ok: true, uye: disaAc(u, k) });
  if (Date.now() - Date.parse(x.t) > k.iptalDk * 6e4 || x.gun !== u.gun)
    return json({ ok: false, hata: "Bu gönderi artık buradan iptal edilemez. İptal için WhatsApp'tan yazın." });
  x.iptal = true; x.musteriIptal = true;
  if (!x.sayilmadi) { u.gunSay = Math.max(0, (u.gunSay || 0) - 1); u.toplam = Math.max(0, (u.toplam || 0) - 1); }
  await env.AYAR.put(gonKey(tel), JSON.stringify(l));
  await env.AYAR.put("uye:" + tel, JSON.stringify(u));
  const gl = JSON.parse(await env.AYAR.get(gunListeKey(x.gun)) || "[]");
  const y = gl.find(o => o.id === x.id); if (y) { y.iptal = true; y.musteriIptal = true; await env.AYAR.put(gunListeKey(x.gun), JSON.stringify(gl), { expirationTtl: 86400 * 120 }); }
  return json({ ok: true, uye: disaAc(u, k) });
}
async function gonderilerim(env, b) {
  const tel = await tokenCoz(env, b.token);
  if (!tel) return json({ ok: false, hata: "Oturum süresi doldu, tekrar giriş yapın." }, 401);
  const u = JSON.parse(await env.AYAR.get("uye:" + tel) || "null");
  if (!u) return json({ ok: false, hata: "Üyelik bulunamadı." }, 404);
  const l = JSON.parse(await env.AYAR.get(gonKey(tel)) || "[]");
  return json({ ok: true, uye: disaAc(u, await kuralAl(env)), gonderiler: l.slice(0, 100) });
}

export async function onRequestGet({ request, env }) {
  if (!env.AYAR) return json({ ok: false, hata: "Üyelik sistemi şu an kapalı." });
  const tel = await tokenCoz(env, (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, ""));
  if (!tel) return json({ ok: false, hata: "Oturum süresi doldu, tekrar giriş yapın." }, 401);
  const u = JSON.parse(await env.AYAR.get("uye:" + tel) || "null");
  if (!u) return json({ ok: false, hata: "Üyelik bulunamadı." }, 404);
  return json({ ok: true, uye: disaAc(u, await kuralAl(env)) });
}

const SIFRE_HATA = "Şifre en az 8 karakter olmalı ve en az bir harf ile bir rakam içermeli.";
const sifreUygun = s => s.length >= 8 && s.length <= 64 && /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(s) && /\d/.test(s);
const WA_YEDEK = "https://wa.me/905515315234?text=Merhaba%2C%20%C3%BCyelik%20%C5%9Fifremi%20yenileyemiyorum.";

async function sifreIste(env, request, b, waitUntil) {
  if (!env.RESEND_KEY) return json({ ok: false, hata: "Şifre yenileme e-postası şu an gönderilemiyor. WhatsApp destek hattımızdan yardım alabilirsiniz.", wa: WA_YEDEK });
  const ip = request.headers.get("CF-Connecting-IP") || "x";
  if (await sinirDolu(env, "sifre:" + ip, 6)) return json({ ok: false, hata: "Çok fazla deneme yapıldı. Lütfen bir saat sonra tekrar deneyin veya WhatsApp'tan yazın.", wa: WA_YEDEK });
  await sinirArtir(env, "sifre:" + ip, 3600);
  const gir = String(b.tel || "").trim();
  let tel = "";
  if (gir.includes("@")) tel = await env.AYAR.get("uyeep:" + gir.toLowerCase()) || ""; else tel = telNorm(gir);
  const GENEL = { ok: true, mesaj: "Eğer bu bilgilerle eşleşen bir hesap ve kayıtlı e-posta varsa, 6 haneli bir kod gönderilecektir. Gelen kutunuzu ve spam/gereksiz klasörünüzü kontrol edin." };
  if (!tel) return json(GENEL);
  const u = JSON.parse(await env.AYAR.get("uye:" + tel) || "null");
  if (!u || !EPOSTA_RE.test(u.eposta || "")) return json(GENEL);
  if (await sinirDolu(env, "sifreH:" + tel, 3)) return json(GENEL);
  await sinirArtir(env, "sifreH:" + tel, 3600);
  const kod = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0");
  await env.AYAR.put("resetk:" + tel, JSON.stringify({ h: await sha256(kod + ":" + tel), d: 0 }), { expirationTtl: 600 });
  const s = await posta(env, u.eposta, "Kuryetex şifre yenileme kodunuz: " + kod,
    SARMAL("Şifre yenileme kodunuz", '<p>Şifre yenileme talebi aldık. Sitedeki ekrana aşağıdaki kodu yazın. Kod 10 dakika geçerlidir.</p><p style="font-size:34px;letter-spacing:8px;font-weight:800;margin:14px 0;color:#16314b">' + kod + '</p><p style="color:#5a6b7c;font-size:14px">Bu talebi siz yapmadıysanız bu e-postayı yok sayabilirsiniz. Kodu kimseyle paylaşmayın.</p>'));
  if (!s.ok) return json({ ok: false, hata: "E-posta şu an gönderilemedi. Birkaç dakika sonra tekrar deneyin veya WhatsApp'tan yazın.", wa: WA_YEDEK });
  return json(GENEL);
}
async function sifreYenile(env, b) {
  const sifre = String(b.sifre || "");
  if (!sifreUygun(sifre)) return json({ ok: false, hata: SIFRE_HATA });
  let kj = "", tel = "";
  if (b.kod) {
    const gir = String(b.tel || "").trim();
    tel = gir.includes("@") ? (await env.AYAR.get("uyeep:" + gir.toLowerCase()) || "") : telNorm(gir);
    kj = "resetk:" + tel;
    const kay = tel ? JSON.parse(await env.AYAR.get(kj) || "null") : null;
    const YANLIS = { ok: false, hata: "Kod hatalı ya da süresi dolmuş. Yeni kod isteyin." };
    if (!kay) return json(YANLIS);
    if (kay.d >= 5) { await env.AYAR.delete(kj); return json({ ok: false, hata: "Çok fazla hatalı deneme. Yeni kod isteyin." }); }
    if (kay.h !== await sha256(String(b.kod).trim() + ":" + tel)) {
      kay.d++; await env.AYAR.put(kj, JSON.stringify(kay), { expirationTtl: 600 });
      return json({ ok: false, hata: "Kod hatalı. Kalan deneme: " + (5 - kay.d) + "." });
    }
  } else {
    kj = "reset:" + await sha256(String(b.jeton || ""));
    tel = await env.AYAR.get(kj);
    if (!tel) return json({ ok: false, hata: "Bağlantının süresi dolmuş ya da daha önce kullanılmış. Yeni kod isteyin." });
  }
  const u = JSON.parse(await env.AYAR.get("uye:" + tel) || "null");
  if (!u) return json({ ok: false, hata: "Hesap bulunamadı." });
  await env.AYAR.delete(kj);
  u.tuz = crypto.randomUUID(); u.hash = await hashle(sifre, u.tuz); u.sifreDeg = new Date().toISOString(); delete u.gecici;
  await env.AYAR.put("uye:" + tel, JSON.stringify(u));
  return json({ ok: true, token: await tokenVer(env, tel), uye: disaAc(u, await kuralAl(env)) });
}

const MASKE = ep => { const [a, d] = String(ep).split("@"); return (a.slice(0, 2) + "***@" + (d || "")); };
async function kayitKodGonder(env, u) {
  const kod = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, "0");
  await env.AYAR.put("kayitk:" + u.tel, JSON.stringify({ h: await sha256(kod + ":" + u.tel), d: 0 }), { expirationTtl: 600 });
  return posta(env, u.eposta, "Kuryetex doğrulama kodunuz: " + kod,
    SARMAL("E-posta doğrulama kodunuz", '<p>Kuryetex üyeliğinizi tamamlamak için sitedeki ekrana aşağıdaki kodu yazın. Kod 10 dakika geçerlidir.</p><p style="font-size:34px;letter-spacing:8px;font-weight:800;margin:14px 0;color:#16314b">' + kod + '</p><p style="color:#5a6b7c;font-size:14px">Bu işlemi siz yapmadıysanız bu e-postayı yok sayabilirsiniz.</p>'));
}
async function kayitKodTekrar(env, b) {
  const tel = telNorm(String(b.tel || ""));
  const GENEL = { ok: true, mesaj: "Doğrulama kodu e-posta adresinize gönderildi." };
  const u = tel ? JSON.parse(await env.AYAR.get("uye:" + tel) || "null") : null;
  if (!u || u.dogrulandi !== false) return json(GENEL);
  if (await sinirDolu(env, "kodH:" + tel, 5)) return json({ ok: false, hata: "Çok fazla kod istendi. Bir saat sonra tekrar deneyin veya WhatsApp'tan yazın.", wa: WA_YEDEK });
  await sinirArtir(env, "kodH:" + tel, 3600);
  const s = await kayitKodGonder(env, u);
  if (!s.ok) return json({ ok: false, hata: "E-posta şu an gönderilemedi. Birkaç dakika sonra tekrar deneyin veya WhatsApp'tan yazın.", wa: WA_YEDEK });
  return json(GENEL);
}
async function kayitDogrula(env, b, bg) {
  const tel = telNorm(String(b.tel || ""));
  const YANLIS = { ok: false, hata: "Kod hatalı ya da süresi dolmuş. Yeni kod isteyin." };
  const u = tel ? JSON.parse(await env.AYAR.get("uye:" + tel) || "null") : null;
  if (!u || u.dogrulandi !== false) return json(YANLIS);
  const kj = "kayitk:" + tel, kay = JSON.parse(await env.AYAR.get(kj) || "null");
  if (!kay) return json(YANLIS);
  if (kay.d >= 5) { await env.AYAR.delete(kj); return json({ ok: false, hata: "Çok fazla hatalı deneme. Yeni kod isteyin." }); }
  if (kay.h !== await sha256(String(b.kod || "").trim() + ":" + tel)) {
    kay.d++; await env.AYAR.put(kj, JSON.stringify(kay), { expirationTtl: 600 });
    return json({ ok: false, hata: "Kod hatalı. Kalan deneme: " + (5 - kay.d) + "." });
  }
  await env.AYAR.delete(kj);
  u.dogrulandi = true; await env.AYAR.put("uye:" + tel, JSON.stringify(u));
  const kural = await kuralAl(env);
  bg(Promise.all([
    posta(env, u.eposta, "Kuryetex ailesine hoş geldiniz", hosgeldinMail(u, kuralMetin(kural))),
    yoneticiyeBildir(env, "Yeni üyelik: " + TURLER[u.tur] + "\n" + u.ad + (u.firma ? " · " + u.firma : "") + "\nTel: " + telGoster(tel) + "\nE-posta: " + u.eposta + "\nDurum: " + (u.durum === "onayli" ? "aktif" : "onay bekliyor") + (u.hacim ? "\nGönderi: " + u.hacim : ""))
  ]));
  return json({ ok: true, token: await tokenVer(env, tel), uye: disaAc(u, kural) });
}
async function sifreDegistir(env, b) {   // geçici şifreyle girmiş üye kendi şifresini belirler
  const sifre = String(b.sifre || "");
  if (!sifreUygun(sifre)) return json({ ok: false, hata: SIFRE_HATA });
  const tel = await tokenCoz(env, b.token);
  if (!tel) return json({ ok: false, hata: "Oturum süresi dolmuş. Lütfen yeniden giriş yapın." });
  const u = JSON.parse(await env.AYAR.get("uye:" + tel) || "null");
  if (!u) return json({ ok: false, hata: "Hesap bulunamadı." });
  u.tuz = crypto.randomUUID(); u.hash = await hashle(sifre, u.tuz); u.sifreDeg = new Date().toISOString(); delete u.gecici;
  await env.AYAR.put("uye:" + tel, JSON.stringify(u));
  return json({ ok: true, token: await tokenVer(env, tel), uye: disaAc(u, await kuralAl(env)) });
}

export async function onRequestPost({ request, env, waitUntil }) {
  if (!env.AYAR) return json({ ok: false, hata: "Üyelik sistemi şu an kapalı." });
  const bg = p => { try { waitUntil(p); } catch (e) {} };
  let b = {};
  try { b = await request.json(); } catch (e) {}
  if (String(b.islem || "").startsWith("admin_")) return yonetim(env, b);
  if (b.islem === "sifre_iste") return sifreIste(env, request, b, waitUntil);
  if (b.islem === "sifre_yenile") return sifreYenile(env, b);
  if (b.islem === "sifre_degistir") return sifreDegistir(env, b);
  if (b.islem === "kayit_kod_tekrar") return kayitKodTekrar(env, b);
  if (b.islem === "kayit_dogrula") return kayitDogrula(env, b, bg);
  if (b.islem === "gonderi") return gonderiKaydet(env, b);
  if (b.islem === "gonderilerim") return gonderilerim(env, b);
  if (b.islem === "gonderi_iptal") return gonderiIptal(env, b);
  const ip = request.headers.get("CF-Connecting-IP") || "x";
  const kural = await kuralAl(env);
  // Girişte telefon yerine e-posta da yazılabilir
  if (b.islem === "giris") {
    if (await sinirDolu(env, "giris:" + ip, 15)) return json({ ok: false, hata: "Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin." }, 429);
    if (String(b.tel || "").includes("@")) {
      const ep = String(b.tel).trim().toLowerCase();
      let t = await env.AYAR.get("uyeep:" + ep);
      if (!t) {
        const l = JSON.parse(await env.AYAR.get("uyeler") || "[]");
        for (const x of l.slice(0, 500)) { const u = JSON.parse(await env.AYAR.get("uye:" + x) || "null"); if (u && String(u.eposta || "").toLowerCase() === ep) { t = x; break; } }
      }
      if (!t) { await sinirArtir(env, "giris:" + ip, 900); await new Promise(r => setTimeout(r, 700)); return json({ ok: false, hata: "Telefon/e-posta veya şifre hatalı." }); }
      b.tel = t;
    }
  }
  const tel = telNorm(b.tel);
  const sifre = String(b.sifre || "");
  if (!tel) return json({ ok: false, hata: "Geçerli bir telefon yazın: 05xx xxx xx xx, +90 5xx… ya da ülke kodlu uluslararası numara (+49 …)." });
  if (b.islem === "giris" ? (sifre.length < 1 || sifre.length > 64) : !sifreUygun(sifre)) return json({ ok: false, hata: b.islem === "giris" ? "Şifrenizi yazın." : SIFRE_HATA });
  const anahtar = "uye:" + tel;

  if (b.islem === "kayit") {
    if (await sinirDolu(env, "kayit:" + ip, 8)) return json({ ok: false, hata: "Çok fazla kayıt denemesi yapıldı. Bir saat sonra tekrar deneyin." }, 429);
    await sinirArtir(env, "kayit:" + ip, 3600);
    const tur = TURLER[b.tur] ? b.tur : "";
    const ad = temiz(b.ad, 60);
    if (!ad) return json({ ok: false, hata: "Ad soyad gerekli." });
    if (!tur) return json({ ok: false, hata: "Üyelik türünü seçin." });
    if (!b.kvkk) return json({ ok: false, hata: "KVKK onayı gerekli." });
    const ep = temiz(b.eposta, 80).toLowerCase();
    if (!EPOSTA_RE.test(ep)) return json({ ok: false, hata: "Geçerli bir e-posta adresi yazın. Giriş ve şifre yenileme işlemlerinde kullanılır." });
    if (tur !== "bireysel" && !temiz(b.firma, 80)) return json({ ok: false, hata: "Firma / işletme adı gerekli." });
    if (b.sifre2 !== undefined && String(b.sifre2) !== sifre) return json({ ok: false, hata: "Şifreler eşleşmiyor." });
    // Doğrulanmamış eski kayıt (yanlış e-posta vb.) aynı telefonla yeniden kayıtta silinir
    const eski = JSON.parse(await env.AYAR.get(anahtar) || "null");
    if (eski && eski.dogrulandi !== false) return json({ ok: false, hata: "Bu numarayla zaten üyelik var. Giriş yapın." });
    if (eski) { await env.AYAR.delete(anahtar); if (eski.eposta) await env.AYAR.delete("uyeep:" + String(eski.eposta).toLowerCase()); }
    const epTel = await env.AYAR.get("uyeep:" + ep);
    if (epTel) {
      const eu = JSON.parse(await env.AYAR.get("uye:" + epTel) || "null");
      if (eu && eu.dogrulandi !== false) return json({ ok: false, hata: "Bu e-postayla zaten üyelik var. Giriş yapın." });
      if (eu) { await env.AYAR.delete("uye:" + epTel); }
      await env.AYAR.delete("uyeep:" + ep);
    }
    const tuz = crypto.randomUUID();
    const u = {
      tel, ad, tur, durum: tur === "bireysel" && kural.bireyselOtomatik ? "onayli" : "bekliyor", kayit: new Date().toISOString(),
      eposta: ep, firma: temiz(b.firma, 80), vkn: temiz(b.vkn, 20), vd: temiz(b.vd, 50), ticari: !!b.ticari,
      adres: temiz(b.adres, 200), ilce: temiz(b.ilce, 40), hacim: temiz(b.hacim, 40), odeme: temiz(b.odeme, 40),
      tuz, hash: await hashle(sifre, tuz), toplam: 0, gun: "", gunSay: 0, oran: 0, dogrulandi: false
    };
    await env.AYAR.put(anahtar, JSON.stringify(u));
    await env.AYAR.put("uyeep:" + ep, tel);
    // Yönetim paneli için üye listesi (yalnızca telefon numaraları)
    try {
      const l = JSON.parse(await env.AYAR.get("uyeler") || "[]");
      if (!l.includes(tel)) { l.unshift(tel); await env.AYAR.put("uyeler", JSON.stringify(l.slice(0, 5000))); }
    } catch (e) {}
    const sk = await kayitKodGonder(env, u);
    if (!sk.ok) await hataLogla(env, "kayit_kod_eposta");
    return json({ ok: true, dogrula: true, tel, eposta: MASKE(ep), mailGitti: !!sk.ok });
  }

  if (b.islem === "giris") {
    const u = JSON.parse(await env.AYAR.get(anahtar) || "null");
    if (!u || (await hashle(sifre, u.tuz)) !== u.hash) {
      await sinirArtir(env, "giris:" + ip, 900);
      await new Promise(r => setTimeout(r, 700));
      return json({ ok: false, hata: "Telefon/e-posta veya şifre hatalı." });
    }
    if (u.dogrulandi === false) {
      if (!(await sinirDolu(env, "kodH:" + tel, 5))) { await sinirArtir(env, "kodH:" + tel, 3600); await kayitKodGonder(env, u); }
      return json({ ok: false, dogrula: true, tel, eposta: MASKE(u.eposta), hata: "E-posta adresiniz henüz doğrulanmadı. Size yeni bir kod gönderdik." });
    }
    return json({ ok: true, token: await tokenVer(env, tel), uye: disaAc(u, kural), gecici: !!u.gecici });
  }
  return json({ ok: false, hata: "Bilinmeyen işlem." });
}
