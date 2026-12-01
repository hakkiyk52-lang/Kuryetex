// Cloudflare Pages Function: /api/analitik
// Yönetim panelindeki "Ziyaretçiler" bölümünün verisi. Şifre: YONETIM_SIFRE (herkese açık değildir).
// Veri, functions/_veri/analitik.json dosyasından gelir (GA4 özeti, düzenli yenilenir).
import veri from "../_veri/analitik.json";
const json = (o, status = 200) => new Response(JSON.stringify(o), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
export async function onRequestPost({ request, env }) {
  let b = {};
  try { b = await request.json(); } catch (e) {}
  if (!env.YONETIM_SIFRE) return json({ hata: "Kurulum eksik: YONETIM_SIFRE ayarlanmalı." }, 200);
  if (String(b.sifre || "") !== String(env.YONETIM_SIFRE)) {
    await new Promise(r => setTimeout(r, 800));
    return json({ hata: "Şifre yanlış." }, 401);
  }
  return json(veri);
}
