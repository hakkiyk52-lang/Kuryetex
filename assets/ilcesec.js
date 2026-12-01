var KXC=[["01","Adana"],["02","Adıyaman"],["03","Afyonkarahisar"],["04","Ağrı"],["05","Amasya"],["06","Ankara"],["07","Antalya"],["08","Artvin"],["09","Aydın"],["10","Balıkesir"],["11","Bilecik"],["12","Bingöl"],["13","Bitlis"],["14","Bolu"],["15","Burdur"],["16","Bursa"],["17","Çanakkale"],["18","Çankırı"],["19","Çorum"],["20","Denizli"],["21","Diyarbakır"],["22","Edirne"],["23","Elazığ"],["24","Erzincan"],["25","Erzurum"],["26","Eskişehir"],["27","Gaziantep"],["28","Giresun"],["29","Gümüşhane"],["30","Hakkari"],["31","Hatay"],["32","Isparta"],["33","Mersin"],["35","İzmir"],["36","Kars"],["37","Kastamonu"],["38","Kayseri"],["39","Kırklareli"],["40","Kırşehir"],["42","Konya"],["43","Kütahya"],["44","Malatya"],["45","Manisa"],["46","Kahramanmaraş"],["47","Mardin"],["48","Muğla"],["49","Muş"],["50","Nevşehir"],["51","Niğde"],["52","Ordu"],["53","Rize"],["54","Sakarya"],["55","Samsun"],["56","Siirt"],["57","Sinop"],["58","Sivas"],["60","Tokat"],["61","Trabzon"],["62","Tunceli"],["63","Şanlıurfa"],["64","Uşak"],["65","Van"],["66","Yozgat"],["67","Zonguldak"],["68","Aksaray"],["69","Bayburt"],["70","Karaman"],["71","Kırıkkale"],["72","Batman"],["73","Şırnak"],["74","Bartın"],["75","Ardahan"],["76","Iğdır"],["77","Yalova"],["78","Karabük"],["79","Kilis"],["80","Osmaniye"],["81","Düzce"]];
window.__kxM={"Konum izni kapalı. Açmak için adres çubuğundaki 🔒 simgesine dokunup İzinler → Konum → İzin ver'i seçin ve sayfayı yenileyin. Dilerseniz ilçe ve mahallenizi listeden seçebilirsiniz.":["Location permission is off. Tap the 🔒 icon in the address bar, choose Permissions → Location → Allow, then reload the page. You can also pick your district and neighbourhood from the list.", "إذن الموقع مغلق. اضغط على رمز 🔒 في شريط العنوان واختر الأذونات ← الموقع ← السماح ثم أعد تحميل الصفحة. يمكنك أيضًا اختيار الحي من القائمة."],"Konum izni kapalı. Açmak için adres çubuğundaki \"aA\" simgesine dokunup Web Sitesi Ayarları → Konum → İzin Ver'i seçin ve sayfayı yenileyin. Konum Servisleri'nin de açık olması gerekir. Dilerseniz ilçe ve mahallenizi listeden seçebilirsiniz.":["Location permission is off. Tap \"aA\" in the address bar, choose Website Settings → Location → Allow, then reload. Location Services must also be on. You can also pick your district and neighbourhood from the list.", "إذن الموقع مغلق. اضغط على \"aA\" في شريط العنوان واختر إعدادات موقع الويب ← الموقع ← السماح ثم أعد التحميل. يجب تشغيل خدمات الموقع أيضًا. يمكنك أيضًا اختيار الحي من القائمة."],"Konum alınamadı (GPS kapalı ya da sinyal zayıf). Telefonunuzun konumunu açıp tekrar deneyin ya da mahallenizi listeden seçin.":["Couldn't get your location (GPS off or weak signal). Turn on location and try again, or pick your neighbourhood from the list.", "تعذر تحديد موقعك (نظام GPS مغلق أو الإشارة ضعيفة). شغّل الموقع وحاول مجددًا أو اختر الحي من القائمة."],"İlaç bilgisi (isteğe bağlı)":["Medicine info (optional)","معلومات الدواء (اختياري)"],"Sokak bilgisi aranıyor…":["Looking up street…","جارٍ البحث عن الشارع…"],"Sokak bulunamadı; isterseniz sokak ve kapı numarasını yazabilirsiniz.":["Street not found; you can type the street and door number.","لم يتم العثور على الشارع؛ يمكنك كتابة الشارع ورقم الباب."],"Sokak, bina ve kapı no (isteğe bağlı)": ["Street, building and door no (optional)", "الشارع والمبنى ورقم الباب (اختياري)"], "sokak ve kapı no (isteğe bağlı)": ["street and door no (optional)", "الشارع ورقم الباب (اختياري)"], "📍 Konumunuzdan bulundu. Bina ve kapı numarasını kontrol edip düzeltebilirsiniz.": ["📍 Found from your location. Please check the building and door number.", "📍 تم تحديده من موقعك. يرجى التحقق من رقم المبنى والباب."]};function kxT(x){var lg=(document.documentElement.lang||"tr").slice(0,2),m=window.__kxM[x];return lg==="tr"||!m?x:(lg==="ar"?m[1]:m[0])}
function kxDeny(er,fb){var c=er&&er.code;if(c===2||c===3)return kxT("Konum alınamadı (GPS kapalı ya da sinyal zayıf). Telefonunuzun konumunu açıp tekrar deneyin ya da mahallenizi listeden seçin.");var ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);return ios?kxT("Konum izni kapalı. Açmak için adres çubuğundaki \"aA\" simgesine dokunup Web Sitesi Ayarları → Konum → İzin Ver'i seçin ve sayfayı yenileyin. Konum Servisleri'nin de açık olması gerekir. Dilerseniz ilçe ve mahallenizi listeden seçebilirsiniz."):kxT("Konum izni kapalı. Açmak için adres çubuğundaki 🔒 simgesine dokunup İzinler → Konum → İzin ver'i seçin ve sayfayı yenileyin. Dilerseniz ilçe ve mahallenizi listeden seçebilirsiniz.")}
// Kuryetex hesaplayıcısı: "Nereden / Nereye" için ilçe seçimi + mahalle listesi (Eczane Kuryem'deki gibi)
// Var olan #from / #to alanlarını gizli tutar; seçim yapılınca onların value ve data-d değerlerini doldurur,
// böylece fiyat hesabı aynı şekilde çalışır. "Şehir dışı / adres yaz" ile eski arama alanı açılır.
(function(){
  if(window.__ipInit){if(window.__ipInit2)window.__ipInit2();return}window.__ipInit=1;
  function T(x){return window._t?window._t(x):x}
  function nz(s){return(s||"").toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g,function(c){return{"ç":"c","ğ":"g","ı":"i","ö":"o","ş":"s","ü":"u","â":"a","î":"i","û":"u"}[c]}).replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim()}
  // bilinen yerler (AVM, havalimanı, otogar, iskele, hastane…): [ad, ilçe, mahalle, anahtar kelimeler]
  var KXY=[["İstanbul Havalimanı","Arnavutköy","Tayakadın","havalimani ist airport"],["Sabiha Gökçen Havalimanı","Pendik","Sanayi","havalimani saw airport"],["Büyük İstanbul Otogarı (Esenler Otogarı)","Bayrampaşa","Altıntepsi","otogar esenler"],["Alibeyköy Cep Otogarı","Eyüpsultan","Alibeyköy","otogar"],["Harem Otogarı","Üsküdar","Selimiye","otogar"],["Zorlu Center","Beşiktaş","Levazım","avm zorlu"],["Kanyon AVM","Beşiktaş","Levent","avm"],["Metrocity AVM","Beşiktaş","Levent","avm"],["Akmerkez","Beşiktaş","Etiler","avm"],["İstinye Park","Sarıyer","Pınar","avm istinyepark"],["Vadistanbul AVM","Sarıyer","Ayazağa","avm"],["Cevahir AVM","Şişli","19 Mayıs","avm"],["Trump Towers AVM","Şişli","Kuştepe","avm"],["Akasya AVM","Üsküdar","Acıbadem","avm"],["Capitol AVM","Üsküdar","Altunizade","avm"],["Watergarden İstanbul","Ataşehir","Barbaros","avm"],["Palladium Ataşehir","Ataşehir","Barbaros","avm"],["Brandium AVM","Ataşehir","Küçükbakkalköy","avm"],["Mall of İstanbul","Başakşehir","Ziya Gökalp","avm moi"],["Forum İstanbul","Bayrampaşa","Kocatepe","avm"],["Marmara Forum","Bakırköy","Osmaniye","avm"],["Capacity AVM","Bakırköy","Zeytinlik","avm"],["Galleria Ataköy","Bakırköy","Ataköy 2-5-6. Kısım","avm"],["Optimum AVM Ataşehir","Ataşehir","Yenisahra","avm"],["Kadıköy İskelesi","Kadıköy","Caferağa","iskele vapur"],["Beşiktaş İskelesi","Beşiktaş","Sinanpaşa","iskele vapur"],["Üsküdar İskelesi","Üsküdar","Mimar Sinan","iskele vapur"],["Eminönü","Fatih","Rüstempaşa","iskele"],["Karaköy","Beyoğlu","Kemankeş Karamustafapaşa","iskele"],["Taksim Meydanı","Beyoğlu","Gümüşsuyu","taksim"],["İstiklal Caddesi","Beyoğlu","Tomtom","istiklal"],["Galata Kulesi","Beyoğlu","Bereketzade","galata"],["Sultanahmet Meydanı","Fatih","Sultan Ahmet","sultanahmet"],["Kapalıçarşı","Fatih","Beyazıt","kapali carsi grand bazaar"],["Mecidiyeköy","Şişli","Mecidiyeköy","metrobus"],["Maslak","Sarıyer","Maslak","plaza"],["Levent","Beşiktaş","Levent","plaza"],["Bağdat Caddesi","Kadıköy","Caddebostan","bagdat cad"],["Acıbadem Altunizade Hastanesi","Üsküdar","Altunizade","hastane"],["Koşuyolu Yüksek İhtisas Hastanesi","Kadıköy","Koşuyolu","hastane"],["Cerrahpaşa Tıp Fakültesi Hastanesi","Fatih","Cerrahpaşa","hastane"],["Boğaziçi Üniversitesi","Beşiktaş","Bebek","universite bogazici"],["İTÜ Ayazağa Kampüsü","Sarıyer","Reşitpaşa","universite itu"],["Fikirtepe","Kadıköy","Fikirtepe","fikirtepe"],["Göztepe","Kadıköy","Göztepe","goztepe"],["Ataköy Marina","Bakırköy","Ataköy 1. Kısım","marina"],["Bakırköy Meydanı","Bakırköy","Cevizlik","bakirkoy"],["Florya","Bakırköy","Şenlikköy","florya"],["Atatürk Havalimanı (eski)","Bakırköy","Yeşilköy","havalimani ataturk"]];
  var YC={},YT=null,YW={};
  var ILM=null,wait=[];
  // Eczane hizmeti: teslim adresinin mahallesine göre sabit bölge fiyatı (Eczane Kuryem ile aynı tarife)
  window.__ekZonePrice=function(el){var Z=window.EKZ;if(!Z||!el)return null;var d=el.dataset.d;if(!d||!Z.d[d])return null;
    var r=Z.d[d],z=r[0],v=nz((el.value||"").split(",")[0].replace(/ Mah$/,""));
    r[1].forEach(function(x){var p=x.split("|");if(nz(p[0])===v)z=p[1]||r[0]});
    (Z.a||[]).forEach(function(a){if(a[1]===d&&nz(a[0])===v)z=a[3]});
    return Z.p[z]||null};
  function ilm(cb){if(ILM)return cb(ILM);if(window.__ILM){ILM=window.__ILM;return cb(ILM)}wait.push(cb);if(wait.length>1)return;
    fetch("/assets/data/ilmah.json").then(function(r){return r.json()}).then(function(j){ILM=window.__ILM=j;wait.forEach(function(f){f(j)});wait=[]}).catch(function(){})}
  function withM(il,cb){var E=window.EKZ,K=window.K360||{},DD=K.D||{};if(E&&E.d&&E.d[il]&&!(DD[il]&&DD[il].il)){cb(E.d[il][1].map(function(m){return m.split("|")[0]+" Mah"}).sort(function(x,y){return x.localeCompare(y,"tr")}));return}ilm(function(J){cb(mahs(il,J))})}
  function mahs(il,J){var K=window.K360||{},DD=K.D||{},code=((K.ILKOD||{})[(DD[il]&&DD[il].il)||"İstanbul"])||"34",L=(J.d[code]||[]).filter(function(x){return x[0]===il})[0];return L?L[1].map(function(m){return m[0]}):[]}

  var MC=null;function nearMah(lat,lon){if(window.__ekNearestMah)return window.__ekNearestMah(lat,lon);
    return(MC?Promise.resolve(MC):fetch("/assets/data/mahcoord.json").then(function(r){return r.json()}).then(function(j){MC=j;return j})).then(function(C){var best=null,bk=1e9;
      Object.keys(C).forEach(function(il){var ms=C[il];Object.keys(ms).forEach(function(m){var p=ms[m],dy=(p[0]-lat)*111,dx=(p[1]-lon)*84,k=dx*dx+dy*dy;if(k<bk){bk=k;best={il:il,mah:m,km:Math.sqrt(k)}}})});
      return best&&best.km<6?best:null}).catch(function(){return null})}

  // klavye açılınca yazılan kutuyu ekranın üstüne taşı (liste için yer açılsın)
  function lift(x){if(!matchMedia("(max-width:899px)").matches)return;var done=0,vv=window.visualViewport;
    function go(){if(done)return;done=1;var r=x.getBoundingClientRect(),off=vv?vv.offsetTop:0;window.scrollTo({top:Math.max(0,scrollY+r.top-off-64),behavior:"smooth"})}
    if(vv){var h=function(){vv.removeEventListener("resize",h);setTimeout(go,80)};vv.addEventListener("resize",h)}setTimeout(go,450)}
  function lbl(m){return m.replace(/ Mah$/,"").replace(/\s+/g," ").trim().replace(/([a-zçğıöşü])osb$/i,"$1 OSB")}
  function enhance(el,word){
    if(!el||el.__ip)return;el.__ip=1;var C=window.K360||{},D=C.D||{};
    var names=Object.keys(D).sort(function(a,b){return nz(a).localeCompare(nz(b))});if(!names.length)return;
    var acWrap=el.closest(".ac")||el.parentNode,field=el.closest(".field")||acWrap.parentNode,lab=field.querySelector("label[for="+el.id+"]");
    var w=document.createElement("div");w.className="ip";
    w.innerHTML='<div class="ip-r"><select class="ip-il" id="'+el.id+'Il" aria-label="'+word+' ilçe"><option value="">'+T("İlçe seçin")+'</option>'+["İstanbul","Kocaeli","Tekirdağ"].map(function(g){return'<optgroup label="'+g+'">'+names.filter(function(n){return(D[n].il||"İstanbul")===g}).map(function(n){return'<option>'+n+'</option>'}).join("")+'</optgroup>'}).join("")+'</select>'+
      '<div class="ac ip-ac"><input type="text" class="ip-mh" id="'+el.id+'Mh" disabled autocomplete="off" spellcheck="false" placeholder="'+T("Önce ilçe seçin")+'" aria-label="'+word+' mahalle" role="combobox" aria-expanded="false"><ul class="acl" role="listbox"></ul></div></div>'+
      '<div class="ac ip-adw"><input type="text" class="ip-adr" id="'+el.id+'Adr" autocomplete="street-address" maxlength="160" placeholder="'+kxT("Sokak, bina ve kapı no (isteğe bağlı)")+'" aria-label="'+word+' '+kxT("sokak ve kapı no (isteğe bağlı)")+'"></div><div class="ip-adh" id="'+el.id+'AdrH" hidden></div>'+(el.id==="to"?'<div class="ac ip-adw ip-ilac"><input type="text" class="ip-adr ip-ilin" id="toIlac" maxlength="200" autocomplete="off" placeholder="'+kxT("İlaç bilgisi (isteğe bağlı)")+'" aria-label="'+kxT("İlaç bilgisi (isteğe bağlı)")+'"><small class="ip-ilh" style="display:block;margin-top:6px;font-size:.8rem;font-weight:700;line-height:1.4;color:#b45309">'+(function(){var g=(document.documentElement.lang||"tr").slice(0,2);return g==="en"?"ℹ️ Medicine cost is not included in the calculated price; you pay it separately at the door, as per the pharmacy receipt.":g==="ar"?"ℹ️ ثمن الدواء غير مشمول في السعر المحسوب؛ يُدفع بشكل منفصل عند الباب حسب إيصال الصيدلية.":"ℹ️ İlaç ücreti hesaplanan fiyata dahil değildir; eczane fişine göre teslimatta ayrıca ödenir."})()+'</small></div>':'')+
      '<button type="button" class="ip-alt">'+T("Başka şehir, sokak adresi ya da haritadan seçmek için tıklayın")+'</button>';
    acWrap.parentNode.insertBefore(w,acWrap);acWrap.classList.add("ip-hide");if(lab)lab.setAttribute("for",el.id+"Il");
    var sel=w.querySelector(".ip-il"),inp=w.querySelector(".ip-mh"),box=w.querySelector(".acl"),alt=w.querySelector(".ip-alt"),list=[],cur=[],hi=-1,il="";
    // --- yazılabilir ilçe kutusu (gizli <select> değeri tutmaya devam eder) ---
    var qw=document.createElement("div");qw.className="ac ip-qw";
    qw.innerHTML='<input type="text" class="ip-q" id="'+el.id+'Iq" autocomplete="off" spellcheck="false" placeholder="'+T("İlçe, mahalle ya da yer adı (ör. Zorlu)")+'" aria-label="'+word+' ilçe" role="combobox" aria-expanded="false"><ul class="acl" role="listbox"></ul>';
    sel.parentNode.insertBefore(qw,sel);sel.classList.add("ip-sel-h");sel.tabIndex=-1;sel.setAttribute("aria-hidden","true");if(lab)lab.setAttribute("for",el.id+"Iq");
    var qi=qw.querySelector("input"),qb=qw.querySelector(".acl"),qc=[],qjo=0,xc=null,xs=[],ms=[],ps=[],os=[];
    function xlabel(){return xc?(xc.ilce?xc.ilce+", "+xc.il:xc.il):""}
    function isEz(){return /Eczane|Pharmacy|صيدلية/.test((document.getElementById("svcsel")||{}).value||"")}
    function ciLoad(cb){if(window.__kxCI){cb(window.__kxCI);return}if(!window.__kxCIq){window.__kxCIq=[];fetch("/assets/data/iller.json").then(function(r){return r.json()}).then(function(J){var A=[];J.c.forEach(function(c){A.push({code:c[0],il:c[1],ilce:"",k:nz(c[1])});(J.d[c[0]]||[]).forEach(function(i){A.push({code:c[0],il:c[1],ilce:i,k:nz(i),ki:nz(c[1])})})});window.__kxCI=A;window.__kxCIM=J.m;window.__kxCIq.forEach(function(f){f(A)})}).catch(function(){})}window.__kxCIq.push(cb)}
    function xmah(code,ilce,cb){var K=window.__kxMH=window.__kxMH||{};if(K[code]){cb(K[code][ilce]||[]);return}fetch("/assets/data/mah/"+code+".json").then(function(r){return r.json()}).then(function(J){K[code]=J;cb(J[ilce]||[])}).catch(function(){cb([])})}
    function qopts(){return[].filter.call(sel.querySelectorAll("option"),function(o){var g=o.parentNode;return o.value&&!o.disabled&&!o.hidden&&!(g&&g.tagName==="OPTGROUP"&&(g.hidden||g.disabled))})}
    function qsync(){if(document.activeElement!==qi)qi.value=xc?xlabel():(sel.value||"");qi.classList.toggle("bad",sel.classList.contains("bad"))}
    function qhide(){qb.style.display="none";qi.setAttribute("aria-expanded","false")}
    function qshow(){var t=nz(qi.value===sel.value?"":qi.value),all=qopts();if(xc&&qi.value===xlabel())t=nz(xc.il);
      qc=all.filter(function(o){return!t||nz(o.value).indexOf(t)===0});if(t&&!qc.length)qc=all.filter(function(o){return nz(o.value).indexOf(t)>0});if(t&&!qc.length)qc=all.filter(function(o){var g=o.parentNode.label||"";return g&&nz(g).indexOf(t)===0});xs=[];if(t&&t.length>=2&&!isEz()){if(!window.__kxCI){ciLoad(function(){if(document.activeElement===qi)qshow()})}else{var cm=window.__kxCI.filter(function(x){return!x.ilce&&x.k.indexOf(t)===0});cm.forEach(function(c){xs.push(c);window.__kxCI.forEach(function(x){if(x.ilce&&x.code===c.code)xs.push(x)})});if(t.length>=3)window.__kxCI.forEach(function(x){if(x.ilce&&x.k.indexOf(t)===0&&xs.indexOf(x)<0)xs.push(x)});xs=xs.slice(0,60)}}if(qc.length||ms.length)xs=xs.filter(function(x){return!x.ilce});var cty=xs.length;
      ms=[];ps=[];os=[];var ld=0;
      if(t&&t.length>=2){KXY.forEach(function(y){var k=nz(y[0]+" "+y[3]);if((" "+k).indexOf(" "+t)>-1&&D[y[1]])ps.push(y)});ps=ps.slice(0,6)}
      if(t&&t.length>=3&&window.EKZ){Object.keys(EKZ.d).forEach(function(ic){if(!D[ic])return;EKZ.d[ic][1].forEach(function(m){m=m.split("|")[0];if(nz(m).indexOf(t)===0)ms.push([ic,m])})});ms=ms.slice(0,8)}
      if(t&&t.length>=3){if(YC[t])os=YC[t].filter(function(o){return!ps.some(function(y){return nz(y[0])===nz(o.ad)})});else if(!YW[t]){ld=1;clearTimeout(YT);YT=setTimeout(function(){var q=t;YW[q]=1;fetch("/api/yer?q="+encodeURIComponent(qi.value.trim())).then(function(r){return r.json()}).then(function(j){YC[q]=Array.isArray(j)?j:[]}).catch(function(){YC[q]=[]}).then(function(){if(document.activeElement===qi&&nz(qi.value)===q)qshow()})},350)}else ld=1}
      qb.innerHTML=(t?'':'<li class="adr" role="option" data-loc="1"><span>'+(function(){var g=(document.documentElement.lang||"tr").slice(0,2),t=/^to/.test(el.id);return g==="en"?(t?"Come to me":"My location"):g==="ar"?(t?"تعال إلى موقعي":"موقعي"):(t?"Konumuma gelsin":"Konumum")})()+'</span></li>')+(qc.length||cty||ms.length||ps.length||os.length?qc.map(function(o,i){var g=o.parentNode.label||"";return'<li role="option" data-i="'+i+'"><span>'+o.value+'</span>'+(g&&g!=="İstanbul"?'<em>'+g+'</em>':'')+'</li>'}).join("")+xs.map(function(x,i){return'<li role="option" data-x="'+i+'"'+(x.ilce?' class="sub"':'')+'><span>'+(x.ilce?x.ilce+", "+x.il:x.il)+'</span><em>'+(x.ilce?T("İlçe"):T("Şehirler arası"))+'</em></li>'}).join("")+ps.map(function(y,i){return'<li role="option" data-p="'+i+'"><span>📍 '+y[0]+'</span><em>'+y[2]+", "+y[1]+'</em></li>'}).join("")+ms.map(function(m,i){return'<li role="option" data-m="'+i+'"><span>'+m[1]+' Mah.</span><em>'+m[0]+'</em></li>'}).join("")+os.map(function(o,i){return'<li role="option" data-o="'+i+'"><span>🗺️ '+o.ad+'</span><em>'+(o.alt||"")+'</em></li>'}).join("")+(ld?'<li class="none">'+T("Yerler aranıyor…")+'</li>':''):(ld?'<li class="none">'+T("Yerler aranıyor…")+'</li>':'<li class="none">'+T("Sonuç bulunamadı. İlçe adını yazmayı deneyin.")+'</li>'));
      qb.style.display="block";qi.setAttribute("aria-expanded","true")}
    function xpick(x){xc={code:x.code,il:x.il,ilce:x.ilce};sel.value="";il="";list=[];inp.value="";setOrig(xlabel(),"CITY:"+x.code);
      if(x.ilce){qi.value=xlabel();qhide();qi.blur();inp.disabled=false;inp.placeholder=T("Mahalle seçin (isteğe bağlı)");xmah(x.code,x.ilce,function(L){if(xc&&xc.ilce===x.ilce)list=L})}
      else{inp.disabled=true;inp.placeholder=T("İlçe seçin (isteğe bağlı)");qi.value=x.il;qshow()}}
    function ypick(ic,mah,yer){qhide();qi.blur();if(!el.__ipSet||!el.__ipSet(ic,mah?mah+" Mah, "+ic:ic,mah||""))return;qsync();
      var ad=document.getElementById(el.id+"Adr");if(ad&&ad.__auto&&ad.value===ad.__auto&&!yer){ad.value="";ad.__auto="";ad.dispatchEvent(new Event("input",{bubbles:true}))}
      if(yer){if(ad&&(!ad.value.trim()||ad.value===ad.__auto)){ad.value=yer;ad.__auto=yer;ad.dispatchEvent(new Event("input",{bubbles:true}));ad.dispatchEvent(new Event("change",{bubbles:true}))}}
      lsay("📍 "+(yer?yer+" → ":"")+(mah?mah+" Mah., ":"")+ic+T(" seçildi. Farklıysa değiştirebilirsiniz."));if(!mah)setTimeout(function(){if(!inp.disabled)inp.focus()},60)}
    function qpick(o){xc=null;sel.value=o.value;sel.dispatchEvent(new Event("change",{bubbles:true}));qi.value=o.value;qhide();qi.blur();setTimeout(function(){if(!inp.disabled)inp.focus()},60)}
    qi.addEventListener("pointerdown",function(){qjo=qb.style.display==="block"?2:1});qi.addEventListener("focus",function(){if(qb.style.display!=="block"){qi.select&&qi.select();qshow()}});
    qi.addEventListener("click",function(){var w=qjo;qjo=0;if(w===2){qhide();qi.blur()}else if(qb.style.display!=="block")qshow()});
    qi.addEventListener("input",qshow);qi.addEventListener("focus",function(){if(!isEz())ciLoad(function(){})});
    qi.addEventListener("focus",function(){lift(qi)});inp.addEventListener("focus",function(){lift(inp)});
    qi.addEventListener("keydown",function(e){if(e.key==="Enter"&&(qc.length||xs.length||ps.length||ms.length)){e.preventDefault();if(qc.length)qpick(qc[0]);else if(ps.length)ypick(ps[0][1],ps[0][2],ps[0][0]);else if(ms.length)ypick(ms[0][0],ms[0][1],"");else xpick(xs[0])}else if(e.key==="Escape"){qhide();qi.blur()}});
    qb.addEventListener("mousedown",function(e){e.preventDefault()});
    qb.addEventListener("click",function(e){if(e.target.closest("li[data-loc]")){qhide();qi.blur();lb.click();return}var lp=e.target.closest("li[data-p]");if(lp){var y=ps[+lp.getAttribute("data-p")];ypick(y[1],y[2],y[0]);return}var lm=e.target.closest("li[data-m]");if(lm){var mm=ms[+lm.getAttribute("data-m")];ypick(mm[0],mm[1],"");return}
      var lo=e.target.closest("li[data-o]");if(lo){var o=os[+lo.getAttribute("data-o")];qhide();qi.blur();lsay(T("Konum belirleniyor…"));nearMah(o.lat,o.lon).then(function(r){if(r)ypick(r.il,r.mah,o.ad);else{lsay(T("Bu yer için mahalle bulunamadı; ilçe ve mahalleyi listeden seçin."))}});return}
      var lx=e.target.closest("li[data-x]");if(lx){xpick(xs[+lx.getAttribute("data-x")]);return}var li=e.target.closest("li[data-i]");if(li)qpick(qc[+li.getAttribute("data-i")])});
    qi.addEventListener("blur",function(){setTimeout(function(){if(document.activeElement===qi)return;qhide();qi.value=xc?xlabel():(sel.value||"")},150)});
    sel.addEventListener("change",function(){setTimeout(qsync,0)});
    if(window.MutationObserver)new MutationObserver(qsync).observe(sel,{attributes:true,attributeFilter:["class"]});
    // --- konumumu kullan ---
    var lb=document.createElement("button");lb.type="button";lb.className="ip-loc";lb.textContent=T("📍 Konumumu kullan");
    var lh=document.createElement("p");lh.className="ip-loch";lh.hidden=true;
    lb.textContent=word==="Teslim"?T("📍 Konumuma gelsin"):T("📍 Konumum");field.classList.add("ip-f");if(lab&&lab.parentNode===field)field.insertBefore(lb,lab.nextSibling);else w.insertBefore(lb,alt);w.insertBefore(lh,alt);

    function lsay(t){if(/Farklıysa/.test(t))t="";lh.textContent=t;lh.hidden=!t}
    lb.addEventListener("click",function(){if(!navigator.geolocation){lsay(T("Konum bu cihazda kullanılamıyor; ilçe ve mahalleyi listeden seçin."));return}
      lsay(T("Konumunuz alınıyor…"));lb.disabled=true;
      navigator.geolocation.getCurrentPosition(function(ps){nearMah(ps.coords.latitude,ps.coords.longitude).then(function(r){lb.disabled=false;
          if(r&&el.__ipSet&&el.__ipSet(r.il,r.mah+" Mah, "+r.il,r.mah)){window.__kxGeo&&__kxGeo(el,ps.coords.latitude,ps.coords.longitude);qsync();lsay(T("📍 Konumunuza göre seçildi: ")+r.mah+", "+r.il+T(". Farklıysa değiştirebilirsiniz."))}
          else lsay(T("Konumunuza yakın bir mahalle bulunamadı; ilçe ve mahalleyi listeden seçin."))})},
        function(er){lb.disabled=false;lsay(kxDeny(er,T("Konum izni verilmedi; ilçe ve mahalleyi listeden seçin.")))},{enableHighAccuracy:true,timeout:10000,maximumAge:60000})});

    function stale(){var r=document.getElementById("result");if(r)r.style.display="none";var e=document.getElementById("cerr");if(e)e.textContent="";
      var t=document.getElementById("tmc");if(t)t.dispatchEvent(new Event("input"))} // hesaplayıcının adım görünürlüğünü günceller
    function setOrig(v,d){el.dataset.mh=(d&&!/^CITY:/.test(d)&&v&&v.indexOf(",")>-1)?"1":"";if(el.__prefix&&v&&v.indexOf(el.__prefix)!==0)v=el.__prefix+", "+v;el.value=v;el.dataset.d=d;delete el.dataset.ll;var _a=document.getElementById(el.id+"Adr");if(_a&&_a.dataset.auto){_a.value="";delete _a.dataset.auto;var _h=document.getElementById(el.id+"AdrH");if(_h)_h.hidden=true}stale();el.classList.remove("bad");field.classList.remove("bad");sel.classList.remove("bad")}
    function show(){if(!il&&!(xc&&xc.ilce)){box.style.display="none";return}var q=nz(inp.value);hi=-1;
      cur=list.filter(function(m){var k=nz(m);return!q||k.indexOf(q)===0||k.indexOf(" "+q)>-1});
      box.innerHTML=cur.length?cur.map(function(m,i){return'<li role="option" data-i="'+i+'"><span>'+lbl(m)+'</span><em>'+(il||xc.ilce)+'</em></li>'}).join(""):'<li class="none">'+T("Bu ilçede böyle bir mahalle yok.")+'</li>';
      box.style.display="block";inp.setAttribute("aria-expanded","true")}
    function hide(){box.style.display="none";inp.setAttribute("aria-expanded","false")}
    function choose(m){inp.value=lbl(m);hide();if(xc)setOrig(m+", "+xlabel(),"CITY:"+xc.code);else setOrig(m+", "+il,il)}
    sel.addEventListener("change",function(){if(sel.value)xc=null;il=sel.value;inp.value="";list=[];
      if(!il){inp.disabled=true;inp.placeholder=T("Önce ilçe seçin");setOrig("","");return}
      setOrig(il,il);inp.disabled=false;inp.placeholder=T("Mahalle seçin (zorunlu)").replace(/ \((zorunlu|required)\)$/,"");
      withM(il,function(L){list=L;if(document.activeElement===inp)show()})});
    inp.addEventListener("focus",show);inp.addEventListener("input",function(){if(xc)setOrig(xlabel(),"CITY:"+xc.code);else if(il)setOrig(il,il);show()});
    inp.addEventListener("keydown",function(e){var li=box.querySelectorAll("li[data-i]");
      if(e.key==="ArrowDown"||e.key==="ArrowUp"){if(!li.length)return;e.preventDefault();hi=(hi+(e.key==="ArrowDown"?1:-1)+li.length)%li.length;li.forEach(function(x,i){x.classList.toggle("on",i===hi)});li[hi].scrollIntoView({block:"nearest"})}
      else if(e.key==="Enter"){e.preventDefault();if(hi>=0&&cur[hi])choose(cur[hi]);else if(cur.length)choose(cur[0])}else if(e.key==="Escape")hide()});
    box.addEventListener("mousedown",function(e){e.preventDefault()});
    box.addEventListener("click",function(e){var li=e.target.closest("li[data-i]");if(li)choose(cur[+li.getAttribute("data-i")])});
    inp.addEventListener("blur",function(){setTimeout(function(){if(document.activeElement===inp)return;var v=nz(inp.value);if(v&&el.dataset.mh!=="1"&&list.length){var ex=list.filter(function(m){return nz(lbl(m))===v||nz(m)===v});if(!ex.length){var cs=list.filter(function(m){var k=nz(m);return k.indexOf(v)===0||k.indexOf(" "+v)>-1});if(cs.length===1)ex=cs}if(ex.length)choose(ex[0])}hide()},150)});
    alt.addEventListener("click",function(){var open=acWrap.classList.toggle("ip-hide")===false;w.querySelector(".ip-r").hidden=open;
      alt.textContent=open?T("İlçe ve mahalle listesinden seçmek için tıklayın"):T("Başka şehir, sokak adresi ya da haritadan seçmek için tıklayın");
      if(open){el.value="";el.dataset.d="";stale();el.focus()}else{sel.value="";sel.dispatchEvent(new Event("change"))}});
    // dışarıdan (eczane seçimi) ilçe + etiket atama
    el.__ipSet=function(d,label,shown){if(!D[d])return false;xc=null;if(!acWrap.classList.contains("ip-hide"))alt.click();
      sel.value=d;il=d;inp.disabled=false;withM(il,function(L){list=L});inp.value=shown||"";setOrig(label,d);qsync();return true};
    el.__ipNear=function(lat,lon){var bn=null,bk=1e9;Object.keys(D).forEach(function(n){var p=D[n];if(p&&p.lat!=null){var k=Math.hypot(p.lat-lat,(p.lon-lon)*.76);if(k<bk){bk=k;bn=n}}});return bn};
    // sayfa önceden bir ilçe seçtiyse (ilçe sayfaları) listeye yansıt
    function sync(){var d=el.dataset.d||"";if(d&&D[d]&&sel.value!==d){sel.value=d;il=d;inp.disabled=false;inp.placeholder=T("Mahalle seçin (zorunlu)").replace(/ \((zorunlu|required)\)$/,"");withM(il,function(L){list=L})}qsync()}
    sync();setTimeout(sync,400);setTimeout(sync,1500);
  }

  // ---- eczane hizmeti seçilince: eczane seçimi (yakındaki açık / nöbetçi eczaneler)
  function ecz(){
    var svc=document.getElementById("svcsel"),from=document.getElementById("from"),to=document.getElementById("to");if(!svc||!from||!to||svc.__ez)return;svc.__ez=1;
    var f=from.closest(".field"),tf=to.closest(".field"),tlab=tf&&tf.querySelector("label"),tlab0=tlab?tlab.innerHTML:"";
    var w=document.createElement("div");w.className="kx-ez";w.hidden=true;
    w.innerHTML='<div class="kx-ez-hd"><span class="kx-ez-ic" aria-hidden="true">💊</span><div><b>'+T("Eczaneyi biz buluruz")+'</b><small>'+T("Mahallenizi seçin, ilacı alıp getirelim.")+'</small></div></div>'+
      '<div class="nb-2"><button type="button" class="nb-go">'+T("📍 Konumu kullan")+'</button><button type="button" class="nb-go2">'+T("Farklı isteğim var")+'</button></div><button type="button" class="kx-ezf">'+T("🏥 Farklı bir eczaneden talep ediyorum")+'</button><p class="kx-ez-h" hidden></p>';
    f.parentNode.insertBefore(w,f);
    var ot=document.createElement("div");ot.className="kx-other";ot.hidden=true;
    ot.innerHTML='<p class="kx-other-t">'+T("Farklı bir isteğiniz mi var?")+'</p><p>'+T("İlacınız başka bir şehirde mi, birden fazla ilaç ya da özel bir ürün mü gerekiyor? WhatsApp'tan yazın, size hemen yardımcı olalım.")+'</p>'+
      '<a class="kx-other-wa" href="https://wa.me/905515315234?text='+encodeURIComponent(T("Merhaba, eczane siparişi için farklı bir isteğim var: "))+'" target="_blank" rel="noopener" data-ev="wa_other">'+T("WhatsApp'tan yazın")+'</a>'+
      '<button type="button" class="kx-other-back">'+T("← Fiyat hesaplamaya dön")+'</button>';
    w.parentNode.insertBefore(ot,w);var calcBox=svc.closest(".calc")||w.parentNode;
    var g=document.createElement("div");g.className="kx-ez kx-gen";g.hidden=true;
    g.innerHTML='<div class="kx-ez-hd"><span class="kx-ez-ic" aria-hidden="true">🏍️</span><div><b>'+T("Kurye kapınıza gelsin!")+'</b><small>'+T("Konumunuzu kullanın; ilçe ve mahalle kendiliğinden seçilsin.")+'</small></div></div>'+
      '<div class="nb-2"><button type="button" class="nb-go">'+T("📍 Buradan alınsın")+'</button><button type="button" class="nb-go2">'+T("🏠 Buraya gelsin")+'</button></div><p class="kx-ez-h" hidden></p>';

    var GT=[[/moto/i,T("Moto kurye kapınızda!")],[/evrak/i,T("Evrakınız güvenle yolda!")],[/paket servis|restoran/i,T("Siparişleriniz sıcak sıcak yolda!")],[/express/i,T("Öncelikli, hızlı teslim!")],[/araçlı|aracli/i,T("Büyük gönderiler araçla taşınır!")],[/vip/i,T("Size özel kurye, doğrudan teslim!")],[/vale|şoför|sofor/i,T("Şoförünüz kapınıza gelsin!")],[/uçak|ucak/i,T("Havalimanından kapınıza!")],[/otobüs|otobus/i,T("Otogardan kapınıza!")]];
    var gb=g.querySelector("b"),gi=g.querySelector(".kx-ez-ic"),gh=g.querySelector(".kx-ez-h");
    function gsay(t){if(/Farklıysa/.test(t))t="";gh.textContent=t;gh.hidden=!t}
    function gset(v){var t=T("Kurye kapınıza gelsin!");GT.forEach(function(x){if(x[0].test(v))t=x[1]});gb.textContent=t;var e=(v||"").trim().split(/\s+/)[0];gi.textContent=e&&!/[a-zçğıöşü0-9]/i.test(e)?e:"🏍️"}
    function gloc(el,word){if(!navigator.geolocation){gsay(T("Konum bu cihazda kullanılamıyor; ilçe ve mahalleyi aşağıdan seçin."));return}gsay(T("Konumunuz alınıyor…"));
      navigator.geolocation.getCurrentPosition(function(ps){nearMah(ps.coords.latitude,ps.coords.longitude).then(function(r){
        if(r&&el.__ipSet&&el.__ipSet(r.il,r.mah+" Mah, "+r.il,r.mah)&&(!window.__kxGeo||__kxGeo(el,ps.coords.latitude,ps.coords.longitude)))gsay("📍 "+T(word)+T(" konumunuza göre seçildi: ")+r.mah+", "+r.il+T(". Farklıysa aşağıdan değiştirin."));
        else gsay(T("Konumunuza yakın bir mahalle bulunamadı; ilçe ve mahalleyi aşağıdan seçin."))})},
        function(er){gsay(kxDeny(er,T("Konum izni verilmedi; ilçe ve mahalleyi aşağıdan seçin.")))},{enableHighAccuracy:true,timeout:10000,maximumAge:60000})}
    g.querySelector(".nb-go").onclick=function(){gloc(from,"Alım noktası")};
    g.querySelector(".nb-go2").onclick=function(){gloc(to,"Teslim noktası")};
    var near=w.querySelector(".nb-go"),own=w.querySelector(".nb-go2"),hint=w.querySelector(".kx-ez-h");
    function say(t){if(/Farklıysa/.test(t))t="";hint.textContent=t;hint.hidden=!t}
    near.onclick=function(){if(!navigator.geolocation){say(T("Konum bu cihazda kullanılamıyor; mahallenizi aşağıdan seçin."));return}say(T("Konumunuz alınıyor…"));
      navigator.geolocation.getCurrentPosition(function(ps){var lat=ps.coords.latitude,lon=ps.coords.longitude;if(!window.__ekNearestMah){say("");return}
        window.__ekNearestMah(lat,lon).then(function(r){if(r&&to.__ipSet&&to.__ipSet(r.il,r.mah+" Mah, "+r.il,r.mah)&&(!window.__kxGeo||__kxGeo(to,lat,lon)))say(T("📍 Teslim mahallesi konumunuza göre seçildi: ")+r.mah+", "+r.il+T(". Farklıysa aşağıdan değiştirin."));else say(T("Konumunuza yakın bir mahalle bulunamadı; mahallenizi aşağıdan seçin."))})},
        function(er){say(kxDeny(er,T("Konum izni verilmedi; mahallenizi aşağıdan seçin.")))},{enableHighAccuracy:true,timeout:10000})};
    var flab=f&&f.querySelector("label"),flab0=flab?flab.innerHTML:"",ezb=w.querySelector(".kx-ezf"),ezOn=false;
    function ezf(on){ezOn=on;if(f)f.style.display=on?"":"none";if(flab)flab.innerHTML=on?T("1. İlaç hangi eczaneden alınacak? (ilçe ve mahalle)"):flab0;ezb.textContent=on?T("✕ Vazgeç, eczaneyi siz bulun"):T("🏥 Farklı bir eczaneden talep ediyorum");ezb.classList.toggle("on",on);if(window.__kxEzFrom)window.__kxEzFrom(on);if(on)f.scrollIntoView({block:"nearest"})}
    ezb.onclick=function(){ezf(!ezOn)};document.addEventListener("kxsvc",function(){if(ezOn)ezf(false)});
    function other(on){calcBox.classList.toggle("kx-is-other",on);ot.hidden=!on;if(on)ot.scrollIntoView({block:"nearest"})}
    own.onclick=function(){other(true)};ot.querySelector(".kx-other-back").onclick=function(){other(false)};
    var last=null;function tick(){var v=svc.value||"",tm=document.getElementById("toMh"),ez=/eczane|ilaç|ilac|pharmacy|medicine|صيدلية|الأدوية/i.test(v);if(tm&&!tm.disabled&&!/^CITY:/.test((document.getElementById("to")||{dataset:{}}).dataset.d||"")){var ph=T("Mahalle seçin (zorunlu)").replace(/^Mahalle seçin \(zorunlu\)$/,"Mahalle seçin").replace(/^Choose a neighbourhood \(required\)$/,"Neighbourhood");if(tm.placeholder!==ph)tm.placeholder=ph}if(v===last)return;last=v;var on=/eczane|ilaç|ilac|pharmacy|medicine|صيدلية|الأدوية/i.test(v);w.hidden=!on;g.hidden=on;calcBox.classList.toggle("kx-svc",!!v);if(ezOn){ezOn=false;ezb.classList.remove("on");ezb.textContent=T("🏥 Farklı bir eczaneden talep ediyorum");if(flab)flab.innerHTML=flab0}if(!on){other(false);gset(v)}
      if(f)f.style.display=on?"none":"";var ts=document.getElementById("toIl");
      if(tlab)tlab.innerHTML=on?tlab0.replace(/^\s*\d+\.\s*(Nereye gidecek\?|Deliver to\?|إلى أين يتم التوصيل؟)/,T("2. İlaç nereye gelecek? (ilçe ve mahalle)")):tlab0}tick();calcBox.classList.add("kx-ready");setInterval(tick,300);
  }
  window.__kxEnh=enhance;
  function init(){enhance(document.getElementById("from"),"Alım");enhance(document.getElementById("to"),"Teslim");ecz()}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(init,0)});else setTimeout(init,0);
  window.__ipInit2=init;
})();

