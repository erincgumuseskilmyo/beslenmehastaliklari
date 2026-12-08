/* =========================================================
   ÇİFTLİK KLİNİĞİ — Oyun akışı
   Gezilebilir sahneler world.js içindeki Dunya modülünde,
   klinik mantığı (anamnez, muayene, teşhis, tedavi) burada.
   ========================================================= */
(function () {
"use strict";

/* ---------------- Sabitler ---------------- */
const CANTA_KAPASITE = 12;
/* Oyun içi süre bütçesi (dakika). Gerçek zamanla ilgisi yoktur; her işlem
   bu bütçeden düşer ve bitince puan cezası uygulanır. Gerçek sınav süresi
   ayrı işler, AYAR.sinavDakika ile belirlenir. */
const BASLANGIC_SURE = 30;
const SURE_SORU      = 1;
const SURE_MUAYENE   = 1;
const SURE_GECERSIZ  = 1;
const SURE_YOL       = 3;
const SURE_AZ_ESIK   = 6;            // bu değerin altında sayaç kırmızıya döner

const ELLE = { id:"elle", ad:"Elle Muayene", ikon:"ui_hand",
               aciklama:"İnspeksiyon ve palpasyon" };

const PUAN_AGIRLIK = { malzeme:15, anamnez:15, muayene:20, teshis:30, tedavi:20 };

/* Kadın isimleri — sahip sprite'ını seçmek için */
const KADIN_SAHIPLER = ["Emine Hanım","Nuray Hanım","Ayşe Hanım","Zeynep Hanım",
                        "Hatice Hanım","Fatma Hanım"];

/* ---------------- Kısa yollar ---------------- */
const $  = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const mobilMi = () => window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
const ikonYolu   = (ad) => `assets/img/icons/${ad}.png`;
const renkliYolu = (ad) => `assets/img/ekipman/${ad}.png`;

/* Renkli PNG'si üretilmiş ikonlar (RENKLI_IKONLAR) doğrudan görsel olarak
   çizilir; kalanlar currentColor ile boyanan tek renkli CSS maskesidir. */
function maskeUygula(el, ikonAd){
  const renkli = typeof RENKLI_IKONLAR !== "undefined" && RENKLI_IKONLAR.has(ikonAd);
  el.classList.toggle("renkli", renkli);
  if (renkli){
    el.style.backgroundImage = `url("${renkliYolu(ikonAd)}")`;
    el.style.webkitMaskImage = "";
    el.style.maskImage = "";
    return;
  }
  el.style.backgroundImage = "";
  const u = `url("${ikonYolu(ikonAd)}")`;
  el.style.webkitMaskImage = u;
  el.style.maskImage = u;
}
function ikonlariBoya(kok){
  (kok || document).querySelectorAll("[data-ikon]").forEach(el => maskeUygula(el, el.dataset.ikon));
}
function el(etiket, sinif, icerik){
  const d = document.createElement(etiket);
  if (sinif) d.className = sinif;
  if (icerik !== undefined) d.innerHTML = icerik;
  return d;
}

/* ---------------- Ses ---------------- */
const Ses = {
  acik:true,
  onbellek:{},
  cal(ad, ses = 0.55, sureSinir = 0){
    if (!this.acik) return;
    try{
      let a = this.onbellek[ad];
      if (!a){ a = new Audio(`assets/audio/${ad}.mp3`); this.onbellek[ad] = a; }
      if (ad === "adim" && !a.paused) return;      // adım sesi üst üste binmesin
      a.pause(); a.currentTime = 0; a.volume = ses;
      const s = a.play();
      if (s && s.catch) s.catch(() => {});
      if (sureSinir) setTimeout(() => { try{ a.pause(); }catch(e){} }, sureSinir);
    }catch(e){ /* ses engellenmişse sessizce geç */ }
  },
  durdur(ad){
    const a = this.onbellek[ad];
    if (a){ try{ a.pause(); a.currentTime = 0; }catch(e){} }
  }
};
window.Ses = Ses;

/* ---------------- Oyun durumu ---------------- */
let D = null;

function yeniOyun(){
  const vaka = VAKALAR[Math.floor(Math.random() * VAKALAR.length)];
  D = {
    vaka,
    sure: BASLANGIC_SURE,
    canta: [],
    sorulan: [],
    anamnezKayit: [],
    muayeneler: [],
    bulguKayit: [],
    seciliAlet: ELLE,
    teshis: null,
    tedaviler: [],
    telefonAcildi:false,
    hayvanGorduMu:false,
    bitti:false,
    sinavSuresiDoldu:false
  };
}

/* ---------------- Sahne yönetimi ---------------- */
function sahneAc(id){
  $$(".sahne").forEach(s => s.classList.remove("aktif"));
  $("#" + id).classList.add("aktif");
  if (id === "sahneDunya"){ Dunya.tuslariSifirla(); Dunya.basla(); }
  else Dunya.durdur();
}

/* ---------------- Süre ---------------- */
function sureHarca(dk){
  D.sure = Math.max(0, D.sure - dk);
  sureYaz();
  if (D.sure === 0) bildir("Süre doldu! Hayvanın durumu ağırlaşıyor.", "hata");
}
function sureYaz(){
  const az = D.sure <= SURE_AZ_ESIK;
  const metin = `⏱ ${D.sure} dk`;
  ["#sureDunya","#sureMuayene","#sureTeshis","#sureTedavi"].forEach(s => {
    const e = $(s);
    if (!e) return;
    e.textContent = metin;
    e.classList.toggle("az", az);
  });
}

/* =========================================================
   ÖĞRENCİ GİRİŞİ
   ========================================================= */
let ogrenci = null;          // { ad, soyad, no, onayZamani }

function girisGecerli(){
  const ad    = $("#ogrAd").value.trim();
  const soyad = $("#ogrSoyad").value.trim();
  const no    = $("#ogrNo").value.trim();
  const onay  = $("#ogrOnay").checked;
  if (!ad || !soyad)        return "Ad ve soyad alanlarını doldur.";
  if (!/^\d{5,15}$/.test(no)) return "Öğrenci numarası yalnızca rakamlardan oluşmalı (5–15 hane).";
  if (!onay)                return "Devam etmek için beyanı kabul etmelisin.";
  return null;
}

function girisDurumGuncelle(){
  const uyari = $("#girisUyari");
  const hata  = girisGecerli();
  $("#btnGiris").disabled = !!hata;
  /* kullanıcı daha hiçbir şey yazmadan uyarı gösterilmez */
  const dokunuldu = $("#ogrAd").value || $("#ogrSoyad").value || $("#ogrNo").value;
  if (hata && dokunuldu){ uyari.textContent = hata; uyari.classList.remove("gizli"); }
  else uyari.classList.add("gizli");
}

function girisYap(ev){
  ev.preventDefault();
  const hata = girisGecerli();
  if (hata){
    $("#girisUyari").textContent = hata;
    $("#girisUyari").classList.remove("gizli");
    return;
  }
  ogrenci = {
    ad:    $("#ogrAd").value.trim(),
    soyad: $("#ogrSoyad").value.trim(),
    no:    $("#ogrNo").value.trim(),
    onayZamani: new Date().toISOString()
  };
  $("#menuOgrenci").textContent =
    `${ogrenci.ad} ${ogrenci.soyad} — ${ogrenci.no}`;
  sahneAc("sahneMenu");
}

/* =========================================================
   SINAV SÜRESİ (gerçek zaman)
   Oyun içi süre bütçesinden bağımsızdır; ikisinden biri
   biterse vaka kapanır.
   ========================================================= */
let sinavBitisZamani = 0;
let sinavSayac = null;

function sinavBaslat(){
  sinavBitisZamani = Date.now() + AYAR.sinavDakika * 60000;
  clearInterval(sinavSayac);
  sinavSayac = setInterval(sinavYaz, 500);
  sinavYaz();
}
function sinavDurdur(){
  clearInterval(sinavSayac);
  sinavSayac = null;
}
function sinavKalanSaniye(){
  if (!sinavBitisZamani) return AYAR.sinavDakika * 60;
  return Math.max(0, Math.round((sinavBitisZamani - Date.now()) / 1000));
}
function sinavYaz(){
  const s  = sinavKalanSaniye();
  const dk = String(Math.floor(s / 60)).padStart(2, "0");
  const sn = String(s % 60).padStart(2, "0");
  const metin = `⏱ ${dk}:${sn}`;
  ["#sinavDunya","#sinavMuayene","#sinavTeshis","#sinavTedavi"].forEach(sec => {
    const e = $(sec);
    if (!e) return;
    e.textContent = metin;
    e.classList.toggle("az", s <= 120);
    e.title = "Kalan sınav süresi";
  });
  if (s === 0){
    sinavDurdur();
    sinavSuresiDoldu();
  }
}
function sinavSuresiDoldu(){
  if (!D || D.bitti) return;
  diyalogKapat(); modalKapat();
  if (!$("#dolapKatman").classList.contains("gizli")) dolabiKapat();
  bildir("Sınav süresi doldu — vaka olduğu yerde kapatıldı.", "hata");
  D.sinavSuresiDoldu = true;
  tedaviyiUygula();
}

/* Rapor POST gövdesinde gönderilir; yalnızca rastgele işlem kimliğiyle
   sorgulanan yanıt, Drive'a kaydın gerçekten tamamlanıp tamamlanmadığını gösterir. */
function sonucGonder(veri){
  const kutu = $("#gonderimDurum");
  if (!kutu) return;

  if (!AYAR.kayitAdresi){
    kutu.className = "gonderim";
    kutu.textContent =
      "Otomatik kayıt tanımlı değil. Aşağıdaki raporu kopyalayıp teslim et.";
    return;
  }

  kutu.className = "gonderim bekliyor";
  kutu.textContent = "Sonucun kaydediliyor…";

  const id = (window.crypto && window.crypto.randomUUID) ? window.crypto.randomUUID() :
    Date.now().toString(36) + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  let tamamlandi = false, deneme = 0;
  function basarisiz(sebep){
    if (tamamlandi) return;
    tamamlandi = true;
    kutu.className = "gonderim hata";
    kutu.textContent =
      `Drive kaydı doğrulanamadı${sebep ? " (" + sebep + ")" : ""}. ` +
      "Raporu kopyalayıp teslim et; kaydın oluşup oluşmadığını eğitmen kontrol etsin.";
  }
  function durumSorgula(){
    if (tamamlandi) return;
    if (++deneme > 30){ basarisiz("zaman aşımı"); return; }
    const cbAd = "ckCb" + Date.now() + Math.floor(Math.random() * 100000);
    const s = document.createElement("script");
    let yanitlandi = false;
    function temizle(){
      if (yanitlandi) return false;
      yanitlandi = true;
      delete window[cbAd];
      if (s.parentNode) s.parentNode.removeChild(s);
      return true;
    }
    function tekrar(){ if (temizle() && !tamamlandi) setTimeout(durumSorgula, 2000); }
    window[cbAd] = yanit => {
      if (!temizle() || tamamlandi) return;
      if (yanit && yanit.ok && yanit.word){
        tamamlandi = true;
        kutu.className = "gonderim tamam";
        kutu.textContent = "Sonucun ve Word raporun Drive'a kaydedildi.";
      } else if (yanit && yanit.ok) basarisiz("Word raporu etkin değil");
      else if (yanit && yanit.bekliyor) setTimeout(durumSorgula, 2000);
      else basarisiz(yanit && yanit.hata);
    };
    s.onerror = tekrar;
    setTimeout(tekrar, 8000);
    s.src = AYAR.kayitAdresi + (AYAR.kayitAdresi.includes("?") ? "&" : "?") +
      "callback=" + cbAd + "&id=" + encodeURIComponent(id);
    document.body.appendChild(s);
  }
  fetch(AYAR.kayitAdresi, {method:"POST", mode:"no-cors", headers:{"Content-Type":"text/plain;charset=UTF-8"},
    body:JSON.stringify({id, veri})}).then(durumSorgula).catch(() => basarisiz("bağlantı kurulamadı"));
}

/* ---------------- Bildirim ---------------- */
function bildir(metin, tip){
  const b = el("div", "bildirim" + (tip ? " " + tip : ""), metin);
  $("#bildirimKutu").appendChild(b);
  setTimeout(() => {
    b.style.transition = "opacity .35s";
    b.style.opacity = "0";
    setTimeout(() => b.remove(), 360);
  }, 2400);
}

/* =========================================================
   DİYALOG / MODAL
   ========================================================= */
/* Vakadaki hasta sahibinin portre dosyası (kadın/erkek) */
function sahipPortresi(){
  const dosya = KADIN_SAHIPLER.includes(D.vaka.sahipAd) ? "sahip_kadin" : "sahip_erkek";
  return `assets/portraits/${dosya}.png`;
}

/* Hasta hayvanın portre dosyası; küçükbaşta koyun/keçi ayrımı
   vakadaki hayvanIkon alanından yapılır. */
function hayvanPortresi(){
  const v = D.vaka;
  const ad = (v.tur === "kucukbas")
    ? (v.hayvanIkon === "ch_goat" ? "keci" : "koyun")
    : v.tur;                                  // inek | buzagi | tavuk
  return `assets/portraits/hayvan_${ad}.png`;
}

/* portre: görsel yolu | genisPortre: yatay (hayvan) portreler için geniş sütun */
function diyalogAc(isim, ikon, govdeHTML, secenekler, portre, genisPortre){
  $("#diyalogIsim").textContent = isim;
  const av = $("#diyalogAvatar");
  av.innerHTML = "";
  const i = el("span", "ikon");
  maskeUygula(i, ikon);
  av.appendChild(i);

  const p = $("#diyalogPortre");
  p.classList.toggle("genis", !!genisPortre);
  if (portre){
    p.style.backgroundImage = `url("${portre}")`;
    p.classList.remove("gizli");
  } else {
    p.style.backgroundImage = "";
    p.classList.add("gizli");
  }

  $("#diyalogMetin").innerHTML = govdeHTML;
  const sec = $("#diyalogSecenekler");
  sec.innerHTML = "";
  (secenekler || []).forEach(s => {
    const b = el("button", "soru-btn" + (s.pasif ? " soruldu" : ""), s.etiket);
    if (s.pasif) b.disabled = true;
    b.addEventListener("click", s.islev);
    sec.appendChild(b);
  });

  $("#ortu").classList.remove("gizli");
  $("#diyalog").classList.remove("gizli");
  Dunya.tuslariSifirla();
}
function diyalogKapat(){
  $("#diyalog").classList.add("gizli");
  $("#ortu").classList.add("gizli");
  Dunya.tuslariSifirla();
}

function modalAc(baslik, html){
  $("#modalBaslik").textContent = baslik;
  $("#modalGovde").innerHTML = html;
  $("#ortu").classList.remove("gizli");
  $("#modal").classList.remove("gizli");
  ikonlariBoya($("#modalGovde"));
  Ses.cal("sayfa", 0.35, 900);
  Dunya.tuslariSifirla();
}
function modalKapat(){
  $("#modal").classList.add("gizli");
  if ($("#diyalog").classList.contains("gizli")) $("#ortu").classList.add("gizli");
  Dunya.tuslariSifirla();
}

/* =========================================================
   DÜNYA ETKİLEŞİMLERİ
   ========================================================= */
function etkilesim(id){
  switch (id){
    case "telefon": telefonuAc(); break;
    case "dolap":   dolabiAc();   break;
    case "kapi":    ciftligeGit(); break;
    case "sahip":   anamnezAc();  break;
    case "hayvan":  hayvanaTikla(); break;
  }
}

/* ---------------- Klinik ---------------- */
function klinigeGir(){
  Dunya.sahneAyarla("klinik");
  $("#dunyaRozet").textContent = "KLİNİK";
  $("#dunyaDurum").textContent = mobilMi()
    ? "Telefon çalıyor — telefona yaklaşıp Etkileşim butonuna dokun"
    : "Telefon çalıyor — telefona git ve [E] ile aç";
  ["#btnDefter","#btnCanta2","#btnTeshisEkrani"].forEach(s => $(s).classList.add("gizli"));
  sahneAc("sahneDunya");
  sureYaz();
  sinavYaz();
  Ses.cal("telefon", 0.4, 7000);
}

function telefonuAc(){
  if (D.telefonAcildi){
    diyalogAc(D.vaka.sahipAd + " (Telefon)", "ui_phone",
      `<div class="replik">${D.vaka.telefon}</div>`,
      [{ etiket:"Kapat", islev: diyalogKapat }], sahipPortresi());
    return;
  }
  D.telefonAcildi = true;
  Ses.durdur("telefon");

  diyalogAc(
    D.vaka.sahipAd + " (Telefon)", "ui_phone",
    `<div class="replik">${D.vaka.telefon}</div>`,
    [{ etiket:"Anladım, gerekli malzemeleri alıp hemen geliyorum.", islev(){
        diyalogKapat();
        $("#dunyaDurum").textContent =
          `Hasta: ${D.vaka.hayvanAd} — malzeme dolabına git, çantanı hazırla`;
        Dunya.varlikAktif("dolap", true);
        bildir(mobilMi()
          ? "Malzeme dolabı açıldı. Dolaba yaklaşıp Etkileşim butonuna dokun."
          : "Malzeme dolabı açıldı. Dolaba yaklaşıp [E] tuşuna bas.");
      }}],
    sahipPortresi()
  );
}

/* ---------------- Malzeme dolabı ---------------- */
let aktifKategori = "muayene";

function dolabiAc(){
  $("#dolapKatman").classList.remove("gizli");
  $("#ortu").classList.remove("gizli");
  Dunya.tuslariSifirla();
  dolapCiz();
}
function dolabiKapat(){
  $("#dolapKatman").classList.add("gizli");
  $("#ortu").classList.add("gizli");
  Dunya.tuslariSifirla();
  if (D.canta.length){
    Dunya.varlikAktif("kapi", true);
    $("#dunyaDurum").textContent = "Çanta hazır — çıkış kapısından çiftliğe git";
    bildir(mobilMi()
      ? "Çıkış kapısı açıldı. Kapıya yaklaşıp Etkileşim butonuna dokun."
      : "Çıkış kapısı açıldı. Kapıya yaklaşıp [E] tuşuna bas.");
  }
}

function dolapCiz(){
  const sekmeler = $("#kategoriSekmeleri");
  sekmeler.innerHTML = "";
  KATEGORILER.forEach(k => {
    const b = el("button", "sekme" + (k.id === aktifKategori ? " aktif" : ""), k.ad);
    b.addEventListener("click", () => { aktifKategori = k.id; dolapCiz(); });
    sekmeler.appendChild(b);
  });

  const raf = $("#dolapRaf");
  raf.innerHTML = "";
  ESYALAR.filter(e => e.kat === aktifKategori).forEach(e => {
    const secili = D.canta.includes(e.id);
    const b = el("button", "esya" + (secili ? " secili" : ""));
    const i = el("span", "ikon"); maskeUygula(i, e.ikon);
    b.appendChild(i);
    b.appendChild(el("span", "esya-ad", e.ad));
    b.appendChild(el("span", "esya-acik", e.aciklama));
    b.addEventListener("click", () => esyaDegistir(e.id));
    raf.appendChild(b);
  });
  cantaCiz();
}

function esyaDegistir(id){
  const i = D.canta.indexOf(id);
  if (i >= 0){ D.canta.splice(i, 1); }
  else{
    if (D.canta.length >= CANTA_KAPASITE){
      bildir(`Çantan dolu (en fazla ${CANTA_KAPASITE} malzeme).`, "uyari");
      return;
    }
    D.canta.push(id);
  }
  dolapCiz();
}

function cantaCiz(){
  $("#cantaSayac").textContent = `${D.canta.length}/${CANTA_KAPASITE}`;
  const liste = $("#cantaListe");
  liste.innerHTML = "";
  if (!D.canta.length) liste.appendChild(el("li", "canta-bos", "Çanta boş."));
  D.canta.forEach(id => {
    const e = ESYA_HARITA[id];
    const li = el("li");
    const i = el("span", "ikon"); maskeUygula(i, e.ikon);
    li.appendChild(i);
    li.appendChild(el("span", "", e.ad));
    const sil = el("button", "", "×");
    sil.title = "Çantadan çıkar";
    sil.addEventListener("click", (ev) => { ev.stopPropagation(); esyaDegistir(id); });
    li.appendChild(sil);
    liste.appendChild(li);
  });
  $("#btnCantayiKapat").disabled = D.canta.length === 0;
}

/* ---------------- Çiftlik ---------------- */
function ciftligeGit(){
  if (!D.canta.length){ bildir("Önce çantana malzeme al.", "uyari"); return; }
  sureHarca(SURE_YOL);
  Ses.cal("kapi", 0.4);
  ciftligeGir();
}

function ciftligeGir(){
  const v = D.vaka;
  Dunya.sahneAyarla("ciftlik", {
    sahipAd: v.sahipAd,
    sahipCinsiyet: KADIN_SAHIPLER.includes(v.sahipAd) ? "kadin" : "erkek",
    hayvanAd: v.hayvanAd,
    tur: v.tur,
    hayvanIkon: v.hayvanIkon
  });
  $("#dunyaRozet").textContent = "ÇİFTLİK";
  $("#dunyaDurum").textContent = `${v.sahipAd} seni bekliyor — Hasta: ${v.hayvanAd}`;
  ["#btnDefter","#btnCanta2","#btnTeshisEkrani"].forEach(s => $(s).classList.remove("gizli"));
  sahneAc("sahneDunya");
  sureYaz();
  Ses.cal("horoz", 0.22, 2500);
}

/* ---- Anamnez ---- */
function anamnezAc(){
  const v = D.vaka;
  const gecmis = D.anamnezKayit.map(k =>
      `<div class="replik soru">— ${k.s}</div><div class="replik">${k.c}</div>`).join("")
    || `<div class="replik soru">Hasta sahibine sormak istediğin soruyu aşağıdan seç.</div>`;

  const secenekler = v.anamnez.map((q, i) => ({
    etiket: `${q.s}<span class="sure-etiket">${SURE_SORU} dk</span>`,
    pasif: D.sorulan.includes(i),
    islev(){
      if (D.sorulan.includes(i)) return;
      D.sorulan.push(i);
      D.anamnezKayit.push({ s:q.s, c:q.c });
      sureHarca(SURE_SORU);
      anamnezAc();
    }
  }));
  secenekler.push({ etiket:"◀ Konuşmayı bitir", islev: diyalogKapat });

  diyalogAc(v.sahipAd, "ch_farmer", gecmis, secenekler, sahipPortresi());
  const m = $("#diyalogMetin");
  m.scrollTop = m.scrollHeight;
}

/* ---- Hayvan ---- */
function hayvanaTikla(){
  const v = D.vaka;
  Ses.cal(v.ses, 0.5, 4000);

  if (!D.hayvanGorduMu){
    D.hayvanGorduMu = true;
    diyalogAc(v.hayvanAd, v.hayvanIkon,
      `<div class="replik">${v.hayvanTanim}</div>`,
      [{ etiket:"Muayeneye başla", islev(){ diyalogKapat(); muayeneAc(); } },
       { etiket:"◀ Geri dön", islev: diyalogKapat }],
      hayvanPortresi(), true);
  } else {
    muayeneAc();
  }
}

/* =========================================================
   MUAYENE
   ========================================================= */
// Koordinatlar, kırpılmış hayvan profilinin genişlik ve yüksekliğine göredir.
// Genel durum ve çevreyle ilgili seçenekler görselin dışında gösterilir.
const MUAYENE_KONUMLARI = {
  inek: { bas:[.81,.23], agiz:[.86,.41], boyun:[.66,.38], solKarin:[.31,.34], sagKarin:[.47,.53], meme:[.24,.64], ayak:[.60,.91], diski:[.08,.40], idrar:[.13,.56] },
  buzagi:{ bas:[.80,.20], agiz:[.88,.35], boyun:[.64,.35], solKarin:[.30,.32], sagKarin:[.46,.49], meme:[.29,.61], ayak:[.50,.91], diski:[.07,.37], idrar:[.14,.53] },
  koyun:{ bas:[.80,.22], agiz:[.86,.40], boyun:[.64,.37], solKarin:[.31,.33], sagKarin:[.47,.52], meme:[.25,.65], ayak:[.60,.91], diski:[.07,.40], idrar:[.12,.56] },
  keci: { bas:[.78,.24], agiz:[.84,.39], boyun:[.65,.41], solKarin:[.31,.39], sagKarin:[.47,.55], meme:[.30,.68], ayak:[.57,.91], diski:[.07,.43], idrar:[.13,.58] },
  tavuk:{ bas:[.83,.17], agiz:[.96,.25], kanat:[.43,.49], ayak:[.53,.91], karin:[.62,.65], diski:[.15,.55] }
};
let muayeneGorselBilgisi = null;

function muayeneGorselBoyutlandir(){
  const sahne = $("#hayvanSahne"), gorsel = $("#hayvanGorsel");
  const genislik = Math.min(sahne.clientWidth * .86, sahne.clientHeight * .86 * 4 / 3);
  gorsel.style.width = genislik + "px";
  gorsel.style.height = genislik * 3 / 4 + "px";
}

function muayeneAc(){
  sahneAc("sahneMuayene");
  const v = D.vaka;
  $("#muayeneDurum").textContent = `${v.hayvanAd} — bölge ve alet seçerek muayene et`;
  muayeneGorselBilgisi = Dunya.hayvanCiz($("#hayvanTuval"), v.tur, v.hayvanIkon);
  muayeneGorselBoyutlandir();
  requestAnimationFrame(() => { if (muayeneGorselBilgisi) muayeneGorselBoyutlandir(); });
  bolgeleriCiz();
  aletleriCiz();
  bulgulariCiz();
  sureYaz();
}

function bolgeleriCiz(){
  const kat = $("#bolgeKatman");
  const anahtar = $("#bolgeAnahtar");
  kat.innerHTML = "";
  anahtar.innerHTML = "";
  const bilgi = muayeneGorselBilgisi;
  if (!bilgi) return;
  const konumlar = MUAYENE_KONUMLARI[bilgi.tur];
  const disKonumlar = { genel:[.08,.08], kumes:[.08,.92], yumurta:[.92,.92] };
  BOLGELER[D.vaka.grup].forEach((b, i) => {
    const p = konumlar[b.id];
    const tuval = $("#hayvanTuval");
    const konum = p ? [(bilgi.x + p[0] * bilgi.genislik) / tuval.width, (bilgi.y + p[1] * bilgi.yukseklik) / tuval.height] : disKonumlar[b.id];
    const d = el("button", "bolge", String(i + 1));
    d.style.left = (konum[0] * 100) + "%";
    d.style.top  = (konum[1] * 100) + "%";
    d.title = b.ad;
    d.setAttribute("aria-label", b.ad);
    const aciklama = el("button", "", `${i + 1}. ${b.ad}`);
    if (D.muayeneler.some(m => m.startsWith(b.id + ":"))) {
      d.classList.add("incelendi");
      aciklama.classList.add("incelendi");
    }
    d.addEventListener("click", () => muayeneYap(b));
    aciklama.addEventListener("click", () => muayeneYap(b));
    kat.appendChild(d);
    anahtar.appendChild(aciklama);
  });
}

window.addEventListener("resize", () => {
  if (muayeneGorselBilgisi) muayeneGorselBoyutlandir();
});
window.addEventListener("orientationchange", () => {
  setTimeout(() => { if (muayeneGorselBilgisi) muayeneGorselBoyutlandir(); }, 150);
});

function aletleriCiz(){
  const liste = $("#aletListesi");
  liste.innerHTML = "";

  const aletler = [ELLE].concat(
    D.canta.map(id => ESYA_HARITA[id])
           .filter(e => (GECERLI_MUAYENE[e.id] || []).length > 0)
  );

  aletler.forEach(a => {
    const b = el("button", "alet" + (D.seciliAlet.id === a.id ? " secili" : ""));
    b.title = a.aciklama;
    const i = el("span", "ikon"); maskeUygula(i, a.ikon);
    b.appendChild(i);
    b.appendChild(el("span", "", a.ad));
    b.addEventListener("click", () => { D.seciliAlet = a; aletleriCiz(); seciliAletiCiz(); });
    liste.appendChild(b);
  });

  if (aletler.length === 1)
    liste.appendChild(el("div", "bulgu bos", "Çantanda muayenede kullanılabilecek bir alet yok."));
  seciliAletiCiz();
}

function seciliAletiCiz(){
  const a = D.seciliAlet;
  const k = $("#seciliAlet");
  k.innerHTML = "";
  const i = el("span", "ikon ikon-lg"); maskeUygula(i, a.ikon);
  k.appendChild(i);
  const t = el("div");
  t.appendChild(el("b", "", a.ad));
  t.appendChild(el("small", "", a.aciklama));
  k.appendChild(t);
}

function muayeneYap(bolge){
  const alet = D.seciliAlet;
  const anahtar = `${bolge.id}:${alet.id}`;

  if (D.muayeneler.includes(anahtar)){
    bildir("Bu muayeneyi zaten yaptın.", "uyari");
    return;
  }

  const gecerli = (GECERLI_MUAYENE[alet.id] || []).includes(bolge.id);
  if (!gecerli){
    sureHarca(SURE_GECERSIZ);
    bulguEkle(bolge.ad, alet.ad, "Bu bölgede bu aletle anlamlı bir muayene yapılamaz.", "gecersiz");
    return;
  }

  D.muayeneler.push(anahtar);
  sureHarca(SURE_MUAYENE);

  const metin = D.vaka.bulgular[anahtar];
  bulguEkle(bolge.ad, alet.ad,
            metin || "Kayda değer bir bulgu saptanmadı.", metin ? "" : "bos");
  bolgeleriCiz();
}

function bulguEkle(bolgeAd, aletAd, metin, tip){
  D.bulguKayit.push({ bolge:bolgeAd, alet:aletAd, metin, tip });
  bulgulariCiz();
}

function bulgulariCiz(){
  const k = $("#bulguAkisi");
  k.innerHTML = "";
  if (!D.bulguKayit.length){
    k.appendChild(el("div", "bulgu bos", "Henüz muayene yapılmadı."));
    return;
  }
  D.bulguKayit.slice().reverse().forEach(b => {
    const d = el("div", "bulgu" + (b.tip ? " " + b.tip : ""));
    d.appendChild(el("b", "", `${b.bolge} · ${b.alet}`));
    d.appendChild(document.createTextNode(b.metin));
    k.appendChild(d);
  });
}

/* =========================================================
   DEFTER
   ========================================================= */
function defterAc(){
  let h = "";
  h += `<div class="defter-bolum"><h4>Telefon Bildirimi</h4>
        <div class="defter-satir">${D.vaka.telefon}</div></div>`;

  h += `<div class="defter-bolum"><h4>Anamnez (${D.anamnezKayit.length} soru)</h4>`;
  h += D.anamnezKayit.length
    ? D.anamnezKayit.map(k =>
        `<div class="defter-satir"><span class="etiket">${k.s}</span>${k.c}</div>`).join("")
    : `<div class="defter-bos">Henüz soru sorulmadı.</div>`;
  h += `</div>`;

  const gercek = D.bulguKayit.filter(b => b.tip !== "gecersiz");
  h += `<div class="defter-bolum"><h4>Muayene Bulguları (${gercek.length})</h4>`;
  h += gercek.length
    ? gercek.map(b =>
        `<div class="defter-satir"><span class="etiket">${b.bolge} · ${b.alet}</span>${b.metin}</div>`).join("")
    : `<div class="defter-bos">Henüz muayene yapılmadı.</div>`;
  h += `</div>`;

  h += `<div class="defter-bolum"><h4>Çantadaki Malzemeler</h4>
        <div class="defter-satir">${
          D.canta.map(id => ESYA_HARITA[id].ad).join(" · ") || "—"
        }</div></div>`;

  modalAc("Saha Defteri", h);
}

/* =========================================================
   TEŞHİS
   ========================================================= */
function teshisAc(){
  sahneAc("sahneTeshis");
  const grup = TUR_BILGI[D.vaka.tur].teshisGrubu;
  const liste = $("#teshisListe");
  liste.innerHTML = "";

  TESHISLER[grup].forEach(t => {
    const b = el("button", "secenek" + (D.teshis === t.id ? " secili" : ""));
    b.appendChild(el("span", "kutu"));
    b.appendChild(el("span", "", t.ad));
    b.addEventListener("click", () => { D.teshis = t.id; teshisAc(); });
    liste.appendChild(b);
  });

  const secili = TESHISLER[grup].find(t => t.id === D.teshis);
  $("#teshisSecim").innerHTML = secili
    ? `Seçilen teşhis: <b>${secili.ad}</b>` : "Henüz teşhis seçmedin.";
  $("#btnTedaviyeGec").disabled = !D.teshis;
  sureYaz();
}

/* =========================================================
   TEDAVİ
   ========================================================= */
function tedaviAc(){
  sahneAc("sahneTedavi");
  const tur = TUR_BILGI[D.vaka.tur].tedaviTur;
  const liste = $("#tedaviListe");
  liste.innerHTML = "";

  const uygun = TEDAVILER.filter(t => t.tur === "hepsi" || t.tur === tur);
  const kullanilabilir = [], kilitli = [];
  uygun.forEach(t => {
    const eksik = t.gerek.filter(g => !D.canta.includes(g));
    (eksik.length ? kilitli : kullanilabilir).push({ t, eksik });
  });

  if (kullanilabilir.length){
    liste.appendChild(el("div", "grup-basligi", "Uygulayabileceğin işlemler"));
    kullanilabilir.forEach(({ t }) => liste.appendChild(tedaviKarti(t, [])));
  }
  if (kilitli.length){
    liste.appendChild(el("div", "grup-basligi",
      "Çantanda gerekli malzeme olmadığı için uygulanamaz"));
    kilitli.forEach(({ t, eksik }) => liste.appendChild(tedaviKarti(t, eksik)));
  }

  $("#tedaviSecim").innerHTML = `<b>${D.tedaviler.length}</b> işlem seçildi.`;
  $("#btnTedaviUygula").disabled = D.tedaviler.length === 0;
  sureYaz();
}

function tedaviKarti(t, eksik){
  const secili = D.tedaviler.includes(t.id);
  const b = el("button", "secenek" + (secili ? " secili" : "") + (eksik.length ? " kilitli" : ""));
  b.appendChild(el("span", "kutu"));
  const gov = el("div");
  gov.appendChild(document.createTextNode(t.ad));
  if (t.not) gov.appendChild(el("small", "", t.not));
  if (eksik.length)
    gov.appendChild(el("small", "", "Eksik: " + eksik.map(g => ESYA_HARITA[g].ad).join(", ")));
  b.appendChild(gov);

  if (!eksik.length){
    b.addEventListener("click", () => {
      const i = D.tedaviler.indexOf(t.id);
      if (i >= 0) D.tedaviler.splice(i, 1); else D.tedaviler.push(t.id);
      tedaviAc();
    });
  }
  return b;
}

/* =========================================================
   SONUÇ VE PUANLAMA
   ========================================================= */
function gerekliMalzemeler(v){
  const s = new Set();
  v.kritikBulgular.forEach(k => {
    const alet = k.split(":")[1];
    if (alet !== "elle") s.add(alet);
  });
  v.dogruTedavi.forEach(id => (TEDAVI_HARITA[id].gerek || []).forEach(g => s.add(g)));
  return Array.from(s);
}

function tedaviyiUygula(){
  const v = D.vaka;
  D.bitti = true;

  /* Malzeme: zorunlu %70, vakaya uygun ek %30 */
  const gerekli = gerekliMalzemeler(v);
  const getirilen = gerekli.filter(g => D.canta.includes(g));
  const zorunluOran = gerekli.length ? getirilen.length / gerekli.length : 1;

  const onerilen = (v.onerilenAletler || []).filter(a => !gerekli.includes(a));
  const onerilenGetirilen = onerilen.filter(a => D.canta.includes(a));
  const onerilenOran = onerilen.length ? onerilenGetirilen.length / onerilen.length : 1;
  const malzemeOran = zorunluOran * 0.7 + onerilenOran * 0.3;

  /* Anamnez */
  const kritikSorular = v.anamnez.map((q, i) => q.kritik ? i : -1).filter(i => i >= 0);
  const sorulanKritik = kritikSorular.filter(i => D.sorulan.includes(i));
  const anamnezOran = kritikSorular.length ? sorulanKritik.length / kritikSorular.length : 1;

  /* Muayene */
  const yapilanKritik = v.kritikBulgular.filter(k => D.muayeneler.includes(k));
  const muayeneOran = v.kritikBulgular.length ? yapilanKritik.length / v.kritikBulgular.length : 1;

  /* Teşhis */
  const teshisDogru = D.teshis === v.dogruTeshis;

  /* Tedavi */
  const dogruSecilen = D.tedaviler.filter(t => v.dogruTedavi.includes(t));
  const yanlisSecilen = D.tedaviler.filter(t => !v.dogruTedavi.includes(t));
  let tedaviOran = v.dogruTedavi.length ? dogruSecilen.length / v.dogruTedavi.length : 1;
  tedaviOran = Math.max(0, tedaviOran - yanlisSecilen.length * 0.15);

  const p = {
    malzeme: Math.round(malzemeOran * PUAN_AGIRLIK.malzeme),
    anamnez: Math.round(anamnezOran * PUAN_AGIRLIK.anamnez),
    muayene: Math.round(muayeneOran * PUAN_AGIRLIK.muayene),
    teshis:  teshisDogru ? PUAN_AGIRLIK.teshis : 0,
    tedavi:  Math.round(tedaviOran * PUAN_AGIRLIK.tedavi)
  };
  const sureBitti = D.sure === 0;
  let toplam = p.malzeme + p.anamnez + p.muayene + p.teshis + p.tedavi;
  if (sureBitti) toplam = Math.max(0, toplam - 15);

  let durum, basarili;
  if (teshisDogru && tedaviOran >= 0.6 && !sureBitti){
    durum = "Hayvan tedaviye olumlu yanıt verdi ve iyileşti."; basarili = true;
  } else if (teshisDogru && tedaviOran >= 0.3){
    durum = "Hayvanın durumu kısmen düzeldi, ancak tedavi yetersiz kaldı."; basarili = false;
  } else {
    durum = "Hayvanın durumu düzelmedi."; basarili = false;
  }

  sonucCiz({ p, toplam, durum, basarili, teshisDogru, sureBitti,
             dogruSecilen, yanlisSecilen,
             getirilen: getirilen.length, gerekliSayi: gerekli.length,
             onerilenGetirilen: onerilenGetirilen.length, onerilenSayi: onerilen.length,
             sorulanKritik: sorulanKritik.length, kritikSoruSayi: kritikSorular.length,
             yapilanKritik: yapilanKritik.length, kritikMuayeneSayi: v.kritikBulgular.length });
}

function harfNotu(p){
  if (p >= 90) return "AA";
  if (p >= 80) return "BA";
  if (p >= 70) return "BB";
  if (p >= 60) return "CB";
  if (p >= 50) return "CC";
  if (p >= 40) return "DC";
  return "FF";
}

function puanAciklamasi(r){
  const v = D.vaka;
  const isimler = ids => ids.map(id => (ESYA_HARITA[id] || {ad:id}).ad).join(", ") || "Yok";
  const bolgeAdi = id => (BOLGELER[v.grup].find(b => b.id === id) || {ad:id}).ad;
  const muayeneAdi = anahtar => {
    const [bolge, alet] = anahtar.split(":");
    return bolgeAdi(bolge) + " / " + (alet === "elle" ? ELLE.ad : (ESYA_HARITA[alet] || {ad:alet}).ad);
  };
  const eksikGerekli = gerekliMalzemeler(v).filter(id => !D.canta.includes(id));
  const ek = (v.onerilenAletler || []).filter(id => !gerekliMalzemeler(v).includes(id) && !D.canta.includes(id));
  const eksikSoru = v.anamnez.filter((q,i) => q.kritik && !D.sorulan.includes(i)).map(q => q.s);
  const eksikMuayene = v.kritikBulgular.filter(k => !D.muayeneler.includes(k)).map(muayeneAdi);
  const teshisler = TESHISLER[TUR_BILGI[v.tur].teshisGrubu];
  const beklenenTeshis = (teshisler.find(t => t.id === v.dogruTeshis) || {ad:v.dogruTeshis}).ad;
  const eksikTedavi = v.dogruTedavi.filter(id => !D.tedaviler.includes(id));
  const tedaviIsimleri = ids => ids.map(id => (TEDAVI_HARITA[id] || {ad:id}).ad).join(", ") || "Yok";
  const yanlisMuayene = D.bulguKayit.filter(b => b.tip === "gecersiz").map(b => b.bolge + " / " + b.alet);
  const kesinti = key => PUAN_AGIRLIK[key] - r.p[key];
  const ham = Object.values(r.p).reduce((a,b) => a+b, 0);
  return `PUAN KESİNTİLERİ VE DEĞERLENDİRME
Malzeme: ${r.p.malzeme}/${PUAN_AGIRLIK.malzeme} (kesinti ${kesinti("malzeme")} puan). Eksik zorunlu: ${isimler(eksikGerekli)}. Alınmayan önerilen: ${isimler(ek)}.
Anamnez: ${r.p.anamnez}/${PUAN_AGIRLIK.anamnez} (kesinti ${kesinti("anamnez")} puan). Sorulmayan kritik sorular: ${eksikSoru.join(" | ") || "Yok"}.
Muayene: ${r.p.muayene}/${PUAN_AGIRLIK.muayene} (kesinti ${kesinti("muayene")} puan). Yapılmayan kritik muayeneler: ${eksikMuayene.join(" | ") || "Yok"}.
Geçersiz muayene denemeleri: ${yanlisMuayene.join(" | ") || "Yok"}. Bu denemeler işlem süresi harcar.
Teşhis: ${r.p.teshis}/${PUAN_AGIRLIK.teshis} (kesinti ${kesinti("teshis")} puan). Beklenen teşhis: ${beklenenTeshis}.
Tedavi: ${r.p.tedavi}/${PUAN_AGIRLIK.tedavi} (kesinti ${kesinti("tedavi")} puan). Eksik uygun işlemler: ${tedaviIsimleri(eksikTedavi)}. Gereksiz/yanlış seçilen işlemler: ${tedaviIsimleri(r.yanlisSecilen)}.
Süre cezası: ${ham - r.toplam} puan${r.sureBitti ? " (vaka bütçesi doldu)" : ""}. Bölüm puanları yuvarlandıktan sonra toplam hesaplanır.`;
}

function sonucCiz(r){
  sahneAc("sahneSonuc");
  Ses.cal(r.basarili ? "zil" : "kapi", 0.4, 3500);

  const v = D.vaka;
  const satir = (ad, puan, maks, alt) => `
    <li>
      <span class="k-ad">${ad}<br><small>${alt}</small></span>
      <span class="k-bar"><i style="width:${maks ? (puan / maks * 100) : 0}%"></i></span>
      <span class="k-puan">${puan}/${maks}</span>
    </li>`;

  const rapor =
`VAKA RAPORU
===========================================
Öğrenci         : ${ogrenci ? ogrenci.ad + " " + ogrenci.soyad : "-"}
Öğrenci No      : ${ogrenci ? ogrenci.no : "-"}
Tarih           : ${new Date().toLocaleString("tr-TR")}
-------------------------------------------
Hasta türü      : ${v.hayvanAd}
Hasta sahibi    : ${v.sahipAd}
Kalan vaka süresi : ${D.sure} dk
Kalan sınav süresi: ${Math.floor(sinavKalanSaniye()/60)} dk ${sinavKalanSaniye()%60} sn

ÇANTAYA ALINAN MALZEMELER
${D.canta.map(id => " - " + ESYA_HARITA[id].ad).join("\n") || " -"}

ALINAN ANAMNEZ
${D.anamnezKayit.map(k => ` S: ${k.s}\n C: ${k.c}`).join("\n\n") || " -"}

YAPILAN MUAYENELER VE BULGULAR
${D.bulguKayit.filter(b => b.tip !== "gecersiz")
   .map(b => ` [${b.bolge} / ${b.alet}] ${b.metin}`).join("\n") || " -"}

KONULAN TEŞHİS
 ${(TESHISLER[TUR_BILGI[v.tur].teshisGrubu].find(t => t.id === D.teshis) || {}).ad || "-"}

UYGULANAN TEDAVİ
${D.tedaviler.map(t => " - " + TEDAVI_HARITA[t].ad).join("\n") || " -"}

DEĞERLENDİRME
 Malzeme seçimi : ${r.p.malzeme}/${PUAN_AGIRLIK.malzeme}
 Anamnez        : ${r.p.anamnez}/${PUAN_AGIRLIK.anamnez}
 Muayene        : ${r.p.muayene}/${PUAN_AGIRLIK.muayene}
 Teşhis         : ${r.p.teshis}/${PUAN_AGIRLIK.teshis}
 Tedavi         : ${r.p.tedavi}/${PUAN_AGIRLIK.tedavi}
 TOPLAM         : ${r.toplam}/100  (${harfNotu(r.toplam)})
===========================================`;

  $("#sonucKart").innerHTML = `
    <div class="sonuc-kafa ${r.basarili ? "basarili" : "basarisiz"}">
      <span class="ikon ikon-xxl" data-ikon="${r.basarili ? "ui_trophy" : "ui_cross"}"></span>
      <h2>${r.basarili ? "Vaka Başarıyla Kapatıldı" : "Vaka Kapatıldı"}</h2>
      <p>${r.durum}${r.sureBitti ? " <br><b style='color:var(--kirmizi)'>Süre dolduğu için müdahale geç kaldı (−15 puan).</b>" : ""}</p>
    </div>

    <div class="puan-halka" style="--yuzde:${r.toplam}%">
      <span class="puan-sayi">${r.toplam}</span>
      <span class="puan-etiket">${harfNotu(r.toplam)}</span>
    </div>

    <ul class="karne">
      ${satir("Malzeme Seçimi", r.p.malzeme, PUAN_AGIRLIK.malzeme,
              `Zorunlu malzemenin ${r.getirilen}/${r.gerekliSayi}, vakaya uygun ek malzemenin ${r.onerilenGetirilen}/${r.onerilenSayi} tanesi çantandaydı`)}
      ${satir("Anamnez", r.p.anamnez, PUAN_AGIRLIK.anamnez,
              `Kritik soruların ${r.sorulanKritik}/${r.kritikSoruSayi} tanesi soruldu`)}
      ${satir("Muayene", r.p.muayene, PUAN_AGIRLIK.muayene,
              `Kritik muayenelerin ${r.yapilanKritik}/${r.kritikMuayeneSayi} tanesi yapıldı`)}
      ${satir("Teşhis", r.p.teshis, PUAN_AGIRLIK.teshis,
              r.teshisDogru ? "Teşhis doğru" : "Teşhis hatalı")}
      ${satir("Tedavi", r.p.tedavi, PUAN_AGIRLIK.tedavi,
              `${r.dogruSecilen.length} yerinde uygulama, ${r.yanlisSecilen.length} gereksiz uygulama`)}
    </ul>

    <h3 class="rapor-baslik">Vaka Raporu <small>(ödev teslimi için kopyalayabilirsin)</small></h3>
    <div class="rapor-kutu" id="raporKutu">${rapor.replace(/</g, "&lt;")}</div>

    <div class="gonderim" id="gonderimDurum"></div>

    <div class="sonuc-butonlar">
      <button class="btn" id="btnRaporKopyala">Raporu Kopyala</button>
      <button class="btn btn-birincil" id="btnYeniVaka">Yeni Vaka</button>
      <button class="btn" id="btnMenuyeDon">Ana Menü</button>
    </div>`;

  ikonlariBoya($("#sonucKart"));

  /* sınav süresi bittiyse yeni vakaya izin verilmez */
  const sureKaldi = sinavKalanSaniye() > 0;
  const btnYeni = $("#btnYeniVaka");
  btnYeni.disabled = !sureKaldi;
  if (!sureKaldi) btnYeni.title = "Sınav süresi doldu.";

  sonucGonder({
    ad:        ogrenci ? ogrenci.ad    : "",
    soyad:     ogrenci ? ogrenci.soyad : "",
    no:        ogrenci ? ogrenci.no    : "",
    onayZamani: ogrenci ? ogrenci.onayZamani : "",
    vakaId:    v.id,
    vakaAd:    v.hayvanAd + " — " + v.sahipAd,
    puanMalzeme: r.p.malzeme,
    puanAnamnez: r.p.anamnez,
    puanMuayene: r.p.muayene,
    puanTeshis:  r.p.teshis,
    puanTedavi:  r.p.tedavi,
    toplam:    r.toplam,
    harf:      harfNotu(r.toplam),
    teshisDogru: r.teshisDogru ? "Evet" : "Hayır",
    kalanButce:  D.sure,
    kalanSinavSn: sinavKalanSaniye(),
    sureBitti:   D.sinavSuresiDoldu ? "Sınav süresi doldu" : (r.sureBitti ? "Oyun içi bütçe bitti" : "Hayır"),
    rapor:     rapor + "\n\n" + puanAciklamasi(r)
  });

  $("#btnRaporKopyala").addEventListener("click", () => {
    const t = $("#raporKutu").innerText;
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(t)
        .then(() => bildir("Rapor panoya kopyalandı."))
        .catch(metniSec);
    } else metniSec();
    function metniSec(){
      const s = window.getSelection(), rg = document.createRange();
      rg.selectNodeContents($("#raporKutu"));
      s.removeAllRanges(); s.addRange(rg);
      bildir("Rapor seçildi, Ctrl+C ile kopyalayabilirsin.", "uyari");
    }
  });
  $("#btnYeniVaka").addEventListener("click", () => { yeniOyun(); klinigeGir(); });
  $("#btnMenuyeDon").addEventListener("click", () => { sahneAc("sahneMenu"); });
}

/* =========================================================
   YARDIM VE KAYNAK METİNLERİ
   ========================================================= */
const REHBER_ADIMLARI = [
  { baslik:"Hoş geldin", metin:`<p>Merhaba! Ben veteriner hekim rehberin. Bu oyunda bir veteriner sağlık teknikeri olarak ihbarı değerlendirip hasta hayvana yardım edeceksin.</p><p>Kontrolleri ve görev sırasını birlikte gözden geçirelim.</p>` },
  { baslik:"Kontroller", metin:`<p>Teknikeri <b>W, A, S, D</b> veya <b>ok tuşlarıyla</b> hareket ettir. Sahnede bir yere tıklarsan karakter oraya yürür.</p><p>Bir kişiye veya nesneye yaklaşınca <b>E</b>, <b>Boşluk</b> ya da <b>Enter</b> tuşuna bas. Mobilde sol alttaki <b>yön tuşlarıyla</b> yürüyüp yakındaki nesneler için sağ alttaki <b>Etkileşim</b> butonuna dokunabilirsin.</p>` },
  { baslik:"Klinikte hazırlık", metin:`<p>Önce çalan <b>telefona</b> gidip ihbarı dinle. Hayvanın türünü ve şikâyetini öğren.</p><p>Ardından açılan <b>malzeme dolabından</b> gerekli araç ve malzemeleri çantana seç. En fazla <b>${CANTA_KAPASITE} malzeme</b> taşıyabilirsin. Çantan hazır olunca çıkış kapısından çiftliğe git.</p>` },
  { baslik:"Çiftlikte görüşme", metin:`<p><b>Hasta sahibine</b> yaklaş ve sorular sorarak hayvanın geçmişini, beslenmesini ve belirtilerini öğren. Bu görüşmeye <b>anamnez</b> denir.</p><p>Daha sonra hasta hayvana yaklaş ve muayene ekranını aç. Öğrendiğin bilgileri <b>Defter</b> düğmesinden yeniden inceleyebilirsin.</p>` },
  { baslik:"Hayvanın muayenesi", metin:`<p>Önce sağdaki listeden bir <b>alet</b> seç; ardından hayvanın üzerindeki numaralı bölgeye veya altındaki bölge adına tıkla. <b>Elle Muayene</b> de kullanılabilir.</p><p>Bulguları sağdaki panelde ve Defter'de takip et. Her alet her bölgede anlamlı değildir; çantana almadığın aletleri kullanamazsın.</p>` },
  { baslik:"Teşhis ve tedavi", metin:`<p>Çiftlikte <b>Teşhis ve Tedavi</b> düğmesine bas. Topladığın bilgilere göre tek bir teşhis seç ve <b>Tedaviye Geç</b> düğmesini kullan.</p><p>Uygun işlemleri işaretle. Eksik malzeme gerektiren işlemler kullanılamaz. <b>Tedaviyi Uygula</b> dediğinde vaka sonuçlanır ve puanını görürsün.</p>` },
  { baslik:"Süre ve puanlama", metin:`<p><b>Sınav süresi</b> ${AYAR.sinavDakika} gerçek dakikadır; Göreve Başla ile başlar ve rehber açıkken de işlemeye devam eder. Bitince vaka sonuçlandırılır.</p><p>Her vaka için ayrıca <b>${BASLANGIC_SURE} dakikalık işlem bütçesi</b> vardır: yolculuk ${SURE_YOL}, her soru ${SURE_SORU}, her muayene ${SURE_MUAYENE} dakika harcar. Bütçe bitince puan düşer.</p><p>Toplam 100 puan; malzeme ${PUAN_AGIRLIK.malzeme}, anamnez ${PUAN_AGIRLIK.anamnez}, muayene ${PUAN_AGIRLIK.muayene}, teşhis ${PUAN_AGIRLIK.teshis} ve tedavi ${PUAN_AGIRLIK.tedavi} puandır. İhtiyaç duyarsan üstteki <b>Rehber</b> düğmesini kullanabilirsin.</p>` }
];

function rehberAc(adim = 0){
  const sayfa = REHBER_ADIMLARI[adim];
  modalAc("Oyun Rehberi", `<div class="rehber">
    <div class="rehber-karakter"><img src="assets/portraits/veteriner_rehber.png" alt="Gülümseyen veteriner hekim rehberi"></div>
    <div class="rehber-icerik"><div class="rehber-ust">VETERİNER HEKİM REHBERİN <span>${adim + 1} / ${REHBER_ADIMLARI.length}</span></div>
      <div class="rehber-konusma" aria-live="polite"><h3>${sayfa.baslik}</h3>${sayfa.metin}</div>
      <div class="rehber-dugmeler"><button type="button" class="btn" id="rehberGeri" ${adim === 0 ? "disabled" : ""}>Geri</button>
      <button type="button" class="btn btn-birincil" id="rehberIleri">${adim === REHBER_ADIMLARI.length - 1 ? "Bitir" : "İleri"}</button></div>
    </div></div>`);
  $("#rehberGeri").addEventListener("click", () => rehberAc(adim - 1));
  $("#rehberIleri").addEventListener("click", () => adim === REHBER_ADIMLARI.length - 1 ? modalKapat() : rehberAc(adim + 1));
}

const KAYNAK_METNI = `
<h3>Tıbbi İçerik</h3>
<p>Oyundaki tüm hastalık, belirti, tanı ve tedavi bilgileri
<b>“Çiftlik Hayvanlarında Beslenme Hastalıkları”</b> ders notlarından türetilmiştir.</p>

<h3>Karakterler</h3>
<p>Tekniker, inek, kadın çiftçi ve erkek çiftçi sprite'ları proje için ayrıca
üretilmiştir (48×48, 8 yönlü). Tekniker sekiz yönde de yürüyüş animasyonuna
sahiptir. Konuşma ekranındaki hasta sahibi ve hasta hayvan portreleri de
proje için üretilmiştir.</p>

<h3>Diğer Pixel Art</h3>
<ul>
  <li><b>Koyun ve tavuk</b> — “LPC style farm animals”, Daniel Eddeland, CC-BY 3.0 / GPL 2.0</li>
  <li><b>Kaplamalar ve harita nesneleri</b> — proje için üretildi (19 adet)</li>
  <li><b>Ekipman simgeleri</b> — proje için üretildi (56 adet)</li>
  <li><b>Arayüz simgeleri</b> — proje için üretildi (32 adet)</li>
</ul>

<h3>Sesler — Wikimedia Commons</h3>
<p>Telefon, inek, koyun, kuzu, keçi, tavuk, horoz, kapı, zil, adım ve sayfa sesleri;
kamu malı, CC0, CC BY ve CC BY-SA lisanslı kayıtlar.</p>

<p>Ayrıntılı liste için proje klasöründeki <code>KAYNAKLAR.md</code> dosyasına bakınız.</p>
`;

/* =========================================================
   OLAY BAĞLAMA
   ========================================================= */
function baglat(){
  ikonlariBoya(document);
  Dunya.kur($("#tuval"), $("#etkilesimIpucu"), etkilesim, {
    btn: $("#btnMobilEtkilesim"),
    yazi: $("#mobilEtkilesimYazi"),
    dpad: $("#mobilDpad")
  });
  Dunya.yukle();

  $("#girisSure").textContent = AYAR.sinavDakika;
  ["#ogrAd","#ogrSoyad","#ogrNo","#ogrOnay"].forEach(s =>
    $(s).addEventListener("input", girisDurumGuncelle));
  $("#ogrOnay").addEventListener("change", girisDurumGuncelle);
  $("#girisForm").addEventListener("submit", girisYap);

  $("#btnBasla").addEventListener("click", () => {
    if (!ogrenci) return;                       // giriş yapılmadan başlanamaz
    if (!sinavBitisZamani) sinavBaslat();       // sınav saati ilk vakada başlar
    if (sinavKalanSaniye() === 0){
      bildir("Sınav süresi doldu, yeni vaka başlatamazsın.", "hata");
      return;
    }
    yeniOyun(); klinigeGir();
  });
  $("#btnNasil").addEventListener("click", () => rehberAc());
  document.querySelectorAll("[data-rehber]").forEach(b => b.addEventListener("click", () => rehberAc()));
  $("#btnKaynaklar").addEventListener("click", () => modalAc("Kaynaklar ve Lisanslar", KAYNAK_METNI));
  $("#sesAcik").addEventListener("change", (e) => {
    Ses.acik = e.target.checked;
    if (!Ses.acik) Object.keys(Ses.onbellek).forEach(k => Ses.durdur(k));
  });

  $("#btnTeshisEkrani").addEventListener("click", teshisAc);
  $("#dolapKapat").addEventListener("click", dolabiKapat);
  $("#btnCantayiKapat").addEventListener("click", dolabiKapat);

  $("#btnMuayeneKapat").addEventListener("click", () => sahneAc("sahneDunya"));
  $("#btnTeshisGeri").addEventListener("click", () => sahneAc("sahneDunya"));
  $("#btnTedaviGeri").addEventListener("click", teshisAc);
  $("#btnTedaviyeGec").addEventListener("click", tedaviAc);
  $("#btnTedaviUygula").addEventListener("click", tedaviyiUygula);

  ["#btnDefter", "#btnDefter2", "#btnDefter3"].forEach(s => {
    const b = $(s); if (b) b.addEventListener("click", defterAc);
  });
  $("#btnCanta2").addEventListener("click", () => {
    modalAc("Çantandaki Malzemeler",
      D.canta.length
        ? "<ul>" + D.canta.map(id =>
            `<li><b>${ESYA_HARITA[id].ad}</b> — ${ESYA_HARITA[id].aciklama}</li>`).join("") + "</ul>"
        : "<p>Çantan boş.</p>");
  });

  $("#diyalogKapat").addEventListener("click", diyalogKapat);
  $("#modalKapat").addEventListener("click", modalKapat);
  $("#ortu").addEventListener("click", () => {
    if (!$("#dolapKatman").classList.contains("gizli")) return;   // dolap ortuye tiklayinca kapanmasin
    diyalogKapat(); modalKapat();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape"){
      diyalogKapat(); modalKapat();
      if (!$("#dolapKatman").classList.contains("gizli")) dolabiKapat();
    }
  });
}

if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", baglat);
else baglat();

})();
