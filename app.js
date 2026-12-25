/*
 * BOZOKLUHAN Harita Okuyucu - Uygulama
 * Tasarım ve Geliştirme: Yasin HAN
 */
(function () {
  'use strict';
  var BZK = window.BZK;
  var $ = function (id) { return document.getElementById(id); };
  var Android = window.Android || null;

  // ───────────────────────── ayarlar ─────────────────────────
  var SETTINGS_KEY = 'bzk_harita_ayar_v1';
  var S = { v: 4, base: 'google_hyb', colorMode: '#000000', parcelLabels: true, texts: true, points: true, fill: false, defDatum: 'ITRF', defDom: 33, askCrs: false, remember: true };
  try { var saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'); for (var k in saved) S[k] = saved[k]; } catch (e) { /* yok */ }
  S.remember = true;
  var APP_VER = '3.22.77';
  var WHATSNEW = '(3.22.77) Merkez isareti (arti) ekran ortasina (gercek harita merkezine) geri alindi; konum dugmesine basinca konum noktasi ile merkez isareti UST USTE gelir. · OZNITELIK: cok uzun Nitelik bilgisi artik etiketin altina tam genislikte ve kademeli kuculen fontla sigdirilir (tasmaz). · GERI TUSU uygulamadan ANINDA cikarma sorunu giderildi (Play/API 36): predictive-back kapatildi; geri tusu once acik pencereleri kapatir, ana ekranda cikis onayi sorar. · Ust baslik (HARITA OKUYUCU) telefonun durum cubugu (saat/pil) ile cakismasin diye ust guvenli alan boslugu daha guvenilir uygulanir. --- (3.22.76) Deneme suresi 7 gunden 30 gune cikarildi. --- (3.22.75) 2. ekran giris oku (alt bardaki sag ok) geri geldi: alt navigasyon cubugu bosluku (--safe-b) eklenince alt arac cubugu buyumus, giris oku ve ortofoto kaydirma dugmeleri onun arkasinda kalmisti; alt konumlarina --safe-b eklenerek cubugun ustune tasindi. --- (3.22.74) Play (API 36) surumunde telefonun ust bar (saat/sarj/pil) ve alt navigasyon cubugu ile cakisma giderildi: sistem cubugu bosluklari (insets) native olarak CSS e aktarilip ust/alt cubuklar guvenli alana tasindi (her iki ekranda). --- (3.22.73) Google Play (AAB) surumu icin: Android 16 (API 36) kenardan-kenara zorunlulugunda ust bar cakismasi ve 2. ekran kontrollerinin gizlenmesi, sistem cubugu bosluklarinin (insets) WebView e uygulanmasiyla giderildi. Telefona kurulan APK (API 34) zaten 3.22.69 ile birebir. --- (3.22.72) 3.22.69 ile birebir ayni ozellikler geri getirildi. Sebep: hedef API 36, Android 15/16 da edge-to-edge zorlamasini acip bazi butonlari/ozellikleri sistem cubuklari altina itip gizliyordu. Telefona kurulan APK hedef API 34 e dondurulerek tum ozellikler ve 2. ekran birebir geri geldi; Play (AAB) surumunde API 36 korunup edge-to-edge opt-out eklendi. --- (3.22.71) Google Play (Android Studio) projesi hatasiz derlenecek sekilde guncellendi; pusula kodundaki decompile kaynakli degisken adi duzeltildi. Uygulama ozellikleri/arayuzu 3.22.69 ile birebir ayni. --- (3.22.70) Google Play yayini icin hazirlik: hedef Android surumu API 36 (Android 16) yapildi. --- (3.22.69) 2. ekrandaki ANA EKRAN ve konum hassasiyeti butonlarina ince beyaz cerceve eklendi. Guncelleme sonrasi acilista cikan "Yenilikler" penceresi artik gosterilmiyor. --- (3.22.68) 2. EKRAN ETIKET DONMASI cozuldu: ada/parsel numara ve yazi etiketleri Canvas uzerine ciziliyordu; yol tarifinde harita her donusunde onlarca karo x onlarca yazi yeniden cizilip donma yapiyordu. Artik AKTIF navigasyonda etiketler gecici gizlenir ve karolar daha dusuk cozunurlukte (daha az islem) cizilir; yol tarifi bitince etiketler ve net cizim geri gelir. · 2. ekran konum hassasiyeti yazisi cerceve ortasina alindi. --- (3.22.67) KONUM DOGRULUGU: Ilk konum dogru gelip sonra YANLIS yere atlama sorunu cozuldu; GPS calistiktan sonra kaba AG (wifi/baz) konumu artik araya girip isareti uzaga atmiyor (GPS 45 sn susarsa ancak yedek olarak kullanilir). · YENI SARI KONUM DUGMESI: 1. ekranda (S) solunda, 2. ekranda (MKD) altinda, ayni boyutta; gorevi yalnizca konumu getirip yaklastirmaktir. · 2. ekranda konum hassasiyeti (± m) ust sagdaki ANA EKRAN butonunun solunda gosterilir. · 2. EKRAN DONMASI azaltildi: harita yon dönüşü daha seyrek (yalniz 12°+ sapmada, kademesiz) yapiliyor, cok daha az yeniden-cizim. --- (3.22.66) Tam genislik satirindaki "SECILEN YERE GIT" yazisi daha hos/dengeli gorunsun diye biraz kucultuldu (14 -> 12,5 px). --- (3.22.65) "SECILEN YERE GIT" kirpilma sorunu GERCEKTEN cozuldu: onceki surumde eski bir stil kurali (daha yuksek oncelikli) yesil butonu tek satira sikistirip 9.5 px yaziyla kirpiyordu; o kural kaynaginda duzeltildi. Buton artik KENDI TAM GENISLIK satirinda, 14 px tam yaziyla, dar kartta bile kirpilmadan gorunur. --- (3.22.64) Yol tarifi kartindaki yesil "SECILEN YERE GIT" butonu artik KENDI TAM GENISLIK satirinda (altta), IPTAL ve mini dugmeler ust satirda; boylece dar kartta bile yazi KIRPILMAZ, tam ve muntazam gorunur (1. ve 2. ekran). --- (3.22.63) Yol tarifi kartindaki yesil "SECILEN YERE GIT" yazisi, daraltilmis karta tek satirda duzgun sigacak sekilde biraz kucultuldu (muntazam gorunum). --- (3.22.62) ANA EKRANDA yol tarifi / "SECILEN YERE GIT" karti artik YOL TARIFI ve TKGM PRS GIR butonlarinin SOLUNDA ve ayni hizada durur; sutun bazinda daraltildi (sag dugme sutununu ortmez) ve pusula altindaki KIBLE/yon yazilarini kapatmaz. --- (3.22.61) ANA EKRANDA yol tarifi karti sutun bazinda daraltildi; TKGM PRS GIR butonunun karsisina gelir ve pusula altindaki yon yazisini kapatmaz. MERKEZ ISARETI (arti) ekran ortasindan yaklasik 1 cm asagi alindi; merkez koordinati da artik tam bu noktadan okunur. YOL TARIFI: GPS konumu yoksa rota MERKEZ ISARETINDEN baslar (GPS varsa yine konumdan). --- (3.22.60) 2. EKRANDA yol tarifi karti artik sag ustteki KONUM dugmesinin HIZASINA (ustu ayni, solunda) yerlesir. 2. ekrana ILK GECISTEKI kisa takilma azaltildi: karti hemen dogru yere alip agir yeniden-boyutlandirmayi iki kareye yaydik (uyduda yeni gorunen alan yuklenirken olan kisa bekleme normaldir). Bilgi kartindaki DIGER DETAY yazisi biraz daha kucultuldu. --- (3.22.59) Konum noktasi ile yon oku arasindaki bosluk yariya indirildi. Kullanilmayan test/hata-ayiklama kancalari temizlendi (islevsellik ayni; derleme zaten olu kodu atar). --- (3.22.58) YOL TARIFI DONMASI giderildi: navigasyonda harita her kucuk yon degisiminde donup tum haritayi (karolari/parselleri) yeniden ciziyordu. Artik (1) harita donusu en fazla yarim saniyede bir, (2) karo yeniden-cizim araligi uzatildi, (3) cok sik GPS gelirse navigasyon hesaplari sinirlandi. Boylece 1. ve 2. ekranda yol tarifi akici calisir. Konum noktasi ile yon oku arasindaki bosluk biraz daha acildi. --- (3.22.57) Konum noktasi ile yon oku ARASINA bosluk kondu. Yon oku artik YALNIZCA yol tarifi aktifken ve hareket halindeyken gorunur; yol tarifi yoksa ok cikmaz. Konum dugmesi haritayi kaydirinca ARTIK BEYAZA DONMEZ: takip kapaliyken belirgin mavi (beyaz yerine) gosterilir. --- (3.22.56) Konum noktasindaki kirmizi halka INCELTILDI (1 px); yon oku daha UZUN ve SIVRI yapildi. OZNITELIK etiketi: satirlar buyuyunce panel kayiyordu; panel yuksekligi ekrana gore ayarlandi, baslik ve alt yesil serit sabit kalir, bilgiler gereksiz kaymaz. --- (3.22.55) OZNITELIK satirlari biraz buyutuldu; alt yesil serit de ustteki satirlarla ayni boyda. Konum NOKTASINA ince PARLAK KIRMIZI halka eklendi (uyduda net gorunur), yon oku biraz buyutuldu. Not: haritayi kaydirinca konum dugmesi "takip"ten cikip acik duruma gecer (harita geri ziplamasin diye); dugme beyaz cercevesiyle o durumu gosterir, tekrar dokununca konuma kilitlenir. --- (3.22.54) OZNITELIK alt serit: "DIGER DETAY" kucultulup TEK SATIRA alindi, serit biraz daha daraltildi. GPS Izi menusundeki "Kayitli Izler · Ayri Ayri Kaydet / Sil" yazisi iki satirli (baslik + alt satir) duzene alindi. PRS GTR sari cercevesi biraz inceltildi (parlaklik korundu). Konum (merkez) dugmesine ince BEYAZ cerceve eklendi. --- (3.22.53) OZNITELIK alt yesil serit: "DIGER DETAY" buyuk harf + kucuk yazi; Kaynak satiri kucultulup 2 satira sigdirildi; iki yarim ayni yesil tonda; serit yuksekligi daraltildi. ZEMIN TIP artik Detaydaki "zeminKmdurum" alanindan dogru yazilir. GPS IZI: yeni iz baslatirken her ize AYRI AD verilebilir (iz listesinde ve dosya adinda bu ad kullanilir). PRS GTR butonundaki sari cerceve PARLAK/NET yapildi. --- (3.22.52) OZNITELIK alt yesil serit ikiye bolundu: solda "Kaynak: parselsorgu.tkgm.gov.tr" (dokununca TKGM Parsel Sorgu acilir), sagda alt alta "Diger / Detay". Zemin Tip icin daha cok alan adi denenir. ONERI/HATA ekranina E-POSTA (yasinhan@gmail.com) secenegi eklendi. BAYRAGA dokununca artik dogrudan tum haritalar cevrimdisi icin kaydedilir ve hizlica cikilir (onaysiz); GERI tusunda onay sorulur. Cikista TUM haritalar cevrimdisi icin kaydedilir. PRS GTR butonuna KOYU SARI cerceve eklendi. GPS IZI: iz artik GPKG (GeoPackage) olarak da kaydedilir (QGIS/Netcad uyumlu); her kayitli iz tek tek (satirdaki indirme dugmesi) veya secilenler AYRI AYRI dosyalara kaydedilebilir. --- (3.22.51) KAYITLI sekmesindeki toplu islemlerde (secilenleri kapat/sil, klasor sil, mukerrer sil) her dosyada tum harita yeniden cizilip liste bastan kuruldugu icin SANIYE SAYACI durabiliyor ve binlerce dosyada cokme olabiliyordu; artik agir islem dosya basina DEGIL, is bitince BIR kez yapiliyor - sayac akar, 5000+ dosyada bile donma/cokme olmaz. OZNITELIK BILGISI karti artik Detay ile AYNI kaynaktan DOLU gelir (Il satiri eklendi; Il/Ilce/Mahalle/Ada/Parsel/Tapu Alani dolu; Tapu Alani yoksa hesaplanan alan yazilir); satirlar ve alt yesil buton daraltildi, uzun Nitelik alt satira sigar. GERI tusuna ve BAYRAGA basinca artik once kucuk bir CIKIS UYARISI sorulur (yanlislikla kapanmaz). TKGM PRS GIR butonuna KIRMIZI cerceve, GIT butonuna MAVI cerceve eklendi. Yol tarifi karti artik sag taraftaki YOL TARIFI / TKGM PRS GIR butonlarinin ALTINA konur, ustune binmez. "SECILEN YERE GIT" ile 2. ekrana gecis hafifletildi (donma giderildi). Menu > HATA BILDIR / ONERI eklendi: mesajiniz surum+cihaz bilgisiyle paylasim ekraninda acilir. --- (3.22.50) "TKGM PRS GIR" butonu "S" butonundaki gibi MAVI renge getirildi. --- (3.22.49) "TKGM PRS GIR" butonu TKGM Parsel Sorgu giris ekranini andiracak renge getirildi (koyu lacivert + kirmizi e-Devlet). GIT butonu, gidilecek yer (GIT) listesinde kayit VARKEN KIRMIZI olur, bos iken yesil. Izinsiz kullanim korumasi guclendirildi: APK yeniden imzalanmis / degistirilmis (yetkisiz kopya) ise uygulama calismaz. --- (3.22.48) Acilista EN SON bakilan (yakinlastirilmis) ekran yine geri gelir - varsayilan genis gorunum artik kayitli son gorunumu ezmiyor. "MUKERRER ADA/PARSEL DENETIMI" butonu siyah kalin yaziyla okunakli. Silme islemlerinin TAMAMI (mukerrer kayit, mukerrer ada/parsel, klasor sil, tum haritalari kalici sil, secilenleri kapat/sil) artik PARCALI/ASENKRON: saniye sayaci calisir, binlerce dosyada donma/cokme olmaz. --- (3.22.47) CEVRIMDISI: bakilan uydu/altlik kareleri artik OTOMATIK kaydedilir (gezerken arka planda; Menu > Cevrimdisi Altlik\'tan kapatilabilir) - internetsizken o bolge haritada gorunur. Internet yoksa yol rotasi yerine KUS UCUSU yonlendirme surer (net mesajla). Acilan harita dosyalari zaten Kayitli\'da kalici saklanir. Kurulum APK silme: izin verildiyse her acilista (guncelleme APK\'si dahil) sessizce silinir; izin yoksa silmeden calismaz. --- (3.22.46) Ana ekrandaki mavi buton PRS GTR oldu. "Secilenleri Kapat / Sil" gibi toplu islemler artik PARCALI/ASENKRON yurutulur: cok sayida (binlerce) dosyada DONMA ve COKME olmaz, saniye sayaci ilerler ve N/M ilerlemesi gorunur. Oznitelik Bilgisi karti TKGM parsellerinde her zaman alttaki Bilgi butonuyla acilir. --- (3.22.45) OZNITELIK BILGISI: TKGM parseline (veya oznitelikli parsele) dokunup Bilgi\'ye basinca TKGM Parsel Sorgu\'daki gibi karti acilir (Il, Ilce, Mahalle/Koy, Mahalle No, Ada, Parsel, Tapu Alani, Nitelik, Mevkii, Zemin Tip, Pafta); altta Kose Koordinatlari/Detay. GIT+ yesil ve Mukerrer buton yazilari koyulastirildi. Kayitli sekmesinde SECILENLERI AC/KAPAT/SIL butonlarina secili SAYISI eklendi. Kurulum-APK denetimi dosya ac/kapatta cokmeyi onlemek icin sadelestirildi (yalniz gerekince calisir). --- (3.22.44) Secili parsel cubugundaki GIT+ butonu YESIL yapildi. MUKERRER ADA/PARSEL DENETIMI eklendi (Menu > Yedekleme): ayni koy/mahalle icinde cift ada/parsel kayitlarini bulup bilgisini listeler. TUM HARITALARI KALICI SIL butonu eklendi (Menu alt kisim): tum harita dosyalarini telefondan kalici siler (geri alinamaz). Kurulumdan sonra kurulum APK\'si silinmeden uygulama acilmaz (silmeye zorlar). --- TKGM parsel servisi v8.1\'e gecti ve e-Devlet girisi (Authorization Bearer / JWT) ZORUNLU oldu; eski v3 servisi kapandi (bu yuzden parsel gelmiyordu). Artik "TKGM PRS GIR" ile UYGULAMA ICINDE kendi e-Devlet sifrenizle giris yapinca oturum belisi (JWT) otomatik alinir ve hem haritaya dokununca hem PRS GIT (ada/parsel) ile parsel getirme isteklerine Bearer olarak eklenir; v8.1 endpoint kullanilir. Oturum yoksa/suresi bitmisse kullanici girise yonlendirilir. TKGM butonu: parsel getirme ACIK iken YESIL, kapali iken beyaz.';
  var CM_OLD = { black: '#000000', white: '#ffffff', yellow: '#ffeb3b' };
  if (CM_OLD[S.colorMode]) S.colorMode = CM_OLD[S.colorMode];
  if (S.v === 3) { S.v = 4; S.askCrs = false; }
  if (S.v !== 4 && S.v !== 3) { S.v = 4; S.base = 'google_hyb'; S.askCrs = false; S.colorMode = '#000000'; S.parcelLabels = true; }
  function saveSettings() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(S)); } catch (e) { /* yok */ } }
  function defaultKey() { return (S.defDatum === 'ED50' ? 'ED50_TM_' : 'ITRF_TM_') + S.defDom; }
  // Ekranda açık bir haritanın koordinat sistemi (ortofoto varsayılanı bununla eşleşsin ki üst üste otursun)
  function activeMapCrs() { try { var on = datasets.filter(function (d) { return d.onMap !== false && !d.hidden && d.crs && d.crs.key; }); var ds = on[on.length - 1] || datasets.filter(function (d) { return d.crs && d.crs.key; }).pop(); return ds ? ds.crs : null; } catch (e) { return null; } }

  // ───────────────────────── yardımcılar ─────────────────────────
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(n, d) { if (!isFinite(n)) return '-'; return n.toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function fix(n, d) { return isFinite(n) ? n.toFixed(d) : '-'; }
  function cdec() { return S.coordDec === 2 ? 2 : 3; }
  var toastTimer;
  function toast(msg, ms) {
    var t = $('toast'); t.textContent = msg; t.classList.remove('hidden', 'pt-toast');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.add('hidden'); }, ms || 2600);
  }
  var W_ADD = 'LÜTFEN BEKLEYİNİZ…\nEKLENİYOR', W_DEL = 'LÜTFEN BEKLEYİNİZ…\nSİLİNİYOR';
  var W_OPEN = 'LÜTFEN BEKLEYİNİZ…\nAÇILIYOR', W_CLOSE = 'LÜTFEN BEKLEYİNİZ…\nKAPATILIYOR';
  function busy(text, fn) { loading(true, text); setTimeout(function () { try { fn(); } finally { loading(false); } }, 40); }
  function fixMoji(n) { return BZK.trName(n); }   // bozuk Türkçe adlar onarılır
  var BATCH = 0;   // toplu açılışta dosya başına çizim/liste/odak yapılmaz; iş bitince bir kez yapılır
  var _loadT0 = 0, _loadTimer = null;
  function loadTick() { var el = $('loadingTimer'); if (!el) return; var s = (Date.now() - _loadT0) / 1000; el.textContent = (s < 10 ? s.toFixed(1) : Math.round(s)) + ' sn'; }
  function loading(on, text, force) {
    if (BATCH && !force) return;
    $('loading').classList.toggle('hidden', !on);
    if (text) $('loadingText').textContent = text;
    if (on) { if (!_loadTimer) { _loadT0 = Date.now(); loadTick(); _loadTimer = setInterval(loadTick, 100); } }   // açılıyor/kapatılıyor süre sayacı
    else { if (_loadTimer) { clearInterval(_loadTimer); _loadTimer = null; } var tl = $('loadingTimer'); if (tl) tl.textContent = ''; }
  }
  // Toplu işlemleri PARÇALI ve ASENKRON yürüt: UI donmaz (saniye sayacı ilerler), çok sayıda dosyada ÇÖKMEZ
  function runChunked(list, label, perItem, done, chunk) {
    var i = 0, total = list.length, step0 = chunk || 40;
    loading(true, label + '\n0 / ' + total, true);
    function step() {
      var end = Math.min(i + step0, total);
      for (; i < end; i++) { try { perItem(list[i], i); } catch (e) { /* atla */ } }
      if (i < total) { loading(true, label + '\n' + i + ' / ' + total, true); setTimeout(step, 0); }   // UI'a nefes aldır
      else { loading(false, null, true); if (done) done(total); }
    }
    setTimeout(step, 20);
  }
  function share(text, title) {
    if (Android && Android.share) { Android.share(text); return; }
    if (navigator.share) { navigator.share({ title: title || 'BOZOKLUHAN Harita', text: text }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { toast('Panoya kopyalandı'); });
  }
  function openUrl(url) { if (Android && Android.openUrl) Android.openUrl(url); else window.open(url, '_blank'); }
  function mercToLatLng(p) { var ll = BZK.fromMerc(p[0], p[1]); return L.latLng(ll[1], ll[0]); }

  // ───────────────────────── açılış ve bayrak ─────────────────────────
  // ═════ ANİMASYONLU AÇILIŞ ═════
  // Tam: pafta çizilir, logo pusula halkasıyla gelir, başlık harf harf, biçimler, kullanıcı adı yazılır (~2,6 sn)
  // Kısa: aynı sahne hızlandırılmış (~1,2 sn) · Kapalı: hemen açılır. Dokununca her an geçilir.
  (function splashRun() {
    var sp = $('splash'); if (!sp) return;
    var U = S.user || {}, mode = S.splashMode || 'full';
    try { if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches && mode === 'full') mode = 'short'; } catch (e) { /* yok */ }
    var t = $('spTitle'), txt = t.textContent; t.textContent = '';
    Array.prototype.forEach.call(txt, function (ch, i) { var s = document.createElement('span'); s.textContent = ch === ' ' ? ' ' : ch; s.style.setProperty('--i', i); t.appendChild(s); });
    sp.classList.add('sp-' + mode);
    var name = (U.name || '').trim(), role = [U.title, U.org].filter(function (x) { return x && String(x).trim(); }).join(' · ');
    if (name) { sp.classList.add('has-user'); $('spRole').textContent = role; }
    var done = false, timers = [];
    function end() { if (done) return; done = true; timers.forEach(clearTimeout); sp.classList.add('fade'); setTimeout(function () { if (sp.parentNode) sp.remove(); if (window.__afterSplash) window.__afterSplash(); }, 450); }
    sp.addEventListener('click', end);
    if (mode === 'off') { end(); return; }
    var fast = mode === 'short';
    if (name) {   // daktilo efekti
      var k = 0, el = $('spName');
      timers.push(setTimeout(function type() { k++; el.classList.add('typing'); el.textContent = name.slice(0, k); if (k < name.length) timers.push(setTimeout(type, fast ? 14 : 28)); }, fast ? 350 : 950));
    }
    timers.push(setTimeout(end, fast ? 1000 : 3000));   // tam açılış: 3 sn beklet sonra geç
  })();

  (function flag() {
    var cv = $('flag'), ctx = cv.getContext('2d');
    var W = cv.width, H = cv.height, off = document.createElement('canvas');
    off.width = 72; off.height = 48;
    var o = off.getContext('2d');
    // Türk bayrağı (Bayrak Kanunu oranları, 72x48)
    o.fillStyle = '#E30A17'; o.fillRect(0, 0, 72, 48);
    o.fillStyle = '#fff'; o.beginPath(); o.arc(25.5, 24, 12, 0, Math.PI * 2); o.fill();
    o.fillStyle = '#E30A17'; o.beginPath(); o.arc(28.5, 24, 9.6, 0, Math.PI * 2); o.fill();
    o.fillStyle = '#fff'; o.beginPath();
    var cx = 41, cy = 24, r = 6;
    for (var i = 0; i < 10; i++) {
      var a = Math.PI + i * Math.PI / 5; // bir ucu sola (hilale) bakan yıldız
      var rr = i % 2 ? r * 0.382 : r;
      var px = cx + rr * Math.cos(a), py = cy + rr * Math.sin(a);
      if (i === 0) o.moveTo(px, py); else o.lineTo(px, py);
    }
    o.closePath(); o.fill();
    var t = 0, slices = 36, sw = 72 / slices;
    function frame() {
      t += 0.08;
      ctx.clearRect(0, 0, W, H);
      // direk
      ctx.fillStyle = '#d9d9d9'; ctx.fillRect(2, 2, 3, H - 4);
      for (var s = 0; s < slices; s++) {
        var amp = (s / slices) * 4;
        var dy = Math.sin(t + s * 0.35) * amp;
        var shade = 0.12 * Math.cos(t + s * 0.35) * (s / slices);
        ctx.drawImage(off, s * sw, 0, sw + 0.6, 48, 6 + s * sw, 4 + dy, sw + 0.6, 48);
        if (shade) { ctx.fillStyle = shade > 0 ? 'rgba(255,255,255,' + shade + ')' : 'rgba(0,0,0,' + (-shade) + ')'; ctx.fillRect(6 + s * sw, 4 + dy, sw + 0.6, 48); }
      }
      requestAnimationFrame(frame);
    }
    frame();
  })();

  // ───────────────────────── harita ─────────────────────────
  // ── Yetkisiz/değiştirilmiş kopya koruması: APK imza sertifikası beklenenle eşleşmezse çalıştırma ──
  var __unauth = false;
  try {
    if (typeof Android !== 'undefined' && Android && Android.sigHash) {
      var __exp = '0eeafa91909727dd8e5425c72c5648fe2339b04e8cc525c85d6508d0b1fd769a';
      var __h = ''; try { __h = String(Android.sigHash() || '').toLowerCase().replace(/[^0-9a-f]/g, ''); } catch (e) { __h = ''; }
      if (__h && __h.length === 64 && __h !== __exp) __unauth = true;   // 64 hane ve farklı = yeniden imzalanmış; okunamazsa engelleme (yanlış-pozitif önlenir)
    }
  } catch (e) { __unauth = false; }
  if (__unauth) {
    document.body.innerHTML = '<div style="position:fixed;inset:0;background:linear-gradient(180deg,#0b1e3a,#07132a);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px;text-align:center;font:600 16px/1.6 Roboto,Arial,sans-serif;z-index:2147483647"><div style="font-size:42px;margin-bottom:10px">&#9940;</div><div style="font-size:19px;font-weight:900;margin-bottom:12px">YETK&#304;S&#304;Z / DE&#286;&#304;&#350;T&#304;R&#304;LM&#304;&#350; KOPYA</div><div>Bu uygulama yeniden imzalanm&#305;&#351; veya de&#287;i&#351;tirilmi&#351;. G&#252;venlik nedeniyle &#231;al&#305;&#351;t&#305;r&#305;lamaz.</div><div style="margin-top:14px">L&#252;tfen yaln&#305;zca <b>yetkili kaynaktan (Yasin HAN)</b> edinin.</div><div style="margin-top:14px;opacity:.85">&#304;leti&#351;im: 0 532 234 18 06</div></div>';
    throw new Error('unauthorized-copy');
  }
  var map = L.map('map', { zoomControl: false, maxZoom: 23, minZoom: 3, worldCopyJump: false, attributionControl: true, tap: false,
    rotate: true, bearing: 0, touchRotate: false, shiftKeyRotate: false, rotateControl: false, compassBearing: false })
    .setView([39.0, 35.2], 6);
  L.control.scale({ metric: true, imperial: false, position: 'bottomleft' }).addTo(map);
  // son görünüm (merkez + yakınlık) hatırlanır; uygulama kaldığı yerden açılır
  var viewT = 0, _viewReady = false;
  map.on('moveend', function () {
    if (!_viewReady) return;   // açılışta varsayılan (yakınlaşmamış) görünüm, kayıtlı SON görünümü EZMESİN
    clearTimeout(viewT);
    viewT = setTimeout(function () { var c = map.getCenter(); S.view = { lat: +c.lat.toFixed(7), lng: +c.lng.toFixed(7), z: map.getZoom() }; saveSettings(); }, 600);
  });
  setTimeout(function () { _viewReady = true; }, 4000);   // yedek: açılıştan sonra kaydetmeyi aç (dosya yüklemesi gecikse bile)
  function restoreView() {
    var v = S.view; if (!v || !isFinite(v.lat) || !isFinite(v.z)) { _viewReady = true; return false; }
    map.setView([v.lat, v.lng], v.z, { animate: false }); _viewReady = true; return true;
  }
  function restoreSel() {
    var s = S.lastSel; if (!s) return;
    for (var i = 0; i < datasets.length; i++) if (datasets[i].id === s.id && datasets[i].features[s.fi] && !datasets[i].features[s.fi].del) { var ds = datasets[i]; setTimeout(function () { focusFeature(ds, s.fi, true); }, 300); return; }
  }
  map.attributionControl.setPrefix('');

  var BASES = {
    google_hyb: { name: 'Google Uydu + Yol', url: 'https://mt{s}.google.com/vt/lyrs=y&hl=tr&x={x}&y={y}&z={z}', sub: '0123', attr: 'Google', max: 21, dark: true,
      prev: 'linear-gradient(135deg,#2f4a2c,#5d7247 40%,#fff 41%,#fff 43%,#7c7b5c 44%,#3d5139)' },
    google_sat: { name: 'Google Uydu', url: 'https://mt{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', sub: '0123', attr: 'Google', max: 21, dark: true,
      prev: 'linear-gradient(135deg,#2f4a2c,#5d7247 40%,#7c7b5c 70%,#3d5139)' },
    google_road: { name: 'Google Harita', url: 'https://mt{s}.google.com/vt/lyrs=m&hl=tr&x={x}&y={y}&z={z}', sub: '0123', attr: 'Google', max: 21,
      prev: 'linear-gradient(135deg,#f5f3ee,#fff 40%,#fcd581 41%,#fcd581 45%,#eae6df 46%)' },
    esri_sat: { name: 'Esri Uydu', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attr: 'Esri, Maxar', max: 19, dark: true,
      prev: 'linear-gradient(135deg,#3d5a3a,#6b7f4f 40%,#8a8a6a 70%,#4b5e48)' },
    esri_hyb: { name: 'Uydu + Yol', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      overlay: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}', attr: 'Esri', max: 19, dark: true,
      prev: 'linear-gradient(135deg,#3d5a3a,#6b7f4f 40%,#f1c24b 41%,#f1c24b 44%,#8a8a6a 45%,#4b5e48)' },
    esri_street: { name: 'Sokak', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', attr: 'Esri', max: 19,
      prev: 'linear-gradient(135deg,#f3efe6,#fff 40%,#f6d38a 41%,#f6d38a 45%,#e9e5dc 46%)' },
    esri_topo: { name: 'Topoğrafik', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', attr: 'Esri', max: 19,
      prev: 'repeating-radial-gradient(circle at 30% 60%,#e7eddc 0 6px,#d3dcc3 6px 7px)' },
    osm: { name: 'OpenStreetMap', url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', attr: '© OpenStreetMap katkıcıları', max: 19,
      prev: 'linear-gradient(135deg,#f2efe9,#aad3df 35%,#f2efe9 36%,#e8d6a5 60%,#f2efe9 61%)' },
    otm: { name: 'OpenTopoMap', url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', attr: '© OpenTopoMap (CC-BY-SA)', max: 17,
      prev: 'repeating-linear-gradient(160deg,#d9e4c4 0 5px,#c8d6ab 5px 6px)' },
    white: { name: 'Boş (Beyaz)', color: '#ffffff', prev: '#ffffff' },
    black: { name: 'Boş (Siyah)', color: '#101418', dark: true, prev: '#101418' }
  };
  var baseLayer = null, baseOverlay = null;
  function setBase(key) {
    if (!BASES[key]) key = 'google_hyb';
    S.base = key; saveSettings();
    if (baseLayer) map.removeLayer(baseLayer);
    if (baseOverlay) map.removeLayer(baseOverlay);
    baseLayer = baseOverlay = null;
    var b = BASES[key];
    $('map').style.background = b.color || '#e9eef2';
    if (b.url) {
      baseLayer = L.tileLayer(b.url, { maxNativeZoom: b.max, maxZoom: 23, attribution: b.attr, subdomains: b.sub || 'abc', crossOrigin: false, updateWhenZooming: false, updateInterval: 450, keepBuffer: 3 }).addTo(map);
      baseLayer.bringToBack();
    }
    if (b.overlay) baseOverlay = L.tileLayer(b.overlay, { maxNativeZoom: b.max, maxZoom: 23 }).addTo(map);
    if (vector) { vector.bringToFront(); vector.redraw(); }
    renderBaseGrid();
  }

  // ───────────────────────── veri kümeleri ─────────────────────────
  var datasets = [];
  var DS_COLORS = ['#ff3d00', '#00b8d4', '#ffd600', '#d500f9', '#00c853', '#ff6d00'];

  function luminance(hex) {
    if (!hex || hex[0] !== '#') return 0.5;
    var r = parseInt(hex.substr(1, 2), 16), g = parseInt(hex.substr(3, 2), 16), b = parseInt(hex.substr(5, 2), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }
  var TK_RED = '#e53935';
  function tkKind(name) {
    var n = String(name || '').toLocaleUpperCase('tr').replace(/İ/g, 'I').replace(/Ş/g, 'S').replace(/Ç/g, 'C').replace(/Ü/g, 'U').replace(/Ö/g, 'O').replace(/Ğ/g, 'G').replace(/[\s.-]+/g, '_');
    if (/^TK_?(PARSEL|ADA)/.test(n) || /(^|[_:])PARSEL/.test(n)) return 1;
    if (/^TK_/.test(n) || /(^|[_:])(YAPI|BINA|IRTIFAK|MUHDESAT|MUSTEMILAT|MUSTAKIL)/.test(n)) return 2;
    return 0;
  }
  function layerTk(ds, li) { var l = ds.layers[li]; if (!l) return 0; if (l._tk == null) { l._tk = tkKind(l.name); } return l._tk; }
  function featColor(ds, f) {
    var tk = layerTk(ds, f.layer);
    if (tk === 2) return S.otherColor || TK_RED;
    if (tk === 1 && !ds.lineColor && (!S.colorMode || S.colorMode === 'auto')) return '#000000';
    if (ds.lineColor) return ds.lineColor;
    if (S.colorMode && S.colorMode !== 'auto') return S.colorMode;
    var c = f.color || (ds.layers[f.layer] && ds.layers[f.layer].color) || ds.defColor;
    var dark = BASES[S.base] && BASES[S.base].dark;
    var lum = luminance(c);
    if (!dark && lum > 0.85) return '#111111';
    if (dark && lum < 0.12) return '#ffffff';
    return c;
  }

  // ── vektör çizim katmanı (karo tabanlı kanvas) ──
  var WORLD = 2 * Math.PI * 6378137, HALF = WORLD / 2;
  var VectorLayer = L.GridLayer.extend({
    // updateInterval büyük: harita dönerken (yol tarifi) karo yeniden-çizimi sık tetiklenmez → DONMA olmaz
    options: { tileSize: 256, maxZoom: 23, updateWhenZooming: false, updateInterval: 450, keepBuffer: 3, pane: 'overlayPane' },
    createTile: function (coords) {
      var tile = document.createElement('canvas');
      // 2. EKRAN DONMASI: yol tarifinde harita dönerken karolar sürekli yeniden çizilir. Aktif navigasyonda
      // çözünürlüğü (DPR) düşür → her yeniden-çizim ~%60 daha az piksel işler, donma azalır. Durunca yine net çizilir.
      var navLite = !!(nav && nav.active);
      var dpr = Math.min(window.devicePixelRatio || 1, navLite ? 1.5 : 2.5);
      tile.width = 256 * dpr; tile.height = 256 * dpr;
      try { drawTile(tile.getContext('2d'), coords, dpr, navLite); } catch (e) { console.error(e); }
      return tile;
    }
  });
  var vector = new VectorLayer().addTo(map);

  // ── Ortofoto altlık: parsellerin ALTINDA, uydu/altlık karolarının ÜSTÜNDE ──
  map.createPane('orthoPane');
  map.getPane('orthoPane').style.zIndex = 300;        // tilePane 200 < orthoPane 300 < overlayPane 400
  map.getPane('orthoPane').style.pointerEvents = 'none';
  // Coğrafi referanslı (projeksiyon kökenli, kuzeyi yukarı) görüntüyü 3 köşeyle yerine oturtan katman.
  var OrthoOverlay = L.Layer.extend({
    initialize: function (url, tl, tr, bl, opts) { this._url = url; this._tl = L.latLng(tl); this._tr = L.latLng(tr); this._bl = L.latLng(bl); L.setOptions(this, opts || {}); },
    onAdd: function (map) {
      this._map = map;
      if (!this._img) {
        var img = this._img = L.DomUtil.create('img', 'ortho-img');
        img.style.position = 'absolute'; img.style.left = '0'; img.style.top = '0';
        img.style.transformOrigin = '0 0'; img.style.pointerEvents = 'none';
        img.style.opacity = this.options.opacity != null ? this.options.opacity : 1;
        img.alt = ''; img.onload = L.Util.bind(this._reset, this); img.src = this._url;
      }
      (map.getPane(this.options.pane) || map.getPanes().overlayPane).appendChild(this._img);
      map.on('zoom zoomend viewreset move moveend rotate', this._reset, this);
      this._reset();
    },
    onRemove: function (map) {
      if (this._img && this._img.parentNode) this._img.parentNode.removeChild(this._img);
      map.off('zoom zoomend viewreset move moveend rotate', this._reset, this);
    },
    setOpacity: function (o) { this.options.opacity = o; if (this._img) this._img.style.opacity = o; return this; },
    _reset: function () {
      if (!this._map || !this._img) return;
      var w = this._img.naturalWidth, h = this._img.naturalHeight; if (!w || !h) return;
      var p0 = this._map.latLngToLayerPoint(this._tl), p1 = this._map.latLngToLayerPoint(this._tr), p2 = this._map.latLngToLayerPoint(this._bl);
      this._img.style.width = w + 'px'; this._img.style.height = h + 'px';
      // piksel (0,0)→p0 (sol-üst), (w,0)→p1 (sağ-üst), (0,h)→p2 (sol-alt)
      var a = (p1.x - p0.x) / w, b = (p1.y - p0.y) / w, c = (p2.x - p0.x) / h, d = (p2.y - p0.y) / h;
      this._img.style.transform = 'matrix(' + a + ',' + b + ',' + c + ',' + d + ',' + p0.x + ',' + p0.y + ')';
    }
  });

  function drawTile(ctx, coords, dpr, navLite) {
    if (!datasets.length) return;
    var z = coords.z, res = WORLD / (256 * Math.pow(2, z));
    var x0 = -HALF + coords.x * 256 * res, yT = HALF - coords.y * 256 * res;
    var pad = 4 * res;
    var box = { minX: x0 - pad, minY: yT - 256 * res - pad, maxX: x0 + 256 * res + pad, maxY: yT + pad };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    var minPx = 0.6 * res;
    var showText = S.texts && !navLite, showPts = S.points && z >= 14;   // navLite: aktif navigasyonda yazı etiketleri çizilmez → dönerken donma yok (durunca geri gelir)
    for (var d = 0; d < datasets.length; d++) {
      var ds = datasets[d];
      if (ds.hidden) continue;
      var hits = ds.tree.search(box);
      if (!hits.length) continue;
      hits.sort(function (a, b) { return a.i - b.i; });
      var layers = ds.layers;
      var texts = [], pts = [];
      ctx.lineWidth = (z >= 18 ? 2.1 : z >= 15 ? 1.8 : 1.5) * (S.lineW || 1);
      ctx.lineJoin = 'miter'; ctx.miterLimit = 3; ctx.lineCap = 'butt';
      var curCol = null, open = 0;
      var flush = function () { if (!open) return; if (S.fill) { ctx.fillStyle = hexA(curCol, 0.16); ctx.fill('evenodd'); } ctx.strokeStyle = curCol; ctx.stroke(); open = 0; };
      for (var h = 0; h < hits.length; h++) {
        var f = hits[h].f;
        if (f.del || (layers[f.layer] && layers[f.layer].visible === false)) continue;
        if (f.g === 'T') { if (showText) texts.push(f); continue; }
        if (f.g === 'P') { if (showPts || (f.pin && z >= 12)) pts.push(f); continue; }
        var bw = f.bb[2] - f.bb[0], bh = f.bb[3] - f.bb[1];
        var col = featColor(ds, f);
        if (bw < minPx && bh < minPx) { // çok küçük: nokta
          ctx.fillStyle = col; ctx.fillRect((f.bb[0] - x0) / res, (yT - f.bb[3]) / res, 1, 1); continue;
        }
        if (S.fill || col !== curCol || open >= 200) { flush(); curCol = col; ctx.beginPath(); }   // dolgu açıkken eskisi gibi tek tek
        if (f.g === 'A') {
          for (var p = 0; p < f.m.length; p++) for (var r = 0; r < f.m[p].length; r++) pathRing(ctx, f.m[p][r], x0, yT, res, true);
        } else {
          for (var l = 0; l < f.m.length; l++) pathRing(ctx, f.m[l], x0, yT, res, false);
          if (S.fill) { ctx.strokeStyle = col; ctx.stroke(); curCol = null; continue; }
        }
        open++;
      }
      flush();
      for (var q = 0; q < pts.length; q++) {
        var pf = pts[q], px = (pf.m[0] - x0) / res, py = (yT - pf.m[1]) / res;
        var pc = featColor(ds, pf);
        if (pf.pin) {   // KML noktası → bayrak/pin + ad
          drawPin(ctx, px, py, pc);
          if (pf.name && z >= 15) drawLabel(ctx, pf.name, px + 10, py - 13, 11, 0, pc, 'left', 'bottom');
        } else {
          ctx.fillStyle = pc;
          ctx.beginPath(); ctx.arc(px, py, z >= 18 ? 2.6 : 1.8, 0, Math.PI * 2); ctx.fill();
          if (z >= 19 && pf.name) drawLabel(ctx, pf.name, px + 4, py - 4, 11, 0, pc, 'left', 'bottom');
        }
      }
      for (var t = 0; t < texts.length; t++) {
        var tf = texts[t];
        if (tf.pno && S.parcelLabels) continue;
        var hp = (tf.h || 1) * (tf.ms || 1) / res;
        if (hp < 4.5) continue;
        if (hp > 400) hp = 400;
        var tx = (tf.m[0] - x0) / res, ty = (yT - tf.m[1]) / res;
        var al = textAlign(tf);
        drawLabel(ctx, tf.text, tx, ty, hp, tf.rot || 0, numColor(ds, tf) || featColor(ds, tf), al[0], al[1]);
      }
      if (S.parcelLabels && !navLite && ds.labelTree) drawParcelLabels(ctx, ds, x0, yT, res, z);   // navLite: ada/parsel numara etiketleri aktif navigasyonda çizilmez (donma önlenir)
    }
  }
  function drawPin(ctx, x, y, col) {   // KML/nokta için kırmızı küre (top) işareti
    ctx.save();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    var hy = y - 14, r = 5.2;   // kürenin merkezi (tam konum tabanda)
    ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, hy); ctx.stroke();   // kısa direk
    ctx.fillStyle = 'rgba(0,0,0,.28)';
    ctx.beginPath(); ctx.ellipse(x, y + 1.5, 3.4, 1.4, 0, 0, Math.PI * 2); ctx.fill();   // yere gölge
    var g = ctx.createRadialGradient(x - r * 0.4, hy - r * 0.45, r * 0.2, x, hy, r);
    g.addColorStop(0, '#ff9a8c'); g.addColorStop(0.45, '#e53327'); g.addColorStop(1, '#9c1a12');   // kırmızı küre (3B ışık)
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, hy, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    ctx.beginPath(); ctx.arc(x - r * 0.38, hy - r * 0.42, r * 0.28, 0, Math.PI * 2); ctx.fill();   // parlama noktası
    ctx.fillStyle = '#9c1a12';
    ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill();   // taban noktası (tam konum)
    ctx.restore();
  }
  // Ada / parsel numarası yazıları (dosyadaki ADA, ADANO, PARSEL_NO … yazıları) numara rengi ayarına uyar
  function numColor(ds, tf) {
    var lc = S.labelColor || 'auto'; if (lc === 'auto') return null;
    var l = ds.layers[tf.layer], n = l ? String(l.name).toLocaleUpperCase('tr').replace(/İ/g, 'I') : '';
    if (!(tf.pno || layerTk(ds, tf.layer) === 1 || /ADA|PARSEL|PARSELNO|NUMARA/.test(n))) return null;
    if (lc === 'line') return ds.lineColor || (S.colorMode && S.colorMode !== 'auto' ? S.colorMode : '#000000');
    return lc;
  }
  function drawParcelLabels(ctx, ds, x0, yT, res, z) {
    var m = 80 * res;
    var hits = ds.labelTree.search({ minX: x0 - m, minY: yT - 256 * res - m, maxX: x0 + 256 * res + m, maxY: yT + m });
    var dark = BASES[S.base] && BASES[S.base].dark;
    var lineC = ds.lineColor || (S.colorMode !== 'auto' ? S.colorMode : null);
    var lc = S.labelColor || 'auto';
    var col = lc === 'line' && lineC ? lineC : (lc !== 'auto' && lc !== 'line') ? lc : (lineC && luminance(lineC) > 0.6 ? lineC : dark ? '#ffffff' : '#000000');
    var lumL = luminance(col);
    dark = lumL > 0.6 ? true : (dark && lumL < 0.35 ? 'w' : false);
    for (var i = 0; i < hits.length; i++) {
      var it = hits[i], f = it.f;
      if (ds.layers[f.layer] && ds.layers[f.layer].visible === false) continue;
      var wpx = (f.bb[2] - f.bb[0]) / res, hpx = (f.bb[3] - f.bb[1]) / res;
      if (wpx < 30 || hpx < 16) continue;                       // parsel ekranda çok küçük
      var size = Math.round(Math.max(12, Math.min(17, Math.min(wpx / (it.txt.length * 0.7), hpx * 0.5))));
      var x = Math.round((it.minX - x0) / res), y = Math.round((yT - it.minY) / res);
      ctx.save();
      ctx.font = '800 ' + size + 'px Roboto, Arial, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (dark) { ctx.lineWidth = 1.4; ctx.strokeStyle = dark === 'w' ? '#ffffff' : '#000000'; ctx.lineJoin = 'miter'; ctx.miterLimit = 2; ctx.strokeText(it.txt, x, y); }
      ctx.fillStyle = col;
      ctx.fillText(it.txt, x, y);
      ctx.restore();
    }
  }
  function pathRing(ctx, ring, x0, yT, res, close) {
    var lx = NaN, ly = NaN;
    for (var i = 0; i < ring.length; i++) {
      var x = (ring[i][0] - x0) / res, y = (yT - ring[i][1]) / res;
      if (i === 0) ctx.moveTo(x, y);
      else if (Math.abs(x - lx) > 0.4 || Math.abs(y - ly) > 0.4 || i === ring.length - 1) ctx.lineTo(x, y);
      else continue;
      lx = x; ly = y;
    }
    if (close) ctx.closePath();
  }
  function hexA(hex, a) {
    if (!hex || hex[0] !== '#') return 'rgba(255,0,0,' + a + ')';
    return 'rgba(' + parseInt(hex.substr(1, 2), 16) + ',' + parseInt(hex.substr(3, 2), 16) + ',' + parseInt(hex.substr(5, 2), 16) + ',' + a + ')';
  }
  function textAlign(f) {
    var ha = 'left', va = 'alphabetic';
    if (f.attachment) { // MTEXT 1..9
      var a = f.attachment;
      ha = [null, 'left', 'center', 'right', 'left', 'center', 'right', 'left', 'center', 'right'][a] || 'left';
      va = a <= 3 ? 'top' : a <= 6 ? 'middle' : 'bottom';
    } else if (f.halign || f.valign) {
      ha = f.halign === 1 || f.halign === 4 ? 'center' : f.halign === 2 ? 'right' : 'left';
      va = f.valign === 3 ? 'top' : f.valign === 2 || f.halign === 4 ? 'middle' : f.valign === 1 ? 'bottom' : 'alphabetic';
    }
    return [ha, va];
  }
  function drawLabel(ctx, text, x, y, size, rotDeg, color, ha, va) {
    ctx.save();
    ctx.translate(x, y);
    if (rotDeg) ctx.rotate(-rotDeg * Math.PI / 180);
    ctx.font = '700 ' + size.toFixed(1) + 'px Roboto, Arial, sans-serif';
    ctx.textAlign = ha || 'left'; ctx.textBaseline = va || 'alphabetic';
    var dark = BASES[S.base] && BASES[S.base].dark, lum = luminance(color);
    var edge = (dark && lum < 0.5) ? '#ffffff' : (!dark && lum > 0.6) ? '#000000' : null;
    var lines = String(text).split('\n');
    for (var i = 0; i < lines.length; i++) {
      if (edge) { ctx.lineWidth = Math.min(3, Math.max(1.6, size / 7)); ctx.strokeStyle = edge; ctx.lineJoin = 'miter'; ctx.miterLimit = 2; ctx.strokeText(lines[i], 0, i * size * 1.25); }
      ctx.fillStyle = color; ctx.fillText(lines[i], 0, i * size * 1.25);
    }
    ctx.restore();
  }

  // ───────────────────────── dosya açma ─────────────────────────
  $('fileInput').addEventListener('change', function (e) {
    var files = Array.prototype.slice.call(e.target.files || []);
    e.target.value = '';
    var fk = pickFmt, fm = pickFmt && FMT[pickFmt]; pickFmt = null;
    if (fm && fm.rx && files.length) {
      var okF = files.filter(function (x) { return fm.rx.test(x.name); });
      if (okF.length < files.length) toast((files.length - okF.length) + ' dosya ' + fm.l + ' türünde değil, yüklenmedi', 3500);
      files = okF;
    }
    openFiles(files, fk, true);
  });
  var FMT = {
    ncz: { l: 'NCZ', rx: /\.(ncz|nca|zip)$/i, acc: '.ncz,.nca,.zip' },
    gml: { l: 'GML', rx: /\.(gml|xml|zip)$/i, acc: '.gml,.xml,.zip' },
    dxf: { l: 'DXF-DWG', rx: /\.(dxf|dwg|zip)$/i, acc: '.dxf,.dwg,.zip' },
    dgn: { l: 'DGN', rx: /\.(dgn)$/i, acc: '.dgn', info: 'cad' },
    json: { l: 'JSON', rx: /\.(json|geojson|zip)$/i, acc: '.json,.geojson,.zip' },
    kml: { l: 'KML / KMZ', rx: /\.(kml|kmz|zip)$/i, acc: '.kml,.kmz,.zip' },
    shp: { l: 'SHAPE', rx: /\.(shp|shx|dbf|prj|cpg|zip)$/i, acc: '.shp,.shx,.dbf,.prj,.cpg,.zip' },
    raster: { l: 'TIF / ECW', rx: /\.(tif|tiff|ecw|sid|jp2)$/i, acc: '.tif,.tiff,.ecw,.sid,.jp2', info: 'raster' },
    all: { l: 'Tümü', rx: null, acc: '.ncz,.nca,.gml,.xml,.dxf,.dwg,.dgn,.json,.geojson,.kml,.kmz,.shp,.shx,.dbf,.prj,.cpg,.tif,.tiff,.ecw,.sid,.jp2,.zip' }
  };
  // Tarayıcıda açılamayan biçimler için yol gösteren bilgi
  var CAD_RX = /\.(dwg|dgn)$/i, RASTER_RX = /\.(tif|tiff|ecw|sid|jp2)$/i;
  function cadHelp() { ask('DWG / DGN doğrudan açılamaz', 'AutoCAD DWG ve Microstation DGN kapalı ikili biçimlerdir; tarayıcı tabanlı uygulamada doğrudan okunamaz. Çözümü çok basit:\n\n• AutoCAD/NetCAD/ODA File Converter ile <b>DXF</b>’e çevirin (DWG→DXF),\n• NetCAD’de <b>DXF olarak dışa aktar</b>,\nsonra <b>DXF</b> olarak ekleyin. DXF tüm çizim ve parselleri taşır.', [{ text: 'Tamam', cls: 'primary' }]); }
  function rasterHelp() { ask('TIF / ECW raster', 'GeoTIFF (.tif) ve ECW tarayıcıda görüntülenemez. NetCAD’de yapılan raster haritaları da dahil, bunları ortofoto olarak eklemek için:\n\n1) NetCAD/QGIS’te raster’ı <b>JPG ya da PNG</b> olarak dışa aktarın (konum bilgisi için <b>.jgw/.tfw</b> dünya dosyası da oluşsun),\n2) <b>Altlık → ORTOFOTO ALTLIK → Dosyadan Görüntü</b> ile görüntüyü (ve dünya dosyasını) birlikte seçin.\n\nDünya dosyası yoksa köşe koordinatı (Y,X) ve DOM elle girilir.', [{ text: 'Altlık / Ortofoto’yu Aç', cls: 'primary', fn: function () { closeSheets(); setTimeout(function () { renderBaseGrid(); showSheet('sheetBase'); renderOrthoList(); }, 150); } }, { text: 'Tamam' }]); }
  var pickFmt = null, fmtMode = 'file';
  // Dosyanın gerçek türü (zip içi dahil) — seçilen tür dışındakiler kesinlikle yüklenmez
  var EXT_KIND = { ncz: 'ncz', nca: 'ncz', gml: 'gml', xml: 'gml', dxf: 'dxf', json: 'json', geojson: 'json', kml: 'kml', kmz: 'kml', shp: 'shp' };
  function kindOf(it) {
    var e = (/\.([^.]+)$/.exec(it.name) || [])[1]; e = (e || '').toLowerCase();
    if (e !== 'zip') return EXT_KIND[e] || null;
    try {
      var ents = BZK.zipEntries(it.buf).filter(function (x) { return !/\/$/.test(x.name) && !/(^|\/)__MACOSX\//.test(x.name); });
      if (ents.some(function (x) { return /\.shp$/i.test(x.name); })) return 'shp';
      for (var i = 0; i < ents.length; i++) { var k = EXT_KIND[((/\.([^.]+)$/.exec(ents[i].name) || [])[1] || '').toLowerCase()]; if (k) return k; }
    } catch (err) { /* bozuk zip */ }
    return null;
  }
  function strictFmt(items, fk) {
    if (!fk || fk === 'all') return items;
    var ok = items.filter(function (it) { return kindOf(it) === fk || CAD_RX.test(it.name) || RASTER_RX.test(it.name); });   // DWG/DGN/TIF/ECW ayıklanmaz, bulkChoose yönlendirir
    var bad = items.length - ok.length;
    if (bad) setTimeout(function () { toast(bad + ' dosya ' + FMT[fk].l + ' türünde değil, yüklenmedi', 4000); }, ok.length ? 600 : 0);
    if (!ok.length && items.length) setTimeout(function () { toast('Seçilenler arasında ' + FMT[fk].l + ' dosyası yok', 4000); }, 50);
    return ok;
  }
  function showFmt(mode) {
    fmtMode = mode;
    $('fmtTitle').textContent = mode === 'folder' ? 'Klasörden hangi tür eklensin?' : 'Hangi dosyayı açacaksınız?';
    $('fmtHint').textContent = mode === 'folder' ? 'Yalnız seçtiğiniz türdeki dosyalar eklenir, diğerleri atlanır. Alt klasörler de taranır.' : 'Yükleyeceğiniz dosyanın türünü seçin';
    document.querySelectorAll('#fmtModal [data-f]').forEach(function (b) { b.classList.toggle('last', b.getAttribute('data-f') === S.lastFmt); });
    $('fmtModal').classList.remove('hidden');
  }
  var folderFmt = null;
  function pickFile() {
    if (typeof licGate === 'function' && !licGate()) return;
    closeSheets(); closeDrop();
    showFmt('file');
  }
  document.querySelectorAll('#fmtModal [data-f]').forEach(function (b) {
    b.onclick = function () {
      var k = b.getAttribute('data-f');
      $('fmtModal').classList.add('hidden');
      if (FMT[k] && FMT[k].info === 'cad') { cadHelp(); return; }       // DWG/DGN → DXF yönlendirmesi
      if (FMT[k] && FMT[k].info === 'raster') { rasterHelp(); return; }  // TIF/ECW → Ortofoto yönlendirmesi
      S.lastFmt = k; saveSettings();
      if (fmtMode === 'folder') { folderFmt = k; doPickFolder(); return; }
      pickFmt = k;
      $('fileInput').setAttribute('accept', FMT[k].acc);
      $('fileInput').click();
    };
  });
  $('fmtCancel').onclick = function () { $('fmtModal').classList.add('hidden'); };
  $('tbOpen').onclick = pickFile;
  setTimeout(function () { $('btnAddFolder').onclick = pickFolder; }, 0); $('emptyOpen').onclick = pickFile; $('btnAddFile').onclick = pickFile;

  function openFiles(files, fk, direct) {
    if (!files.length) return;
    var bufs = [], k = 0;
    loading(true, W_ADD + (files.length > 1 ? ' · ' + files.length + ' dosya' : ''));
    (function read() {
      if (k >= files.length) { loading(false); return bulkChoose(strictFmt(expandZips(bufs), fk), direct); }
      var f = files[k++], rd = new FileReader();
      rd.onload = function () { bufs.push({ name: fixMoji(f.name), buf: rd.result }); read(); };
      rd.onerror = function () { toast('Dosya okunamadı: ' + f.name); read(); };
      rd.readAsArrayBuffer(f);
    })();
  }
  // ZIP arşivi birden çok harita dosyası içeriyorsa tek tek açılır (tek shapefile / KML içeren zip olduğu gibi kalır)
  var SUP_RX = /\.(ncz|nca|gml|xml|dxf|json|geojson|kml|kmz|shp|dbf|prj|cpg|zip)$/i;
  function expandZips(items) {
    var out = [];
    items.forEach(function (it) {
      if (!/\.zip$/i.test(it.name)) { out.push(it); return; }
      var ents;
      try { ents = BZK.zipEntries(it.buf); } catch (e) { out.push(it); return; }
      var sup = ents.filter(function (e) { return !/\/$/.test(e.name) && !/(^|\/)__MACOSX\//.test(e.name) && SUP_RX.test(e.name) && !/\.zip$/i.test(e.name); });
      var shpBases = {}, other = 0;
      sup.forEach(function (e) { if (/\.(shp)$/i.test(e.name)) shpBases[e.name.replace(/\.[^.]+$/, '').toLowerCase()] = 1; else if (!/\.(dbf|prj|cpg)$/i.test(e.name)) other++; });
      var nShp = Object.keys(shpBases).length;
      if ((nShp === 1 && other === 0) || (nShp === 0 && other <= 1 && sup.length <= 1)) { out.push(it); return; }
      sup.forEach(function (e) {
        var nm = e.name.replace(/^.*\//, '');
        out.push({ name: nm, buf: e.data.buffer.slice(e.data.byteOffset, e.data.byteOffset + e.data.byteLength) });
      });
    });
    return groupShape(out);
  }
  // Birden çok dosya: haritada aç ya da yalnız kayıtlı dosyalara ekle
  // Aynı ad ve uzantıdaki dosya ikinci kez eklenmez (haritadaki ve kayıtlı dosyalar ile seçimin kendi içi denetlenir)
  function existingByName(name) {
    var k = String(name).toLocaleLowerCase('tr-TR');
    return libraryItems().filter(function (it) { return String(it.name).toLocaleLowerCase('tr-TR') === k; })[0] || null;
  }
  function dropDuplicates(items) {
    var seen = {}, dups = [], out = [];
    items.forEach(function (it) {
      var k = String(it.name).toLocaleLowerCase('tr-TR');
      if (seen[k] || existingByName(it.name)) { dups.push(it.name); return; }
      seen[k] = 1; out.push(it);
    });
    if (dups.length) toast((dups.length === 1 ? dups[0] + ' zaten ekli' : dups.length + ' dosya zaten ekli') + ' · aynı ad ve uzantıdaki dosya atlandı' + (dups.length > 1 && dups.length <= 3 ? ': ' + dups.join(', ') : ''), 4500);
    return out;
  }
  function bulkChoose(items, direct) {
    var cad = items.filter(function (it) { return CAD_RX.test(it.name); });
    if (cad.length) { items = items.filter(function (it) { return cad.indexOf(it) < 0; }); cadHelp(); if (!items.length) return; }
    var ras = items.filter(function (it) { return RASTER_RX.test(it.name); });
    if (ras.length) { items = items.filter(function (it) { return ras.indexOf(it) < 0; }); rasterHelp(); if (!items.length) return; }
    var cm = items.filter(function (it) { return /\.cmf2?$/i.test(it.name); });
    if (cm.length) {   // CarryMap (CMF / CMF2): kapalı biçim, okunamaz
      items = items.filter(function (it) { return cm.indexOf(it) < 0; });
      ask('CMF2 haritası açılamaz', cm[0].name + (cm.length > 1 ? ' ve ' + (cm.length - 1) + ' dosya daha' : '') + ': CarryMap’in kendine özgü, kapalı biçimidir. Haritayı hazırlayan programdan (CarryMap Builder / ArcGIS / QGIS) KML, SHAPE, GeoJSON ya da DXF olarak dışa aktarıp ekleyin.', [{ text: 'Tamam', cls: 'primary' }]);
      if (!items.length) return;
    }
    var had = items.length;
    items = dropDuplicates(items);
    if (had && !items.length) return;
    items = trialFiles(items);
    if (!items.length) return;
    if (direct && items.length) { loadMany(items, items.length > 1); return; }
    if (!items.length) { toast('Desteklenen dosya bulunamadı'); return; }
    if (items.length === 1) { loadMany(items); return; }
    var mb = items.reduce(function (s, it) { return s + it.buf.byteLength; }, 0) / 1048576;
    ask(items.length + ' dosya seçildi', 'Toplam ' + fmt(mb, 1) + ' MB. Dosyalar kayıtlı dosyalarınızda kalıcı olarak saklanır.', [
      { text: 'Hepsini Haritada Aç\n(Dilim/DOM otomatik · kayıtlılarda saklanır)', cls: 'primary', fn: function () { loadMany(items, true); } },
      { text: 'Kayıtlılara Ekle\n(haritada açma)', fn: function () { bulkStore(items); } },
      { text: 'Vazgeç' }]);
  }
  function sameStored(name, size) {
    return libraryItems().some(function (it) {
      var b = it.ds ? it.ds.buf : it.r && it.r.buf;
      return it.name === name && b && b.byteLength === size;
    });
  }
  // Yalnız kaydet: her dosya çözümlenir (sistem tespiti), haritaya eklenmeden kayıtlılara yazılır
  var bulkSys = {};
  function bulkStore(items) {
    var i = 0, ok = 0, dup = 0, bad = [], mevzi = [];
    bulkSys = {};
    loading(true, 'Kaydediliyor…');
    (function next() {
      if (i >= items.length) {
        loading(false); renderLayers();
        var sysTxt = Object.keys(bulkSys).map(function (k) { return bulkSys[k] + ' ' + k; }).join(', ');
        var msg = ok + ' dosya kayıtlı dosyalara eklendi' + (sysTxt ? ' (' + sysTxt + ')' : '') + (dup ? ' · ' + dup + ' dosya zaten kayıtlı' : '') + (bad.length ? ' · ' + bad.length + ' dosya okunamadı' : '');
        if (ok) { renderLayers(); showSheet('sheetLayers'); }
        if (mevzi.length) {   // mevzi koordinatlı dosyalar: uyarı, Kayıtlı'da bir arada
          ask(mevzi.length + ' dosya mevzi koordinatlı', 'Bu dosyalarda ülke koordinat sistemi bulunamadı (mevzi / yerel koordinat): ' + mevzi.slice(0, 6).join(', ') + (mevzi.length > 6 ? ' … (+' + (mevzi.length - 6) + ')' : '') +
            '. Kayıtlı listesinde en üstte “MEVZİ KOORDİNATLI” başlığı altında bir arada gösterilir. Açarken dönüşüm değerleri sorulur; bilinmiyorsa boş altlıkta açılır.', [{ text: 'Tamam', cls: 'primary' }]);
        } else toast(msg, 4500);
        return;
      }
      var it = items[i++];
      $('loadingText').textContent = 'Kaydediliyor ' + i + ' / ' + items.length + ' · ' + it.name;
      setTimeout(function () {
        if (sameStored(it.name, it.buf.byteLength)) { dup++; next(); return; }
        var crs = null, fmtName = '';
        try {
          var ds = BZK.parseFile(it.name, it.buf);
          if (!ds.features.length) throw new Error('boş');
          fmtName = ds.format;
          var det = BZK.detectCRS(ds, S.defDom);
          var byName = BZK.crsFromName(it.name, det);
          if (byName) det.key = byName.key;
          else if (!det.sure && S.defDatum === 'ED50' && /^ITRF_TM_/.test(det.key)) det.key = det.key.replace('ITRF', 'ED50');
          if (!det.local) crs = { key: det.key, swap: !!det.swap, zonePrefix: det.zonePrefix || 0 };
        } catch (e) { bad.push(it.name); next(); return; }
        var rec = { id: 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), name: it.name, buf: it.buf, crs: crs, t: Date.now() + i, onMap: false, format: fmtName };
        var sk = crs ? ((BZK.CRS[crs.key] || {}).short || crs.key) : 'Mevzi';
        if (!crs) mevzi.push(it.name);
        bulkSys[sk] = (bulkSys[sk] || 0) + 1;
        shelf.push(rec);
        storeRecord(rec);
        ok++; next();
      }, 10);
    })();
  }
  function storeRecord(r) {
    db().then(function (d) {
      d.transaction('files', 'readwrite').objectStore('files').put({ id: r.id, name: r.name, buf: r.buf, crs: r.crs, hidden: false, onMap: false, t: r.t, lineColor: null });
    }).catch(function () { toast('Kayıt alanı dolu olabilir'); });
  }
  // Klasörden toplu ekleme (telefonda klasör seçilir, alt klasörler dahil taranır)
  function pickFolder() {
    if (typeof licGate === 'function' && !licGate()) return;
    closeSheets(); closeDrop();
    showFmt('folder');
  }
  function doPickFolder() {
    if (Android && Android.pickFolder) { Android.pickFolder(); return; }
    // tarayıcıda: klasör seçimi
    var inp = document.createElement('input'); inp.type = 'file'; inp.multiple = true; inp.webkitdirectory = true;
    inp.onchange = function () { openFiles(Array.prototype.filter.call(inp.files, function (f) { return SUP_RX.test(f.name); }), folderFmt); };
    inp.click();
  }
  $('btnHelp').onclick = function () { showSheet('sheetHelp'); };
  $('tbTitle').onclick = function () { showSheet('sheetHelp'); };
  // kullanıcı bilgileri
  function userFill() {
    var U = S.user || {};
    $('usrName').value = U.name || ''; $('usrTitle').value = U.title || ''; $('usrOrg').value = U.org || '';
    document.querySelectorAll('#spModeSeg button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-m') === (S.splashMode || 'full')); });
  }
  function cleanTx(v) { return String(v || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim(); }
  $('usrSave').onclick = function () {
    S.user = { name: cleanTx($('usrName').value), title: cleanTx($('usrTitle').value), org: cleanTx($('usrOrg').value) };
    S.userAsked = 1; saveSettings();
    toast(S.user.name ? 'Kaydedildi · Hoş geldiniz, ' + S.user.name : 'Kullanıcı bilgileri temizlendi', 2500);
  };
  document.querySelectorAll('#spModeSeg button').forEach(function (b) {
    b.onclick = function () { S.splashMode = b.getAttribute('data-m'); saveSettings(); userFill(); toast('Açılış: ' + b.textContent, 1500); };
  });
  userFill();
  $('umSave').onclick = function () {
    S.user = { name: cleanTx($('umName').value), title: cleanTx($('umTitle').value), org: (S.user && S.user.org) || '' };
    S.userAsked = 1; saveSettings(); userFill(); $('userModal').classList.add('hidden');
    if (S.user.name) toast('Hoş geldiniz, ' + S.user.name, 2500);
    setTimeout(firstHelp, 500);
  };
  $('umLater').onclick = function () { S.userAsked = 1; saveSettings(); $('userModal').classList.add('hidden'); setTimeout(firstHelp, 400); };
  function firstHelp() { if (!S.helpSeen && !$('licModal').className.match(/locked/)) { S.helpSeen = 1; saveSettings(); showSheet('sheetHelp'); } }
  // ilk açılış sırası: açılış animasyonu → ad sorma (bir kez) → kısa yardım (bir kez)
  function firstRunRest() {
    if (!S.userAsked && !(S.user && S.user.name)) { setTimeout(function () { $('userModal').classList.remove('hidden'); setTimeout(function () { $('umName').focus(); }, 200); }, 500); }
    else { setTimeout(firstHelp, 800); setTimeout(showWhatsNew, 1700); }
  }
  function showWhatsNew() {   // güncelleme sonrası yenilik penceresi ARTIK GÖSTERİLMİYOR (kullanıcı isteği); sürüm sessizce kaydedilir
    try { localStorage.setItem('bzk_last_ver', APP_VER); } catch (e) { /* yok */ }
  }
  window.__afterSplash = function () {
    if ($('licModal').className.match(/locked/)) return;
    if (!Android && !S.setupDone) { setTimeout(function () { runSetup(firstRunRest); }, 400); return; }   // tarayıcı (HTML) sürümü: kurulum ve izinler
    if (!Android) setTimeout(askLocOnStart, 700);
    firstRunRest();
  };

  // HTML sürümü: açılışta konum izni (izin verilene kadar her açılışta telefonun kendi sorusu çıkar)
  function askLocOnStart() {
    if (Android || !navigator.geolocation) return;
    if (!window.isSecureContext) { geoInsecureDialog(); return; }   // file:// / http: tarayıcı konumu engeller
    permState('geolocation').then(function (st) {
      if (st === 'granted') return;
      if (st === 'denied') { if (!S.locDenyTold) { S.locDenyTold = 1; saveSettings(); geoDeniedDialog(); } return; }
      if (IS_IOS) return;   // iPhone: izin yalnız dokunuşla istenir (◎ / GPS düğmesi ya da kurulum); sessiz istek güvenilmez
      navigator.geolocation.getCurrentPosition(function () { S.locDenyTold = 0; saveSettings(); toast('✓ Konum izni verildi', 2000); },
        function (e) { if (e && e.code === 1) geoDeniedDialog(); },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 60000 });
    });
  }
  // Güvenli olmayan köken (ham .html dosyası ya da http): konum çalışmaz → kurulu uygulamaya yönlendir
  function geoInsecureDialog() {
    if (S.insecureTold) { toast('Konum için uygulamayı ana ekrandaki simgeden açın', 4000); return; }
    S.insecureTold = 1; saveSettings();
    ask('Konum için uygulamayı yükleyin', 'Şu an uygulama <b>güvenli olmayan bir adresten</b> (ya da doğrudan .html dosyasından) açık. Telefon tarayıcıları konum, GPS ve yol tarifini yalnız <b>yüklü uygulamada</b> (HTTPS) verir.<br><br><b>Çözüm:</b> Tarayıcı menüsü <b>⋮ → “Ana ekrana ekle / Uygulamayı yükle”</b>, sonra uygulamayı <b>ana ekrandaki Bzk.Harita</b> simgesinden açın. Konum orada sorunsuz çalışır.', [
      { text: 'Yüklemeyi Başlat', cls: 'primary', fn: function () { runSetup(null); } }, { text: 'Tamam' }]);
  }
  // İzin reddedilmiş: tarayıcıya göre açma adımları + tekrar dene
  function geoDeniedDialog() {
    ask('Konum izni kapalı', 'GPS, konum ve yol tarifi için konum izni gerekir. Açmak için:<br><br>' +
      (IS_IOS ? '<b>iPhone:</b> Ayarlar → <b>Safari</b> → Konum → <b>İzin Ver</b> (ya da ana ekrandaki uygulama için Ayarlar → Bzk.Harita → Konum).' :
        '<b>Android Chrome:</b> adres çubuğundaki <b>🔒 / ⓘ</b> → <b>İzinler</b> → <b>Konum</b> → <b>İzin ver</b>, sonra sayfayı yenileyin.') +
      '<br><br>Telefonun <b>Konum (GPS)</b> ayarının da açık olduğundan emin olun.', [
      { text: 'Tekrar Dene', cls: 'primary', fn: function () {
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(function () { S.locDenyTold = 0; saveSettings(); toast('✓ Konum izni verildi', 2200); },
          function (e) { toast(e && e.code === 1 ? 'Hâlâ kapalı · tarayıcı ayarından açın' : 'Konum alınamadı, tekrar deneyin', 3500); },
          { enableHighAccuracy: true, timeout: 20000 });
      } }, { text: 'Kapat' }]);
  }
  // ── HTML sürümü kurulum sihirbazı: ana ekrana ekle → konum → pusula → kamera → kalıcı depolama ──
  var IS_IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function isStandalone() { try { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; } catch (e) { return false; } }
  var installEvt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; });
  window.addEventListener('appinstalled', function () { installEvt = null; toast('Uygulama ana ekrana eklendi', 2500); });
  var SW_IC = {
    home: '<svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M12 7v7M8.5 10.5L12 14l3.5-3.5M9 18h6"/></svg>',
    loc: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.6"/></svg>',
    cmp: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
    cam: '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    ok: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></svg>'
  };
  function permState(name) {
    try { if (navigator.permissions && navigator.permissions.query) return navigator.permissions.query({ name: name }).then(function (r) { return r.state; }).catch(function () { return 'prompt'; }); } catch (e) { /* yok */ }
    return Promise.resolve('prompt');
  }
  function setupSteps() {
    var st = [];
    if (!isStandalone()) {
      st.push({ ic: 'home', title: 'Ana ekrana ekle',
        text: IS_IOS ? 'Uygulama telefonunuza bir simgeyle eklenecek.<div class="sw-ios">1. Alttaki <b>Paylaş</b> <span class="sw-share">⬆︎</span> düğmesine dokunun<br>2. <b>Ana Ekrana Ekle</b>’yi seçin<br>3. Sağ üstte <b>Ekle</b>’ye dokunun</div>Sonra uygulamayı <b>ana ekrandaki Bzk.Harita</b> simgesinden açın; izinler orada bir kez sorulur.'
          : 'Uygulama telefonunuza simgesiyle yüklenecek; tam ekran ve internetsiz de açılır.',
        yes: IS_IOS ? 'Anladım' : 'Evet, Yükle',
        run: function () {
          if (IS_IOS) return Promise.resolve('stop');   // iPhone: izinler ana ekrandaki uygulamada sorulur
          if (installEvt) { var ev = installEvt; installEvt = null; ev.prompt(); return ev.userChoice.then(function () { return 'ok'; }).catch(function () { return 'ok'; }); }
          toast('Tarayıcı menüsü ⋮ → “Ana ekrana ekle” / “Uygulamayı yükle”', 5000); return Promise.resolve('ok');
        } });
    }
    st.push({ ic: 'loc', title: 'Konum izni', text: 'Haritada konumunuzu göstermek, GPS ile nokta almak ve yol tarifi için konum izni gerekir.', yes: 'Evet, İzin Ver', perm: 'geolocation',
      run: function () { return new Promise(function (res) { if (!navigator.geolocation) return res('ok'); navigator.geolocation.getCurrentPosition(function () { res('ok'); }, function () { res('ok'); }, { enableHighAccuracy: true, timeout: 15000 }); }); } });
    if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function') {
      st.push({ ic: 'cmp', title: 'Pusula izni', text: 'Pusula, kıble ve haritanın gidiş yönüne dönmesi için hareket ve yön izni gerekir.', yes: 'Evet, İzin Ver',
        run: function () { return DeviceOrientationEvent.requestPermission().then(function () { return 'ok'; }).catch(function () { return 'ok'; }); } });
    }
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      st.push({ ic: 'cam', title: 'Kamera izni', text: 'Arazide fotoğraf çekip parsele bağlamak için kamera izni gerekir.', yes: 'Evet, İzin Ver', perm: 'camera',
        run: function () { return navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (m) { m.getTracks().forEach(function (t) { t.stop(); }); return 'ok'; }).catch(function () { return 'ok'; }); } });
    }
    return st;
  }
  function runSetup(done) {
    var steps = setupSteps(), i = 0;
    var finish = function (stopped) {
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* yok */ }   // kalıcı depolama
      if (!stopped) S.setupDone = 1; saveSettings();
      $('setupWiz').classList.add('hidden');
      if (!stopped) toast('Kurulum tamam · iyi çalışmalar', 2500);
      if (done) done();
    };
    var show = function () {
      if (i >= steps.length) { finish(false); return; }
      var stp = steps[i];
      var go = function () {
        $('swDots').innerHTML = steps.map(function (_, k) { return '<i class="' + (k < i ? 'd' : k === i ? 'on' : '') + '"></i>'; }).join('');
        $('swIc').innerHTML = SW_IC[stp.ic]; $('swTitle').textContent = stp.title; $('swText').innerHTML = stp.text; $('swYes').textContent = stp.yes;
        $('swNo').textContent = IS_IOS && stp.ic === 'home' ? 'Safari’de devam et' : 'Şimdi değil';
        $('setupWiz').classList.remove('hidden');
        $('swYes').onclick = function () { $('swYes').disabled = true; stp.run().then(function (r) { $('swYes').disabled = false; if (r === 'stop') { finish(true); return; } i++; show(); }); };
        $('swNo').onclick = function () { i++; show(); };
      };
      if (stp.perm) permState(stp.perm).then(function (st) { if (st === 'granted') { i++; show(); } else go(); }); else go();
    };
    show();
  }
  $('btnSetup').onclick = function () { closeSheets(); runSetup(null); };
  // Ana ekrana / masaüstüne kısayol (uygulama) ekleme — her zaman erişilebilir
  function installApp() {
    if (isStandalone()) { toast('Uygulama zaten yüklü · ana ekrandaki simgeden açtınız', 3000); return; }
    if (installEvt) { var ev = installEvt; installEvt = null; ev.prompt(); ev.userChoice.then(function (c) { if (c && c.outcome === 'accepted') toast('✓ Kısayol eklendi', 2500); }).catch(function () {}); return; }
    if (IS_IOS) { ask('Ana Ekrana Ekle (iPhone)', 'Safari’de:<br>1. Alttaki <b>Paylaş</b> <span class="sw-share">⬆︎</span> düğmesine dokunun<br>2. <b>Ana Ekrana Ekle</b>’yi seçin<br>3. Sağ üstte <b>Ekle</b>.<br><br>Sonra uygulamayı ana ekrandaki <b>Bzk.Harita</b> simgesinden açın; konum ve diğer izinler orada sorunsuz çalışır.', [{ text: 'Tamam', cls: 'primary' }]); return; }
    ask('Kısayol / Uygulama Ekle', 'Eklenince <b>Bzk.Harita</b> simgesi oluşur; tam ekran ve internetsiz açılır, izinler düzgün çalışır.<br><br><b>Telefon (Android):</b> tarayıcı menüsü <b>⋮ → “Ana ekrana ekle” / “Uygulamayı yükle”</b>.<br><b>Bilgisayar:</b> adres çubuğundaki <b>yükle ⊕</b> simgesi ya da <b>⋮ → “Bzk.Harita’yı yükle”</b>.', [{ text: 'Tamam', cls: 'primary' }]); }
  if ($('btnInstall')) $('btnInstall').onclick = function () { closeSheets(); setTimeout(installApp, 60); };
  if (Android) document.body.classList.add('is-android');
  $('btnLicTop').onclick = function () { closeSheets(); openLicense(false); };
  window.__folderPicked = function (n) {
    if (n < 0) return;
    if (!n) { toast('Seçilen klasörde desteklenen harita dosyası yok', 3500); return; }
    var items = [], i = 0;
    loading(true, 'Klasör okunuyor…');
    (function next() {
      if (i >= n) { loading(false); bulkChoose(strictFmt(expandZips(items), folderFmt)); return; }
      var name = '', b64 = '';
      try { name = fixMoji(Android.folderName(i)); b64 = Android.folderFile(i); } catch (e) { /* atla */ }
      $('loadingText').textContent = 'Klasör okunuyor ' + (i + 1) + ' / ' + n;
      i++;
      if (name && b64) { try { items.push({ name: name, buf: b64ToBuf(b64) }); } catch (e) { /* atla */ } }
      setTimeout(next, 0);
    })();
  };
  // .shp + .dbf + .prj + .cpg aynı adlıysa tek dosya (paket) olarak birleştir
  function groupShape(items) {
    var out = [], g = {}, order = [];
    items.forEach(function (it) {
      var m = /^(.*)\.(shp|dbf|prj|cpg|shx|sbn|sbx|qix|xml)$/i.exec(it.name);
      if (!m) { out.push(it); return; }
      var k = m[1].toLowerCase();
      if (!g[k]) { g[k] = { base: m[1], parts: [] }; order.push(k); }
      if (/^(shp|dbf|prj|cpg)$/i.test(m[2])) g[k].parts.push({ name: it.name, buf: it.buf });
    });
    order.forEach(function (k) {
      var x = g[k];
      if (!x.parts.some(function (p) { return /\.shp$/i.test(p.name); })) { toast(x.base + ': .shp dosyası seçilmedi', 3500); return; }
      out.push({ name: x.base + '.shp', buf: BZK.makeBundle(x.parts) });
    });
    return out;
  }
  // Çoklu açılış: ilk dosyada sorulan sistem (isteğe bağlı) diğerlerine de uygulanır
  function loadMany(items, auto) {
    var shared = null, i = 0, loaded = [], mevzi = [], big = auto && items.length > 1;
    if (big) { BATCH++; loading(true, W_ADD + '\n0 / ' + items.length, true); }
    (function next() {
      if (i >= items.length) {
        if (big) { BATCH--; vector.redraw(); updateEmpty(); updateParcelStats(); renderLayers(); loading(false, null, true); }
        if (!loaded.length) return;
        closeSheets(); closeDrop();
        if (loaded.length > 1) fitDatasets(loaded); else fitDataset(loaded[0]);
        showLoadedBar(loaded);
        if (mevzi.length) setTimeout(function () {
          ask(mevzi.length + ' dosya mevzi koordinatlı', mevzi.slice(0, 6).join(', ') + (mevzi.length > 6 ? ' … (+' + (mevzi.length - 6) + ')' : '') +
            ': ülke koordinat sistemi bulunamadı; boş altlıkta açıldı. Yerine oturtmak için Dosyalar’da “Dilim/DOM” ile dönüşüm değerlerini girin.', [{ text: 'Tamam', cls: 'primary' }]);
        }, 400);
        return;
      }
      var it = items[i++];
      if (big) $('loadingText').textContent = W_ADD + '\n' + i + ' / ' + items.length;
      setTimeout(function () {
        loadBuffer(it.name, it.buf, null, true, { shared: shared, left: items.length - i, auto: !!auto, mevzi: mevzi, onShared: function (c) { shared = c; } })
          .then(function (ds) { if (ds) loaded.push(ds); next(); }, next);
      }, 0);
    })();
  }
  function freeView() { try { if (follow) setFollow(false); if (navUp) setNavUp(false, true); } catch (e) {} }
  function fitDatasets(list) {
    freeView();
    var bb = clusterBox(list);
    if (bb) fitMercBox(bb, 150);
  }
  // Yükleme sonrası alt şerit: yanlış yerdeyse dilim / DOM düzelt
  function showLoadedBar(list) {
    var c = { short: crsLabel(list[0]) };
    var np = list.reduce(function (s, d) { return s + (d.parcels ? d.parcels.length : 0); }, 0);
    var title = list.length > 1 ? list.length + ' dosya haritaya eklendi' : list[0].name;
    var sub = (c.short || c.name || '') + (np ? ' · ' + np.toLocaleString('tr-TR') + ' parsel' : '') + ' · Yanlış yerdeyse düzeltin';
    showSelbar(title, sub, [
      { t: 'Dilim / DOM Düzelt', cls: 'fix', fn: function () { fixCrs(list); } },
      { t: 'Yakınlaş', fn: function () { if (list.length > 1) fitDatasets(list); else fitDataset(list[0]); } },
      { t: 'Tamam', fn: hideSelbar }
    ], { cols: '1.7fr 1fr 0.8fr', file: true });
  }
  // Koordinat sistemini düzelt ve haritayı yeni yerine götür
  function fixCrs(list) {
    var ds = list[0];
    var others = list.length > 1 ? list.slice(1) : datasets.filter(function (d) { return d !== ds && d.crs.key === ds.crs.key; });
    askCrs(list.length > 1 ? list.length + ' dosya' : ds.name,
      { key: ds.crs.key, swap: ds.crs.swap, zonePrefix: ds.crs.zonePrefix, localParams: ds.crs.local, reason: 'Şu an: ' + crsLabel(ds) },
      function (crs, all) {
        var targets = [ds].concat(all ? others : []);
        loading(true, 'Yeniden hesaplanıyor…');
        setTimeout(function () {
          targets.forEach(function (d) { applyCrs(d, { key: crs.key, swap: crs.swap, zonePrefix: d.crs.zonePrefix, local: crs.local }); updateStored(d); });
          clearSelection(); vector.redraw(); renderLayers(); loading(false); closeSheets();
          if (targets.length > 1) fitDatasets(targets); else fitDataset(ds);
          showLoadedBar(targets);
        }, 20);
      }, null, { title: 'Dilim / DOM Düzelt', left: others.length,
        allText: list.length > 1 ? 'Birlikte eklenen diğer ' + others.length + ' dosyaya da uygula' : 'Haritadaki aynı sistemdeki diğer ' + others.length + ' dosyaya da uygula' });
  }

  function loadBuffer(name, buf, savedCrs, persist, multi) {
    return new Promise(function (resolve) {
      loading(true, W_ADD);
      setTimeout(function () {
        var ds;
        try { ds = BZK.parseFile(name, buf); }
        catch (e) { loading(false); toast(e.message || 'Dosya okunamadı', 4500); resolve(null); return; }
        if (!ds.features.length) { loading(false); toast((ds.warnings[0] || 'Dosyada çizim bulunamadı') , 5000); resolve(null); return; }
        var det = BZK.detectCRS(ds, S.defDom);
        var byName = BZK.crsFromName(name, det);
        if (byName) { det.key = byName.key; det.sure = true; det.fromName = true; det.reason = 'Dosya adındaki bilgiden: ' + BZK.CRS[byName.key].name; }
        else if (!det.sure && S.defDatum === 'ED50' && /^ITRF_TM_/.test(det.key)) det.key = det.key.replace('ITRF', 'ED50');
        try { var _hd = new TextDecoder('utf-8').decode(new Uint8Array(buf).subarray(0, 4000)); var _mc = /bzkCrs="([^"]*)"/.exec(_hd); if (_mc && BZK.CRS[_mc[1]]) { det.key = _mc[1]; det.sure = true; det.fromName = true; det.local = false; det.reason = 'Dosyadaki Dilim/DOM bilgisinden: ' + BZK.CRS[_mc[1]].name; } } catch (e) { /* yok */ }   // gömülü CRS → ad değişse bile doğru DOM
        var proceed = function (crs) {
          loading(true, W_ADD);
          setTimeout(function () {
            try {
              finishLoad(ds, crs, det);
              ds.buf = buf;
              try { var hd = new TextDecoder('utf-8').decode(new Uint8Array(buf).subarray(0, 4000)); var a = /bzkIl="([^"]*)"/.exec(hd), bb = /bzkIlce="([^"]*)"/.exec(hd), cc = /bzkMahalle="([^"]*)"/.exec(hd); if (a) ds.il = a[1]; if (bb) ds.ilce = bb[1]; if (cc) ds.mah = cc[1]; if (/bzkTkgm="1"/.test(hd)) ds.fromTkgm = true; } catch (e) { /* yok */ }   // dışa aktarımdaki İl/İlçe/Mahalle + TKGM işaretini geri yükle
              ds.t = ds.t || Date.now(); ds.onMap = true;
              if (persist) storeFile(ds);
              resolve(ds);
            } catch (e) { console.error(e); toast('Hata: ' + e.message, 5000); resolve(null); }
            loading(false);
          }, 20);
        };
        if (savedCrs) { proceed(savedCrs); return; }
        if (multi && multi.auto) {   // toplu açılış: soru sorulmaz, Dilim/DOM dosyadan belirlenir
          if (det.local) { (multi.mevzi || []).push(name); proceed({ key: 'LOCAL' }); }
          else proceed({ key: det.key, swap: det.swap, zonePrefix: det.zonePrefix });
          return;
        }
        if (multi && multi.shared && !det.sure && !(det.local && multi.shared.key !== 'LOCAL')) { proceed({ key: multi.shared.key, swap: multi.shared.swap, zonePrefix: det.zonePrefix }); return; }
        loading(false);
        if (S.askCrs || det.local) askCrs(name, det, function (crs, all) {
          if (all && multi && multi.onShared) multi.onShared(crs);
          proceed(crs);
        }, function () { resolve(null); }, { left: multi ? multi.left : 0 });
        else proceed({ key: det.key, swap: det.swap, zonePrefix: det.zonePrefix });
      }, 30);
    });
  }

  function finishLoad(ds, crs, det) {
    ds.id = ds.id || ('f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
    ds.defColor = DS_COLORS[datasets.length % DS_COLORS.length];
    ds.detect = det;
    applyCrs(ds, crs);
    BZK.extractParcels(ds);
    if (!ds.il && !ds.ilce && !ds.mah) { var _g = dsGeo(ds); if (_g.il || _g.ilce || _g.mahalle) { ds.il = _g.il || ''; ds.ilce = _g.ilce || ''; ds.mah = _g.mahalle || ''; } }   // yalnızca öznitelikten gelen İl/İlçe/Mahalle kalıcı yazılır; ad'dan türetme render anında (yer sabit kalsın, yüklenen veri yanlış bölgeye dağılmasın)
    buildParcelLabels(ds);
    datasets.push(ds);
    if (BATCH) return;
    vector.redraw();
    updateEmpty();
    fitDataset(ds);
    var msg = ds.name + ': ' + ds.features.length.toLocaleString('tr-TR') + ' nesne';
    if (ds.parcels.length) msg += ', ' + ds.parcels.length.toLocaleString('tr-TR') + ' parsel';
    if (det && det.fromName) msg += ' · ' + ((BZK.CRS[ds.crs.key] || {}).short || '') + ' (dosya adından)';
    toast(msg, 3500);
    if (ds.warnings.length) setTimeout(function () { toast(ds.warnings[0], 4000); }, 3600);
    renderLayers();
    updateParcelStats();
  }

  function applyCrs(ds, crs) {
    if (crs.key === 'LOCAL') {
      var lc = crs.local || (crs.local = { base: 'ITRF_TM_' + S.defDom, mode: 'unknown', unknown: true, ar: 1, ai: 0, br: null, bi: null });
      if (lc.unknown && lc.br == null) {
        var xs = [], ys = [], st = Math.max(1, Math.floor(ds.features.length / 300));
        for (var q = 0; q < ds.features.length; q += st) BZK.eachPoint(ds.features[q], function (pt) { var a = crs.swap ? [pt[1], pt[0]] : pt; xs.push(a[0]); ys.push(a[1]); }, 2);
        xs.sort(function (a, b) { return a - b; }); ys.sort(function (a, b) { return a - b; });
        lc.br = 500000 - (xs[xs.length >> 1] || 0); lc.bi = 4300000 - (ys[ys.length >> 1] || 0);
      }
      if (lc.unknown && BASES[S.base] && BASES[S.base].url) { setBase('white'); toast('Dönüşüm değeri girilmediği için harita boş altlıkta açıldı', 3800); }
    }
    ds.crs = { key: crs.key, swap: !!crs.swap, zonePrefix: crs.zonePrefix || 0, local: crs.key === 'LOCAL' ? crs.local : null };
    var tr = BZK.makeTransform(crs.key, ds.crs);
    BZK.projectDataset(ds, tr);
    ds.tree = new RBush();
    var items = [];
    for (var i = 0; i < ds.features.length; i++) {
      var f = ds.features[i];
      if (f.bad) continue;
      items.push({ minX: f.bb[0], minY: f.bb[1], maxX: f.bb[2], maxY: f.bb[3], f: f, i: i });
    }
    ds.tree.load(items);
    buildParcelLabels(ds);
    if (typeof target !== 'undefined' && target && target.ds === ds) setTimeout(drawTargetShape, 0);
  }

  // Ada/parsel etiketleri: parselin içinde kalan bir noktaya "ada / parsel" yazılır
  function labelPoint(poly) {
    var ring = poly[0], c0 = BZK.geom.centroid(ring);
    if (BZK.geom.inPoly(c0, poly)) return c0;
    // merkez dışarıda kalırsa: yatay orta çizginin parsel içindeki en uzun parçasının ortası
    var b = BZK.geom.bboxOf(ring), y = (b[1] + b[3]) / 2, xs = [];
    poly.forEach(function (r) {
      for (var i = 0, j = r.length - 1; i < r.length; j = i++) {
        var a = r[j], q = r[i];
        if ((a[1] > y) !== (q[1] > y)) xs.push(a[0] + (y - a[1]) * (q[0] - a[0]) / (q[1] - a[1]));
      }
    });
    xs.sort(function (u, v) { return u - v; });
    var best = null, bl = -1;
    for (var k = 0; k + 1 < xs.length; k += 2) if (xs[k + 1] - xs[k] > bl) { bl = xs[k + 1] - xs[k]; best = [(xs[k] + xs[k + 1]) / 2, y]; }
    return best || c0;
  }
  function buildParcelLabels(ds) {
    ds.labelTree = new RBush();
    if (!ds.parcels || !ds.parcels.length) return;
    var items = [];
    ds.parcels.forEach(function (p) {
      var f = ds.features[p.fi];
      if (!f || f.bad || f.g !== 'A') return;
      var big = 0, bi = 0;
      f.m.forEach(function (poly, i) { var a = Math.abs(BZK.geom.ringArea(poly[0])); if (a > big) { big = a; bi = i; } });
      var pt = labelPoint(f.m[bi]);
      // çizimdeki parsel yazısının yüksekliği (varsa) - yazı okunur boyuttaysa etiket tekrar çizilmez
      var th = 0;
      if (p.src === 'çizim') {
        var hits = ds.tree.search({ minX: f.bb[0], minY: f.bb[1], maxX: f.bb[2], maxY: f.bb[3] });
        for (var i = 0; i < hits.length; i++) {
          var t = hits[i].f;
          if (t.g === 'T' && (BZK.cleanNo(t.text) === p.parsel || String(t.text).replace(/\s/g, '') === p.ada + '/' + p.parsel) && BZK.geom.inMulti(t.c, f.c)) { th = (t.h || 0) * (t.ms || 1); t.pno = true; break; }
        }
      }
      items.push({ minX: pt[0], minY: pt[1], maxX: pt[0], maxY: pt[1], p: p, f: f, th: th,
        txt: p.ada ? p.ada + ' / ' + p.parsel : String(p.parsel) });
    });
    ds.labelTree.load(items);
  }


  // Odak kutusu: uzakta kalmış tek tük nesneler (0,0'daki yazı, başıboş çizgi) yakınlaşmayı bozmasın
  function focusBox(ds) {
    if (ds._fb && ds._fbN === ds.features.length) return ds._fb;
    var cx = [], cy = [];
    ds.features.forEach(function (f) { if (f.bad || f.del || !f.bb) return; cx.push((f.bb[0] + f.bb[2]) / 2); cy.push((f.bb[1] + f.bb[3]) / 2); });
    var fb = ds.bbox;
    if (cx.length >= 6) {
      var q = function (a, t) { return a[Math.min(a.length - 1, Math.max(0, Math.round((a.length - 1) * t)))]; };
      var sx = cx.slice().sort(function (a, b) { return a - b; }), sy = cy.slice().sort(function (a, b) { return a - b; });
      var x1 = q(sx, .25), x3 = q(sx, .75), y1 = q(sy, .25), y3 = q(sy, .75), ix = x3 - x1, iy = y3 - y1;
      var lo = [x1 - 3 * ix - 500, y1 - 3 * iy - 500], hi = [x3 + 3 * ix + 500, y3 + 3 * iy + 500], b = [Infinity, Infinity, -Infinity, -Infinity], n = 0;
      ds.features.forEach(function (f) {
        if (f.bad || f.del || !f.bb) return;
        var x = (f.bb[0] + f.bb[2]) / 2, y = (f.bb[1] + f.bb[3]) / 2;
        if (x < lo[0] || x > hi[0] || y < lo[1] || y > hi[1]) return;
        n++; if (f.bb[0] < b[0]) b[0] = f.bb[0]; if (f.bb[1] < b[1]) b[1] = f.bb[1]; if (f.bb[2] > b[2]) b[2] = f.bb[2]; if (f.bb[3] > b[3]) b[3] = f.bb[3];
      });
      if (n && isFinite(b[0])) fb = b;
    }
    ds._fb = fb; ds._fbN = ds.features.length;
    return fb;
  }
  // Birden çok dosya: çoğunluğun bulunduğu bölge (300 km dışındakiler yakınlaşmayı bozmaz, uyarılır)
  function clusterBox(list) {
    var bs = list.map(function (ds) { return { ds: ds, b: focusBox(ds) }; }).filter(function (o) { return o.b && isFinite(o.b[0]); });
    if (!bs.length) return null;
    var cx = bs.map(function (o) { return (o.b[0] + o.b[2]) / 2; }).sort(function (a, b) { return a - b; });
    var cy = bs.map(function (o) { return (o.b[1] + o.b[3]) / 2; }).sort(function (a, b) { return a - b; });
    var mx = cx[cx.length >> 1], my = cy[cy.length >> 1], k = 1 / Math.cos(Math.atan(Math.sinh(my / 6378137))), far = [];
    var bb = null;
    bs.forEach(function (o) {
      var x = (o.b[0] + o.b[2]) / 2, y = (o.b[1] + o.b[3]) / 2;
      if (bs.length > 1 && Math.hypot(x - mx, y - my) > 300000 * k) { far.push(o.ds.name); return; }
      bb = bb ? [Math.min(bb[0], o.b[0]), Math.min(bb[1], o.b[1]), Math.max(bb[2], o.b[2]), Math.max(bb[3], o.b[3])] : o.b.slice();
    });
    if (far.length) setTimeout(function () { toast(far.length + ' dosya başka bölgede görünüyor (' + far.slice(0, 2).join(', ') + (far.length > 2 ? '…' : '') + ') · Dilim/DOM kontrol edin', 5000); }, 900);
    return bb;
  }
  function fitDataset(ds) {
    freeView();
    var b = focusBox(ds);
    if (!b || !isFinite(b[0])) return;
    var sw = mercToLatLng([b[0], b[1]]), ne = mercToLatLng([b[2], b[3]]);
    map.stop();
    map.fitBounds(L.latLngBounds(sw, ne), { paddingTopLeft: [24, 66], paddingBottomRight: [24, 150], maxZoom: 19, animate: false });
  }
  function fitAll() {
    freeView();   // konum açık/takipte olsa da haritalara odaklan
    var bb = clusterBox(datasets.filter(function (ds) { return !ds.hidden; }));
    if (bb) { map.stop(); map.fitBounds(L.latLngBounds(mercToLatLng([bb[0], bb[1]]), mercToLatLng([bb[2], bb[3]])), { paddingTopLeft: [24, 66], paddingBottomRight: [24, 150], maxZoom: 19 }); }
    else if (lastPos) map.setView([lastPos.lat, lastPos.lng], Math.max(map.getZoom(), 17));
    else toast('Henüz dosya açılmadı');
  }
  $('btnFit').onclick = fitAll;

  function updateEmpty() { $('empty').classList.add('hidden'); }

  // ── koordinat sistemi penceresi ──
  var crsCallback = null, crsCancelCb = null;
  var UTM_OF = { 27: 35, 33: 36, 39: 37, 45: 38 };
  function keyToParts(key) {
    if (key === 'LOCAL') return { datum: 'LOCAL', zone: '3', dom: S.defDom };
    var m = /^(ITRF|ED50)_(TM|UTM)_(\d+)$/.exec(key || '');
    if (!m) return { datum: 'WGS84', zone: '3', dom: S.defDom };
    var n = parseInt(m[3], 10);
    return { datum: m[1], zone: m[2] === 'TM' ? '3' : '6', dom: m[2] === 'TM' ? n : n * 6 - 183 };
  }
  function partsToKey() {
    var d = $('crsDatum').value, z = $('crsZone').value, dom = parseInt($('crsDom').value, 10);
    if (d === 'WGS84') return 'WGS84';
    if (d === 'LOCAL') return 'LOCAL';
    if (z === '6') return d + '_UTM_' + (UTM_OF[dom] || 36);
    return d + '_TM_' + dom;
  }
  function fillDoms(zone, keep) {
    var sel = $('crsDom'), list = zone === '6' ? [27, 33, 39, 45] : BZK.DOMS;
    sel.innerHTML = '';
    list.forEach(function (d) {
      var o = document.createElement('option'); o.value = d;
      o.textContent = 'DOM ' + d + (zone === '6' ? ' · D' + UTM_OF[d] : '');
      sel.appendChild(o);
    });
    if (list.indexOf(keep) < 0) keep = zone === '6' ? (keep <= 30 ? 27 : keep <= 36 ? 33 : keep <= 42 ? 39 : 45) : 33;
    sel.value = keep;
  }
  var locMode = 'unknown';
  function numv(id) { var v = String($(id).value || '').trim().replace(/\s/g, '').replace(',', '.'); return v === '' ? NaN : +v; }
  function baseKeyFromDialog() {
    var d = $('locDatum').value, z = $('crsZone').value, dom = parseInt($('crsDom').value, 10);
    return z === '6' ? d + '_UTM_' + (UTM_OF[dom] || 36) : d + '_TM_' + dom;
  }
  // Dialogdaki mevzi değerlerini okur; eksikse "bilinmiyor" sayar
  function readLocal() {
    var base = baseKeyFromDialog(), inp = { mode: locMode };
    ['lpY', 'lpX', 'lpR', 'lpS', 'p1y', 'p1x', 'P1y', 'P1x', 'p2y', 'p2x', 'P2y', 'P2x'].forEach(function (id) { inp[id] = $(id).value; });
    if (locMode === 'params') {
      var dY = numv('lpY'), dX = numv('lpX');
      if (isFinite(dY) && isFinite(dX)) {
        var t = BZK.localFromParams(dY, dX, numv('lpR') || 0, numv('lpS') || 0);
        t.base = base; t.mode = 'params'; t.inputs = inp; return t;
      }
    } else if (locMode === 'points') {
      var v = ['p1y', 'p1x', 'P1y', 'P1x', 'p2y', 'p2x', 'P2y', 'P2x'].map(numv);
      if (v.every(isFinite)) {
        var t2 = BZK.localFromPoints([v[0], v[1]], [v[2], v[3]], [v[4], v[5]], [v[6], v[7]]);
        if (t2) { t2.base = base; t2.mode = 'points'; t2.inputs = inp; return t2; }
      }
    }
    return { base: base, mode: 'unknown', unknown: true, ar: 1, ai: 0, br: null, bi: null, inputs: inp };
  }
  function setLocMode(m) {
    locMode = m;
    document.querySelectorAll('#locMode .seg-btn').forEach(function (b) { b.classList.toggle('active', b.dataset.m === m); });
    $('locParams').classList.toggle('hidden', m !== 'params');
    $('locPoints').classList.toggle('hidden', m !== 'points');
    $('locTarget').style.display = m === 'unknown' ? 'none' : '';
    $('crsProjRow').style.display = m === 'unknown' && $('crsDatum').value === 'LOCAL' ? 'none' : ($('crsDatum').value === 'WGS84' ? 'none' : '');
    crsSummary();
  }
  document.querySelectorAll('#locMode .seg-btn').forEach(function (b) { b.onclick = function () { setLocMode(b.dataset.m); }; });
  ['lpY', 'lpX', 'lpR', 'lpS', 'p1y', 'p1x', 'P1y', 'P1x', 'p2y', 'p2x', 'P2y', 'P2x'].forEach(function (id) { $(id).oninput = crsSummary; });
  $('locDatum').onchange = crsSummary;
  function crsSummary() {
    var d = $('crsDatum').value, wgs = d === 'WGS84', loc = d === 'LOCAL';
    $('crsLocal').classList.toggle('hidden', !loc);
    $('crsProjRow').style.display = wgs || (loc && locMode === 'unknown') ? 'none' : '';
    if (loc) {
      var L2 = readLocal(), bc = BZK.CRS[L2.base] || {};
      $('crsSummary').textContent = L2.unknown ? 'Mevzi harita · dönüşümsüz (boş altlıkta açılır)' :
        'Mevzi → ' + (bc.name || L2.base) + (L2.mode === 'points' ? ' · ölçek ' + Math.sqrt(L2.ar * L2.ar + L2.ai * L2.ai).toFixed(6) : '');
      return;
    }
    var c = BZK.CRS[partsToKey()];
    $('crsSummary').textContent = 'Seçilen: ' + (c ? c.name : '-');
  }
  $('crsDatum').onchange = crsSummary;
  $('crsZone').onchange = function () { fillDoms(this.value, parseInt($('crsDom').value, 10)); crsSummary(); };
  $('crsDom').onchange = crsSummary;
  function askCrs(name, det, cb, onCancel, opt) {
    opt = opt || {};
    $('crsTitle').textContent = opt.title || 'Koordinat Sistemi ve DOM';
    $('crsAllRow').classList.toggle('hidden', !(opt.left > 0));
    $('crsAll').checked = opt.allChecked !== false;
    $('crsAllText').textContent = opt.allText || ('Seçilen diğer ' + (opt.left || 0) + ' dosyaya da aynı sistemi uygula');
    $('crsAllRow2').classList.toggle('hidden', !(opt.left2 > 0));   // ikinci seçenek (AYNI SİSTEMDEKİ…)
    $('crsAll2').checked = !!opt.allChecked2;
    $('crsAllText2').textContent = opt.allText2 || '';
    var p = keyToParts(det.key);
    $('crsFile').textContent = name;
    $('crsReason').textContent = det.reason ? 'Tespit: ' + det.reason : '';
    $('crsDatum').value = p.datum; $('crsZone').value = p.zone;
    var lp = det.localParams;
    ['lpY', 'lpX', 'lpR', 'lpS', 'p1y', 'p1x', 'P1y', 'P1x', 'p2y', 'p2x', 'P2y', 'P2x'].forEach(function (id) { $(id).value = lp && lp.inputs && lp.inputs[id] || ''; });
    if (lp && lp.base) { var bp = keyToParts(lp.base); $('locDatum').value = bp.datum === 'ED50' ? 'ED50' : 'ITRF'; $('crsZone').value = bp.zone; p.dom = bp.dom; p.zone = bp.zone; }
    fillDoms(p.zone, p.dom);
    setLocMode(lp && lp.mode ? lp.mode : 'unknown');
    $('crsSwap').checked = !!det.swap;
    crsCallback = function (key, swap) { cb({ key: key, swap: swap, zonePrefix: det.zonePrefix, local: key === 'LOCAL' ? readLocal() : null }, opt.left > 0 && $('crsAll').checked, opt.left2 > 0 && $('crsAll2').checked); };
    crsCancelCb = onCancel || null;
    $('crsModal').classList.remove('hidden');
  }
  $('crsOk').onclick = function () {
    $('crsModal').classList.add('hidden');
    var cb = crsCallback; crsCallback = crsCancelCb = null;
    if (cb) cb(partsToKey(), $('crsSwap').checked);
  };
  $('crsCancel').onclick = function () {
    $('crsModal').classList.add('hidden');
    var cc = crsCancelCb; crsCallback = crsCancelCb = null;
    if (cc) cc();
  };

  // ───────────────────────── kalıcı saklama (IndexedDB) ─────────────────────────
  var dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      try {
        var rq = indexedDB.open('bzk_harita', 4);
        rq.onupgradeneeded = function () {
          var d = rq.result;
          if (!d.objectStoreNames.contains('files')) d.createObjectStore('files', { keyPath: 'id' });
          if (!d.objectStoreNames.contains('docs')) d.createObjectStore('docs', { keyPath: 'id' }).createIndex('pk', 'pk');
          if (!d.objectStoreNames.contains('notes')) d.createObjectStore('notes', { keyPath: 'id' }).createIndex('pk', 'pk');
          if (!d.objectStoreNames.contains('prep')) d.createObjectStore('prep', { keyPath: 'id' });
          if (!d.objectStoreNames.contains('ortho')) d.createObjectStore('ortho', { keyPath: 'id' });
        };
        rq.onsuccess = function () { res(rq.result); };
        rq.onerror = function () { rej(rq.error); };
      } catch (e) { rej(e); }
    });
    return dbp;
  }
  function storeFile(ds) {
    db().then(function (d) {
      var tx = d.transaction('files', 'readwrite');
      tx.objectStore('files').put({ id: ds.id, name: ds.name, buf: ds.buf, crs: ds.crs, hidden: !!ds.hidden, onMap: ds.onMap !== false, t: ds.t || Date.now(), lineColor: ds.lineColor || null, del: ds.del || [], tk: ds.isTkgm ? 1 : 0, tkx: ds.fromTkgm ? 1 : 0, il: ds.il || '', ilce: ds.ilce || '', mah: ds.mah || '' });
    }).catch(function () {});
    if (ds.onMap !== false && ds.features) savePrep(ds);
  }
  function updateStored(ds) {
    if (ds.buf) { storeFile(ds); return; }
    // buf yoksa (ör. TKGM'den türetilen harita) en azından Dilim/DOM ve İl/İlçe/Mahalle bilgisini mevcut kayda yaz → kapatıp açınca kaybolmasın
    db().then(function (d) {
      var os = d.transaction('files', 'readwrite').objectStore('files'), g = os.get(ds.id);
      g.onsuccess = function () { var r = g.result; if (r) { r.crs = ds.crs; r.il = ds.il || r.il || ''; r.ilce = ds.ilce || r.ilce || ''; r.mah = ds.mah || r.mah || ''; os.put(r); } };
    }).catch(function () {});
  }
  // ── Hazır kopya: çözümlenmiş + projeksiyonu yapılmış veri saklanır; açılışta dosya yeniden okunmaz ──
  var PREP_V = 1, prepT = {};
  function prepSig(name, buf, crs) { return PREP_V + '|' + name + '|' + (buf ? buf.byteLength : 0) + '|' + JSON.stringify(crs || null); }
  function savePrep(ds) {
    if (!ds || !ds.buf || !ds.features || ds.name === TKGM_NAME) return;
    clearTimeout(prepT[ds.id]);
    prepT[ds.id] = setTimeout(function () {   // ilk yüklemeyi yavaşlatmamak için biraz sonra
      try {
        var labels = [], fIx = new Map(), pIx = new Map(), pl = ds.parcelsAll || ds.parcels || [];
        ds.features.forEach(function (f, i) { fIx.set(f, i); }); pl.forEach(function (p, i) { pIx.set(p, i); });
        (ds.labelTree ? ds.labelTree.all() : []).forEach(function (it) { var fi = it.f ? fIx.get(it.f) : -1, pi = pIx.get(it.p); labels.push({ x: it.minX, y: it.minY, fi: fi == null ? -1 : fi, pi: pi == null ? -1 : pi, th: it.th, txt: it.txt }); });
        var rec = { id: ds.id, sig: prepSig(ds.name, ds.buf, ds.crs), name: ds.name, format: ds.format, features: ds.features, layers: ds.layers, warnings: ds.warnings || [],
          parcels: ds.parcelsAll || ds.parcels || [], bbox: ds.bbox, crs: ds.crs, detect: ds.detect ? { key: ds.detect.key, reason: ds.detect.reason, sure: ds.detect.sure, local: ds.detect.local, swap: ds.detect.swap, zonePrefix: ds.detect.zonePrefix, fromName: ds.detect.fromName } : null,
          labels: labels, t: Date.now() };
        var put = function () { db().then(function (d) { d.transaction('prep', 'readwrite').objectStore('prep').put(rec); }).catch(function () {}); };
        if (window.requestIdleCallback) requestIdleCallback(put, { timeout: 4000 }); else put();   // telefon boştayken yazılır
      } catch (e) { /* kopya alınamazsa normal okuma sürer */ }
    }, 1500);
  }
  function getPrep(id) {
    return db().then(function (d) { return new Promise(function (res) { try { var rq = d.transaction('prep').objectStore('prep').get(id); rq.onsuccess = function () { res(rq.result || null); }; rq.onerror = function () { res(null); }; } catch (e) { res(null); } }); }).catch(function () { return null; });
  }
  function delPrep(id) { db().then(function (d) { d.transaction('prep', 'readwrite').objectStore('prep').delete(id); }).catch(function () {}); }
  // hazır kopyadan anında aç (çözümleme ve koordinat dönüşümü yapılmaz)
  function openFromPrep(r, pr) {
    var ds = { id: r.id, name: pr.name, format: pr.format, features: pr.features, layers: pr.layers, warnings: pr.warnings || [], bbox: pr.bbox, crs: pr.crs,
      buf: r.buf, t: r.t, hidden: !!r.hidden, onMap: true, lineColor: r.lineColor || null, detect: pr.detect || { key: pr.crs.key }, isTkgm: !!r.tk, fromTkgm: !!r.tkx,
      il: r.il || '', ilce: r.ilce || '', mah: r.mah || '' };   // elle verilen İl/İlçe/Mahalle + TKGM işareti kalıcı olsun
    ds.tr = BZK.makeTransform(ds.crs.key, ds.crs);
    ds.tree = new RBush();
    var items = [];
    for (var i = 0; i < ds.features.length; i++) { var f = ds.features[i]; if (f.bad) continue; items.push({ minX: f.bb[0], minY: f.bb[1], maxX: f.bb[2], maxY: f.bb[3], f: f, i: i }); }
    ds.tree.load(items);
    ds.parcels = pr.parcels;
    ds.labelTree = new RBush();
    ds.labelTree.load(pr.labels.filter(function (l) { return l.fi >= 0 && ds.features[l.fi]; }).map(function (l) { return { minX: l.x, minY: l.y, maxX: l.x, maxY: l.y, p: ds.parcels[l.pi], f: ds.features[l.fi], th: l.th, txt: l.txt }; }));
    ds.defColor = DS_COLORS[datasets.length % DS_COLORS.length];
    datasets.push(ds);
    if (r.del && r.del.length) { ds.del = r.del; applyDel(ds); }
    return ds;
  }
  function deleteStored(id, keepPrep) { db().then(function (d) { d.transaction('files', 'readwrite').objectStore('files').delete(id); }).catch(function () {}); if (!keepPrep) delPrep(id); }
  function restoreFiles() {
    return db().then(function (d) {
      return new Promise(function (res) {
        var rq = d.transaction('files', 'readonly').objectStore('files').getAll();
        rq.onsuccess = function () { res(rq.result || []); };
        rq.onerror = function () { res([]); };
      });
    }).then(function (rows) {
      rows.sort(function (a, b) { return a.t - b.t; });
      var renamed = rows.filter(function (r) { var nn = fixMoji(r.name); if (nn === r.name) return false; r.name = nn; return true; });
      if (renamed.length) db().then(function (d) { var st = d.transaction('files', 'readwrite').objectStore('files'); renamed.forEach(function (r) { st.put(r); }); }).catch(function () {});   // kayıtlı adlar kalıcı düzeltilir
      shelf = rows.filter(function (r) { return r.onMap === false; });
      shelf.forEach(function (r) { r.format = r.format || extOf(r.name); });
      rows = rows.filter(function (r) { return r.onMap !== false; });
      var chain = Promise.resolve(), fast = 0, slow = 0;
      rows.forEach(function (r) {
        chain = chain.then(function () {
          return getPrep(r.id).then(function (pr) {
            if (pr && pr.sig === prepSig(r.name, r.buf, r.crs)) {
              try { openFromPrep(r, pr); fast++; return; } catch (e) { /* bozuk kopya: normal okumaya düş */ }
            }
            slow++;
            return loadBuffer(r.name, r.buf, r.crs, false).then(function (ds) {
              if (ds) { deleteStored(r.id, true); ds.id = r.id; ds.isTkgm = !!r.tk || r.name === TKGM_NAME; ds.fromTkgm = !!r.tkx || ds.fromTkgm; ds.hidden = r.hidden; ds.t = r.t; ds.lineColor = r.lineColor || null; ds.il = r.il || ds.il || ''; ds.ilce = r.ilce || ds.ilce || ''; ds.mah = r.mah || ds.mah || '';   /* kayıtlı İl/İlçe/Mahalle öznitelikten türetileni ezer → elle verilen kalıcı */ if (r.del && r.del.length) { ds.del = r.del; applyDel(ds); vector.redraw(); } storeFile(ds); }
            });
          });
        });
      });
      return chain.then(function () {
        if (rows.length) {
          vector.redraw(); updateEmpty(); updateParcelStats();
          if (!restoreView()) fitAll();
          tkgmMigrate();
          restoreSel();
        } else restoreView();
        renderLayers();
      });
    }).catch(function () {});
  }

  // ───────────────────────── paneller ─────────────────────────
  var openSheet = null;
  function showSheet(id) {
    closeSheets(true);
    $(id).classList.add('open'); openSheet = id;
    $('scrim').classList.remove('hidden');
    var map_ = { sheetSearch: 'tbSearch', sheetLayers: 'tbLayers', sheetBase: 'tbBase', sheetMenu: 'tbMenu' };
    document.querySelectorAll('.tb').forEach(function (b) { b.classList.toggle('active', b.id === map_[id]); });
  }
  function closeSheets(keepScrim) {
    document.querySelectorAll('.sheet.open').forEach(function (s) { s.classList.remove('open'); });
    openSheet = null;
    if (!keepScrim) $('scrim').classList.add('hidden');
    document.querySelectorAll('.tb').forEach(function (b) { b.classList.remove('active'); });
  }
  $('scrim').onclick = function () { closeSheets(); };
  document.querySelectorAll('[data-close]').forEach(function (b) { b.onclick = function () { closeSheets(); }; });
  $('tbSearch').onclick = function () { showSheet('sheetSearch'); updateParcelStats(); setTimeout(function () { if (!$('inAda').value) $('inAda').focus(); }, 280); };
  $('tbLayers').onclick = function () { renderLayers(); showSheet('sheetLayers'); };
  $('tbBase').onclick = function () { renderBaseGrid(); showSheet('sheetBase'); };
  $('tbMenu').onclick = function () { showSheet('sheetMenu'); };

  // sekmeler
  document.querySelectorAll('#sheetSearch .seg-btn').forEach(function (b) {
    b.onclick = function () {
      document.querySelectorAll('#sheetSearch .seg-btn').forEach(function (x) { x.classList.toggle('active', x === b); });
      $('tab-ap').classList.toggle('hidden', b.dataset.tab !== 'ap');
      $('tab-txt').classList.toggle('hidden', b.dataset.tab !== 'txt');
      $('results').innerHTML = '';
    };
  });

  // ── altlık ──
  // ── parsel sınır rengi penceresi ──
  var colTarget = 'all';
  function currentColor() {
    if (colTarget === 'all') return S.colorMode;
    var d = datasets.filter(function (x) { return x.id === colTarget; })[0];
    return d ? (d.lineColor || 'auto') : 'auto';
  }
  function setColor(c) {
    if (colTarget === 'all') { S.colorMode = c; datasets.forEach(function (d) { if (d.lineColor) { d.lineColor = null; updateStored(d); } }); saveSettings(); }
    else datasets.forEach(function (d) { if (d.id === colTarget) { d.lineColor = c === 'auto' ? null : c; updateStored(d); } });
    vector.redraw(); renderColorSheet(); paintColorFab(); renderLayers();
    toast('Parsel çizgi rengi değişti', 1600);
  }
  function renderColorSheet() {
    if (colTarget !== 'all' && !datasets.some(function (d) { return d.id === colTarget; })) colTarget = 'all';
    // Açılır menü + yukarı/aşağı hızlı geçiş
    var cItems = [{ id: 'all', name: 'Tüm Dosyalar' }].concat(datasets);
    var ctDot = function (d) { return d.id === 'all' ? (S.colorMode === 'auto' ? 'conic-gradient(#ff1744,#ffeb3b,#00e676,#2979ff,#d500f9,#ff1744)' : S.colorMode) : (d.lineColor || (S.colorMode === 'auto' ? '#9aa5ae' : S.colorMode)); };
    var idx = 0; cItems.forEach(function (d, i) { if (d.id === colTarget) idx = i; });
    var cur = cItems[idx];
    var t = $('colTargets'); t.innerHTML = '';
    var wrap = document.createElement('div'); wrap.className = 'ct-pick';
    wrap.innerHTML =
      '<button class="ct-nav ct-up" ' + (idx <= 0 ? 'disabled' : '') + ' aria-label="Önceki dosya"><svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg></button>' +
      '<button class="ct-main"><i class="ct-dot" style="background:' + ctDot(cur) + '"></i><span>' + esc(cur.name) + '</span><svg class="ct-cv" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg></button>' +
      '<button class="ct-nav ct-dn" ' + (idx >= cItems.length - 1 ? 'disabled' : '') + ' aria-label="Sonraki dosya"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button>';
    wrap.querySelector('.ct-up').onclick = function () { if (idx > 0) { colTarget = cItems[idx - 1].id; renderColorSheet(); } };
    wrap.querySelector('.ct-dn').onclick = function () { if (idx < cItems.length - 1) { colTarget = cItems[idx + 1].id; renderColorSheet(); } };
    wrap.querySelector('.ct-main').onclick = function () {
      var picks = cItems.map(function (d) { return { id: d.id, ad: d.name }; });
      openPicker('HANGİ DOSYA?', picks, picks[idx], function (it) { colTarget = it.id; renderColorSheet(); }, { one: true, noSearch: cItems.length < 8 });
    };
    t.appendChild(wrap);
    var cur = currentColor(), sw = $('colSwatches'); sw.innerHTML = '';
    PALETTE.concat([['#795548', 'Kahve'], ['#9e9e9e', 'Gri'], ['#ff4081', 'Pembe'], ['#1a237e', 'Lacivert'], ['#76ff03', 'Fosfor']]).forEach(function (p) {
      var b = document.createElement('button');
      b.className = 'swatch' + (cur === p[0] ? ' active' : '');
      b.innerHTML = '<span class="sw-dot" style="background:' + (p[0] === 'auto' ? 'conic-gradient(#ff1744,#ffeb3b,#00e676,#2979ff,#d500f9,#ff1744)' : p[0]) + '"></span><span class="sw-tx">' + p[1] + '</span>';
      b.onclick = function () { setColor(p[0]); };
      sw.appendChild(b);
    });
    if (cur && cur[0] === '#') $('colCustom').value = cur;
    var so = $('colOther'); so.innerHTML = '';
    [['#e53935', 'Kırmızı'], ['#16a34a', 'Yeşil'], ['#000000', 'Siyah'], ['#1e88e5', 'Mavi'], ['#ff9100', 'Turuncu'], ['#d500f9', 'Mor'], ['#ffeb3b', 'Sarı'], ['#ffffff', 'Beyaz']].forEach(function (p) {
      var b = document.createElement('button');
      b.className = 'swatch' + ((S.otherColor || TK_RED) === p[0] ? ' active' : '');
      b.innerHTML = '<span class="sw-dot" style="background:' + p[0] + '"></span><span class="sw-tx">' + p[1] + '</span>';
      b.onclick = function () { S.otherColor = p[0]; saveSettings(); vector.redraw(); renderColorSheet(); renderLayers(); toast('Diğer katmanlar: ' + p[1], 1800); };
      so.appendChild(b);
    });
    var st = $('colTkgm'); if (st) { st.innerHTML = '';
      [['#ff9100', 'Turuncu'], ['#e53935', 'Kırmızı'], ['#16a34a', 'Yeşil'], ['#000000', 'Siyah'], ['#1e88e5', 'Mavi'], ['#d500f9', 'Mor'], ['#ffeb3b', 'Sarı'], ['#ffffff', 'Beyaz']].forEach(function (p) {
        var b = document.createElement('button');
        b.className = 'swatch' + ((S.tkgmColor || '#ff9100') === p[0] ? ' active' : '');
        b.innerHTML = '<span class="sw-dot" style="background:' + p[0] + '"></span><span class="sw-tx">' + p[1] + '</span>';
        b.onclick = function () { S.tkgmColor = p[0]; datasets.forEach(function (d) { if (d.isTkgm) { d.lineColor = p[0]; updateStored(d); } }); saveSettings(); vector.redraw(); renderColorSheet(); renderLayers(); toast('TKGM parsel rengi: ' + p[1], 1800); };
        st.appendChild(b);
      });
    }
    document.querySelectorAll('#colWidth .seg-btn').forEach(function (b) {
      b.classList.toggle('active', +b.dataset.w === (S.lineW || 1));
      b.onclick = function () { S.lineW = +b.dataset.w; saveSettings(); vector.redraw(); renderColorSheet(); };
    });
    document.querySelectorAll('#colLabel .seg-btn').forEach(function (b) {
      b.classList.toggle('active', b.dataset.l === (S.labelColor || 'auto'));
      b.onclick = function () { S.labelColor = b.dataset.l; saveSettings(); vector.redraw(); renderColorSheet(); };
    });
  }
  function paintColorFab() {
    var c = S.colorMode === 'auto' ? '#e53935' : S.colorMode;
    var el = document.querySelector('#btnColor .pc1'); if (el) { el.style.fill = c; el.style.stroke = c; }
  }
  $('btnMoreColor').onclick = function () { renderColorSheet(); showSheet('sheetColor'); };
  $('colCustom').oninput = function () { setColor(this.value); };
  $('btnColor').onclick = function () { renderColorSheet(); showSheet('sheetColor'); };
  $('btnNums').onclick = function () {
    S.parcelLabels = !(S.parcelLabels !== false); saveSettings(); vector.redraw();
    this.classList.toggle('on', S.parcelLabels !== false); $('optLabels').checked = S.parcelLabels !== false;
    toast(S.parcelLabels !== false ? 'Ada / parsel numaraları açık' : 'Ada / parsel numaraları kapalı');
  };
  setTimeout(function () { $('btnNums').classList.toggle('on', S.parcelLabels !== false); paintColorFab(); }, 0);

  // ── PS.GİT: TKGM Parsel Sorgu (uygulama varsa uygulama, yoksa web) ──
  var PS_PKG = 'com.tkgm.parselsorgu', PS_WEB = 'https://parselsorgu.tkgm.gov.tr/', psAway = false;
  function copyText(t) {
    try { if (Android && Android.copyText) { Android.copyText(t); return; } } catch (e) { /* yok */ }
    try { navigator.clipboard.writeText(t); } catch (e) { /* yok */ }
  }
  function psGit() {
    var pc = null, f = null, ds = null;
    if (selected) { ds = selected.ds; f = ds.features[selected.fi]; pc = parcelOf(ds, selected.fi); }
    else if (target) { ds = target.ds; f = target.f; pc = parcelOf(ds, ds.features.indexOf(f)); }
    var msg = 'Parsel Sorgu açılıyor';
    if (pc) { copyText((pc.ada || '') + '/' + pc.parsel); msg = (pc.ada ? pc.ada + ' ada ' : '') + pc.parsel + ' parsel panoya kopyalandı'; }
    toast(msg + ' · Dönmek için bildirime dokunun', 3500);
    psAway = true; psFromPrs = true; psPre = pc ? { ada: pc.ada, parsel: pc.parsel } : null;
    try { if (Android && Android.notifyReturn) Android.notifyReturn(); } catch (e) { /* yok */ }
    var opened = false;
    try { if (Android && Android.openApp) { Android.openApp(PS_PKG, PS_WEB); opened = true; } } catch (e) { /* yok */ }
    if (!opened) window.open(PS_WEB, '_blank');
  }
  // Dış uygulamaya (Parsel Sorgu, Google Earth, Haritalar) giderken geri dönüş: bildirim + dönüşte seçim korunur
  function goAway(url, name) {
    psAway = true;
    try { if (Android && Android.notifyReturn) Android.notifyReturn(); } catch (e) { /* yok */ }
    toast(name + ' açılıyor · Geri dönmek için bildirimdeki “Haritaya Dön”e ya da geri tuşuna basın', 3500);
    setTimeout(function () { openUrl(url); }, 250);
  }
  var psFromPrs = false, psPre = null;
  // ── TKGM PRS GİR: Parsel Sorgu'ya giriş (uygulama varsa uygulama, yoksa web) ──
  var tkgmPending = false;
  function tkgmSetGiris(v) {
    S.tkgmGiris = !!v; saveSettings();
    if (v) {
      S.tkgmFetch = true; saveSettings();
      var b = $('btnTkgm'); if (b) b.classList.add('on');   // giriş sonrası getirme açık (yeşil)
      toast('TKGM Parsel Sorgu girişi yapıldı · haritaya dokununca parsel gelir', 4000);
    }
  }
  function tkgmGir() {
    tkgmPending = true; psAway = true;
    // UYGULAMA İÇİ tarayıcıda aç: e-Devlet girişinin oturum çerezi uygulamada kalır ve parsel getirmede kullanılır.
    // (Dış uygulama/tarayıcıda girilirse oturum paylaşılmaz; o yüzden giriş uygulama içinde yapılmalı.)
    var inApp = false;
    try { if (Android && Android.openPs) { Android.openPs(PS_WEB); inApp = true; } } catch (e) { /* yok */ }
    if (!inApp) {   // web sürümü / eski köprü: dış uygulama ya da web
      try { if (Android && Android.notifyReturn) Android.notifyReturn(); } catch (e) { /* yok */ }
      if (!(Android && Android.openApp && Android.openApp(PS_PKG, PS_WEB))) window.open(PS_WEB, '_blank');
    }
    toast('TKGM Parsel Sorgu açılıyor · e-Devlet (mobil imza / e-imza) ile giriş yapıp geri tuşuyla haritaya dönün', 4800);
  }
  function tkgmGirHatirlat() {
    if (typeof ask !== 'function') { toast('TKGM e-Devlet girişi gerekli: "TKGM PRS GİR" ile giriş yapın', 4000); return; }
    ask('TKGM e-Devlet girişi gerekli', 'TKGM Parsel Sorgu artık parsel vermeden önce e-Devlet girişi ister. "TKGM PRS GİR" düğmesiyle KENDİ e-Devlet şifrenizle giriş yapıp haritaya dönün, sonra tekrar deneyin.', [
      { text: 'TKGM PRS GİR', cls: 'primary', fn: function () { tkgmGir(); } }, { text: 'Kapat' }]);
  }
  if ($('btnTkgmGir')) $('btnTkgmGir').onclick = tkgmGir;
  window.onAppResume = function () {
    if (psAway) {
      psAway = false; vector.redraw();
      if (tkgmPending) { tkgmPending = false; tkgmSetGiris(true); return; }
      if (psFromPrs) { psFromPrs = false; psgOpen(psPre); }
      else toast('Haritaya geri dönüldü', 1800);
    }
  };
  document.addEventListener('visibilitychange', function () { if (!document.hidden && psAway && typeof window.onAppResume === 'function') window.onAppResume(); });
  $('btnPs').onclick = function () {   // PRS GİT: doğrudan Parsel Sorgudan Getir kartı
    var pc = selected ? parcelOf(selected.ds, selected.fi) : null;
    psgOpen(pc ? { ada: pc.ada, parsel: pc.parsel } : null);
  };
  // Türkçe heceleme (iki yana yaslı metinde kelime arası boşlukları düzgün olsun diye yumuşak tire)
  function trHyph(word) {
    // Türkçe hece kuralı: ünsüz + ünlü yeni hece başlatır
    if (word.length < 7) return word;
    var V = 'aeıioöuüAEIİOÖUÜâîû', isV = function (ch) { return V.indexOf(ch) >= 0; }, out = '', last = 0;
    for (var i = 2; i < word.length - 2; i++) {
      if (!isV(word[i]) && isV(word[i + 1]) && /[aeıioöuüâîûAEIİOÖUÜ]/.test(word.slice(last, i))) { out += word.slice(last, i) + '­'; last = i; }
    }
    return out + word.slice(last);
  }
  function hyphenate(el) {
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) { t.nodeValue = t.nodeValue.replace(/[A-Za-zÇĞİÖŞÜçğıöşüâîû]{7,}/g, trHyph); });
  }
  document.querySelectorAll('.copy-text').forEach(hyphenate);
  function renderDecSeg() { document.querySelectorAll('#decSeg button').forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-d') === cdec()); }); }
  document.querySelectorAll('#decSeg button').forEach(function (b) { b.onclick = function () { S.coordDec = +b.getAttribute('data-d'); saveSettings(); renderDecSeg(); toast('Koordinatlar ' + cdec() + ' ondalık hane gösterilecek', 2200); }; });
  renderDecSeg();
  // PS.GİT: sığıyorsa Ölç düğmesinin sağında, sığmıyorsa sağ sütunda TKGM'nin altında
  function placePs() {
    var ps = $('btnPs'), top = document.querySelector('.fd-top'), fabs = $('fabs');
    if (!ps || !top || !fabs) return;
    if (ps.parentNode !== top) top.insertBefore(ps, $('measurebar'));
    ps.classList.add('ps-top');
    ps.style.marginLeft = '';
    // PRS GİT her zaman üst satırda, Ölç ile Konum düğmeleri arasında kalır (sağ sütuna inmez, yazı boyutu küçülmez)
    var fdb = $('fileDropBtn'); fdb.style.maxWidth = '';
    var r = ps.getBoundingClientRect(), fl = fabs.getBoundingClientRect().left;
    if (r.width && r.right > fl - 6) { var over = r.right - (fl - 6); fdb.style.maxWidth = Math.max(70, fdb.getBoundingClientRect().width - over) + 'px'; r = ps.getBoundingClientRect(); }
    // Ölç düğmesi ile sağdaki Merkez (+) düğmesinin tam ortasına
    var mr = $('btnMeasure').getBoundingClientRect().right, gapL = r.left - mr, free = fl - mr - r.width;
    var shift = Math.max(0, Math.round(free / 2 - gapL));
    ps.style.marginLeft = shift + 'px';
    // GİT düğmesini "#" (ada/parsel numara) düğmesinin tam altına sabitle
    var nf = $('navFab'), nums = $('btnNums');
    if (nf && nums) {
      var nr = nums.getBoundingClientRect();
      if (nr.width) { nf.style.position = 'fixed'; nf.style.left = Math.round(nr.left) + 'px'; nf.style.top = Math.round(nr.bottom + 8) + 'px'; nf.style.margin = '0'; nf.style.zIndex = 960; }
    }
    if (typeof placeCompass === 'function') setTimeout(placeCompass, 0);
  }
  window.addEventListener('resize', function () { setTimeout(placePs, 50); });
  // ═════ YEDEKLEME: tüm eklenenler tek .zip dosyasında ═════
  var CRC_T = null;
  function crc32(u8) {
    if (!CRC_T) { CRC_T = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC_T[n] = c >>> 0; } }
    var crc = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) crc = CRC_T[(crc ^ u8[i]) & 255] ^ (crc >>> 8); return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function makeZip(entries) {          // sıkıştırmasız (store) ZIP, UTF-8 adlar
    var enc = new TextEncoder(), parts = [], cen = [], off = 0;
    var d = new Date(), dt = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate(), tm = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    entries.forEach(function (e) {
      var nm = enc.encode(e.name), data = e.data, crc = crc32(data);
      var h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, tm, true); h.setUint16(12, dt, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true);
      h.setUint16(26, nm.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), nm, data);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
      c.setUint16(12, tm, true); c.setUint16(14, dt, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true);
      c.setUint16(28, nm.length, true); c.setUint32(42, off, true);
      cen.push(new Uint8Array(c.buffer), nm);
      off += 30 + nm.length + data.length;
    });
    var cs = cen.reduce(function (t, u) { return t + u.length; }, 0), eo = new DataView(new ArrayBuffer(22));
    eo.setUint32(0, 0x06054b50, true); eo.setUint16(8, entries.length, true); eo.setUint16(10, entries.length, true); eo.setUint32(12, cs, true); eo.setUint32(16, off, true);
    var all = parts.concat(cen, [new Uint8Array(eo.buffer)]), tot = all.reduce(function (t, u) { return t + u.length; }, 0), out = new Uint8Array(tot), q = 0;
    all.forEach(function (u) { out.set(u, q); q += u.length; });
    return out;
  }
  function idbAll(store) {
    return db().then(function (d) { return new Promise(function (res) { try { var rq = d.transaction(store).objectStore(store).getAll(); rq.onsuccess = function () { res(rq.result || []); }; rq.onerror = function () { res([]); }; } catch (e) { res([]); } }); });
  }
  var BK_LS = ['bzk_harita_ayar_v1', 'bzk_gps_isler', 'bzk_gps_iz', 'bzk_gps_izler', 'bzk_harita_setler'];
  // isim soran pencere
  function askInput(title, text, def, okText, cb) {
    ask(title, text, [{ text: okText, cls: 'primary', fn: function () { var v = (inp.value || '').trim(); if (v) cb(v); else toast('Ad boş olamaz'); } }, { text: 'Vazgeç' }]);
    var inp = document.createElement('input'); inp.id = 'askInp'; inp.className = 'ask-inp'; inp.value = def || ''; inp.maxLength = 80; inp.autocomplete = 'off';
    $('askText').parentNode.insertBefore(inp, $('askText').nextSibling);
    inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); $('askBtns').querySelector('.primary').click(); } };
    setTimeout(function () { inp.focus(); inp.select(); }, 120);
  }
  function stamp() { var d = new Date(), z = function (n) { return ('0' + n).slice(-2); }; return d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()) + '_' + z(d.getHours()) + z(d.getMinutes()); }
  // ── Harita setleri: açık haritaların listesi isimle saklanır, sonra tek dokunuşla geri çağrılır ──
  var SET_KEY = 'bzk_harita_setler';
  function getSets() { try { return JSON.parse(localStorage.getItem(SET_KEY) || '[]'); } catch (e) { return []; } }
  function putSets(a) { try { localStorage.setItem(SET_KEY, JSON.stringify(a)); } catch (e) { toast('Kaydedilemedi'); } }
  function saveMapSet() {
    if (!datasets.length) { toast('Haritada açık dosya yok'); return; }
    askInput('FARKLI KAYDET', datasets.length + ' açık harita (Dilim/DOM, renk ve görünürlükleriyle) bu adla saklanır. Dosyalar kayıtlılarda durur.', 'HARİTA SETİ ' + stamp(), 'Kaydet', function (nm) {
      var sets = getSets().filter(function (x) { return x.name !== nm; });
      sets.unshift({ name: nm, t: Date.now(), files: datasets.map(function (d) { return { id: d.id, name: d.name, crs: d.crs, hidden: !!d.hidden, lineColor: d.lineColor || null }; }) });
      putSets(sets); toast('✓ “' + nm + '” kaydedildi · ' + datasets.length + ' harita', 2500);
    });
  }
  function recallMapSet() {
    var sets = getSets();
    if (!sets.length) { toast('Kayıtlı harita seti yok · önce “FARKLI KAYDET”', 3000); return; }
    var items = sets.map(function (x) { return { id: x.name, ad: x.name, sub: x.files.length + ' harita · ' + new Date(x.t).toLocaleDateString('tr-TR'), set: x }; });
    openPicker('KAYITTAN GETİR', items, null, function (it) {
      var go = function (closeOthers) { openMapSet(it.set, closeOthers); };
      if (!datasets.length) { go(false); return; }
      ask(it.set.name, 'Şu an haritada ' + datasets.length + ' dosya açık.', [
        { text: 'Açıkları Kapat\nve seti aç', cls: 'primary', fn: function () { go(true); } },
        { text: 'Açıklara Ekle', fn: function () { go(false); } }, { text: 'Vazgeç' }]);
    }, { one: true, noSearch: items.length < 8, onDel: function (x, re) {
      ask(x.ad, 'Bu harita seti silinsin mi? (Dosyalar silinmez.)', [{ text: 'Evet, Sil', cls: 'danger', fn: function () { putSets(getSets().filter(function (y) { return y.name !== x.id; })); toast('Set silindi'); } }, { text: 'Vazgeç' }]);
      $('pickModal').classList.add('hidden');
    } });
  }
  function openMapSet(set, closeOthers) {
    var ids = {}; set.files.forEach(function (f) { ids[f.id] = f; });
    if (closeOthers) datasets.slice().forEach(function (d) { if (!ids[d.id]) hideFromMap(d, true, true); });
    var recs = [], onm = [], miss = 0, changed = false;
    set.files.forEach(function (f) {
      var d = datasets.filter(function (x) { return x.id === f.id; })[0];
      if (d) {
        if (f.crs && JSON.stringify(f.crs) !== JSON.stringify(d.crs)) { applyCrs(d, f.crs); changed = true; }
        d.hidden = !!f.hidden; d.lineColor = f.lineColor || d.lineColor; updateStored(d); onm.push(d); return;
      }
      var r = shelf.filter(function (x) { return x.id === f.id; })[0] || shelf.filter(function (x) { return x.name === f.name; })[0];
      if (!r) { miss++; return; }
      if (f.crs) r.crs = f.crs; r.hidden = !!f.hidden; if (f.lineColor) r.lineColor = f.lineColor;
      recs.push(r);
    });
    if (changed) clearSelection();
    libOpenFocus(recs, onm).then(function () { if (miss) toast(miss + ' dosya kayıtlılarda bulunamadı (silinmiş)', 3500); });
  }
  function doBackup() {
    askInput('Tümünü Yedekle', 'Yedek dosyasının adını yazın:', 'BZK_HARITA_YEDEK_' + stamp(), 'Yedeği Hazırla', function (nm) { doBackupNamed(nm); });
  }
  function doBackupNamed(bkName) {
    loading(true, 'LÜTFEN BEKLEYİNİZ · Yedek hazırlanıyor…');
    Promise.all([idbAll('files'), idbAll('docs'), idbAll('notes')]).then(function (r) {
      var enc = new TextEncoder(), entries = [], man = { app: 'BOZOKLUHAN Harita Okuyucu', ver: APP_VER, t: Date.now(), files: [], docs: [], notes: r[2], ls: {} };
      r[0].forEach(function (f, i) { var path = 'dosyalar/' + (i + 1) + '_' + safeName(f.name); man.files.push({ id: f.id, name: f.name, crs: f.crs, hidden: f.hidden, onMap: f.onMap, t: f.t, lineColor: f.lineColor, del: f.del || [], il: f.il || '', ilce: f.ilce || '', mah: f.mah || '', path: path }); entries.push({ name: path, data: new Uint8Array(f.buf) }); });
      r[1].forEach(function (d, i) { var path = 'belgeler/' + (i + 1) + '_' + safeName(d.name); man.docs.push({ id: d.id, pk: d.pk, title: d.title, name: d.name, mime: d.mime, size: d.size, t: d.t, path: path }); entries.push({ name: path, data: new Uint8Array(d.buf) }); });
      BK_LS.forEach(function (k) { try { var v = localStorage.getItem(k); if (v != null) man.ls[k] = v; } catch (e) { /* yok */ } });
      entries.unshift({ name: 'yedek.json', data: enc.encode(JSON.stringify(man)) });
      var zip = makeZip(entries), d = new Date(), z = function (n) { return ('0' + n).slice(-2); };
      var name = safeName(bkName).replace(/\.zip$/i, '') + '.zip';
      loading(false);
      var gps = 0; try { var gj = JSON.parse(man.ls.bzk_gps_isler || '{}'); Object.keys(gj).forEach(function (k) { gps += gj[k].length; }); } catch (e) { /* yok */ }
      ask('Yedek hazır', man.files.length + ' dosya · ' + man.notes.length + ' not · ' + man.docs.length + ' belge · ' + gps + ' GPS noktası · ' + fmtSize(zip.length), [
        { text: 'Telefona Kaydet', cls: 'primary', fn: function () { saveFile(name, zip, 'application/zip'); } },
        { text: 'Paylaş (Drive, WhatsApp, e-posta)', fn: function () { openDocExt(name, 'application/zip', zip, 'share'); } },
        { text: 'Vazgeç' }]);
    }).catch(function (e) { loading(false); toast('Yedek alınamadı: ' + e.message, 4000); });
  }
  function doRestore(buf) {
    var ents, man;
    try { ents = BZK.zipEntries(buf); var j = ents.filter(function (e) { return e.name === 'yedek.json'; })[0]; man = JSON.parse(new TextDecoder().decode(j.data)); }
    catch (e) { toast('Bu dosya Harita Okuyucu yedeği değil', 4000); return; }
    var byName = {}; ents.forEach(function (e) { byName[e.name] = e.data; });
    var ab = function (u8) { return u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength); };
    ask('Yedek geri yüklensin mi?', new Date(man.t).toLocaleString('tr-TR') + ' · ' + man.files.length + ' dosya · ' + (man.notes || []).length + ' not · ' + (man.docs || []).length + ' belge. Mevcut kayıtlarınız silinmez, yedektekiler eklenir.', [
      { text: 'Geri Yükle', cls: 'primary', fn: function () {
        loading(true, 'LÜTFEN BEKLEYİNİZ · Geri yükleniyor…');
        var restoreStats = { added: 0, skip: 0 };
        var skippedF = [], skippedD = [];   // atlanan (zaten yüklü) kayıtlar → istenirse ayrı dosyaya yazılır
        Promise.all([idbAll('files'), idbAll('docs')]).then(function (ex) {
          var sigF = function (name, bytes, crs) { return (name || '') + '|' + (bytes || 0) + '|' + ((crs && crs.key) || ''); };
          var haveF = {}, usedId = {}; ex[0].forEach(function (x) { haveF[sigF(x.name, x.buf ? x.buf.byteLength : 0, x.crs)] = 1; usedId[x.id] = 1; });
          var sigD = function (name, size) { return (name || '') + '|' + (size || 0); };
          var haveD = {}; ex[1].forEach(function (x) { haveD[sigD(x.name, x.size)] = 1; usedId[x.id] = 1; });
          var newId = function (id) { if (id && !usedId[id]) { usedId[id] = 1; return id; } var n = 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); usedId[n] = 1; return n; };
          return db().then(function (d) {
            return new Promise(function (res, rej) {
              var tx = d.transaction(['files', 'docs', 'notes'], 'readwrite');
              man.files.forEach(function (f) {
                var u = byName[f.path]; if (!u) return;
                var s = sigF(f.name, u.byteLength, f.crs);
                if (haveF[s]) { restoreStats.skip++; skippedF.push({ man: f, data: u }); return; }   // aynı ad+boyut+CRS → zaten yüklü, atla
                haveF[s] = 1; restoreStats.added++;
                tx.objectStore('files').put({ id: newId(f.id), name: f.name, buf: ab(u), crs: f.crs, hidden: !!f.hidden, onMap: !!f.onMap, t: f.t, lineColor: f.lineColor || null, del: f.del || [], il: f.il || '', ilce: f.ilce || '', mah: f.mah || '' });
              });
              (man.docs || []).forEach(function (x) {
                var u = byName[x.path]; if (!u) return; var s = sigD(x.name, x.size); if (haveD[s]) { restoreStats.skip++; skippedD.push({ man: x, data: u }); return; } haveD[s] = 1;
                tx.objectStore('docs').put({ id: newId(x.id), pk: x.pk, title: x.title, name: x.name, mime: x.mime, size: x.size, t: x.t, buf: ab(u) });
              });
              (man.notes || []).forEach(function (n) { tx.objectStore('notes').put(n); });
              tx.oncomplete = res; tx.onerror = function () { rej(tx.error); };
            });
          });
        }).then(function () {
          try {   // GPS işleri: aynı numaralı nokta varsa korunur, eksikler eklenir
            var cur = JSON.parse(localStorage.getItem('bzk_gps_isler') || '{}'), inc = JSON.parse(man.ls.bzk_gps_isler || '{}');
            Object.keys(inc).forEach(function (j) { var have = (cur[j] || []).map(function (p) { return String(p.no); }); cur[j] = (cur[j] || []).concat(inc[j].filter(function (p) { return have.indexOf(String(p.no)) < 0; })); });
            localStorage.setItem('bzk_gps_isler', JSON.stringify(cur));
            if (man.ls.bzk_gps_iz && !localStorage.getItem('bzk_gps_iz')) localStorage.setItem('bzk_gps_iz', man.ls.bzk_gps_iz);
            if (man.ls[SET_KEY]) { var cs = getSets(), have = cs.map(function (x) { return x.name; }); JSON.parse(man.ls[SET_KEY]).forEach(function (x) { if (have.indexOf(x.name) < 0) cs.push(x); }); putSets(cs); }
            if (man.ls.bzk_harita_ayar_v1) localStorage.setItem('bzk_harita_ayar_v1', man.ls.bzk_harita_ayar_v1);
          } catch (e) { /* yok */ }
          loading(false); showRestoreResult();
        }).catch(function (e) { loading(false); toast('Geri yükleme hatası (yer dolu olabilir): ' + (e && e.message), 5000); });
        function showRestoreResult() {   // geri yükleme sonucu: eklenen / atlanan (mükerrer) sayısı + atlananları ayrı dosyaya yazma seçeneği
          var hasSkip = skippedF.length + skippedD.length;
          var msg = restoreStats.added + ' yeni kayıt eklendi.';
          msg += restoreStats.skip ? ('\n' + restoreStats.skip + ' kayıt zaten yüklü olduğu için atlandı (mükerrer).') : '\nMükerrer kayıt yok.';
          var btns = [];
          if (hasSkip) btns.push({ text: 'Atlananları Ayrı\nDosyaya Kaydet', cls: 'primary', fn: function () { saveSkipped(showRestoreResult); } });
          btns.push({ text: hasSkip ? 'Kapat ve Yenile' : 'Tamam', fn: function () { location.reload(); } });
          ask('✓ Geri Yüklendi', msg, btns);
        }
        function saveSkipped(back) {   // atlanan (mükerrer) kayıtları aynı yedek biçiminde ayrı bir .zip'e yaz (başka cihazda geri yüklenebilir)
          loading(true, 'LÜTFEN BEKLEYİNİZ · Atlanan kayıtlar dosyaya yazılıyor…');
          var enc = new TextEncoder(), entries = [], m2 = { app: 'BOZOKLUHAN Harita Okuyucu', ver: APP_VER, t: Date.now(), files: [], docs: [], notes: [], ls: {} };
          skippedF.forEach(function (o, i) { var p = 'dosyalar/' + (i + 1) + '_' + safeName(o.man.name), f = o.man; m2.files.push({ id: f.id, name: f.name, crs: f.crs, hidden: f.hidden, onMap: f.onMap, t: f.t, lineColor: f.lineColor, del: f.del || [], il: f.il || '', ilce: f.ilce || '', mah: f.mah || '', path: p }); entries.push({ name: p, data: o.data }); });
          skippedD.forEach(function (o, i) { var p = 'belgeler/' + (i + 1) + '_' + safeName(o.man.name), x = o.man; m2.docs.push({ id: x.id, pk: x.pk, title: x.title, name: x.name, mime: x.mime, size: x.size, t: x.t, path: p }); entries.push({ name: p, data: o.data }); });
          entries.unshift({ name: 'yedek.json', data: enc.encode(JSON.stringify(m2)) });
          var zip = makeZip(entries), name = 'BZK_HARITA_ATLANAN_' + stamp() + '.zip'; loading(false);
          ask('Atlanan (mükerrer) kayıtlar', m2.files.length + ' dosya · ' + m2.docs.length + ' belge · ' + fmtSize(zip.length) + '\n\nBu ayrı bir yedek dosyasıdır; istenirse başka cihazda geri yüklenebilir.', [
            { text: 'Telefona Kaydet', cls: 'primary', fn: function () { saveFile(name, zip, 'application/zip'); if (back) back(); } },
            { text: 'Paylaş (Drive, WhatsApp, e-posta)', fn: function () { openDocExt(name, 'application/zip', zip, 'share'); if (back) back(); } },
            { text: 'Vazgeç', fn: function () { if (back) back(); } }]);
        }
      } },
      { text: 'Vazgeç' }]);
  }
  $('btnBackup').onclick = function () { closeSheets(); doBackup(); };
  $('btnDupCheck').onclick = function () { dupCheck(); };
  if ($('btnDupParsel')) $('btnDupParsel').onclick = function () { dupParselCheck(); };
  if ($('btnWipeAll')) $('btnWipeAll').onclick = function () { wipeAllMaps(); };
  $('btnRestore').onclick = function () { $('bkInput').click(); };
  $('btnSetSave').onclick = function () { closeSheets(); saveMapSet(); };
  $('btnSetLoad').onclick = function () { closeSheets(); recallMapSet(); };
  $('btnSetSave2').onclick = function () { saveMapSet(); };
  $('btnSetLoad2').onclick = function () { recallMapSet(); };
  $('bkInput').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
    var rd = new FileReader(); rd.onload = function () { closeSheets(); doRestore(rd.result); }; rd.readAsArrayBuffer(f);
  });
  // ═════ PUSULA: döndürme vektörü sensörü, gerçek kuzey (manyetik sapma düzeltmeli), yumuşatma ═════
  var cmp = { on: S.compass !== false, sx: 0, sy: 1, init: false, shown: NaN, decl: 0, declT: 0, src: '', acc: 3, warned: false, raf: 0 };
  var DIRS = ['K-Kuzey', 'KD-Kuzeydoğu', 'D-Doğu', 'GD-Güneydoğu', 'G-Güney', 'GB-Güneybatı', 'B-Batı', 'KB-Kuzeybatı'];
  // Gizli kıble: telefon Kâbe yönüne dönünce "KIBLE" yazar ve kısa bip sesi verir
  var KAABA = [21.4225241, 39.8261818], qib = { brg: NaN, t: 0, on: false }, actx = null;
  // Kıble açısı: WGS84 elipsoidi üzerinde jeodezik başlangıç azimutu (Vincenty ters çözümü), gerçek kuzeye göre
  function vincentyAz(lat1, lon1, lat2, lon2) {
    var a = 6378137, f = 1 / 298.257223563, b = a * (1 - f), r = Math.PI / 180;
    var L = (lon2 - lon1) * r, U1 = Math.atan((1 - f) * Math.tan(lat1 * r)), U2 = Math.atan((1 - f) * Math.tan(lat2 * r));
    var sU1 = Math.sin(U1), cU1 = Math.cos(U1), sU2 = Math.sin(U2), cU2 = Math.cos(U2), lam = L, it = 0, lamP, sS, cS, sig, sA, c2A, c2Sm, C;
    do {
      var sL = Math.sin(lam), cL = Math.cos(lam);
      sS = Math.sqrt((cU2 * sL) * (cU2 * sL) + (cU1 * sU2 - sU1 * cU2 * cL) * (cU1 * sU2 - sU1 * cU2 * cL));
      if (sS === 0) return 0;
      cS = sU1 * sU2 + cU1 * cU2 * cL; sig = Math.atan2(sS, cS);
      sA = cU1 * cU2 * sL / sS; c2A = 1 - sA * sA; c2Sm = c2A ? cS - 2 * sU1 * sU2 / c2A : 0;
      C = f / 16 * c2A * (4 + f * (4 - 3 * c2A));
      lamP = lam; lam = L + (1 - C) * f * sA * (sig + C * sS * (c2Sm + C * cS * (-1 + 2 * c2Sm * c2Sm)));
    } while (Math.abs(lam - lamP) > 1e-12 && ++it < 200);
    var az = Math.atan2(cU2 * Math.sin(lam), cU1 * sU2 - sU1 * cU2 * Math.cos(lam)) / r;
    return (az + 360) % 360;
  }
  function qiblaBearing() {
    var c = lastPos ? [lastPos.lat, lastPos.lng] : [map.getCenter().lat, map.getCenter().lng];
    qib.brg = vincentyAz(c[0], c[1], KAABA[0], KAABA[1]);
    qib.src = lastPos ? 'GPS' : 'harita merkezi';
    return qib.brg;
  }
  function beep() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
      o.type = 'sine'; o.frequency.value = 1320; o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.start(t); o.stop(t + 0.18);
    } catch (e) { /* ses yok */ }
    try { if (navigator.vibrate) navigator.vibrate(40); } catch (e) { /* yok */ }
  }
  // ses için ilk dokunuşta ses motorunu hazırla (tarayıcı kuralı)
  document.addEventListener('touchstart', function unlockA() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (e) { /* yok */ } document.removeEventListener('touchstart', unlockA); }, { passive: true });
  function placeCompass() {   // PRS GİT düğmesinin altında SABİT konum; çapa hazır değilse konumu BOZMA, ekran içinde tut
    var c = $('compass'), top = document.querySelector('.fd-top'), anchor = $('btnPs');
    if (!c || !top) return;
    var tb = top.getBoundingClientRect(); if (!tb.width) return;        // yerleşim hazır değil
    var ab = anchor ? anchor.getBoundingClientRect() : { width: 0 };
    if (!ab.width) { var bm = $('btnMeasure'); ab = bm ? bm.getBoundingClientRect() : { width: 0 }; }
    if (!ab.width) return;                                              // hiçbir çapa hazır değil → eski konumu koru
    var size = 64; c.style.width = c.style.height = size + 'px';
    var left = Math.round(ab.left + ab.width / 2 - size / 2 - tb.left);
    left = Math.max(2, Math.min(left, Math.round(tb.width - size - 2)));  // ekran dışına taşma yok
    var topY = Math.round(tb.bottom - tb.top + 10);
    c.style.left = left + 'px'; c.style.top = topY + 'px';
    // TKGM birleştir kısayolu (S): GİT düğmesinin SOLUNDA, GİT ile AYNI boy ve AYNI hiza (simetrik)
    var sb = $('btnTkgmMerge'), nf = $('navFab'), ql = $('btnQLoc');
    var sLeft = 0, sTop = 0, sSz = 36;   // (S) düğmesinin son konumu → sarı düğme bunun soluna gelir
    if (sb) {
      var nb = nf ? nf.getBoundingClientRect() : { width: 0 };
      if (nb.width) {
        var ssz = Math.round(nb.height), gap = 7;
        sb.style.width = sb.style.height = ssz + 'px';
        sLeft = Math.round(nb.left - tb.left - gap - ssz); sTop = Math.round(nb.top - tb.top); sSz = ssz;
        sb.style.left = sLeft + 'px'; sb.style.top = sTop + 'px';    // GİT ile aynı satır hizası
      } else {   // yedek: pusulanın solu
        var s2 = 36; sSz = s2; sLeft = Math.round(Math.max(2, left - 4 - s2)); sTop = Math.round(topY + (size - s2) / 2);
        sb.style.width = sb.style.height = s2 + 'px'; sb.style.left = sLeft + 'px'; sb.style.top = sTop + 'px';
      }
    }
    if (ql) {   // SARI hızlı konum düğmesi: (S)'in solunda, aynı boyut ve hiza
      var gp = 7;
      ql.style.width = ql.style.height = sSz + 'px';
      ql.style.left = Math.round(Math.max(2, sLeft - gp - sSz)) + 'px';
      ql.style.top = sTop + 'px';
    }
  }
  function updateMergeBtn() {   // (S) kısayolu artık HER ZAMAN görünür (ölçüm ve 2. ekran hariç) — boşken basınca birleştirme sayfası "henüz parsel yok" gösterir
    var sb = $('btnTkgmMerge'); if (!sb) return;
    var meas = document.body.classList.contains('measuring'), clean = document.body.classList.contains('clean-map');
    sb.classList.toggle('hidden', meas || clean);         // ana ekran S (clean-map'te gizli)
    var ql = $('btnQLoc'); if (ql) ql.classList.toggle('hidden', meas || clean);   // ana ekran SARI konum düğmesi (S ile birlikte)
    var sb2 = $('btnTkgmMerge2'); if (sb2) sb2.classList.toggle('hidden', meas);   // 2. ekran S (yalnız clean-map'te CSS ile görünür)
    var mb2 = $('btnMkd2'); if (mb2) mb2.classList.toggle('hidden', meas);   // 2. ekran MKD (S ile birlikte görünür)
    var ql2 = $('btnQLoc2'); if (ql2) ql2.classList.toggle('hidden', meas);   // 2. ekran SARI konum düğmesi (MKD altında)
    if (!clean) placeCompass();
  }
  function cmpDecl() {
    var now = Date.now(); if (now - cmp.declT < 60000) return;
    cmp.declT = now;
    var ll = lastPos ? [lastPos.lat, lastPos.lng] : [map.getCenter().lat, map.getCenter().lng];
    try { if (Android && Android.declination) cmp.decl = +Android.declination(ll[0], ll[1]) || 0; } catch (e) { cmp.decl = 0; }
  }
  function cmpFeed(mag, acc) {
    cmpDecl();
    var scr = (screen.orientation && screen.orientation.angle) || window.orientation || 0;
    var h = (mag + cmp.decl + scr + 720) % 360, rad = h * Math.PI / 180;
    if (!cmp.init) { cmp.sx = Math.sin(rad); cmp.sy = Math.cos(rad); cmp.init = true; }
    else { var k = 0.22; cmp.sx = cmp.sx * (1 - k) + Math.sin(rad) * k; cmp.sy = cmp.sy * (1 - k) + Math.cos(rad) * k; }
    if (acc != null) cmp.acc = acc;
    if (!cmp.raf) cmp.raf = requestAnimationFrame(cmpDraw);
  }
  function cmpDraw() {
    cmp.raf = 0;
    var h = (Math.atan2(cmp.sx, cmp.sy) * 180 / Math.PI + 360) % 360;
    if (isFinite(cmp.shown) && cmp.accShown === cmp.acc && Math.abs(((h - cmp.shown + 540) % 360) - 180) < 0.15) return;
    cmp.shown = h; cmp.accShown = cmp.acc;
    $('cpRose').setAttribute('transform', 'rotate(' + (-h).toFixed(1) + ' 50 50)');
    if (document.body.classList.contains('cp-full')) {
      $('cpRoseF').setAttribute('transform', 'rotate(' + (-h).toFixed(1) + ' 50 50)');
      $('cpFDeg').textContent = (Math.round(h * 10) / 10 % 360).toFixed(1).replace('.', ',') + '°';
      var accT = cmp.acc >= 3 ? ['Yüksek', 'Kalibrasyon gerekmez', 'ok'] : cmp.acc === 2 ? ['Orta', 'İsterseniz telefonu havada 8 çizerek kalibre edin', 'mid'] : ['Düşük', 'Kalibre edin: telefonu havada 2-3 kez 8 çizerek çevirin; mıknatıs, araç ve metalden uzak durun', 'low'];
      $('cpFAcc').className = 'cpf-acc ' + accT[2]; $('cpFAcc').innerHTML = '<b>Hassasiyet: ' + accT[0] + '</b><span>' + accT[1] + '</span>';
      $('cpFDecl').textContent = 'Gerçek kuzey · manyetik sapma ' + (cmp.decl >= 0 ? '+' : '') + cmp.decl.toFixed(1) + '°';
      var qb = qiblaBearing(), qdiff = ((qb - h + 540) % 360) - 180;
      $('cpKaaba').setAttribute('transform', 'rotate(' + qb.toFixed(1) + ' 50 50)');
      var qtx = 'Kıble açısı <b>' + qb.toFixed(1).replace('.', ',') + '°</b> <small>(gerçek kuzeyden, ' + qib.src + ')</small>';
      $('cpFQib').innerHTML = qtx + '<br>' + (Math.abs(qdiff) <= 3 ? '<b>Kıbleye dönüksünüz</b> · fark ' + Math.abs(qdiff).toFixed(1).replace('.', ',') + '°' :
        Math.abs(qdiff).toFixed(1).replace('.', ',') + '° ' + (qdiff > 0 ? 'sağa' : 'sola') + ' dönün');
    }
    $('cpDeg').textContent = Math.round(h) % 360 + '°';
    var qd = Math.abs(((h - qiblaBearing() + 540) % 360) - 180);
    if (!qib.on && qd <= 3) { qib.on = true; beep(); }
    else if (qib.on && qd > 6) qib.on = false;
    var c = $('compass'); c.classList.toggle('qibla', qib.on);
    $('cpDir').textContent = qib.on ? 'KIBLE' : DIRS[Math.round(h / 45) % 8];
    if (document.body.classList.contains('cp-full')) { $('cpFDir').textContent = $('cpDir').textContent; $('cpFull').classList.toggle('qibla', qib.on); }
    c.classList.toggle('lowacc', cmp.acc < 2);
    if (cmp.acc < 2 && !cmp.warned) { cmp.warned = true; toast('Pusula hassasiyeti düşük · telefonu havada 8 çizerek kalibre edin', 4000); }
  }
  window.__compass = function (az, acc) { if (!cmp.on) return; cmp.src = 'n'; cmpFeed(+az, +acc); };
  function onAbsOri(e) { if (!cmp.on || cmp.src === 'n' || e.alpha == null) return; cmp.src = 'w'; cmpFeed(e.webkitCompassHeading != null ? e.webkitCompassHeading : 360 - e.alpha, e.absolute === false ? 1 : 3); }
  function cmpStart() {
    var ok = false;
    try { if (Android && Android.compassStart) ok = String(Android.compassStart()) === 'ok'; } catch (e) { ok = false; }
    if (!ok) {
      var addOri = function () { window.addEventListener('deviceorientationabsolute', onAbsOri); window.addEventListener('deviceorientation', onAbsOri); };
      var DOE = window.DeviceOrientationEvent;
      if (DOE && typeof DOE.requestPermission === 'function') {   // iPhone: yön sensörü için izin (dokunuşla)
        DOE.requestPermission().then(function (r) { if (r === 'granted') addOri(); else toast('Pusula için Ayarlar → Safari → Hareket ve Yön izni gerekli', 3500); })
          .catch(function () { cmp.needPerm = true; });
      } else addOri();
    }
    $('compass').classList.remove('off');
  }
  document.addEventListener('click', function () { if (cmp.needPerm && cmp.on) { cmp.needPerm = false; cmpStart(); } }, true);
  function cmpStop() {
    try { if (Android && Android.compassStop) Android.compassStop(); } catch (e) { /* yok */ }
    window.removeEventListener('deviceorientationabsolute', onAbsOri); window.removeEventListener('deviceorientation', onAbsOri);
    if (cmp.raf) { cancelAnimationFrame(cmp.raf); cmp.raf = 0; }
    cmp.init = false; cmp.shown = NaN; $('cpDeg').textContent = 'Kapalı'; $('cpDir').textContent = ''; $('cpRose').setAttribute('transform', '');
    $('compass').classList.add('off');
  }
  function cmpToggle() { cmp.on = !cmp.on; S.compass = cmp.on; saveSettings(); if (cmp.on) { cmpStart(); toast('Pusula açık · gerçek kuzey', 1800); } else { cmpStop(); toast('Pusula kapalı', 1500); } }
  // tek dokunuş: aç/kapat · çift dokunuş: tam ekran
  var cmpTapT = 0;
  $('compass').onclick = function () {
    if (cmpTapT) { clearTimeout(cmpTapT); cmpTapT = 0; cmpFull(true); return; }
    cmpTapT = setTimeout(function () { cmpTapT = 0; cmpToggle(); }, 300);
  };
  // ── tam ekran pusula ──
  (function () {
    var big = $('compass').querySelector('svg').cloneNode(true);
    big.querySelector('#cpRose').id = 'cpRoseF';
    // Kâbe işareti (yalnız tam ekran): kadranla birlikte döner, merkezden kesikli yeşil çizgi
    var NS = 'http://www.w3.org/2000/svg', kg = document.createElementNS(NS, 'g');
    kg.setAttribute('id', 'cpKaaba');
    kg.innerHTML = '<line x1="50" y1="50" x2="50" y2="17" class="kb-line"/>' +
      '<g class="kb-cube"><rect x="45.2" y="5.2" width="9.6" height="9.6" rx=".8"/><line x1="45.2" y1="8.3" x2="54.8" y2="8.3" class="kb-band"/><rect x="48.6" y="10.6" width="2.8" height="4.2" class="kb-door"/></g>';
    big.querySelector('#cpRoseF').appendChild(kg);
    $('cpFullDial').appendChild(big);
  })();
  function cmpFull(on) {
    $('cpFull').classList.toggle('hidden', !on);
    document.body.classList.toggle('cp-full', on);
    if (on) { if (!cmp.on) cmpToggle(); cmp.shown = NaN; cmpDraw(); }
  }
  window.cmpFullOpen = function () { return !$('cpFull').classList.contains('hidden'); };
  $('cpFull').onclick = function () { cmpFull(false); };
  setTimeout(function () { $('compass').classList.remove('hidden'); placeCompass(); updateMergeBtn(); if (cmp.on) cmpStart(); else cmpStop(); }, 300);
  window.addEventListener('resize', function () { setTimeout(placeCompass, 80); });
  var _resume2 = window.onAppResume;
  window.onAppResume = function () { if (_resume2) _resume2(); if (cmp.on) cmpStart(); };
  setTimeout(placePs, 0);

  // ── Android'e eşzamansız HTTP isteği (TKGM CORS kısıtına karşı) ──
  var httpCbs = {}, httpSeq = 0;
  window.__httpCb = function (id, code, b64) {
    var cb = httpCbs[id]; delete httpCbs[id]; if (!cb) return;
    var txt = '';
    try { var bin = atob(b64 || ''), u8 = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); txt = new TextDecoder('utf-8').decode(u8); } catch (e) { /* boş */ }
    cb(code, txt);
  };
  function httpGet(url, cb) {
    if (Android && Android.httpGet) { var id = 'h' + (++httpSeq); httpCbs[id] = cb; try { Android.httpGet(id, url); return; } catch (e) { delete httpCbs[id]; } }
    fetch(url).then(function (r) { return r.text().then(function (t) { cb(r.status, t); }); }).catch(function () { cb(-1, ''); });
  }

  // ── TKGM parsel getir: her parsel ayrı dosya (Mahalle_Ada_Parsel), koordinatlar ITRF96 TM 3° ──
  var TKGM_NAME = 'TKGM_Parseller.geojson', tkgmBusy = false;   // TKGM_NAME: eski sürümlerin ortak dosyası (açılışta ayrılır)
  function tkgmFetch(ll) {
    if (tkgmBusy) return;
    if (typeof licGate === 'function' && !licGate()) return;
    if (!trialTkgm()) return;
    tkgmBusy = true;
    $('tkgmBusy').classList.remove('hidden');
    var bases = ['https://cbsapi.tkgm.gov.tr/megsiswebapi.v8.1/api/parsel/', 'https://cbsapi.tkgm.gov.tr/megsiswebapi.v8/api/parsel/', 'https://cbsapi.tkgm.gov.tr/megsiswebapi.v3.1/api/parsel/', 'https://cbsapi.tkgm.gov.tr/megsiswebapi.v3/api/parsel/'];
    var authFail = false;
    (function tryBase(i) {
      if (i >= bases.length) {
        tkgmBusy = false; $('tkgmBusy').classList.add('hidden');
        if (authFail || !S.tkgmGiris) tkgmGirHatirlat();
        else toast('Parsel bulunamadı veya TKGM servisine ulaşılamadı (internet bağlantısını kontrol edin)', 4000);
        return;
      }
      httpGet(bases[i] + ll.lat.toFixed(7) + '/' + ll.lng.toFixed(7) + '/', function (code, txt) {
        if (code === 401 || code === 403) authFail = true;
        var j = null; try { j = JSON.parse(txt); } catch (e) { /* yok */ }
        if (code !== 200 || !j || !j.geometry || !/Polygon/.test(j.geometry.type)) { tryBase(i + 1); return; }
        tkgmBusy = false; $('tkgmBusy').classList.add('hidden'); tkgmAdd(j);
      });
    })(0);
  }
  function tkgmFileName(p) {
    var parts = [p.mahalleAd || p.ilceAd, p.adaNo, p.parselNo].filter(function (v) { return v != null && String(v).trim() !== ''; })
      .map(function (v) { return String(v).trim(); });
    return safeName(parts.length ? parts.join('_') : 'TKGM_Parsel') + '.geojson';
  }
  // TKGM coğrafi (WGS84 ≅ ITRF96) → ITRF96 TM 3° (DOM boylama göre: 27…45)
  function tkgmToItrf(feat) {
    var g = feat.geometry, polys = g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
    var sx = 0, n = 0; polys[0][0].forEach(function (c) { sx += c[0]; n++; });
    var dom = Math.max(27, Math.min(45, Math.round(sx / n / 3) * 3)), key = 'ITRF_TM_' + dom, tr = trCache(key);
    var cv = function (c) { var q = tr.fromLL([+c[0], +c[1]]); return [Math.round(q[0] * 1000) / 1000, Math.round(q[1] * 1000) / 1000]; };
    var out = polys.map(function (poly) { return poly.map(function (r) { return r.map(cv); }); });
    return { dom: dom, key: key, geometry: { type: g.type, coordinates: g.type === 'MultiPolygon' ? out : out[0] } };
  }
  function tkgmAdd(feat, opt) {
    opt = opt || {};
    var p = feat.properties || {}, it = tkgmToItrf(feat), name = tkgmFileName(p);
    var fc = { type: 'FeatureCollection', name: name.replace(/\.geojson$/, ''),
      crs: { type: 'name', properties: { name: 'EPSG:' + (5253 + (it.dom - 27) / 3) } },
      features: [{ type: 'Feature', properties: p, geometry: it.geometry }] };
    var buf = new TextEncoder().encode(JSON.stringify(fc)).buffer;
    // aynı parsel yeniden getirildiyse eskisinin yerine yazılır
    var old = datasets.filter(function (d) { return d.name === name; })[0];
    var keep = old ? { id: old.id, t: old.t, lineColor: old.lineColor } : null;
    if (old) detach(old);
    shelf.filter(function (r) { return r.name === name; }).forEach(function (r) { shelf.splice(shelf.indexOf(r), 1); deleteStored(r.id); });
    var ds;
    try { ds = BZK.parseFile(name, buf); } catch (e) { if (!opt.silent) toast('TKGM yanıtı okunamadı'); return null; }
    ds.isTkgm = true;
    var crs = { key: it.key, swap: false, zonePrefix: 0 };
    finishLoad(ds, crs, { key: it.key, sure: true, reason: 'TKGM coğrafi → ' + BZK.CRS[it.key].name });
    ds.buf = buf; ds.onMap = true;
    if (keep) { ds.id = keep.id; ds.t = keep.t; ds.lineColor = keep.lineColor; } else { ds.t = Date.now(); if (!ds.lineColor) ds.lineColor = S.tkgmColor || '#ff9100'; }
    storeFile(ds);
    try { tkgmStoreAddOne(ds); } catch (e) { }   // mahalleye göre otomatik biriktir
    if (opt.silent) return ds;
    renderLayers(); vector.redraw(); updateMergeBtn();
    var fi = ds.parcels.length ? ds.parcels[0].fi : ds.features.length - 1;
    focusFeature(ds, fi);
    toast(name.replace(/\.geojson$/, '') + ' kaydedildi · ' + BZK.CRS[it.key].short, 3500);
    return ds;
  }
  // eski sürümdeki ortak TKGM dosyası: her parsel ayrı ITRF dosyasına ayrılır (bir kez)
  function tkgmMigrate() {
    var legacy = datasets.filter(function (d) { return d.name === TKGM_NAME; })[0];
    if (!legacy) return;
    var feats = [];
    try { feats = JSON.parse(new TextDecoder().decode(new Uint8Array(legacy.buf))).features || []; } catch (e) { return; }
    var n = 0;
    feats.forEach(function (f) { if (f && f.geometry && /Polygon/.test(f.geometry.type)) { try { if (tkgmAdd(f, { silent: true })) n++; } catch (e) { /* atla */ } } });
    removeDataset(legacy, true);
    renderLayers(); vector.redraw(); restoreView();
    if (n) setTimeout(function () { toast(n + ' TKGM parseli ITRF96 koordinatlı ayrı dosyalara kaydedildi', 4000); }, 600);
  }
  function tkgmRemove(ds, pc) {
    ask((pc.mahalle ? pc.mahalle + ' · ' : '') + (pc.ada || '?') + ' ada ' + pc.parsel + ' parsel', 'TKGM\'den getirilen parsel haritadan ve kayıtlardan kaldırılsın mı?', [
      { text: 'Bu Parseli Kaldır', cls: 'primary', fn: function () { clearSelection(); removeDataset(ds, true); renderLayers(); vector.redraw(); updateMergeBtn(); toast('Parsel kaldırıldı'); } },
      { text: 'Getirilen Tüm Parselleri Temizle', cls: 'danger', fn: function () {
        clearSelection();
        datasets.filter(function (d) { return d.isTkgm; }).forEach(function (d) { removeDataset(d, true); });
        renderLayers(); vector.redraw(); updateMergeBtn(); toast('Getirilen tüm parseller temizlendi');
      } },
      { text: 'Vazgeç' }]);
  }
  $('btnTkgm').onclick = function () {
    S.tkgmFetch = S.tkgmFetch === false; saveSettings();
    this.classList.toggle('on', S.tkgmFetch !== false);
    toast(S.tkgmFetch !== false ? 'Haritaya dokununca parsel TKGM\'den getirilir (internet gerekir)' : 'TKGM\'den parsel getirme kapalı', 3200);
  };
  setTimeout(function () { $('btnTkgm').classList.toggle('on', S.tkgmFetch !== false); }, 0);

  // ── GPS KOORDİNAT OKU ve KAYDET ──
  var gpsPanelOpen = false, gpsAvgBuf = null, gpsLayer = L.layerGroup().addTo(map);
  var GPS_KEY = 'bzk_gps_isler';
  function gpsJobs() { try { return JSON.parse(localStorage.getItem(GPS_KEY) || '{}'); } catch (e) { return {}; } }
  function gpsSaveJobs(j) { try { localStorage.setItem(GPS_KEY, JSON.stringify(j)); } catch (e) { toast('Kayıt yapılamadı'); } }
  function gpsAutoJob() { var d = new Date(); return 'IS_' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); }
  function gpsJobName() { return ($('gpsJob').value || '').trim().replace(/[\\/:*?"<>|]+/g, '_') || gpsAutoJob(); }
  function gpsCrsKey() { return $('gpsCrs').value || defaultKey(); }
  var TRC = {};
  function trCache(key) { return TRC[key] || (TRC[key] = BZK.makeTransform(key)); }
  function gpsProject(lat, lng) {
    var key = gpsCrsKey(), c = BZK.CRS[key];
    if (c.geo) return { a: lat, b: lng, la: 'Enlem', lb: 'Boylam', geo: true };
    var p = trCache(key).fromLL([lng, lat]);
    return { a: p[0], b: p[1], la: 'Y', lb: 'X' };
  }
  function nextNo(job) {
    var pts = gpsJobs()[job] || [], mx = 0;
    pts.forEach(function (p) { var n = parseInt(String(p.no).replace(/\D+$/, '').replace(/^\D+/, ''), 10); if (n > mx) mx = n; });
    return String(mx + 1);
  }
  function fillGpsCrs() {
    var sel = $('gpsCrs'); sel.innerHTML = '';
    Object.keys(BZK.CRS).forEach(function (k) {
      var c = BZK.CRS[k]; if (c.local) return;
      var o = document.createElement('option'); o.value = k; o.textContent = c.short || c.name; sel.appendChild(o);
    });
    sel.value = S.gpsCrs && BZK.CRS[S.gpsCrs] ? S.gpsCrs : defaultKey();
    sel.onchange = function () { S.gpsCrs = this.value; saveSettings(); gpsCrsLbl(); gpsRender(); };
    gpsCrsLbl();
  }
  function gpsCrsLbl() { var c = BZK.CRS[$('gpsCrs').value] || {}; $('gpsCrsBtn').textContent = c.short || c.name || ''; }
  $('gpsCrsBtn').onclick = function () {   // sistem / datum: sık satırlı tek sütun liste
    var sel = $('gpsCrs'), list = [], cur = null;
    Array.prototype.forEach.call(sel.options, function (o) { var x = { id: o.value, ad: o.textContent }; list.push(x); if (o.value === sel.value) cur = x; });
    openPicker('SİSTEM / DATUM', list, cur, function (x) { sel.value = x.id; sel.onchange(); }, { narrow: true, one: true, noSearch: list.length < 14 });
  };
  // iş adları: açılır liste (seç, sil); yeni iş adı kutuya yazılır
  function jobItems() { var all = gpsJobs(), act = gpsJobName(); return Object.keys(all).map(function (j) { return { id: j, ad: j, sub: all[j].length + ' nokta' + (j === act ? ' · AKTİF' : '') }; }); }
  function delJob(j, done) {
    ask(j + ' silinsin mi?', (gpsJobs()[j] || []).length + ' nokta silinecek. Bu işlem geri alınamaz.', [{ text: 'Evet, Sil', cls: 'danger', fn: function () {
      var all = gpsJobs(); delete all[j]; gpsSaveJobs(all);
      if (gpsJobName() === j) { S.gpsJob = ''; saveSettings(); $('gpsJob').value = gpsAutoJob(); $('gpsNo').value = nextNo(gpsJobName()); }
      if (gpsViewJob === j) gpsViewJob = null;
      gpsDrawPts(); if ($('sheetGpsPts').classList.contains('open')) renderGpsList();
      toast(j + ' silindi', 2000); if (done) done(jobItems());
    } }, { text: 'Vazgeç' }]);
  }
  function openJobPicker(cb) {
    var it = jobItems(), act = gpsJobName(), cur = it.filter(function (x) { return x.id === act; })[0] || null;
    if (!it.length) { toast('Henüz iş yok · İş adını kutuya yazın', 2500); return; }
    openPicker('İŞLER', it, cur, cb, { one: true, noSearch: it.length < 10, onDel: function (x, re) { $('pickModal').classList.add('hidden'); delJob(x.id); } });
  }
  $('gpsJobBtn').onclick = function (e) {
    e.preventDefault();
    openJobPicker(function (x) { $('gpsJob').value = x.id; $('gpsJob').onchange(); });
  };
  function gpsRender() {
    var lp = lastPos;
    if (!lp) { $('gpsAccTx').textContent = gpsWatch != null ? 'uydu bekleniyor…' : 'konum kapalı'; $('gpsAccVal').textContent = '±— m'; $('gpsDot').style.setProperty('--qc', '#9aa5ae'); $('gpsPillAcc').textContent = '±— m'; $('gpsPillXY').textContent = ''; $('gpsPill').style.setProperty('--qc', '#9aa5ae'); return; }
    var r = gpsProject(lp.lat, lp.lng), acc = lp.acc || 0;
    var q = acc <= 3 ? ['Çok iyi', '#16a34a', 100] : acc <= 6 ? ['İyi', '#65a30d', 75] : acc <= 15 ? ['Orta', '#d97706', 50] : ['Zayıf', '#dc2626', 25];
    var avg = gpsAvgBuf ? ' · ort. ' + gpsAvgBuf.length : '';
    $('gpsAccTx').innerHTML = q[0] + (lp.sats ? ' · ' + lp.sats + ' uydu' : '') + (lp.prov === 'network' ? ' · ağ' : lp.prov === 'gps' ? ' · GNSS' : '') + avg;
    $('gpsAccVal').textContent = '±' + acc.toFixed(1) + ' m';
    $('gpsDot').style.setProperty('--qc', q[1]);
    $('gpsPill').style.setProperty('--qc', q[1]); $('gpsPillAcc').textContent = '±' + acc.toFixed(1) + ' m';
    $('gpsPillXY').textContent = r.geo ? '' : r.la + ' ' + r.a.toFixed(2) + '  ' + r.lb + ' ' + r.b.toFixed(2);
    $('gpsLa').textContent = r.la; $('gpsLb').textContent = r.lb;
    $('gpsA').textContent = r.geo ? r.a.toFixed(8) : r.a.toFixed(cdec());
    $('gpsB').textContent = r.geo ? r.b.toFixed(8) : r.b.toFixed(cdec());
    var hv = lp.msl != null ? lp.msl : lp.alt;
    $('gpsH').textContent = hv != null ? hv.toFixed(2) : '—';
    $('gpsHl').textContent = lp.msl != null ? 'H (kot)' : 'h (elips.)';
    $('gpsLL').textContent = 'Enlem ' + lp.lat.toFixed(8) + ' · Boylam ' + lp.lng.toFixed(8);
  }
  // ── GPS izi (yürünen yol) ──
  var TRK_KEY = 'bzk_gps_iz', trk = null, trkLine = null, trkSaveT = 0;
  try { trk = JSON.parse(localStorage.getItem(TRK_KEY) || 'null'); } catch (e) { trk = null; }
  function trkDraw() {
    if (!trk || !trk.pts.length || trk.hidden) { if (trkLine) { map.removeLayer(trkLine); trkLine = null; } return; }
    var ll = trk.pts.map(function (p) { return [p[0], p[1]]; });
    if (!trkLine) trkLine = L.polyline(ll, { color: '#ff6d00', weight: 4, opacity: 0.9, lineJoin: 'round', lineCap: 'round', interactive: false }).addTo(map);
    else trkLine.setLatLngs(ll);
  }
  function trkUi() {
    var on = !!(trk && trk.on), b = $('gpsTrk');
    b.classList.toggle('on', on); b.classList.toggle('off', !!(trk && trk.hidden));
    $('gpsTrkTx').textContent = trk && trk.pts.length ? (on ? '' : 'İz ') + fmtLen(trk.len || 0) : 'İz';
    var pl = $('gpsPillTrk'); if (pl) { pl.textContent = on ? 'İz ' + fmtLen(trk.len || 0) : ''; pl.style.display = on ? '' : 'none'; }
  }
  function fmtLen(m) { return m >= 1000 ? fmt(m / 1000, 2) + ' km' : Math.round(m) + ' m'; }
  function trkPersist(force) { var n = Date.now(); if (!force && n - trkSaveT < 5000) return; trkSaveT = n; try { localStorage.setItem(TRK_KEY, JSON.stringify(trk)); } catch (e) { /* dolu */ } }
  function trkAdd(fx) {
    if (!trk || !trk.on) return;
    if ((fx.acc || 99) > 15 || (lastPos && lastPos.prov === 'network')) return;     // kaba konumları çizme
    var pts = trk.pts, last = pts[pts.length - 1];
    if (last) {
      var d = haversine({ lat: last[0], lng: last[1] }, fx);
      if (d < Math.max(1.5, (fx.acc || 3) * 0.6)) return;                        // yerinde titreşimi atla
      trk.len = (trk.len || 0) + d;
    }
    pts.push([+fx.lat.toFixed(8), +fx.lng.toFixed(8), fx.alt != null ? +fx.alt.toFixed(2) : null, Date.now(), +(fx.acc || 0).toFixed(1)]);
    trkDraw(); trkUi(); trkPersist();
  }
  function trkName(src) {
    var T = src || trk;
    if (T && T.name) return safeName(T.name);   // kullanıcının verdiği ad öncelikli
    var d0 = new Date(T.t0), z = function (n) { return ('0' + n).slice(-2); };
    return safeName((gpsJobName() || 'IS') + '_iz_' + d0.getFullYear() + z(d0.getMonth() + 1) + z(d0.getDate()) + '_' + z(d0.getHours()) + z(d0.getMinutes()));
  }
  function trkExport(kind, src, baseName) {   // src verilirse o izi, yoksa güncel izi dışa aktarır
    var T = src || trk, p = T.pts, name = baseName || trkName(T);
    if (!p || p.length < 2) { toast('Bu izde yeterli nokta yok'); return; }
    if (kind === 'kml') {
      var k = '<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>' + esc(name) + '</name>' +
        '<Style id="iz"><LineStyle><color>ff006dff</color><width>4</width></LineStyle></Style><Placemark><name>' + esc(name) + '</name><description>Uzunluk ' + fmtLen(T.len || 0) + ', ' + p.length + ' nokta</description><styleUrl>#iz</styleUrl><LineString><tessellate>1</tessellate><coordinates>' +
        p.map(function (q) { return q[1] + ',' + q[0] + ',' + (q[2] != null ? q[2] : 0); }).join(' ') + '</coordinates></LineString></Placemark></Document></kml>';
      saveFile(name + '.kml', new TextEncoder().encode(k), 'application/vnd.google-earth.kml+xml');
    } else if (kind === 'gpx') {
      var g = '<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="BOZOKLU HAN HARITA OKUYUCU" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>' + esc(name) + '</name><trkseg>' +
        p.map(function (q) { return '<trkpt lat="' + q[0] + '" lon="' + q[1] + '">' + (q[2] != null ? '<ele>' + q[2] + '</ele>' : '') + '<time>' + new Date(q[3] || T.t0).toISOString() + '</time></trkpt>'; }).join('') + '</trkseg></trk></gpx>';
      saveFile(name + '.gpx', new TextEncoder().encode(g), 'application/gpx+xml');
    } else if (kind === 'gpkg') {
      try {
        var coords = p.map(function (q) { return [q[1], q[0]]; });   // [lng,lat] (WGS84)
        var fx = { name: name, uzunluk: T.len || 0, nokta: p.length, tarih: new Date(T.t0).toISOString(), coords: coords };
        var bytes = BZK.buildGpkg([fx], { table: 'izler' });
        saveFile(name + '.gpkg', bytes, 'application/geopackage+sqlite3');
      } catch (e) { toast('GPKG oluşturulamadı: ' + (e && e.message), 4000); }
    } else {
      var key = gpsCrsKey(), c = BZK.CRS[key], lines = [];
      p.forEach(function (q, i) { var r = gpsProject(q[0], q[1]); lines.push((i + 1) + ' ' + (r.geo ? r.a.toFixed(8) : r.a.toFixed(3)) + ' ' + (r.geo ? r.b.toFixed(8) : r.b.toFixed(3)) + ' ' + (q[2] != null ? q[2].toFixed(2) : '0.00')); });
      saveFile(name + '.txt', new TextEncoder().encode('# ' + name + ' · ' + c.name + ' · No Y X H\n' + lines.join('\n') + '\n'), 'text/plain');
    }
  }
  // Bir izi biçim seçtirerek kaydet (güncel iz veya kayıtlı iz) — "ayrı ayrı kaydetme"
  function trkSaveOne(src, baseName) {
    var p = (src || trk).pts;
    if (!p || p.length < 2) { toast('Bu izde yeterli nokta yok'); return; }
    ask('İzi Kaydet', (baseName || trkName(src)) + '  ·  ' + p.length + ' nokta\nBiçim seçin:', [
      { text: 'GPKG (GeoPackage)', cls: 'primary', fn: function () { trkExport('gpkg', src, baseName); } },
      { text: 'KML (Google Earth)', fn: function () { trkExport('kml', src, baseName); } },
      { text: 'GPX', fn: function () { trkExport('gpx', src, baseName); } },
      { text: 'Y-X Koordinat (.txt)', fn: function () { trkExport('txt', src, baseName); } },
      { text: 'Vazgeç' }]);
  }
  function trkSetHidden(h) { trk.hidden = h; trkPersist(true); trkDraw(); trkUi(); toast(h ? 'İz haritada gizlendi (kayıt sürüyorsa devam eder)' : 'İz haritada gösteriliyor', 2500); }
  var TRKS_KEY = 'bzk_gps_izler';
  function trkArch() { try { return JSON.parse(localStorage.getItem(TRKS_KEY) || '[]'); } catch (e) { return []; } }
  function trkArchSave(a) { try { localStorage.setItem(TRKS_KEY, JSON.stringify(a)); } catch (e) { toast('Kayıt alanı dolu'); } }
  function trkStart(fresh, name) {
    if (fresh && trk && trk.pts && trk.pts.length > 1) { var a = trkArch(); a.unshift({ t0: trk.t0, pts: trk.pts, len: trk.len || 0, name: trk.name || '' }); trkArchSave(a); }   // önceki iz arşive (adıyla)
    if (fresh || !trk) trk = { on: true, t0: Date.now(), pts: [], len: 0, hidden: false, name: (name || '').trim() };
    else { trk.on = true; trk.hidden = false; }
    if (gpsWatch == null) startGps(false);
    trkDraw(); trkPersist(true); trkUi();
    toast(fresh ? ((trk.name ? '“' + trk.name + '” ' : '') + 'iz kaydı başladı · yürüdüğünüz yol turuncu çizilir') : 'İz kaydı sürüyor', 2800);
  }
  // Yeni iz başlatırken ad sor (her ize farklı ad verilebilir)
  function trkStartAsk() {
    askInput('Yeni İz Kaydı', 'Bu ize bir ad verin (örn. “Ahmet tarlası çevresi”). Boş bırakırsanız tarih-saat kullanılır.', '', 'Kaydı Başlat', function (nm) { trkStart(true, nm); });
  }
  // İz menüsü: kayıt başlat/durdur · haritada göster/gizle · kaydet · sil
  function trkMenu() {
    var has = trk && trk.pts.length > 0, on = trk && trk.on;
    var info = has ? fmtLen(trk.len || 0) + ' · ' + trk.pts.length + ' nokta · ' + new Date(trk.t0).toLocaleString('tr-TR') + (trk.hidden ? ' · gizli' : '') : 'Kayıtlı iz yok';
    var b = [];
    if (on) b.push({ text: 'Kaydı Durdur', cls: 'primary', fn: function () { trk.on = false; trkPersist(true); trkUi(); toast('İz kaydı durdu'); } });
    else if (has) { b.push({ text: 'Kaldığı Yerden Devam Et', cls: 'primary', fn: function () { trkStart(false); } }); b.push({ text: 'Yeni İz Başlat (ad vererek)', fn: function () { trkStartAsk(); } }); }
    else b.push({ text: 'İz Kaydını Başlat (ad vererek)', cls: 'primary', fn: function () { trkStartAsk(); } });
    if (has) {
      b.push({ text: trk.hidden ? 'İzi Haritada Göster' : 'İzi Haritada Gizle', fn: function () { trkSetHidden(!trk.hidden); } });
      if (trk.pts.length > 1) {
        b.push({ text: 'GPKG Kaydet (GeoPackage)', fn: function () { trkExport('gpkg'); } });
        b.push({ text: 'KML Kaydet (Google Earth)', fn: function () { trkExport('kml'); } });
        b.push({ text: 'GPX Kaydet', fn: function () { trkExport('gpx'); } });
        b.push({ text: 'Y-X Koordinat Listesi (.txt)', fn: function () { trkExport('txt'); } });
      }
      b.push({ text: 'Kayıtlı İzler\n(Ayrı Ayrı Kaydet / Sil)', fn: openTrkList });
      b.push({ text: on ? 'İzi Temizle (kayıt sürer)' : 'İzi Sil', cls: 'danger', fn: function () { ask('İz silinsin mi?', info, [{ text: 'Evet, Sil', cls: 'danger', fn: function () { if (trk && trk.on) { trk.pts = []; trk.len = 0; trk.t0 = Date.now(); trkPersist(true); } else { trk = null; try { localStorage.removeItem(TRK_KEY); } catch (e) { /* yok */ } } trkDraw(); trkUi(); toast('İz silindi', 1800); } }, { text: 'Vazgeç' }]); } });
    }
    if (!has && trkArch().length) b.push({ text: 'Kayıtlı İzler\n(Ayrı Ayrı Kaydet / Sil)', fn: openTrkList });
    b.push({ text: 'Kapat' });
    ask('GPS İzi', info, b);
  }
  var trkSel = {};
  function trkRows() {
    var rows = trkArch().map(function (t, i) { return { k: 'a' + i, t: t, cur: false }; });
    if (trk && trk.pts && trk.pts.length) rows.unshift({ k: 'cur', t: trk, cur: true });
    return rows;
  }
  function renderTrkList() {
    var rows = trkRows();
    $('trkList').innerHTML = rows.length ? rows.map(function (r) {
      var ttl = r.cur ? ((trk.name ? esc(trk.name) : 'Güncel iz') + (trk.on ? ' · kayıt sürüyor' : '')) : (r.t.name ? esc(r.t.name) : new Date(r.t.t0).toLocaleString('tr-TR'));
      return '<div class="trk-row"><label class="trk-pick"><input type="checkbox" data-k="' + r.k + '"' + (trkSel[r.k] ? ' checked' : '') + '><span><b>' + ttl + '</b><small>' + fmtLen(r.t.len || 0) + ' · ' + r.t.pts.length + ' nokta · ' + new Date(r.t.t0).toLocaleString('tr-TR') + '</small></span></label>' +
        '<button class="trk-save" data-k="' + r.k + '" title="Bu izi kaydet" aria-label="Kaydet"><svg viewBox="0 0 24 24"><path d="M5 20h14M12 4v10M8 11l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>';
    }).join('') : '<div class="empty-res">Kayıtlı iz yok.</div>';
    $('trkList').querySelectorAll('input').forEach(function (c) { c.onchange = function () { if (c.checked) trkSel[c.dataset.k] = 1; else delete trkSel[c.dataset.k]; }; });
    $('trkList').querySelectorAll('.trk-save').forEach(function (btn) {
      btn.onclick = function (e) { e.preventDefault(); e.stopPropagation(); var k = btn.dataset.k, r = trkRows().filter(function (x) { return x.k === k; })[0]; if (r) trkSaveOne(r.t, trkName(r.t)); };
    });
  }
  // Seçili izleri AYRI AYRI (her biri kendi dosyasına) kaydet — biçim bir kez seçilir
  function trkSaveSelected() {
    var rows = trkRows(), sel = rows.filter(function (r) { return trkSel[r.k] && r.t.pts && r.t.pts.length > 1; });
    if (!sel.length) { toast('Önce iz seçin (en az 2 noktalı)'); return; }
    var doAll = function (kind) { sel.forEach(function (r, i) { setTimeout(function () { trkExport(kind, r.t, trkName(r.t)); }, i * 400); }); toast(sel.length + ' iz ayrı ayrı kaydediliyor', 2500); };
    ask('Seçili ' + sel.length + ' İzi Ayrı Ayrı Kaydet', 'Her iz kendi dosyasına kaydedilir. Biçim seçin:', [
      { text: 'GPKG (GeoPackage)', cls: 'primary', fn: function () { doAll('gpkg'); } },
      { text: 'KML (Google Earth)', fn: function () { doAll('kml'); } },
      { text: 'GPX', fn: function () { doAll('gpx'); } },
      { text: 'Y-X Koordinat (.txt)', fn: function () { doAll('txt'); } },
      { text: 'Vazgeç' }]);
  }
  function trkDelete(keys) {
    var a = trkArch(), n = 0;
    var keepA = a.filter(function (t, i) { if (keys.indexOf('a' + i) >= 0) { n++; return false; } return true; });
    trkArchSave(keepA);
    if (keys.indexOf('cur') >= 0 && trk) {
      if (trk.on) { trk.pts = []; trk.len = 0; trk.t0 = Date.now(); trkPersist(true); }   // kayıt sürüyor: iz sıfırlanır, kayıt devam eder
      else { trk = null; try { localStorage.removeItem(TRK_KEY); } catch (e) { /* yok */ } }
      n++; trkDraw(); trkUi();
    }
    trkSel = {}; renderTrkList(); toast(n ? n + ' iz silindi' : 'Silinecek iz seçilmedi', 2000);
  }
  function openTrkList() { trkSel = {}; renderTrkList(); showSheet('sheetTrk'); }
  $('trkSelAll').onclick = function () { var rows = trkRows(), all = rows.every(function (r) { return trkSel[r.k]; }); trkSel = {}; if (!all) rows.forEach(function (r) { trkSel[r.k] = 1; }); renderTrkList(); };
  if ($('trkSaveSel')) $('trkSaveSel').onclick = function () { trkSaveSelected(); };
  $('trkDelSel').onclick = function () { var k = Object.keys(trkSel); if (!k.length) { toast('Önce iz seçin'); return; } ask(k.length + ' iz silinsin mi?', 'Bu işlem geri alınamaz.', [{ text: 'Evet, Sil', cls: 'danger', fn: function () { trkDelete(k); } }, { text: 'Vazgeç' }]); };
  $('trkDelAll').onclick = function () { var k = trkRows().map(function (r) { return r.k; }); if (!k.length) { toast('Silinecek iz yok'); return; } ask('Tüm izler silinsin mi?', k.length + ' iz silinecek. Bu işlem geri alınamaz.', [{ text: 'Evet, Tümünü Sil', cls: 'danger', fn: function () { trkDelete(k); } }, { text: 'Vazgeç' }]); };
  $('gpsTrk').onclick = function () { if (!trk || !trk.pts.length) { if (trk && trk.on) trkMenu(); else trkStartAsk(); } else trkMenu(); };
  setTimeout(function () { trkDraw(); trkUi(); }, 0);
  var gpsRecent = [], gpsRT = 0;
  window.gpsOnFix = function (lp) {
    var fx = { lat: lp.lat, lng: lp.lng, alt: lp.msl != null ? lp.msl : lp.alt, acc: lp.acc, t: Date.now(), gnss: lp.prov === 'gps' };
    if (gpsAvgBuf) gpsAvgBuf.push(fx);
    trkAdd(fx);
    gpsRecent.push(fx); while (gpsRecent.length && fx.t - gpsRecent[0].t > 4000) gpsRecent.shift();
    // ekranı en çok saniyede 5 kez yenile (yavaşlamayı önler)
    if (gpsPanelOpen || document.body.classList.contains('gps-min')) { var now = Date.now(); if (now - gpsRT > 200) { gpsRT = now; gpsRender(); } }
  };
  // Hassas birleştirme: varsa yalnız uydu (GNSS) ölçümleri, doğruluğa göre ağırlıklı ortalama, sapanlar atılır
  function gpsCombine(buf) {
    var g = buf.filter(function (f) { return f.gnss; });
    if (g.length >= Math.min(3, buf.length)) buf = g;
    var accs = buf.map(function (f) { return f.acc || 99; }).sort(function (a, b) { return a - b; }), med = accs[accs.length >> 1];
    var good = buf.filter(function (f) { return (f.acc || 99) <= Math.max(med * 1.5, accs[0] + 0.5); });
    var m0, dd, sd = 0;
    var cen = function (arr) { return arr.reduce(function (s, f) { return [s[0] + f.lat, s[1] + f.lng]; }, [0, 0]).map(function (v) { return v / arr.length; }); };
    var dist = function (f, m) { var dy = (f.lat - m[0]) * 111320, dx = (f.lng - m[1]) * 111320 * Math.cos(m[0] * Math.PI / 180); return Math.sqrt(dx * dx + dy * dy); };
    if (good.length >= 3) {
      m0 = cen(good); dd = good.map(function (f) { return dist(f, m0); });
      sd = Math.sqrt(dd.reduce(function (s, d) { return s + d * d; }, 0) / dd.length) || 0;
      var kept = good.filter(function (f, i) { return dd[i] <= Math.max(2 * sd, 0.3); });
      if (kept.length >= 2) good = kept;
    }
    if (!good.length) good = buf;
    var w = 0, la = 0, lo = 0, al = 0, wa = 0, ac = 0;
    good.forEach(function (f) { var a = Math.max(0.3, f.acc || 5), k = 1 / (a * a); w += k; la += f.lat * k; lo += f.lng * k; ac += k * a; if (f.alt != null) { al += f.alt * k; wa += k; } });
    var res = { lat: la / w, lng: lo / w, alt: wa ? al / wa : null, n: good.length };
    var sp = good.length > 1 ? Math.sqrt(good.reduce(function (s, f) { var d = dist(f, [res.lat, res.lng]); return s + d * d; }, 0) / (good.length - 1)) : 0;
    res.sd = sp;
    res.acc = Math.max(ac / w / Math.sqrt(good.length), sp / Math.sqrt(good.length));
    return res;
  }
  function gpsDrawPts() {
    gpsLayer.clearLayers();
    var job = gpsJobName(), pts = gpsJobs()[job] || [];
    pts.forEach(function (p) {
      if (!isFinite(p.lat) || !isFinite(p.lon)) return;
      L.marker([p.lat, p.lon], { icon: L.divIcon({ className: '', html: '<div class="gps-pt"><i></i><span>' + esc(p.no) + '</span></div>', iconSize: [0, 0] }), interactive: false }).addTo(gpsLayer);
    });
    $('gpsList').textContent = 'Nokta (' + pts.length + ')';
  }
  function gpsOpen() {
    if (typeof licGate === 'function' && !licGate()) return;
    fillGpsCrs();
    $('gpsJob').value = S.gpsJob || gpsAutoJob();   // varsayılan iş adı doğrudan görünür
    $('gpsJob').placeholder = '';
    $('gpsNo').value = nextNo(gpsJobName());
    gpsPanelOpen = true; gpsShowPanel();
    startGps(true);
    gpsDrawPts(); gpsRender();
  }
  // panel gizlenince GPS çalışmaya devam eder; altta küçük GPS düğmesi kalır
  function gpsShowPanel() {
    $('gpsPanel').classList.remove('hidden'); $('gpsPill').classList.add('hidden'); $('btnGps').classList.add('on');
    document.body.classList.add('gps-on'); document.body.classList.remove('gps-min');
  }
  function gpsHidePanel() {
    $('gpsPanel').classList.add('hidden'); $('gpsPill').classList.remove('hidden');
    document.body.classList.remove('gps-on'); document.body.classList.add('gps-min');
    gpsRender();
  }
  function gpsCloseP() {
    gpsPanelOpen = false; gpsAvgBuf = null; $('gpsPanel').classList.add('hidden'); $('gpsPill').classList.add('hidden'); $('btnGps').classList.remove('on');
    document.body.classList.remove('gps-on'); document.body.classList.remove('gps-min');
  }
  $('btnGps').onclick = function () { if (gpsPanelOpen && document.body.classList.contains('gps-min')) { gpsShowPanel(); centerOnMe(); } else if (gpsPanelOpen) gpsCloseP(); else { gpsOpen(); setTimeout(function () { centerOnMe(); }, 60); } };
  $('gpsHide').onclick = gpsHidePanel;
  $('gpsPill').onclick = function () { gpsShowPanel(); setTimeout(function () { centerOnMe(); }, 60); };
  $('gpsClose').onclick = function () { gpsAutoStop(true); gpsCloseP(); };
  // ── Otomatik kayıt: her N saniyede bir nokta (doğruluk ±10 m'den kötüyse o tur atlanır) ──
  var gpsAutoT = null, gpsAutoLeft = 0;
  var AUTO_PLAY = '<svg viewBox="0 0 24 24"><path d="M8.5 5.5v13l10.5-6.5z"/></svg>', AUTO_STOP = '<svg viewBox="0 0 24 24"><rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/></svg>';
  $('gpsAuto').innerHTML = AUTO_PLAY;
  $('gpsAutoSec').value = S.gpsAutoSec || 5;
  $('gpsAutoSec').onchange = function () { var v = Math.max(1, Math.min(999, parseInt(this.value, 10) || 5)); this.value = v; S.gpsAutoSec = v; saveSettings(); };
  function gpsAutoStop(quiet) {
    if (!gpsAutoT) return;
    clearInterval(gpsAutoT); gpsAutoT = null;
    $('gpsAuto').classList.remove('on'); $('gpsAuto').innerHTML = AUTO_PLAY;
    if (!quiet) toast('Otomatik kayıt durdu', 1800);
  }
  $('gpsAuto').onclick = function (e) {
    e.preventDefault();
    if (gpsAutoT) { gpsAutoStop(false); return; }
    var sec = Math.max(1, Math.min(999, parseInt($('gpsAutoSec').value, 10) || 5)); $('gpsAutoSec').value = sec; S.gpsAutoSec = sec; saveSettings();
    if (gpsWatch == null) startGps(false);
    gpsAutoLeft = sec; $('gpsAuto').classList.add('on'); $('gpsAuto').innerHTML = AUTO_STOP;
    toast('Otomatik kayıt: her ' + sec + ' sn · ' + gpsJobName(), 2200);
    gpsAutoT = setInterval(function () {
      if (--gpsAutoLeft > 0) return;
      gpsAutoLeft = sec;
      if (!lastPos || (lastPos.acc || 99) > 10) { toast('Oto. kayıt: doğruluk bekleniyor', 1200); return; }
      var now = Date.now(), rec = gpsRecent.filter(function (f) { return now - f.t <= 3000; });
      var fix = rec.length > 1 ? gpsCombine(rec) : { lat: lastPos.lat, lng: lastPos.lng, alt: lastPos.msl != null ? lastPos.msl : lastPos.alt, acc: lastPos.acc, n: 1 };
      gpsStore(fix, fix.n || 1);
    }, 1000);
  };
  $('gpsJob').onchange = function () { S.gpsJob = ($('gpsJob').value || '').trim(); saveSettings(); $('gpsNo').value = nextNo(gpsJobName()); gpsDrawPts(); toast('İş: ' + gpsJobName(), 1800); };
  function ptLine(p) {   // NN-105  Y-506964.664  X-4328631.761  (SN-3)
    var g = BZK.CRS[p.crs] && BZK.CRS[p.crs].geo;
    return 'NN-' + p.no + '  ' + (g ? 'B-' : 'Y-') + p.y + '  ' + (g ? 'E-' : 'X-') + p.x + '  (SN-' + (p.n || 1) + ')';
  }
  function toastPt(p) {   // NN-105 KAYDEDİLDİ (6 ORT.) / Y-…  X-…
    var g = BZK.CRS[p.crs] && BZK.CRS[p.crs].geo, t = $('toast');
    t.innerHTML = '<div class="tp1"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><b>NN-' + esc(p.no) + '</b><span>KAYDEDİLDİ</span>' + '</div>';
    t.classList.remove('hidden'); t.classList.add('pt-toast');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.add('hidden'); t.classList.remove('pt-toast'); }, 3200);
  }
  function gpsStore(fix, nAvg) {
    var job = gpsJobName(), no = ($('gpsNo').value || '').trim() || nextNo(job);
    var all = gpsJobs(), pts = all[job] || [];
    if (pts.some(function (p) { return String(p.no) === no; })) {
      ask('Nokta ' + no + ' zaten var', 'Aynı numaralı nokta bu işte kayıtlı. Üzerine yazılsın mı?', [
        { text: 'Üzerine Yaz', cls: 'primary', fn: function () { all[job] = pts.filter(function (p) { return String(p.no) !== no; }); gpsSaveJobs(all); gpsStore(fix, nAvg); } },
        { text: 'Vazgeç' }]);
      return;
    }
    var r = gpsProject(fix.lat, fix.lng);
    if (fix === lastPos && fix.msl != null) fix = { lat: fix.lat, lng: fix.lng, alt: fix.msl, acc: fix.acc };
    pts.push({ no: no, y: +r.a.toFixed(r.geo ? 8 : 3), x: +r.b.toFixed(r.geo ? 8 : 3), h: fix.alt != null ? +fix.alt.toFixed(3) : null,
      lat: fix.lat, lon: fix.lng, acc: +(fix.acc || 0).toFixed(2), sd: fix.sd != null ? +fix.sd.toFixed(3) : null, n: nAvg || 1, crs: gpsCrsKey(), t: Date.now() });
    all[job] = pts; gpsSaveJobs(all);
    var m = /^(.*?)(\d+)(\D*)$/.exec(no);
    $('gpsNo').value = m ? m[1] + (parseInt(m[2], 10) + 1) + m[3] : nextNo(job);
    gpsDrawPts();
    toastPt(pts[pts.length - 1]);
  }
  $('gpsSave').onclick = function () {
    if (!lastPos) { toast('Henüz konum alınamadı'); return; }
    var now = Date.now(), rec = gpsRecent.filter(function (f) { return now - f.t <= 3000; });
    var fix = rec.length > 1 ? gpsCombine(rec) : { lat: lastPos.lat, lng: lastPos.lng, alt: lastPos.msl != null ? lastPos.msl : lastPos.alt, acc: lastPos.acc, n: 1 };
    var go = function () { gpsStore(fix, fix.n || 1); };
    if ((fix.acc || 99) > 10) ask('Doğruluk düşük (±' + fmt(fix.acc, 1) + ' m)', 'Açık alanda birkaç saniye bekleyin ya da Ort.10 sn kullanın. Yine de kaydedilsin mi?', [
      { text: 'Yine de Kaydet', cls: 'primary', fn: go }, { text: 'Bekle' }]);
    else go();
  };
  $('gpsAvg').onclick = function () {
    if (gpsAvgBuf) return;
    if (gpsWatch == null) startGps(false);
    gpsAvgBuf = []; var btn = this, left = 10;
    btn.disabled = true;
    var tm = setInterval(function () {
      left--; btn.textContent = left + ' sn…';
      if (left > 0) return;
      clearInterval(tm); btn.disabled = false; btn.textContent = 'Ort.10 sn';
      var buf = gpsAvgBuf; gpsAvgBuf = null;
      if (!buf || !buf.length) { toast('Bu sürede konum alınamadı'); return; }
      var cb = gpsCombine(buf);
      gpsStore(cb, cb.n);
      if (cb.n > 2) setTimeout(function () { toast('Ortalama: ' + cb.n + ' ölçüm · yayılım σ ' + fmt(cb.sd, 2) + ' m · tahmini ±' + fmt(cb.acc, 2) + ' m', 4000); }, 3600);
    }, 1000);
    btn.textContent = '10 sn…';
  };
  // nokta listesi ve dışa aktarma
  var gpsViewJob = null;
  function renderGpsList() {
    var all = gpsJobs(), jobs = Object.keys(all);
    if (!gpsViewJob || !all[gpsViewJob]) gpsViewJob = all[gpsJobName()] ? gpsJobName() : jobs[0];
    var vb = $('gpsViewBtn'); vb.textContent = gpsViewJob ? gpsViewJob + ' (' + (all[gpsViewJob] || []).length + ')' : 'İŞ YOK'; vb.classList.toggle('ph', !gpsViewJob);
    $('gpsActName').textContent = gpsJobName();
    var el = $('gpsPtList'), pts = all[gpsViewJob] || [];
    if (!pts.length) { el.innerHTML = '<div class="empty-res">Kayıtlı nokta yok. GPS panelinden "Kaydet" ile nokta alın.</div>'; return; }
    var geo = BZK.CRS[pts[0].crs] && BZK.CRS[pts[0].crs].geo;
    var h = '<div class="hint pt-hint">' + esc((BZK.CRS[pts[0].crs] || {}).name || '') + '</div><div class="pt-tbl"><div class="pt-tr pt-th"><span>NO</span><span>' + (geo ? 'BOYLAM' : 'Y') + '</span><span>' + (geo ? 'ENLEM' : 'X') + '</span><span>H</span><i></i></div>';
    pts.forEach(function (p, i) { h += '<div class="pt-tr"><span class="pt-no">' + esc(p.no) + '</span><span>' + esc(p.y) + '</span><span>' + esc(p.x) + '</span><span>' + esc(ptH(p)) + '</span><button class="pt-del" data-i="' + i + '" aria-label="Sil">✕</button></div>'; });
    el.innerHTML = h + '</div>';
    requestAnimationFrame(function () {   // hücreler taşmasın: hepsi aynı oranda küçülür
      var tb = el.querySelector('.pt-tbl'); if (!tb || !tb.clientWidth) return;
      var sp = tb.querySelectorAll('.pt-tr:not(.pt-th) span'); if (!sp.length) return;
      var over = function () { return Array.prototype.some.call(sp, function (x) { return x.scrollWidth > x.clientWidth + 0.5; }); };
      var f = parseFloat(getComputedStyle(sp[0]).fontSize), n = 0;
      while (over() && f > 6.5 && n++ < 24) { f -= 0.5; sp.forEach(function (x) { x.style.fontSize = f + 'px'; }); }   // hepsi aynı boyda, tam sığar
    });
    el.querySelectorAll('.pt-del').forEach(function (b) {
      b.onclick = function () { var a = gpsJobs(); a[gpsViewJob].splice(+b.dataset.i, 1); gpsSaveJobs(a); renderGpsList(); gpsDrawPts(); };
    });
  }
  function ptH(p) { var v = p.h != null && p.h !== '' ? Number(p.h) : NaN; return isFinite(v) ? v.toFixed(3) : '0.000'; }
  // Kayıt: yalnız NOKTA NO, Y, X, H — ayrı sütunlarda (TXT: sekmeyle ayrılmış, Excel'de sütunlara açılır)
  function gpsExportText(tab) {
    var pts = gpsJobs()[gpsViewJob] || [];
    if (tab) return ['NOKTA NO', 'Y', 'X', 'H'].join('\t') + '\r\n' + pts.map(function (p) { return [p.no, p.y, p.x, ptH(p)].join('\t'); }).join('\r\n') + '\r\n';
    var w = [8, 16, 16, 12];
    var pad = function (v, n, left) { v = String(v); while (v.length < n) v = left ? v + ' ' : ' ' + v; return v; };
    return pts.map(function (p) { return pad(p.no, w[0], true) + pad(p.y, w[1]) + pad(p.x, w[2]) + pad(ptH(p), w[3]); }).join('\r\n') + '\r\n';
  }
  function enc1254(s) {
    var M = { 'Ğ': 0xD0, 'İ': 0xDD, 'Ş': 0xDE, 'ğ': 0xF0, 'ı': 0xFD, 'ş': 0xFE, 'Ç': 0xC7, 'ç': 0xE7, 'Ö': 0xD6, 'ö': 0xF6, 'Ü': 0xDC, 'ü': 0xFC };
    var out = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); out[i] = M[s[i]] || (c < 256 ? c : 63); }
    return out;
  }
  function bytesB64(u8) { var s = ''; for (var i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return btoa(s); }
  window.__saveCb = function (ok) { toast(ok ? 'Dosya kaydedildi' : 'Kaydetme iptal edildi'); };
  function saveFile(name, u8, mime) {
    if (Android && Android.saveFile) { try { Android.saveFile(name, mime || 'text/plain', bytesB64(u8)); return; } catch (e) { /* aşağıya */ } }
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([u8], { type: mime || 'text/plain' })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  }
  $('gpsList').onclick = function () { gpsViewJob = gpsJobName(); renderGpsList(); showSheet('sheetGpsPts'); };
  $('gpsExpNcn').onclick = function () { if (!(gpsJobs()[gpsViewJob] || []).length) return toast('Nokta yok'); saveFile(gpsViewJob + '.ncn', enc1254(gpsExportText()), 'application/octet-stream'); };
  $('gpsExpTxt').onclick = function () { if (!(gpsJobs()[gpsViewJob] || []).length) return toast('Nokta yok'); saveFile(gpsViewJob + '.txt', new TextEncoder().encode(gpsExportText(true)), 'text/plain'); };
  $('gpsShare').onclick = function () { share(gpsViewJob + '\n' + gpsExportText(true)); };
  $('gpsViewBtn').onclick = function () { openJobPicker(function (x) { gpsViewJob = x.id; renderGpsList(); }); };
  $('gpsDelJob').onclick = function () {
    ask(gpsViewJob + ' silinsin mi?', 'Bu işteki tüm noktalar silinecek.', [
      { text: 'Evet, Sil', cls: 'danger', fn: function () { var a = gpsJobs(); delete a[gpsViewJob]; gpsSaveJobs(a); gpsViewJob = null; renderGpsList(); gpsDrawPts(); } },
      { text: 'Vazgeç' }]);
  };

  // ── lisans / deneme ──
  var LIC_KEY = 'bzk_lic_key', LIC_T0 = 'bzk_lic_t0', LIC_SEEN = 'bzk_lic_seen', LIC_DEVRAW = 'bzk_lic_dev';
  var DAY = 86400000;
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* yok */ } }
  function deviceCode() {
    var raw = '';
    try { if (Android && Android.deviceId) raw = String(Android.deviceId() || ''); } catch (e) { /* yok */ }
    if (!raw) { raw = lsGet(LIC_DEVRAW); if (!raw) { raw = 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); lsSet(LIC_DEVRAW, raw); } }
    return BZK.deviceCodeFrom(raw);
  }
  var DEV = deviceCode();
  function trialStart() {
    var now = Date.now(), c = [];
    try { if (Android && Android.installTime) { var it = +Android.installTime(); if (it > 1e12) c.push(it); } } catch (e) { /* yok */ }
    var st = +lsGet(LIC_T0); if (st > 1e12) c.push(st);
    var t0 = c.length ? Math.min.apply(null, c) : now;
    if (t0 > now) t0 = now;
    lsSet(LIC_T0, String(t0));
    return t0;
  }
  // Saat geri alma koruması: en yüksek görülen zaman birden çok anahtarda saklanır
  var SEEN_KEYS = [LIC_SEEN, 'bzk_t', 'bzk_u'];
  function seenMax() { var m = 0; SEEN_KEYS.forEach(function (k) { var v = +lsGet(k) || 0; if (v > m) m = v; }); return m; }
  function seenStore(v) { SEEN_KEYS.forEach(function (k) { lsSet(k, String(v)); }); }
  function licStatus() {
    var now = Date.now(), seen = seenMax(), tamper = seen && now < seen - DAY;
    if (!tamper) seenStore(Math.max(seen, now));
    var key = lsGet(LIC_KEY);
    if (key) {
      var r = BZK.checkKey(DEV, key);
      if (r.ok && r.permanent) return { state: 'lic', text: 'Lisanslı · Süresiz', key: key };
      if (r.ok && !tamper && r.expiry.getTime() > now) return { state: 'lic', text: 'Lisanslı · ' + r.expiry.toLocaleDateString('tr-TR') + ' tarihine kadar', key: key, days: Math.ceil((r.expiry.getTime() - now) / DAY) };
      if (r.ok) return { state: 'expired', text: 'Lisans süresi doldu (' + r.expiry.toLocaleDateString('tr-TR') + ')' };
      lsSet(LIC_KEY, '');   // anahtar bu cihaza ait değil (kopyalanmış kurulum): temizle, lisanslı görünmesin
    }
    var t0 = trialStart(), used = Math.floor((now - t0) / DAY), left = BZK.LIC.TRIAL_DAYS - used;
    if (tamper) return { state: 'expired', text: 'Telefon tarihi geri alındığı için deneme sona erdi' };
    if (left > 0) return { state: 'trial', text: 'Deneme sürümü · ' + left + ' gün kaldı', left: left, end: new Date(t0 + BZK.LIC.TRIAL_DAYS * DAY) };
    return { state: 'expired', text: BZK.LIC.TRIAL_DAYS + ' günlük deneme süresi sona erdi' };
  }
  var LS = licStatus(), licLocked = false;
  function renderLicCard() {
    LS = licStatus();
    var c = $('licCard');
    c.className = 'lic-card ' + LS.state;
    c.innerHTML = '<div class="lc-brand">BOZOKLUHAN</div><div class="lc-state">' + esc(LS.text) + '</div>' +
      (LS.state === 'trial' ? '<div class="lc-sub">Deneme bitişi: ' + LS.end.toLocaleDateString('tr-TR') + '</div>' : '') +
      '<div class="lc-sub">Cihaz kodu: <b>' + DEV + '</b></div><button class="btn small primary" id="licOpen">' + (LS.state === 'lic' ? 'Lisans Bilgileri' : 'Lisans Al / Etkinleştir') + '</button>';
    $('licOpen').onclick = function () { closeSheets(); openLicense(false); };
  }
  function openLicense(locked) {
    LS = licStatus();
    licLocked = !!locked;
    $('licTitle').textContent = locked ? 'BOZOKLUHAN · Deneme Süresi Doldu' : 'BOZOKLUHAN Lisans';
    $('licState').className = 'lic-state ' + LS.state;
    $('licState').textContent = LS.text;
    $('licDev').textContent = DEV;
    $('licKey').value = LS.state === 'lic' ? (LS.key || '') : '';
    $('licClose').style.display = locked ? 'none' : '';
    $('licInfo').open = !!locked || LS.state !== 'lic';
    $('licModal').classList.toggle('locked', !!locked);
    $('licModal').classList.remove('hidden');
  }
  function contactText() { return 'Merhaba, BOZOKLUHAN Harita Okuyucu lisansı almak istiyorum.\nCihaz kodu: ' + DEV + '\nSürüm: ' + APP_VER; }
  var DEV_MAIL = 'yasinhan@gmail.com';   // geliştirici e-posta (lisans + öneri/hata) — tek yerde
  $('licCopy').onclick = function () { copyText(DEV); toast('Cihaz kodu kopyalandı: ' + DEV); };
  $('licWa').onclick = function () { openUrl('https://wa.me/905322341806?text=' + encodeURIComponent(contactText())); };
  $('licTel').onclick = function () { openUrl('tel:+905322341806'); };
  $('licMail').onclick = function () { openUrl('mailto:' + DEV_MAIL + '?subject=' + encodeURIComponent('Bzk.Harita lisans - ' + DEV) + '&body=' + encodeURIComponent(contactText())); };
  $('licKey').oninput = function () {
    var v = this.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
    this.value = v.replace(/(.{4})(?=.)/g, '$1-');
  };
  $('licActivate').onclick = function () {
    var r = BZK.checkKey(DEV, $('licKey').value);
    if (!r.ok) { toast(r.why, 3500); return; }
    if (!r.permanent && r.expiry.getTime() <= Date.now()) { toast('Bu lisansın süresi dolmuş', 3500); return; }
    lsSet(LIC_KEY, $('licKey').value.toUpperCase());
    LS = licStatus();
    $('licModal').classList.add('hidden'); licLocked = false;
    renderLicCard();
    toast('Lisans etkinleştirildi · ' + LS.text, 3500);
  };
  $('licClose').onclick = function () { if (!licLocked) $('licModal').classList.add('hidden'); };
  // ── deneme sürümü kısıtlamaları ──
  var TRIAL = { files: 5, tkgmDay: 5 };
  function trialLimit(title, text) {
    ask(title, text + '\nSınırsız kullanım için lisans alın.', [
      { text: 'Lisans Al / Etkinleştir', cls: 'primary', fn: function () { openLicense(false); } }, { text: 'Tamam' }]);
  }
  function trialFiles(items) {   // denemede en çok TRIAL.files harita dosyası
    LS = licStatus(); if (LS.state !== 'trial') return items;
    var have = libraryItems().length, room = Math.max(0, TRIAL.files - have);
    if (items.length <= room) return items;
    trialLimit('Deneme sürümü sınırı', 'Deneme sürümünde en fazla ' + TRIAL.files + ' harita dosyası eklenebilir (şu an ' + have + ' kayıtlı).' + (room ? '\nSeçtiğiniz dosyalardan ilk ' + room + ' tanesi eklenecek.' : ''));
    return items.slice(0, room);
  }
  function trialTkgm() {   // denemede günde TRIAL.tkgmDay TKGM parsel getirme
    LS = licStatus(); if (LS.state !== 'trial') return true;
    var d = new Date().toISOString().slice(0, 10), c = {};
    try { c = JSON.parse(lsGet('bzk_trial_tk') || '{}'); } catch (e) { c = {}; }
    if (c.d !== d) c = { d: d, n: 0 };
    if (c.n >= TRIAL.tkgmDay) { trialLimit('Deneme sürümü sınırı', 'Deneme sürümünde günde en fazla ' + TRIAL.tkgmDay + ' TKGM parsel getirilebilir. Bugünkü hakkınız doldu.'); return false; }
    c.n++; lsSet('bzk_trial_tk', JSON.stringify(c));
    return true;
  }
  function licGate() {
    LS = licStatus();
    if (LS.state === 'expired') { openLicense(true); return false; }
    return true;
  }
  setTimeout(function () {
    if (!licGate()) return;
    if (LS.state === 'trial') toast('Deneme sürümü · ' + LS.left + ' gün kaldı', 3200);
    else if (LS.state === 'lic' && LS.days && LS.days <= 15) toast('Lisansınızın bitmesine ' + LS.days + ' gün kaldı', 3500);
  }, 1700);
  // uygulama açıkken süre dolarsa (ör. gece boyu açık kaldıysa) her dönüşte denetle
  var _resume = window.onAppResume;
  window.onAppResume = function () { if (_resume) _resume(); licGate(); };
  setInterval(function () { licGate(); }, 5 * 60000);   // uzun açık kalışta düzenli denetim
  var _tbMenu2 = $('tbMenu').onclick;
  $('tbMenu').onclick = function () { renderLicCard(); _tbMenu2(); };
  // ── kurulum sonrası tek seferlik bilgilendirme (dağıtılan kişiye: APK silinebilir, paylaşmayın) ──
  (function () {
    var SETUP_SEEN = 'bzk_setup_seen';
    if (lsGet(SETUP_SEEN)) return;
    setTimeout(function () {
      if (lsGet(SETUP_SEEN)) return;
      if (typeof licLocked !== 'undefined' && licLocked) return;   // kilitliyken gösterme
      lsSet(SETUP_SEEN, '1');
      var apkSilindi = false;
      try { if (Android && Android.deleteApk) apkSilindi = (Android.deleteApk() === true); } catch (e) { /* yok */ }
      var btns = [{ text: 'Başla', cls: 'primary' }], govde;
      if (apkSilindi) {
        govde = 'BOZOKLUHAN Harita Okuyucu telefonunuza başarıyla kuruldu.\n\n🗑️ İndirdiğiniz kurulum dosyası (APK) otomatik silindi.\n\n🔒 Bu uygulama cihazınıza özeldir (cihaz kodunuza bağlı lisans). APK’yı başkalarıyla paylaşmayın; başka telefonda lisanssız çalışmaz.';
      } else {
        govde = 'BOZOKLUHAN Harita Okuyucu telefonunuza başarıyla kuruldu.\n\n📱 İndirdiğiniz kurulum dosyasını (APK) artık silebilirsiniz — uygulamanın çalışması için gerekmez.\n\n🔒 Bu uygulama cihazınıza özeldir (cihaz kodunuza bağlı lisans). APK’yı başkalarıyla paylaşmayın; başka telefonda lisanssız çalışmaz.';
        var hasReq = false; try { hasReq = !!(Android && Android.reqAllFiles); } catch (e) { /* yok */ }
        if (hasReq) {
          govde += '\n\n🗑️ Kurulum dosyasının bundan sonra otomatik silinmesi için “Otomatik Sil” ile bir kez “Tüm dosyalara erişim” izni verin.';
          btns.unshift({ text: 'Otomatik Sil', fn: function () { try { Android.reqAllFiles(); } catch (e) { /* yok */ } } });
        }
      }
      ask('✓ YÜKLEME TAMAMLANDI', govde, btns);
    }, 2800);
  })();
  // ── Kurulum APK'sını silmeye ZORLA: silinmeden uygulama kullanılamaz (silmeden çalıştırma) ──
  (function () {
    if (!(typeof Android !== 'undefined' && Android && Android.hasApk)) return;   // native desteklemiyorsa zorlama yok (web sürümü)
    function show() { var e = $('apkBlock'); if (e) e.classList.remove('hidden'); }
    function hide() { var e = $('apkBlock'); if (e) e.classList.add('hidden'); }
    function canDel() { try { return !!(Android.canDeleteApk && Android.canDeleteApk() === true); } catch (e) { return false; } }
    function enforce() {
      // İzin varsa: her açılışta İndirilenler'deki kurulum APK'sını (güncelleme APK'si dahil) sessizce sil, engelleme.
      if (canDel()) { try { if (Android.deleteApk) Android.deleteApk(); } catch (e) { /* yok */ } hide(); return; }
      // İzin yoksa: APK tespit/silme yapılamaz → "silmeden çalıştırma": izin iste (engelle).
      show();
    }
    var d = $('apkDelBtn'); if (d) d.onclick = function () { try { if (Android.reqAllFiles) Android.reqAllFiles(); } catch (e) { /* yok */ } };
    var r = $('apkRecheck'); if (r) r.onclick = enforce;
    var _r = window.onAppResume;
    window.onAppResume = function () { if (_r) _r(); var e = $('apkBlock'); if (e && !e.classList.contains('hidden')) setTimeout(enforce, 400); };   // yalnız engel ekranı açıkken tekrar dene (dosya aç/kapat dönüşlerinde tarama yapma)
    setTimeout(enforce, 1200);
  })();

  // ── tema ──
  var THEMES = [
    { id: 'yesil', n: 'Lacivert · Yeşil', h1: '#173d57', h2: '#0f2a3d', a: '#16a34a', ad: '#15803d', ag: '#22c55e', at: '#e3f6ea' },
    { id: 'orman', n: 'Orman', h1: '#1d5c3f', h2: '#123d2a', a: '#16a34a', ad: '#15803d', ag: '#4ade80', at: '#e3f6ea' },
    { id: 'gece', n: 'Gece', h1: '#2b3440', h2: '#161b22', a: '#10b981', ad: '#059669', ag: '#34d399', at: '#dcfaf0' },
    { id: 'mavi', n: 'Mavi', h1: '#1e4e8c', h2: '#123766', a: '#2563eb', ad: '#1d4ed8', ag: '#3b82f6', at: '#e3ecfd' },
    { id: 'toprak', n: 'Toprak', h1: '#6b4a2b', h2: '#4a321c', a: '#d97706', ad: '#b45309', ag: '#f59e0b', at: '#fdf1dc' },
    { id: 'bordo', n: 'Bordo', h1: '#6d1f2f', h2: '#4a1420', a: '#e11d48', ad: '#be123c', ag: '#f43f5e', at: '#fde4ea' },
    { id: 'okyanus', n: 'Okyanus', h1: '#0e5e6f', h2: '#083f4b', a: '#0891b2', ad: '#0e7490', ag: '#22d3ee', at: '#ddf6fb' },
    { id: 'lavanta', n: 'Lavanta', h1: '#4c3a7a', h2: '#32265a', a: '#7c3aed', ad: '#6d28d9', ag: '#a78bfa', at: '#efe8fd' },
    { id: 'gunbatimi', n: 'Gün Batımı', h1: '#7a3b1e', h2: '#4f2412', a: '#ea580c', ad: '#c2410c', ag: '#fb923c', at: '#fdeadb' },
    { id: 'komur', n: 'Kömür · Altın', h1: '#33363b', h2: '#1c1e21', a: '#ca8a04', ad: '#a16207', ag: '#eab308', at: '#fbf3d6' },
    { id: 'zeytin', n: 'Zeytin', h1: '#4d5a2a', h2: '#323b1a', a: '#65a30d', ad: '#4d7c0f', ag: '#84cc16', at: '#eef7dc' },
    { id: 'turkuaz', n: 'Turkuaz', h1: '#0f5c5c', h2: '#093e3e', a: '#0d9488', ad: '#0f766e', ag: '#2dd4bf', at: '#dbf6f2' },
    { id: 'gul', n: 'Gül', h1: '#7a2e55', h2: '#521d39', a: '#db2777', ad: '#be185d', ag: '#f472b6', at: '#fde7f1' },
    { id: 'gok', n: 'Gökyüzü', h1: '#2a6fa8', h2: '#1b4f7d', a: '#0284c7', ad: '#0369a1', ag: '#38bdf8', at: '#dff1fb' },
    { id: 'kahve', n: 'Kahve', h1: '#5a4034', h2: '#3b2a22', a: '#a16207', ad: '#854d0e', ag: '#ca8a04', at: '#f7efdc' }
  ];
  function hexRgba(h, a) { return 'rgba(' + parseInt(h.substr(1, 2), 16) + ',' + parseInt(h.substr(3, 2), 16) + ',' + parseInt(h.substr(5, 2), 16) + ',' + a + ')'; }
  function applyTheme(id) {
    var t = THEMES.filter(function (x) { return x.id === id; })[0] || THEMES[0];
    S.theme = t.id;
    var r = document.documentElement.style;
    r.setProperty('--navy', t.h2); r.setProperty('--navy2', t.h1);
    r.setProperty('--red', t.a); r.setProperty('--red-d', t.ad); r.setProperty('--red-g', t.ag); r.setProperty('--red-t', t.at); r.setProperty('--red-s', hexRgba(t.a, .38));
    var m = document.getElementById('metaTheme'); if (m) m.content = t.h2;
    try { if (Android && Android.setBarColor) Android.setBarColor(t.h2); } catch (e) { /* eski sürüm */ }
    var g = document.getElementById('themeGrid');
    if (g) {
      g.innerHTML = '';
      THEMES.forEach(function (x) {
        var b = document.createElement('button'); b.className = 'theme' + (x.id === t.id ? ' active' : '');
        b.innerHTML = '<div class="tp" style="background:linear-gradient(180deg,' + x.h1 + ',' + x.h2 + ')"><i style="background:' + x.a + '"></i></div>' + x.n;
        b.onclick = function () { applyTheme(x.id); saveSettings(); };
        g.appendChild(b);
      });
    }
  }
  applyTheme(S.theme || 'yesil');

  var PALETTE = [['auto', 'Orijinal'], ['#000000', 'Siyah'], ['#ffffff', 'Beyaz'], ['#ffeb3b', 'Sarı'], ['#ff1744', 'Kırmızı'],
    ['#ff9100', 'Turuncu'], ['#00e676', 'Yeşil'], ['#00e5ff', 'Turkuaz'], ['#2979ff', 'Mavi'], ['#d500f9', 'Mor']];
  function renderBaseGrid() {
    var g = $('baseGrid'); g.innerHTML = '';
    Object.keys(BASES).forEach(function (k) {
      var b = BASES[k], el = document.createElement('button');
      el.className = 'base' + (S.base === k ? ' active' : '') + (b.ortho ? ' is-ortho' : '');
      el.innerHTML = '<div class="prev" style="background:' + b.prev + '">' + (b.ortho ? '<span class="prev-tag">ORTO</span>' : '') + '</div>' + esc(b.name) +
        (b.ortho ? '<button class="base-x" aria-label="Kaldır">✕</button>' : '');
      el.onclick = function (e) { if (e.target.classList.contains('base-x')) { orthoRemoveUrl(k); return; } setBase(k); };
      g.appendChild(el);
    });
    var sw = $('colorMode'); sw.innerHTML = '';
    PALETTE.forEach(function (p) {
      var b = document.createElement('button');
      b.className = 'swatch' + (S.colorMode === p[0] ? ' active' : '') + (p[0] === 'auto' ? ' auto' : '');
      b.innerHTML = '<span class="sw-dot" style="background:' + (p[0] === 'auto' ? 'conic-gradient(#ff1744,#ffeb3b,#00e676,#2979ff,#d500f9,#ff1744)' : p[0]) + '"></span><span class="sw-tx">' + p[1] + '</span>';
      b.onclick = function () { S.colorMode = p[0]; datasets.forEach(function (d) { if (d.lineColor) { d.lineColor = null; updateStored(d); } }); saveSettings(); vector.redraw(); renderBaseGrid(); paintColorFab(); };
      sw.appendChild(b);
    });
  }

  // ───────────────────────── ORTOFOTO ALTLIK ─────────────────────────
  // İki yol: (1) Çevrimiçi döşeli servis (XYZ/{z}/{x}/{y}) → altlık olarak eklenir,
  //          (2) Dosyadan coğrafi referanslı görüntü (JPG/PNG + dünya dosyası ya da köşe koordinatı + DOM).
  if (!Array.isArray(S.orthos)) S.orthos = [];
  var orthoLayers = {};   // id → OrthoOverlay (dosyadan görüntüler)
  function orthoDB(mode, fn) { return db().then(function (d) { return fn(d.transaction('ortho', mode || 'readonly').objectStore('ortho')); }).catch(function () {}); }
  function orthoImgPut(id, data) { return orthoDB('readwrite', function (st) { st.put({ id: id, data: data }); }); }
  function orthoImgGet(id) { return db().then(function (d) { return new Promise(function (res) { var rq = d.transaction('ortho').objectStore('ortho').get(id); rq.onsuccess = function () { res(rq.result ? rq.result.data : null); }; rq.onerror = function () { res(null); }; }); }).catch(function () { return null; }); }
  function orthoImgDel(id) { return orthoDB('readwrite', function (st) { st.delete(id); }); }

  // (1) Çevrimiçi servis
  function orthoRegisterUrls() {
    S.orthos.forEach(function (o) {
      if (o.kind !== 'url') return;
      BASES[o.id] = { name: o.name, url: o.url, sub: o.sub || '', attr: o.attr || 'Ortofoto', max: o.max || 20, dark: true, ortho: true,
        prev: 'linear-gradient(135deg,#3a5a40,#588157 45%,#a3b18a 70%,#344e41)' };
    });
  }
  function orthoRemoveUrl(key) {
    var o = S.orthos.filter(function (x) { return x.id === key; })[0];
    ask(o ? o.name : 'Ortofoto', 'Bu çevrimiçi ortofoto altlığı listeden kaldırılsın mı?', [
      { text: 'Kaldır', cls: 'danger', fn: function () {
        delete BASES[key]; S.orthos = S.orthos.filter(function (x) { return x.id !== key; }); saveSettings();
        if (S.base === key) setBase('google_hyb'); else renderBaseGrid();
        renderOrthoList();
      } }, { text: 'Vazgeç' }]);
  }
  function startOrthoUrl() {
    askInput('Çevrimiçi Ortofoto / Altlık', 'Servisin adını yazın (ör. HGM Ortofoto, Kurum GeoServer):', 'Ortofoto', 'Devam', function (nm) {
      askInput(nm, 'Döşeli servis adresini (XYZ) yazın. {z}/{x}/{y} içermeli.\nÖrnek: https://sunucu/ortofoto/{z}/{x}/{y}.png\n(WMTS/TMS için de bu kalıpta adres gerekir.)', 'https://', 'Ekle', function (url) {
        if (!/\{z\}/.test(url) || !/\{x\}/.test(url) || !/\{y\}/.test(url)) { toast('Adres {z}/{x}/{y} içermeli', 3500); return; }
        var id = 'ortho_' + Date.now().toString(36);
        S.orthos.unshift({ id: id, kind: 'url', name: nm, url: url.trim(), max: 20 }); saveSettings();
        orthoRegisterUrls(); setBase(id); renderOrthoList();
        toast('✓ “' + nm + '” altlık olarak eklendi', 2500);
      });
    });
  }

  // (2) Dosyadan görüntü
  function startOrthoFile() { var i = $('orthoInput'); i.value = ''; i.click(); }
  function parseWorld(txt) {   // dünya dosyası: 6 sayı (A D B E C F)
    var n = (txt || '').trim().split(/[\s,;]+/).map(parseFloat).filter(function (v) { return isFinite(v); });
    return n.length >= 6 ? { A: n[0], D: n[1], B: n[2], E: n[3], C: n[4], F: n[5] } : null;
  }
  var ORTHO_MAXDIM = 4096;   // telefon tarayıcıları çok büyük görüntüyü çözemez → güvenli üst sınır
  // JPEG/PNG başlığından boyut (dosyanın tamamını çözmeden)
  function imgDims(u8, name) {
    try {
      if (u8[0] === 0x89 && u8[1] === 0x50) { return { w: ((u8[16] << 24 | u8[17] << 16 | u8[18] << 8 | u8[19]) >>> 0), h: ((u8[20] << 24 | u8[21] << 16 | u8[22] << 8 | u8[23]) >>> 0) }; }
      if (u8[0] === 0xFF && u8[1] === 0xD8) {
        var i = 2, n = u8.length;
        while (i + 9 < n) {
          if (u8[i] !== 0xFF) { i++; continue; }
          var m = u8[i + 1];
          if (m === 0xD8 || m === 0xD9 || m === 0x01 || (m >= 0xD0 && m <= 0xD7)) { i += 2; continue; }
          var len = (u8[i + 2] << 8 | u8[i + 3]);
          if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) { return { w: (u8[i + 7] << 8 | u8[i + 8]), h: (u8[i + 5] << 8 | u8[i + 6]) }; }
          if (len < 2) break; i += 2 + len;
        }
      }
    } catch (e) { /* başlık okunamadı */ }
    return null;
  }
  // ── Baseline JPEG "shrink-on-load" (1/8 DC): dev ortofotoları tarayıcı decode edemezse düşük bellekle çözer ──
  function jpgBuildFast(bits, vals) {
    var maxLen = 0, l; for (l = 16; l >= 1; l--) { if (bits[l - 1]) { maxLen = l; break; } }
    var lut = new Int32Array(1 << maxLen), code = 0, k = 0, i, j;
    for (l = 1; l <= 16; l++) { for (i = 0; i < bits[l - 1]; i++) { var val = vals[k++], shift = maxLen - l, base = code << shift; for (j = 0; j < (1 << shift); j++) lut[base + j] = (val << 5) | l; code++; } code <<= 1; }
    return { lut: lut, maxLen: maxLen };
  }
  function jpgDecodeDC(data) {
    var p = 0, len = data.length;
    function u16() { var v = (data[p] << 8) | data[p + 1]; p += 2; return v; }
    var qt = {}, hDC = {}, hAC = {}, frame = null, ri = 0, i;
    while (p < len) {
      if (data[p] !== 0xFF) { p++; continue; }
      var m = data[p + 1]; p += 2;
      if (m === 0xD8 || m === 0xD9 || m === 0x01 || (m >= 0xD0 && m <= 0xD7)) continue;
      var L = u16(), end = p + L - 2;
      if (m === 0xDB) { while (p < end) { var pq = data[p] >> 4, tq = data[p] & 15; p++; var t = new Int32Array(64); for (i = 0; i < 64; i++) t[i] = pq ? u16() : data[p++]; qt[tq] = t; } }
      else if (m === 0xC0 || m === 0xC1) { p++; var H = u16(), W = u16(); var nc = data[p++]; var comps = []; for (i = 0; i < nc; i++) { var id = data[p++], hv = data[p++], tqc = data[p++]; comps.push({ id: id, h: hv >> 4, v: hv & 15, tq: tqc }); } frame = { W: W, H: H, comps: comps }; }
      else if (m === 0xC2) { throw new Error('PROGRESSIVE'); }
      else if (m === 0xC4) { while (p < end) { var tc = data[p] >> 4, th = data[p] & 15; p++; var bits = [], tot = 0; for (i = 0; i < 16; i++) { bits.push(data[p++]); tot += bits[i]; } var vals = []; for (i = 0; i < tot; i++) vals.push(data[p++]); var fb = jpgBuildFast(bits, vals); if (tc === 0) hDC[th] = fb; else hAC[th] = fb; } }
      else if (m === 0xDD) { ri = u16(); }
      else if (m === 0xDA) {
        var ns = data[p++], sc = {}; for (i = 0; i < ns; i++) { var cs = data[p++], td = data[p++]; sc[cs] = { td: td >> 4, ta: td & 15 }; } p += 3;
        var maxH = 0, maxV = 0; frame.comps.forEach(function (c) { if (c.h > maxH) maxH = c.h; if (c.v > maxV) maxV = c.v; });
        frame.maxH = maxH; frame.maxV = maxV;
        var mcusX = Math.ceil(frame.W / (8 * maxH)), mcusY = Math.ceil(frame.H / (8 * maxV));
        frame.comps.forEach(function (c) { c.bx = mcusX * c.h; c.by = mcusY * c.v; c.dc = new Uint8ClampedArray(c.bx * c.by); c.pred = 0; c.td = sc[c.id].td; c.ta = sc[c.id].ta; c.q0 = qt[c.tq][0]; });
        var acc = 0, nb = 0;
        function refill() { while (nb <= 24) { if (p >= len) return; var b = data[p]; if (b === 0xFF) { var b2 = data[p + 1]; if (b2 === 0) { p += 2; } else if (b2 >= 0xD0 && b2 <= 0xD7) { break; } else { return; } } else { p++; } acc = (acc << 8) | b; nb += 8; } }
        function getbits(n) { if (n === 0) return 0; if (nb < n) refill(); var v = (acc >>> (nb - n)) & ((1 << n) - 1); nb -= n; return v; }
        function peek(n) { if (nb < n) refill(); if (nb < n) return (acc << (n - nb)) & ((1 << n) - 1); return (acc >>> (nb - n)) & ((1 << n) - 1); }
        function dec(tbl) { var e = tbl.lut[peek(tbl.maxLen)], l2 = e & 31; nb -= l2; if (nb < 0) nb = 0; return e >> 5; }
        function ext(v, n) { return v < (1 << (n - 1)) ? v - (1 << n) + 1 : v; }
        var mcuCount = 0;
        for (var my = 0; my < mcusY; my++) for (var mx = 0; mx < mcusX; mx++) {
          for (var ci = 0; ci < frame.comps.length; ci++) { var c = frame.comps[ci];
            for (var by = 0; by < c.v; by++) for (var bx = 0; bx < c.h; bx++) {
              var s = dec(hDC[c.td]), diff = s ? ext(getbits(s), s) : 0; c.pred += diff;
              c.dc[(my * c.v + by) * c.bx + (mx * c.h + bx)] = (c.pred * c.q0) / 8 + 128;
              var kk = 1, ac = hAC[c.ta];
              while (kk < 64) { var rs = dec(ac), r = rs >> 4, sz = rs & 15; if (sz === 0) { if (r === 15) { kk += 16; continue; } break; } kk += r; if (kk >= 64) break; getbits(sz); kk++; }
            }
          }
          mcuCount++;
          if (ri && mcuCount % ri === 0 && !(my === mcusY - 1 && mx === mcusX - 1)) { nb = 0; acc = 0; while (p < len && !(data[p] === 0xFF && data[p + 1] >= 0xD0 && data[p + 1] <= 0xD7)) p++; if (p < len) p += 2; frame.comps.forEach(function (cc) { cc.pred = 0; }); }
        }
        break;
      }
      p = end;
    }
    return frame;
  }
  function jpgDCtoCanvas(frame) {
    var vx = Math.ceil(frame.W / 8), vy = Math.ceil(frame.H / 8);
    var cv = document.createElement('canvas'); cv.width = vx; cv.height = vy;
    var ctx = cv.getContext('2d'), img = ctx.createImageData(vx, vy), d = img.data;
    var Y = frame.comps[0], Cb = frame.comps[1], Cr = frame.comps[2], maxH = frame.maxH, maxV = frame.maxV, x, y, r, g, b;
    for (y = 0; y < vy; y++) for (x = 0; x < vx; x++) {
      var yv = Y.dc[y * Y.bx + x];
      if (Cb && Cr) { var cx = Math.floor(x * Cb.h / maxH), cy = Math.floor(y * Cb.v / maxV), cbv = Cb.dc[cy * Cb.bx + cx] - 128, crv = Cr.dc[cy * Cr.bx + cx] - 128; r = yv + 1.402 * crv; g = yv - 0.344136 * cbv - 0.714136 * crv; b = yv + 1.772 * cbv; }
      else { r = g = b = yv; }
      var o = (y * vx + x) * 4; d[o] = r < 0 ? 0 : r > 255 ? 255 : r; d[o + 1] = g < 0 ? 0 : g > 255 ? 255 : g; d[o + 2] = b < 0 ? 0 : b > 255 ? 255 : b; d[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0); return cv;
  }
  function orthoDCDecode(file, cb) {   // baseline JPEG'i 1/8 DC ile çöz → küçültülmüş dataURL
    var r = new FileReader();
    r.onload = function () {
      setTimeout(function () {
        try {
          var frame = jpgDecodeDC(new Uint8Array(r.result)); if (!frame) { cb(null); return; }
          var src = jpgDCtoCanvas(frame), s = Math.min(1, ORTHO_MAXDIM / Math.max(src.width, src.height));
          var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(src.width * s)); c.height = Math.max(1, Math.round(src.height * s));
          var cx = c.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.drawImage(src, 0, 0, c.width, c.height);
          cb(c.toDataURL('image/jpeg', 0.85));
        } catch (e) { cb(e && e.message === 'PROGRESSIVE' ? 'PROGRESSIVE' : null); }
      }, 30);
    };
    r.onerror = function () { cb(null); };
    r.readAsArrayBuffer(file);
  }
  // Büyükse coğrafi konumu bozmadan küçült (köşeler orijinal W,H ile hesaplandığından konum korunur)
  function orthoPrepImage(file, W, H, cb) {
    var scale = Math.min(1, ORTHO_MAXDIM / Math.max(W, H));
    if (scale >= 1 && file.size <= 6 * 1024 * 1024) { var r = new FileReader(); r.onload = function () { cb(r.result); }; r.onerror = function () { cb(null); }; r.readAsDataURL(file); return; }
    var w2 = Math.max(1, Math.round(W * scale)), h2 = Math.max(1, Math.round(H * scale));
    var isJpg = /\.(jpe?g)$/i.test(file.name);
    var huge = (W && H && W * H > 40000000) || Math.max(W, H) > 10000;   // tarayıcı decode'u çökecek kadar büyük
    var dcTry = function () { if (!isJpg) { cb(null); return; } orthoDCDecode(file, function (res) { cb(res === 'PROGRESSIVE' ? 'PROGRESSIVE' : res); }); };
    var draw = function (src) {
      try { var c = document.createElement('canvas'); c.width = w2; c.height = h2; var cx = c.getContext('2d'); cx.drawImage(src, 0, 0, w2, h2); if (src.close) src.close(); cb(c.toDataURL('image/jpeg', 0.85)); }
      catch (e) { if (src.close) src.close(); dcTry(); }
    };
    if (huge) { dcTry(); return; }   // büyük görüntü → doğrudan DC (bellek güvenli)
    if (window.createImageBitmap) {
      createImageBitmap(file, { resizeWidth: w2, resizeHeight: h2, resizeQuality: 'high' }).then(draw).catch(function () { orthoImgFallback(file, draw, dcTry); });
    } else orthoImgFallback(file, draw, dcTry);
  }
  function orthoImgFallback(file, draw, onFail) {
    var url = URL.createObjectURL(file), im = new Image();
    im.onload = function () { draw(im); URL.revokeObjectURL(url); };
    im.onerror = function () { URL.revokeObjectURL(url); (onFail || function () { })(); };
    im.src = url;
  }
  function orthoHandleFiles(files) {
    files = Array.prototype.slice.call(files || []);
    var imgF = files.filter(function (f) { return /\.(jpe?g|png|webp)$/i.test(f.name); })[0];
    if (!imgF) { ask('Görüntü bulunamadı', 'Lütfen bir ortofoto görüntüsü seçin: JPG, PNG veya WEBP.\n\nGeoTIFF (.tif) ve ECW tarayıcıda açılamaz; bunları JPG + dünya dosyası (.jgw/.tfw) olarak dışa aktarıp ekleyin. Dünya dosyası görüntüyle aynı adda olmalı ve ikisi birlikte seçilmelidir.', [{ text: 'Tamam', cls: 'primary' }]); return; }
    var base = imgF.name.replace(/\.[^.]+$/, '');
    var worldF = files.filter(function (f) { return /\.(jgw|jpgw|pgw|pngw|tfw|tifw|wld|wpg|j2w)$/i.test(f.name) && f.name.replace(/\.[^.]+$/, '') === base; })[0]
      || files.filter(function (f) { return /\.(jgw|jpgw|pgw|pngw|tfw|tifw|wld)$/i.test(f.name); })[0];
    loading(true, 'Ortofoto okunuyor…', true);
    var withWorld = function (W, H) {
      var place = function (world) {
        orthoPrepImage(imgF, W, H, function (dataURL) {
          loading(false, null, true);
          if (dataURL === 'PROGRESSIVE') {
            ask('Görüntü biçimi', 'Bu JPEG "progressive" biçiminde ve telefonda açılamıyor. NetCAD/QGIS’te <b>baseline (standart) JPEG</b> olarak dışa aktarıp tekrar deneyin (dünya dosyasıyla birlikte).', [{ text: 'Tamam', cls: 'primary' }]);
            return;
          }
          if (!dataURL) {
            var mp = Math.round(W * H / 1e6);
            ask('Görüntü açılamadı', 'Bu ortofoto (' + W + '×' + H + ' px · ' + mp + ' MP) açılamadı. JPG ise genelde açılır; PNG/çok büyük görüntülerde <b>BOZOKLUHAN Ortofoto Küçült</b> uygulamasıyla en uzun kenarı ' + ORTHO_MAXDIM + ' piksele düşürüp dünya dosyasıyla (.jgw) birlikte ekleyin.', [{ text: 'Tamam', cls: 'primary' }]);
            return;
          }
          orthoPlace(imgF.name, dataURL, W, H, world);
        });
      };
      if (worldF) { var wr = new FileReader(); wr.onload = function () { place(parseWorld(wr.result)); }; wr.onerror = function () { place(null); }; wr.readAsText(worldF); }
      else place(null);
    };
    // Boyutu başlıktan al (büyük dosyayı tam çözmeden); olmazsa Image ile
    var hr = new FileReader();
    hr.onload = function () {
      var d = imgDims(new Uint8Array(hr.result), imgF.name);
      if (d && d.w && d.h) { withWorld(d.w, d.h); return; }
      var url = URL.createObjectURL(imgF), im = new Image();
      im.onload = function () { URL.revokeObjectURL(url); withWorld(im.naturalWidth, im.naturalHeight); };
      im.onerror = function () { URL.revokeObjectURL(url); loading(false, null, true); toast('Görüntü açılamadı', 3000); };
      im.src = url;
    };
    hr.onerror = function () { loading(false, null, true); toast('Dosya okunamadı', 3000); };
    hr.readAsArrayBuffer(imgF.slice(0, 3 * 1024 * 1024));
  }
  // Köşeleri hesapla → DOM sor → WGS84'e çevir → yerleştir
  function orthoPlace(name, dataURL, W, H, world) {
    var amc = activeMapCrs() || S.lastOrthoCrs;   // varsayılan: ekrandaki harita → son ortofoto DOM'u → genel varsayılan
    var doPlace = function (minE, minN, maxE, maxN, rot) {
      askCrs(name, amc ? { key: amc.key, swap: amc.swap, zonePrefix: amc.zonePrefix, local: amc.local, reason: 'Ekrandaki harita ile aynı sistem (' + ((BZK.CRS[amc.key] || {}).short || amc.key) + ') — ortofoto yüklü parsellerle aynı DOM olmalı' } : { key: defaultKey(), reason: 'Ortofoto koordinat sistemi — yüklü parsellerle aynı Dilim/DOM seçin' }, function (crs) {
        var tr; try { tr = BZK.makeTransform(crs.key, { swap: !!crs.swap, zonePrefix: crs.zonePrefix || 0, local: crs.local }); } catch (e) { toast('Dönüşüm kurulamadı', 3000); return; }
        var ll = function (E, N) { var g = tr.toLL([E, N]); return [g[1], g[0]]; };   // [lat,lon]
        var tl, trc, bl;
        if (rot) {   // dünya dosyasından 4 köşe (kuzeyi yukarı değilse de doğru)
          var mc = function (col, row) { return [rot.A * col + rot.B * row + rot.C, rot.D * col + rot.E * row + rot.F]; };
          var c0 = mc(-0.5, -0.5), c1 = mc(W - 0.5, -0.5), c2 = mc(-0.5, H - 0.5);
          tl = ll(c0[0], c0[1]); trc = ll(c1[0], c1[1]); bl = ll(c2[0], c2[1]);
        } else {
          tl = ll(minE, maxN); trc = ll(maxE, maxN); bl = ll(minE, minN);
        }
        if (![tl, trc, bl].every(function (p) { return isFinite(p[0]) && isFinite(p[1]) && Math.abs(p[0]) <= 85; })) { toast('Koordinatlar harita dışına düştü, DOM/sistemi kontrol edin', 4500); return; }
        var id = 'ortho_' + Date.now().toString(36);
        var meta = { id: id, kind: 'img', name: name, tl: tl, tr: trc, bl: bl, crs: { key: crs.key, swap: !!crs.swap, zonePrefix: crs.zonePrefix || 0, local: crs.local }, opacity: 1, visible: true };
        orthoImgPut(id, dataURL).then(function () {
          S.orthos.unshift(meta); S.lastOrthoCrs = meta.crs; saveSettings();
          orthoShow(meta, dataURL); renderOrthoList(); closeSheets();
          var b = L.latLngBounds([tl, trc, bl]);
          // Yüklü haritadan çok uzağa düştüyse DOM yanlış olabilir
          var far = false; try { var oc = b.getCenter(); datasets.forEach(function (d) { if (d.bbox && d.tr) { try { var c2 = d.tr.toLL([(d.bbox[0] + d.bbox[2]) / 2, (d.bbox[1] + d.bbox[3]) / 2]); if (haversine(oc, L.latLng(c2[1], c2[0])) < 20000) far = 'near'; } catch (e) { } } }); if (datasets.length && far !== 'near') far = true; } catch (e) { }
          if (far === true) {   // yanlış DOM: ortofotoya atlama, YÜKLÜ HARİTAYA yakınlaş
            fitAll();
            ask('Ortofoto uzağa düştü', 'Ortofoto, haritada açık parsellerden <b>20 km’den uzağa</b> oturdu. Büyük olasılıkla <b>Dilim/DOM yanlış seçildi</b>.\n\nOrtofotoyu eklerken yüklü parsellerle <b>aynı sistemi</b> (örn. ITRF96 / DOM 33) seçin. Ortofoto listesinden silip doğru DOM ile yeniden ekleyin. Küçük kayma varsa <b>Kaydır</b> ile oturtabilirsiniz.', [{ text: 'Tamam', cls: 'primary' }]);
          } else { map.fitBounds(b.pad(0.15)); toast('✓ Ortofoto eklendi · altlık olarak görünür', 2600); }
        });
      }, null, { title: 'Ortofoto Sistemi / DOM' });
    };
    if (world && (world.A || world.E)) {
      doPlace(0, 0, 0, 0, world);
    } else {
      askInput('Ortofoto Konumu', name + '\n\nDünya dosyası (.jgw/.tfw) bulunamadı. Görüntünün SOL-ALT ve SAĞ-ÜST köşe koordinatlarını (ülke Y,X = Doğu,Kuzey) şu sırayla yazın:\nsolE, altN, sağE, üstN', '', 'Yerleştir', function (s) {
        var n = s.split(/[\s,;]+/).map(parseFloat).filter(function (v) { return isFinite(v); });
        if (n.length < 4) { toast('4 sayı girin: solE, altN, sağE, üstN', 3500); return; }
        var minE = Math.min(n[0], n[2]), maxE = Math.max(n[0], n[2]), minN = Math.min(n[1], n[3]), maxN = Math.max(n[1], n[3]);
        doPlace(minE, minN, maxE, maxN, null);
      });
    }
  }
  function orthoCorners(meta) { var s = meta.shift || [0, 0]; function sh(p) { return [p[0] + s[0], p[1] + s[1]]; } return { tl: sh(meta.tl), tr: sh(meta.tr), bl: sh(meta.bl) }; }
  function orthoShow(meta, dataURL) {
    if (orthoLayers[meta.id]) { map.removeLayer(orthoLayers[meta.id]); delete orthoLayers[meta.id]; }
    var c = orthoCorners(meta);
    var ov = new OrthoOverlay(dataURL, c.tl, c.tr, c.bl, { pane: 'orthoPane', opacity: meta.opacity != null ? meta.opacity : 1 });
    orthoLayers[meta.id] = ov; if (meta.visible !== false) ov.addTo(map);
  }
  // Ortofotoyu elle kaydır (datum/DOM farkından doğan kaymayı parsellere oturtmak için)
  var orthoNudgeMeta = null, orthoNudgeStep = 5;
  function orthoNudge(meta, dxM, dyM) {
    var lat = meta.tl[0], s = meta.shift || [0, 0];
    var dLat = dyM / 111320, dLng = dxM / (111320 * Math.cos(lat * Math.PI / 180));
    meta.shift = [s[0] + dLat, s[1] + dLng]; saveSettings();
    orthoImgGet(meta.id).then(function (u) { if (u) { if (meta.visible === false) { meta.visible = true; } orthoShow(meta, u); } });
  }
  function orthoNudgeStart(meta) {
    orthoNudgeMeta = meta; closeSheets();
    $('onName').textContent = meta.name + (meta.shift && (meta.shift[0] || meta.shift[1]) ? ' · kaydırılmış' : '');
    $('orthoNudge').classList.remove('hidden');
    if (orthoLayers[meta.id] && meta.visible === false) orthoToggleImg(meta);
    var b = L.latLngBounds([orthoCorners(meta).tl, orthoCorners(meta).tr, orthoCorners(meta).bl]); map.fitBounds(b.pad(0.1));
  }
  function orthoNudgeEnd() { $('orthoNudge').classList.add('hidden'); orthoNudgeMeta = null; renderOrthoList(); }
  if ($('orthoNudge')) {
    $('onDone').onclick = orthoNudgeEnd;
    $('onReset').onclick = function () { if (orthoNudgeMeta) { orthoNudgeMeta.shift = [0, 0]; saveSettings(); orthoImgGet(orthoNudgeMeta.id).then(function (u) { if (u) orthoShow(orthoNudgeMeta, u); }); toast('Kaydırma sıfırlandı', 1500); } };
    Array.prototype.forEach.call(document.querySelectorAll('#orthoNudge .on-s'), function (b) { b.onclick = function () { orthoNudgeStep = +b.getAttribute('data-step'); document.querySelectorAll('#orthoNudge .on-s').forEach(function (x) { x.classList.toggle('active', x === b); }); }; });
    Array.prototype.forEach.call(document.querySelectorAll('#orthoNudge .on-pad button[data-dx]'), function (b) { b.onclick = function () { if (orthoNudgeMeta) orthoNudge(orthoNudgeMeta, (+b.getAttribute('data-dx')) * orthoNudgeStep, (+b.getAttribute('data-dy')) * orthoNudgeStep); }; });
  }
  function orthoRestoreImgs() {
    S.orthos.filter(function (o) { return o.kind === 'img'; }).forEach(function (meta) {
      orthoImgGet(meta.id).then(function (dataURL) { if (dataURL) orthoShow(meta, dataURL); });
    });
  }
  function orthoToggleImg(meta) {
    meta.visible = meta.visible === false; saveSettings();
    var ov = orthoLayers[meta.id];
    if (ov) { if (meta.visible) ov.addTo(map); else map.removeLayer(ov); }
    else if (meta.visible) orthoImgGet(meta.id).then(function (u) { if (u) orthoShow(meta, u); });
    renderOrthoList();
  }
  function orthoOpacityImg(meta, v) { meta.opacity = v; saveSettings(); if (orthoLayers[meta.id]) orthoLayers[meta.id].setOpacity(v); }
  function orthoRemoveImg(meta) {
    ask(meta.name, 'Bu ortofoto kaldırılsın mı?', [{ text: 'Kaldır', cls: 'danger', fn: function () {
      if (orthoLayers[meta.id]) { map.removeLayer(orthoLayers[meta.id]); delete orthoLayers[meta.id]; }
      orthoImgDel(meta.id); S.orthos = S.orthos.filter(function (x) { return x.id !== meta.id; }); saveSettings(); renderOrthoList();
    } }, { text: 'Vazgeç' }]);
  }
  function orthoClearAll() {
    var imgs = S.orthos.filter(function (o) { return o.kind === 'img'; });
    if (!imgs.length) return;
    ask('Ortofotolar', 'Eklenen ' + imgs.length + ' ortofotonun <b>hepsi</b> silinsin mi? (Çevrimiçi servis altlıklar kalır.)', [
      { text: 'Hepsini Sil', cls: 'primary', fn: function () { imgs.forEach(function (m) { if (orthoLayers[m.id]) { map.removeLayer(orthoLayers[m.id]); delete orthoLayers[m.id]; } orthoImgDel(m.id); }); S.orthos = S.orthos.filter(function (x) { return x.kind !== 'img'; }); saveSettings(); renderOrthoList(); toast('✓ Ortofotolar silindi', 2200); } },
      { text: 'Vazgeç' }]);
  }
  function renderOrthoList() {
    var el = $('orthoList'); if (!el) return; el.innerHTML = '';
    var imgs = S.orthos.filter(function (o) { return o.kind === 'img'; });
    var urls = S.orthos.filter(function (o) { return o.kind === 'url'; });
    if (imgs.length) { var hd = document.createElement('div'); hd.className = 'ortho-head'; hd.innerHTML = '<span>' + imgs.length + ' ortofoto</span><button class="btn danger sm" id="orthoClearAll">Hepsini Sil</button>'; el.appendChild(hd); hd.querySelector('#orthoClearAll').onclick = orthoClearAll; }
    if (urls.length) { var u = document.createElement('div'); u.className = 'ortho-note'; u.textContent = urls.length + ' çevrimiçi ortofoto altlık yukarıdaki listede (ORTO).'; el.appendChild(u); }
    imgs.forEach(function (meta) {
      var row = document.createElement('div'); row.className = 'ortho-row' + (meta.visible === false ? ' off' : '');
      row.innerHTML = '<button class="or-eye" aria-label="Göster/Gizle">' + (meta.visible === false ?
        '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.7M6.6 6.6C3.9 8.4 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 4.2-1"/></svg>' :
        '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>') + '</button>' +
        '<span class="or-nm" title="' + esc(meta.name) + '">' + esc(meta.name) + '</span>' +
        '<input type="range" class="or-op" min="20" max="100" value="' + Math.round((meta.opacity != null ? meta.opacity : 1) * 100) + '" aria-label="Saydamlık">' +
        '<button class="or-mv" aria-label="Kaydır">Kaydır</button>' +
        '<button class="or-go" aria-label="Git">⊕</button>' +
        '<button class="or-x" aria-label="Kaldır">✕</button>';
      row.querySelector('.or-eye').onclick = function () { orthoToggleImg(meta); };
      row.querySelector('.or-op').oninput = function () { orthoOpacityImg(meta, this.value / 100); };
      row.querySelector('.or-mv').onclick = function () { orthoNudgeStart(meta); };
      row.querySelector('.or-go').onclick = function () { closeSheets(); map.fitBounds(L.latLngBounds([orthoCorners(meta).tl, orthoCorners(meta).tr, orthoCorners(meta).bl]).pad(0.15)); };
      row.querySelector('.or-x').onclick = function () { orthoRemoveImg(meta); };
      el.appendChild(row);
    });
    if (!imgs.length && !urls.length) { var e = document.createElement('div'); e.className = 'ortho-note'; e.textContent = 'Henüz ortofoto eklenmedi.'; el.appendChild(e); }
  }
  function orthoInit() {
    orthoRegisterUrls();
    var b = $('btnOrthoUrl'); if (b) b.onclick = startOrthoUrl;
    var f = $('btnOrthoFile'); if (f) f.onclick = startOrthoFile;
    var i = $('orthoInput'); if (i) i.onchange = function () { orthoHandleFiles(this.files); };
    renderOrthoList();
  }

  $('optLabels').checked = S.parcelLabels !== false;
  $('optLabels').onchange = function () { S.parcelLabels = this.checked; saveSettings(); vector.redraw(); };
  $('optTexts').checked = S.texts; $('optPoints').checked = S.points; $('optFill').checked = S.fill;
  $('optTexts').onchange = function () { S.texts = this.checked; saveSettings(); vector.redraw(); };
  $('optPoints').onchange = function () { S.points = this.checked; saveSettings(); vector.redraw(); };
  $('optFill').onchange = function () { S.fill = this.checked; saveSettings(); vector.redraw(); };

  // ── menü ──
  BZK.DOMS.forEach(function (d) { var o = document.createElement('option'); o.value = d; o.textContent = 'DOM ' + d; $('defDom').appendChild(o); });
  $('defDom').value = S.defDom; $('defDatum').value = S.defDatum;
  $('defDom').onchange = function () { S.defDom = parseInt(this.value, 10); saveSettings(); };
  $('defDatum').onchange = function () { S.defDatum = this.value; saveSettings(); };
  $('optAskCrs').checked = S.askCrs; $('optAskCrs').onchange = function () { S.askCrs = this.checked; saveSettings(); };
  $('btnClearAll').onclick = function () {
    if (!datasets.length) { toast('Haritada açık dosya yok'); return; }
    closeAllOnMap(); closeSheets();
  };

  // ── katmanlar ──
  var shelf = []; // haritadan kaldırılmış ama saklanan dosyalar
  // Genel seçim penceresi
  function ask(title, text, buttons) {
    var oi = $('askInp'); if (oi) oi.remove();
    $('askTitle').textContent = title; $('askText').textContent = text || '';
    var box = $('askBtns'); box.innerHTML = '';
    buttons.forEach(function (b) {
      var el = document.createElement('button');
      el.className = 'btn wide ' + (b.cls || '');
      var tl = String(b.text).split('\n');
      if (tl.length > 1) { el.classList.add('two'); el.innerHTML = '<b>' + esc(tl[0]) + '</b><small>' + esc(tl.slice(1).join(' ')) + '</small>'; } else el.textContent = b.text;
      el.onclick = function () { $('askModal').classList.add('hidden'); if (b.fn) b.fn(); };
      box.appendChild(el);
    });
    $('askModal').classList.remove('hidden');
  }
  function renderChips() {
    var box = $('fileDrop'), list = $('fileDropList');
    box.classList.remove('hidden');
    $('fileDropLabel').textContent = 'DOSYA (' + datasets.length + ')';
    setTimeout(placePs, 0);
    list.innerHTML = '';
    if (!datasets.length) {
      var e = document.createElement('div'); e.className = 'fd-empty'; e.textContent = 'Haritada açık dosya yok';
      list.appendChild(e);
    }
    datasets.forEach(function (ds) {
      var row = document.createElement('div'); row.className = 'fd-row' + (ds.hidden ? ' off' : '');
      row.innerHTML = '<input type="checkbox" class="fd-vis"' + (ds.hidden ? '' : ' checked') + ' aria-label="Göster">' +
        '<span class="fd-badge">' + ds.format + '</span><span class="fd-name">' + esc(ds.name) + '</span>' +
        '<button class="fd-btn fd-dom" aria-label="Dilim / DOM düzelt">DOM</button>' +
        '<button class="fd-btn fd-zoom" aria-label="Yakınlaş"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4M11 8v6M8 11h6"/></svg></button>' +
        '<button class="fd-btn fd-x" aria-label="Haritada kapat">✕</button>';
      row.querySelector('.fd-vis').onchange = function () { ds.hidden = !this.checked; row.classList.toggle('off', ds.hidden); vector.redraw(); updateStored(ds); };
      row.querySelector('.fd-name').onclick = function () { closeDrop(); fitDataset(ds); };
      row.querySelector('.fd-zoom').onclick = function () { closeDrop(); fitDataset(ds); };
      row.querySelector('.fd-dom').onclick = function () { closeDrop(); fixCrs([ds]); };
      row.querySelector('.fd-x').onclick = function () { hideFromMap(ds); };
      list.appendChild(row);
    });
    var g = document.createElement('div'); g.className = 'fd-grid';
    g.innerHTML = '<button class="fd-act fd-add">+ Dosya Ekle</button><button class="fd-act fd-folder">Klasörden Toplu Ekle</button><button class="fd-act fd-lib">Kayıtlı Dosyalar</button>' +
      (datasets.length ? '<button class="fd-act fd-closeall">Haritadaki Tüm Dosyaları Kapat</button>' : '');
    g.querySelector('.fd-add').onclick = function () { closeDrop(); pickFile(); };
    g.querySelector('.fd-lib').onclick = function () { closeDrop(); renderLayers(); showSheet('sheetLayers'); };
    g.querySelector('.fd-folder').onclick = pickFolder;
    if (datasets.length) g.querySelector('.fd-closeall').onclick = function () { closeAllOnMap(); };
    list.appendChild(g);
  }
  function closeAllOnMap() {
    if (!datasets.length) return;
    var n = datasets.length;
    datasets.slice().forEach(function (d) { hideFromMap(d, true, true); });
    vector.redraw(); updateEmpty(); renderLayers(); updateParcelStats();
    toast(n + ' dosya haritada kapatıldı (Kayıtlı Dosyalar\'da duruyor)', 3200);
  }
  function closeDrop() { $('fileDropList').classList.add('hidden'); $('fileDrop').classList.remove('open'); }
  $('fileDropBtn').onclick = function (e) {
    e.stopPropagation();
    var open = $('fileDropList').classList.toggle('hidden') === false;
    $('fileDrop').classList.toggle('open', open);
  };
  map.on('click movestart', closeDrop);
  function detach(ds, bulk) {
    var i = datasets.indexOf(ds);
    if (i >= 0) datasets.splice(i, 1);
    if (target && target.ds === ds) clearTarget();
    if (bulk) return;   // TOPLU işlemde ağır UI (çizim + liste + istatistik) her dosyada DEĞİL, iş bitince BİR kez yapılır (saniye sayacı akar, binlerce dosyada donmaz/çökmez)
    clearSelection();
    vector.redraw(); updateEmpty(); renderLayers(); updateParcelStats();
  }
  // Yalnız haritadan kaldır: dosya listede kalır, tek dokunuşla geri eklenir
  function hideFromMap(ds, silent, bulk) {
    ds.onMap = false;
    shelf.push({ id: ds.id, name: ds.name, buf: ds.buf, crs: ds.crs, t: ds.t || Date.now(), onMap: false, format: ds.format, lineColor: ds.lineColor || null, del: ds.del || [], tk: ds.isTkgm ? 1 : 0, tkx: ds.fromTkgm ? 1 : 0, il: ds.il || '', ilce: ds.ilce || '', mah: ds.mah || '' });
    storeFile(ds);
    detach(ds, bulk);
    if (!silent) toast(ds.name + ' haritada kapatıldı');
  }
  // Dosyayı tamamen sil (kayıtlı dosyalardan da)
  function removeDataset(ds, silent, bulk) {
    deleteStored(ds.id);
    detach(ds, bulk);
    if (!silent) toast(ds.name + ' silindi');
  }
  function restoreFromShelf(r, quiet) {
    shelf = shelf.filter(function (x) { return x !== r; });
    if (!quiet) closeSheets();
    // kayıtlıdan açarken de hazır kopya varsa anında
    return getPrep(r.id).then(function (pr) {
      if (pr && pr.sig === prepSig(r.name, r.buf, r.crs)) {
        try {
          var ds = openFromPrep(r, pr); ds.t = r.t;
          if (r.il || r.ilce || r.mah) { ds.il = r.il || ds.il || ''; ds.ilce = r.ilce || ds.ilce || ''; ds.mah = r.mah || ds.mah || ''; }   // kayıtlı İl/İlçe/Mahalle'yi koru
          storeFile(ds); if (!BATCH) { vector.redraw(); updateEmpty(); updateParcelStats(); fitDataset(ds); renderLayers(); }
          return ds;
        } catch (e) { /* normal okumaya düş */ }
      }
      return restoreFromShelfSlow(r);
    });
  }
  function restoreFromShelfSlow(r) {
    return loadBuffer(r.name, r.buf, r.crs, false).then(function (ds) {
      if (!ds) { shelf.push(r); renderLayers(); return null; }
      deleteStored(r.id, true); ds.id = r.id; ds.isTkgm = !!r.tk; ds.fromTkgm = !!r.tkx || ds.fromTkgm; ds.t = r.t; ds.onMap = true; ds.lineColor = r.lineColor || null; if (r.del && r.del.length) { ds.del = r.del; applyDel(ds); vector.redraw(); }
      if (r.il || r.ilce || r.mah) { ds.il = r.il || ds.il || ''; ds.ilce = r.ilce || ds.ilce || ''; ds.mah = r.mah || ds.mah || ''; }   // kayıtlı İl/İlçe/Mahalle'yi koru
      storeFile(ds);
      return ds;
    });
  }
  function deleteFromShelf(r, silent, bulk) {
    shelf = shelf.filter(function (x) { return x !== r; });
    deleteStored(r.id);
    if (!bulk) renderLayers();   // TOPLU silmede liste her dosyada değil, iş bitince bir kez yenilenir
    if (!silent) toast(r.name + ' silindi');
  }
  // ── MÜKERRER KAYIT DENETİMİ: aynı ad + boyut + CRS taşıyan çift kayıtları bul; her gruptan bir kopya kalır, fazlalıklar silinir veya ayrı dosyaya yazılır ──
  function dupCheck() {
    closeSheets();
    loading(true, 'LÜTFEN BEKLEYİNİZ · Mükerrer kayıtlar kontrol ediliyor…');
    idbAll('files').then(function (all) {
      var sig = function (x) { return (x.name || '') + '|' + (x.buf ? x.buf.byteLength : 0) + '|' + ((x.crs && x.crs.key) || ''); };
      var groups = {};
      all.forEach(function (x) { var s = sig(x); (groups[s] = groups[s] || []).push(x); });
      var dups = [], grpN = 0;
      Object.keys(groups).forEach(function (s) {
        var g = groups[s]; if (g.length < 2) return; grpN++;
        g.sort(function (a, b) { var ao = a.onMap ? 1 : 0, bo = b.onMap ? 1 : 0; if (ao !== bo) return bo - ao; return (b.t || 0) - (a.t || 0); });   // korunacak: önce haritada açık, yoksa en yeni
        for (var i = 1; i < g.length; i++) dups.push(g[i]);   // ilki korunur, kalanlar mükerrer
      });
      loading(false);
      if (!dups.length) { toast('Mükerrer kayıt yok · kayıtlarınız temiz', 3000); return; }
      ask('Mükerrer Kayıt Denetimi', dups.length + ' mükerrer kayıt bulundu (' + grpN + ' grup). Her gruptan bir kopya korunur; fazlalıkları ne yapmak istersiniz?', [
        { text: 'Ayrı Dosyaya Kaydet\nve Sil', cls: 'primary', fn: function () { saveDupsZip(dups, function () { deleteDups(dups); }); } },
        { text: 'Yalnızca Ayrı\nDosyaya Kaydet', fn: function () { saveDupsZip(dups, null); } },
        { text: 'Yalnızca Sil', cls: 'danger', fn: function () { ask('Emin misiniz?', dups.length + ' mükerrer kayıt silinecek (her gruptan bir kopya kalır). Geri alınamaz.', [{ text: 'Evet, Sil', cls: 'danger', fn: function () { deleteDups(dups); } }, { text: 'Vazgeç' }]); } },
        { text: 'Vazgeç' }]);
    }).catch(function (e) { loading(false); toast('Denetim hatası: ' + (e && e.message), 4000); });
  }
  function deleteDups(dups) {
    runChunked(dups, W_DEL + ' · ' + dups.length + ' mükerrer',
      function (x) {
        var ds = datasets.filter(function (d) { return d.id === x.id; })[0];
        if (ds) { removeDataset(ds, true, true); return; }
        var r = shelf.filter(function (y) { return y.id === x.id; })[0];
        if (r) { deleteFromShelf(r, true, true); return; }
        deleteStored(x.id);
      },
      function (n) { vector.redraw(); renderLayers(); updateEmpty(); updateParcelStats(); toast('✓ ' + n + ' mükerrer kayıt silindi', 2500); });
  }
  // ── MÜKERRER ADA/PARSEL DENETİMİ: aynı köy/mahalle içinde aynı ada+parsel birden çok kez varsa bul ve bilgisini ver ──
  function dupParselCheck() {
    closeSheets();
    var grp = {};
    datasets.forEach(function (ds) {
      var pcs = (ds && ds.parcels) ? ds.parcels : [];
      pcs.forEach(function (p) {
        var pc = null; try { pc = parcelOf(ds, p.fi); } catch (e) { /* yok */ }
        if (!pc || pc.parsel == null || String(pc.parsel).trim() === '') return;
        var mah = (pc.mahalle || '').toLocaleLowerCase('tr-TR').trim();
        var key = mah + '|' + String(pc.ada || '').trim() + '|' + String(pc.parsel).trim();
        (grp[key] = grp[key] || []).push({ ds: ds, fi: p.fi, pc: pc });
      });
    });
    var keys = Object.keys(grp).filter(function (k) { return grp[k].length > 1; });
    if (!keys.length) { ask('Mükerrer Ada/Parsel Denetimi', 'Aynı köy/mahalle içinde mükerrer (çift) ada/parsel bulunamadı. Açık haritalarınız temiz.', [{ text: 'Tamam', cls: 'primary' }]); return; }
    keys.sort();
    var max = 25, shown = keys.slice(0, max);
    var lines = shown.map(function (k) {
      var arr = grp[k], pc = arr[0].pc;
      var yer = pc.mahalle ? (fixMoji(pc.mahalle) + ' · ') : '';
      var adapar = (pc.ada ? pc.ada + ' ada ' : '') + pc.parsel + ' parsel';
      var files = arr.map(function (x) { return fixMoji(x.ds.name).replace(/\.[^.]+$/, ''); });
      var uniq = files.filter(function (v, i) { return files.indexOf(v) === i; });
      return '• ' + yer + adapar + '  —  ' + arr.length + ' kez (' + uniq.join(', ') + ')';
    });
    var extra = keys.length > max ? ('\n… ve ' + (keys.length - max) + ' kayıt daha') : '';
    ask('Mükerrer Ada/Parsel Denetimi', keys.length + ' mükerrer ada/parsel bulundu (aynı köy/mahalle içinde):\n\n' + lines.join('\n') + extra, [
      { text: 'İlk Mükerrere Git', cls: 'primary', fn: function () { var a = grp[keys[0]][0]; try { focusFeature(a.ds, a.fi); } catch (e) { /* yok */ } } },
      { text: 'Kapat' }]);
  }
  // ── TÜM HARİTALARI KALICI SİL: yüklü/kayıtlı tüm harita dosyalarını telefondan kalıcı siler ──
  function wipeAllMaps() {
    closeSheets();
    idbAll('files').then(function (all) {
      var n = all ? all.length : 0;
      if (!n) { toast('Silinecek harita kaydı yok'); return; }
      ask('Tüm Haritaları Kalıcı Sil', n + ' harita kaydının TAMAMI telefondan KALICI olarak silinecek. Bu işlem GERİ ALINAMAZ.\n\n(Önceden “Tümünü Yedekle” ile yedek aldıysanız “Yedekten Çağır” ile geri yükleyebilirsiniz.)', [
        { text: 'Evet, Hepsini Kalıcı Sil', cls: 'danger', fn: function () {
          ask('Son onay', n + ' harita kaydı silinecek. Emin misiniz? Geri alınamaz.', [
            { text: 'Sil', cls: 'danger', fn: function () { doWipeAllMaps(all); } },
            { text: 'Vazgeç' }]);
        } },
        { text: 'Vazgeç' }]);
    }).catch(function (e) { toast('Silme hatası: ' + (e && e.message), 4000); });
  }
  function doWipeAllMaps(all) {
    runChunked((all || []), 'LÜTFEN BEKLEYİNİZ · Tüm haritalar kalıcı siliniyor',
      function (x) {
        var ds = datasets.filter(function (d) { return d.id === x.id; })[0];
        if (ds) { removeDataset(ds, true, true); return; }
        var r = shelf.filter(function (y) { return y.id === x.id; })[0];
        if (r) { deleteFromShelf(r, true, true); return; }
        deleteStored(x.id);
      },
      function () {
        try { datasets.slice().forEach(function (d) { try { removeDataset(d, true, true); } catch (e) { /* yok */ } }); } catch (e) { /* yok */ }
        try { shelf.slice().forEach(function (r) { try { deleteFromShelf(r, true, true); } catch (e) { /* yok */ } }); } catch (e) { /* yok */ }
        try { renderLayers(); vector.redraw(); updateEmpty(); updateParcelStats(); } catch (e) { /* yok */ }
        toast('✓ Tüm haritalar kalıcı olarak silindi', 3000);
      });
  }
  function saveDupsZip(dups, after) {   // mükerrer kayıtları aynı yedek biçiminde ayrı bir .zip'e yaz (başka cihazda geri yüklenebilir)
    loading(true, 'LÜTFEN BEKLEYİNİZ · Mükerrer kayıtlar dosyaya yazılıyor…');
    var enc = new TextEncoder(), entries = [], m2 = { app: 'BOZOKLUHAN Harita Okuyucu', ver: APP_VER, t: Date.now(), files: [], docs: [], notes: [], ls: {} };
    dups.forEach(function (x, i) { var p = 'dosyalar/' + (i + 1) + '_' + safeName(x.name); m2.files.push({ id: x.id, name: x.name, crs: x.crs, hidden: x.hidden, onMap: x.onMap, t: x.t, lineColor: x.lineColor || null, del: x.del || [], il: x.il || '', ilce: x.ilce || '', mah: x.mah || '', path: p }); entries.push({ name: p, data: new Uint8Array(x.buf) }); });
    entries.unshift({ name: 'yedek.json', data: enc.encode(JSON.stringify(m2)) });
    var zip = makeZip(entries), name = 'BZK_HARITA_MUKERRER_' + stamp() + '.zip'; loading(false);
    ask('Mükerrer kayıtlar', m2.files.length + ' kayıt · ' + fmtSize(zip.length) + '\n\nBu ayrı bir yedek dosyasıdır; istenirse başka cihazda geri yüklenebilir.', [
      { text: 'Telefona Kaydet', cls: 'primary', fn: function () { saveFile(name, zip, 'application/zip'); if (after) after(); } },
      { text: 'Paylaş (Drive, WhatsApp, e-posta)', fn: function () { openDocExt(name, 'application/zip', zip, 'share'); if (after) after(); } },
      { text: 'Vazgeç', fn: function () { if (after) after(); } }]);
  }
  // ── İl / İlçe / Mahalle bilgisi: elle atanmış > öznitelik (TKGM) > dosya adı ──
  function nameMahalle(name) { var b = (name || '').replace(/\.[^.]+$/, ''); b = b.replace(/[_\s.\-]*(ITRF\s*\d*|ED[\s_\-]*50|WGS\s*\d*|TM\s*\d+|UTM|DILIM|DOM|ZON)[_\s.\-]*\d*.*$/i, ''); return b.replace(/[_\s.\-]+$/, '').replace(/^[_\s.\-]+/, '').trim(); }
  function dsGeo(ds) { if (!ds) return { il: '', ilce: '', mahalle: '' }; var il = {}, ic = {}, mh = {}; (ds.parcels || []).forEach(function (p) { if (p.il) il[p.il] = (il[p.il] || 0) + 1; if (p.ilce) ic[p.ilce] = (ic[p.ilce] || 0) + 1; if (p.mahalle) mh[p.mahalle] = (mh[p.mahalle] || 0) + 1; }); function top(o) { var k = '', n = -1; for (var x in o) if (o[x] > n) { n = o[x]; k = x; } return k; } return { il: top(il), ilce: top(ic), mahalle: top(mh) }; }
  function itGeo(it) { var s = it.ds || it.r || {}, il = (s.il || '').trim(), ic = (s.ilce || '').trim(), mh = (s.mah || '').trim(); if (it.ds && (!il || !ic || !mh)) { var g = dsGeo(it.ds); il = il || g.il; ic = ic || g.ilce; mh = mh || g.mahalle; } if (!mh) mh = nameMahalle(it.name); return { il: il, ilce: ic, mahalle: mh }; }
  function applyGeo(it, il, ic, mh) {   // elle İl/İlçe/Mahalle ata (açık dataset + kayıt + kalıcı)
    var tgt = it.ds || it.r; if (!tgt) return; tgt.il = il; tgt.ilce = ic; tgt.mah = mh;
    if (it.ds) { it.ds.il = il; it.ds.ilce = ic; it.ds.mah = mh; storeFile(it.ds); }
    else if (it.r) { it.r.il = il; it.r.ilce = ic; it.r.mah = mh; db().then(function (d) { try { var st = d.transaction('files', 'readwrite').objectStore('files'), rq = st.get(it.r.id); rq.onsuccess = function () { var row = rq.result; if (row) { row.il = il; row.ilce = ic; row.mah = mh; st.put(row); } }; } catch (e) { /* yok */ } }).catch(function () { }); }
  }
  function renameFolder(kind, fItems, curLabel) {   // klasör (İl/İlçe/Mahalle) adını değiştir → içindeki tüm dosyalara uygulanır; aynı adlı klasör varsa birleşir
    var un = /^\(/.test(curLabel), lbl = kind === 'il' ? 'İl' : kind === 'ilce' ? 'İlçe' : 'Mahalle';
    askInput(lbl + ' adını değiştir', 'Bu klasördeki ' + fItems.length + ' dosyanın ' + lbl + ' adı olacak. Aynı adlı ' + lbl.toLowerCase() + ' varsa onunla birleşir, mükerrer kayıt olmaz.', un ? '' : curLabel, 'Kaydet', function (v) {
      fItems.forEach(function (it) { var g = itGeo(it), il = g.il, ic = g.ilce, mh = g.mahalle; if (kind === 'il') il = v; else if (kind === 'ilce') ic = v; else mh = v; applyGeo(it, il, ic, mh); });
      renderLayers(); toast(lbl + ' adı güncellendi (' + fItems.length + ' dosya)');
    });
  }
  function renameFile(it) {   // eklenen/taşınan dosyanın adını sonradan değiştir
    var cur = (it.name || '').replace(/\.[^.]+$/, ''), ext = (/\.[^.]+$/.exec(it.name || '') || [''])[0];
    askInput('Dosya adını değiştir', 'Yeni dosya adını yazın (uzantı “' + (ext || '') + '” korunur).', cur, 'Kaydet', function (v) {
      var nn = safeName(v).replace(/\.[^.]+$/, '') + ext;
      if (it.ds) { it.ds.name = nn; storeFile(it.ds); }
      else if (it.r) { it.r.name = nn; db().then(function (d) { try { var st = d.transaction('files', 'readwrite').objectStore('files'), rq = st.get(it.r.id); rq.onsuccess = function () { var row = rq.result; if (row) { row.name = nn; st.put(row); } }; } catch (e) { /* yok */ } }).catch(function () { }); }
      renderLayers(); toast('Dosya adı değiştirildi');
    });
  }
  function editFile(it) {   // kalem: dosya adı mı, İl/İlçe/Mahalle mi değiştirilecek?
    ask(fixMoji(it.name), 'Ne yapmak istersiniz?', [
      { text: 'Dosya Adını Değiştir', cls: 'primary', fn: function () { renameFile(it); } },
      { text: 'İl / İlçe / Mahalle', fn: function () { editGeo(it); } },
      { text: 'Vazgeç' }]);
  }
  function editGeo(it) {   // dosyaya elle İl / İlçe / Mahalle ata
    var g = itGeo(it), cur = [g.il, g.ilce, g.mahalle].join(' / ');
    askInput('İl / İlçe / Mahalle', fixMoji(it.name) + '\n\nBu dosyanın İl / İlçe / Mahalle adını bu sırayla ve “/” ile ayırarak yazın.\nÖrnek: Konya / Kulu / Açıkuyu\nBoş bıraktığınız kısım “belirtilmemiş” sayılır.', cur, 'Kaydet', function (v) {
      var p = (v || '').split('/'); applyGeo(it, (p[0] || '').trim(), (p[1] || '').trim(), (p[2] || '').trim()); renderLayers(); toast('İl / İlçe / Mahalle güncellendi');
    });
  }
  // Kayıtlı dosyalar listesi (haritadakiler + kapatılanlar)
  var libSel = {}, libQuery = '', libOpen = {};
  function libZoomDss(dss) {   // açık dataset(ler)e haritada yaklaş (Dosyalar sayfası açıkken, alt boşluk payıyla)
    dss = dss.filter(Boolean); if (!dss.length) return false;
    var bb = clusterBox(dss); if (!bb) return false;
    freeView(); var sw = mercToLatLng([bb[0], bb[1]]), ne = mercToLatLng([bb[2], bb[3]]);
    var sh = $('sheetLayers'), open = sh && /\bopen\b/.test(sh.className), bot = open ? Math.min((sh.getBoundingClientRect().height || 0) + 20, innerHeight * 0.62) : 150;
    map.stop(); map.fitBounds(L.latLngBounds(sw, ne), { paddingTopLeft: [24, 66], paddingBottomRight: [24, bot], maxZoom: 19, animate: false }); return true;
  }
  // Türkçe harf katlama: aynı yer adının farklı yazımlarını (ı/i, ç/c, büyük/küçük…) eşitler → mükerrer İl/İlçe/Mahalle önlenir
  function bzkFold(s) {
    return (s || '').replace(/\s+/g, ' ').trim()
      .replace(/[İIıi]/g, 'i').replace(/[Çç]/g, 'c').replace(/[Şş]/g, 's').replace(/[Ğğ]/g, 'g').replace(/[Öö]/g, 'o').replace(/[Üü]/g, 'u')
      .toLowerCase();
  }
  // Dosya türü etiketi (Veri Havuzu GML/JSON klasörleri için)
  function fmtLabel(it) {
    var f = (it.ds && it.ds.format) || '';
    if (!f && it.name) { var m = /\.([a-z0-9]+)$/i.exec(it.name); if (m) f = m[1]; }
    f = (f || '').toUpperCase();
    if (f === 'GML') return 'GML';
    if (f === 'NCZ') return 'NCZ';
    if (f === 'GEOJSON' || f === 'JSON') return 'JSON';
    return 'DİĞER';   // GML/NCZ/JSON/GEOJSON dışındaki tüm formatlar (DXF, KML, SHAPE…)
  }
  function libClickZoom(fItems) {   // klasör: içindeki AÇIK dosyalara yaklaş (sayfa açık kalır)
    var dss = fItems.filter(function (it) { return it.onMap && it.ds; }).map(function (it) { return it.ds; });
    if (!libZoomDss(dss)) toast('Bu klasördeki dosyalar haritada açık değil (göz simgesiyle açın)', 2600);
  }
  function libFileClick(it) {   // dosya satırı bilgisine dokun: açıksa tam ekran yaklaş, kapalıysa aç
    if (it.onMap && it.ds) { closeSheets(); setTimeout(function () { libZoomDss([it.ds]); }, 60); }
    else if (it.r) { libTogOpen(it.r); }
  }
  function libraryItems() {
    var items = datasets.map(function (d) { return { id: d.id, name: d.name, t: d.t || 0, onMap: true, ds: d, crs: d.crs }; })
      .concat(shelf.map(function (r) { return { id: r.id, name: r.name, t: r.t || 0, onMap: false, r: r, crs: r.crs }; }));
    items.sort(function (a, b) { return b.t - a.t; });
    return items;
  }
  function extOf(n) { var m = /\.([^.]+)$/.exec(n || ''); var e = m ? m[1].toUpperCase() : '?'; return e === 'SHP' ? 'SHAPE' : e; }
  function libMeta(it) {
    var k = it.crs && it.crs.key, c = BZK.CRS[k] || {};
    var dat = !k ? 'Mevzi · sorulacak' : k === 'LOCAL' ? 'Mevzi' : (c.short || k);
    var dc = !k || k === 'LOCAL' ? 'lc' : /^ED50/.test(k) ? 'ed' : /^ITRF/.test(k) ? 'it' : 'wg';
    var b = it.ds ? it.ds.buf : it.r && it.r.buf, sz = b ? (b.byteLength >= 1048576 ? fmt(b.byteLength / 1048576, 1) + ' MB' : Math.max(1, Math.ceil(b.byteLength / 1024)) + ' KB') : '';
    var e = (/\.([^.]+)$/.exec(it.name) || [])[1] || '';
    return '<b class="lm-crs ' + dc + '">' + esc(dat) + '</b><span>.' + esc(e.toLowerCase()) + '</span>' + (sz ? '<span>' + sz + '</span>' : '') + (it.onMap ? '<span class="lm-on">Açık</span>' : '');
  }
  function libApplyQ() {   // Dosyalar sayfası araması: haritadakiler ve kayıtlılar
    var el = $('layerList'), q = BZK.norm(libQuery || ''), shown = 0;
    el.querySelectorAll('.lib-row, .ds').forEach(function (r) { var ok = !q || BZK.norm(r.dataset.name || '').indexOf(q) >= 0; r.style.display = ok ? '' : 'none'; if (ok && r.classList.contains('lib-row')) shown++; });
    el.querySelectorAll('.lib-fold').forEach(function (f) { f.style.display = q ? 'none' : ''; });   // ararken ağaç klasörleri gizlenir, eşleşen satırlar düz listelenir
    var nr = el.querySelector('.lib-none');
    if (!nr && el.querySelector('.lib-row')) { nr = document.createElement('div'); nr.className = 'empty-res lib-none'; nr.textContent = 'Aramaya uyan kayıtlı dosya yok.'; var lb = el.querySelector('.lib-bar'); el.insertBefore(nr, lb ? lb.nextSibling : null); }
    if (nr) nr.style.display = shown || !q ? 'none' : '';
    var x = el.querySelector('.lib-toprow .ls-x'); if (x) x.style.visibility = libQuery ? 'visible' : 'hidden';
  }
  function renderLibrary(el, items) {
    items = items || libraryItems();
    var tot = items.reduce(function (s, it) { var b = it.ds ? it.ds.buf : it.r && it.r.buf; return s + (b ? b.byteLength : 0); }, 0);
    var head = document.createElement('div'); head.className = 'lib-title'; head.textContent = 'KAYITLI DOSYALAR (' + items.length + ') · ' + (tot >= 1048576 ? fmt(tot / 1048576, 1) + ' MB' : Math.ceil(tot / 1024) + ' KB');
    el.appendChild(head);
    if (!items.length) { var e = document.createElement('div'); e.className = 'empty-res'; e.textContent = 'Henüz kayıtlı dosya yok.'; el.appendChild(e); return; }
    var hint = document.createElement('div'); hint.className = 'hint';
    hint.textContent = 'Eklediğiniz dosyalar burada kalıcı olarak saklanır. DOM düğmesiyle istediğiniz kadar dosyayı düzeltin; bitince hepsini birlikte haritada açın.';
    el.appendChild(hint);

    // ── İl > İlçe > Mahalle ağacı (S birleştir ile aynı mantık) ──
    function libRow(it) {
      var row = document.createElement('div'); row.className = 'lib-row' + (it.onMap ? ' on' : '') + (libFixed[it.id] ? ' fixed' : ''); row.dataset.name = it.name;
      row.innerHTML = '<input type="checkbox" class="lib-sel"' + (libSel[it.id] ? ' checked' : '') + '>' +
        '<span class="fd-badge">' + esc(fmtLabel(it)) + '</span>' +
        '<span class="lib-info"><span class="lib-nm" title="' + esc(fixMoji(it.name)) + '">' + esc(fixMoji(it.name)) + '</span><span class="lib-meta">' + libMeta(it) + '</span></span>' +
        '<span class="lib-st">' + (it.onMap ? 'Açık' : 'Kapalı') + '</span>' +
        '<button class="fd-btn lib-edit" aria-label="İl/İlçe/Mahalle düzenle"><svg viewBox="0 0 24 24"><path d="M4 20h4L18.5 9.5a2.12 2.12 0 0 0-3-3L5 17z"/><path d="M13.5 6.5l3 3"/></svg></button>' +
        '<button class="fd-btn lib-tog" aria-label="' + (it.onMap ? 'Haritada kapat' : 'Haritada aç') + '">' + (it.onMap ?
          '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>' :
          '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.7M6.6 6.6C3.9 8.4 2 12 2 12s4 7 10 7a9.6 9.6 0 0 0 4.2-1"/></svg>') + '</button>' +
        '<button class="fd-btn fd-dom lib-dom" aria-label="Dilim / DOM değiştir">' + libDomLbl(it.crs) + '</button>' +
        '<button class="fd-btn fd-x lib-del" aria-label="Sil">✕</button>';
      row.querySelector('.lib-dom').onclick = function () { libChangeCrs(it); };
      row.querySelector('.lib-sel').onchange = function () { if (this.checked) libSel[it.id] = 1; else delete libSel[it.id]; updateLibBar(); };
      var inf = row.querySelector('.lib-info'); if (inf) { inf.classList.add('lib-click'); inf.onclick = function () { libFileClick(it); }; }   // bilgiye dokun → haritada yaklaş / aç
      row.querySelector('.lib-edit').onclick = function () { editFile(it); };
      row.querySelector('.lib-tog').onclick = function () { if (it.onMap) busy(W_CLOSE, function () { hideFromMap(it.ds); }); else libTogOpen(it.r); };
      row.querySelector('.lib-del').onclick = function () {
        ask(it.name, 'Dosya kayıtlı dosyalardan tamamen silinsin mi?', [
          { text: 'Evet, Sil', cls: 'danger', fn: function () { busy(W_DEL, function () { if (it.onMap) removeDataset(it.ds); else deleteFromShelf(it.r); }); } },
          { text: 'Vazgeç' }]);
      };
      return row;
    }
    function deleteFolderItems(label, fItems) {   // klasörü içindeki tüm dosyalarla birlikte sil
      if (!fItems.length) return;
      ask('“' + fixMoji(label) + '” klasörü silinsin mi?', 'Bu klasördeki ' + fItems.length + ' dosya kayıtlı dosyalardan tamamen silinecek (haritada açık olanlar da). Bu işlem geri alınamaz.', [
        { text: 'Evet, İçindekilerle Sil (' + fItems.length + ')', cls: 'danger', fn: function () {
          runChunked(fItems.slice(), W_DEL + ' · ' + fItems.length + ' dosya',
            function (it) { if (it.onMap && it.ds) removeDataset(it.ds, true, true); else if (it.r) deleteFromShelf(it.r, true, true); },
            function (n) { libSel = {}; vector.redraw(); renderLayers(); updateEmpty(); updateParcelStats(); toast(n + ' dosya silindi'); });
        } },
        { text: 'Vazgeç' }]);
    }
    function folderHead(kind, label, fItems, id, open, deep) {
      var d = document.createElement('div'); d.className = 'lib-fold lf-' + kind + (open ? ' open' : '') + (deep ? ' lf-deep' : '');
      var ico = kind === 'vh' ? '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>'   // Veri Havuzu: veri deposu (silindir)
        : kind === 'fmt' ? '<svg viewBox="0 0 24 24"><path d="M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7z"/><path d="M8 13l-2 2 2 2M16 13l2 2-2 2"/></svg>'   // Tür klasörü (GML/JSON): kod/dosya
        : kind === 'il' ? '🇹🇷'   // İl: v3.22.17'deki bayrak
        : kind === 'ilce' ? '<svg viewBox="0 0 24 24"><path d="M3 21h18"/><path d="M6 21V7l5-3v17"/><path d="M15 21V10l4 2.5V21"/><path d="M8.5 9v0M8.5 12v0M8.5 15v0"/></svg>'   // İlçe: şehir / binalar
        : kind === 'tkgm' ? '<svg viewBox="0 0 24 24"><path d="M12 3v10"/><path d="M8 9l4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>'   // TKGM Gelen: indirilen/gelen veri
          : '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h3.3l2 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';   // Mahalle: klasör
      d.innerHTML = '<button class="lf-main"><span class="lf-caret">' + (open ? '▾' : '▸') + '</span><span class="lf-ico' + (kind === 'il' ? ' lf-ico-flag' : '') + '">' + ico + '</span><span class="lf-nm">' + esc(label) + '</span><span class="lf-n">' + fItems.length + '</span></button>' +
        (kind === 'vh' || kind === 'fmt' || kind === 'tkgm' ? '' : '<button class="lf-edit" aria-label="Klasör adını değiştir"><svg viewBox="0 0 24 24"><path d="M4 20h4L18.5 9.5a2.12 2.12 0 0 0-3-3L5 17z"/><path d="M13.5 6.5l3 3"/></svg></button>') +
        (kind === 'vh' ? '' : '<button class="lf-del" aria-label="Klasörü içindekilerle sil"><svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg></button>');
      var main = d.querySelector('.lf-main');
      main.onclick = function () { if (libOpen[id]) delete libOpen[id]; else libOpen[id] = 1; libClickZoom(fItems); renderLayers(); };   // aç/kapa + haritada yaklaştır
      var ed = d.querySelector('.lf-edit'); if (ed) ed.onclick = function (e) { e.stopPropagation(); renameFolder(kind, fItems, label); };   // İl/İlçe/Mahalle klasör adını değiştir
      var dl = d.querySelector('.lf-del'); if (dl) dl.onclick = function (e) { e.stopPropagation(); deleteFolderItems(label, fItems); };   // klasörü içindeki tüm dosyalarla birlikte sil
      if (kind !== 'vh') {   // İl / İlçe / Mahalle / tür / TKGM klasörüne BASILI TUT → içindeki tüm dosyaları seç; tekrar basılı tut → seçimi kaldır
        var lpt = null, lpf = false, lx = 0, ly = 0;
        main.addEventListener('pointerdown', function (e) {
          lpf = false; lx = e.clientX; ly = e.clientY;
          lpt = setTimeout(function () {
            lpt = null; lpf = true; if (navigator.vibrate) { try { navigator.vibrate(25); } catch (x) {} }
            var allSel = fItems.length && fItems.every(function (it) { return libSel[it.id]; });
            fItems.forEach(function (it) { if (allSel) delete libSel[it.id]; else libSel[it.id] = 1; });
            renderLayers(); toast(allSel ? 'Seçim kaldırıldı' : fItems.length + ' dosya seçildi', 1400);
          }, 450);
        });
        var clr = function () { if (lpt) { clearTimeout(lpt); lpt = null; } };
        main.addEventListener('pointermove', function (e) { if (lpt && (Math.abs(e.clientX - lx) > 16 || Math.abs(e.clientY - ly) > 16)) clr(); });
        main.addEventListener('pointerup', clr); main.addEventListener('pointercancel', clr);
        var oc = main.onclick; main.onclick = function () { if (lpf) { lpf = false; return; } oc(); };   // basılı tuttuysa aç/kapa iptal
      }
      return d;
    }
    var UNIL = '(İl belirtilmemiş)', UNIC = '(İlçe belirtilmemiş)', UNMH = '(Mahalle belirtilmemiş)';
    var tree = {};
    // aynı bölgenin farklı yazımları (Çayıralan/Çayiralan, Yukarıtekke/Yukaritekke, büyük-küçük harf, fazladan boşluk) TEK klasörde birleşsin.
    // Türkçe harfler katlanır (ı/i/İ/I→i, ç→c, ş→s, ğ→g, ö→o, ü→u) ve her ad için EN SIK görülen özgün yazım klasör adı olur.
    var cIl = {}, cIc = {}, cMh = {};
    var bump = function (b, k, l) { (b[k] = b[k] || {})[l] = (b[k][l] || 0) + 1; };
    var best = function (b, k) { var m = b[k] || {}, bl = '', bn = -1; for (var l in m) { if (m[l] > bn || (m[l] === bn && l.localeCompare(bl, 'tr') < 0)) { bn = m[l]; bl = l; } } return bl; };
    items.forEach(function (it) {   // tek geçiş: itGeo + bzkFold bir kez hesaplanıp item'da önbelleklenir
      var g = itGeo(it), il = g.il || UNIL, ic = g.ilce || UNIC, mh = g.mahalle || UNMH;
      var ik = bzkFold(il), ck = ik + '¦' + bzkFold(ic), mk = ck + '¦' + bzkFold(mh);
      it._k = { ik: ik, ck: ck, mk: mk };
      bump(cIl, ik, il); bump(cIc, ck, ic); bump(cMh, mk, mh);
    });
    var nmSort = function (a, b) { return (fixMoji(a.name) || '').localeCompare(fixMoji(b.name) || '', 'tr', { numeric: true, sensitivity: 'base' }); };   // dosya/kayıt adına göre (sayısal: 101/5 < 101/20) sıralama
    var TKGM_FOLDER = '\u0000tkgm';   // json/geojson (TKGM'den gelen) veriler: İl > İlçe > "TKGM Gelen" > Mahalle
    var isJsonItem = function (it) { var f = (it.ds && it.ds.format) || (it.r && it.r.format) || ''; if (!f && it.name) { var m = /\.([a-z0-9]+)$/i.exec(it.name); if (m) f = m[1]; } f = (f || '').toUpperCase(); return f === 'JSON' || f === 'GEOJSON'; };
    items.forEach(function (it) {
      var k = it._k, il = best(cIl, k.ik), ic = best(cIc, k.ck), mh = best(cMh, k.mk);
      var ici = (tree[il] = tree[il] || {})[ic] = tree[il][ic] || {};
      if (isJsonItem(it)) { var tk = ici[TKGM_FOLDER] = ici[TKGM_FOLDER] || {}; (tk[mh] = tk[mh] || []).push(it); }   // TKGM Gelen > Mahalle
      else { (ici[mh] = ici[mh] || []).push(it); }   // diğer formatlar doğrudan Mahalle
    });
    var trSort = function (a, b) { if (a === TKGM_FOLDER) return -1; if (b === TKGM_FOLDER) return 1; var ua = /^\(/.test(a), ub = /^\(/.test(b); if (ua !== ub) return ua ? 1 : -1; return a.localeCompare(b, 'tr', { numeric: true, sensitivity: 'base' }); };   // TKGM Gelen en üstte, "belirtilmemiş" en altta; sayısal sıralı (5 < 20)
    var flat = function (o) { var a = []; for (var k in o) { a = a.concat(Array.isArray(o[k]) ? o[k] : flat(o[k])); } return a; };
    // 1. SIRA: VERİ HAVUZU — dosya türüne göre (GML / JSON / …) klasörler
    if (items.length) {
      var vhId = 'VH|havuz', vhOpen = !!libOpen[vhId];
      el.appendChild(folderHead('vh', 'VERİ HAVUZU', items, vhId, vhOpen));
      if (vhOpen) {
        var byFmt = {};
        items.forEach(function (it) { var f = fmtLabel(it); (byFmt[f] = byFmt[f] || []).push(it); });
        var fmtOrder = { 'GML': 0, 'NCZ': 1, 'JSON': 2, 'DİĞER': 3 };
        Object.keys(byFmt).sort(function (a, b) { return (fmtOrder[a] != null ? fmtOrder[a] : 9) - (fmtOrder[b] != null ? fmtOrder[b] : 9) || a.localeCompare(b, 'tr'); }).forEach(function (f) {
          var fId = vhId + '|' + f, fOpen = !!libOpen[fId];
          el.appendChild(folderHead('fmt', f, byFmt[f], fId, fOpen));
          if (!fOpen) return;
          byFmt[f].slice().sort(nmSort).forEach(function (it) { el.appendChild(libRow(it)); });   // tür klasöründeki dosyalar ada göre sıralı
        });
      }
    }
    // KONUMA GÖRE: adlı iller + (İl belirtilmemiş)/(İlçe belirtilmemiş) — v3.22.23 gibi
    Object.keys(tree).sort(trSort).forEach(function (il) {
      var ilId = 'IL|' + il, ilOpen = !!libOpen[ilId];   // klasörler kapalı başlar
      el.appendChild(folderHead('il', il, flat(tree[il]), ilId, ilOpen));
      if (!ilOpen) return;
      Object.keys(tree[il]).sort(trSort).forEach(function (ic) {
        var icId = ilId + '|' + ic, icOpen = !!libOpen[icId];
        el.appendChild(folderHead('ilce', ic, flat(tree[il][ic]), icId, icOpen));
        if (!icOpen) return;
        Object.keys(tree[il][ic]).sort(trSort).forEach(function (mh) {
          if (mh === TKGM_FOLDER) {   // TKGM Gelen → içinde mahalle klasörleri
            var tkMah = tree[il][ic][mh], tkId = icId + '|tkgm', tkOpen = !!libOpen[tkId];
            el.appendChild(folderHead('tkgm', 'TKGM Gelen', flat(tkMah), tkId, tkOpen));
            if (!tkOpen) return;
            Object.keys(tkMah).sort(trSort).forEach(function (m2) {
              var m2Items = tkMah[m2], m2Id = tkId + '|' + m2, m2Open = !!libOpen[m2Id];
              el.appendChild(folderHead('mah', m2, m2Items, m2Id, m2Open, true));   // TKGM Gelen içindeki mahalle (bir kademe içeride)
              if (!m2Open) return;
              m2Items.slice().sort(nmSort).forEach(function (it) { el.appendChild(libRow(it)); });
            });
            return;
          }
          var mhId = icId + '|' + mh, mhItems = tree[il][ic][mh], mhOpen = !!libOpen[mhId];
          el.appendChild(folderHead('mah', mh, mhItems, mhId, mhOpen));
          if (!mhOpen) return;
          mhItems.slice().sort(nmSort).forEach(function (it) { el.appendChild(libRow(it)); });   // klasördeki dosyalar ada göre sıralı
        });
      });
    });
    var none = document.createElement('div'); none.className = 'empty-res lib-none'; none.style.display = 'none'; none.textContent = 'Aramaya uygun dosya yok.';
    el.appendChild(none);
    var bar = document.createElement('div'); bar.className = 'ds-actions lib-bar';
    bar.innerHTML = '<button class="btn small a-selall">TÜMÜNÜ SEÇ</button><button class="btn small primary a-open">HARİTAYA EKLE</button>' +
      '<button class="btn small a-opensel">SEÇİLENLERİ AÇ</button><button class="btn small a-close">SEÇİLENLERİ KAPAT</button><button class="btn small danger a-delsel">SEÇİLENLERİ SİL</button>' +
      '<button class="btn small a-gml lib-gml">SEÇİLENLERİ GML KAYDET</button>';
    el.appendChild(bar);
    updateLibBar();
    bar.querySelector('.a-gml').onclick = function () { gmlSaveSelectedLib(); };
    bar.querySelector('.a-opensel').onclick = function () {
      var sel = items.filter(function (it) { return libSel[it.id] && !it.onMap; });
      if (!sel.length) { toast('Açılacak seçili (kapalı) dosya yok'); return; }
      openFromLibrary(sel.map(function (it) { return it.r; }));
    };
    bar.querySelector('.a-selall').onclick = function () {
      var q = BZK.norm(libQuery), vis = items.filter(function (it) { return !q || BZK.norm(it.name).indexOf(q) >= 0; });
      var all = vis.every(function (it) { return libSel[it.id]; });
      libSel = {}; if (!all) vis.forEach(function (it) { libSel[it.id] = 1; });
      renderLayers();
    };
    bar.querySelector('.a-open').onclick = function () {
      var sel = items.filter(function (it) { return libSel[it.id] && !it.onMap; });
      if (!sel.length) {   // seçim yoksa: kapalıların hepsi birden eklenebilir
        var closed = items.filter(function (it) { return !it.onMap; });
        if (!closed.length) { toast('Kapalı kayıtlı dosya yok'); return; }
        ask('Seçili dosya yok', 'Kayıtlılardaki kapalı ' + closed.length + ' dosyanın hepsi haritaya eklensin mi?', [
          { text: 'Hepsini Ekle (' + closed.length + ')', cls: 'primary', fn: function () { openFromLibrary(closed.map(function (it) { return it.r; })); } }, { text: 'Vazgeç' }]);
        return;
      }
      openFromLibrary(sel.map(function (it) { return it.r; }));
    };
    bar.querySelector('.a-close').onclick = function () {
      var sel = items.filter(function (it) { return libSel[it.id] && it.onMap; });
      if (!sel.length) { toast('Haritada açık dosya seçin'); return; }
      runChunked(sel, W_CLOSE + ' · ' + sel.length + ' dosya',
        function (it) { hideFromMap(it.ds, true, true); },
        function (n) { libSel = {}; vector.redraw(); renderLayers(); updateEmpty(); updateParcelStats(); toast(n + ' dosya haritada kapatıldı'); });
    };
    bar.querySelector('.a-delsel').onclick = function () {
      var sel = items.filter(function (it) { return libSel[it.id]; });
      if (!sel.length) { toast('Silinecek dosya seçin'); return; }
      ask(sel.length + ' dosya silinsin mi?', 'Seçilen dosyalar kayıtlı dosyalardan tamamen silinecek.', [
        { text: 'Evet, Sil', cls: 'danger', fn: function () {
          runChunked(sel, W_DEL + ' · ' + sel.length + ' dosya',
            function (it) { if (it.onMap) removeDataset(it.ds, true, true); else deleteFromShelf(it.r, true, true); },
            function (n) { libSel = {}; vector.redraw(); renderLayers(); updateEmpty(); updateParcelStats(); toast(n + ' dosya silindi'); });
        } },
        { text: 'Vazgeç' }]);
    };
    updateLibBar();
  }
  function updateLibBar() {
    var items = libraryItems(), n = 0, nClosed = 0, nOpen = 0;
    items.forEach(function (it) { if (libSel[it.id]) { n++; if (it.onMap) nOpen++; else nClosed++; } });
    function set(sel, base, c) { var b = document.querySelector('.lib-bar ' + sel); if (b) b.textContent = c ? (base + ' (' + c + ')') : base; }
    set('.a-open', 'HARİTAYA EKLE', n);
    set('.a-gml', 'SEÇİLENLERİ GML KAYDET', n);
    set('.a-opensel', 'SEÇİLENLERİ AÇ', nClosed);
    set('.a-close', 'SEÇİLENLERİ KAPAT', nOpen);
    set('.a-delsel', 'SEÇİLENLERİ SİL', n);
  }
  // Seçili kayıtlı dosyaları (açık/kapalı) tek Netcad uyumlu GML olarak kaydet/paylaş — (S) birleştir ile aynı biçim
  function gmlExportDs(it) {   // dışa aktarım için hazır dataset (kapalıysa oku + hafif dönüşüm — tam projeksiyon/RBush YOK)
    if (it.ds) return it.ds;
    if (!(it.r && it.r.buf)) return null;
    var crs = it.r.crs; if (!crs || crs.key === 'LOCAL' || !crs.key) return null;   // mevzi/CRS'siz atlanır
    var ds = BZK.parseFile(it.r.name, it.r.buf); ds.name = it.r.name;
    ds.crs = { key: crs.key, swap: !!crs.swap, zonePrefix: crs.zonePrefix || 0, local: null };
    ds.tr = BZK.makeTransform(ds.crs.key, ds.crs);   // vertexList için yeterli; haritaya yansıtma yapılmaz
    BZK.extractParcels(ds);
    return ds;
  }
  function gmlSaveSelectedLib() {
    var items = libraryItems().filter(function (it) { return libSel[it.id]; });
    if (!items.length) { toast('Önce kayıtlı dosya(lar) seçin'); return; }
    busy('GML hazırlanıyor', function () {
      var st = {}, nfeat = 0, skipped = 0;
      items.forEach(function (it) {
        var ds; try { ds = gmlExportDs(it); } catch (e) { ds = null; }
        if (!ds) { skipped++; return; }
        var crs = BZK.CRS[ds.crs.key] || {}, geo = !!crs.geo, code = geo ? 4326 : crsEpsg(ds.crs.key), srs = code ? 'EPSG:' + code : (crs.name || ds.crs.key || 'bilinmiyor');
        var base = (it.name || ds.name || '').replace(/\.[^.]+$/, ''), got = 0;
        var fg = itGeo(it);   // dosyanın elle atanan/çıkarılan İl/İlçe/Mahalle bilgisi öncelikli (dışa aktarıma gömülür)
        (ds.features || []).forEach(function (f, fi) {
          if (f.g !== 'A') return;
          var pc = parcelOf(ds, fi) || {}, pts = vertexList(ds, f); if (pts.length < 3) return;
          var gIl = fg.il || pc.il || '', gIc = fg.ilce || pc.ilce || '', gMh = fg.mahalle || pc.mahalle || base || '';
          var mkey = [gIl, gIc, gMh || '-'].join('|');
          var dkey = (pc.ada || pc.parsel) ? ((pc.ada || '') + '/' + (pc.parsel || '')) : ('g' + Math.round(pts[0][0]) + '_' + Math.round(pts[0][1]));
          if (!st[mkey]) st[mkey] = { info: { il: gIl, ilce: gIc, mahalle: gMh }, parsels: {} };
          st[mkey].parsels[dkey] = { id: tkgmPid(f), ada: pc.ada || '', parsel: pc.parsel || '', srs: srs, geo: geo, coords: pts.map(function (p) { return [+p[0].toFixed(geo ? 8 : 3), +p[1].toFixed(geo ? 8 : 3)]; }) };
          nfeat++; got++;
        });
        if (!got) skipped++;
      });
      if (!nfeat) { toast(skipped ? 'Seçilenlerde GML’e aktarılacak parsel (alan) bulunamadı' : 'Parsel bulunamadı', 3500); return; }
      tkgmExportStore(st, true);
      if (skipped) setTimeout(function () { toast(skipped + ' dosya atlandı (mevzi/parsel yok/okunamadı)', 3500); }, 500);
    });
  }
  // Kayıtlı dosyaları aç: her dosya KENDİ kayıtlı Dilim/DOM'unda açılır, sonra haritaya odaklanır
  function libOpenFocus(recs, extra) {
    closeSheets(); closeDrop();
    var chain = Promise.resolve(), added = (extra || []).slice(), k = 0;
    if (recs.length > 1) BATCH++;
    loading(true, W_OPEN + (recs.length > 1 ? '\n' + recs.length + ' dosya' : ''), true);
    recs.forEach(function (r) {
      chain = chain.then(function () {
        if (recs.length > 1) $('loadingText').textContent = W_OPEN + '\n' + (++k) + ' / ' + recs.length;
        return new Promise(function (ok) { setTimeout(ok, 0); })   // ekran donmasın
          .then(function () { return restoreFromShelf(r, true); })
          .then(function (ds) { if (ds) added.push(ds); }, function () {});
      });
    });
    return chain.then(function () {
      if (recs.length > 1) BATCH--;
      vector.redraw(); updateEmpty(); updateParcelStats();
      loading(false, null, true); libSel = {}; recs.forEach(function (r) { delete libFixed[r.id]; }); (extra || []).forEach(function (d) { delete libFixed[d.id]; }); renderLayers(); closeSheets();
      if (!added.length) return;
      if (added.length > 1) fitDatasets(added); else fitDataset(added[0]);
      showLoadedBar(added);
    });
  }
  function openFromLibrary(recs) { libOpenFocus(recs); }
  // Tek tek açış: her dosyada haritaya gitme; son açıştan ~1 sn sonra açılanların hepsine birden git
  var libTogAdded = [], libTogTimer = null;
  function libTogOpen(r) {
    BATCH++; loading(true, W_OPEN, true);
    restoreFromShelf(r, true).then(function (ds) {
      BATCH--; if (ds) libTogAdded.push(ds);
      vector.redraw(); updateEmpty(); updateParcelStats(); renderLayers(); loading(false, null, true);
      if (libTogTimer) clearTimeout(libTogTimer);
      libTogTimer = setTimeout(function () {
        libTogTimer = null; var add = libTogAdded; libTogAdded = [];
        if (!add.length) return;
        if (add.length > 1) fitDatasets(add); else fitDataset(add[0]);
        showLoadedBar(add);
      }, 1000);
    }, function () { BATCH--; loading(false, null, true); });
  }
  // Kayıtlı dosyanın Dilim/DOM'unu değiştir → kaydet, haritaya ekle ve odakla
  function libDomLbl(c) {   // DOM düğmesi: üstte datum, altta dilim değeri
    var k = c && c.key || '';
    if (!k || k === 'LOCAL') return '<small>MEVZİ</small><b>—</b>';
    if ((BZK.CRS[k] || {}).geo) return '<small>WGS</small><b>84</b>';
    var m = /(ITRF|ED50).*?(UTM)?_?(\d+)$/.exec(k);
    return m ? '<small>' + m[1] + '</small><b>' + (m[2] ? 'U' : '') + m[3] + '</b>' : '<small>DOM</small><b>?</b>';
  }
  var libFixed = {};   // Kayıtlı'da Dilim/DOM'u düzeltilen dosyalar (iş bitiminde birlikte açılır)
  function libChangeCrs(it) {
    var items = libraryItems();
    var c = (it.onMap && it.ds ? it.ds.crs : it.r && it.r.crs) || {};
    var sel = items.filter(function (x) { return x.id !== it.id && libSel[x.id]; });
    var selIds = {}; sel.forEach(function (x) { selIds[x.id] = 1; });
    var same = items.filter(function (x) { return x.id !== it.id && !selIds[x.id] && !libFixed[x.id] && x.crs && c.key && x.crs.key === c.key && x.crs.key !== 'LOCAL'; });
    var shortN = (BZK.CRS[c.key] || {}).short || '';
    askCrs(it.name, { key: c.key || defaultKey(), swap: c.swap, zonePrefix: c.zonePrefix || 0, localParams: c.local,
      reason: 'Kayıtlı: ' + ((BZK.CRS[c.key] || {}).name || 'Mevzi / belirsiz') },
      function (crs, applySel, applySame) {
        var targets = [it];
        if (applySel) sel.forEach(function (x) { targets.push(x); });
        if (applySame) same.forEach(function (x) { targets.push(x); });
        var seen = {}; targets = targets.filter(function (x) { if (seen[x.id]) return false; seen[x.id] = 1; return true; });
        var onmChanged = [];
        targets.forEach(function (x) {
          var nc = { key: crs.key, swap: !!crs.swap, zonePrefix: (x.crs && x.crs.zonePrefix) || 0, local: crs.local };
          if (x.onMap && x.ds) { applyCrs(x.ds, nc); updateStored(x.ds); onmChanged.push(x.ds); }
          else { x.r.crs = nc; storeRecord(x.r); }
          libFixed[x.id] = 1;
        });
        if (onmChanged.length) { clearSelection(); vector.redraw(); fitDatasets(onmChanged); }   // uygulananlar haritadaysa yeni yerine yaklaş
        keepScroll(renderLayers);
        toast('✓ ' + targets.length + ' dosya düzeltildi, kaydedildi', 2200);
      }, null, { title: 'Dilim / DOM Değiştir',
        left: sel.length, allChecked: true, allText: 'SEÇİLENLERE UYGULA (' + sel.length + ' dosya)',
        left2: same.length, allChecked2: false, allText2: 'AYNI SİSTEMDEKİ ' + (shortN ? '(' + shortN + ') ' : '') + same.length + ' DOSYAYA UYGULA' });
  }
  function keepScroll(fn) {   // liste yenilenirken kaydırma yeri korunur
    var p = $('layerList'); while (p && p !== document.body && !(p.scrollHeight > p.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(p).overflowY))) p = p.parentNode;
    var ok = p && p !== document.body, top = ok ? p.scrollTop : 0;
    fn();
    if (ok) p.scrollTop = top;
  }
  var _cfnCache = {};   // crsFromName önbelleği (ad|key → sonuç) — çok dosyada her render'da tekrar regex çalışmasın
  function nameFixes(items) {   // dosya adındaki ITRF/ED50/DOM bilgisi ile mevcut sistemi uyuşmayanlar
    return (items || libraryItems()).map(function (it) {
      var k = it.crs && it.crs.key; if (!k || k === 'LOCAL') return null;
      var ck = k + '|' + it.name, bn;
      if (ck in _cfnCache) bn = _cfnCache[ck]; else bn = _cfnCache[ck] = BZK.crsFromName(fixMoji(it.name), { key: k });
      return bn && bn.key !== k ? { it: it, key: bn.key } : null;
    }).filter(Boolean);
  }
  function fixBar(el, items) {
    var nFix = Object.keys(libFixed).length, nf = nameFixes(items);
    if (!nFix && !nf.length) return;
    var fb = document.createElement('div'); fb.className = 'lib-fixbar';
    fb.innerHTML = (nf.length ? '<button class="btn lf-auto">DOSYA ADINA GÖRE HEPSİNİ DÜZELT (' + nf.length + ')</button>' : '') +
      (nFix ? '<div class="lf-row"><button class="btn primary lf-open">BİTTİ · HARİTADA AÇ (' + nFix + ')</button><button class="btn lf-clr" aria-label="Listeyi temizle">✕</button></div>' : '');
    if (nf.length) fb.querySelector('.lf-auto').onclick = function () {
      ask('Dosya adına göre düzelt', nf.slice(0, 8).map(function (x) { return fixMoji(x.it.name) + ' → ' + ((BZK.CRS[x.key] || {}).short || x.key); }).join('\n') + (nf.length > 8 ? '\n… (+' + (nf.length - 8) + ')' : ''), [
        { text: 'Hepsini Düzelt', cls: 'primary', fn: function () {
          var anyOn = false;
          nf.forEach(function (x) {
            var c = x.it.crs || {}, nc = { key: x.key, swap: !!c.swap, zonePrefix: c.zonePrefix || 0 };
            if (x.it.onMap && x.it.ds) { applyCrs(x.it.ds, nc); updateStored(x.it.ds); anyOn = true; } else { x.it.r.crs = nc; storeRecord(x.it.r); }
            libFixed[x.it.id] = 1;
          });
          if (anyOn) { clearSelection(); vector.redraw(); }
          keepScroll(renderLayers); toast('✓ ' + nf.length + ' dosya düzeltildi, kaydedildi', 2200);
        } }, { text: 'Vazgeç' }]);
    };
    if (nFix) {
      fb.querySelector('.lf-open').onclick = libOpenFixed;
      fb.querySelector('.lf-clr').onclick = function () { libFixed = {}; keepScroll(renderLayers); };
    }
    el.appendChild(fb);
  }
  function libOpenFixed() {
    var items = libraryItems().filter(function (x) { return libFixed[x.id]; });
    var recs = items.filter(function (x) { return !x.onMap; }).map(function (x) { return x.r; });
    var onm = items.filter(function (x) { return x.onMap && x.ds; }).map(function (x) { return x.ds; });
    if (!items.length) return;
    libOpenFocus(recs, onm);
  }

  function renderLayers() {
    renderChips();
    var el = $('layerList');
    el.innerHTML = '<div class="lib-toprow"><div class="lib-title2">Haritada açık <b>' + datasets.length + '</b></div>' +
      '<div class="lib-search mini"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input type="search" id="libQ" placeholder="Kayıtlılarda ara" autocomplete="off"><button class="ls-x" aria-label="Temizle">✕</button></div></div>' +
      (datasets.length ? '' : '<div class="empty-res">Haritada açık dosya yok.</div>');
    var _libItems = libraryItems();   // bir kez hesapla, fixBar ve renderLibrary paylaşsın
    fixBar(el, _libItems);
    var qi = el.querySelector('#libQ'); qi.value = libQuery;
    qi.oninput = function () { libQuery = qi.value; libApplyQ(); };
    el.querySelector('.ls-x').onclick = function () { qi.value = ''; libQuery = ''; libApplyQ(); qi.focus(); };
    var dMev = datasets.filter(function (d) { return d.crs.key === 'LOCAL'; }), dOth = datasets.filter(function (d) { return d.crs.key !== 'LOCAL'; });
    var dGrp = function (t, cls) { var g = document.createElement('div'); g.className = 'lib-grp ' + (cls || ''); g.textContent = t; el.appendChild(g); };
    if (dMev.length) dGrp('MEVZİ KOORDİNATLI (' + dMev.length + ')', 'mev');
    dMev.concat(dOth).forEach(function (ds, dix) {
      if (dMev.length && dix === dMev.length && dOth.length) dGrp('ÜLKE KOORDİNATLI (' + dOth.length + ')');
      var box = document.createElement('div'); box.className = 'ds' + (libFixed[ds.id] ? ' fixed' : ''); box.dataset.name = ds.name;
      var crsName = ds.crs.key === 'LOCAL' ? crsLabel(ds) : ((BZK.CRS[ds.crs.key] || {}).name || ds.crs.key);
      box.innerHTML =
        '<div class="ds-head"><input type="checkbox" class="ds-vis"' + (ds.hidden ? '' : ' checked') + '><span class="ds-badge">' + (ds.format === 'GEOJSON' ? 'JSON' : ds.format) + '</span><span class="ds-name">' + esc(fixMoji(ds.name)) + '</span><button class="ds-x" title="Haritadan kaldır">✕</button></div>' +
        '<div class="ds-info"><span>' + esc(crsName) + (ds.crs.swap ? ' · Y/X' : '') + '</span><span>' + ds.features.length.toLocaleString('tr-TR') + ' nesne · ' + (ds.parcels ? ds.parcels.length : 0) + ' parsel</span></div>' +
        (ds.del && ds.del.length ? '<button class="ds-undel">' + ds.del.length + ' silinen nesne · geri al</button>' : '') +
        '<div class="ds-btns"><button class="a-zoom">Yakınlaş</button><button class="a-crs">Dilim/DOM</button><button class="a-all">Katmanlar</button><button class="a-hide">Kapat</button><button class="a-del danger">Sil</button></div>' +
        (ds.warnings.length ? '<div class="ds-warn">' + ds.warnings.map(esc).join('<br>') + '</div>' : '');
      box.querySelector('.ds-vis').onchange = function () { ds.hidden = !this.checked; vector.redraw(); updateStored(ds); if (!ds.hidden) fitDataset(ds); };
      box.querySelector('.a-zoom').onclick = function () { closeSheets(); fitDataset(ds); };
      box.querySelector('.a-del').onclick = function () { ask(ds.name, 'Dosya kayıtlı dosyalardan da silinsin mi?', [{ text: 'Evet, Sil', cls: 'danger', fn: function () { busy(W_DEL, function () { removeDataset(ds); }); } }, { text: 'Vazgeç' }]); };
      box.querySelector('.a-hide').onclick = function () { hideFromMap(ds); };
      box.querySelector('.ds-x').onclick = function () { hideFromMap(ds); };
      box.querySelector('.a-all').onclick = function () {
        var anyOn = ds.layers.some(function (l) { return l.visible !== false; });
        ds.layers.forEach(function (l) { l.visible = !anyOn; });
        vector.redraw(); renderLayers(); fitDataset(ds);
      };
      box.querySelector('.a-crs').onclick = function () { libChangeCrs({ id: ds.id, name: ds.name, onMap: true, ds: ds, crs: ds.crs }); };
      if (box.querySelector('.ds-undel')) box.querySelector('.ds-undel').onclick = function () { undelAll(ds); };
      var sorted = ds.layers.map(function (l, i) { return { l: l, i: i }; }).filter(function (x) { return x.l.count > 0; })
        .sort(function (a, b) { return a.l.name.localeCompare(b.l.name, 'tr'); });
      sorted.forEach(function (x) {
        var row = document.createElement('label'); row.className = 'lyr';
        var tkk = layerTk(ds, x.i), col = tkk === 2 ? (S.otherColor || TK_RED) : tkk === 1 ? (ds.lineColor || (S.colorMode && S.colorMode !== 'auto' ? S.colorMode : '#000000')) : (x.l.color || ds.defColor);
        row.innerHTML = '<input type="checkbox"' + (x.l.visible === false ? '' : ' checked') + '><span class="sw" style="background:' + col + '"></span><span class="ln">' + esc(x.l.name) + '</span><span class="lc">' + x.l.count.toLocaleString('tr-TR') + '</span>';
        row.querySelector('input').onchange = function () { x.l.visible = this.checked; vector.redraw(); fitDataset(ds); };
        box.appendChild(row);
      });
      el.appendChild(box);
    });
    renderLibrary(el, _libItems);
    libApplyQ();
  }

  // ───────────────────────── seçim ve bilgi ─────────────────────────
  var selLayer = L.layerGroup().addTo(map);
  var selected = null;
  function clearSelection() { selLayer.clearLayers(); selected = null; hideSelbar(); }

  function highlight(ds, f, noVertices) {
    var style = { color: '#00e5ff', weight: 4, opacity: 1, fillColor: '#00e5ff', fillOpacity: 0.18 };
    var lyr;
    if (f.g === 'A') lyr = L.polygon(f.m.map(function (poly) { return poly.map(function (r) { return r.map(mercToLatLng); }); }), style);
    else if (f.g === 'L') lyr = L.polyline(f.m.map(function (l) { return l.map(mercToLatLng); }), style);
    else lyr = L.circleMarker(mercToLatLng(f.m), { radius: 9, color: '#00e5ff', weight: 3, fillOpacity: 0.3 });
    lyr.addTo(selLayer);
    if (!noVertices && f.g === 'A' && map.getZoom() >= 16) {
      var ring = f.m[0][0], n = ring.length - (ring.length > 1 && samePt(ring[0], ring[ring.length - 1]) ? 1 : 0);
      if (n <= 60) for (var i = 0; i < n; i++) {
        L.marker(mercToLatLng(ring[i]), { icon: L.divIcon({ className: '', html: '<div class="vtx-label">' + (i + 1) + '</div>', iconSize: null, iconAnchor: [8, 8] }), interactive: false }).addTo(selLayer);
      }
    }
    return lyr;
  }
  function samePt(a, b) { return Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[1] - b[1]) < 1e-6; }

  function zoomToFeature(f, bottomPad) {
    if (f.g === 'P' || f.g === 'T') { map.setView(mercToLatLng(f.m), Math.max(map.getZoom(), 19)); return; }
    fitMercBox(f.bb, bottomPad != null ? bottomPad : Math.round(window.innerHeight * 0.48));
  }

  function applyDel(ds) {
    var del = ds.del || [];
    ds.features.forEach(function (f, i) { f.del = del.indexOf(i) >= 0; });
    if (!ds.parcelsAll) ds.parcelsAll = ds.parcels || [];
    ds.parcels = ds.parcelsAll.filter(function (p) { return !(ds.features[p.fi] && ds.features[p.fi].del); });
    buildParcelLabels(ds);
  }
  function askDelFeature(ds, f, title) {
    ask(title + ' haritadan silinsin mi?', 'Dosyanın aslı değişmez; bu ' + (f.g === 'A' ? 'parsel' : 'nesne') + ' bu uygulamada gizlenir. Kayıtlı dosyalarda “Silinenleri geri al” ile geri getirebilirsiniz.', [
      { text: 'Evet, Haritadan Sil', cls: 'danger', fn: function () {
        var i = ds.features.indexOf(f); if (i < 0) return;
        ds.del = (ds.del || []).concat([i]);
        applyDel(ds); updateStored(ds);
        clearSelection(); hideSelbar(); closeSheets();
        vector.redraw(); renderLayers(); updateParcelStats();
        toast(title + ' haritadan silindi', 2500);
      } },
      { text: 'Vazgeç' }]);
  }
  function undelAll(ds) { ds.del = []; applyDel(ds); updateStored(ds); vector.redraw(); renderLayers(); updateParcelStats(); toast('Silinenler geri getirildi'); }
  function parcelOf(ds, fi) {
    if (!ds.parcels) return null;
    for (var i = 0; i < ds.parcels.length; i++) if (ds.parcels[i].fi === fi) return ds.parcels[i];
    return null;
  }

  var HIDE_PROPS = /^(gml:id|id|fid|ad|megsisid|megsis_id|takbisid|takbis_id|handle|entityhandle|objectid|ogc_fid|shape_(length|area|leng)|layer|linetype|color|lineweight)$/i;
  // Bilgi kartı düğmeleri: yazı düğmeye sığmazsa yalnız o yazı kademeli küçülür (telefonun yazı boyutu ne olursa olsun sığar)
  function fitToolLabels() {
    // her satırdaki düğme yazıları aynı boyda kalır: satırın en dar düğmesine sığan boy hepsine uygulanır
    ['#infoBody .info-tools', '#infoBody .info-tools2'].forEach(function (sel) {
      var row = document.querySelector(sel); if (!row) return;
      var spans = row.querySelectorAll('button span'); if (!spans.length) return;
      spans.forEach(function (sp) { sp.style.fontSize = ''; });
      var base = parseFloat(getComputedStyle(spans[0]).fontSize) || 12, fs = base, n = 0;
      var over = function () { for (var i = 0; i < spans.length; i++) if (spans[i].scrollWidth > spans[i].clientWidth + 0.5) return true; return false; };
      while (over() && fs > 8 && n++ < 30) { fs -= 0.5; spans.forEach(function (sp) { sp.style.fontSize = fs + 'px'; }); }
    });
  }
  window.addEventListener('resize', function () { if (openSheet === 'sheetInfo') setTimeout(fitToolLabels, 60); });
  function showFeature(ds, fi, opts) {
    opts = opts || {};
    var f = ds.features[fi];
    clearSelection();
    selected = { ds: ds, fi: fi };
    if (opts.zoom) zoomToFeature(f);
    var keepBar = opts.keepZoom;
    setTimeout(function () { if (selected && selected.fi === fi && selected.ds === ds) { selLayer.clearLayers(); highlight(ds, f); } }, opts.zoom ? 450 : 0);
    var pc = parcelOf(ds, fi);
    var crsName = (BZK.CRS[ds.crs.key] || {}).short || ds.crs.key;
    var geo = BZK.CRS[ds.crs.key] && BZK.CRS[ds.crs.key].geo;
    var ms = (f.g === 'A' || f.g === 'L') ? BZK.measure(ds, f) : null;
    var ptName = f.text || (f.props && f.props.name) || '';   // KML/nokta adı başlıkta gösterilsin
    var title = pc ? (pc.ada ? pc.ada + ' Ada ' : '') + pc.parsel + ' Parsel' : (ptName || ({ A: 'Alan', L: 'Çizgi', P: 'Nokta', T: 'Yazı' })[f.g]);
    $('infoTitle').textContent = 'Bilgi';
    var h = '';
    h += '<div class="info-hero"><div class="big">' + esc(title) + '</div><div class="sm">' + esc(ds.name) + ' · ' + esc(ds.layers[f.layer] ? ds.layers[f.layer].name : '') + '</div></div>';
    curInfo = { ds: ds, f: f, pc: pc, ms: ms, title: title, pk: parcelKey(ds, f, pc), loc: { id: ds.id, fi: fi, ll: centerLL(ds, f), mah: pc ? pc.mahalle || '' : '' } };
    h += '<div class="info-tools">' +
      '<button class="it-btn" id="iPdf"><svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 16.5h5"/></svg><span>PDF Yazdır</span></button>' +
      '<button class="it-btn" id="iLink"><svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg><span>İlişkilendir</span><b class="it-n" id="iLinkN"></b></button>' +
      '<button class="it-btn" id="iNote"><svg viewBox="0 0 24 24"><path d="M5 4h14v11l-5 5H5z"/><path d="M14 20v-5h5"/><path d="M8 9h8M8 12.5h5"/></svg><span>Not Ekle</span><b class="it-n" id="iNoteN"></b></button>' +
      '<button class="it-btn" id="iFind"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/><path d="M8 9h5M8 12h3.5"/></svg><span>Kayıt Bul</span></button>' +
      '</div><div class="info-tools2"><button class="it2" id="iPick"><svg viewBox="0 0 24 24"><path d="M4 6h6l2 2h8v11H4z"/></svg><span>Belge / Fotoğraf Seç</span></button>' +
      '<button class="it2" id="iCam"><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><span>Fotoğraf Çek</span></button></div><div id="iExtra"></div>';
    h += '<table class="kvt"><tbody>';
    var KV = function (a, b) { return '<tr><th>' + a + '</th><td>' + b + '</td></tr>'; };
    if (pc) {
      if (pc.il) h += KV('İl', esc(pc.il));
      if (pc.ilce) h += KV('İlçe', esc(pc.ilce));
      if (pc.mahalle) h += KV('Mahalle / Köy', esc(pc.mahalle));
      h += KV('Ada / Parsel', esc((pc.ada || '?') + ' / ' + pc.parsel));
    }
    if (f.g === 'T') h += KV('Yazı', esc(f.text)) + KV('Yükseklik', fmt(f.h, 2));
    if (ms && f.g === 'A') h += KV('Hesaplanan alan', fmt(ms.area, 2) + ' m²');
    if (ms) h += KV(f.g === 'A' ? 'Çevre' : 'Uzunluk', fmt(ms.length, 2) + ' m');
    h += KV('Koordinat sistemi', esc(crsName));
    Object.keys(f.props || {}).forEach(function (k) {
      var v = f.props[k];
      if (HIDE_PROPS.test(k) || v == null || v === '' || typeof v === 'object') return;
      h += KV(esc(k), esc(v));
    });
    h += '</tbody></table>';
    // köşe koordinatları
    var pts = vertexList(ds, f);
    if (pts.length) {
      h += '<div class="co-head"><h3 class="sub">' + (f.g === 'P' || f.g === 'T' ? 'Koordinat' : 'Köşe koordinatları (' + pts.length + ')') + '</h3>' + (geo ? '' : '<div class="dec-seg"><button data-d="2"' + (cdec() === 2 ? ' class="on"' : '') + '>2 hane</button><button data-d="3"' + (cdec() === 3 ? ' class="on"' : '') + '>3 hane</button></div>') + '</div>';
      h += '<table class="coords"><thead><tr><th>No</th><th>' + (geo ? 'Boylam' : 'Y (Sağa)') + '</th><th>' + (geo ? 'Enlem' : 'X (Yukarı)') + '</th></tr></thead><tbody>';
      pts.slice(0, 500).forEach(function (p, i) {
        h += '<tr><td>' + (i + 1) + '</td><td>' + fix(p[0], geo ? 7 : cdec()) + '</td><td>' + fix(p[1], geo ? 7 : cdec()) + '</td></tr>';
      });
      h += '</tbody></table>';
      if (pts.length > 500) h += '<div class="hint">İlk 500 köşe gösterildi.</div>';
    }
    h += '<div class="info-actions">';
    h += '<button class="btn small" id="iShare">Koordinatları Paylaş</button>';
    if (f.g === 'A' || f.g === 'L' || f.g === 'P') h += '<button class="btn small" id="iGml">GML Kaydet</button>';
    if (ds.isTkgm) h += '<button class="btn small" id="iMerge">TKGM Parselleri Birleştir</button>';
    h += '<button class="btn small primary" id="iRoute">Yol Tarifi (Google Maps)</button>';
    h += '<button class="btn small primary" id="iGo">Konumumla Git</button>';
    h += '<button class="btn small" id="iPs">Parsel Sorguya Git</button>';
    h += '<button class="btn small" id="iNav">Haritalarda Aç</button>';
    h += '<button class="btn small" id="iZoom">Yakınlaş</button>';
    h += '<button class="btn small" id="iWgs">WGS84 Listesi</button>';
    h += '<button class="btn small" id="iEarth">Google Earth\'te Aç</button>';
    h += '<button class="btn small" id="iSat">Uydu Üzerinde Göster</button>';
    h += '<button class="btn small danger" id="iDel">' + (pc ? 'Parseli' : 'Nesneyi') + ' Haritadan Sil</button>';
    h += '</div>';
    $('infoBody').innerHTML = h;
    var cll = centerLL(ds, f);
    $('iZoom').onclick = function () { closeSheets(); zoomToFeature(f); };
    $('iRoute').onclick = function () { closeSheets(); routeTo(ds, f, title, cll); };
    $('iGo').onclick = function () { setTarget(ds, f, title, cll); closeSheets(); };
    $('iPs').onclick = function () { closeSheets(); psGit(); };
    $('iNav').onclick = function () { goAway('https://www.google.com/maps/search/?api=1&query=' + cll[1].toFixed(7) + ',' + cll[0].toFixed(7), 'Google Haritalar'); };
    $('iShare').onclick = function () { share(coordText(ds, f, pc, ms, false), title); };
    if ($('iGml')) $('iGml').onclick = saveFeatureGml;
    if ($('iMerge')) $('iMerge').onclick = mergeTkgm;
    $('iWgs').onclick = function () { share(coordText(ds, f, pc, ms, true), title); };
    $('iEarth').onclick = function () { goAway('https://earth.google.com/web/search/' + cll[1].toFixed(7) + ',' + cll[0].toFixed(7), 'Google Earth'); };
    $('iSat').onclick = function () { setBase('google_hyb'); closeSheets(); zoomToFeature(f); };
    $('iPdf').onclick = pdfReport;
    $('iPick').onclick = function () { docPick(false); };
    $('iCam').onclick = function () { docPick(true); };
    $('iDel').onclick = function () { askDelFeature(ds, f, title); };
    document.querySelectorAll('#infoBody .dec-seg button').forEach(function (b) { b.onclick = function () { S.coordDec = +b.getAttribute('data-d'); saveSettings(); showFeature(ds, fi, { keepZoom: true }); }; });
    $('iLink').onclick = docLink;
    $('iNote').onclick = function () { noteEdit(null); };
    $('iFind').onclick = function () { openRelList(); };
    setTimeout(fitToolLabels, 0);
    renderParcelExtra();
    showSheet('sheetInfo');
  }

  // ═══════════════ PARSEL: NOT · İLİŞKİLİ BELGE · PDF RAPOR ═══════════════
  function trU(s) { return String(s == null ? '' : s).trim().toLocaleUpperCase('tr').replace(/\s+/g, ' '); }
  function parcelKey(ds, f, pc) {
    if (pc) return 'P|' + trU(pc.mahalle) + '|' + trU(pc.ada) + '|' + trU(pc.parsel);
    return 'F|' + ds.name + '|' + ds.features.indexOf(f);
  }
  function idbList(store, pk) {
    return db().then(function (d) {
      return new Promise(function (res) {
        var out = [];
        try {
          var rq = d.transaction(store).objectStore(store).index('pk').openCursor(IDBKeyRange.only(pk));
          rq.onsuccess = function () { var c = rq.result; if (c) { out.push(c.value); c.continue(); } else res(out.sort(function (a, b) { return a.t - b.t; })); };
          rq.onerror = function () { res(out); };
        } catch (e) { res(out); }
      });
    }).catch(function () { return []; });
  }
  function idbPut(store, obj) {
    return db().then(function (d) {
      return new Promise(function (res, rej) { var tx = d.transaction(store, 'readwrite'); tx.objectStore(store).put(obj); tx.oncomplete = function () { res(); }; tx.onerror = function () { rej(tx.error); }; });
    });
  }
  function idbDel(store, id) {
    return db().then(function (d) {
      return new Promise(function (res) { var tx = d.transaction(store, 'readwrite'); tx.objectStore(store).delete(id); tx.oncomplete = function () { res(); }; tx.onerror = function () { res(); }; });
    });
  }
  function newId(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function fmtDT(t) { var d = new Date(t); return d.toLocaleDateString('tr-TR') + ' ' + d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }); }
  function fmtSize(n) { return n >= 1048576 ? fmt(n / 1048576, 1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function u8B64(u8) { var s = ''; for (var i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return btoa(s); }
  function safeName(s) { return String(s).replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '_').replace(/\s+/g, '_').slice(0, 90); }
  var MIME_EXT = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', heic: 'image/heic',
    doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xls: 'application/vnd.ms-excel',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', txt: 'text/plain', udf: 'application/octet-stream', zip: 'application/zip',
    ncz: 'application/octet-stream', dxf: 'application/dxf', kml: 'application/vnd.google-earth.kml+xml', tif: 'image/tiff', tiff: 'image/tiff' };
  function guessMime(name, t) { if (t) return t; var e = (String(name).match(/\.([a-z0-9]+)$/i) || [])[1]; return MIME_EXT[(e || '').toLowerCase()] || 'application/octet-stream'; }
  function docKind(d) { var m = d.mime || ''; if (/^image\//.test(m)) return 'img'; if (/pdf/.test(m)) return 'pdf'; if (/word|msword/.test(m)) return 'doc'; if (/sheet|excel/.test(m)) return 'xls'; return 'file'; }
  var DOC_LBL = { img: 'RESİM', pdf: 'PDF', doc: 'WORD', xls: 'EXCEL', file: 'DOSYA' };

  // dosyayı telefondaki uygun uygulamada aç / paylaş
  function openDocExt(name, mime, u8, mode) {
    if (Android && Android[mode === 'share' ? 'shareDoc' : 'openDoc']) {
      try { var r = String(Android[mode === 'share' ? 'shareDoc' : 'openDoc'](safeName(name), mime, u8B64(u8))); if (r !== 'ok') toast(r === 'yok' ? 'Bu dosyayı açacak uygulama bulunamadı' : 'Dosya açılamadı', 3500); return; }
      catch (e) { toast('Dosya açılamadı', 3000); return; }
    }
    if (mode === 'share' && navigator.canShare && window.File) {
      try { var fl = new File([u8], safeName(name), { type: mime }); if (navigator.canShare({ files: [fl] })) { navigator.share({ files: [fl], title: name }).catch(function () {}); return; } } catch (e) { /* indirmeye geç */ }
    }
    var url = URL.createObjectURL(new Blob([u8], { type: mime }));
    if (mode === 'share' || !/^(image\/|application\/pdf|text\/)/.test(mime)) { var a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
    else window.open(url, '_blank');
  }

  var curInfo = null;   // { ds, f, pc, ms, title, pk }
  function renderParcelExtra() {
    var box = $('iExtra'); if (!box || !curInfo) return;
    var pk = curInfo.pk;
    Promise.all([idbList('notes', pk), idbList('docs', pk)]).then(function (r) {
      if (!curInfo || curInfo.pk !== pk) return;
      var notes = r[0], docs = r[1], h = '';
      curInfo.notes = notes; curInfo.docs = docs;
      $('iNoteN').textContent = notes.length ? notes.length : '';
      $('iLinkN').textContent = docs.length ? docs.length : '';
      if (notes.length) {
        h += '<h3 class="sub">Notlar (' + notes.length + ')</h3><div class="px-list">';
        notes.forEach(function (n) {
          h += '<div class="px-note" data-id="' + n.id + '"><div class="pn-top"><span class="pn-dt">' + fmtDT(n.t) + (n.e ? ' · düzenlendi' : '') + '</span>' +
            '<span class="pn-act"><button class="px-b" data-a="ne">Düzenle</button><button class="px-b del" data-a="nd">Sil</button></span></div>' +
            '<div class="pn-tx">' + esc(n.text).replace(/\n/g, '<br>') + '</div></div>';
        });
        h += '</div>';
      }
      if (docs.length) {
        h += '<h3 class="sub">İlişkili Belgeler (' + docs.length + ')</h3><div class="px-list">';
        docs.forEach(function (d) {
          var k = docKind(d);
          h += '<div class="px-doc" data-id="' + d.id + '"><span class="pd-ic ' + k + '">' + DOC_LBL[k] + '</span><span class="pd-tx"><b>' + esc(d.name) + '</b><i>' + fmtSize(d.size) + ' · ' + fmtDT(d.t) + '</i></span>' +
            '<button class="px-b" data-a="do">Aç</button><button class="px-b del" data-a="dd">Sil</button></div>';
        });
        h += '</div>';
      }
      box.innerHTML = h;
      box.querySelectorAll('[data-a]').forEach(function (b) {
        b.onclick = function () {
          var id = b.closest('[data-id]').getAttribute('data-id'), a = b.getAttribute('data-a');
          if (a === 'ne') { var n = notes.filter(function (x) { return x.id === id; })[0]; if (n) noteEdit(n); }
          if (a === 'nd') ask('Not silinsin mi?', '', [{ text: 'Evet, Sil', cls: 'danger', fn: function () { idbDel('notes', id).then(renderParcelExtra); } }, { text: 'Vazgeç' }]);
          if (a === 'do') { var d = docs.filter(function (x) { return x.id === id; })[0]; if (d) docOpen(d); }
          if (a === 'dd') { var dd = docs.filter(function (x) { return x.id === id; })[0]; ask('Belge ilişkisi kaldırılsın mı?', dd ? dd.name : '', [{ text: 'Evet, Kaldır', cls: 'danger', fn: function () { idbDel('docs', id).then(renderParcelExtra); } }, { text: 'Vazgeç' }]); }
        };
      });
    });
  }

  // ── İlişkili kayıtlar: tüm parsellerdeki not ve belgeleri listele, ara, parsele git ──
  function relItems() {
    return db().then(function (d) {
      return new Promise(function (res) {
        var out = { notes: [], docs: [] }, tx = d.transaction(['notes', 'docs']);
        tx.objectStore('notes').getAll().onsuccess = function (e) { out.notes = e.target.result || []; };
        // belgelerin içeriği (büyük) okunmasın diye yalnız üst bilgileri toplanır
        var rq = tx.objectStore('docs').openCursor();
        rq.onsuccess = function () { var c = rq.result; if (c) { var v = c.value; out.docs.push({ id: v.id, pk: v.pk, title: v.title, loc: v.loc, name: v.name, mime: v.mime, size: v.size, t: v.t }); c.continue(); } };
        tx.oncomplete = function () { res(out); }; tx.onerror = function () { res(out); };
      });
    }).catch(function () { return { notes: [], docs: [] }; });
  }
  function relGroups(data) {
    var g = {};
    data.notes.concat(data.docs).forEach(function (x) {
      var k = x.pk; if (!g[k]) g[k] = { pk: k, title: x.title || '', loc: x.loc || null, notes: [], docs: [], t: 0 };
      if (x.text != null) g[k].notes.push(x); else g[k].docs.push(x);
      if (!g[k].loc && x.loc) g[k].loc = x.loc;
      g[k].t = Math.max(g[k].t, x.e || x.t || 0);
    });
    return Object.keys(g).map(function (k) { var it = g[k], m = /^P\|([^|]*)\|/.exec(k); it.mah = (it.loc && it.loc.mah) || (m ? m[1] : ''); return it; }).sort(function (a, b) { return b.t - a.t; });
  }
  var relQ = '';
  function openRelList() {
    loading(true, 'Kayıtlar aranıyor…');
    relItems().then(function (data) {
      loading(false);
      var groups = relGroups(data), box = $('relList'), qi = $('relQ');
      $('relSum').textContent = groups.length + ' parsel · ' + data.notes.length + ' not · ' + data.docs.length + ' belge';
      qi.value = relQ;
      function render() {
        var q = BZK.norm(relQ), h = '', shown = 0;
        groups.forEach(function (gr, gi) {
          var hay = BZK.norm(gr.title + ' ' + gr.mah + ' ' + gr.notes.map(function (n) { return n.text; }).join(' ') + ' ' + gr.docs.map(function (d) { return d.name; }).join(' '));
          if (q && hay.indexOf(q) < 0) return;
          shown++;
          var last = gr.notes.length ? gr.notes[gr.notes.length - 1].text : '';
          h += '<div class="rel-it" data-g="' + gi + '"><div class="rel-main"><b>' + esc(gr.title || 'Nesne') + '</b>' + (gr.mah ? '<i>' + esc(gr.mah) + '</i>' : '') +
            '<span class="rel-n">' + (gr.notes.length ? '<em class="n">' + gr.notes.length + ' not</em>' : '') + (gr.docs.length ? '<em class="d">' + gr.docs.length + ' belge</em>' : '') + '<em class="t">' + fmtDT(gr.t) + '</em></span>' +
            (last ? '<span class="rel-tx">' + esc(last.length > 90 ? last.slice(0, 90) + '…' : last) + '</span>' : '') +
            (gr.docs.length ? '<span class="rel-docs">' + gr.docs.slice(0, 3).map(function (d) { return esc(d.name); }).join(' · ') + (gr.docs.length > 3 ? ' …' : '') + '</span>' : '') +
            '</div><button class="rel-go">Git ›</button><button class="rel-del" data-del="' + gi + '" aria-label="Sil">✕</button></div>';
        });
        box.innerHTML = h || '<div class="empty-res">' + (groups.length ? 'Aramaya uygun kayıt yok.' : 'Henüz not ya da belge ilişkilendirilmemiş.') + '</div>';
        box.querySelectorAll('.rel-it').forEach(function (el) { el.onclick = function () { relGo(groups[+el.getAttribute('data-g')]); }; });
        box.querySelectorAll('.rel-del').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); relDeleteGroup(groups[+b.getAttribute('data-del')]); }; });
      }
      qi.oninput = function () { relQ = qi.value; render(); };
      $('btnRelClear').onclick = function () { relClearAll(data); };
      render();
      showSheet('sheetRel');
    });
  }
  function relDeleteGroup(gr) {
    if (!gr) return;
    var nn = gr.notes.length, nd = gr.docs.length;
    ask('Kaydı sil', '<b>' + esc(gr.title || 'Nesne') + '</b>' + (gr.mah ? ' · ' + esc(gr.mah) : '') + '<br>' + nn + ' not, ' + nd + ' belge silinecek. Parsel ve dosya silinmez.', [
      { text: 'Sil', cls: 'primary', fn: function () {
        var ps = gr.notes.map(function (n) { return idbDel('notes', n.id); }).concat(gr.docs.map(function (d) { return idbDel('docs', d.id); }));
        Promise.all(ps).then(function () { toast('✓ Kayıt silindi', 1800); openRelList(); });
      } }, { text: 'Vazgeç' }]);
  }
  function relClearAll(data) {
    var nn = (data.notes || []).length, nd = (data.docs || []).length;
    if (!nn && !nd) { toast('Silinecek kayıt yok', 1800); return; }
    ask('Tümünü Sil', 'Tüm <b>' + nn + ' not</b> ve <b>' + nd + ' belge</b> kalıcı olarak silinsin mi? Parseller ve harita dosyaları silinmez.', [
      { text: 'Hepsini Sil', cls: 'primary', fn: function () {
        db().then(function (d) { var tx = d.transaction(['notes', 'docs'], 'readwrite'); tx.objectStore('notes').clear(); tx.objectStore('docs').clear(); tx.oncomplete = function () { toast('✓ Tüm kayıtlar silindi', 2000); openRelList(); }; tx.onerror = function () { openRelList(); }; }).catch(function () { });
      } }, { text: 'Vazgeç' }]);
  }
  // kayda ait parseli bul: önce haritadaki dosyalar, sonra kayıtlı dosyalar, en son kayıtlı konum
  function relGo(gr) {
    var m = /^P\|([^|]*)\|([^|]*)\|([^|]*)$/.exec(gr.pk), hit = null;
    // 1) kaydın yapıldığı dosya ve nesne, 2) mahalle+ada+parsel tam eşleşme, 3) ada+parsel
    var exact = function (ds) { return gr.loc && gr.loc.id === ds.id && ds.features[gr.loc.fi] && !ds.features[gr.loc.fi].del ? gr.loc.fi : -1; };
    var byKey = function (ds, strict) {
      if (!m) return -1;
      for (var i = 0; i < (ds.parcels || []).length; i++) { var p = ds.parcels[i]; if (trU(p.ada) === m[2] && trU(p.parsel) === m[3] && (strict ? trU(p.mahalle) === m[1] : true)) return p.fi; }
      return -1;
    };
    var match = function (ds) { var r = exact(ds); return r >= 0 ? r : byKey(ds, true); };
    for (var j = 0; j < datasets.length && !hit; j++) { var e = exact(datasets[j]); if (e >= 0) hit = { ds: datasets[j], fi: e }; }
    for (var k = 0; k < datasets.length && !hit; k++) { var e2 = byKey(datasets[k], true); if (e2 >= 0) hit = { ds: datasets[k], fi: e2 }; }
    if (!hit && !(gr.loc && shelf.some(function (r) { return r.id === gr.loc.id; }))) for (var q = 0; q < datasets.length && !hit; q++) { var e3 = byKey(datasets[q], false); if (e3 >= 0) hit = { ds: datasets[q], fi: e3 }; }
    if (hit) { closeSheets(); focusFeature(hit.ds, hit.fi); return; }
    var sh = gr.loc && shelf.filter(function (r) { return r.id === gr.loc.id; })[0];
    if (sh) { toast(sh.name + ' açılıyor…', 1800); restoreFromShelf(sh).then(function (ds) { if (!ds) return; var fi2 = match(ds); if (fi2 >= 0) setTimeout(function () { focusFeature(ds, fi2); }, 300); }); return; }
    if (gr.loc && gr.loc.ll) { closeSheets(); map.setView([gr.loc.ll[1], gr.loc.ll[0]], Math.max(map.getZoom(), 17)); toast('Parselin dosyası haritada değil; kayıtlı konuma gidildi', 3500); return; }
    toast('Bu parselin dosyası açık değil. İlgili dosyayı açıp yeniden deneyin.', 4000);
  }
  // ── Not ekle / düzenle ──
  var noteCur = null;
  function noteEdit(n) {
    if (!curInfo) return;
    noteCur = n || null;
    $('noteTitle').textContent = n ? 'Notu Düzenle' : 'Not Ekle';
    $('noteFor').textContent = curInfo.title + (curInfo.pc && curInfo.pc.mahalle ? ' · ' + curInfo.pc.mahalle : '');
    $('noteText').value = n ? n.text : '';
    $('noteModal').classList.remove('hidden');
    setTimeout(function () { $('noteText').focus(); }, 150);
  }
  $('noteCancel').onclick = function () { $('noteModal').classList.add('hidden'); };
  $('noteSave').onclick = function () {
    var tx = $('noteText').value.trim();
    if (!tx) { toast('Not boş'); return; }
    var o = noteCur ? { id: noteCur.id, pk: noteCur.pk, text: tx, t: noteCur.t, e: Date.now(), title: noteCur.title, loc: noteCur.loc || curInfo.loc } : { id: newId('n'), pk: curInfo.pk, text: tx, t: Date.now(), title: curInfo.title, loc: curInfo.loc };
    idbPut('notes', o).then(function () { $('noteModal').classList.add('hidden'); toast('Not kaydedildi'); renderParcelExtra(); })
      .catch(function () { toast('Not kaydedilemedi', 3000); });
  };

  // ── Belge ilişkilendir ──
  $('docInput').addEventListener('change', function (e) {
    var files = Array.prototype.slice.call(e.target.files || []); e.target.value = '';
    if (!files.length || !curInfo) return;
    var pk = curInfo.pk, title = curInfo.title, loc = curInfo.loc, k = 0, ok = 0;
    loading(true, 'Belge ekleniyor…');
    (function next() {
      if (k >= files.length) { loading(false); toast(ok + ' belge parsele ilişkilendirildi', 3000); renderParcelExtra(); return; }
      var f = files[k++];
      if (f.size > 40 * 1048576) { toast(f.name + ' çok büyük (40 MB üstü)', 3500); next(); return; }
      var rd = new FileReader();
      rd.onload = function () {
        idbPut('docs', { id: newId('d'), pk: pk, title: title, loc: loc, name: f.name, mime: guessMime(f.name, f.type), size: f.size, t: Date.now(), buf: rd.result })
          .then(function () { ok++; next(); }).catch(function () { toast('Kayıt alanı dolu olabilir', 3500); next(); });
      };
      rd.onerror = function () { next(); };
      rd.readAsArrayBuffer(f);
    })();
  });
  function docPick(cam) {
    if (!curInfo) return;
    var inp = $('docInput');
    if (cam) {
      inp.setAttribute('accept', 'image/*'); inp.setAttribute('capture', 'environment'); inp.removeAttribute('multiple');
      if (Android && Android.setCapture) { try { Android.setCapture(); } catch (e) { /* yok */ } }
    } else { inp.removeAttribute('accept'); inp.removeAttribute('capture'); inp.setAttribute('multiple', ''); }
    inp.click();
  }
  function docLink() {
    if (!curInfo) return;
    ask('Parseli İlişkilendir', curInfo.title + ' ile ilişkilendirilecek belgeyi seçin ya da fotoğraf çekin. Belge uygulama içinde saklanır.', [
      { text: 'Belge / Fotoğraf Seç', cls: 'primary', fn: function () { docPick(false); } },
      { text: 'Fotoğraf Çek', fn: function () { docPick(true); } },
      { text: 'Vazgeç' }]);
  }
  var docViewCur = null, docViewUrl = null;
  function docOpen(d) {
    if (docKind(d) === 'img') {
      docViewCur = d;
      if (docViewUrl) URL.revokeObjectURL(docViewUrl);
      docViewUrl = URL.createObjectURL(new Blob([d.buf], { type: d.mime }));
      $('docImg').src = docViewUrl; $('docName').textContent = d.name;
      $('docModal').classList.remove('hidden');
      return;
    }
    openDocExt(d.name, d.mime, new Uint8Array(d.buf), 'open');
  }
  $('docClose').onclick = function () { $('docModal').classList.add('hidden'); };
  $('docExt').onclick = function () { if (docViewCur) openDocExt(docViewCur.name, docViewCur.mime, new Uint8Array(docViewCur.buf), 'open'); };
  $('docShare').onclick = function () { if (docViewCur) openDocExt(docViewCur.name, docViewCur.mime, new Uint8Array(docViewCur.buf), 'share'); };

  // ── PDF rapor ──
  var LOGO_IMG = new Image(); LOGO_IMG.src = 'logo.png';
  function groundRing(ds, f) {
    var geo = BZK.CRS[ds.crs.key] && BZK.CRS[ds.crs.key].geo;
    if (!geo) return vertexList(ds, f);
    // coğrafi koordinat: kroki ve kenar uzunlukları için yerel metreye çevrilir
    var ring = f.g === 'A' ? f.c[0][0] : (f.g === 'L' ? f.c[0] : [f.c]);
    var ll = BZK.fromMerc((f.bb[0] + f.bb[2]) / 2, (f.bb[1] + f.bb[3]) / 2), r = Math.PI / 180;
    var ky = 111132.954 - 559.822 * Math.cos(2 * ll[1] * r) + 1.175 * Math.cos(4 * ll[1] * r), kx = 111412.84 * Math.cos(ll[1] * r) - 93.5 * Math.cos(3 * ll[1] * r);
    var out = ring.map(function (p) { var q = ds.tr.pre(p); return [(q[0] - ll[0]) * kx, (q[1] - ll[1]) * ky]; });
    if (f.g === 'A' && out.length > 1) out.pop();
    return out;
  }
  // ── Kroki: kuzey yukarı, ölçekli; köşe no ve kenar uzunlukları çakışmadan yerleşir ──
  function drawSketch(ctx, bx, by, bw, maxH, ds, f) {
    var FONT = 'Roboto, Arial, sans-serif', NAVY = '#0f2a3d', MUT = '#5f6f7a';
    var font = function (sz, w) { ctx.font = (w || 400) + ' ' + sz + 'px ' + FONT; };
    var gr = groundRing(ds, f), isA = f.g === 'A', n = gr.length;
    var mnx = Infinity, mny = Infinity, mxx = -Infinity, mxy = -Infinity;
    gr.forEach(function (p) { mnx = Math.min(mnx, p[0]); mxx = Math.max(mxx, p[0]); mny = Math.min(mny, p[1]); mxy = Math.max(mxy, p[1]); });
    var dx = Math.max(mxx - mnx, 0.01), dy = Math.max(mxy - mny, 0.01);
    var padX = 78, padT = 70, padB = 96;     // etiketler, kuzey oku ve ölçek için pay
    var sc = (bw - 2 * padX) / dx;
    var bh = Math.round(Math.max(360, Math.min(maxH, dy * sc + padT + padB)));
    sc = Math.min(sc, (bh - padT - padB) / dy);
    var cx = (mnx + mxx) / 2, cy = (mny + mxy) / 2, ox = bx + bw / 2, oy = by + padT + (bh - padT - padB) / 2;
    var P = function (p) { return [ox + (p[0] - cx) * sc, oy - (p[1] - cy) * sc]; };
    var Q = gr.map(P);
    ctx.save();
    ctx.fillStyle = '#ffffff'; ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#c9d3dc'; ctx.lineWidth = 1.5; ctx.strokeRect(bx + .5, by + .5, bw - 1, bh - 1);
    ctx.beginPath(); ctx.rect(bx + 1, by + 1, bw - 2, bh - 2); ctx.clip();
    // ince ızgara (ölçek hissi için)
    var target = (bw / 5) / sc, pw = Math.pow(10, Math.floor(Math.log10(target)));
    var step = [1, 2, 5, 10].map(function (k) { return k * pw; }).filter(function (v) { return v <= target; }).pop() || pw;
    ctx.strokeStyle = '#eef2f5'; ctx.lineWidth = 1;
    var gx0 = Math.floor((cx - (bw / 2) / sc) / step) * step, gy0 = Math.floor((cy - bh / sc) / step) * step;
    for (var gx = gx0; gx < cx + bw / sc; gx += step) { var X = P([gx, 0])[0]; ctx.beginPath(); ctx.moveTo(X, by); ctx.lineTo(X, by + bh); ctx.stroke(); }
    for (var gy = gy0; gy < cy + bh / sc; gy += step) { var Y = P([0, gy])[1]; ctx.beginPath(); ctx.moveTo(bx, Y); ctx.lineTo(bx + bw, Y); ctx.stroke(); }
    // komşu parseller (gri) ve yapı / irtifak (renkli)
    var fb = f.bb, mw = (fb[2] - fb[0]) * 1.2 + 1, mh = (fb[3] - fb[1]) * 1.2 + 1, near = function (ob) { return !(ob[0] > fb[2] + mw || ob[2] < fb[0] - mw || ob[1] > fb[3] + mh || ob[3] < fb[1] - mh); };
    var path = function (r, close) { ctx.beginPath(); r.forEach(function (p, i) { var q = P(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); if (close) ctx.closePath(); };
    var nbLabels = [], nb = 0;
    (ds.parcels || []).forEach(function (np) {
      if (nb > 200) return;
      var nf = ds.features[np.fi]; if (!nf || nf === f || nf.g !== 'A' || nf.del || !near(nf.bb)) return;
      nb++; var r2 = groundRing(ds, nf);
      path(r2, true); ctx.strokeStyle = '#a7b3bd'; ctx.lineWidth = 1.3; ctx.stroke();
      var sx = 0, sy = 0; r2.forEach(function (p) { sx += p[0]; sy += p[1]; });
      nbLabels.push({ q: P([sx / r2.length, sy / r2.length]), t: (np.ada ? np.ada + '/' : '') + np.parsel });
    });
    var nr = 0;
    ds.features.forEach(function (of) {
      if (nr > 400 || of === f || of.del || (of.g !== 'A' && of.g !== 'L') || layerTk(ds, of.layer) !== 2 || !near(of.bb)) return;
      if (ds.layers[of.layer] && ds.layers[of.layer].visible === false) return;
      nr++; path(groundRing(ds, of), of.g === 'A'); ctx.strokeStyle = S.otherColor || TK_RED; ctx.lineWidth = 1.8; ctx.stroke();
    });
    // seçili parsel
    path(gr, isA);
    if (isA) { ctx.fillStyle = 'rgba(22,163,74,.10)'; ctx.fill(); }
    ctx.strokeStyle = '#111'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.stroke();
    // ── etiket yerleşimi: çakışma denetimi ──
    var boxes = [];
    // sabit alanlar: kuzey oku (sağ üst), ölçek (sol alt), açıklama (alt)
    boxes.push([bx + bw - 100, by, bx + bw, by + 110], [bx, by + bh - 70, bx + bw, by + bh]);
    var hit = function (r) {
      if (r[0] < bx + 4 || r[2] > bx + bw - 4 || r[1] < by + 4 || r[3] > by + bh - 4) return true;
      for (var i = 0; i < boxes.length; i++) { var b = boxes[i]; if (r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1]) return true; }
      return false;
    };
    var segHit = function (r, skip) {   // seçili parsel kenarlarına değiyor mu (skip: etiketin kendi kenarı)
      for (var i = 0; i < (isA ? n : n - 1); i++) { if (i !== skip && segRect(Q[i], Q[(i + 1) % n], r)) return true; }
      return false;
    };
    var cen = (function () { var sx = 0, sy = 0; Q.forEach(function (q) { sx += q[0]; sy += q[1]; }); return [sx / n, sy / n]; })();
    // köşe noktaları: içi boş küçük daire (balastro)
    Q.forEach(function (q) { ctx.beginPath(); ctx.arc(q[0], q[1], 3.75, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 1.3; ctx.strokeStyle = '#111'; ctx.stroke(); boxes.push([q[0] - 5, q[1] - 5, q[0] + 5, q[1] + 5]); });
    var halo = function (t, x, y, col) { ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineJoin = 'round'; ctx.strokeText(t, x, y); ctx.fillStyle = col; ctx.fillText(t, x, y); };
    // köşe numaraları (dışarıda)
    var numFs = n > 80 ? 14 : n > 45 ? 15.5 : 17;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    Q.forEach(function (q, i) {
      var qa = Q[(i - 1 + n) % n], qb = Q[(i + 1) % n];
      if (!isA) { if (i === 0) qa = [2 * q[0] - qb[0], 2 * q[1] - qb[1]]; if (i === n - 1) qb = [2 * q[0] - qa[0], 2 * q[1] - qa[1]]; }
      var ux = q[0] - qa[0], uy = q[1] - qa[1], vx = q[0] - qb[0], vy = q[1] - qb[1];
      var lu = Math.hypot(ux, uy) || 1, lv = Math.hypot(vx, vy) || 1;
      var ex = ux / lu + vx / lv, ey = uy / lu + vy / lv, le = Math.hypot(ex, ey);
      if (le < 1e-3) { ex = -uy / lu; ey = ux / lu; le = 1; }
      ex /= le; ey /= le;
      if (isA && pointInPoly([q[0] + ex * 6, q[1] + ey * 6], Q)) { ex = -ex; ey = -ey; }
      var t = String(i + 1); font(numFs, 800); var tw = ctx.measureText(t).width, th = numFs;
      var base = Math.atan2(ey, ex), best = null;
      [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05].some(function (da) {
        return [15, 24, 34, 46].some(function (d) {
          var a = base + da, x = q[0] + Math.cos(a) * d, y = q[1] + Math.sin(a) * d;
          var r = [x - tw / 2 - 2, y - th / 2 - 1, x + tw / 2 + 2, y + th / 2 + 1];
          if (!hit(r) && !segHit(r) && !(isA && pointInPoly([x, y], Q))) { best = { x: x, y: y, r: r, d: d }; return true; }
          return false;
        });
      });
      if (!best) { var x = q[0] + ex * 22, y = q[1] + ey * 22; best = { x: x, y: y, r: [x - tw / 2 - 2, y - th / 2 - 1, x + tw / 2 + 2, y + th / 2 + 1], d: 22 }; }
      if (best.d > 20) {   // uzaktaysa ince kılavuz çizgi
        var a2 = Math.atan2(best.y - q[1], best.x - q[0]);
        ctx.strokeStyle = 'rgba(17,17,17,.45)'; ctx.lineWidth = 0.9; ctx.beginPath();
        ctx.moveTo(q[0] + Math.cos(a2) * 5, q[1] + Math.sin(a2) * 5); ctx.lineTo(best.x - Math.cos(a2) * (tw / 2 + 3), best.y - Math.sin(a2) * (th / 2 + 1)); ctx.stroke();
      }
      halo(t, best.x, best.y + 0.5, '#111');
      boxes.push(best.r);
    });
    // kenar uzunlukları (kenara paralel, dışta; sığmayan atlanır — tümü koordinat tablosunda)
    var nE = isA ? n : n - 1, skipped = 0;
    if (n <= 120) for (var i = 0; i < nE; i++) {
      var A = gr[i], B = gr[(i + 1) % n], Lm = Math.hypot(B[0] - A[0], B[1] - A[1]);
      var qa = Q[i], qb = Q[(i + 1) % n], pl = Math.hypot(qb[0] - qa[0], qb[1] - qa[1]);
      var lt = fmt(Lm, 2); font(15.5, 700); var tw = ctx.measureText(lt).width;
      if (pl < tw + 14) { skipped++; continue; }
      var ang = Math.atan2(qb[1] - qa[1], qb[0] - qa[0]), rot = ang; if (rot > Math.PI / 2 || rot < -Math.PI / 2) rot += Math.PI;
      var nx = -(qb[1] - qa[1]) / pl, ny = (qb[0] - qa[0]) / pl, mx = (qa[0] + qb[0]) / 2, my = (qa[1] + qb[1]) / 2;
      if (isA ? pointInPoly([mx + nx * 6, my + ny * 6], Q) : ((mx - cen[0]) * nx + (my - cen[1]) * ny < 0)) { nx = -nx; ny = -ny; }
      var placed = false, cand = [];
      [1, -1].forEach(function (sd) { [0.5, 0.36, 0.64].forEach(function (tt) { [14, 21, 29].forEach(function (off) { cand.push([sd, tt, off]); }); }); });
      cand.some(function (cd) {
        var off = cd[2] * cd[0], px = qa[0] + (qb[0] - qa[0]) * cd[1], py = qa[1] + (qb[1] - qa[1]) * cd[1];
        var x = px + nx * off, y = py + ny * off, c = Math.abs(Math.cos(rot)), sn = Math.abs(Math.sin(rot));
        var hw = (tw / 2 + 2) * c + 8 * sn, hh = (tw / 2 + 2) * sn + 8 * c, r = [x - hw, y - hh, x + hw, y + hh];
        if (hit(r) || segHit(r, i)) return false;
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot); halo(lt, 0, 0.5, '#b42318'); ctx.restore();
        boxes.push(r); placed = true; return true;
      });
      if (!placed) skipped++;
    }
    // komşu parsel numaraları (boş yerde)
    font(17, 600);
    nbLabels.forEach(function (o) { var tw = ctx.measureText(o.t).width, r = [o.q[0] - tw / 2 - 2, o.q[1] - 10, o.q[0] + tw / 2 + 2, o.q[1] + 10]; if (hit(r)) return; halo(o.t, o.q[0], o.q[1], '#7d8a95'); boxes.push(r); });
    ctx.restore();
    // kuzey oku
    var nx0 = bx + bw - 50, ny0 = by + 26;
    ctx.fillStyle = NAVY; ctx.beginPath(); ctx.moveTo(nx0, ny0); ctx.lineTo(nx0 + 14, ny0 + 40); ctx.lineTo(nx0, ny0 + 31); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = NAVY; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(nx0, ny0); ctx.lineTo(nx0 - 14, ny0 + 40); ctx.lineTo(nx0, ny0 + 31); ctx.closePath(); ctx.stroke();
    font(22, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText('K', nx0, ny0 + 66);
    // ölçek çubuğu (dörtlü bölmeli)
    var sl = step * sc, sx0 = bx + 26, sy0 = by + bh - 38;
    for (var k = 0; k < 4; k++) { ctx.fillStyle = k % 2 ? '#fff' : NAVY; ctx.fillRect(sx0 + k * sl / 4, sy0, sl / 4, 8); }
    ctx.strokeStyle = NAVY; ctx.lineWidth = 1.5; ctx.strokeRect(sx0, sy0, sl, 8);
    ctx.fillStyle = NAVY; font(16, 700); ctx.textAlign = 'left'; ctx.fillText('0', sx0 - 4, sy0 - 7);
    ctx.textAlign = 'center'; ctx.fillText(fmt(step, step < 1 ? 1 : 0) + ' m', sx0 + sl, sy0 - 7);
    ctx.fillStyle = MUT; font(15, 500); ctx.fillText('Ölçek ≈ 1/' + niceScale(1 / sc * 1240 / 0.21), sx0 + sl / 2, sy0 + 28);
    // açıklama
    ctx.textAlign = 'right'; ctx.fillStyle = MUT; font(15.5, 500);
    ctx.fillText('○ köşe noktası ve no  ·  kırmızı: kenar uzunluğu (m)' + (nb ? '  ·  gri: komşu parsel' : '') + (nr ? '  ·  renkli: yapı / irtifak' : ''), bx + bw - 18, by + bh - 34);
    if (skipped) ctx.fillText('Kısa kenarların uzunlukları koordinat tablosunda verilmiştir.', bx + bw - 18, by + bh - 14);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    return by + bh;
  }
  function niceScale(v) { var p = Math.pow(10, Math.floor(Math.log10(v))), m = [1, 1.25, 2, 2.5, 5, 10].filter(function (k) { return k * p >= v; })[0] || 10; return Math.round(m * p).toLocaleString('tr-TR'); }
  function pointInPoly(pt, poly) {
    var c = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var a = poly[i], b = poly[j];
      if (((a[1] > pt[1]) !== (b[1] > pt[1])) && (pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0])) c = !c;
    }
    return c;
  }
  function segRect(a, b, r) {   // doğru parçası dikdörtgene değiyor mu (Liang–Barsky)
    var t0 = 0, t1 = 1, dx = b[0] - a[0], dy = b[1] - a[1];
    var ps = [-dx, dx, -dy, dy], qs = [a[0] - r[0], r[2] - a[0], a[1] - r[1], r[3] - a[1]];
    for (var i = 0; i < 4; i++) {
      if (ps[i] === 0) { if (qs[i] < 0) return false; }
      else { var t = qs[i] / ps[i]; if (ps[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; } }
    }
    return true;
  }
  var DISCLAIMER = ['BİLGİ AMAÇLIDIR. RESMİ İŞLERDE KULLANILMAZ.', 'RESMİ İŞLERDE KULLANILACAK KOORDİNATLAR İLGİLİ KADASTRO MÜDÜRLÜKLERİNDEN TEMİN EDİLMELİDİR.'];
  function makeParcelPdf(info) {
    var ds = info.ds, f = info.f, pc = info.pc, ms = info.ms;
    var crs = BZK.CRS[ds.crs.key] || {}, geo = !!crs.geo;
    var W = 1240, H = 1754, M = 70, CW = W - 2 * M, pages = [], cv, ctx, y, sketchPage = -1;
    var NAVY = '#0f2a3d', GRN = '#16a34a', MUT = '#5f6f7a', LINE = '#d5dde4';
    var FONT = 'Roboto, Arial, sans-serif';
    function font(sz, w) { ctx.font = (w || 400) + ' ' + sz + 'px ' + FONT; }
    function newPage() {
      cv = document.createElement('canvas'); cv.width = W; cv.height = H; ctx = cv.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
      var g = ctx.createLinearGradient(0, 0, 0, 150); g.addColorStop(0, '#173d57'); g.addColorStop(1, NAVY);
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, 150);
      ctx.fillStyle = GRN; ctx.fillRect(0, 150, W, 6);
      try { if (LOGO_IMG.complete && LOGO_IMG.naturalWidth) { ctx.save(); ctx.beginPath(); ctx.arc(M + 52, 75, 52, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.clip(); ctx.drawImage(LOGO_IMG, M, 23, 104, 104); ctx.restore(); } } catch (e) { /* logo yok */ }
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      font(44, 800); ctx.fillText('PARSEL BİLGİ RAPORU', W / 2, 78);
      font(22, 600); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillText('BOZOKLU HAN HARİTA OKUYUCU', W / 2, 116);
      ctx.textAlign = 'right'; font(20, 500); ctx.fillStyle = 'rgba(255,255,255,.85)';
      var now = new Date(); ctx.fillText(now.toLocaleDateString('tr-TR'), W - M, 66); ctx.fillText(now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }), W - M, 96);
      ctx.textAlign = 'left';
      pages.push(cv); y = 200;
    }
    function need(h) { if (y + h > H - 118) newPage(); }
    function section(t) {
      need(80); y += 14;
      ctx.fillStyle = NAVY; font(28, 800); ctx.textAlign = 'left'; ctx.fillText(t, M, y + 28);
      ctx.fillStyle = GRN; ctx.fillRect(M, y + 42, 70, 4); ctx.fillStyle = LINE; ctx.fillRect(M + 70, y + 43.5, CW - 70, 1.5);
      y += 62;
    }
    function wrap(text, maxW) {
      var out = []; String(text).split(/\n/).forEach(function (para) {
        var words = para.split(/\s+/), line = '';
        words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; });
        out.push(line);
      });
      return out;
    }
    function kvRows(rows) {
      var lw = 330, rh = 44;
      lw = Math.round(CW * 0.38);
      rows.forEach(function (r, i) {
        font(22, 700); var lines = wrap(r[1], CW - lw - 30); var hh = Math.max(rh, lines.length * 30 + 14);
        need(hh);
        ctx.fillStyle = '#eef3f7'; ctx.fillRect(M, y, lw, hh);
        ctx.strokeStyle = '#b9c6d2'; ctx.lineWidth = 1; ctx.strokeRect(M + .5, y + .5, lw, hh); ctx.strokeRect(M + lw + .5, y + .5, CW - lw - 1, hh);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#3d4d59'; font(21, 600); ctx.fillText(r[0], M + 14, y + hh / 2 + 7);
        ctx.fillStyle = '#16232d'; font(22, 700);
        var ty0 = y + hh / 2 + 7 - (lines.length - 1) * 15;
        lines.forEach(function (ln, j) { ctx.fillText(ln, M + lw + 14, ty0 + j * 30); });
        ctx.textAlign = 'left';
        y += hh;
      });
      y += 10;
    }
    newPage();
    // başlık kartı
    var t1 = info.title, t2 = [pc && pc.il, pc && pc.ilce, pc && pc.mahalle].filter(Boolean).join(' / ');
    var cardH = (t2 || (S.user || {}).name) ? 110 : 80;
    ctx.fillStyle = '#eef4f8'; ctx.fillRect(M, y, CW, cardH); ctx.fillStyle = GRN; ctx.fillRect(M, y, 8, cardH);
    ctx.fillStyle = NAVY; font(40, 800); ctx.fillText(t1, M + 30, y + 52);
    if (t2) { ctx.fillStyle = MUT; font(25, 600); ctx.fillText(t2, M + 30, y + 92); }
    var UU = S.user || {};
    if (UU.name) {   // hazırlayan (sağda)
      ctx.textAlign = 'right'; ctx.fillStyle = MUT; font(18, 600); ctx.fillText('HAZIRLAYAN', M + CW - 24, y + 30);
      ctx.fillStyle = NAVY; font(24, 800); ctx.fillText(UU.name, M + CW - 24, y + 60);
      if (UU.title || UU.org) { ctx.fillStyle = MUT; font(18, 500); ctx.fillText([UU.title, UU.org].filter(Boolean).join(' · '), M + CW - 24, y + 88); }
      ctx.textAlign = 'left';
    }
    y += cardH + 16;

    // bilgiler
    section('Parsel Bilgileri');
    var pts = vertexList(ds, f), cll = centerLL(ds, f);
    var rows = [], P0 = f.props || {};
    var prop = function (rx) { for (var k in P0) if (rx.test(k) && P0[k] != null && String(P0[k]).trim() !== '' && typeof P0[k] !== 'object') return String(P0[k]).trim(); return ''; };
    if (pc && ds.isTkgm) {   // TKGM Parsel Sorgu öznitelik bilgisi (aynı sıra) + hesaplananlar
      var dash = function (v) { return v ? v : '-'; };
      rows.push(['İl', dash(prop(/^il(ad|adi)?$/i))]);
      rows.push(['İlçe', dash(prop(/^ilce(ad|adi)?$/i))]);
      rows.push(['Mahalle/Köy', dash(pc.mahalle || prop(/^mahalle(ad|adi)?$/i))]);
      rows.push(['Mahalle No', dash(prop(/^mahalle(id|no)$/i))]);
      rows.push(['Ada', dash(pc.ada || prop(/^ada(no)?$/i))]);
      rows.push(['Parsel', dash(pc.parsel || prop(/^parsel(no)?$/i))]);
      rows.push(['Tapu Alanı', dash(prop(/^(alan|tapualan|tapualani)$/i))]);
      rows.push(['Nitelik', dash(prop(/^(nitelik|nitelikad|nitelikadi)$/i))]);
      rows.push(['Mevkii', dash(prop(/^mevki+(ad|adi)?$/i))]);
      rows.push(['Zemin Tip', dash(prop(/^zemin(tip|tipi|turu|tipad)$/i))]);
      rows.push(['Pafta', dash(prop(/^pafta(no|ad|adi)?$/i))]);
    } else if (pc) {
      var il = pc.il || prop(/^il(ad|adi)?$/i), ilce = pc.ilce || prop(/^ilce(ad|adi)?$/i);
      if (il) rows.push(['İl', il]);
      if (ilce) rows.push(['İlçe', ilce]);
      if (pc.mahalle) rows.push(['Mahalle / Köy', pc.mahalle]);
      var mevki = prop(/^mevki+(ad|adi)?$/i), pafta = prop(/^pafta(no|ad|adi)?$/i);
      if (mevki) rows.push(['Mevki', mevki]);
      if (pafta) rows.push(['Pafta', pafta]);
      rows.push(['Ada / Parsel', (pc.ada || '?') + ' / ' + pc.parsel]);
    }
    if (ms && f.g === 'A') rows.push([ds.isTkgm ? 'Hesaplanan Alan' : 'Hesaplanan alan', fmt(ms.area, 2) + ' m²']);
    var nitelik = ds.isTkgm ? '' : prop(/^(nitelik|nitelikad|nitelikadi|cins|cinsi)$/i);
    if (nitelik) rows.push(['Nitelik', nitelik]);
    if (ms) rows.push([f.g === 'A' ? 'Çevre' : 'Uzunluk', fmt(ms.length, 2) + ' m']);
    if (f.g === 'A') rows.push([ds.isTkgm ? 'Köşe Sayısı' : 'Köşe sayısı', String(pts.length)]);
    rows.push([ds.isTkgm ? 'Koordinat Sistemi' : 'Koordinat sistemi', crs.name || ds.crs.key]);
    rows.push(['Dosya / Tabaka', ds.name + (ds.layers[f.layer] ? ' · ' + ds.layers[f.layer].name : '')]);
    // TKGM'den getirilen parselde yalnız yukarıdaki bilgiler yazılır; diğer dosyalarda öznitelikler de eklenir
    if (!ds.isTkgm) {
      var SKIP_RX = /^(gml:id|handle|entityhandle|fid|objectid|ogc_fid|shape_(length|area|leng)|layer|linetype|color|lineweight|mevki+(ad|adi)?|pafta(no|ad|adi)?|nitelik|nitelikad|nitelikadi|cins|cinsi)$/i;
      Object.keys(P0).forEach(function (k) { var v = P0[k]; if (SKIP_RX.test(k) || HIDE_PROPS.test(k) || v == null || v === '' || typeof v === 'object') return; rows.push([k, String(v)]); });
    }
    kvRows(rows);

    // kroki
    if (f.g === 'A' || f.g === 'L') {
      var room = H - 118 - y - 90;
      if (room < 540) { newPage(); room = H - 118 - y - 90; }   // kroki küçük kalmasın
      var sk = drawSketch(ctx, M, y + 76, CW, Math.min(room - 56, 820), ds, f);
      section('Kroki');
      // kroki alt bilgisi
      ctx.textAlign = 'center'; ctx.fillStyle = '#9a1c1c'; font(16, 700);
      ctx.fillText(DISCLAIMER[0], W / 2, sk + 26); ctx.fillText(DISCLAIMER[1], W / 2, sk + 48);
      sketchPage = pages.length - 1;
      ctx.textAlign = 'left';
      y = sk + 64;
    }

    function coordGrid(cols, rows2) {   // iki sütunlu koordinat tablosu; sayfa taşarsa devam eder
      var gW = (CW - 24) / 2, RH = 36, twoCol = rows2.length > 1;
      var drawHead = function (gx) {
        ctx.fillStyle = NAVY; ctx.fillRect(gx, y, gW, 42); ctx.fillStyle = '#fff'; font(19, 800);
        var x = gx; cols.forEach(function (c) { ctx.textAlign = 'center'; ctx.fillText(c[0], x + c[1] * gW / 2, y + 28); x += c[1] * gW; }); ctx.textAlign = 'left';
      };
      var k0 = 0;
      while (k0 < rows2.length) {
        var avail = Math.floor((H - 118 - y - 42) / RH);
        if (avail < 3) { newPage(); continue; }
        var per = twoCol ? Math.min(avail, Math.ceil((rows2.length - k0) / 2)) : Math.min(avail, rows2.length - k0);
        drawHead(M); if (twoCol && k0 + per < rows2.length) drawHead(M + gW + 24);
        var y0 = y + 42;
        for (var c2 = 0; c2 < (twoCol ? 2 : 1); c2++) {
          var gx = M + c2 * (gW + 24);
          for (var r = 0; r < per; r++) {
            var row = rows2[k0 + c2 * per + r]; if (!row) break;
            var yy = y0 + r * RH;
            if (r % 2) { ctx.fillStyle = '#f5f8fa'; ctx.fillRect(gx, yy, gW, RH); }
            var x = gx;
            row.forEach(function (v, j) { var cw = cols[j][1] * gW; ctx.strokeStyle = '#b9c6d2'; ctx.lineWidth = 1; ctx.strokeRect(x + .5, yy + .5, cw, RH); ctx.fillStyle = '#16232d'; ctx.font = (j === 0 ? 800 : 500) + ' 19px ' + FONT; ctx.textAlign = 'center'; ctx.fillText(v, x + cw / 2, yy + 24); x += cw; });
            ctx.textAlign = 'left';
          }
          ctx.fillStyle = LINE; ctx.fillRect(gx, y0 + per * RH, gW, 1.5);
        }
        k0 += per * (twoCol ? 2 : 1);
        y = y0 + per * RH + 10;
      }
      return y - 2;
    }
    // koordinat tablosu
    if (pts.length) {
      need(80 + 42 + 36 * 3 + 30);
      section((f.g === 'P' || f.g === 'T' ? 'Koordinat' : 'Köşe Koordinatları') + (crs.short ? ' (' + crs.short + ')' : ''));
      var dc = geo ? 7 : cdec();
      var gW = (CW - 24) / 2, cols = [['No', 0.14], [geo ? 'Boylam' : 'Y (Sağa)', 0.32], [geo ? 'Enlem' : 'X (Yukarı)', 0.32], ['Kenar', 0.22]];
      var gr2 = (f.g === 'A' || f.g === 'L') ? groundRing(ds, f) : null;
      var rows2 = pts.map(function (p, i) {
        var edge = gr2 && (f.g === 'A' || i < pts.length - 1) ? Math.hypot(gr2[(i + 1) % gr2.length][0] - gr2[i][0], gr2[(i + 1) % gr2.length][1] - gr2[i][1]) : NaN;
        return [String(i + 1), fix(p[0], dc), fix(p[1], dc), isFinite(edge) ? fmt(edge, 2) : ''];
      });
      y = coordGrid(cols, rows2);
      ctx.fillStyle = LINE; ctx.fillRect(M, y, CW, 1.5); y += 8;
      // coğrafi köşe koordinatları (WGS84 enlem / boylam, ondalık derece) — ayarla açılıp kapanır
      if (S.pdfGeo !== false && !geo && (f.g === 'A' || f.g === 'L' || f.g === 'P' || f.g === 'T')) {
        var gll = vertexLL(ds, f);
        if (gll.every(function (q) { return q && isFinite(q[0]) && isFinite(q[1]); })) {
          y += 6; var gNeed = 80 + 42 + Math.ceil(gll.length / 2) * 36 + 10;
          need(gNeed <= H - 118 - 230 ? gNeed : 80 + 42 + 36 * 3);   // sığıyorsa tablo bölünmeden
          section(f.g === 'P' || f.g === 'T' ? 'Coğrafi Koordinat (WGS84)' : 'Coğrafi Köşe Koordinatları (WGS84)');
          var gcols = [['No', 0.16], ['Enlem (°)', 0.42], ['Boylam (°)', 0.42]];
          var grows = gll.map(function (q, i) { return [String(i + 1), q[1].toFixed(8), q[0].toFixed(8)]; });
          y = coordGrid(gcols, grows);
          ctx.fillStyle = LINE; ctx.fillRect(M, y, CW, 1.5); y += 8;
        }
      }
      if (ds.isTkgm && !geo) { need(36); ctx.fillStyle = MUT; font(19, 500); ctx.fillText('TKGM\'den alınan coğrafi koordinatlar ' + (crs.name || '') + ' sistemine dönüştürülmüştür.', M, y + 24); y += 34; }
    }

    // notlar
    var notes = info.notes || [], docs = info.docs || [];
    if (notes.length) {
      section('Notlar (' + notes.length + ')');
      notes.forEach(function (n) {
        font(22, 500); var lines = wrap(n.text, CW - 40);
        need(50 + lines.length * 31);
        ctx.fillStyle = '#fff8e6'; ctx.fillRect(M, y, CW, 44 + lines.length * 31); ctx.fillStyle = '#e0a100'; ctx.fillRect(M, y, 6, 44 + lines.length * 31);
        ctx.fillStyle = '#8a5a00'; font(18, 700); ctx.fillText(fmtDT(n.t), M + 20, y + 28);
        ctx.fillStyle = '#2b2b2b'; font(22, 500);
        lines.forEach(function (ln, j) { if (y + 60 + j * 31 > H - 118) return; ctx.fillText(ln, M + 20, y + 60 + j * 31); });
        y += 44 + lines.length * 31 + 10;
      });
    }
    if (docs.length) {
      section('İlişkili Belgeler (' + docs.length + ')');
      docs.forEach(function (d, i) {
        need(40);
        if (i % 2 === 0) { ctx.fillStyle = '#f2f5f8'; ctx.fillRect(M, y, CW, 40); }
        ctx.fillStyle = NAVY; font(20, 800); ctx.fillText(DOC_LBL[docKind(d)], M + 14, y + 27);
        ctx.fillStyle = '#16232d'; font(21, 600); var nm = d.name; while (ctx.measureText(nm).width > CW - 470 && nm.length > 8) nm = nm.slice(0, -2);
        ctx.fillText(nm === d.name ? nm : nm + '…', M + 130, y + 27);
        ctx.fillStyle = MUT; font(19, 500); ctx.textAlign = 'right'; ctx.fillText(fmtSize(d.size) + ' · ' + fmtDT(d.t), M + CW - 14, y + 27); ctx.textAlign = 'left';
        y += 40;
      });
    }
    // imza alanı (kullanıcı adı girilmişse)
    if ((S.user || {}).name) {
      need(130); y += 22;
      var sx = M + CW - 420, U2 = S.user;
      ctx.textAlign = 'center';
      ctx.fillStyle = MUT; font(17, 700); ctx.fillText('HAZIRLAYAN', sx + 210, y);
      ctx.fillStyle = '#16232d'; font(22, 800); ctx.fillText(U2.name, sx + 210, y + 28);
      if (U2.title || U2.org) { ctx.fillStyle = MUT; font(17, 500); ctx.fillText([U2.title, U2.org].filter(Boolean).join(' · '), sx + 210, y + 52); }
      ctx.strokeStyle = '#9aa7b2'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(sx + 50, y + 92); ctx.lineTo(sx + 370, y + 92); ctx.stroke();
      ctx.fillStyle = MUT; font(15, 500); ctx.fillText('İmza · ' + new Date().toLocaleDateString('tr-TR'), sx + 210, y + 112);
      ctx.textAlign = 'left'; y += 122;
    }
    // alt bilgi
    var trialPdf = licStatus().state === 'trial';
    pages.forEach(function (c, i) {
      var x = c.getContext('2d');
      if (trialPdf) {   // deneme sürümü filigranı
        x.save(); x.translate(W / 2, H / 2); x.rotate(-Math.PI / 5); x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillStyle = 'rgba(200, 30, 30, 0.13)'; x.font = '900 120px ' + FONT; x.fillText('DENEME SÜRÜMÜ', 0, 0);
        x.font = '800 44px ' + FONT; x.fillText('BOZOKLUHAN HARİTA OKUYUCU · LİSANSSIZ', 0, 110); x.restore();
      }
      x.fillStyle = LINE; x.fillRect(M, H - 106, CW, 1.5);
      if (i !== sketchPage) {   // kroki sayfasında uyarı krokinin altında
        x.textAlign = 'center'; x.fillStyle = '#9a1c1c'; x.font = '700 17px ' + FONT;
        x.fillText(DISCLAIMER[0], W / 2, H - 80); x.fillText(DISCLAIMER[1], W / 2, H - 57);
      }
      x.fillStyle = MUT; x.font = '500 16px ' + FONT; x.textAlign = 'left';
      x.fillText('© 2026 Yasin HAN · BOZOKLU HAN HARİTA OKUYUCU v' + APP_VER, M, H - 26);
      x.textAlign = 'right'; x.font = '700 16px ' + FONT; x.fillText('Sayfa ' + (i + 1) + ' / ' + pages.length, W - M, H - 26);
    });
    return pagesToPdf(pages);
  }
  function pagesToPdf(pages) {
    var parts = [], off = 0, xref = [];
    function bin(s) { var u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i) & 255; return u; }
    function add(x) { var u = typeof x === 'string' ? bin(x) : x; parts.push(u); off += u.length; }
    var n = pages.length, total = 2 + n * 3;
    add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    xref[1] = off; add('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    var kids = []; for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
    xref[2] = off; add('2 0 obj\n<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>\nendobj\n');
    var PW = 595.28, PH = 841.89;
    pages.forEach(function (c, i) {
      var po = 3 + i * 3, co = po + 1, io = po + 2;
      var jpg = atob(c.toDataURL('image/jpeg', 0.9).split(',')[1]);
      xref[po] = off; add(po + ' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /XObject << /Im0 ' + io + ' 0 R >> >> /Contents ' + co + ' 0 R >>\nendobj\n');
      var cs = 'q ' + PW + ' 0 0 ' + PH + ' 0 0 cm /Im0 Do Q';
      xref[co] = off; add(co + ' 0 obj\n<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream\nendobj\n');
      xref[io] = off; add(io + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + c.width + ' /Height ' + c.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>\nstream\n');
      add(bin(jpg)); add('\nendstream\nendobj\n');
    });
    var xo = off, s = 'xref\n0 ' + (total + 1) + '\n0000000000 65535 f \n';
    for (var k = 1; k <= total; k++) s += ('0000000000' + xref[k]).slice(-10) + ' 00000 n \n';
    s += 'trailer\n<< /Size ' + (total + 1) + ' /Root 1 0 R >>\nstartxref\n' + xo + '\n%%EOF\n';
    add(s);
    var out = new Uint8Array(off), p = 0; parts.forEach(function (u) { out.set(u, p); p += u.length; });
    return { bytes: out, pages: n };
  }
  window.__bzkPdf = function () { return curInfo ? makeParcelPdf(curInfo) : null; };   // test için
  function quickPdf(ds, f, pc, ms, title) {
    curInfo = { ds: ds, f: f, pc: pc, ms: ms, title: title, pk: parcelKey(ds, f, pc) };
    var ci = curInfo;
    Promise.all([idbList('notes', ci.pk), idbList('docs', ci.pk)]).then(function (r) { ci.notes = r[0]; ci.docs = r[1]; pdfReport(); });
  }
  function pdfReport() {
    if (!curInfo) return;
    var info = curInfo;
    var geoCrs = !!((BZK.CRS[info.ds.crs.key] || {}).geo);
    var build = function () {
    loading(true, 'PDF hazırlanıyor…');
    var go = function () {
      setTimeout(function () {
        var r;
        try { r = makeParcelPdf(info); } catch (e) { console.error(e); loading(false); toast('PDF oluşturulamadı: ' + e.message, 4000); return; }
        loading(false);
        var pc = info.pc;
        var name = safeName('Parsel_' + (pc ? [pc.mahalle, pc.ada, pc.parsel].filter(Boolean).join('_') : info.title) + '.pdf');
        ask('PDF hazır', name + ' · ' + r.pages + ' sayfa · ' + fmtSize(r.bytes.length), [
          { text: 'Kaydet', cls: 'primary', fn: function () {
            if (Android && Android.saveFile) { try { Android.saveFile(name, 'application/pdf', u8B64(r.bytes)); return; } catch (e) { /* aşağıya */ } }
            var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([r.bytes], { type: 'application/pdf' })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
          } },
          { text: 'Aç / Yazdır', fn: function () { openDocExt(name, 'application/pdf', r.bytes, 'open'); } },
          { text: 'Paylaş', fn: function () { openDocExt(name, 'application/pdf', r.bytes, 'share'); } },
          { text: 'Parsele İlişkilendir', fn: function () {
            idbPut('docs', { id: newId('d'), pk: info.pk, title: info.title, loc: info.loc, name: name, mime: 'application/pdf', size: r.bytes.length, t: Date.now(), buf: r.bytes.buffer })
              .then(function () { toast('PDF parsele ilişkilendirildi'); renderParcelExtra(); });
          } },
          { text: 'Vazgeç' }]);
      }, 30);
    };
    // logo yüklenmediyse bekle
    if (LOGO_IMG.complete) go(); else { LOGO_IMG.onload = LOGO_IMG.onerror = go; }
    };
    // Coğrafi koordinat (Enlem/Boylam) tablosu yazdırılsın mı? (yalnız projeksiyon sisteminde sorulur)
    if (geoCrs) { build(); return; }
    ask('PDF — Coğrafi Koordinat', 'Kroki ve Y/X köşe koordinatlarına ek olarak Coğrafi koordinat (Enlem/Boylam) tablosu da yazdırılsın mı?', [
      { text: 'Evet, yazdır', cls: S.pdfGeo !== false ? 'primary' : '', fn: function () { S.pdfGeo = true; saveSettings(); build(); } },
      { text: 'Hayır, yazdırma', cls: S.pdfGeo === false ? 'primary' : '', fn: function () { S.pdfGeo = false; saveSettings(); build(); } },
      { text: 'Vazgeç' }]);
  }

  function vertexList(ds, f) {
    var tr = ds.tr, out = [];
    if (f.g === 'P' || f.g === 'T') return [tr.pre(f.c)];
    var ring = f.g === 'A' ? f.c[0][0] : f.c[0];
    var n = ring.length;
    if (f.g === 'A' && n > 1 && Math.abs(ring[0][0] - ring[n - 1][0]) < 1e-6 && Math.abs(ring[0][1] - ring[n - 1][1]) < 1e-6) n--;
    for (var i = 0; i < n; i++) out.push(tr.pre(ring[i]));
    return out;
  }
  function vertexLL(ds, f) {   // köşelerin WGS84 [boylam, enlem] karşılıkları
    if (f.g === 'P' || f.g === 'T') return [ds.tr.toLL(f.c)];
    var ring = f.g === 'A' ? f.c[0][0] : f.c[0], n = ring.length;
    if (f.g === 'A' && n > 1 && Math.abs(ring[0][0] - ring[n - 1][0]) < 1e-6 && Math.abs(ring[0][1] - ring[n - 1][1]) < 1e-6) n--;
    var out = []; for (var i = 0; i < n; i++) out.push(ds.tr.toLL(ring[i]));
    return out;
  }
  function centerLL(ds, f) {
    if (f.g === 'P' || f.g === 'T') return ds.tr.toLL(f.c);
    var b = f.bb; var ll = BZK.fromMerc((b[0] + b[2]) / 2, (b[1] + b[3]) / 2);
    return ll;
  }
  function coordText(ds, f, pc, ms, wgs) {
    var crs = BZK.CRS[ds.crs.key], lines = [];
    if (pc) lines.push((pc.mahalle ? pc.mahalle + ' ' : '') + (pc.ada ? pc.ada + ' Ada ' : '') + pc.parsel + ' Parsel');
    lines.push(ds.name);
    lines.push('Koordinat sistemi: ' + (wgs ? 'WGS84 (Enlem, Boylam)' : crs.name));
    if (ms && f.g === 'A') lines.push('Alan: ' + fmt(ms.area, 2) + ' m²');
    var pts = vertexList(ds, f);
    lines.push(wgs ? 'No  Enlem  Boylam' : (crs.geo ? 'No  Boylam  Enlem' : 'No  Y  X'));
    pts.forEach(function (p, i) {
      if (wgs) { var ll = ds.tr.crs.geo ? p : ds.tr.toLL(f.g === 'P' || f.g === 'T' ? f.c : (f.g === 'A' ? f.c[0][0][i] : f.c[0][i])); lines.push((i + 1) + '  ' + ll[1].toFixed(7) + '  ' + ll[0].toFixed(7)); }
      else lines.push((i + 1) + '  ' + fix(p[0], crs.geo ? 7 : cdec()) + '  ' + fix(p[1], crs.geo ? 7 : cdec()));
    });
    lines.push('— BOZOKLUHAN Harita Okuyucu');
    return lines.join('\n');
  }
  // ── GML dışa aktarma (tek parsel) + TKGM parsellerini birleştirme ──
  function crsEpsg(key) { var E = BZK.EPSG || {}; for (var c in E) if (E[c] === key) return +c; return null; }
  function tkgmPid(f) { var p = (f && f.props) || {}; return +(p.parselId || p.id || p.ObjectID || p.objectid || p.OBJECTID || p.megsisId || 0) || 0; }
  function xmlEsc(s) { return String(s == null ? '' : s).replace(/[<>&"']/g, function (ch) { return { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[ch]; }); }
  function featureToGml(ds, f, pc) {
    var crs = BZK.CRS[ds.crs.key] || {}, geo = !!crs.geo, code = geo ? 4326 : crsEpsg(ds.crs.key);
    var srs = code ? 'EPSG:' + code : (crs.name || ds.crs.key || 'bilinmiyor'), dec = geo ? 8 : 3;
    var pts = vertexList(ds, f); if (!pts.length) throw new Error('koordinat yok');
    var props = {};
    if (pc) { if (pc.il) props.il = pc.il; if (pc.ilce) props.ilce = pc.ilce; if (pc.mahalle) props.mahalle = pc.mahalle; if (pc.ada != null && pc.ada !== '') props.ada = pc.ada; if (pc.parsel != null && pc.parsel !== '') props.parsel = pc.parsel; }
    Object.keys(f.props || {}).forEach(function (k) { var v = f.props[k]; if (v == null || v === '' || typeof v === 'object') return; var kk = k.replace(/[^A-Za-z0-9_]/g, '_'); if (!props[kk] && !/^(il|ilce|mahalle|ada|parsel)$/i.test(kk)) props['oz_' + kk] = v; });
    var minx = 1e18, miny = 1e18, maxx = -1e18, maxy = -1e18;
    pts.forEach(function (p) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); miny = Math.min(miny, p[1]); maxy = Math.max(maxy, p[1]); });
    var geomXml;
    if (f.g === 'P' || f.g === 'T') geomXml = '<gml:Point srsName="' + srs + '"><gml:pos>' + pts[0][0].toFixed(dec) + ' ' + pts[0][1].toFixed(dec) + '</gml:pos></gml:Point>';
    else if (f.g === 'L') geomXml = '<gml:LineString srsName="' + srs + '"><gml:posList>' + pts.map(function (p) { return p[0].toFixed(dec) + ' ' + p[1].toFixed(dec); }).join(' ') + '</gml:posList></gml:LineString>';
    else { var ring = pts.slice(); ring.push(pts[0]); geomXml = '<gml:Polygon srsName="' + srs + '"><gml:exterior><gml:LinearRing><gml:posList>' + ring.map(function (p) { return p[0].toFixed(dec) + ' ' + p[1].toFixed(dec); }).join(' ') + '</gml:posList></gml:LinearRing></gml:exterior></gml:Polygon>'; }
    var propXml = Object.keys(props).map(function (k) { return '\n      <bzk:' + k + '>' + xmlEsc(props[k]) + '</bzk:' + k + '>'; }).join('');
    return '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<wfs:FeatureCollection xmlns:wfs="http://www.opengis.net/wfs" xmlns:gml="http://www.opengis.net/gml" xmlns:bzk="http://bozokluhan.local/parsel">\n' +
      '  <gml:boundedBy><gml:Envelope srsName="' + srs + '"><gml:lowerCorner>' + minx.toFixed(dec) + ' ' + miny.toFixed(dec) + '</gml:lowerCorner><gml:upperCorner>' + maxx.toFixed(dec) + ' ' + maxy.toFixed(dec) + '</gml:upperCorner></gml:Envelope></gml:boundedBy>\n' +
      '  <gml:featureMember>\n    <bzk:Parsel>' + propXml + '\n      <bzk:geometry>' + geomXml + '</bzk:geometry>\n    </bzk:Parsel>\n  </gml:featureMember>\n</wfs:FeatureCollection>\n';
  }
  function saveFeatureGml() {
    if (!curInfo) return; var ci = curInfo, gml;
    try { gml = featureToGml(ci.ds, ci.f, ci.pc); } catch (e) { toast('GML oluşturulamadı: ' + e.message, 3500); return; }
    var pc = ci.pc, name = safeName('Parsel_' + (pc ? [pc.mahalle, pc.ada, pc.parsel].filter(Boolean).join('_') : ci.title)) + '.gml';
    ask('GML Kaydet', name + '\n\nParsel sınırı ve öznitelikleri GML olarak kaydedilir; uygulamaya yeniden eklenebilir ya da başka programlarda açılabilir.', [
      { text: 'Kaydet', cls: 'primary', fn: function () { saveFile(name, new TextEncoder().encode(gml), 'application/gml+xml'); } },
      { text: 'Paylaş (dosya)', fn: function () { openDocExt(name, 'application/gml+xml', new TextEncoder().encode(gml), 'share'); } }, { text: 'Vazgeç' }]);
  }
  // ── TKGM parsellerini MAHALLEYE GÖRE biriktirip GML olarak birleştir ──
  // Biriktirme deposu kalıcıdır: yeni indirilen parseller "Ekle" ile kendi mahallesi altına katılır.
  // Aynı mahalle/ilçenin farklı yazımlarını (Çayıralan/Çayiralan, Yukarıtekke/Yukaritekke…) TEK klasörde birleştir — mükerrerlik olmasın
  function tkgmDedup(st) {
    var groups = {}, order = [];
    for (var mk in st) { var inf = st[mk].info || {}; var fk = bzkFold(inf.il) + '|' + bzkFold(inf.ilce) + '|' + bzkFold(inf.mahalle); if (!groups[fk]) { groups[fk] = []; order.push(fk); } groups[fk].push(mk); }
    var changed = false, out = {};
    order.forEach(function (fk) {
      var mks = groups[fk];
      if (mks.length === 1) { out[mks[0]] = st[mks[0]]; return; }
      changed = true;
      mks.sort(function (a, b) { return Object.keys(st[b].parsels || {}).length - Object.keys(st[a].parsels || {}).length; });   // en çok parselli yazım kazanır (görünen ad)
      var canon = mks[0], g = { info: st[canon].info, parsels: {} };
      mks.forEach(function (mk) { var ps = st[mk].parsels || {}; for (var dk in ps) { if (!g.parsels[dk]) g.parsels[dk] = ps[dk]; } });
      out[canon] = g;
    });
    return { st: out, changed: changed };
  }
  function tkgmStoreGet() { var raw; try { raw = JSON.parse(localStorage.getItem('bzk_tkgm_merge_v1') || '{}') || {}; } catch (e) { return {}; } var d = tkgmDedup(raw); if (d.changed) tkgmStorePut(d.st); return d.st; }
  function tkgmStorePut(o) { try { localStorage.setItem('bzk_tkgm_merge_v1', JSON.stringify(o)); return true; } catch (e) { return false; } }
  function tkgmStoreCount(st) { var par = 0, m = 0; for (var k in st) { m++; par += Object.keys(st[k].parsels || {}).length; } return { mah: m, par: par }; }
  // ekranda açık TKGM parsellerini depoya ekle (mahalleye göre grupla, ada/parsel ile tekille)
  function tkgmStoreAddCurrent() {
    var tk = datasets.filter(function (d) { return d.isTkgm; });
    if (!tk.length) return { added: 0, loaded: 0 };
    var st = tkgmStoreGet(), added = 0, seen = 0;
    tk.forEach(function (ds) {
      var crs = BZK.CRS[ds.crs.key] || {}, geo = !!crs.geo, code = geo ? 4326 : crsEpsg(ds.crs.key), srs = code ? 'EPSG:' + code : (crs.name || ds.crs.key || 'bilinmiyor');
      (ds.features || []).forEach(function (f, fi) {
        if (f.g !== 'A') return;
        var pc = parcelOf(ds, fi) || {}, pts = vertexList(ds, f); if (pts.length < 3) return; seen++;
        var mkey = [pc.il || '', pc.ilce || '', pc.mahalle || '-'].join('|');
        var dkey = (pc.ada || pc.parsel) ? ((pc.ada || '') + '/' + (pc.parsel || '')) : ('g' + Math.round(pts[0][0]) + '_' + Math.round(pts[0][1]));
        if (!st[mkey]) st[mkey] = { info: { il: pc.il || '', ilce: pc.ilce || '', mahalle: pc.mahalle || '' }, parsels: {} };
        if (!st[mkey].parsels[dkey]) added++;
        st[mkey].parsels[dkey] = { id: tkgmPid(f), ada: pc.ada || '', parsel: pc.parsel || '', srs: srs, geo: geo, coords: pts.map(function (p) { return [+p[0].toFixed(geo ? 8 : 3), +p[1].toFixed(geo ? 8 : 3)]; }) };
      });
    });
    tkgmStorePut(st);
    return { added: added, loaded: seen };
  }
  // tek bir TKGM paftasını depoya ekle (mahalle klasörü otomatik oluşur) — tkgmAdd içinde çağrılır
  function tkgmStoreAddOne(ds) {
    if (!ds || !ds.isTkgm) return;
    var st = tkgmStoreGet(), crs = BZK.CRS[ds.crs.key] || {}, geo = !!crs.geo, code = geo ? 4326 : crsEpsg(ds.crs.key), srs = code ? 'EPSG:' + code : (crs.name || ds.crs.key || 'bilinmiyor');
    (ds.features || []).forEach(function (f, fi) {
      if (f.g !== 'A') return;
      var pc = parcelOf(ds, fi) || {}, pts = vertexList(ds, f); if (pts.length < 3) return;
      var mkey = [pc.il || '', pc.ilce || '', pc.mahalle || '-'].join('|');
      var dkey = (pc.ada || pc.parsel) ? ((pc.ada || '') + '/' + (pc.parsel || '')) : ('g' + Math.round(pts[0][0]) + '_' + Math.round(pts[0][1]));
      if (!st[mkey]) st[mkey] = { info: { il: pc.il || '', ilce: pc.ilce || '', mahalle: pc.mahalle || '' }, parsels: {} };
      st[mkey].parsels[dkey] = { ada: pc.ada || '', parsel: pc.parsel || '', srs: srs, geo: geo, coords: pts.map(function (p) { return [+p[0].toFixed(geo ? 8 : 3), +p[1].toFixed(geo ? 8 : 3)]; }) };
    });
    tkgmStorePut(st);
  }
  // Netcad/TKGM uyumlu GML üret (TKGM:FeatureCollection → TKGM:Parsel → gml:Polygon/outerBoundaryIs/coordinates "X,Y")
  function storeTopInfo(st) {   // dışa aktarım için baskın İl/İlçe/(tek ise)Mahalle
    var il = {}, ic = {}, mh = {}, nmh = 0;
    Object.keys(st).forEach(function (mk) { var inf = st[mk].info || {}, w = Object.keys(st[mk].parsels).length || 1; if (inf.il) il[inf.il] = (il[inf.il] || 0) + w; if (inf.ilce) ic[inf.ilce] = (ic[inf.ilce] || 0) + w; if (inf.mahalle) { mh[inf.mahalle] = (mh[inf.mahalle] || 0) + w; } });
    function top(o) { var k = '', n = -1, c = 0; for (var x in o) { c++; if (o[x] > n) { n = o[x]; k = x; } } return { v: k, uni: c <= 1 }; }
    var tm = top(mh);
    return { il: top(il).v, ilce: top(ic).v, mahalle: tm.uni ? tm.v : '' };   // çok mahalleli dosyada mahalle boş (dosya adıyla/elle verilir)
  }
  function tkgmStoreGml(st) {
    var ti = storeTopInfo(st), attrs = '';   // İl/İlçe/Mahalle bilgisini kök öğeye göm → başka cihazda aynı hiyerarşiyle açılır (Netcad bunu yok sayar)
    if (ti.il) attrs += ' bzkIl="' + xmlEsc(ti.il) + '"';
    if (ti.ilce) attrs += ' bzkIlce="' + xmlEsc(ti.ilce) + '"';
    if (ti.mahalle) attrs += ' bzkMahalle="' + xmlEsc(ti.mahalle) + '"';
    var ck = storeCrsKey(st); if (ck) attrs += ' bzkCrs="' + xmlEsc(ck) + '"';   // Dilim/DOM (CRS) bilgisi → dosya adı degisse bile dogru DOM'da yerinde acilir
    attrs += ' bzkTkgm="1"';   // TKGM'den gelen veri işareti → yeniden yüklenince "TKGM Gelen" klasörüne düşer
    var out = ['<TKGM:FeatureCollection xmlns:TKGM="http://www.tkgm.gov.tr"' + attrs + '>'];
    Object.keys(st).sort().forEach(function (mk) {
      var grp = st[mk], inf = grp.info || {}, pk = Object.keys(grp.parsels).sort();
      var locTags = (inf.il ? '<TKGM:il>' + xmlEsc(inf.il) + '</TKGM:il>' : '') + (inf.ilce ? '<TKGM:ilce>' + xmlEsc(inf.ilce) + '</TKGM:ilce>' : '') + (inf.mahalle ? '<TKGM:mahalle>' + xmlEsc(inf.mahalle) + '</TKGM:mahalle>' : '');   // her parsele kendi İl/İlçe/Mahalle bilgisi gömülür → yeniden yüklemede doğru klasöre gider
      pk.forEach(function (k) {
        var p = grp.parsels[k], ad = (p.ada || '') + '/' + (p.parsel || '');
        var cs = p.coords.map(function (c) { return c[0] + ',' + c[1]; });
        var f0 = p.coords[0], lp = p.coords[p.coords.length - 1];
        if (f0 && lp && (f0[0] !== lp[0] || f0[1] !== lp[1])) cs.push(f0[0] + ',' + f0[1]);   // açıksa halkayı kapat
        out.push('<TKGM:FeatureMember><TKGM:Parsel>' +
          '<TKGM:id>' + (p.id || 0) + '</TKGM:id>' +
          '<TKGM:ad>' + xmlEsc(ad) + '</TKGM:ad>' + locTags +
          '<TKGM:aciklama />' +
          '<TKGM:megsisId>0</TKGM:megsisId>' +
          '<TKGM:onayDurum />' +
          '<TKGM:takbisId>0</TKGM:takbisId>' +
          '<TKGM:geom><gml:Polygon xmlns:gml="http://www.opengis.net/gml"><gml:outerBoundaryIs><gml:LinearRing><gml:coordinates>' + cs.join(' ') + '</gml:coordinates></gml:LinearRing></gml:outerBoundaryIs></gml:Polygon></TKGM:geom>' +
          '</TKGM:Parsel></TKGM:FeatureMember>');
      });
    });
    out.push('</TKGM:FeatureCollection>'); return out.join('');
  }
  function storeCrsKey(st) {   // depodaki baskın CRS anahtarı (ilk parselin srs'inden): ör. ITRF_TM_33
    var mk = Object.keys(st); for (var i = 0; i < mk.length; i++) { var pk = Object.keys(st[mk[i]].parsels); if (pk.length) { var srs = st[mk[i]].parsels[pk[0]].srs || '', code = +srs.replace('EPSG:', ''); var key = (BZK.EPSG || {})[code]; if (key && BZK.CRS[key]) return key; } }
    return '';
  }
  function tkgmDatumTag(st) {   // dosya adı için datum+dilim (parsel CRS'sinden): ör. ITRF_33 / ED50_30
    var key = storeCrsKey(st); var m = /^(ITRF|ED50)_TM_(\d+)$/.exec(key); return m ? m[1] + '_' + m[2] : 'TM';
  }
  // verilen depodan (tümü ya da seçili) GML üret ve kaydet/paylaş
  function tkgmExportStore(st, selected) {
    var c = tkgmStoreCount(st);
    if (!c.par) { toast(selected ? 'Önce parsel seçin' : 'Önce parsel ekleyin'); return; }
    var mk = Object.keys(st), gml = tkgmStoreGml(st), bytes = new TextEncoder().encode(gml);
    var base = safeName(mk.length === 1 ? (st[mk[0]].info.mahalle || 'Birlesik') : (c.mah + 'mahalle_' + c.par + 'parsel')) + '_' + tkgmDatumTag(st);   // önerilen ad (değiştirmezseniz bu kullanılır)
    var fin = function (nm) { var n = safeName((nm || base)).replace(/\.gml$/i, '') + '.gml'; return n; };
    ask((selected ? 'Seçili' : 'Tümü') + ' GML — Netcad uyumlu', c.par + ' parsel · ' + c.mah + ' mahalle/köy, Netcad/TKGM GML biçiminde. Kaydederken/paylaşırken dosya adını siz verebilirsiniz; değiştirmezseniz önerilen ad kullanılır.', [
      { text: 'Kaydet', cls: 'primary', fn: function () { askInput('GML adını yazın', 'Dosya “.gml” olarak kaydedilir. Değiştirmezseniz önerilen ad kullanılır.', base, 'Kaydet', function (nm) { saveFile(fin(nm), bytes, 'application/gml+xml'); }); } },
      { text: 'Paylaş (dosya)', fn: function () { askInput('GML adını yazın', 'Dosya “.gml” olarak paylaşılır. Değiştirmezseniz önerilen ad kullanılır.', base, 'Paylaş', function (nm) { openDocExt(fin(nm), 'application/gml+xml', bytes, 'share'); }); } }, { text: 'Vazgeç' }]);
  }
  // ── etkileşimli birleştirme sayfası (klasör gezgini + seçim + silme) ──
  var mergeSel = {}, mergeView = null;   // mergeView: null=klasör listesi, else mkey=klasör içi
  function mergeSelStore() {   // yalnız seçili parsellerden depo kur
    var st = tkgmStoreGet(), out = {};
    Object.keys(st).forEach(function (mk) { var g = st[mk], keep = {}; Object.keys(g.parsels).forEach(function (dk) { if (mergeSel[mk + '::' + dk]) keep[dk] = g.parsels[dk]; }); if (Object.keys(keep).length) out[mk] = { info: g.info, parsels: keep }; });
    return out;
  }
  function mergeSelCount() { var n = 0; for (var k in mergeSel) if (mergeSel[k]) n++; return n; }
  // ── store parselini harita koordinatına (enlem/boylam) çevir → haritada yaklaştır ──
  function storeDef(p) { if (p.geo) return null; var m = /(\d{3,6})/.exec(p.srs || ''); if (m) { var key = (BZK.EPSG || {})[+m[1]]; if (key && BZK.CRS[key]) return BZK.CRS[key].def; } return null; }
  function storeLLs(p) { var out = [], def = storeDef(p), cs = p.coords || []; for (var i = 0; i < cs.length; i++) { var c = cs[i], lon, lat; if (p.geo) { lon = c[0]; lat = c[1]; } else if (def) { try { var r = proj4(def, BZK.CRS.WGS84.def, [c[0], c[1]]); lon = r[0]; lat = r[1]; } catch (e) { continue; } } else continue; if (isFinite(lat) && isFinite(lon)) out.push(L.latLng(lat, lon)); } return out; }
  function storeBounds(list) { var b = L.latLngBounds([]), any = false; list.forEach(function (p) { storeLLs(p).forEach(function (ll) { b.extend(ll); any = true; }); }); return any ? b : null; }
  function mergeFitBounds(b) { if (!b) { toast('Bu kayıt haritada konumlandırılamadı'); return; } var sh = document.getElementById('sheetMerge'), bot = sh ? Math.min((sh.getBoundingClientRect().height || 0) + 20, innerHeight * 0.6) : 160; map.fitBounds(b, { paddingTopLeft: [30, 70], paddingBottomRight: [30, bot], maxZoom: 19, animate: false }); }
  function zoomMahalle(mk) { var st = tkgmStoreGet(), g = st[mk]; if (!g) return; mergeFitBounds(storeBounds(Object.keys(g.parsels).map(function (dk) { return g.parsels[dk]; }))); }
  function zoomParcel(mk, dk) { var st = tkgmStoreGet(), g = st[mk]; if (!g || !g.parsels[dk]) return; mergeFitBounds(storeBounds([g.parsels[dk]])); }
  // ── onay kutuları değişince TAM render yerine yalnız sayaç/işaret güncelle (takılmayı önler) ──
  function updateMergeCounts() {
    var st = tkgmStoreGet(), body = $('mergeBody'); if (!body) return;
    if (!mergeView) {
      var totPar = 0, totSel = 0; Object.keys(st).forEach(function (mk) { Object.keys(st[mk].parsels).forEach(function (dk) { totPar++; if (mergeSel[mk + '::' + dk]) totSel++; }); });
      var all = $('mrgAllChk'); if (all) { all.checked = totPar > 0 && totSel === totPar; all.indeterminate = totSel > 0 && totSel < totPar; }
      var aln = body.querySelector('.mrg-alln'); if (aln) aln.textContent = '(' + totSel + '/' + totPar + ')';
      body.querySelectorAll('.mf-row').forEach(function (row) {
        var chk = row.querySelector('.mf-chk'); if (!chk) return; var mk = chk.getAttribute('data-mk'), g = st[mk]; if (!g) return;
        var pk = Object.keys(g.parsels), selN = pk.filter(function (dk) { return mergeSel[mk + '::' + dk]; }).length, allf = selN === pk.length && pk.length > 0;
        chk.checked = allf; chk.indeterminate = selN > 0 && !allf;
        var n = row.querySelector('.mf-n'); if (n) n.textContent = pk.length + (selN ? ' · ✓' + selN : '');
      });
    } else {
      var g2 = st[mergeView]; if (!g2) return; var pk2 = Object.keys(g2.parsels), selD = pk2.filter(function (dk) { return mergeSel[mergeView + '::' + dk]; }).length;
      var all2 = $('mrgAllChk'); if (all2) { all2.checked = selD === pk2.length && pk2.length > 0; all2.indeterminate = selD > 0 && selD < pk2.length; }
      var aln2 = body.querySelector('.mrg-alln'); if (aln2) aln2.textContent = '(' + selD + '/' + pk2.length + ')';
    }
  }
  function renderMergeSheet() {
    var st = tkgmStoreGet(), body = $('mergeBody'); if (!body) return;
    if (mergeView && !st[mergeView]) mergeView = null;   // silinmişse listeye dön
    var h = '';
    if (!mergeView) {   // KLASÖR LİSTESİ
      var mks = Object.keys(st).sort();
      if (!mks.length) h = '<div class="mrg-empty">Henüz birleştirilmiş parsel yok.<br>TKGM’den parsel getirdiğinizde kendi mahalle/köy klasörü altında otomatik birikir.</div>';
      else { h = '<div class="mrg-info">Mahalle/köy klasörüne dokunarak içine girin. İşaretleyip “Seçili GML” ile yalnız seçtiklerinizi alın.</div>';
        var totPar = 0, totSel = 0; mks.forEach(function (mk) { Object.keys(st[mk].parsels).forEach(function (dk) { totPar++; if (mergeSel[mk + '::' + dk]) totSel++; }); });
        h += '<label class="mrg-all"><input type="checkbox" id="mrgAllChk"' + (totPar > 0 && totSel === totPar ? ' checked' : '') + '> TÜM SEÇ <span class="mrg-alln">(' + totSel + '/' + totPar + ')</span></label>';
        mks.forEach(function (mk) {
          var g = st[mk], pk = Object.keys(g.parsels), selN = pk.filter(function (dk) { return mergeSel[mk + '::' + dk]; }).length, all = selN === pk.length && pk.length > 0;
          h += '<div class="mf-row"><input type="checkbox" class="mf-chk"' + (all ? ' checked' : '') + (selN > 0 && !all ? ' data-part="1"' : '') + ' data-mk="' + esc(mk) + '" aria-label="Klasörü seç">' +
            '<button class="mf-main" data-enter="' + esc(mk) + '"><span class="mf-nm">📁 ' + esc(g.info.mahalle || '—') + (g.info.ilce ? ' <i>(' + esc(g.info.ilce) + ')</i>' : '') + '</span><span class="mf-n">' + pk.length + (selN ? ' · ✓' + selN : '') + '</span></button>' +
            '<button class="mf-del" data-delmk="' + esc(mk) + '" aria-label="Klasörü sil">🗑</button></div>';
        });
      }
    } else {   // KLASÖR İÇİ (parseller)
      var g = st[mergeView], pk = Object.keys(g.parsels).sort();
      var selD = pk.filter(function (dk) { return mergeSel[mergeView + '::' + dk]; }).length;
      h = '<button class="mrg-back" id="mrgBack">‹ Klasörler</button><div class="mrg-title">📁 ' + esc(g.info.mahalle || '—') + (g.info.ilce ? ' (' + esc(g.info.ilce) + ')' : '') + ' · ' + pk.length + ' parsel</div>';
      h += '<label class="mrg-all"><input type="checkbox" id="mrgAllChk"' + (selD === pk.length && pk.length ? ' checked' : '') + '> TÜM SEÇ <span class="mrg-alln">(' + selD + '/' + pk.length + ')</span></label>';
      h += '<div class="mrg-hint">Parsele <b>dokun</b> = haritada yaklaş · <b>basılı tut</b> = GİT listesine ekle</div>';
      pk.forEach(function (dk) {
        var p = g.parsels[dk], key = mergeView + '::' + dk, lbl = (p.ada || '?') + ' ada ' + (p.parsel || '?') + ' parsel';
        h += '<div class="mp-row"><input type="checkbox" class="mp-chk"' + (mergeSel[key] ? ' checked' : '') + ' data-key="' + esc(key) + '" aria-label="Parsel seç">' +
          '<button class="mp-nm" data-pzoom="' + esc(dk) + '">' + esc(lbl) + '</button><button class="mp-del" data-delkey="' + esc(key) + '" data-mk="' + esc(mergeView) + '" data-dk="' + esc(dk) + '" aria-label="Parseli sil">🗑</button></div>';
      });
    }
    body.innerHTML = h;
    if (body.querySelector('[data-part]')) body.querySelector('[data-part]').indeterminate = true;
    mergeApplyFilter();   // açık arama varsa yeni satırlara uygula
  }
  function mergeApplyFilter() {   // arama kutusuna göre satırları göster/gizle (yeniden çizmeden)
    var inp = $('mrgSearch'), body = $('mergeBody'); if (!inp || !body) return;
    var q = BZK.norm(inp.value || ''), rows = body.querySelectorAll('.mf-row, .mp-row'), shown = 0;
    rows.forEach(function (r) { var nm = r.querySelector('.mf-nm, .mp-nm'); var ok = !q || (nm && BZK.norm(nm.textContent).indexOf(q) >= 0); r.style.display = ok ? '' : 'none'; if (ok) shown++; });
    var box = inp.closest('.mrg-search'); if (box) box.classList.toggle('has', !!inp.value);
    var ne = body.querySelector('.mrg-nofilt');
    if (q && !shown && rows.length) { if (!ne) { ne = document.createElement('div'); ne.className = 'mrg-empty mrg-nofilt'; ne.textContent = 'Aramaya uyan kayıt yok.'; body.appendChild(ne); } ne.style.display = ''; }
    else if (ne) ne.style.display = 'none';
  }
  function mergeSheetWire() {
    var body = $('mergeBody');
    var si = $('mrgSearch'); if (si) si.oninput = function () { mergeApplyFilter(); };
    var sx = $('mrgSearchX'); if (sx) sx.onclick = function () { if (si) { si.value = ''; mergeApplyFilter(); si.focus(); } };
    // ── parsele BASILI TUT → GİT listesine ekle (kısa dokunuş yine yaklaştırır) ──
    var lpTimer = null, lpFired = false, lpX = 0, lpY = 0, lpDk = null;
    function lpClear() { if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; } lpDk = null; }
    body.addEventListener('pointerdown', function (e) {
      var nm = e.target.closest ? e.target.closest('.mp-nm[data-pzoom]') : null; if (!nm || !mergeView) return;
      lpDk = nm.getAttribute('data-pzoom'); lpFired = false; lpX = e.clientX; lpY = e.clientY;
      lpTimer = setTimeout(function () { lpTimer = null; lpFired = true; var dk = lpDk; lpDk = null; navListAddStore(mergeView, dk); }, 500);
    });
    body.addEventListener('pointermove', function (e) { if (lpTimer && (Math.abs(e.clientX - lpX) > 10 || Math.abs(e.clientY - lpY) > 10)) lpClear(); });
    body.addEventListener('pointerup', lpClear);
    body.addEventListener('pointercancel', lpClear);
    body.addEventListener('click', function (e) {
      var t = e.target.closest('[data-enter],[data-pzoom],[data-delmk],[data-delkey],#mrgBack'); if (!t) return;
      if (t.id === 'mrgBack') { mergeView = null; renderMergeSheet(); return; }
      if (t.hasAttribute('data-pzoom')) { if (lpFired) { lpFired = false; return; } zoomParcel(mergeView, t.getAttribute('data-pzoom')); return; }   // kısa dokunuş: yaklaştır · basılı tut: GİT'e ekle (üstte)
      if (t.hasAttribute('data-enter')) { var em = t.getAttribute('data-enter'); zoomMahalle(em); mergeView = em; renderMergeSheet(); return; }   // mahalleye dokununca haritayı da yaklaştır + içine gir
      if (t.hasAttribute('data-delmk')) { var mk = t.getAttribute('data-delmk'); ask('Klasörü sil', 'Bu mahalle/köy klasörü ve içindeki parseller birleştirmeden silinsin mi? (Haritadaki parsellere dokunmaz.)', [{ text: 'Sil', cls: 'danger', fn: function () { var st = tkgmStoreGet(); Object.keys((st[mk] || {}).parsels || {}).forEach(function (dk) { delete mergeSel[mk + '::' + dk]; }); delete st[mk]; tkgmStorePut(st); updateMergeBtn(); renderMergeSheet(); } }, { text: 'Vazgeç' }]); return; }
      if (t.hasAttribute('data-delkey')) { var st2 = tkgmStoreGet(), mk2 = t.getAttribute('data-mk'), dk2 = t.getAttribute('data-dk'); if (st2[mk2]) { delete st2[mk2].parsels[dk2]; if (!Object.keys(st2[mk2].parsels).length) { delete st2[mk2]; mergeView = null; } tkgmStorePut(st2); } delete mergeSel[t.getAttribute('data-delkey')]; updateMergeBtn(); renderMergeSheet(); return; }
    });
    body.addEventListener('change', function (e) {
      var c = e.target;
      if (c.id === 'mrgAllChk') {
        var sa = tkgmStoreGet();
        if (!mergeView) { Object.keys(sa).forEach(function (mk) { Object.keys(sa[mk].parsels).forEach(function (dk) { mergeSel[mk + '::' + dk] = c.checked; }); }); body.querySelectorAll('.mf-chk').forEach(function (x) { x.checked = c.checked; x.indeterminate = false; }); }
        else { Object.keys((sa[mergeView] || {}).parsels || {}).forEach(function (dk) { mergeSel[mergeView + '::' + dk] = c.checked; }); body.querySelectorAll('.mp-chk').forEach(function (x) { x.checked = c.checked; }); }
        updateMergeCounts(); updateMergeBtn();
      }
      else if (c.classList.contains('mp-chk')) { mergeSel[c.getAttribute('data-key')] = c.checked; updateMergeCounts(); updateMergeBtn(); }
      else if (c.classList.contains('mf-chk')) { var mk = c.getAttribute('data-mk'), st = tkgmStoreGet(); Object.keys((st[mk] || {}).parsels || {}).forEach(function (dk) { mergeSel[mk + '::' + dk] = c.checked; }); updateMergeCounts(); updateMergeBtn(); }
    });
    var mTop = $('mrgTop'), mBot = $('mrgBot');   // sağdaki hızlı kaydırma
    if (mTop) mTop.onclick = function () { body.scrollTo ? body.scrollTo({ top: 0, behavior: 'smooth' }) : (body.scrollTop = 0); };
    if (mBot) mBot.onclick = function () { var h = body.scrollHeight; body.scrollTo ? body.scrollTo({ top: h, behavior: 'smooth' }) : (body.scrollTop = h); };
    $('mrgExportSel').onclick = function () { tkgmStoreAddCurrent(); if (!mergeSelCount()) { toast('Önce parsel seçin'); return; } tkgmExportStore(mergeSelStore(), true); };
    $('mrgExportAll').onclick = function () { tkgmStoreAddCurrent(); renderMergeSheet(); tkgmExportStore(tkgmStoreGet(), false); };
    $('mrgAddCur').onclick = function () { var r = tkgmStoreAddCurrent(); if (!r.loaded) { toast('Ekranda TKGM parseli yok'); return; } updateMergeBtn(); renderMergeSheet(); var c2 = tkgmStoreCount(tkgmStoreGet()); toast(r.added + ' yeni parsel eklendi · toplam ' + c2.par, 3000); };
    $('mrgClear').onclick = function () { ask('Birleştirmeyi temizle', 'Biriktirilen tüm mahalle klasörleri ve parseller silinsin mi? (Haritadaki parsellere dokunmaz.)', [{ text: 'Temizle', cls: 'danger', fn: function () { tkgmStorePut({}); mergeSel = {}; mergeView = null; updateMergeBtn(); renderMergeSheet(); toast('Birleştirme temizlendi'); } }, { text: 'Vazgeç' }]); };
  }
  function mergeTkgm() { tkgmStoreAddCurrent(); mergeView = null; renderMergeSheet(); showSheet('sheetMerge'); updateMergeBtn(); }

  // ── haritaya dokununca nesne bul ──
  function hitFeatureAt(latlng) {   // verilen konuma en yakın nesneyi (öncelik noktalar) bul
    if (!datasets.length) return null;
    var z = map.getZoom(), res = WORLD / (256 * Math.pow(2, z));
    var mp = BZK.toMerc(latlng.lng, latlng.lat), tol = 12 * res, best = null;
    for (var d = datasets.length - 1; d >= 0; d--) {
      var ds = datasets[d]; if (ds.hidden) continue;
      var hits = ds.tree.search({ minX: mp[0] - tol, minY: mp[1] - tol, maxX: mp[0] + tol, maxY: mp[1] + tol });
      for (var h = 0; h < hits.length; h++) {
        var f = hits[h].f; if (f.del || (ds.layers[f.layer] && ds.layers[f.layer].visible === false)) continue;
        var score = null;
        if (f.g === 'P' || f.g === 'T') { var dx = f.m[0] - mp[0], dy = f.m[1] - mp[1], dd = Math.sqrt(dx * dx + dy * dy); if (dd <= tol) score = dd / res; }
        else if (f.g === 'L') { var dl = distToLines(mp, f.m); if (dl <= tol) score = dl / res + 1; }
        else { var dE = distToLines(mp, [].concat.apply([], f.m)); if (dE <= tol) score = dE / res + 2; else if (BZK.geom.inMulti(mp, f.m)) { var ar = (f.bb[2] - f.bb[0]) * (f.bb[3] - f.bb[1]) / (res * res); score = 20 + Math.log(1 + ar); } }
        if (score != null && (!best || score < best.score)) best = { score: score, ds: ds, fi: hits[h].i };
      }
    }
    return best ? { ds: best.ds, fi: best.fi } : null;
  }
  map.on('contextmenu', function (e) {   // UZUN BAS: nokta/nesne üzerindeyse BİLGİ (i), değilse o noktaya yol tarifi
    if (navPick || measuring) return;
    if (e.originalEvent) { try { e.originalEvent.preventDefault(); } catch (x) { /* yok */ } }
    var hit = hitFeatureAt(e.latlng);
    if (hit) { showFeature(hit.ds, hit.fi, { keepZoom: true }); return; }   // nokta/nesne bilgisi
    navStart({ label: 'Seçilen nokta', ll: e.latlng });
    toast('Uzun bastığınız yere rota çiziliyor…', 1800);
  });
  map.on('click', function (e) {
    if (navPick) { navPickAt(e.latlng); return; }
    if (measuring) { addMeasurePoint(e.latlng); return; }
    if (!datasets.length) { if (S.tkgmFetch !== false) tkgmFetch(e.latlng); return; }
    var p = map.project(e.latlng, map.getZoom()); // piksel
    var z = map.getZoom(), res = WORLD / (256 * Math.pow(2, z));
    var mp = BZK.toMerc(e.latlng.lng, e.latlng.lat);
    var tol = 10 * res;
    var best = null;
    for (var d = datasets.length - 1; d >= 0; d--) {
      var ds = datasets[d];
      if (ds.hidden) continue;
      var hits = ds.tree.search({ minX: mp[0] - tol, minY: mp[1] - tol, maxX: mp[0] + tol, maxY: mp[1] + tol });
      for (var h = 0; h < hits.length; h++) {
        var f = hits[h].f;
        if (f.del || (ds.layers[f.layer] && ds.layers[f.layer].visible === false)) continue;
        var score = null;
        if (f.g === 'P' || f.g === 'T') {
          if (f.g === 'T' && !S.texts) continue;
          var dx = f.m[0] - mp[0], dy = f.m[1] - mp[1], dd = Math.sqrt(dx * dx + dy * dy);
          if (dd <= tol) score = dd / res;
        } else if (f.g === 'L') {
          var dl = distToLines(mp, f.m);
          if (dl <= tol) score = dl / res + 1;
        } else {
          var dE = distToLines(mp, [].concat.apply([], f.m));
          if (dE <= tol) score = dE / res + 2;
          else if (BZK.geom.inMulti(mp, f.m)) {
            var ar = (f.bb[2] - f.bb[0]) * (f.bb[3] - f.bb[1]) / (res * res);
            score = 20 + Math.log(1 + ar); // küçük alan öncelikli
            if (parcelOf(ds, hits[h].i)) score -= 4;
          }
        }
        if (score != null && (!best || score < best.score)) best = { score: score, ds: ds, fi: hits[h].i };
      }
    }
    var isParcel = best && parcelOf(best.ds, best.fi);
    if (best && (isParcel || S.tkgmFetch === false || best.score < 20)) focusFeature(best.ds, best.fi, true);
    else { clearSelection(); if (S.tkgmFetch !== false) tkgmFetch(e.latlng); }
  });
  function distToLines(p, lines) {
    var best = Infinity;
    for (var l = 0; l < lines.length; l++) {
      var ln = lines[l];
      for (var i = 1; i < ln.length; i++) {
        var a = ln[i - 1], b = ln[i], dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy;
        var t = L2 ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2 : 0;
        t = Math.max(0, Math.min(1, t));
        var qx = a[0] + t * dx - p[0], qy = a[1] + t * dy - p[1], d = qx * qx + qy * qy;
        if (d < best) best = d;
      }
    }
    return Math.sqrt(best);
  }

  // ───────────────────────── arama ─────────────────────────
  function updateParcelStats() {
    var n = 0, files = 0;
    datasets.forEach(function (d) { if (d.parcels && d.parcels.length) { n += d.parcels.length; files++; } });
    $('parcelStats').innerHTML = !datasets.length ? 'Önce bir harita dosyası açın.' :
      n ? (n.toLocaleString('tr-TR') + ' parsel tanındı (' + files + ' dosya). Yalnız ada yazarsanız adadaki tüm parseller listelenir; yalnız parsel yazarsanız tüm adalarda aranır.') :
        'Açık dosyalarda parsel tanınamadı. "Metin Ara" sekmesinden yazılarda arama yapabilirsiniz.';
  }
  // Türkçe harf duyarsız karşılaştırma: "camiikebir" = "CAMİİKEBİR" = "Camiikebir"
  function trKey(t) {
    return String(t || '').toLocaleUpperCase('tr').replace(/[ÇĞİÖŞÜÂÎÛ]/g, function (c) { return { 'Ç': 'C', 'Ğ': 'G', 'İ': 'I', 'Ö': 'O', 'Ş': 'S', 'Ü': 'U', 'Â': 'A', 'Î': 'I', 'Û': 'U' }[c]; }).replace(/[^A-Z0-9]/g, '');
  }
  function notFound(out) { out.innerHTML = '<div class="empty-res nf">ARANAN BULUNAMADI</div>'; }
  function fillMahList() {   // Köy/Mahalle önerileri: dosyalardaki mahalle adları
    var seen = {}, opts = [];
    datasets.forEach(function (d) { (d.parcels || []).forEach(function (p) { var m = (p.mahalle || '').trim(); if (m && !seen[m]) { seen[m] = 1; opts.push(m); } }); });
    opts.sort(function (a, b) { return a.localeCompare(b, 'tr'); });
    $('mahList').innerHTML = opts.slice(0, 400).map(function (m) { return '<option value="' + esc(m) + '">'; }).join('');
  }
  function doFind() {
    var ada = $('inAda').value.trim(), parsel = $('inParsel').value.trim(), mah = $('inMah').value.trim();
    var out = $('results');
    if (!datasets.length) { out.innerHTML = '<div class="empty-res">Önce bir harita dosyası açın.</div>'; return; }
    if (!ada && !parsel) { out.innerHTML = '<div class="empty-res">Ada veya parsel numarası girin.</div>'; return; }
    var res = BZK.findParcels(datasets, ada, parsel);
    if (mah) {   // Köy/Mahalle yazıldıysa: parselin mahalle bilgisi ya da dosya adı eşleşmeli
      var k = trKey(mah);
      res = res.filter(function (r) { var d = datasets[r.di]; return trKey(r.p.mahalle).indexOf(k) >= 0 || trKey(fixMoji(d.name)).indexOf(k) >= 0; });
    }
    if (!res.length) { notFound(out); return; }
    if (res.length === 1) { pickResult(res[0]); return; }
    out.innerHTML = '';
    showMany(res); showSheet('sheetSearch');
    if (!parsel) {
      var all = document.createElement('div'); all.className = 'res';
      all.innerHTML = '<div><div class="res-main">' + esc(ada) + ' adanın tümünü göster</div><div class="res-sub">' + res.length + ' parsel</div></div><div class="res-arrow">›</div>';
      all.onclick = function () { showMany(res); };
      out.appendChild(all);
    }
    res.slice(0, 300).forEach(function (r) {
      var ds = datasets[r.di], el = document.createElement('div'); el.className = 'res';
      var ms = BZK.measure(ds, ds.features[r.p.fi]);
      el.innerHTML = '<div><div class="res-main">' + esc((r.p.ada || '?') + ' / ' + r.p.parsel) + '</div><div class="res-sub">' + esc([r.p.mahalle, fmt(ms.area, 2) + ' m²', ds.name].filter(Boolean).join(' · ')) + '</div></div><div class="res-arrow">›</div>';
      el.onclick = function () { pickResult(r); };
      out.appendChild(el);
    });
  }
  function pickResult(r) {
    closeSheets();
    focusFeature(datasets[r.di], r.p.fi);
  }
  // Seçilen parsele yakınlaş, vurgula ve alt şeritte göster
  function focusFeature(ds, fi, noZoom) {
    S.lastSel = { id: ds.id, fi: fi }; saveSettings();
    var f = ds.features[fi];
    clearSelection();
    selected = { ds: ds, fi: fi };
    if (!noZoom) zoomToFeature(f, 150);
    setTimeout(function () { if (selected && selected.ds === ds && selected.fi === fi) { selLayer.clearLayers(); highlight(ds, f); } }, noZoom ? 0 : 450);
    var pc = parcelOf(ds, fi);
    var ptName = f.text || (f.props && f.props.name) || '';   // KML/nokta adı başlıkta gösterilsin
    var title = pc ? (pc.ada ? pc.ada + ' Ada ' : '') + pc.parsel + ' Parsel' : (ptName || ({ A: 'Alan', L: 'Çizgi', P: 'Nokta', T: 'Yazı' })[f.g]);
    var ms = (f.g === 'A' || f.g === 'L') ? BZK.measure(ds, f) : null;
    var sub = [];
    if (pc && pc.mahalle) sub.push(pc.mahalle);
    if (ms && f.g === 'A') sub.push(fmt(ms.area, 2) + ' m²');
    else if (ms) sub.push(fmt(ms.length, 2) + ' m');
    if (f.g === 'T') sub.push(f.text);
    sub.push(ds.name);
    var cll = centerLL(ds, f);
    var yer = (pc && pc.mahalle) ? pc.mahalle : (ds.name ? fixMoji(ds.name).replace(/\.[^.]+$/, '').replace(/_(ITRF|ED50|TM)\w*/ig, '').replace(/[_]+/g, ' ').trim() : '');   // Köy/Mahalle (yoksa dosya adından)
    showSelbar(title, sub.join(' · '), [
      { t: 'Bilgi', fn: function () { if (ds.isTkgm || hasOznitelik(f)) showOznitelik(ds, fi); else showFeature(ds, fi, { keepZoom: true }); } },
      { t: 'GİT+', cls: 'git', fn: function () { navListAdd(ds, f, title, yer, cll); } },
      { t: 'Yol Tarifi', fn: function () { navStart({ ds: ds, f: f, label: title, sub2: yer, cll: cll }); } },
      ds.isTkgm && pc ? { t: 'Kaldır', cls: 'clr', fn: function () { tkgmRemove(ds, pc); } } : { t: 'PDF', cls: 'ps', fn: function () { quickPdf(ds, f, pc, ms, title); } },
      { t: '', cls: 'del', html: '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg>', fn: function () { askDelFeature(ds, f, title); } }
    ], { cols: '1fr 1fr 1fr 1fr 34px' });
  }
  // ── ÖZNİTELİK BİLGİSİ (TKGM Parsel Sorgu'daki etiketin aynısı) ──
  function oznVal(p, keys) {
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i], cap = k.charAt(0).toUpperCase() + k.slice(1);
      var v = (p[k] != null && String(p[k]).trim() !== '') ? p[k] : ((p[cap] != null && String(p[cap]).trim() !== '') ? p[cap] : null);
      if (v != null) return String(v);
    }
    return '-';
  }
  function oznArea(p) {
    var v = oznVal(p, ['tapuAlani', 'alan', 'alanTapu']);
    if (v === '-') return '-';
    var num = parseFloat(String(v).replace(/\s/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'));
    if (isFinite(num)) return num.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return v;
  }
  function hasOznitelik(f) {
    var p = (f && f.props) || {};   // öznitelikler f.props içinde tutulur
    var ks = ['adaNo', 'parselNo', 'nitelik', 'mevkii', 'mevki', 'pafta', 'alan', 'tapuAlani', 'mahalleAd', 'zeminTip'];
    for (var i = 0; i < ks.length; i++) {
      var k = ks[i], cap = k.charAt(0).toUpperCase() + k.slice(1);
      if ((p[k] != null && String(p[k]).trim() !== '') || (p[cap] != null && String(p[cap]).trim() !== '')) return true;
    }
    return false;
  }
  function showOznitelik(ds, fi) {
    var f = ds.features[fi], p = (f && f.props) || {};   // öznitelikler f.props içinde (TKGM parseli ve GML/SHP dahil) — Detay kartıyla AYNI kaynak
    var pc = parcelOf(ds, fi) || {};                      // çizim kökenli parsellerde İl/İlçe/Mahalle/Ada/Parsel burada
    var ms = (f && (f.g === 'A' || f.g === 'L')) ? BZK.measure(ds, f) : null;
    function pick(keys, fb) { var v = oznVal(p, keys); if (v && v !== '-') return v; return (fb != null && String(fb).trim() !== '') ? String(fb) : '-'; }
    var area = oznArea(p);   // öznitelikteki Tapu Alanı; yoksa hesaplanan alan
    if ((area === '-' || !area) && ms && f.g === 'A' && isFinite(ms.area)) area = ms.area.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' m²';
    var rows = [
      ['İl', pick(['il', 'ilAd'], pc.il)],
      ['İlçe', pick(['ilce', 'ilceAd'], pc.ilce)],
      ['Mahalle/Köy', pick(['mahalleAd', 'mahalle', 'koyAd'], pc.mahalle || ds.mah)],
      ['Mahalle No', oznVal(p, ['mahalleNo', 'mahalleId'])],
      ['Ada', pick(['adaNo', 'ada'], pc.ada)],
      ['Parsel', pick(['parselNo', 'parsel'], pc.parsel)],
      ['Tapu Alanı', area],
      ['Nitelik', oznVal(p, ['nitelik', 'niteligi'])],
      ['Mevkii', oznVal(p, ['mevkii', 'mevki', 'mevkiiAd'])],
      ['Zemin Tip', oznVal(p, ['zeminKmdurum', 'zeminKmDurum', 'zeminTip', 'zeminTipi', 'zeminTipAd', 'zemintip', 'kmDurum', 'kmdurum', 'zemin', 'tapuZeminTip'])],
      ['Pafta', oznVal(p, ['pafta', 'paftaNo', 'paftaAd'])]
    ];
    var tb = $('oznBody'); if (!tb) { showFeature(ds, fi, { keepZoom: true }); return; }
    tb.innerHTML = rows.map(function (r) {   // İl dahil tüm satırlar her zaman gösterilir
      var val = (r[1] == null) ? '-' : String(r[1]);
      var n = val.length, cls = 'ozn-row', vst = '';
      if (n > 38) {                           // uzun değer (ör. uzun Nitelik): etiketin ALTINA tam genişlik + kademeli küçülen font ile sığdır
        cls += ' ozn-long';
        var fs = n > 170 ? 11 : (n > 110 ? 12 : (n > 70 ? 13 : 13.5));
        vst = ' style="font-size:' + fs + 'px"';
      }
      return '<div class="' + cls + '"><span class="ozn-k">' + r[0] + '</span><span class="ozn-v"' + vst + '>' + esc(val) + '</span></div>';
    }).join('');
    $('oznModal').classList.remove('hidden');
    var d = $('oznDetay'); if (d) d.onclick = function () { $('oznModal').classList.add('hidden'); showFeature(ds, fi, { keepZoom: true }); };
  }
  if ($('oznClose')) $('oznClose').onclick = function () { $('oznModal').classList.add('hidden'); };
  if ($('oznSrc')) $('oznSrc').onclick = function () { openUrl('https://parselsorgu.tkgm.gov.tr/'); };   // Kaynak: TKGM Parsel Sorgu
  // ── HATA BİLDİR / ÖNERİ ──
  var fbKind = 'Hata Bildirimi';
  function fbUpdateSeg() { document.querySelectorAll('#fbModal .fb-t').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-t') === fbKind); }); }
  function fbOpen() { fbKind = 'Hata Bildirimi'; fbUpdateSeg(); var t = $('fbText'); if (t) t.value = ''; $('fbModal').classList.remove('hidden'); setTimeout(function () { if (t) try { t.focus(); } catch (e) { /* yok */ } }, 120); }
  function fbClose() { $('fbModal').classList.add('hidden'); }
  if ($('fbModal')) {
    document.querySelectorAll('#fbModal .fb-t').forEach(function (b) { b.onclick = function () { fbKind = b.getAttribute('data-t'); fbUpdateSeg(); }; });
    if ($('fbClose')) $('fbClose').onclick = fbClose;
    if ($('fbCancel')) $('fbCancel').onclick = fbClose;
    var fbBuild = function () {
      var t = (($('fbText') && $('fbText').value) || '').trim();
      if (!t) { toast('Lütfen mesajınızı yazın'); return null; }
      var dev = ''; try { dev = navigator.userAgent || ''; } catch (e) { /* yok */ }
      var who = (S.user && S.user.name) ? ('\nKullanıcı: ' + S.user.name + ((S.user.org) ? ' · ' + S.user.org : '')) : '';
      return 'BOZOKLUHAN Harita Okuyucu — ' + fbKind + '\nSürüm: ' + APP_VER + who + '\nCihaz: ' + dev + '\n\n' + t;
    };
    var fbAddr = DEV_MAIL;   // geliştirici e-postası (öneri/hata) — lisans ile aynı sabit
    if ($('fbMail')) $('fbMail').onclick = function () {
      var body = fbBuild(); if (!body) return;
      var url = 'mailto:' + fbAddr + '?subject=' + encodeURIComponent('BOZOKLUHAN Harita — ' + fbKind + ' (v' + APP_VER + ')') + '&body=' + encodeURIComponent(body);
      fbClose();
      openUrl(url);
      toast('E-posta uygulaması açılıyor · mesajınızı gönderin', 2800);
    };
    if ($('fbShare')) $('fbShare').onclick = function () {
      var body = fbBuild(); if (!body) return;
      fbClose();
      try { share(body + '\n\nİletişim: 0 532 234 18 06 · ' + fbAddr, 'BOZOKLUHAN Harita — ' + fbKind); } catch (e) { /* yok */ }
      toast('Paylaşım ekranı açılıyor · mesajınızı gönderin', 2800);
    };
  }
  if ($('btnFeedback')) $('btnFeedback').onclick = function () { closeSheets(); setTimeout(fbOpen, 120); };
  function showSelbar(title, sub, btns, opt) {
    opt = opt || {};
    $('sbTitle').textContent = title; $('sbSub').textContent = sub || '';
    $('selbar').classList.toggle('sb-file', !!opt.file);
    var box = $('sbBtns'); box.innerHTML = '';
    btns.forEach(function (b) {
      var el = document.createElement('button'); el.className = 'sb-btn ' + (b.cls || ''); if (b.html) { el.innerHTML = b.html; el.setAttribute('aria-label', 'Sil'); } else el.textContent = b.t; el.onclick = b.fn; box.appendChild(el);
    });
    box.style.gridTemplateColumns = opt.cols || ('repeat(' + btns.length + ', 1fr)');
    $('selbar').classList.remove('hidden'); document.body.classList.add('sel-on');
  }
  $('sbX').onclick = function () { if ($('selbar').classList.contains('sb-file')) hideSelbar(); else clearSelection(); };
  function hideSelbar() { $('selbar').classList.add('hidden'); document.body.classList.remove('sel-on'); }
  function clearSearch() {
    if (S.lastSel) { S.lastSel = null; saveSettings(); }
    clearSelection();
    $('inAda').value = ''; $('inParsel').value = ''; $('inText').value = ''; $('inMah').value = '';
    $('results').innerHTML = '';
    updateParcelStats();
  }
  function showMany(res) {
    closeSheets(); clearSelection();
    var bb = null;
    res.forEach(function (r) {
      var f = datasets[r.di].features[r.p.fi];
      highlight(datasets[r.di], f, true);
      bb = bb ? [Math.min(bb[0], f.bb[0]), Math.min(bb[1], f.bb[1]), Math.max(bb[2], f.bb[2]), Math.max(bb[3], f.bb[3])] : f.bb.slice();
    });
    if (bb) fitMercBox(bb, 150);
    var a = res[0].p.ada, same = res.every(function (r) { return r.p.ada === a; });
    showSelbar((same && a ? a + ' Ada · ' : '') + res.length + ' parsel bulundu', 'Ayrıntı için listeden seçin veya parsele dokunun', [
      { t: 'Listeyi Göster', fn: function () { showSheet('sheetSearch'); } },
      { t: 'Temizle', cls: 'clr', fn: clearSearch }
    ]);
  }
  function fitMercBox(b, bottomPad) {
    map.stop();
    map.fitBounds(L.latLngBounds(mercToLatLng([b[0], b[1]]), mercToLatLng([b[2], b[3]])),
      { paddingTopLeft: [24, 66], paddingBottomRight: [24, bottomPad || 40], maxZoom: 21, animate: false });
  }
  $('btnClearFind').onclick = function () { clearSearch(); $('inAda').focus(); };
  $('btnClearText').onclick = function () { $('inText').value = ''; $('results').innerHTML = ''; $('inText').focus(); };
  $('btnFind').onclick = doFind;
  $('btnRel').onclick = function () { openRelList(); };
  $('inAda').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('inParsel').focus(); });
  $('inMah').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('inAda').focus(); });
  $('inMah').addEventListener('focus', fillMahList);
  $('inParsel').addEventListener('keydown', function (e) { if (e.key === 'Enter') { this.blur(); doFind(); } });

  function doTextFind() {
    var q = $('inText').value.trim(), out = $('results');
    if (!q) return;
    var res = BZK.textSearch(datasets, q, 300);
    if (!res.length) { notFound(out); return; }
    out.innerHTML = '';
    res.forEach(function (r) {
      var ds = datasets[r.di], f = ds.features[r.fi], el = document.createElement('div'); el.className = 'res';
      el.innerHTML = '<div><div class="res-main">' + esc(r.text) + '</div><div class="res-sub">' + esc((ds.layers[f.layer] || {}).name + ' · ' + ds.name) + '</div></div><div class="res-arrow">›</div>';
      el.onclick = function () { closeSheets(); focusFeature(ds, r.fi); };
      out.appendChild(el);
    });
  }
  $('btnTextFind').onclick = doTextFind;
  $('inText').addEventListener('keydown', function (e) { if (e.key === 'Enter') { this.blur(); doTextFind(); } });

  // ───────────────────────── konum (GPS) - anlık takip ─────────────────────────
  var gpsWatch = null, gpsMarker = null, gpsCircle = null, gpsFirst = true, lastPos = null, prevPos = null;
  var follow = false, heading = null;
  var target = null, targetLine = null;
  var TR_DIR = ['Kuzey', 'Kuzeydoğu', 'Doğu', 'Güneydoğu', 'Güney', 'Güneybatı', 'Batı', 'Kuzeybatı'];
  function haversine(a, b) {
    var R = 6371008.8, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(x)));
  }
  function bearing(a, b) {
    var r = Math.PI / 180, y = Math.sin((b.lng - a.lng) * r) * Math.cos(b.lat * r);
    var x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lng - a.lng) * r);
    return (Math.atan2(y, x) / r + 360) % 360;
  }
  function fmtDist(m) { return m >= 1000 ? fmt(m / 1000, 2) + ' km' : Math.round(m) + ' m'; }
  function setFollow(on) {
    follow = on;
    $('btnLocate').classList.toggle('on', gpsWatch != null && on);
    $('btnLocate').classList.toggle('half', gpsWatch != null && !on);
  }
  map.on('dragstart', function () { if (follow) setFollow(false); if (navUp) setNavUp(false, true); });

  // ── Yöne göre döndürme: harita gidiş yönü yukarıda olacak şekilde döner (yol tarifindeki gibi) ──
  var navUp = false, navBrg = 0, navHintT = 0;
  function mapBearing() { return map.getBearing ? map.getBearing() : 0; }
  function setBearing(b) { if (map.setBearing) map.setBearing(b); updateNorth(); }
  function updateNorth() {
    var b = mapBearing(), bn = ((b % 360) + 360) % 360, on = bn > 0.5 && bn < 359.5;   // 0° değilse göster
    var el = $('btnNorth'); el.classList.toggle('hidden', !on);
    if (on) {
      var fd = document.querySelector('.fd-top'), r = fd ? fd.getBoundingClientRect() : null;
      el.style.top = (r ? r.bottom + 10 : 120) + 'px';
      el.querySelector('svg').style.transform = 'rotate(' + b.toFixed(1) + 'deg)';
    }
    updateGpsArrow();
  }
  function setNavUp(on, keep) {
    navUp = on;
    $('btnLocate').classList.toggle('nav', on);
    if (on) { navHintT = 0; applyNav(true); }
    else if (!keep) setBearing(0);
    else updateNorth();
  }
  var _bearT = 0;
  function applyNav(force) {
    if (!navUp) return;
    if (heading == null) { if (force || Date.now() - navHintT > 15000) { navHintT = Date.now(); toast('Yön için hareket etmeye başlayın; gidiş yönü belirlenince harita döner', 3500); } return; }
    var now = Date.now();
    if (!force && now - _bearT < 700) return;   // 2. EKRAN DONMASI: dönme sıklığını daha da SINIRLA (700 ms). Her dönüş tüm karoları+parselleri yeniden çizer; sık dönüş = donma.
    var cur = mapBearing(), want = (360 - heading) % 360, d = ((want - cur) % 360 + 540) % 360 - 180;
    // Kademeli (fractional) dönüş kaldırıldı: her küçük adım ayrı bir yeniden-çizimdi. Artık yalnız yön 12°'den çok saptığında TEK seferde hedefe döner → çok daha az yeniden-çizim, donma yok.
    if (force || Math.abs(d) > 12) { setBearing(want); _bearT = now; }
  }
  map.on('rotate', function () { if (!navUp) updateNorth(); });
  $('btnNorth').onclick = function () { if (navUp) setNavUp(false); else setBearing(0); toast('Kuzey yukarı'); };

  function visOffset() {   // alt / üst paneller yüzünden görünen ortanın kayması (piksel)
    var bot = 0, top = 0, mr = $('map').getBoundingClientRect();
    ['gpsPanel', 'coordbar', 'selbar', 'navPill'].forEach(function (id) {
      var e = $(id); if (!e || e.classList.contains('hidden') || !e.offsetParent) return;
      var r = e.getBoundingClientRect();
      if (r.top > mr.top + mr.height / 2) bot = Math.max(bot, mr.bottom - r.top); else top = Math.max(top, r.bottom - mr.top);
    });
    return (bot - top) / 2;
  }
  function meCenterLL(ll, z) { var dy = visOffset(); if (Math.abs(dy) < 4) return ll; return map.unproject(map.project(ll, z).add([0, dy]), z); }
  function centerOnMe(minZoom) {   // konum ekranın görünen ortasına gelir (konumdaysa da yeniden ortalanır)
    if (!lastPos) return false;
    var z = Math.max(map.getZoom(), minZoom || 17);
    map.stop();
    map.setView(meCenterLL(L.latLng(lastPos.lat, lastPos.lng), z), z, { animate: false });
    return true;
  }
  $('btnLocate').onclick = function () {
    if (gpsWatch == null) { startGps(true); toast('Konum alınıyor…', 1800); return; }
    if (!lastPos) { toast('Konum bekleniyor…', 1800); return; }
    if (follow && !navUp) {   // 2. dokunuş: gidiş yönüne göre döndür
      setNavUp(true); centerOnMe();
      toast('Harita gidiş yönüne göre dönüyor · tekrar dokununca kuzey yukarı', 3200);
      return;
    }
    if (navUp) { setNavUp(false); centerOnMe(); toast('Kuzey yukarı · konum takip ediliyor'); return; }
    setFollow(true); centerOnMe();
    toast('Konumunuz takip ediliyor · yöne göre döndürmek için tekrar dokunun', 3000);
  };
  // SARI hızlı konum düğmesi: görevi SADECE konumu getirip yaklaştırmaktır. Takip/döndürme gibi başka görev yüklemez.
  function quickLocate() {
    if (gpsWatch == null) { startGps(false); toast('Konum alınıyor…', 1800); return; }
    if (!lastPos) { toast('Konum bekleniyor…', 1800); return; }
    centerOnMe(18);   // konuma git + yaklaştır
  }
  if ($('btnQLoc')) $('btnQLoc').onclick = quickLocate;
  if ($('btnQLoc2')) $('btnQLoc2').onclick = quickLocate;

  var arrowAng = 0;
  function updateGpsArrow() {   // ok: harita gidiş yönüne dönükken sabit (yukarı); değilse gidiş yönünü gösterir
    var el = gpsMarker && gpsMarker.getElement && gpsMarker.getElement(); if (!el) return;
    var ar = el.querySelector('.gps-arrow');
    // ok YALNIZCA yol tarifi aktifken (nav) ve hareket halindeyken (heading var) görünür
    if (!nav || heading == null) { ar.style.display = 'none'; return; }
    var want = navUp ? 0 : heading + mapBearing();
    arrowAng += ((want - arrowAng) % 360 + 540) % 360 - 180;   // en kısa yoldan: kendi ekseninde tur atmaz
    ar.style.display = 'block'; ar.style.transform = 'rotate(' + arrowAng.toFixed(1) + 'deg)';
  }
  function gpsIconHtml() {
    return '<div class="gps-wrap"><div class="gps-pulse"></div><div class="gps-arrow"></div><div class="gps-dot"></div></div>';
  }
  var nativeGps = false, lastGnssT = 0, hadGnss = false;
  window.__gpsFix = function (lat, lon, alt, acc, spd, brg, t, sats, prov, msl) {
    // KONUM DOĞRULUĞU: ilk konum doğru gelir (GPS), sonra ağ (wifi/baz) konumu araya girince işaret YANLIŞ yere atlar.
    // Çözüm: GPS bir kez çalıştıysa, ağ konumunu uzun süre (son GPS sabitinden 45 sn) TÜMDEN yok say. GPS gerçekten
    // susarsa (45 sn fix yok) ancak o zaman yedek olarak ağ konumu kabul edilir. GPS hattı aynen korunur, doğruluğu bozulmaz.
    if (prov === 'gps') { lastGnssT = Date.now(); hadGnss = true; }
    else {   // 'network' (ağ) konumu — GPS'e göre çok kaba, konumu kilometrelerce yanlış yere atabilir
      if (hadGnss && Date.now() - lastGnssT < 45000) return;                              // GPS yakın zamanda geldi → ağ konumunu yok say
      if (lastPos && lastPos.prov === 'gps' && acc > (lastPos.acc || 9999) + 50) return;  // eldeki GPS'ten çok daha kötü doğruluk → yok say
    }
    onPos({ coords: { latitude: lat, longitude: lon, altitude: alt, accuracy: acc, speed: spd, heading: brg >= 0 ? brg : null }, _sats: sats, _prov: prov, _msl: msl });
  };
  function startGps(followOn) {
    if (gpsWatch != null) { setFollow(followOn); return; }
    gpsFirst = true;
    toast('Konum alınıyor…');
    if (Android && Android.gpsStart) {
      var r = ''; try { r = String(Android.gpsStart()); } catch (e) { r = 'err'; }
      if (r === 'ok') { nativeGps = true; gpsWatch = 'native'; setFollow(followOn); return; }
      if (r === 'izin') { toast('Konum izni verilmedi. Telefon ayarlarından Bzk.Harita için konum iznini açın.', 4500); return; }
    }
    if (!navigator.geolocation) { toast('Bu cihazda konum servisi yok'); return; }
    if (!window.isSecureContext) { geoInsecureDialog(); return; }   // ham .html / http: tarayıcı konumu engeller (bilhassa telefonda)
    gpsWatch = navigator.geolocation.watchPosition(onPos, function (err) {
      if (err.code === 1) { stopGps(true); geoDeniedDialog(); return; }   // izin reddi: yol gösteren pencere + tekrar dene
      // geçici hata (zaman aşımı / sinyal yok): takip sürer, son konum korunur
      if (!lastPos) toast('Uydu sinyali bekleniyor… Açık alanda ve konum (GPS) açık olmalı', 3800);
    }, { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 });
    setFollow(followOn);
  }
  function onPos(pos) {
    var ll = L.latLng(pos.coords.latitude, pos.coords.longitude);
    if (pos.coords.heading != null && !isNaN(pos.coords.heading) && (pos.coords.speed || 0) > 0.6) heading = pos.coords.heading;
    else if (prevPos && haversine(prevPos, ll) > 4) heading = bearing(prevPos, ll);
    if (!prevPos || haversine(prevPos, ll) > 4) prevPos = { lat: ll.lat, lng: ll.lng };
    lastPos = { lat: ll.lat, lng: ll.lng, acc: pos.coords.accuracy, speed: pos.coords.speed, alt: pos.coords.altitude, t: Date.now(), sats: pos._sats > 0 ? pos._sats : 0, prov: pos._prov || '', msl: pos._msl != null && !isNaN(pos._msl) && pos._msl > -1000 ? pos._msl : null };
    if (typeof gpsOnFix === 'function') gpsOnFix(lastPos);
    if (!gpsMarker) {
      gpsCircle = L.circle(ll, { radius: pos.coords.accuracy, color: '#1e88e5', weight: 1, opacity: 0.45, fillColor: '#1e88e5', fillOpacity: 0.07, interactive: false }).addTo(map);
      gpsMarker = L.marker(ll, { icon: L.divIcon({ className: '', html: gpsIconHtml(), iconSize: [44, 44], iconAnchor: [22, 22] }), interactive: false, zIndexOffset: 1000 }).addTo(map);
    } else { gpsMarker.setLatLng(ll); gpsCircle.setLatLng(ll).setRadius(pos.coords.accuracy); }
    updateGpsArrow();
    applyNav(false);
    if (nav) navTick();
    if (gpsFirst) {
      gpsFirst = false;
      if (target) fitMeAndTarget(); else centerOnMe();
    } else if (follow) {
      var _nw = Date.now();   // takip ederken ortalamayı kısıtla: sık konum güncellemelerinde harita sürekli animasyonla donmasın
      if (_nw - _followT > 650) { _followT = _nw; map.panTo(meCenterLL(ll, map.getZoom()), { animate: true, duration: 0.45 }); }
    }
    updateTarget();
    var nw = Date.now(); if (nw - cbLastT > 350) { cbLastT = nw; updateCoordBar(); } else if (!cbPend) { cbPend = setTimeout(function () { cbPend = 0; cbLastT = Date.now(); updateCoordBar(); }, 360); }
  }
  var cbLastT = 0, cbPend = 0, _followT = 0;
  function stopGps(silent) {
    if (typeof gpsAutoStop === 'function') gpsAutoStop(true);
    if (nativeGps) { try { Android.gpsStop(); } catch (e) { /* yok */ } nativeGps = false; }
    else if (gpsWatch != null) navigator.geolocation.clearWatch(gpsWatch);
    gpsWatch = null; lastPos = null; prevPos = null; heading = null; hadGnss = false; lastGnssT = 0;
    if (navUp) setNavUp(false);
    if (gpsMarker) { map.removeLayer(gpsMarker); map.removeLayer(gpsCircle); gpsMarker = gpsCircle = null; }
    setFollow(false);
    $('btnLocate').classList.remove('half');
    updateTarget(); updateCoordBar();
    if (!silent) toast('Konum takibi kapatıldı');
  }
  // Hedef parsel: konumdan parsele kesikli çizgi, mesafe ve yön
  var targetLayer = L.layerGroup().addTo(map);
  function drawTargetShape() {
    targetLayer.clearLayers();
    if (!target) return;
    var st = { color: '#ff1744', weight: 4, opacity: 1, fillColor: '#ff1744', fillOpacity: 0.16, interactive: false };
    if (!target.f) {
      if (target.rings && target.rings.length) {   // listeden gelen parsel (saklı sınır)
        target.rings.forEach(function (r) { var pts = r.map(function (p) { return [p[0], p[1]]; }); (target.g === 'L' ? L.polyline : L.polygon)(pts, st).addTo(targetLayer); });
      }
      var phtml = target.hsn
        ? '<div class="tgt-pin hsn"><div class="tgt-lbl">' + esc(target.label) + '</div><span class="hsn-flag"></span><span class="hsn-pole"></span><span class="hsn-dot"></span></div>'
        : '<div class="tgt-pin"><div class="tgt-lbl">' + esc(target.label) + '</div><div class="tgt-dot"></div></div>';
      L.marker(target.ll, { icon: L.divIcon({ className: '', html: phtml, iconSize: [0, 0], iconAnchor: [0, 0] }), interactive: false, zIndexOffset: 900 }).addTo(targetLayer);
      return;
    }
    var f = target.f;
    if (f.g === 'A') L.polygon(f.m.map(function (p) { return p.map(function (r) { return r.map(mercToLatLng); }); }), st).addTo(targetLayer);
    else if (f.g === 'L') L.polyline(f.m.map(function (l) { return l.map(mercToLatLng); }), st).addTo(targetLayer);
    var tb = f.bb, top = f.g === 'A' || f.g === 'L' ? mercToLatLng([(tb[0] + tb[2]) / 2, tb[3]]) : target.ll;
    L.marker(top, { icon: L.divIcon({ className: '', html: '<div class="tgt-pin"><div class="tgt-lbl">' + esc(target.label) + '</div><div class="tgt-dot"></div></div>', iconSize: [0, 0], iconAnchor: [0, 0] }), interactive: false, zIndexOffset: 900 }).addTo(targetLayer);
  }
  function setTarget(ds, f, label, cll, withGps) {
    target = { ds: ds, f: f, label: label, ll: L.latLng(cll[1], cll[0]) };
    drawTargetShape();
    if (withGps !== false) {
      if (gpsWatch == null) startGps(false);
      else { setFollow(false); fitMeAndTarget(); }
    }
    updateTarget(); updateCoordBar();
    toast(label + ' hedef olarak işaretlendi');
  }
  function routeTo(ds, f, label, cll) {
    setTarget(ds, f, label, cll, false);
    goAway('https://www.google.com/maps/dir/?api=1&destination=' + cll[1].toFixed(7) + ',' + cll[0].toFixed(7) + '&travelmode=driving', 'Yol tarifi');
  }
  function clearTarget() {
    if (nav) { navEnd(true); return; }
    target = null;
    targetLayer.clearLayers();
    if (targetLine) { map.removeLayer(targetLine); targetLine = null; }
    updateCoordBar();
  }
  // ───────────── GİT Listesi (seçilen parseller) + en yakın kenar noktası ─────────────
  var navList = Array.isArray(S.navList) ? S.navList : [];
  function featRingsLL(f) {
    var out = [];
    if (f.g === 'A') { (f.m || []).forEach(function (poly) { poly.forEach(function (ring) { out.push(ring.map(function (p) { var ll = mercToLatLng(p); return [ll.lat, ll.lng]; })); }); }); }
    else if (f.g === 'L') { (f.m || []).forEach(function (line) { out.push(line.map(function (p) { var ll = mercToLatLng(p); return [ll.lat, ll.lng]; })); }); }
    var tot = out.reduce(function (a, r) { return a + r.length; }, 0);
    if (tot > 260) { var step = Math.ceil(tot / 260); out = out.map(function (r) { if (r.length <= 8) return r; var s = []; for (var i = 0; i < r.length; i += step) s.push(r[i]); if (s[s.length - 1] !== r[r.length - 1]) s.push(r[r.length - 1]); return s; }); }
    return out;
  }
  function nearestOnRings(lat, lng, rings) {
    if (!rings || !rings.length) return null;
    var la0 = lat * Math.PI / 180, kx = 111320 * Math.cos(la0), ky = 110574, best = Infinity, bla = lat, bln = lng;
    rings.forEach(function (r) {
      for (var i = 0; i < r.length - 1; i++) {
        var ax = (r[i][1] - lng) * kx, ay = (r[i][0] - lat) * ky, bx = (r[i + 1][1] - lng) * kx, by = (r[i + 1][0] - lat) * ky;
        var dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / L2)) : 0;
        var px = ax + t * dx, py = ay + t * dy, d = Math.hypot(px, py);
        if (d < best) { best = d; bln = lng + px / kx; bla = lat + py / ky; }
      }
    });
    return { lat: bla, lng: bln, d: best };
  }
  function pointInRingsLL(lat, lng, rings) {
    var r = rings && rings[0]; if (!r) return false; var inside = false;
    for (var i = 0, j = r.length - 1; i < r.length; j = i++) { var yi = r[i][0], xi = r[i][1], yj = r[j][0], xj = r[j][1]; if (((yi > lat) !== (yj > lat)) && (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi)) inside = !inside; }
    return inside;
  }
  function targetPoint() {   // hedefin konuma EN YAKIN kenar noktası (yoksa merkez)
    if (target && target.rings && target.rings.length && lastPos) { var n = nearestOnRings(lastPos.lat, lastPos.lng, target.rings); if (n) return L.latLng(n.lat, n.lng); }
    return target ? target.ll : null;
  }
  function navListAdd(ds, f, label, sub, cll) {
    var id = (ds ? ds.id : 'x') + '|' + (f && f.fi != null ? f.fi : label) + '|' + cll[0].toFixed(5) + ',' + cll[1].toFixed(5);
    if (navList.some(function (x) { return x.id === id; })) { toast(label + ' zaten GİT listesinde', 2200); if (openSheet === 'sheetNav') renderNavList(); return; }
    navList.push({ id: id, label: label, sub: sub || '', cll: [cll[0], cll[1]], rings: f ? featRingsLL(f) : null, g: f ? f.g : 'P' });
    S.navList = navList; saveSettings(); updateNavFab();
    toast(label + ' → GİT listesine eklendi (' + navList.length + ')', 2600);
    if (openSheet === 'sheetNav') renderNavList();
  }
  function navListAddPoint(label, ll) {   // Haritadan Seçilen Nokta (HSN) → GİT listesi
    var cll = [ll.lng, ll.lat];
    var id = 'hsn|' + label + '|' + cll[0].toFixed(5) + ',' + cll[1].toFixed(5);
    if (navList.some(function (x) { return x.id === id; })) { toast(label + ' zaten GİT listesinde', 2200); if (openSheet === 'sheetNav') renderNavList(); return; }
    navList.push({ id: id, label: label, sub: 'HSN', cll: cll, rings: null, g: 'P', hsn: true });
    S.navList = navList; saveSettings(); updateNavFab();
    toast(label + ' → GİT listesine eklendi (HSN · ' + navList.length + ')', 2600);
    if (openSheet === 'sheetNav') renderNavList();
  }
  function navListAddStore(mk, dk) {   // TKGM Birleştir depo parselini GİT listesine ekle (basılı tut)
    var st = tkgmStoreGet(), g = st[mk]; if (!g || !g.parsels[dk]) return;
    var p = g.parsels[dk], lls = storeLLs(p);
    if (!lls.length) { toast('Parsel haritada konumlandırılamadı', 2600); return; }
    var minLa = 1e9, maxLa = -1e9, minLn = 1e9, maxLn = -1e9;
    var ring = lls.map(function (ll) { if (ll.lat < minLa) minLa = ll.lat; if (ll.lat > maxLa) maxLa = ll.lat; if (ll.lng < minLn) minLn = ll.lng; if (ll.lng > maxLn) maxLn = ll.lng; return [ll.lat, ll.lng]; });
    var lbl = (p.ada || '?') + '/' + (p.parsel || '?'), sub = g.info.mahalle || g.info.ilce || '';
    var id = 'stmrg|' + mk + '::' + dk;
    if (navList.some(function (x) { return x.id === id; })) { toast(lbl + ' zaten GİT listesinde', 2200); if (openSheet === 'sheetNav') renderNavList(); return; }
    navList.push({ id: id, label: lbl, sub: sub, cll: [(minLn + maxLn) / 2, (minLa + maxLa) / 2], rings: [ring], g: 'A' });
    S.navList = navList; saveSettings(); updateNavFab();
    if (navigator.vibrate) { try { navigator.vibrate(30); } catch (e) { /* yok */ } }
    toast(lbl + (sub ? ' (' + sub + ')' : '') + ' → GİT listesine eklendi (' + navList.length + ')', 2600);
    if (openSheet === 'sheetNav') renderNavList();
  }
  function navListRemove(id) { navList = navList.filter(function (x) { return x.id !== id; }); S.navList = navList; saveSettings(); updateNavFab(); renderNavList(); }
  function navListClear() { if (!navList.length) return; ask('GİT Listesi', 'Listedeki ' + navList.length + ' parsel silinsin mi?', [{ text: 'Tümünü Sil', cls: 'primary', fn: function () { navList = []; S.navList = navList; saveSettings(); updateNavFab(); renderNavList(); } }, { text: 'Vazgeç' }]); }
  function navGoItem(it) { closeSheets(); navStart({ label: it.label, sub2: it.sub, cll: it.cll, ll: { lat: it.cll[1], lng: it.cll[0] }, rings: it.rings, g: it.g, hsn: it.hsn }); }
  function updateNavFab() { var n = navList.length, f = $('navFab'); if (f) { f.classList.remove('hidden'); f.classList.toggle('full', n > 0); var c = $('navFabN'); if (c) c.textContent = n; } var mn = $('navListMenuN'); if (mn) mn.textContent = '(' + n + ')'; }
  function openNavList() { closeSheets(); showSheet('sheetNav'); renderNavList(); }
  if ($('navFab')) $('navFab').onclick = openNavList;
  if ($('btnNavList')) $('btnNavList').onclick = openNavList;
  if ($('btnNavClear')) $('btnNavClear').onclick = navListClear;
  if ($('npAlt')) $('npAlt').onclick = function () { if (nav && nav.alts && nav.alts.length > 1) { applyAlt((nav.altIdx + 1) % nav.alts.length); renderNav(); if (lastPos) fitMeAndTarget(); } };
  updateNavFab();
  function renderNavList() {
    var box = $('navListBox'); if (!box) return;
    $('navCount').textContent = navList.length ? navList.length + ' parsel' : '';
    if (!navList.length) { box.innerHTML = '<div class="nl-empty">Liste boş.<br>Haritada bir parsele dokunun → alttaki çubukta <b>GİT+</b> ile ekleyin.</div>'; return; }
    box.innerHTML = navList.map(function (it, i) {
      var dist = '';
      if (lastPos && it.rings && it.rings.length) { var n = nearestOnRings(lastPos.lat, lastPos.lng, it.rings); if (n) dist = '<span class="nl-dist">' + fmtDist(n.d) + '</span>'; }
      else if (lastPos) { var d = haversine(L.latLng(lastPos.lat, lastPos.lng), L.latLng(it.cll[1], it.cll[0])); dist = '<span class="nl-dist">' + fmtDist(d) + '</span>'; }
      var ord = '<div class="nl-ord"><button class="nl-up" data-up="' + esc(it.id) + '" aria-label="Yukarı"' + (i === 0 ? ' disabled' : '') + '>▲</button><button class="nl-dn" data-dn="' + esc(it.id) + '" aria-label="Aşağı"' + (i === navList.length - 1 ? ' disabled' : '') + '>▼</button></div>';
      return '<div class="nl-row' + (it.hsn ? ' hsn' : '') + '">' + ord + '<div class="nl-no">' + (i + 1) + '</div><div class="nl-tx"><b>' + esc(it.label) + '</b><span>' + esc(it.sub || '') + '</span></div>' + dist +
        '<button class="nl-go' + (it.hsn ? ' hsn' : '') + '" data-go="' + esc(it.id) + '">GİT</button><button class="nl-del" data-del="' + esc(it.id) + '" aria-label="Kaldır">✕</button></div>';
    }).join('');
    Array.prototype.forEach.call(box.querySelectorAll('[data-go]'), function (b) { b.onclick = function () { var it = navList.filter(function (x) { return x.id === b.getAttribute('data-go'); })[0]; if (it) navGoItem(it); }; });
    Array.prototype.forEach.call(box.querySelectorAll('[data-del]'), function (b) { b.onclick = function () { navListRemove(b.getAttribute('data-del')); }; });
    Array.prototype.forEach.call(box.querySelectorAll('[data-up]'), function (b) { b.onclick = function () { navListMove(b.getAttribute('data-up'), -1); }; });
    Array.prototype.forEach.call(box.querySelectorAll('[data-dn]'), function (b) { b.onclick = function () { navListMove(b.getAttribute('data-dn'), 1); }; });
  }
  function navListMove(id, dir) {
    var i = navList.map(function (x) { return x.id; }).indexOf(id), j = i + dir;
    if (i < 0 || j < 0 || j >= navList.length) return;
    var t = navList[i]; navList[i] = navList[j]; navList[j] = t;
    S.navList = navList; saveSettings(); renderNavList();
  }
  function fitMeAndTarget() {
    var o = navOrigin();   // GPS yoksa merkez işareti
    if (!target || !o) return;
    var np = $('navPill'), cb = $('coordbar'), top = 60, bot = 150;
    if (np && !np.classList.contains('hidden')) top = np.getBoundingClientRect().bottom + 30;
    if (cb && !cb.classList.contains('hidden')) bot = window.innerHeight - cb.getBoundingClientRect().top + 30;
    map.fitBounds(L.latLngBounds([[o.lat, o.lng], target.ll]), { maxZoom: 18, paddingTopLeft: [50, top], paddingBottomRight: [50, bot] });
  }
  function fitRoute() {   // SADECE rotaya odaklan: tüm güzergahı çerçevele (yoksa konum+hedef)
    if (!(nav && nav.route && nav.route.length > 1)) { fitMeAndTarget(); return; }
    var np = $('navPill'), cb = $('coordbar'), top = 60, bot = 150;
    if (np && !np.classList.contains('hidden')) top = np.getBoundingClientRect().bottom + 30;
    if (cb && !cb.classList.contains('hidden')) bot = window.innerHeight - cb.getBoundingClientRect().top + 30;
    map.fitBounds(L.latLngBounds(nav.route), { maxZoom: 18, paddingTopLeft: [40, top], paddingBottomRight: [40, bot] });
  }
  function updateTarget() {
    var o = navOrigin();   // GPS yoksa merkez işareti
    if (!target || !o) { if (targetLine) { map.removeLayer(targetLine); targetLine = null; } return; }
    var tp = targetPoint(), pts = [[o.lat, o.lng], [tp.lat, tp.lng]];
    if (!targetLine) targetLine = L.polyline(pts, { color: '#ff1744', weight: 4, dashArray: '8 8', interactive: false }).addTo(map);
    else targetLine.setLatLngs(pts);
  }

  // ── merkez koordinatı ──
  var crossOn = false;
  var CROSS_DY = 38;   // merkez işareti ekran ortasından ~1 cm AŞAĞIDA (koordinat da bu noktadan okunur)
  function crossLL() { var s = map.getSize(); return map.containerPointToLatLng([s.x / 2, s.y / 2 + CROSS_DY]); }
  $('btnCross').onclick = function () {
    crossOn = !crossOn;
    this.classList.toggle('on', crossOn);
    $('crosshair').classList.toggle('hidden', !crossOn);
    updateCoordBar();
  };
  map.on('move', function () { if (crossOn) updateCoordBar(); });
  function activeCrsKey() {
    for (var i = 0; i < datasets.length; i++) if (!datasets[i].hidden) return datasets[i].crs.key;
    return defaultKey();
  }
  function crsLabel(ds) {
    if (ds.crs.key === 'LOCAL') return 'Mevzi' + (ds.crs.local && ds.crs.local.unknown ? ' (dönüşümsüz)' : ' → ' + ((BZK.CRS[ds.crs.local.base] || {}).short || ''));
    var c = BZK.CRS[ds.crs.key] || {}; return c.short || c.name || ds.crs.key;
  }
  function llToCrsText(lng, lat) {
    var ds = null;
    for (var i = 0; i < datasets.length; i++) if (!datasets[i].hidden) { ds = datasets[i]; break; }
    if (ds && ds.crs.key === 'LOCAL' && ds.tr) {
      var q = ds.tr.fromLL([lng, lat]);
      return { name: crsLabel(ds), a: q[0].toFixed(3), b: q[1].toFixed(3), la: 'Y', lb: 'X' };
    }
    var key = activeCrsKey(), c = BZK.CRS[key];
    if (!c || c.local) { key = defaultKey(); c = BZK.CRS[key]; }
    if (c.geo) return { name: c.name, a: lat.toFixed(7), b: lng.toFixed(7), la: 'Enlem', lb: 'Boylam' };
    var p = trCache(key).fromLL([lng, lat]);
    return { name: c.short || c.name, a: p[0].toFixed(cdec()), b: p[1].toFixed(cdec()), la: 'Y', lb: 'X' };
  }
  function placeCleanAcc() {   // 2. ekran: konum hassasiyetini üstteki ANA EKRAN butonunun SOLUNDA göster
    var el = $('cleanAcc'); if (!el) return;
    if (!document.body.classList.contains('clean-map') || !lastPos) { el.classList.add('hidden'); return; }
    var acc = lastPos.acc != null && !isNaN(lastPos.acc) ? Math.round(lastPos.acc) : null;
    el.textContent = '± ' + (acc != null ? acc : '—') + ' m' + (lastPos.sats ? ' · ' + lastPos.sats + ' uydu' : '') + (lastPos.prov === 'network' ? ' · ağ' : '');
    el.classList.remove('hidden');
    var ex = $('btnCleanExit'), er = (ex && !ex.classList.contains('hidden')) ? ex.getBoundingClientRect() : null;
    if (er && er.width) { el.style.top = Math.round(er.top) + 'px'; el.style.right = Math.round(window.innerWidth - er.left + 8) + 'px'; el.style.left = 'auto'; }
  }
  function updateCoordBar() {
    placeCleanAcc();
    var bar = $('coordbar');
    var secs = [];
    function sec(title, va, vb) {
      return '<div class="cb-sec"><div class="cb-title">' + title + '</div><div class="cb-vals">' +
        '<div><span>' + va[0] + '</span><b>' + va[1] + '</b></div><div><span>' + vb[0] + '</span><b>' + vb[1] + '</b></div></div></div>';
    }
    if (crossOn) {
      var c = crossLL(), t = llToCrsText(c.lng, c.lat);   // işaretin gerçek (merkez+1cm) konumundan oku
      secs.push(sec('<b>Merkez</b> · ' + esc(t.name), [t.la, t.a], [t.lb, t.b]));
    }
    if (lastPos) {
      var g = llToCrsText(lastPos.lng, lastPos.lat);
      var sp = lastPos.speed && lastPos.speed > 0.6 ? ' · ' + Math.round(lastPos.speed * 3.6) + ' km/s' : '';
      secs.push(sec('<b>Konumum</b> · ' + esc(g.name) + ' · ±' + Math.round(lastPos.acc) + ' m' + sp, [g.la, g.a], [g.lb, g.b]));
    } else if (gpsWatch != null) secs.push('<div class="cb-sec"><div class="cb-title"><b>Konumum</b> · konum bekleniyor…</div></div>');
    if (target) {
      if (lastPos) {
        var me = L.latLng(lastPos.lat, lastPos.lng), d = haversine(me, target.ll), br = bearing(me, target.ll);
        secs.push(sec('<b>Hedef</b> · ' + esc(target.label), ['Mesafe', fmtDist(d)], ['Yön', TR_DIR[Math.round(br / 45) % 8] + ' ' + Math.round(br) + '°']));
      } else secs.push('<div class="cb-sec"><div class="cb-title"><b>Hedef</b> · ' + esc(target.label) + '</div></div>');
    }
    if (!secs.length) { bar.classList.add('hidden'); document.body.classList.remove('cb-on'); $('cbPill').classList.add('hidden'); document.body.classList.remove('cbp-on'); return; }
    if (S.cbHidden) { bar.classList.add('hidden'); document.body.classList.remove('cb-on'); $('cbPill').classList.remove('hidden'); document.body.classList.add('cbp-on'); return; }
    $('cbPill').classList.add('hidden'); document.body.classList.remove('cbp-on');
    var btns = [['cbShare', lastPos && !crossOn ? 'Konumu Paylaş' : 'Paylaş']];
    if (target) { btns.push(['cbRoute', 'Google Harita']); btns.push(['cbShowT', 'Hedefe Git']); if (gpsWatch == null) btns.push(['cbGoT', 'Konumumla Git']); btns.push(['cbClearT', 'Hedefi Kaldır']); }
    if (lastPos || gpsWatch != null) { btns.push(['cbStop', 'Konumu Kapat']); btns.push(['cbNav', 'Yol Tarifi']); }
    if (crossOn) btns.push(['cbCross', 'Merkezi Kapat']);
    var cols = btns.length <= 3 ? btns.length : (btns.length === 4 ? 2 : 3);
    bar.innerHTML = '<button class="cb-hide" id="cbHide" aria-label="Konum bilgisini gizle"><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button>' + secs.join('') + '<div class="cb-btns" style="grid-template-columns:repeat(' + cols + ',1fr)">' +
      btns.map(function (x) { return '<button class="chip" id="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
    bar.classList.remove('hidden');
    document.body.classList.add('cb-on');
    $('cbShare').onclick = function () {
      var lines = [];
      bar.querySelectorAll('.cb-sec').forEach(function (s) {
        lines.push(s.querySelector('.cb-title').innerText);
        s.querySelectorAll('.cb-vals div').forEach(function (d) { lines.push(d.querySelector('span').innerText + ': ' + d.querySelector('b').innerText); });
      });
      if (lastPos) lines.push('https://maps.google.com/?q=' + lastPos.lat.toFixed(7) + ',' + lastPos.lng.toFixed(7));
      share(lines.join('\n'));
    };
    if ($('cbRoute')) $('cbRoute').onclick = function () { goAway('https://www.google.com/maps/dir/?api=1&destination=' + target.ll.lat.toFixed(7) + ',' + target.ll.lng.toFixed(7) + '&travelmode=driving', 'Yol tarifi'); };
    if ($('cbClearT')) $('cbClearT').onclick = clearTarget;
    if ($('cbShowT')) $('cbShowT').onclick = function () { if (target.f) zoomToFeature(target.f, 150); else map.setView(target.ll, Math.max(map.getZoom(), 17)); };
    if ($('cbGoT')) $('cbGoT').onclick = function () { startGps(false); };
    if ($('cbStop')) $('cbStop').onclick = function () { stopGps(); };
    if ($('cbNav')) $('cbNav').onclick = function () { $('btnRoute').click(); };
    if ($('cbCross')) $('cbCross').onclick = function () { $('btnCross').click(); };
    $('cbHide').onclick = function () { S.cbHidden = true; saveSettings(); updateCoordBar(); toast('Konum bilgisi gizlendi · açmak için alttaki düğmeye dokunun', 2600); };
  }
  $('cbPill').onclick = function () { S.cbHidden = false; saveSettings(); updateCoordBar(); };

  // ───────────── Uygulama içi yol tarifi: parsele ya da haritadan seçilen noktaya ─────────────
  // Harita gidiş yönüne döner; mavi: yol rotası (OpenStreetMap), kırmızı kesikli: kuş uçuşu hat
  var nav = null, navPick = null, routeLayer = L.layerGroup().addTo(map), ROUTE_COL = '#8e24aa';   // yol rotası: ince eflatun (konum oku maviden ayrışır)
  function navStart(t) {   // hedef seçildi: önizleme (kuzey yukarı, konum + hedef); yolculuk "SEÇİLEN YERE GİT" ile başlar
    navPick = null; document.body.classList.remove('nav-pick');
    if (t.f) target = { ds: t.ds, f: t.f, label: t.label, sub2: t.sub2 || '', ll: L.latLng(t.cll[1], t.cll[0]), rings: featRingsLL(t.f), g: t.f.g };
    else if (t.rings) target = { ds: null, f: null, label: t.label, sub2: t.sub2 || '', ll: L.latLng(t.cll[1], t.cll[0]), rings: t.rings, g: t.g || 'A' };
    else target = { ds: null, f: null, label: t.label, sub2: t.sub2 || '', ll: L.latLng(t.ll), hsn: !!t.hsn };
    nav = { route: null, fetchT: 0, busy: false, arrived: false, active: false };
    routeLayer.clearLayers();
    drawTargetShape(); clearSelection();
    if (navUp) setNavUp(false);
    if (gpsWatch == null) startGps(false); else setFollow(false);
    updateTarget(); updateCoordBar(); renderNav();
    nav.fitted = true; navRoute(true); fitMeAndTarget();   // GPS varsa konumdan, YOKSA merkez işaretinden rota + konum/işaret+hedef sığdır
  }
  function navGo() {
    if (!nav) return;
    nav.active = true; nav.arrived = false;
    vector.redraw();   // aktif navigasyona geç: hafif çizime (etiketsiz) dön
    setFollow(true);
    if (nav.alts && nav.alts.length) drawRoutes();   // navigasyonda yalnız seçili rota kalsın
    if (lastPos) map.setView([lastPos.lat, lastPos.lng], Math.max(map.getZoom(), 17), { animate: false });   // önce konuma anında geç (animasyon + döndürme aynı anda çakışıp DONMASIN)
    renderNav();
    // Ağır işi (gidiş yönüne döndürme + rota isteği) bir sonraki kareye ertele: "SEÇİLEN YERE GİT"e basınca 2. ekrana geçişte donma olmaz
    setTimeout(function () { if (nav && nav.active) { setNavUp(true); navRoute(!nav.route); renderNav(); } }, 30);
    toast('Yol tarifi başladı · harita gidiş yönünüze döner', 2600);
  }
  function navEnd(quiet) {
    nav = null; navPick = null; document.body.classList.remove('nav-pick');
    routeLayer.clearLayers();
    target = null; targetLayer.clearLayers();
    if (targetLine) { map.removeLayer(targetLine); targetLine = null; }
    if (navUp) setNavUp(false);
    vector.redraw();   // navigasyon bitti: etiketler + net çizim geri gelsin
    renderNav(); updateCoordBar();
    if (!quiet) toast('Yol tarifi bitti');
  }
  // Rota/mesafe başlangıcı: GPS konumu varsa ondan, YOKSA merkez işaretinden (artı, ekran ortası +1cm)
  function navOrigin() { if (lastPos) return { lat: lastPos.lat, lng: lastPos.lng, acc: lastPos.acc || 0, live: true }; try { var c = crossLL(); return { lat: c.lat, lng: c.lng, acc: 0, live: false }; } catch (e) { return null; } }
  function navRoute(force) {   // yol rotası (internet gerekir); yoksa yalnız kuş uçuşu hat
    if (!nav || nav.busy) return;
    var o = navOrigin(); if (!o) return;
    if (!force && Date.now() - nav.fetchT < 20000) return;
    nav.busy = true; nav.fetchT = Date.now();
    var url = 'https://router.project-osrm.org/route/v1/driving/' + o.lng.toFixed(6) + ',' + o.lat.toFixed(6) + ';' +
      target.ll.lng.toFixed(6) + ',' + target.ll.lat.toFixed(6) + '?overview=full&geometries=geojson&alternatives=3';
    httpGet(url, function (code, txt) {
      if (!nav) return;
      nav.busy = false;
      var j = null; try { j = JSON.parse(txt); } catch (e) { /* yok */ }
      if (code !== 200 || !j || !j.routes || !j.routes.length) { nav.noRoad = true; if (!nav._noRoadToast) { nav._noRoadToast = true; toast('Yol rotası alınamadı (internet yok olabilir) · kuş uçuşu yönlendirme sürüyor', 3800); } renderNav(); return; }
      // Alternatif rotalar → en kısa MESAFE başa (ara yollar/en kısa sokaklar)
      nav.alts = j.routes.map(function (r) {
        var pts = r.geometry.coordinates.map(function (c) { return [c[1], c[0]]; });
        var cum = [0]; for (var i = 1; i < pts.length; i++) cum.push(cum[i - 1] + haversine(L.latLng(pts[i - 1]), L.latLng(pts[i])));
        return { route: pts, cum: cum, dur: r.duration, dist: r.distance };
      }).sort(function (a, b) { return a.dist - b.dist; });
      nav.altIdx = 0; nav.noRoad = false;   // 0 = en kısa
      applyAlt(0); renderNav();
    });
  }
  function applyAlt(idx) {
    if (!nav || !nav.alts || !nav.alts[idx]) return;
    nav.altIdx = idx; var a = nav.alts[idx];
    nav.route = a.route; nav.cum = a.cum; nav.dur = a.dur;
    drawRoutes();
  }
  function drawOneAlt(a, i, selected) {
    if (selected) {
      // kısa/seçili rota: beyaz kenar + mor orta (referanslar saklanır → hedefe yaklaştıkça kısaltma)
      nav._cas = L.polyline(a.route, { color: '#ffffff', weight: 7, opacity: 0.9, interactive: false, lineCap: 'round', lineJoin: 'round' }).addTo(routeLayer);
      nav._core = L.polyline(a.route, { color: ROUTE_COL, weight: 4, opacity: 0.98, interactive: false, lineCap: 'round', lineJoin: 'round' }).addTo(routeLayer);
    } else {
      // uzun/diğer rota: ince MAVI kenar + beyaza yakın açık gri orta (etiketsiz)
      L.polyline(a.route, { color: '#1e88e5', weight: 6, opacity: 0.9, interactive: false, lineCap: 'round', lineJoin: 'round' }).addTo(routeLayer);
      L.polyline(a.route, { color: '#eceff1', weight: 4, opacity: 0.96, interactive: false, lineCap: 'round', lineJoin: 'round' }).addTo(routeLayer);
      // kolay dokunmak için görünmez geniş tıklama şeridi
      var hit = L.polyline(a.route, { color: '#000', weight: 18, opacity: 0, lineCap: 'round', lineJoin: 'round' }).addTo(routeLayer);
      hit.on('click', function (e) { L.DomEvent.stop(e); applyAlt(i); renderNav(); });
    }
  }
  function drawRoutes() {   // önizlemede tüm alternatifler (seçili mor, diğerleri mavi kenar); aktifte yalnız seçili
    routeLayer.clearLayers(); nav._cas = null; nav._core = null;
    if (!nav || !nav.alts || !nav.alts.length) return;
    var sel = nav.altIdx, preview = !nav.active;
    if (preview) {
      nav.alts.forEach(function (a, i) { if (i !== sel) drawOneAlt(a, i, false); });   // önce diğerleri (altta)
      drawOneAlt(nav.alts[sel], sel, true);                                            // seçili (mor) en üstte
    } else {
      drawOneAlt(nav.alts[sel], sel, true);   // navigasyonda sade tek rota
      navTrimActive();
    }
  }
  function navTrimActive() {   // hedefe yaklaştıkça çizili rota hattını konuma göre kısalt (geride kalan kısmı at)
    if (!nav || !nav.active || !nav.route || !nav._core) return;
    var nn = navNearest(); if (!nn || nn.bi == null) return;
    var rem = [nn.proj];
    for (var i = nn.bi + 1; i < nav.route.length; i++) rem.push(nav.route[i]);
    if (rem.length < 2) return;
    try { if (nav._cas) nav._cas.setLatLngs(rem); nav._core.setLatLngs(rem); } catch (e) {}
  }
  function navNearest() {   // rotada en yakın nokta ve kalan yol uzunluğu
    if (!nav.route || !lastPos) return null;
    var la0 = lastPos.lat * Math.PI / 180, kx = 111320 * Math.cos(la0), ky = 110574, best = Infinity, bi = 0, bt = 0;
    for (var i = 0; i < nav.route.length - 1; i++) {
      var ax = (nav.route[i][1] - lastPos.lng) * kx, ay = (nav.route[i][0] - lastPos.lat) * ky;
      var bx = (nav.route[i + 1][1] - lastPos.lng) * kx, by = (nav.route[i + 1][0] - lastPos.lat) * ky;
      var dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / L2)) : 0;
      var d = Math.hypot(ax + t * dx, ay + t * dy);
      if (d < best) { best = d; bi = i; bt = t; }
    }
    var segL = nav.cum[bi + 1] - nav.cum[bi], total = nav.cum[nav.cum.length - 1];
    var pLat = nav.route[bi][0] + bt * (nav.route[bi + 1][0] - nav.route[bi][0]);
    var pLng = nav.route[bi][1] + bt * (nav.route[bi + 1][1] - nav.route[bi][1]);
    return { off: best, bi: bi, proj: [pLat, pLng], left: total - (nav.cum[bi] + segL * bt) + haversine(L.latLng(nav.route[nav.route.length - 1]), target.ll) };
  }
  var _navTickT = 0;
  function navTick() {
    if (!nav || !lastPos) return;
    if (!nav.active && !nav.fitted) { nav.fitted = true; renderNav(); fitMeAndTarget(); }
    var _ntNow = Date.now();
    if (nav.active && _ntNow - _navTickT < 350) return;   // çok sık GPS gelirse navigasyon hesaplarını (rota kısaltma + panel) SINIRLA → donma olmaz
    _navTickT = _ntNow;
    if (!nav.route && !nav.noRoad) navRoute(!nav.fetchT);
    var nn = navNearest();
    if (nn && nn.off > Math.max(60, lastPos.acc * 1.5)) navRoute(false);   // rotadan çıkıldı → yeniden hesapla
    var d = haversine(L.latLng(lastPos.lat, lastPos.lng), target.ll), inside = false;
    if (target.f && target.f.g === 'A') { var mp = BZK.toMerc(lastPos.lng, lastPos.lat); inside = pointInPoly(mp, target.f.m[0][0]); }
    if (nav.active && !nav.arrived && (inside || d < Math.max(12, Math.min(lastPos.acc, 30)))) { nav.arrived = true; beep(); toast('Hedefe ulaştınız · ' + target.label, 4000); }
    if (nav.active && nav._core) navTrimActive();   // hedefe yaklaştıkça rota hattı kısalır
    renderNav();
  }
  function navPlace() {
    var np = $('navPill'); if (!np) return;
    // 2. EKRAN (clean-map): kart, sağ üstteki KONUM düğmesinin HİZASINA gelir (üstleri aynı), düğmenin soluna
    if (document.body.classList.contains('clean-map')) {
      var lb = $('btnLocate');
      if (lb) { var rb = lb.getBoundingClientRect(); if (rb.height) { np.style.top = Math.round(rb.top) + 'px'; np.style.right = Math.round(window.innerWidth - rb.left + 8) + 'px'; return; } }
    }
    // NORMAL EKRAN: kart, YOL TARİFİ / TKGM PRS GİR ikilisinin SOLUNDA ve hizasında; sağ düğme sütununu örtmez (sütun bazında DARALTILIR); pusula altındaki KIBLE/yön yazısını (.cp-tx) kapatmaz
    var tg = $('btnRoute') || $('btnTkgmGir'), fb = $('fabs'), top = 0;
    np.style.right = '';
    if (fb) { var rf = fb.getBoundingClientRect(); if (rf.width) np.style.right = Math.round(window.innerWidth - rf.left + 10) + 'px'; }   // sütunu örtme + 10px boşluk → göze hoş
    if (tg) { var rt = tg.getBoundingClientRect(); if (rt.height && rt.top > 0) top = rt.top; }   // YOL TARİFİ ile aynı hiza (ikilinin solu)
    var cx = document.querySelector('#compass:not(.hidden) .cp-tx');   // pusula altındaki KIBLE / yön yazısını kapatma
    if (cx) { var rc = cx.getBoundingClientRect(); if (rc.height && rc.bottom > 0) top = Math.max(top, rc.bottom + 10); }
    if (!top) {   // yedek: eski davranış (sağ sütunun altına)
      var bot = 0;
      ['fabs', 'compass', 'btnCleanExit'].forEach(function (id) { var e = $(id); if (!e || e.classList.contains('hidden')) return; var r = e.getBoundingClientRect(); if (!r.height || r.bottom <= 0) return; bot = Math.max(bot, r.bottom + (id === 'compass' ? 24 : 0)); });
      if (!bot) { var fd = document.querySelector('.fd-top'); bot = fd ? fd.getBoundingClientRect().bottom : 110; }
      top = bot + 8;
    }
    np.style.top = Math.round(top) + 'px';
  }
  function renderNav() {
    var on = !!nav && !!target, el = $('navPill');
    el.classList.toggle('hidden', !on); document.body.classList.toggle('nav-on', on);
    if (on) {
      navPlace();
      el.classList.toggle('np-min', !!S.navMin);
      el.classList.toggle('np-ready', !nav.active);
      $('npName').textContent = target.label;
      var nsEl = $('npSub'); if (nsEl) { nsEl.textContent = target.sub2 || ''; nsEl.classList.toggle('hidden', !target.sub2); }
      $('npGo').classList.toggle('hidden', nav.active);
      if ($('npRecenter')) $('npRecenter').classList.remove('hidden');   // hem önizleme hem navigasyonda görünür
      if ($('npFit')) $('npFit').classList.remove('hidden');
      if ($('npGmap')) $('npGmap').classList.remove('hidden');   // istenirse Google Haritalar'a geç
      var mini = '', _o = navOrigin();
      if (_o && _o.live) {
        var me = L.latLng(_o.lat, _o.lng), d = haversine(me, target.ll), br = bearing(me, target.ll);
        var dir = TR_DIR_S[Math.round(br / 45) % 8] + ' ' + Math.round(br) + '°';
        mini = fmtDist(d);
        $('npAir').innerHTML = '<i>Kuş Uçuşu</i><em>:</em><div>' + (nav.arrived && d < 40 ? '<b class="np-ok">✓ Hedeftesiniz</b><span>' + fmtDist(d) + '</span>' : '<b>' + fmtDist(d) + '</b><span>' + dir + '</span>') + '</div>';
        var nn = navNearest();
        $('npRoad').innerHTML = '<i>Yol Mesafe</i><em>:</em><div>' + (nn ? '<b>' + fmtDist(nn.left) + '</b><span>' + (nav.dur ? '~' + Math.max(1, Math.round(nav.dur * nn.left / nav.cum[nav.cum.length - 1] / 60)) + ' dk' : '') + '</span>' :
          '<span class="np-wait">' + (nav.noRoad ? 'rota yok · kuş uçuşu hattı izleyin' : 'rota hesaplanıyor…') + '</span>') + '</div>';
      } else if (_o) {   // GPS yok → merkez işaretinden (kuş uçuşu + tüm rota mesafesi)
        var me2 = L.latLng(_o.lat, _o.lng), d2 = haversine(me2, target.ll), br2 = bearing(me2, target.ll);
        var dir2 = TR_DIR_S[Math.round(br2 / 45) % 8] + ' ' + Math.round(br2) + '°';
        mini = fmtDist(d2);
        $('npAir').innerHTML = '<i>Kuş Uçuşu · merkezden</i><em>:</em><div><b>' + fmtDist(d2) + '</b><span>' + dir2 + '</span></div>';
        var tot = (nav.cum && nav.cum.length) ? nav.cum[nav.cum.length - 1] : 0;
        $('npRoad').innerHTML = '<i>Yol Mesafe</i><em>:</em><div>' + (tot ? '<b>' + fmtDist(tot) + '</b><span>' + (nav.dur ? '~' + Math.max(1, Math.round(nav.dur / 60)) + ' dk' : '') + '</span>' :
          '<span class="np-wait">' + (nav.noRoad ? 'rota yok · kuş uçuşu hattı izleyin' : 'rota hesaplanıyor…') + '</span>') + '</div>';
      } else { $('npAir').innerHTML = '<i>Kuş Uçuşu</i><em>:</em><div><span class="np-wait">konum bekleniyor…</span></div>'; $('npRoad').innerHTML = '<i>Yol Mesafe</i><em>:</em><div><span class="np-wait">—</span></div>'; }
      var altBtn = $('npAlt');
      if (altBtn) {
        var na = nav.alts || [];
        altBtn.classList.toggle('hidden', na.length < 2);
        if (na.length >= 2) altBtn.textContent = 'Rota ' + (nav.altIdx + 1) + '/' + na.length + (nav.altIdx === 0 ? ' · en kısa (' + fmtDist(na[0].dist) + ')' : ' · ' + fmtDist(na[nav.altIdx].dist)) + '  ⟳';
      }
      $('npMiniTx').textContent = mini;
    }
    updateNorth();
  }
  window.addEventListener('resize', function () { if (nav) setTimeout(navPlace, 80); });
  $('npToggle').onclick = function (e) { e.stopPropagation(); S.navMin = !S.navMin; saveSettings(); renderNav(); };
  $('npGo').onclick = function (e) { e.stopPropagation(); navGo(); };
  // konum: rota başlangıcına (konumuma) git + harita gidiş yönüne göre dönsün
  if ($('npRecenter')) $('npRecenter').onclick = function (e) { e.stopPropagation(); setFollow(true); setNavUp(true); if (lastPos) map.setView([lastPos.lat, lastPos.lng], Math.max(map.getZoom(), 17)); };
  // tümü: sadece rotaya odaklan ve göster (genel bakış, kuzey yukarı)
  // tümü: rotayı göster + haritayı KUZEYE çevir (gidiş yönü dönüşünü kapat, kuzey yukarı)
  if ($('npFit')) $('npFit').onclick = function (e) { e.stopPropagation(); setFollow(false); setNavUp(false); fitRoute(); };
  // G: rotayı güncel Google Haritalar uygulamasında aç (canlı yol/trafik); başlangıç = konumum (varsa)
  if ($('npGmap')) $('npGmap').onclick = function (e) {
    e.stopPropagation();
    if (!target) return;
    var dst = target.ll.lat.toFixed(7) + ',' + target.ll.lng.toFixed(7);
    var u = 'https://www.google.com/maps/dir/?api=1&destination=' + dst + '&travelmode=driving';
    if (lastPos) u += '&origin=' + lastPos.lat.toFixed(7) + ',' + lastPos.lng.toFixed(7);
    goAway(u, 'Google Haritalar');
  };
  var TR_DIR_S = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
  function navPickAt(ll) {
    var mode = navPick; navPick = null; document.body.classList.remove('nav-pick');
    if (mode === 'point') {
      var pInp;
      var pVal = function () { return pInp ? (pInp.value || '').trim() : ''; };
      ask('Haritadan Seçilen Nokta', 'Bu noktaya bir isim verin. “GİT” bu noktaya yol tarifini hemen başlatır; “KAYDET” noktayı sadece GİT listesine (HSN) ekler.', [
        { text: 'GİT', cls: 'primary', fn: function () { var v = pVal(); if (!v) { toast('Ad boş olamaz'); return; } navStart({ label: v, ll: ll, hsn: true }); } },
        { text: 'KAYDET', cls: 'save', fn: function () { var v = pVal(); if (!v) { toast('Ad boş olamaz'); return; } navListAddPoint(v, ll); } },
        { text: 'Vazgeç' }]);
      pInp = document.createElement('input'); pInp.id = 'askInp'; pInp.className = 'ask-inp'; pInp.value = 'HSN_' + stamp(); pInp.maxLength = 80; pInp.autocomplete = 'off';
      $('askText').parentNode.insertBefore(pInp, $('askText').nextSibling);
      pInp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); $('askBtns').querySelector('.primary').click(); } };
      var bb = $('askBtns'); if (bb.children.length >= 2) { var g0 = bb.children[0], k0 = bb.children[1], row = document.createElement('div'); row.className = 'ask-row2'; bb.insertBefore(row, g0); row.appendChild(g0); row.appendChild(k0); }   // GİT (sol) + KAYDET (sağ) aynı satır
      setTimeout(function () { pInp.focus(); pInp.select(); }, 120);
      return;
    }
    var mp = BZK.toMerc(ll.lng, ll.lat), hit = null;
    for (var d = datasets.length - 1; d >= 0 && !hit; d--) {
      var ds = datasets[d]; if (ds.hidden) continue;
      var hs = ds.tree.search({ minX: mp[0], minY: mp[1], maxX: mp[0], maxY: mp[1] });
      for (var h = 0; h < hs.length; h++) {
        var f = hs[h].f; if (f.del || f.g !== 'A' || (ds.layers[f.layer] && ds.layers[f.layer].visible === false)) continue;
        if (!pointInPoly(mp, f.m[0][0])) continue;
        var fi = ds.features.indexOf(f), pc = parcelOf(ds, fi);
        if (pc || !hit) hit = { ds: ds, f: f, pc: pc };
        if (pc) break;
      }
    }
    if (!hit) { toast('Dokunduğunuz yerde parsel yok · tekrar deneyin', 3000); navPick = 'parcel'; document.body.classList.add('nav-pick'); return; }
    var title = hit.pc ? (hit.pc.ada ? hit.pc.ada + ' Ada ' : '') + hit.pc.parsel + ' Parsel' : 'Seçilen alan';
    navStart({ ds: hit.ds, f: hit.f, label: title, cll: centerLL(hit.ds, hit.f) });
  }
  function navBeginPick(mode) {
    navPick = mode; document.body.classList.add('nav-pick'); clearSelection();
    toast(mode === 'point' ? 'Yol tarifi için haritada bir noktaya dokunun' : 'Yol tarifi için haritada bir parsele dokunun', 3500);
  }
  $('npName').onclick = function () { if (!lastPos) return; setFollow(false); if (navUp) setNavUp(false, true); fitMeAndTarget(); };
  $('npEnd').onclick = function () { navEnd(); };
  if ($('npCancel')) $('npCancel').onclick = function (e) { e.stopPropagation(); navEnd(); };
  function fitRouteBtn() {   // "YOL TARİFİ" yazısı düğmeye tam sığar
    var b = $('btnRoute'), sp = b && b.querySelector('span'); if (!sp || !b.offsetWidth) return;
    sp.style.fontSize = ''; var fs = parseFloat(getComputedStyle(sp).fontSize) || 10, n = 0;
    var extra = 10;   // iç boşluk
    while (sp.scrollWidth + extra > b.clientWidth && fs > 7 && n++ < 12) { fs -= 0.5; sp.style.fontSize = fs + 'px'; }
  }
  function fitTbLabels() {   // alt bar yazıları düğmeye tam sığar
    document.querySelectorAll('#toolbar .tb .tb-tx').forEach(function (t) {
      t.style.fontSize = ''; var fs = parseFloat(getComputedStyle(t).fontSize) || 10.5, n = 0, w = t.parentNode.clientWidth - 4;
      while (t.scrollWidth > w && fs > 8 && n++ < 10) { fs -= 0.5; t.style.fontSize = fs + 'px'; }
    });
  }
  setTimeout(function () { fitRouteBtn(); fitTbLabels(); }, 300); window.addEventListener('resize', function () { setTimeout(function () { fitRouteBtn(); fitTbLabels(); }, 80); });
  $('btnRoute').onclick = function () {
    if (navPick) { navPick = null; document.body.classList.remove('nav-pick'); toast('Hedef seçimi iptal edildi'); return; }
    if (nav) {
      ask('Yol Tarifi · ' + target.label, 'Kuş uçuşu hat ve yol rotası haritada gösteriliyor.', [
        nav.active ? { text: 'Konumuma Dön (yöne göre)', cls: 'primary', fn: function () { setFollow(true); setNavUp(true); if (lastPos) map.setView([lastPos.lat, lastPos.lng], Math.max(map.getZoom(), 17)); } }
          : { text: 'SEÇİLEN YERE GİT', cls: 'primary', fn: navGo },
        { text: 'Konumum ve Hedefi Göster', fn: function () { setFollow(false); if (navUp) setNavUp(false, true); fitMeAndTarget(); } },
        { text: 'Google Haritalar\'da Aç', fn: function () { goAway('https://www.google.com/maps/dir/?api=1&destination=' + target.ll.lat.toFixed(7) + ',' + target.ll.lng.toFixed(7) + '&travelmode=driving', 'Yol tarifi'); } },
        { text: 'Yol Tarifini Bitir', cls: 'danger', fn: function () { navEnd(); } },
        { text: 'Vazgeç' }]);
      return;
    }
    var b = [];
    if (selected) {
      var ds = selected.ds, f = ds.features[selected.fi], pc = parcelOf(ds, selected.fi);
      var title = pc ? (pc.ada ? pc.ada + ' Ada ' : '') + pc.parsel + ' Parsel' : 'Seçili alan';
      if (f.g === 'A' || f.g === 'L' || f.g === 'P') b.push({ text: 'Seçili: ' + title, cls: 'primary', fn: function () { navStart({ ds: ds, f: f, label: title, cll: centerLL(ds, f) }); } });
    }
    if (datasets.length) b.push({ text: 'Haritadan Parsel Seç', cls: b.length ? '' : 'primary', fn: function () { navBeginPick('parcel'); } });
    b.push({ text: 'Haritadan Nokta Seç', cls: b.length ? '' : 'primary', fn: function () { navBeginPick('point'); } });
    if (libraryItems().length) b.push({ text: 'Kayıtlı Haritalardan Seç', fn: function () { nlQuery = ''; $('nlQ').value = ''; renderNavLib(); showSheet('sheetNavLib'); } });
    b.push({ text: 'Vazgeç' });
    ask('Yol Tarifi', 'Hedefi seçin. Yol tarifi bu haritada verilir; harita gidiş yönünüze göre döner.', b);
  };


  // ── Logo: haritayı temizle ──
  function clearMarks() {
    if (navPick) { navPick = null; document.body.classList.remove('nav-pick'); }
    if (nav) navEnd(true); else if (target) clearTarget();
    if (measuring) $('btnMeasure').click();
    clearSearch();
  }
  function clearAllMap() {
    var n = datasets.length;
    clearMarks();
    datasets.slice().forEach(function (ds) { hideFromMap(ds, true, true); });
    renderLayers(); vector.redraw(); updateEmpty(); updateParcelStats();
    toast(n ? 'Harita temizlendi · ' + n + ' dosya Kayıtlı\'da duruyor' : 'Harita temizlendi', 3200);
  }
  (function () {
    var lg = document.querySelector('.tb-side.left .logo-img'); if (!lg) return;
    lg.setAttribute('title', 'Haritayı temizle');
    lg.onclick = function () {
      ask('Haritayı Temizle', datasets.length ? 'Haritada ' + datasets.length + ' dosya açık. Dosyalar silinmez; Kayıtlı listesinde kalır, istediğinizde yeniden açabilirsiniz.' : 'Haritadaki seçim, hedef ve ölçü temizlensin mi?', [
        { text: 'Tümünü Temizle', cls: 'danger', fn: function () { busy('LÜTFEN BEKLEYİNİZ…\nTEMİZLENİYOR', clearAllMap); } },
        { text: 'Yalnız Seçim ve İşaretler', fn: function () { clearMarks(); toast('Seçim ve işaretler temizlendi'); } },
        { text: 'Vazgeç' }]);
    };
  })();

  // ── Parsel Sorgudan Getir: il / ilçe / mahalle + ada / parsel → TKGM → haritaya (Mahalle_Ada_Parsel, ITRF96) ──
  var TKGM_BASES = ['https://cbsapi.tkgm.gov.tr/megsiswebapi.v8.1/api/', 'https://cbsapi.tkgm.gov.tr/megsiswebapi.v8/api/', 'https://cbsapi.tkgm.gov.tr/megsiswebapi.v3.1/api/', 'https://cbsapi.tkgm.gov.tr/megsiswebapi.v3/api/'];
  function tkgmApi(path, cb) {   // iki sürümü sırayla dener
    (function next(i) {
      if (i >= TKGM_BASES.length) { cb(null); return; }
      httpGet(TKGM_BASES[i] + path, function (code, txt) {
        var j = null; try { j = JSON.parse(txt); } catch (e) { /* yok */ }
        if (code === 200 && j) cb(j); else next(i + 1);
      });
    })(0);
  }
  function idariList(kind, id, cb) {   // önbellekli il / ilçe / mahalle listesi
    var key = 'bzk_tkgm_' + kind + (id ? '_' + id : ''), c = null;
    try { c = JSON.parse(lsGet(key) || 'null'); } catch (e) { c = null; }
    if (c && c.length) { cb(c); return; }
    tkgmApi('idariYapi/' + kind + (id ? '/' + id : ''), function (j) {
      var arr = j && (j.features || (Array.isArray(j) ? j : null));
      if (!arr) { cb(null); return; }
      var out = arr.map(function (x) { var p = x.properties || x; return { id: p.id != null ? p.id : p.Id, ad: String(p.text || p.ad || p.name || p.Ad || '').trim() }; })
        .filter(function (x) { return x.id != null && x.ad; })
        .sort(function (a, b) { return a.ad.localeCompare(b.ad, 'tr'); });
      if (out.length) lsSet(key, JSON.stringify(out));
      cb(out.length ? out : null);
    });
  }
  var PSG = { il: [], ilce: [], mah: [] }, PSGS = { il: null, ilce: null, mah: null };   // listeler ve seçilenler
  var PSG_ID = { il: 'psgIl', ilce: 'psgIlce', mah: 'psgMah' }, PSG_T = { il: 'İL SEÇİN', ilce: 'İLÇE SEÇİN', mah: 'KÖY / MAHALLE SEÇİN' };
  function psgShow(kind) {
    var bt = $(PSG_ID[kind]); bt.textContent = PSGS[kind] ? PSGS[kind].ad : bt.getAttribute('data-ph'); bt.classList.toggle('ph', !PSGS[kind]);
    bt.style.fontSize = ''; bt.classList.remove('two');
    requestAnimationFrame(function () {   // uzun adlar kutuya sığar (tek kelime tek satır, uzun ad iki satır)
      var avail = bt.clientWidth - 30; if (avail <= 0 || !PSGS[kind]) return;
      var f1 = fitName(bt.textContent, avail, 12.5, 8.5, 1, 700);
      if (textW(bt.textContent.toLocaleUpperCase('tr-TR'), f1, 700) <= avail) {
        if (f1 < 12.5) bt.style.fontSize = f1 + 'px';
        var n0 = 0, f0 = parseFloat(getComputedStyle(bt).fontSize);
        while (bt.scrollWidth > bt.clientWidth + 0.5 && f0 > 8 && n0++ < 8) { f0 -= 0.5; bt.style.fontSize = f0 + 'px'; }
        return;
      }
      bt.classList.add('two'); bt.style.fontSize = fitName(bt.textContent, avail, 11, 7.5, 2, 700) + 'px';
      var n = 0, f = parseFloat(getComputedStyle(bt).fontSize);
      while ((bt.scrollWidth > bt.clientWidth + 0.5 || bt.scrollHeight > bt.clientHeight + 1) && f > 7 && n++ < 8) { f -= 0.5; bt.style.fontSize = f + 'px'; }
    });
  }
  function psgFill(kind, list, ph, keepAd) {
    PSG[kind] = list || []; PSGS[kind] = null;
    var bt = $(PSG_ID[kind]); bt.setAttribute('data-ph', ph); bt.disabled = !PSG[kind].length;
    if (keepAd) { var k = BZK.norm(keepAd); PSG[kind].some(function (x) { if (BZK.norm(x.ad) === k) { PSGS[kind] = x; return true; } return false; }); }
    psgShow(kind);
  }
  function psgSel(kind) { return PSGS[kind]; }
  // Ad sığdırma (tuval ile ölçer, sayfayı yavaşlatmaz): tek kelimeli adlar tek satır, uzunlar en çok 3 satır
  var fitCv = document.createElement('canvas').getContext('2d');
  var txtScale = 0;
  function textScale() {   // WebView yazı yakınlaştırması (sistem yazı boyutu) — DOM / tuval oranı
    if (txtScale) return txtScale;
    var sp = document.createElement('span'); sp.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:600 20px Roboto, Arial, sans-serif;letter-spacing:0';
    sp.textContent = 'AFYONKARAHİSAR KAHRAMANMARAŞ'; document.body.appendChild(sp);
    var dom = sp.getBoundingClientRect().width; sp.remove();
    fitCv.font = '600 20px Roboto, Arial, sans-serif'; var cv = fitCv.measureText('AFYONKARAHİSAR KAHRAMANMARAŞ').width;
    txtScale = cv > 0 && dom > 0 ? Math.max(0.8, Math.min(2.2, dom / cv)) : 1;
    return txtScale;
  }
  function textW(t, fs, w) { fitCv.font = (w || 600) + ' ' + fs + 'px Roboto, Arial, sans-serif'; return fitCv.measureText(t).width * textScale() * 1.04; }
  function fitName(t, avail, base, minFs, maxLines, w) {
    var up = String(t).toLocaleUpperCase('tr-TR'), words = up.split(/[\s\/\-]+/).filter(Boolean), fs = base;
    var longest = words.reduce(function (m, x) { return Math.max(m, textW(x, base, w)); }, 0);
    if (longest > avail) fs = Math.max(minFs, base * avail / longest);
    var lines = function (f) { return Math.ceil(textW(up, f, w) / avail); };
    while (lines(fs) > maxLines && fs > minFs) fs -= 0.5;
    return Math.max(minFs, Math.floor(fs * 2) / 2);
  }
  function fitCells() {
    var g = $('pkGrid'), first = g.querySelector('.pk-it'); if (!first) return;
    var avail = first.clientWidth - 8; if (avail <= 0) return;
    var base = parseFloat(getComputedStyle(first).fontSize) || 11;
    g.querySelectorAll('.pk-it').forEach(function (b) { var f = fitName(b.textContent, avail, base, 6.5, 3, 600); if (f < base) b.style.setProperty('font-size', f + 'px', 'important'); });
    requestAnimationFrame(function () {   // gerçek görünümle son kontrol: taşan varsa biraz daha küçült
      g.querySelectorAll('.pk-it').forEach(function (b) {
        var n = 0, f = parseFloat(getComputedStyle(b).fontSize);
        while (b.scrollWidth > b.clientWidth + 0.5 && f > 6 && n++ < 8) { f -= 0.5; b.style.setProperty('font-size', f + 'px', 'important'); }
      });
    });
  }
  // tablo halinde açılan, aramalı seçici
  function openPicker(title, list, cur, cb, opt) {
    var q = ''; opt = opt || {};
    $('pkGrid').classList.toggle('one', !!opt.one); $('pkGrid').classList.toggle('radio', !!opt.radio); $('pickModal').classList.toggle('narrow', !!opt.narrow);
    var draw = function () {
      var n = BZK.norm(q), items = list.filter(function (x) { return !n || BZK.norm(x.ad).indexOf(n) >= 0; });
      $('pkGrid').innerHTML = items.length ? items.map(function (x) {
        if (opt.radio) return '<div class="pk-cell"><button class="pk-it' + (cur === x ? ' on' : '') + '" data-i="' + list.indexOf(x) + '"><i class="rd"></i><span class="rt"><b>' + esc(x.ad) + '</b>' + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + '</span></button></div>';
        return '<div class="pk-cell"><button class="pk-it' + (cur === x ? ' on' : '') + '" data-i="' + list.indexOf(x) + '">' + (opt.one ? esc(x.ad) : esc(x.ad).replace(/([\/\-])/g, '$1<wbr>')) + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + '</button>' +
          (opt.onDel ? '<button class="pk-del" data-i="' + list.indexOf(x) + '" aria-label="Sil">✕</button>' : '') + '</div>';
      }).join('') : '<div class="pk-none">BULUNAMADI</div>';
      if (!opt.radio) fitCells();
    };
    $('pkTitle').textContent = title; $('pkQ').value = '';
    $('pickModal').classList.remove('hidden'); draw();
    $('pkQ').oninput = function () { q = this.value; draw(); };
    $('pkGrid').onclick = function (e) {
      var d = e.target.closest('.pk-del'); if (d) { opt.onDel(list[+d.getAttribute('data-i')], function (nl) { list = nl; draw(); }); return; }
      var b = e.target.closest('.pk-it'); if (!b) return; $('pickModal').classList.add('hidden'); cb(list[+b.getAttribute('data-i')]);
    };
    $('pkQ').onkeydown = function (e) {   // yazıp Enter: ilk eşleşen seçilir
      if (e.key !== 'Enter') return;
      var f = $('pkGrid').querySelector('.pk-it'); if (f) { e.preventDefault(); f.click(); }
    };
    $('pkQ').parentNode.style.display = opt.noSearch ? 'none' : '';
    if (!opt.noSearch) setTimeout(function () { $('pkQ').focus(); }, 150);
  }
  // Dosyalar: sayfa sonuna / başına hızlı git (yüzen yuvarlak butonlar — v3.22.23)
  (function () {
    var sh = $('sheetLayers'), jb = $('layersJump'), tb = $('layersTop');
    var upd = function () { jb.parentNode.style.display = sh.scrollHeight > sh.clientHeight + 60 ? '' : 'none'; };
    sh.addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true });
    jb.onclick = function () { sh.scrollTo({ top: sh.scrollHeight, behavior: 'smooth' }); };   // Sona Git
    if (tb) tb.onclick = function () { sh.scrollTo({ top: 0, behavior: 'smooth' }); };            // Başa Git
    new MutationObserver(function () { requestAnimationFrame(upd); }).observe($('layerList'), { childList: true });
    new MutationObserver(function () { setTimeout(upd, 350); }).observe(sh, { attributes: true, attributeFilter: ['class'] });
  })();
  $('pkClose').onclick = function () { $('pickModal').classList.add('hidden'); };
  function pickifySelect(sel, title) {
    if (!sel) return;
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'sel-pick';
    sel.classList.add('hidden-sel'); sel.parentNode.insertBefore(btn, sel.nextSibling);
    var split = function (t) { var m = t.split(/\s+[—–]\s+/); return { ad: m[0], sub: m[1] || '' }; };
    var refresh = function () { var o = sel.options[sel.selectedIndex]; btn.textContent = o ? split(o.text).ad : '—'; btn.disabled = sel.disabled; };
    var P = HTMLSelectElement.prototype, dv = Object.getOwnPropertyDescriptor(P, 'value'), di = Object.getOwnPropertyDescriptor(P, 'selectedIndex');
    Object.defineProperty(sel, 'value', { configurable: true, get: function () { return dv.get.call(sel); }, set: function (v) { dv.set.call(sel, v); refresh(); } });
    Object.defineProperty(sel, 'selectedIndex', { configurable: true, get: function () { return di.get.call(sel); }, set: function (v) { di.set.call(sel, v); refresh(); } });
    try { new MutationObserver(refresh).observe(sel, { childList: true, subtree: true, attributes: true }); } catch (e) {}
    sel.addEventListener('change', refresh);
    btn.onclick = function (e) {
      e.preventDefault(); e.stopPropagation();
      var list = [], cur = null;
      Array.prototype.forEach.call(sel.options, function (o, i) {
        if (o.hidden || o.disabled || o.style.display === 'none') return;
        var x = split(o.text); x.id = o.value; list.push(x); if (i === sel.selectedIndex) cur = x;
      });
      openPicker(title, list, cur, function (x) { dv.set.call(sel, x.id); refresh(); sel.dispatchEvent(new Event('change', { bubbles: true })); },
        { narrow: true, one: true, radio: true, noSearch: true });
    };
    refresh();
  }
  pickifySelect($('crsDatum'), 'HANGİ SİSTEMDE?');
  pickifySelect($('locDatum'), 'ÜLKE SİSTEMİ');
  pickifySelect($('crsZone'), 'DİLİM');
  pickifySelect($('crsDom'), 'DOM');
  $('pickModal').onclick = function (e) { if (e.target === this) this.classList.add('hidden'); };
  ['il', 'ilce', 'mah'].forEach(function (kind) {
    $(PSG_ID[kind]).onclick = function (e) {
      e.preventDefault(); if (!PSG[kind].length) return;
      openPicker(PSG_T[kind], PSG[kind], PSGS[kind], function (x) {
        PSGS[kind] = x; psgShow(kind);
        if (kind === 'il') psgIlChanged(); else if (kind === 'ilce') psgIlceChanged();
      });
    };
  });
  function psgMsg(t, err) { $('psgMsg').textContent = t || ''; $('psgMsg').classList.toggle('err', !!err); }
  var PSG_ERR = 'TKGM servisine ulaşılamadı (internet bağlantısını kontrol edin)';
  function psgIlChanged(keepIlce, keepMah) {
    var il = psgSel('il'); psgFill('ilce', [], il ? 'YÜKLENİYOR…' : 'ÖNCE İL SEÇİN'); psgFill('mah', [], 'ÖNCE İLÇE SEÇİN');
    if (!il) return;
    idariList('ilceListe', il.id, function (l) {
      if (!l) { psgFill('ilce', [], 'LİSTE ALINAMADI'); psgMsg(PSG_ERR, true); return; }
      psgFill('ilce', l, 'İLÇE SEÇİN', keepIlce);
      if (psgSel('ilce')) psgIlceChanged(keepMah);
    });
  }
  function psgIlceChanged(keepMah) {
    var ic = psgSel('ilce'); psgFill('mah', [], ic ? 'YÜKLENİYOR…' : 'ÖNCE İLÇE SEÇİN');
    if (!ic) return;
    idariList('mahalleListe', ic.id, function (l) {
      if (!l) { psgFill('mah', [], 'LİSTE ALINAMADI'); psgMsg(PSG_ERR, true); return; }
      psgFill('mah', l, 'KÖY / MAHALLE SEÇİN', keepMah);
    });
  }
  function psgOpen(pre) {
    var L0 = S.psLast || {};
    psgMsg('');
    $('psgAda').value = pre && pre.ada ? pre.ada : ''; $('psgParsel').value = pre && pre.parsel ? pre.parsel : '';
    showSheet('sheetPsGet');
    setTimeout(function () { ['il', 'ilce', 'mah'].forEach(psgShow); }, 320);
    if (PSG.il.length) return;
    psgFill('il', [], 'YÜKLENİYOR…');
    idariList('ilListe', null, function (l) {
      if (!l) { psgFill('il', [], 'LİSTE ALINAMADI'); psgMsg(PSG_ERR, true); return; }
      psgFill('il', l, 'İL SEÇİN', L0.ilAd);
      if (psgSel('il')) psgIlChanged(L0.ilceAd, L0.mahAd);
    });
  }
  $('psgGo').onclick = function () {
    var il = psgSel('il'), ic = psgSel('ilce'), mah = psgSel('mah');
    var ada = $('psgAda').value.trim(), par = $('psgParsel').value.trim();
    if (!il) { psgMsg('İl seçin', true); return; }
    if (!ic) { psgMsg('İlçe seçin', true); return; }
    if (!mah) { psgMsg('Köy / mahalle seçin', true); return; }
    if (!ada || !par) { psgMsg('Ada ve parsel numarasını yazın', true); return; }
    if (typeof licGate === 'function' && !licGate()) return;
    if (!trialTkgm()) return;
    S.psLast = { ilAd: il.ad, ilceAd: ic.ad, mahAd: mah.ad }; saveSettings();
    psgMsg('Parsel getiriliyor…'); $('psgGo').disabled = true;
    tkgmApi('parsel/' + encodeURIComponent(mah.id) + '/' + encodeURIComponent(ada) + '/' + encodeURIComponent(par), function (j) {
      $('psgGo').disabled = false;
      if (!j || !j.geometry || !/Polygon/.test(j.geometry.type)) {
        if (!j) { psgMsg('TKGM e-Devlet girişi gerekli — "TKGM PRS GİR" ile giriş yapın', true); tkgmGirHatirlat(); return; }
        psgMsg('Bu ada / parsel bulunamadı', true); return;
      }
      psgMsg(''); closeSheets();
      tkgmAdd(j);
    });
  };
  $('psgOpenPs').onclick = function () { closeSheets(); tkgmGir(); };


  // ── Kayıtlı haritalardan yol tarifi ──
  var nlQuery = '';
  function renderNavLib() {
    var q = nlQuery.toLocaleLowerCase('tr-TR');
    var items = libraryItems().filter(function (it) { return !q || it.name.toLocaleLowerCase('tr-TR').indexOf(q) >= 0; });
    $('nlList').innerHTML = items.length ? items.map(function (it, i) {
      return '<button class="nl-row" data-i="' + i + '"><span class="nl-ic">' + (it.onMap ? '●' : '○') + '</span><span class="nl-tx"><b>' + esc(it.name.replace(/\.[^.]+$/, '')) + '</b><small>' + esc(libMeta(it)) + (it.onMap ? ' · haritada' : ' · kayıtlı') + '</small></span><span class="nl-go">Seç</span></button>';
    }).join('') : '<div class="hint">Kayıtlı dosya yok</div>';
    Array.prototype.forEach.call($('nlList').querySelectorAll('.nl-row'), function (b) { b.onclick = function () { navFromLib(items[+b.getAttribute('data-i')]); }; });
  }
  function navFromLib(it) {
    closeSheets();
    var go = function (ds) {
      if (!ds) { toast('Dosya açılamadı'); return; }
      var ps = (ds.parcels || []).filter(function (p) { var f = ds.features[p.fi]; return f && !f.del; });
      if (ps.length === 1) {
        var pc = ps[0], f = ds.features[pc.fi];
        navStart({ ds: ds, f: f, label: (pc.ada ? pc.ada + ' Ada ' : '') + pc.parsel + ' Parsel', cll: centerLL(ds, f) });
      } else { fitDataset(ds); navBeginPick('parcel'); }
    };
    if (it.onMap) go(it.ds);
    else Promise.resolve(restoreFromShelf(it.r, true)).then(function (ds) { renderLayers(); go(ds); });
  }
  $('nlQ').oninput = function () { nlQuery = this.value; renderNavLib(); };

  // ── 2. Harita Ekranı: banner, menüler ve alt bar gizlenir (aynı harita; ek bellek ve yavaşlama yok) ──
  function setClean(on) {
    S.cleanMap = !!on; saveSettings();
    document.body.classList.toggle('clean-map', !!on);
    $('btnCleanExit').classList.toggle('hidden', !on);
    updateMergeBtn();   // ana/2. ekran S düğmelerinin görünürlüğünü tazele
    if (nav) navPlace();   // kartı HEMEN doğru yere al (hafif), ağır yeniden-boyutlandırma beklemeden
    // ağır iş (invalidateSize → karo yeniden çizimi) iki kareye yayılır: ilk geçişteki kısa takılma azalır
    requestAnimationFrame(function () { requestAnimationFrame(function () { map.invalidateSize(); if (nav) navPlace(); updateNorth(); placeCleanAcc(); }); });
  }
  $('btnCleanMap').onclick = function () { closeSheets(); setClean(true); toast('2. harita ekranı · dönmek için ANA EKRAN', 2600); };
  if ($('btnScreen2')) $('btnScreen2').onclick = function () { var toClean = !document.body.classList.contains('clean-map'); closeSheets(); setClean(toClean); if (toClean) toast('2. harita ekranı · dönmek için ← düğmesi ya da ANA EKRAN', 2600); };
  $('btnCleanExit').onclick = function () { setClean(false); };
  if (S.cleanMap) setClean(true);
  // ───────────────────────── ölçü aracı ─────────────────────────
  var measuring = false, mPts = [], mLayer = L.layerGroup().addTo(map), pathClosed = false;
  var MEAS_TABS = [['line', 'Çizgi'], ['path', 'Yol'], ['poly', 'Alan'], ['circle', 'Daire']];
  var measTab = MEAS_TABS.some(function (t) { return t[0] === S.measTab; }) ? S.measTab : 'path';
  function renderMeasTabs() {
    var r = $('mModeRow'); r.innerHTML = MEAS_TABS.map(function (t) { return '<button class="mtab' + (measTab === t[0] ? ' on' : '') + '" data-m="' + t[0] + '">' + t[1] + '</button>'; }).join('');
    Array.prototype.forEach.call(r.children, function (b) { b.onclick = function () { measTab = b.getAttribute('data-m'); S.measTab = measTab; saveSettings(); mPts = []; pathClosed = false; renderMeasTabs(); renderMeasure(); }; });
  }
  renderMeasTabs();
  if ($('btnTkgmMerge')) $('btnTkgmMerge').onclick = function () { mergeTkgm(); };   // ana ekran kısayolu → TKGM birleştir
  if ($('btnTkgmMerge2')) $('btnTkgmMerge2').onclick = function () { mergeTkgm(); };   // 2. ekran (clean-map) S kısayolu → TKGM birleştir
  if ($('btnMkd2')) $('btnMkd2').onclick = function () { dupCheck(); };   // 2. ekran (clean-map) MKD kısayolu → Mükerrer Kayıt Denetimi
  if ($('mergeBody')) mergeSheetWire();   // birleştirme sayfası olayları
  if ($('btnMeasure2')) $('btnMeasure2').onclick = function () { $('btnMeasure').click(); };   // 2. ekran sol üst ÖLÇ
  $('btnMeasure').onclick = function () {
    measuring = !measuring;
    this.classList.toggle('on', measuring);
    if ($('btnMeasure2')) $('btnMeasure2').classList.toggle('on', measuring);
    $('measurebar').classList.toggle('hidden', !measuring); document.body.classList.toggle('measuring', measuring);
    renderChips();
    if (!measuring) { mPts = []; pathClosed = false; mLayer.clearLayers(); map.doubleClickZoom.enable(); }
    else { clearSelection(); map.doubleClickZoom.disable(); renderMeasTabs(); renderMeasure(); }
  };
  $('mClose').onclick = function () { $('btnMeasure').click(); };
  function updateDatumChip() { var b = $('mDatum'); if (b) b.textContent = (S.measDatum === 'ED50' ? 'ED50' : 'ITRF96'); }
  if ($('mDatum')) $('mDatum').onclick = function () { S.measDatum = (S.measDatum === 'ED50') ? 'ITRF96' : 'ED50'; saveSettings(); updateDatumChip(); if (measuring && mPts.length) renderMeasure(); toast('Ölçü koordinat sistemi: ' + measDatumLabel() + ' (dilim otomatik)', 2600); };
  updateDatumChip();
  $('mClear').onclick = function () { mPts = []; pathClosed = false; renderMeasure(); };
  $('mUndo').onclick = function () { if (pathClosed) pathClosed = false; else mPts.pop(); renderMeasure(); };
  map.on('zoomend rotate', function () { if (measuring && mPts.length) renderMeasure(); });
  function addMeasurePoint(ll) {
    if (measTab === 'line') { if (mPts.length >= 2) mPts = []; mPts.push(ll); }
    else if (measTab === 'circle') { if (!mPts.length) mPts.push(ll); else mPts[1] = ll; }   // merkez sabit, 2. dokunuş yarıçap
    else if (measTab === 'path') {   // yol: ilk noktaya dokununca kapat → alan
      if (pathClosed) { mPts = []; pathClosed = false; mPts.push(ll); }
      else { if (mPts.length >= 3) { var p0 = map.latLngToLayerPoint(mPts[0]), pn = map.latLngToLayerPoint(ll); if (Math.hypot(pn.x - p0.x, pn.y - p0.y) < 18) { pathClosed = true; renderMeasure(); return; } } mPts.push(ll); }
    } else mPts.push(ll);
    renderMeasure();
  }
  // ölçü koordinat sistemi: gerçek ulusal grid — ITRF96/ED50, 3° dilim (DOM) ilk noktanın boylamından otomatik
  function measDom() { var lng = (mPts[0] && mPts[0].lng) || 33; var d = Math.round(lng / 3) * 3; if (d < 27) d = 27; if (d > 45) d = 45; return d; }
  function measCrs() { return BZK.CRS[(S.measDatum === 'ED50' ? 'ED50_TM_' : 'ITRF_TM_') + measDom()] || BZK.CRS.ITRF_TM_33; }
  function measDatumLabel() { return measCrs().short; }   // "ITRF96 TM30" / "ED50 TM30"
  function measProj() { return proj4(BZK.CRS.WGS84.def, measCrs().def); }
  var MC = '#ffd400', MCD = '#1b1b1b';
  // küçük zarif balastro (röper) + numarayı/etiketi hemen yanına
  function mPtMarker(ll, label) { return L.marker(ll, { interactive: false, keyboard: false, icon: L.divIcon({ className: 'meas-pt', html: '<i class="mp-dot"></i><b class="mp-lbl">' + esc(label) + '</b>', iconSize: null }) }); }
  function mAreaMarker(ll, txt) { return L.marker(ll, { interactive: false, keyboard: false, icon: L.divIcon({ className: 'meas-area', html: '<span>' + esc(txt) + '</span>', iconSize: null }) }); }
  // haritacılık tarzı: kenar uzunluğu çizginin dışına/yanına, paralel, zeminsiz
  function mSegMarker(aLL, bLL, aQ, bQ, poly, cS) {
    var d = Math.hypot(bQ[0] - aQ[0], bQ[1] - aQ[1]); if (d < 0.01) return null;
    var pa = map.latLngToLayerPoint(aLL), pb = map.latLngToLayerPoint(bLL);
    var mx = (pa.x + pb.x) / 2, my = (pa.y + pb.y) / 2, dx = pb.x - pa.x, dy = pb.y - pa.y, ln = Math.hypot(dx, dy) || 1;
    var nx = -dy / ln, ny = dx / ln;
    if (poly && cS) { if (nx * (mx - cS.x) + ny * (my - cS.y) < 0) { nx = -nx; ny = -ny; } }   // çokgen: dışa
    else if (ny > 0) { nx = -nx; ny = -ny; }   // çizgi/yol: üst tarafa
    var lblLL = map.layerPointToLatLng(L.point(mx + nx * 11, my + ny * 11));
    var ang = Math.atan2(dy, dx) * 180 / Math.PI; if (ang > 90) ang -= 180; else if (ang < -90) ang += 180;
    return L.marker(lblLL, { interactive: false, keyboard: false, icon: L.divIcon({ className: 'meas-seg', html: '<span class="ms-in" style="transform:translate(-50%,-50%) rotate(' + ang.toFixed(1) + 'deg)">' + fmt(d, 2) + ' m</span>', iconSize: null }) });
  }
  function renderMeasure() {
    mLayer.clearLayers();
    var hint = { line: 'İKİ NOKTAYA DOKUNUN', path: 'YOL BOYUNCA DOKUNUN', poly: 'KÖŞELERE DOKUNUN', circle: 'MERKEZ, SONRA YARIÇAP' };
    if (!mPts.length) { $('measuretext').innerHTML = hint[measTab]; return; }
    var tm = measProj(), q = mPts.map(function (p) { return tm.forward([p.lng, p.lat]); });
    var lines = [];
    if (measTab === 'circle') {
      if (mPts.length >= 2) {
        var r = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]);
        L.circle(mPts[0], { radius: r, color: MCD, weight: 4, opacity: 0.28, fill: false, interactive: false }).addTo(mLayer);
        L.circle(mPts[0], { radius: r, color: MC, weight: 2, fillColor: MC, fillOpacity: 0.08, interactive: false }).addTo(mLayer);
        L.polyline([mPts[0], mPts[1]], { color: MCD, weight: 4, opacity: 0.28, interactive: false }).addTo(mLayer);
        L.polyline([mPts[0], mPts[1]], { color: MC, weight: 2, interactive: false }).addTo(mLayer);
        var sm = mSegMarker(mPts[0], mPts[1], q[0], q[1], false, null); if (sm) sm.addTo(mLayer);
        lines = [['Yarıçap', fmt(r, 2) + ' m'], ['Alan', fmt(Math.PI * r * r, 2) + ' m²'], ['Çevre', fmt(2 * Math.PI * r, 2) + ' m']];
      } else lines = ['Yarıçap için 2. noktaya dokunun'];
      mPtMarker(mPts[0], 'M').addTo(mLayer); if (mPts[1]) mPtMarker(mPts[1], 'R').addTo(mLayer);
      $('measuretext').innerHTML = measHTML(lines); return;
    }
    var poly = (measTab === 'poly' && mPts.length >= 3) || (measTab === 'path' && pathClosed && mPts.length >= 3);
    if (poly) {
      L.polygon(mPts, { color: MCD, weight: 4, opacity: 0.28, fill: false, interactive: false }).addTo(mLayer);
      L.polygon(mPts, { color: MC, weight: 2, fillColor: MC, fillOpacity: 0.1, interactive: false }).addTo(mLayer);
    } else if (mPts.length >= 2) {
      L.polyline(mPts, { color: MCD, weight: 4, opacity: 0.28, lineJoin: 'round', lineCap: 'round', interactive: false }).addTo(mLayer);
      L.polyline(mPts, { color: MC, weight: 2, lineJoin: 'round', lineCap: 'round', interactive: false }).addTo(mLayer);
    }
    var cS = null, cLL = null;
    if (poly) { var cen = BZK.geom.centroid(q), cg = tm.inverse(cen); cLL = L.latLng(cg[1], cg[0]); cS = map.latLngToLayerPoint(cLL); }
    var segs = [], i; for (i = 0; i < mPts.length - 1; i++) segs.push([i, i + 1]); if (poly) segs.push([mPts.length - 1, 0]);
    segs.forEach(function (s) { var m = mSegMarker(mPts[s[0]], mPts[s[1]], q[s[0]], q[s[1]], poly, cS); if (m) m.addTo(mLayer); });
    mPts.forEach(function (p, idx) { mPtMarker(p, String(idx + 1)).addTo(mLayer); });
    if (poly) {
      var closed = q.concat([q[0]]), ar = Math.abs(BZK.geom.ringArea(closed));
      lines = [['Alan', fmt(ar, 2) + ' m²'], ['Çevre', fmt(BZK.geom.ringLen(closed), 2) + ' m'], ['Köşe', mPts.length + ' adet']];
      if (cLL) mAreaMarker(cLL, fmt(ar, 2) + ' m²').addTo(mLayer);   // alan krokinin ortasına
    } else {
      var len = BZK.geom.ringLen(q);
      if (measTab === 'line') lines = mPts.length < 2 ? ['2. noktaya dokunun'] : [['Mesafe', fmt(len, 2) + ' m']];
      else { lines = [['Toplam mesafe', fmt(len, 2) + ' m']]; if (mPts.length >= 3) lines.push(['Kuş uçuşu', fmt(Math.hypot(q[q.length - 1][0] - q[0][0], q[q.length - 1][1] - q[0][1]), 2) + ' m']); }
    }
    $('measuretext').innerHTML = measHTML(lines);
  }
  function measHTML(rows) {
    return rows.map(function (r) {
      return Array.isArray(r) ? '<div class="mr-row"><span class="mr-k">' + esc(r[0]) + '</span><b class="mr-v">' + esc(r[1]) + '</b></div>' : '<div class="mr-hint">' + esc(r) + '</div>';
    }).join('');
  }
  // ── ölçümü kaydet (GeoJSON) ──
  function measureGeoJSON() {
    var fc = { type: 'FeatureCollection', features: [] }, coords = mPts.map(function (p) { return [p.lng, p.lat]; });
    if (measTab === 'circle' && mPts.length >= 2) {
      var tm = measProj(), q0 = tm.forward([mPts[0].lng, mPts[0].lat]), q1 = tm.forward([mPts[1].lng, mPts[1].lat]), r = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]), ring = [];
      for (var a = 0; a <= 64; a++) { var th = a / 64 * 2 * Math.PI, g = tm.inverse([q0[0] + r * Math.cos(th), q0[1] + r * Math.sin(th)]); ring.push([g[0], g[1]]); }
      fc.features.push({ type: 'Feature', properties: { tip: 'daire', yaricap_m: +r.toFixed(2), alan_m2: +(Math.PI * r * r).toFixed(2) }, geometry: { type: 'Polygon', coordinates: [ring] } });
    } else if (((measTab === 'poly') || (measTab === 'path' && pathClosed)) && mPts.length >= 3) {
      fc.features.push({ type: 'Feature', properties: { tip: 'alan' }, geometry: { type: 'Polygon', coordinates: [coords.concat([coords[0]])] } });
    } else if (mPts.length >= 2) {
      fc.features.push({ type: 'Feature', properties: { tip: measTab === 'line' ? 'cizgi' : 'yol' }, geometry: { type: 'LineString', coordinates: coords } });
    }
    var tmP = measProj(), sis = measDatumLabel();
    fc.sistem = sis; fc.datum = (S.measDatum === 'ED50' ? 'ED50' : 'ITRF96'); fc.dom = measDom();
    mPts.forEach(function (p, i) { var e = tmP.forward([p.lng, p.lat]); fc.features.push({ type: 'Feature', properties: { no: i + 1, sistem: sis, saga_y: +e[0].toFixed(3), yukari_x: +e[1].toFixed(3), enlem: +p.lat.toFixed(8), boylam: +p.lng.toFixed(8) }, geometry: { type: 'Point', coordinates: [p.lng, p.lat] } }); });
    return fc;
  }
  // ölçüm noktalarının koordinat listesi (yerel TM Sağa/Yukarı + coğrafi)
  function measureCoordList() {
    if (mPts.length < 1) return [];
    var tmP = measProj();
    return mPts.map(function (p, i) { var e = tmP.forward([p.lng, p.lat]); return { no: i + 1, y: e[0], x: e[1], lat: p.lat, lng: p.lng }; });
  }
  $('mSave').onclick = function () {
    if (mPts.length < 2) { toast('Önce ölçüm yapın'); return; }
    var gj = JSON.stringify(measureGeoJSON()), name = 'olcum_' + stamp() + '.geojson';
    ask('Ölçümü Kaydet', name + '\n\nKoordinat sistemi: ' + measDatumLabel() + ' (3° TM, dilim otomatik). Ölçüm noktaları (Sağa/Yukarı + enlem/boylam) ve geometri GeoJSON olarak kaydedilir.', [
      { text: 'Kaydet', cls: 'primary', fn: function () { saveFile(name, new TextEncoder().encode(gj), 'application/geo+json'); } },
      { text: 'Paylaş', fn: function () { share(gj, name); } }, { text: 'Vazgeç' }]);
  };
  // ── ölçüm krokisi PDF ──
  function niceLenM(span) { var raw = span / 4, p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), n = raw / p, m = n >= 5 ? 5 : n >= 2 ? 2 : 1; return m * p; }
  function drawMeasureSketch() {
    var W = 1240, H = 1754, M = 70, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d'), FONT = 'Roboto, Arial, sans-serif';
    function font(s, w) { ctx.font = (w || 400) + ' ' + s + 'px ' + FONT; }
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    var g = ctx.createLinearGradient(0, 0, 0, 150); g.addColorStop(0, '#173d57'); g.addColorStop(1, '#0f2a3d'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 150);
    ctx.fillStyle = '#16a34a'; ctx.fillRect(0, 150, W, 6);
    try { if (LOGO_IMG.complete && LOGO_IMG.naturalWidth) { ctx.save(); ctx.beginPath(); ctx.arc(M + 52, 75, 52, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.clip(); ctx.drawImage(LOGO_IMG, M, 23, 104, 104); ctx.restore(); } } catch (e) { /* yok */ }
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; font(42, 800); ctx.fillText('ÖLÇÜM KROKİSİ', W / 2, 78);
    font(22, 600); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillText('BOZOKLU HAN HARİTA OKUYUCU', W / 2, 116);
    ctx.textAlign = 'right'; font(20, 500); ctx.fillStyle = 'rgba(255,255,255,.85)'; var now = new Date();
    ctx.fillText(now.toLocaleDateString('tr-TR'), W - M, 66); ctx.fillText(now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }), W - M, 96);
    ctx.textAlign = 'left';
    var tm = measProj(), q = mPts.map(function (p) { return tm.forward([p.lng, p.lat]); });
    var bx = M, by = 210, bw = W - 2 * M, bh = 980, pad = 80;
    var minx, miny, maxx, maxy;
    if (measTab === 'circle' && q.length >= 2) { var rr = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]); minx = q[0][0] - rr; maxx = q[0][0] + rr; miny = q[0][1] - rr; maxy = q[0][1] + rr; }
    else { minx = miny = 1e18; maxx = maxy = -1e18; q.forEach(function (p) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); miny = Math.min(miny, p[1]); maxy = Math.max(maxy, p[1]); }); }
    var gw = Math.max(maxx - minx, 1), gh = Math.max(maxy - miny, 1), sc = Math.min((bw - 2 * pad) / gw, (bh - 2 * pad) / gh);
    var ccx = (minx + maxx) / 2, ccy = (miny + maxy) / 2, ox = bx + bw / 2, oy = by + bh / 2;
    function sx(x) { return ox + (x - ccx) * sc; } function sy(y) { return oy - (y - ccy) * sc; }
    ctx.strokeStyle = '#e3e9ef'; ctx.lineWidth = 1; ctx.strokeRect(bx, by, bw, bh);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    function edge(a, b2) {
      var d = Math.hypot(b2[0] - a[0], b2[1] - a[1]); if (d < 0.01) return;
      var mxx = (sx(a[0]) + sx(b2[0])) / 2, myy = (sy(a[1]) + sy(b2[1])) / 2, dx = sx(b2[0]) - sx(a[0]), dy = sy(b2[1]) - sy(a[1]), ln = Math.hypot(dx, dy) || 1;
      var nx = -dy / ln, ny = dx / ln; if (ny > 0) { nx = -nx; ny = -ny; }
      var ang = Math.atan2(dy, dx); if (ang > Math.PI / 2) ang -= Math.PI; else if (ang < -Math.PI / 2) ang += Math.PI;
      ctx.save(); ctx.translate(mxx + nx * 13, myy + ny * 13); ctx.rotate(ang); font(21, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      var t = fmt(d, 2) + ' m'; ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.strokeText(t, 0, 0); ctx.fillStyle = '#9a5b00'; ctx.fillText(t, 0, 0); ctx.restore();
    }
    function dot(p, lbl) { var X = sx(p[0]), Y = sy(p[1]); ctx.beginPath(); ctx.arc(X, Y, 13, 0, Math.PI * 2); ctx.fillStyle = '#0f2a3d'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.fillStyle = '#fff'; font(16, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(lbl, X, Y); }
    var areaTxt = null, areaAt = null, summary = [], modeName = { line: 'Çizgi (Mesafe)', path: 'Yol (Toplam Mesafe)', poly: 'Alan', circle: 'Daire' }[measTab];
    if (measTab === 'path' && pathClosed) modeName = 'Yol (Kapalı · Alan)';
    if (measTab === 'circle' && q.length >= 2) {
      var r = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]);
      ctx.beginPath(); ctx.arc(sx(q[0][0]), sy(q[0][1]), r * sc, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,212,0,.14)'; ctx.fill(); ctx.strokeStyle = '#caa500'; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sx(q[0][0]), sy(q[0][1])); ctx.lineTo(sx(q[1][0]), sy(q[1][1])); ctx.stroke();
      edge(q[0], q[1]); dot(q[0], 'M'); dot(q[1], 'R');
      areaTxt = fmt(Math.PI * r * r, 2) + ' m²'; areaAt = [sx(q[0][0]), sy(q[0][1]) + 36];
      summary = ['Yarıçap: ' + fmt(r, 2) + ' m', 'Alan: ' + fmt(Math.PI * r * r, 2) + ' m²', 'Çevre: ' + fmt(2 * Math.PI * r, 2) + ' m'];
    } else {
      var poly = (measTab === 'poly' && q.length >= 3) || (measTab === 'path' && pathClosed && q.length >= 3);
      ctx.beginPath(); q.forEach(function (p, i) { var X = sx(p[0]), Y = sy(p[1]); if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      if (poly) { ctx.closePath(); ctx.fillStyle = 'rgba(255,212,0,.14)'; ctx.fill(); }
      ctx.strokeStyle = '#caa500'; ctx.lineWidth = 3; ctx.stroke();
      for (var i = 0; i < q.length - 1; i++) edge(q[i], q[i + 1]); if (poly) edge(q[q.length - 1], q[0]);
      q.forEach(function (p, i) { dot(p, String(i + 1)); });
      if (poly) { var closed = q.concat([q[0]]), ar = Math.abs(BZK.geom.ringArea(closed)), cen = BZK.geom.centroid(q); areaTxt = fmt(ar, 2) + ' m²'; areaAt = [sx(cen[0]), sy(cen[1])]; summary = ['Alan: ' + fmt(ar, 2) + ' m²', 'Çevre: ' + fmt(BZK.geom.ringLen(closed), 2) + ' m', 'Köşe sayısı: ' + q.length]; }
      else { var len = BZK.geom.ringLen(q); if (measTab === 'line') summary = ['Mesafe: ' + fmt(len, 2) + ' m']; else { summary = ['Toplam mesafe: ' + fmt(len, 2) + ' m']; if (q.length >= 3) summary.push('Kuş uçuşu: ' + fmt(Math.hypot(q[q.length - 1][0] - q[0][0], q[q.length - 1][1] - q[0][1]), 2) + ' m'); } }
    }
    if (areaTxt && areaAt) { ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; font(30, 800); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.strokeText(areaTxt, areaAt[0], areaAt[1]); ctx.fillStyle = '#0f2a3d'; ctx.fillText(areaTxt, areaAt[0], areaAt[1]); }
    // kuzey oku
    ctx.textBaseline = 'alphabetic'; var nX = bx + bw - 54, nY = by + 70; ctx.fillStyle = '#0f2a3d'; ctx.beginPath(); ctx.moveTo(nX, nY - 30); ctx.lineTo(nX - 11, nY + 8); ctx.lineTo(nX, nY - 2); ctx.lineTo(nX + 11, nY + 8); ctx.closePath(); ctx.fill(); font(18, 800); ctx.textAlign = 'center'; ctx.fillText('K', nX, nY - 36);
    // ölçek çubuğu
    var nl = niceLenM((bw - 2 * pad) / sc), px = nl * sc, x0 = bx + 30, y0 = by + bh - 28; ctx.strokeStyle = '#0f2a3d'; ctx.fillStyle = '#0f2a3d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + px, y0); ctx.moveTo(x0, y0 - 6); ctx.lineTo(x0, y0 + 6); ctx.moveTo(x0 + px, y0 - 6); ctx.lineTo(x0 + px, y0 + 6); ctx.stroke(); font(18, 700); ctx.textAlign = 'left'; ctx.fillText(fmt(nl, 0) + ' m', x0, y0 - 12);
    // özet
    var sy0 = by + bh + 44; ctx.fillStyle = '#0f2a3d'; font(30, 800); ctx.textAlign = 'left'; ctx.fillText('ÖLÇÜM: ' + modeName, M, sy0);
    ctx.fillStyle = '#16a34a'; ctx.fillRect(M, sy0 + 14, 70, 4); ctx.fillStyle = '#d5dde4'; ctx.fillRect(M + 70, sy0 + 15.5, bw - 70, 1.5);
    var ry = sy0 + 58; summary.forEach(function (t) { font(26, 700); ctx.fillStyle = '#16232d'; ctx.fillText(t, M, ry); ry += 42; });
    font(18, 500); ctx.fillStyle = '#5f6f7a'; ctx.fillText('Koordinat sistemi: ' + measDatumLabel() + ' (3° TM, dilim otomatik). Enlem/Boylam: WGS84.', M, ry + 8);
    var U = S.user || {}; if (U.name) { ctx.textAlign = 'right'; font(20, 600); ctx.fillStyle = '#0f2a3d'; ctx.fillText('Hazırlayan: ' + U.name + (U.title ? ' · ' + U.title : ''), W - M, sy0); ctx.textAlign = 'left'; }
    return cv;
  }
  // ── ölçüm koordinat tablosu sayfaları (Nokta No · Sağa Y · Yukarı X · Enlem · Boylam) ──
  function drawMeasureCoordPages() {
    var rows = measureCoordList(); if (!rows.length) return [];
    var W = 1240, H = 1754, M = 70, FONT = 'Roboto, Arial, sans-serif';
    var headH = 156, tableTop = 250, rowH = 40, perPage = Math.floor((H - tableTop - 120) / rowH);
    var pages = [], nPages = Math.max(1, Math.ceil(rows.length / perPage));
    for (var pg = 0; pg < nPages; pg++) {
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var ctx = cv.getContext('2d');
      function font(s, w) { ctx.font = (w || 400) + ' ' + s + 'px ' + FONT; }
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
      var g = ctx.createLinearGradient(0, 0, 0, 150); g.addColorStop(0, '#173d57'); g.addColorStop(1, '#0f2a3d'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 150);
      ctx.fillStyle = '#16a34a'; ctx.fillRect(0, 150, W, 6);
      try { if (LOGO_IMG.complete && LOGO_IMG.naturalWidth) { ctx.save(); ctx.beginPath(); ctx.arc(M + 52, 75, 52, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.clip(); ctx.drawImage(LOGO_IMG, M, 23, 104, 104); ctx.restore(); } } catch (e) { }
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; font(40, 800); ctx.fillText('ÖLÇÜM KOORDİNATLARI', W / 2, 76);
      font(21, 600); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillText(measDatumLabel() + ' · 3° TM', W / 2, 114);
      if (nPages > 1) { ctx.textAlign = 'right'; font(18, 500); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillText('Sayfa ' + (pg + 1) + ' / ' + nPages, W - M, 96); }
      // sütun başlıkları — sola yanaşık
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      var cols = [['No', M + 6], ['Sağa (Y) m', M + 120], ['Yukarı (X) m', M + 420], ['Enlem', M + 760], ['Boylam', M + 960]];
      ctx.fillStyle = '#0f2a3d'; ctx.fillRect(M, tableTop - 34, W - 2 * M, 38);
      font(20, 800); ctx.fillStyle = '#fff'; cols.forEach(function (c) { ctx.fillText(c[0], c[1], tableTop - 15); });
      var y = tableTop + rowH / 2, slice = rows.slice(pg * perPage, (pg + 1) * perPage);
      slice.forEach(function (r, idx) {
        if ((pg * perPage + idx) % 2) { ctx.fillStyle = '#f2f5f8'; ctx.fillRect(M, y - rowH / 2, W - 2 * M, rowH); }
        font(19, 700); ctx.fillStyle = '#16232d'; ctx.fillText(String(r.no), M + 6, y);
        font(19, 500); ctx.fillStyle = '#16232d';
        ctx.fillText(fmt(r.y, 3), M + 120, y);
        ctx.fillText(fmt(r.x, 3), M + 420, y);
        ctx.fillText(r.lat.toFixed(7) + '°', M + 760, y);
        ctx.fillText(r.lng.toFixed(7) + '°', M + 960, y);
        y += rowH;
      });
      ctx.strokeStyle = '#d5dde4'; ctx.lineWidth = 1; ctx.strokeRect(M, tableTop - 34, W - 2 * M, slice.length * rowH + 38);
      font(17, 500); ctx.fillStyle = '#5f6f7a'; ctx.textAlign = 'left';
      ctx.fillText('Sağa (Y) / Yukarı (X): ' + measDatumLabel() + ' (3° TM, dilim boylamdan otomatik). Enlem/Boylam: WGS84.', M, H - 70);
      var U = S.user || {}; if (U.name) { ctx.textAlign = 'right'; font(18, 600); ctx.fillStyle = '#0f2a3d'; ctx.fillText('Hazırlayan: ' + U.name + (U.title ? ' · ' + U.title : ''), W - M, H - 70); }
      pages.push(cv);
    }
    return pages;
  }
  $('mPdf').onclick = function () {
    if (mPts.length < 2) { toast('Önce ölçüm yapın'); return; }
    loading(true, 'PDF hazırlanıyor…');
    setTimeout(function () {
      var r; try { var pages = [drawMeasureSketch()].concat(drawMeasureCoordPages()); r = pagesToPdf(pages); } catch (e) { loading(false); toast('PDF oluşturulamadı: ' + e.message, 4000); return; }
      loading(false); var name = 'olcum_' + stamp() + '.pdf';
      ask('PDF hazır', name + ' · ' + fmtSize(r.bytes.length), [
        { text: 'Kaydet', cls: 'primary', fn: function () { if (Android && Android.saveFile) { try { Android.saveFile(name, 'application/pdf', u8B64(r.bytes)); return; } catch (e) { /* aşağıya */ } } var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([r.bytes], { type: 'application/pdf' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } },
        { text: 'Aç / Yazdır', fn: function () { openDocExt(name, 'application/pdf', r.bytes, 'open'); } },
        { text: 'Paylaş', fn: function () { openDocExt(name, 'application/pdf', r.bytes, 'share'); } },
        { text: 'Vazgeç' }]);
    }, 30);
  };

  // ───────────────────────── geri tuşu ve Android köprüsü ─────────────────────────
  var lastBack = 0;
  // ── çevrimdışı altlık (Android tarafı parçaları önbelleğe alır) ──
  function tileStats() {
    try { if (Android && Android.tileStats) { var a = String(Android.tileStats()).split(',').map(Number); return { tc: a[0] || 0, tb: a[1] || 0, sc: a[2] || 0, sb: a[3] || 0 }; } } catch (e) { /* yok */ }
    return null;
  }
  function mb(b) { return b >= 1048576 ? fmt(b / 1048576, 1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
  function renderOffline() {
    var t = tileStats();
    $('offStat').innerHTML = t ? 'Kayıtlı: <b>' + t.sc.toLocaleString('tr-TR') + '</b> parça (' + mb(t.sb) + ')' + (t.tc ? '<br>Bu oturumda kaydedilmemiş: ' + t.tc.toLocaleString('tr-TR') + ' parça (' + mb(t.tb) + ')' : '') : 'Bu özellik yalnız telefondaki uygulamada çalışır.';
  }
  $('optAskTiles').checked = S.askTiles !== false;
  $('optAskTiles').onchange = function () { S.askTiles = this.checked; saveSettings(); };
  $('btnSaveTiles').onclick = function () {
    var n = 0; try { n = Android.saveTiles(); } catch (e) { /* yok */ }
    toast(n ? n.toLocaleString('tr-TR') + ' parça çevrimdışı kullanım için kaydedildi' : 'Kaydedilecek yeni görüntü yok'); renderOffline();
  };
  $('btnClearTiles').onclick = function () {
    ask('Kayıtlı görüntüler silinsin mi?', 'Çevrimdışı kullanım için kaydedilen tüm altlık görüntüleri silinecek.', [
      { text: 'Evet, Sil', cls: 'danger', fn: function () { try { Android.clearTiles(true); } catch (e) { /* yok */ } renderOffline(); toast('Kayıtlı görüntüler silindi'); } },
      { text: 'Vazgeç' }]);
  };
  // ── Bakılan altlık karelerini OTOMATİK kaydet (çevrimdışı navigasyon/görüntü için) ──
  function autoSaveTiles() {
    if (S.autoTiles === false) return;
    try { var t = tileStats(); if (t && t.tc && Android && Android.saveTiles) Android.saveTiles(); } catch (e) { /* yok */ }
  }
  if ($('optAutoTiles')) {
    $('optAutoTiles').checked = S.autoTiles !== false;
    $('optAutoTiles').onchange = function () { S.autoTiles = this.checked; saveSettings(); if (this.checked) autoSaveTiles(); };
  }
  setInterval(autoSaveTiles, 60000);   // periyodik
  try { map.on('moveend', function () { if (S.autoTiles === false) return; clearTimeout(window.__tileAT); window.__tileAT = setTimeout(autoSaveTiles, 8000); }); } catch (e) { /* yok */ }
  var _tbMenu = $('tbMenu').onclick;
  $('tbMenu').onclick = function () { renderOffline(); _tbMenu(); };
  function exitApp() { if (Android && Android.exit) Android.exit(); }
  // Gerçek çıkış: kayıtlar/izler sessizce saklanır, uydu görüntüleri kaydedilir, sonra kapatılır
  function doExit() {
    try { if (trk && trk.on) trkPersist(true); } catch (e) { /* yok */ }
    try { if (nativeGps && Android.gpsStop) Android.gpsStop(); } catch (e) { /* yok */ }
    try { if (Android && Android.compassStop) Android.compassStop(); } catch (e) { /* yok */ }
    try { if (Android && Android.saveTiles) Android.saveTiles(); } catch (e) { /* yok */ }   // çıkışta TÜM bakılan haritaları çevrimdışı kullanım için kaydet
    document.body.classList.add('quitting');
    if (Android && Android.exit) setTimeout(function () { Android.exit(); }, 220);
    else { toast('Kapatmak için ana ekrana dönün', 1800); setTimeout(function () { document.body.classList.remove('quitting'); }, 400); }
  }
  // Çıkış onayı: kullanıcı yanlışlıkla çıkmasın diye küçük bir uyarı sorar
  var _exitAsking = false;
  function confirmExit() {
    if (_exitAsking) return;
    _exitAsking = true;
    ask('Uygulamadan çıkılsın mı?', 'BOZOKLUHAN Harita Okuyucu kapatılacak. Haritalarınız ve kayıtlarınız saklıdır; tekrar açtığınızda kaldığınız yerden devam eder.', [
      { text: 'Çık', cls: 'danger', fn: function () { _exitAsking = false; doExit(); } },
      { text: 'Vazgeç', fn: function () { _exitAsking = false; } }]);
  }
  // Bayrağa dokununca: DOĞRUDAN tüm açık haritaları (çevrimdışı için) kaydet ve HIZLICA çık (onay sorulmaz)
  $('flag').onclick = function () { toast('Haritalar kaydediliyor · kapatılıyor', 1200); doExit(); };
  function askSaveTiles(onDone, startup) {
    var t = tileStats();
    if (!t || !t.tc || S.askTiles === false) { onDone(); return; }
    ask(startup ? 'Önceki oturumun görüntüleri' : 'Uydu görüntüleri kaydedilsin mi?',
      (startup ? 'Önceki oturumda açılan ' : 'Bu oturumda açılan ') + t.tc.toLocaleString('tr-TR') + ' harita parçası (' + mb(t.tb) + ') çevrimdışı kullanım için kaydedilsin mi?', [
        { text: startup ? 'Kaydet' : 'Kaydet ve Çık', cls: 'primary', fn: function () { try { Android.saveTiles(); } catch (e) { /* yok */ } toast('Görüntüler kaydedildi'); setTimeout(onDone, 300); } },
        { text: startup ? 'Kaydetme (sil)' : 'Kaydetmeden Çık', fn: function () { try { Android.clearTiles(false); } catch (e) { /* yok */ } onDone(); } },
        { text: 'Vazgeç' }]);
  }
  setTimeout(function () { askSaveTiles(function () {}, true); }, 2600);
  window.handleBack = function () {
   try {
    if (licLocked) { exitApp(); return 'true'; }
    if (window.cmpFullOpen && window.cmpFullOpen()) { cmpFull(false); return 'true'; }
    if (!$('userModal').classList.contains('hidden')) { $('umLater').click(); return 'true'; }
    if (gpsPanelOpen && !openSheet) { gpsCloseP(); return 'true'; }
    if (!$('licModal').classList.contains('hidden')) { $('licModal').classList.add('hidden'); return 'true'; }
    if (!$('fileDropList').classList.contains('hidden')) { closeDrop(); return 'true'; }
    if ($('fbModal') && !$('fbModal').classList.contains('hidden')) { $('fbModal').classList.add('hidden'); return 'true'; }
    if (!$('oznModal').classList.contains('hidden')) { $('oznModal').classList.add('hidden'); return 'true'; }
    if (!$('askModal').classList.contains('hidden')) { _exitAsking = false; $('askModal').classList.add('hidden'); return 'true'; }
    if (!$('crsModal').classList.contains('hidden')) { $('crsCancel').click(); return 'true'; }
    if (openSheet) { closeSheets(); return 'true'; }
    if (measuring) { $('btnMeasure').click(); return 'true'; }
    if (selected || !$('selbar').classList.contains('hidden')) { clearSearch(); return 'true'; }
    // Geri tuşuyla çıkış: önce küçük bir uyarı sorulur (yanlışlıkla kapanmayı önler)
    confirmExit();
    return 'true';
   } catch (e) { return 'true'; }   // JS hatası olsa bile geri tuşu uygulamayı KAPATMAZ (native yalnız 'true' gelince çıkmaz)
  };

  function b64ToBuf(b64) {
    var bin = atob(b64), n = bin.length, u8 = new Uint8Array(n);
    for (var i = 0; i < n; i++) u8[i] = bin.charCodeAt(i);
    return u8.buffer;
  }
  window.checkIntent = function () {
    if (!Android || !Android.getIntentFile) return;
    var s = '';
    try { s = Android.getIntentFile(); } catch (e) { return; }
    if (!s) return;
    var nl = s.indexOf('\n');
    if (nl < 0) { toast(s, 4000); return; }
    var name = s.substring(0, nl) || 'dosya';
    try { var nm = fixMoji(decodeURIComponent(name)), its = dropDuplicates([{ name: nm, buf: null }]); if (its.length) loadBuffer(nm, b64ToBuf(s.substring(nl + 1)), null, true); }
    catch (e) { toast('Dosya açılamadı: ' + e.message, 4000); }
  };

  // ───────────────────────── başlangıç ─────────────────────────
  orthoRegisterUrls();
  setBase(S.base);
  orthoInit();
  orthoRestoreImgs();
  updateEmpty();
  restoreFiles().then(function () { setTimeout(window.checkIntent, 50); });
})();