(function(){
  function T(x){return window._t?window._t(x):x}
  window.__kxGeo=function(el,lat,lon){
    el.dataset.ll=(+lat).toFixed(5)+","+(+lon).toFixed(5);
    var a=document.getElementById(el.id+"Adr");if(!a)return true;var h=document.getElementById(el.id+"AdrH");
    if(a.value&&!a.dataset.auto)return true;
    function say(t){if(/Farklıysa/.test(t))t="";if(h){h.textContent=t;h.hidden=!t}}
    function get(u,pick){var ctl=window.AbortController?new AbortController():null;if(ctl)setTimeout(function(){ctl.abort()},6000);return fetch(u,ctl?{signal:ctl.signal}:{}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(pick)}
    function put(road,no){if(!road)return false;if(a.value&&!a.dataset.auto)return true;a.value=road+(no?" No:"+no:"");a.dataset.auto="1";a.dispatchEvent(new Event("input",{bubbles:true}));a.dataset.auto="1";say(kxT("📍 Konumunuzdan bulundu. Bina ve kapı numarasını kontrol edip düzeltebilirsiniz."));return true}
    say(kxT("Sokak bilgisi aranıyor…"));
    get("https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&addressdetails=1&accept-language=tr&lat="+lat+"&lon="+lon,function(j){var d=j&&j.address||{};return put(d.road||d.pedestrian||d.footway||d.residential||"",d.house_number||"")})
    .catch(function(){return false})
    .then(function(ok){if(ok)return true;return get("https://photon.komoot.io/reverse?lang=default&lat="+lat+"&lon="+lon,function(j){var f=j&&j.features&&j.features[0],pr=f&&f.properties||{};return put(pr.street||(pr.type==="street"?pr.name:"")||"",pr.housenumber||"")}).catch(function(){return false})})
    .then(function(ok){if(!ok&&!a.value)say(kxT("Sokak bulunamadı; isterseniz sokak ve kapı numarasını yazabilirsiniz."))});
    return true};
  document.addEventListener("input",function(e){var t=e.target;if(t&&t.classList&&t.classList.contains("ip-adr")&&e.isTrusted){delete t.dataset.auto;var h=document.getElementById(t.id+"H");if(h)h.hidden=true}},true);
})();

// Şablon 5: hizmet düğmeleri (yalnızca görünüm; seçim mevcut listeye aktarılır, fiyat mantığı app.js'te)
;(function(){try{
  var inp=document.getElementById("svcsel");if(!inp||inp.__kc)return;inp.__kc=1;
  var ac=inp.closest(".ac"),f=inp.closest(".field"),box=ac&&ac.querySelector(".acl");if(!f||!box)return;
  function open(){inp.dispatchEvent(new Event("focus"))}
  function labels(){open();var a=[].map.call(box.querySelectorAll("li"),function(l){return l.textContent});box.style.display="none";return a}
  var L=labels();if(!L.length)return;
  var row=document.createElement("div");row.className="kx-chips";row.setAttribute("role","group");
  var lb=f.querySelector("label");if(lb)row.setAttribute("aria-label",lb.textContent.replace(/[*]/g,"").trim());
  function sync(){var v=(inp.value||"").trim();[].forEach.call(row.children,function(b){b.setAttribute("aria-pressed",b.getAttribute("data-l")===v?"true":"false")})}
  var ORD=[0,3,5,7,1,2,4,6,8,9].filter(function(i){return i<L.length});
  ORD.forEach(function(i,n){var t=L[i];var b=document.createElement("button");b.type="button";b.className="kx-chip";b.setAttribute("data-l",t);b.setAttribute("data-k",i);b.setAttribute("aria-pressed","false");b.textContent=t.replace(/^[^\p{L}\p{N}]+/u,"").replace(/\s*\([^)]*\)\s*$/,"").replace(/^(Araçlı) kurye$/,"$1").replace(/^Evrak gönderi$/,"Evrak").replace(/ (hizmeti|service)$/i,"").trim();
    b.addEventListener("click",function(){open();var li=[].filter.call(box.querySelectorAll("li"),function(l){return l.textContent===t})[0];if(li)li.dispatchEvent(new MouseEvent("mousedown",{bubbles:true,cancelable:true}));box.style.display="none";sync()});
    if(n>=4)b.className+=" kx-chip-sub";row.appendChild(b)});
  var cw=f.closest(".calc");if(cw){row.className+=" kx-chips-top";cw.appendChild(row);f.className+=" kx-svc-h"}else f.insertBefore(row,ac);sync();setInterval(sync,300);
  // hizmet seçili değilse Moto kurye'yi varsayılan seç (alttaki alanlar hizmet seçilince açılır)
  setTimeout(function(){if(!(inp.value||"").trim()&&!inp.getAttribute("data-def")){var m=row.children[0];if(m)m.click()}},250);
}catch(e){}})();


// Şablon 5: üst bant, varsayılan seçimler, otomatik fiyat (hesaplama kodu app.js'te, burada yalnızca tetiklenir)
;(function(){try{
  var calc=document.querySelector("#hesapla .calc");if(!calc||calc.__kx2)return;calc.__kx2=1;
  var res=document.getElementById("result"),pr=document.getElementById("price"),cb=document.getElementById("calcBtn"),svc=document.getElementById("svcsel");
  if(!res||!pr||!cb||!svc)return;
  var LG=(document.documentElement.lang||"tr").slice(0,2);
  function ez(){return !!document.querySelector(".kx-ez:not([hidden])")}
  var tel=(res.querySelector('a[href^="tel:"]')||{}).href||"tel:+905515315234";
  var hd=document.createElement("aside");hd.className="kx-hd";hd.innerHTML='<span class="kx-lg">Kurye<b>TEX</b></span>';
  var ar=document.createElement("a");ar.href=tel;ar.className="kx-ara";ar.setAttribute("data-ev","call_calc");ar.textContent=LG==="en"?"Call now":LG==="ar"?"اتصل الآن":"Hemen ara";hd.appendChild(ar);calc.appendChild(hd);
  var kn=document.getElementById("kdvnote");if(!kn){kn=document.createElement("p");kn.id="kdvnote";kn.className="kdvn";kn.textContent=LG==="en"?"VAT included. · Invoice issued.":LG==="ar"?"السعر شامل ضريبة القيمة المضافة · تصدر فاتورة":"Fiyata KDV dahildir. · Fatura kesilir.";pr.parentNode.insertBefore(kn,pr.nextSibling)}
  // sonuç kendiliğinden kaydırmasın
  res.scrollIntoView=function(){};
  function txt(l,re,to){var n=l.firstChild;while(n&&n.nodeType!==3)n=n.nextSibling;if(n){var v=n.nodeValue.replace(/^\s*\d+\.\s*/,"");if(re&&re.test(v))v=to;n.nodeValue=v}}
  function labels(){[].forEach.call(calc.querySelectorAll("label"),function(l){
    if(l.closest(".kx-stop"))return;
    txt(l,/^Nereden/,"Nereden ");if(/^Nereden/.test(l.textContent))txt(l,/^Nereden/,"Nereden ");
    txt(l,/^Nereye/,"Nereye ");txt(l,/^Gönderi boyutu/,"Gönderi ");txt(l,/^Teslim süresi/,"Süre ")});
    [].forEach.call(calc.querySelectorAll(".kx-stadd"),function(b){var t=b.textContent,n=t.replace(/\s*\((birden|if|more)[^)]*\)/i,"");if(n!==t)b.textContent=n});
    var d=document.getElementById("moreopt");if(d&&d.tagName==="DETAILS"&&!d.open)d.open=true}
  function pk(){var b=document.querySelector(".kx-chip[aria-pressed=true]");return b?b.getAttribute("data-k"):""}
  function dflt(){
    var k=pk(),nd=(k==="5"||k==="7");calc.classList.toggle("kx-nodur",nd);
    if(ez())return;
    if(nd){var t2=document.querySelectorAll("#tm button"),c=document.querySelector("#tm button[aria-pressed=true]");if(t2.length>1&&(!c||(c.getAttribute("data-t")!=="custom"&&c!==t2[1])))t2[1].click()}
    var sb=document.querySelectorAll("#svc button");if(sb.length&&!document.querySelector("#svc button[aria-pressed=true]"))sb[0].click();
    var tb=document.querySelectorAll("#tm button");if(tb.length>1&&!document.querySelector("#tm button[aria-pressed=true]"))tb[1].click()}
  function ready(){var f=document.getElementById("from"),t=document.getElementById("to");if(!f||!t||!t.value)return false;if(!ez()&&!f.value)return false;
    var ok=function(e){return /,/.test(e.value)||/^CITY:/.test(e.value)||!!e.dataset.ll};
    var st=[].every.call(calc.querySelectorAll(".kx-stop input.ip-q,.kx-stop input[id$=Iq]"),function(){return true});
    return (ez()||ok(f))&&ok(t)&&!!(svc.value||"").trim()}
  function sig(){var a=[svc.value];["from","to","kg","tmc"].forEach(function(i){var e=document.getElementById(i);a.push(e?(e.value+"|"+(e.dataset&&e.dataset.d)):"")});
    [].forEach.call(calc.querySelectorAll("#svc button,#tm button"),function(b){a.push(b.getAttribute("aria-pressed"))});
    [].forEach.call(calc.querySelectorAll(".kx-stop input"),function(i){a.push(i.value)});return a.join("~")}
  var last="",tmr=0;
  function zero(k){pr.className="price";pr.textContent="₺0";var _km=document.getElementById("km");if(_km)_km.textContent="";res.classList.add("kx-off");var e=document.getElementById("cerr");if(e&&!k)e.textContent=""}
  var rt=0;function tick(){labels();
    var s=sig();if(s===last)return;last=s;clearTimeout(tmr);
    if(!ready()){zero();return}
    tmr=setTimeout(function(){if(ready()){res.classList.remove("kx-off");cb.click();setTimeout(function(){var e=document.getElementById("cerr");if(e&&e.textContent){zero(1);if(/yükleniyor|loading|تحميل/i.test(e.textContent)&&rt<8){rt++;setTimeout(function(){last=null},1500)}}else rt=0},40)}else zero()},90)}
  try{if(window.IntersectionObserver){var fo=new IntersectionObserver(function(en){en.forEach(function(e){document.documentElement.classList.toggle("kx-focus",e.isIntersecting&&e.intersectionRatio>=0.2)})},{threshold:[0,0.2,0.4]});fo.observe(calc)}}catch(e){}
  zero();setTimeout(dflt,700);setTimeout(dflt,1600);setInterval(function(){dflt();tick()},250);
  document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#svc,#tm"))setTimeout(tick,60)},true);
}catch(e){}})();
;(function(){/* uzun ilçe/mahalle adları: kutuda 2 satır; sokak kutusu ipucu */
var LG=(document.documentElement.lang||"tr").slice(0,2),PH=LG==="en"?"Street, no. (optional)":LG==="ar"?"الشارع (اختياري)":"Sokak, no (varsa)";
function fit(inp){var w=inp.parentNode;if(!w)return;var o=w.querySelector(":scope>.ip-ov");if(!o){o=document.createElement("span");o.className="ip-ov";o.setAttribute("aria-hidden","true");w.appendChild(o)}
var v=inp.value||"",on=v&&document.activeElement!==inp&&inp.scrollWidth>inp.clientWidth+2;if(o.textContent!==v)o.textContent=v;w.classList.toggle("ovon",!!on);if(on){var z=13;o.style.fontSize=z+"px";while(z>10&&o.scrollWidth>o.clientWidth+1){z-=.5;o.style.fontSize=z+"px"}}}
function run(){document.querySelectorAll("#hesapla .ip-mh,#hesapla .ip-q").forEach(function(i){if(!i._fit){i._fit=1;["focus","blur","input","change"].forEach(function(e){i.addEventListener(e,function(){setTimeout(function(){fit(i)},0)})})}fit(i)});
var QP=LG==="en"?"District / area":LG==="ar"?"المنطقة / الحي":"İlçe / mahalle";document.querySelectorAll("#hesapla .ip-q").forEach(function(q){if(q.placeholder!==QP)q.placeholder=QP});document.querySelectorAll("#hesapla .ip-adr:not(.ip-ilin)").forEach(function(a){if(a.placeholder!==PH)a.placeholder=PH});document.querySelectorAll("#hesapla .ip-mh").forEach(function(m){var q=m.placeholder||"",n=q.replace(/^Mahalle seçin \(zorunlu\)$/,"Mahalle seçin").replace(/^Mahalle seçin \(isteğe bağlı\)$/,"Mahalle (varsa)").replace(/^Choose a neighbourhood \(required\)$/,"Neighbourhood").replace(/ \(optional\)$/,"");if(n!==q)m.placeholder=n})}
setInterval(run,600);addEventListener("resize",run);
})();

;(function(){try{/* Tümünü temizle: hesaplayıcıyı ilk haline döndürür (hizmet seçimi kalır) */
var calc=document.querySelector("#hesapla .calc"),fe=document.getElementById("from");if(!calc||!fe||calc.__kxr)return;calc.__kxr=1;
var form=fe.closest(".field").parentNode,LG=(document.documentElement.lang||"tr").slice(0,2);
var b=document.createElement("button");b.type="button";b.className="kx-rst";b.hidden=true;b.textContent=LG==="en"?"↺ Clear all":LG==="ar"?"↺ مسح الكل":"↺ Temizle";b.setAttribute("data-ev","calc_reset");
var hd=calc.querySelector(".kx-hd"),ar=hd&&hd.querySelector(".kx-ara");if(ar)hd.insertBefore(b,ar);else{form.classList.add("kx-rsth");form.insertBefore(b,form.firstChild)}
function filled(){return [].some.call(form.querySelectorAll("input.ip-q,input.ip-mh,input.ip-adr,#kg,#tmc"),function(i){return i.value&&i.value.trim()&&!(i.id==="kg"&&!i.offsetParent)})||!!form.querySelector(".kx-strm")}
setInterval(function(){var f=filled();if(b.hidden===f)b.hidden=!f},400);
function ev(e,t){e.dispatchEvent(new Event(t,{bubbles:true}))}
b.addEventListener("click",function(){
  for(var k=0;k<12;k++){var r=form.querySelector(".kx-strm");if(!r)break;r.click()}
  var ez=document.querySelector(".kx-ezf.on");if(ez)ez.click();
  ["from","to"].forEach(function(id){var s=document.getElementById(id+"Il");if(s){s.value="";ev(s,"change")}var q=document.getElementById(id+"Iq");if(q)q.value="";var m=document.getElementById(id+"Mh");if(m)m.value="";
    var a=document.getElementById(id+"Adr");if(a){a.value="";delete a.dataset.auto;ev(a,"input")}var h=document.getElementById(id+"AdrH");if(h)h.hidden=true;
    var e=document.getElementById(id);if(e){e.value="";e.dataset.d="";delete e.dataset.ll;e.dataset.mh="";ev(e,"input")}});
  ["toIlac","kg","tmAl"].forEach(function(id){var e=document.getElementById(id);if(e&&e.value){e.value="";ev(e,"input")}});
  var tc=document.getElementById("tmc");if(tc)tc.value="";
  var sb=document.querySelector("#svc button");if(sb&&sb.offsetParent)sb.click();
  var tb=[].filter.call(document.querySelectorAll("#tm button"),function(x){return /^90/.test(x.getAttribute("data-t")||"")})[0];if(tb&&tb.offsetParent)tb.click();
  [].forEach.call(calc.querySelectorAll(".bad"),function(x){x.classList.remove("bad")});[].forEach.call(calc.querySelectorAll(".ip-loch,.kx-ez-h"),function(x){x.textContent="";x.hidden=true});
  var ce=document.getElementById("cerr");if(ce)ce.textContent="";b.hidden=true;
  var r=calc.getBoundingClientRect();if(r.top<0)window.scrollTo({top:scrollY+r.top-70,behavior:"smooth"})});
}catch(e){}})();
