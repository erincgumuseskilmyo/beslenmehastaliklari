/* =========================================================
   DÜNYA — Tepeden bakışlı gezilebilir pixel-art sahne motoru
   Klinik ve çiftlik sahnelerini canvas üzerinde çizer,
   teknikerin hareketini ve etkileşimleri yönetir.
   ========================================================= */

const Dunya = (function () {
"use strict";

/* ---------------- Ölçüler ---------------- */
const TB  = 48;                 // ekranda bir karo = 48 px
const DOKU_KARO = 4;            /* Zemin dokuları tek bir karoya sığdırılmaz;
                                   4x4 karoluk bloklar hâlinde döşenir. Böylece
                                   dokunun kendi piksel yapısı korunur ve her
                                   48 pikselde bir tekrar ettiği belli olmaz. */
const SUT = 20, SAT = 12;       // harita boyutu
const EN  = SUT * TB;           // 960
const BOY = SAT * TB;           // 576

const HIZ = 132;                // px/sn
const ETKILESIM_MESAFE = 86;    // px

/* ---------------- Zemin dokuları ve nesne görselleri ----------------
   Her doku ve her nesne kendi dosyasındadır; atlas kullanılmaz.
   Yükleme bittikten sonra hepsi hedef boyutunda birer tuvale
   önceden çizilir (onbellekKur), böylece her karede yeniden
   ölçekleme yapılmaz.                                              */
const DOKULAR = ["zemin_klinik", "zemin_ahsap", "duvar_tugla",
                 "duvar_supurgelik", "cim", "cim_varyant"];
const NESNELER = ["raf_ilac", "kitaplik", "muayene_masasi", "tezgah",
                  "saksi_kova", "tablo1", "tablo2", "kapi",
                  "veteriner_ilac_dolabi", "veteriner_sarf_dolabi", "ultrason_arabasi",
                  "ahir", "kutuk", "devrik_agac", "cali", "kaya"];

/* ---------------- Varlık görselleri ---------------- */
const GORSELLER = {
  tekniker:  "assets/sprites/tekniker.png",
  inek:      "assets/sprites/inek.png",
  sahipK:    "assets/sprites/sahip_kadin.png",
  sahipE:    "assets/sprites/sahip_erkek.png",
  koyun:     "assets/sprites/koyun.png",
  keci:      "assets/sprites/keci.png",
  tavuk:     "assets/sprites/tavuk.png"
};
GORSELLER.klinik_mikroskop = "assets/img/ekipman/mikroskop.png";
const MUAYENE_GORSELLERI = {
  inek:"assets/portraits/hayvan_inek.png", buzagi:"assets/portraits/hayvan_buzagi.png",
  koyun:"assets/portraits/hayvan_koyun.png", keci:"assets/portraits/hayvan_keci.png",
  tavuk:"assets/portraits/hayvan_tavuk.png"
};
Object.keys(MUAYENE_GORSELLERI).forEach(ad => GORSELLER["muayene_" + ad] = MUAYENE_GORSELLERI[ad]);
DOKULAR.forEach(a  => GORSELLER[a] = `assets/tiles/${a}.png`);
NESNELER.forEach(a => GORSELLER[a] = `assets/tiles/${a}.png`);

const img = {};
const dokuOnbellek  = {};   // ad -> 4x4 karoluk döşeme tuvali
const nesneOnbellek = {};   // ad -> hedef boyutunda çizilmiş tuval

/* ---------------- Yön düzeni ----------------
   Tüm sahnede yön 0..7 arası bir indekstir:
   0 güney, 1 güneydoğu, 2 doğu, 3 kuzeydoğu,
   4 kuzey, 5 kuzeybatı, 6 batı, 7 güneybatı            */
const YON_SAYISI = 8;
/* 8 yönün 4 satırlı (kuzey, batı, güney, doğu) sheet'lerdeki karşılığı */
const LPC4_SATIR = [2, 3, 3, 3, 0, 1, 1, 1];

function yon8Hesapla(dx, dy){
  const a = Math.atan2(dy, dx) * 180 / Math.PI;
  let i = Math.round((90 - a) / 45) % YON_SAYISI;
  if (i < 0) i += YON_SAYISI;
  return i;
}

/* ---------------- Sprite tanımları ----------------
   tip "yon8"     : tek satır, 8 yön (sütun = yön), animasyon yok
   tip "yon8anim" : satır = yön, sütun 0 duruş, 1..8 yürüyüş kareleri
   tip "lpc4"     : 4 satır (kuzey, batı, güney, doğu) x n kare
   ---------------------------------------------------- */
/* olcek : çizim ölçeği | ayak : karenin altındaki boş piksel (ayak hizası)
   yuk   : karakterin karedeki gerçek yüksekliği (etiket konumu için)
   profil: muayene ekranındaki yandan görünüm karesinin dolu alanı
           [x, y, genişlik, yükseklik] — önceden ölçülmüştür; böylece
           canvas piksellerini okumaya (getImageData) gerek kalmaz.
           file:// ile açıldığında yerel görseller tuvali "kirlettiği" için
           piksel okuma güvenlik hatası verirdi.
   profilKare   : muayenede kullanılacak karenin sütun indeksi
   profilAynala : muayene bölgeleri başı sağda varsayar; kare başı solda
                  gösteriyorsa yatay çevrilir                              */
const SPRITELAR = {
  tekniker: { kaynak:"tekniker", tip:"yon8anim", kare:64, sutun:9, olcek:2.0, ayak:10, yuk:44 },
  inek:     { kaynak:"inek",     tip:"yon8", kare:48,           olcek:2.0,  ayak:2,  yuk:40, profil:[1,5,45,41], profilKare:0, profilAynala:true },
  buzagi:   { kaynak:"inek",     tip:"yon8", kare:48,           olcek:1.45, ayak:2,  yuk:40, profil:[1,5,45,41], profilKare:0, profilAynala:true },
  sahipK:   { kaynak:"sahipK",   tip:"yon8", kare:48,           olcek:2.0,  ayak:1,  yuk:46 },
  sahipE:   { kaynak:"sahipE",   tip:"yon8", kare:48,           olcek:2.0,  ayak:1,  yuk:46 },
  koyun:    { kaynak:"koyun",    tip:"lpc4", kare:128, sutun:4, olcek:1.5,  ayak:44, yuk:38, profil:[42,44,49,38] },
  keci:     { kaynak:"keci",     tip:"yon8", kare:48,           olcek:1.5,  ayak:5,  yuk:39, profil:[6,6,36,36], profilKare:2, profilAynala:false },
  tavuk:    { kaynak:"tavuk",    tip:"lpc4", kare:32,  sutun:4, olcek:1.4,  ayak:4,  yuk:26, profil:[1,4,30,25] }
};

/* Tür → sprite eşlemesi (vaka türlerine göre).
   Küçükbaşta koyun/keçi ayrımı vakanın hayvanIkon alanından yapılır. */
const TUR_SPRITE = { inek:"inek", buzagi:"buzagi", kucukbas:"koyun", tavuk:"tavuk" };

function turSprite(tur, ikon){
  if (tur === "kucukbas" && ikon === "ch_goat") return "keci";
  return TUR_SPRITE[tur] || "inek";
}

/* ---------------- Karo sözlüğü ---------------- */
const TILE = {
  ".": { doku:"cim" },                          // çim
  ",": { doku:"cim_varyant" },                  // çim (çiçekli varyant)
  "z": { doku:"zemin_klinik" },                 // klinik zemini (açık seramik)
  "h": { doku:"zemin_ahsap" },                  // ahşap zemin
  "#": { doku:"duvar_tugla",      kati:true },  // krem tuğla duvar
  "T": { doku:"duvar_supurgelik", kati:true }   // koyu ahşap süpürgelik
};

/* ---------------- Haritalar ----------------
   Her satır tam olarak SUT karakter olmalıdır.
   ------------------------------------------- */
const KLINIK = {
  arka:"#1b1410",
  zemin:[
    "####################",
    "####################",
    "##TTTTTTTTTTTTTTTT##",
    "##zzzzzzzzzzzzzzzz##",
    "##zzzzzzzzzzzzzzzz##",
    "##zzzzzzzzzzzzzzzz##",
    "##zzzzzzzzzzzzzzzz##",
    "##zzzzzzzzzzzzzzzz##",
    "##zzzzzzzzzzzzzzzz##",
    "##zzzzzzzzzzzzzzzz##",
    "##zzzzzzzzzzzzzzzz##",
    "####################"
  ],
  /* nesneler: görsel adı + kapladığı karo (sw,sh) + konum (tx,ty).
     Görsel kutuya oranı bozulmadan, alta yaslanarak sığdırılır. */
  objeler:[
    { img:"veteriner_ilac_dolabi", sw:3, sh:3, tx:2,  ty:1,  kati:true }, // ilaç dolabı
    { img:"veteriner_sarf_dolabi", sw:3, sh:3, tx:15, ty:1, kati:true }, // sarf dolabı
    { img:"muayene_masasi", sw:3, sh:2, tx:8,  ty:5,  kati:true },  // muayene masası
    { img:"laboratuvar_masasi", sw:2, sh:2, tx:5, ty:7, kati:true }, // mikroskop masası
    { img:"tezgah",         sw:3, sh:2, tx:13, ty:7,  kati:true },  // tezgâh (telefon burada)
    { img:"ultrason_arabasi", sw:2, sh:2, tx:2, ty:8, kati:true }, // mobil ultrason
    { img:"tablo1",         sw:2, sh:1, tx:6,  ty:2 },              // duvar tablosu (anatomi)
    { img:"tablo1",         sw:2, sh:1, tx:11, ty:2 },              // veteriner anatomi tablosu
    { img:"kapi",           sw:2, sh:2, tx:9,  ty:10 }              // çıkış kapısı
  ],
  kapi:{ tx:9, ty:11, tw:2 }
};

const CIFTLIK = {
  arka:"#20301c",
  zemin:[
    "....................",
    "....................",
    "....................",
    "....................",
    ",..,....,.....,....,",
    "....................",
    "..,......,......,...",
    "....................",
    ",....,.......,.....,",
    "....................",
    "..,.......,......,..",
    "...................."
  ],
  objeler:[
    { img:"ahir",        sw:5, sh:5, tx:2,  ty:0, kati:true },  // ahır cephesi
    { img:"kutuk",       sw:1, sh:1, tx:6,  ty:9, kati:true },  // kütük
    { img:"kutuk",       sw:1, sh:1, tx:17, ty:9, kati:true },  // kütük
    { img:"kutuk",       sw:1, sh:1, tx:1,  ty:6, kati:true },  // kütük
    { img:"devrik_agac", sw:3, sh:2, tx:13, ty:1, kati:true },  // devrik ağaç
    { img:"cali",        sw:1, sh:1, tx:8,  ty:10 },            // çalı
    { img:"cali",        sw:1, sh:1, tx:18, ty:5  },            // çalı
    { img:"cali",        sw:1, sh:1, tx:0,  ty:9  },            // çalı
    { img:"kaya",        sw:2, sh:1, tx:10, ty:2, kati:true },  // kaya
    { img:"kaya",        sw:2, sh:1, tx:3,  ty:7, kati:true }   // kaya
  ]
};

/* ---------------- Durum ---------------- */
let cv, ctx;
let sahne = null;            // "klinik" | "ciftlik"
let harita = null;
let kati = null;             // katı hücre ızgarası
let varliklar = [];          // sahnedeki etkileşimli varlıklar
let oyuncu = null;
let tuslar = {};
let sonZaman = 0;
let calisiyor = false;
let yakinVarlik = null;
let adimSayaci = 0;
let hazir = false;
let etkilesimGeriCagirim = null;   // (varlikId) => void
let ipucuEl = null;
let mobilEtkilesimBtn = null, mobilEtkilesimYazi = null, mobilDpadEl = null;
let mobilYon = { yukari:false, asagi:false, sol:false, sag:false };

/* ---------------- Yükleme ---------------- */
function yukle(bitti){
  const anahtarlar = Object.keys(GORSELLER);
  let kalan = anahtarlar.length;
  anahtarlar.forEach(k => {
    const i = new Image();
    i.onload = i.onerror = () => {
      if (--kalan === 0){ onbellekKur(); hazir = true; bitti && bitti(); }
    };
    i.src = GORSELLER[k];
    img[k] = i;
  });
}

function tuval(en, boy){
  const c = document.createElement("canvas");
  c.width = en; c.height = boy;
  return c;
}

/* Her nesnenin kapladığı en büyük karo kutusu (objeler listesinden çıkarılır) */
function nesneKutulari(){
  const k = {};
  [KLINIK, CIFTLIK].forEach(h => (h.objeler || []).forEach(o => {
    const v = k[o.img];
    if (!v || o.sw * o.sh > v.sw * v.sh) k[o.img] = { sw:o.sw, sh:o.sh };
  }));
  return k;
}

/* Dokuları döşeme bloğuna, nesneleri hedef boyutuna önceden çizer. */
function onbellekKur(){
  const D = DOKU_KARO * TB;
  DOKULAR.forEach(ad => {
    const kaynak = img[ad];
    if (!kaynak || !kaynak.width) return;
    const c = tuval(D, D);
    c.getContext("2d").drawImage(kaynak, 0, 0, kaynak.width, kaynak.height, 0, 0, D, D);
    dokuOnbellek[ad] = c;
  });

  const kutu = nesneKutulari();
  NESNELER.forEach(ad => {
    const kaynak = img[ad];
    const kb = kutu[ad];
    if (!kaynak || !kaynak.width || !kb) return;
    /* Üretilen görsellerin saydam kenarlarını çizim sırasında kırp. */
    const kirpma = {
      veteriner_ilac_dolabi:[92, 6, 839, 1522],
      veteriner_sarf_dolabi:[74, 20, 877, 1500],
      ultrason_arabasi:[274, 37, 617, 1253]
    }[ad] || [0, 0, kaynak.width, kaynak.height];
    const [kx, ky, kw, kh] = kirpma;
    const o = Math.min(kb.sw * TB / kw, kb.sh * TB / kh);
    const en  = Math.max(1, Math.round(kw * o));
    const boy = Math.max(1, Math.round(kh * o));
    const c = tuval(en, boy);
    c.getContext("2d").drawImage(kaynak, kx, ky, kw, kh, 0, 0, en, boy);
    nesneOnbellek[ad] = c;
  });
}

/* ---------------- Kurulum ---------------- */
function kur(canvas, ipucuElemani, etkilesim, mobilKontrol){
  cv = canvas;
  cv.width = EN; cv.height = BOY;
  ctx = cv.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ipucuEl = ipucuElemani;
  etkilesimGeriCagirim = etkilesim;

  if (mobilKontrol){
    mobilEtkilesimBtn = mobilKontrol.btn || null;
    mobilEtkilesimYazi = mobilKontrol.yazi || null;
    mobilDpadEl = mobilKontrol.dpad || null;
    if (mobilEtkilesimBtn){
      mobilEtkilesimBtn.addEventListener("click", () => {
        if (calisiyor) etkilesimYap();
      });
    }
    if (mobilDpadEl) dpadBagla(mobilDpadEl);
  }

  addEventListener("keydown", tusBas);
  addEventListener("keyup", tusBirak);
  let baslangicNokta = null;
  cv.addEventListener("pointerdown", (ev) => {
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    baslangicNokta = { id: ev.pointerId, x: ev.clientX, y: ev.clientY };
  });
  cv.addEventListener("pointerup", (ev) => {
    if (ev.pointerType === "mouse" && ev.button !== 0) return;
    if (baslangicNokta && baslangicNokta.id === ev.pointerId){
      const mes = Math.hypot(ev.clientX - baslangicNokta.x, ev.clientY - baslangicNokta.y);
      baslangicNokta = null;
      if (mes < 28) tikla(ev);
    } else {
      tikla(ev);
    }
  });
  cv.addEventListener("pointercancel", () => { baslangicNokta = null; });
  addEventListener("blur", tuslariSifirla);
}

function mobilYonSifirla(){
  mobilYon = { yukari:false, asagi:false, sol:false, sag:false };
  if (mobilDpadEl) mobilDpadEl.querySelectorAll(".dpad-btn").forEach(b => b.classList.remove("basili"));
}

function tuslariSifirla(){
  tuslar = {};
  mobilYonSifirla();
}

function dpadBagla(dpad){
  let aktifId = null;
  function guncelle(ev){
    const r = dpad.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const dx = ev.clientX - cx, dy = ev.clientY - cy;
    const esik = Math.max(12, r.width * 0.14);
    mobilYon.sol    = dx < -esik;
    mobilYon.sag    = dx > esik;
    mobilYon.yukari = dy < -esik;
    mobilYon.asagi  = dy > esik;
    dpad.querySelectorAll("[data-yon]").forEach(b => {
      b.classList.toggle("basili", !!mobilYon[b.dataset.yon]);
    });
  }
  function birak(ev){
    if (aktifId !== null && ev.pointerId !== undefined && ev.pointerId !== aktifId) return;
    aktifId = null;
    mobilYonSifirla();
  }
  dpad.addEventListener("pointerdown", (ev) => {
    ev.preventDefault();
    aktifId = ev.pointerId;
    try{ dpad.setPointerCapture(ev.pointerId); }catch(e){}
    guncelle(ev);
  });
  dpad.addEventListener("pointermove", (ev) => {
    if (aktifId === ev.pointerId) guncelle(ev);
  });
  dpad.addEventListener("pointerup", birak);
  dpad.addEventListener("pointercancel", birak);
  dpad.addEventListener("lostpointercapture", () => { aktifId = null; mobilYonSifirla(); });
}

function tusBas(e){
  const k = e.key.toLowerCase();
  tuslar[k] = true;
  if (!calisiyor) return;
  if (k === "e" || k === " " || k === "enter"){
    e.preventDefault();
    etkilesimYap();
  }
  if (["arrowup","arrowdown","arrowleft","arrowright"," "].includes(e.key.toLowerCase()))
    e.preventDefault();
}
function tusBirak(e){ tuslar[e.key.toLowerCase()] = false; }

function tikla(ev){
  if (!calisiyor) return;
  const r = cv.getBoundingClientRect();
  const x = (ev.clientX - r.left) * (EN / r.width);
  const y = (ev.clientY - r.top)  * (BOY / r.height);
  /* tıklanan varlık etkileşimliyse ve yakınsak çalıştır, değilse oraya yürü */
  const v = varliklar.find(v => v.etkilesim && x >= v.x - v.w/2 && x <= v.x + v.w/2 &&
                                y >= v.y - v.h && y <= v.y + 8);
  if (v){
    if (mesafe(oyuncu, v) <= ETKILESIM_MESAFE) etkilesimGeriCagirim(v.id);
    else oyuncu.hedef = { x:v.x, y:v.y + 20 };
  } else {
    oyuncu.hedef = { x, y };
  }
}

/* ---------------- Sahne ---------------- */
function sahneAyarla(ad, opsiyon){
  sahne = ad;
  harita = (ad === "klinik") ? KLINIK : CIFTLIK;
  varliklar = [];
  katiOlustur();

  const b = opsiyon || {};
  if (ad === "klinik"){
    oyuncu = yeniOyuncu(10 * TB, 9.5 * TB);
    varlikEkle({ id:"telefon", x:14.5*TB, y:8.9*TB, w:120, h:56,
                 etiket:"Telefon", etkilesim:true });
    varlikEkle({ id:"dolap", x:3.5*TB, y:4.1*TB, w:150, h:64,
                 etiket:"Malzeme Dolabı", etkilesim:false });
    varlikEkle({ id:"kapi", x:10*TB, y:11.9*TB, w:96, h:52,
                 etiket:"Çıkış Kapısı", etkilesim:false });
  } else {
    oyuncu = yeniOyuncu(9 * TB, 10.5 * TB);
    varlikEkle({ id:"sahip", x:13*TB, y:6.6*TB, w:80, h:96,
                 etiket:b.sahipAd || "Hasta Sahibi", etkilesim:true,
                 sprite:(b.sahipCinsiyet === "kadin") ? "sahipK" : "sahipE", yon:0 });
    varlikEkle({ id:"hayvan", x:16.2*TB, y:8.4*TB, w:110, h:90,
                 etiket:b.hayvanAd || "Hasta Hayvan", etkilesim:true,
                 sprite:turSprite(b.tur, b.hayvanIkon), yon:0, hasta:true });
  }
  /* Sahne değişince önceki sahnenin yakın varlığı unutulmalı; yoksa
     yeni sahneye girer girmez [E] eski nesneyi tetikler. */
  yakinVarlik = null;
  ipucuGuncelle(null);
}

function yeniOyuncu(x, y){
  return { x, y, yon:0, kare:0, zaman:0, hareket:false, hedef:null };
}

function varlikEkle(v){
  v.w = v.w || 64; v.h = v.h || 64;
  varliklar.push(v);
}

function katiOlustur(){
  kati = [];
  for (let r = 0; r < SAT; r++){
    kati[r] = [];
    for (let c = 0; c < SUT; c++){
      const ch = harita.zemin[r][c];
      kati[r][c] = !!(TILE[ch] && TILE[ch].kati);
    }
  }
  (harita.objeler || []).forEach(o => {
    if (!o.kati) return;
    for (let r = 0; r < o.sh; r++)
      for (let c = 0; c < o.sw; c++){
        const y = o.ty + r, x = o.tx + c;
        if (kati[y] && x < SUT) kati[y][x] = true;
      }
  });
  /* kapı boşluğu geçilebilir olsun */
  if (harita.kapi){
    for (let i = 0; i < harita.kapi.tw; i++)
      if (kati[harita.kapi.ty]) kati[harita.kapi.ty][harita.kapi.tx + i] = false;
  }
}

/* ---------------- Döngü ----------------
   Normalde requestAnimationFrame kullanılır. Bazı ortamlarda (arka plandaki
   sekme, gömülü görüntüleyiciler) rAF hiç tetiklenmeyebildiği için düşük
   frekanslı bir zamanlayıcı yedek sürücü olarak çalışır. */
let sonKare = 0, bekci = null;

function adimAt(t){
  if (!calisiyor) return;
  const dt = Math.min(0.05, (t - sonZaman) / 1000);
  sonZaman = t;
  sonKare = t;
  guncelle(dt);
  ciz();
}

function dongu(t){
  if (!calisiyor) return;
  adimAt(t);
  requestAnimationFrame(dongu);
}

function basla(){
  if (calisiyor) return;
  calisiyor = true;
  sonZaman = performance.now();
  sonKare = sonZaman;
  requestAnimationFrame(dongu);
  if (!bekci){
    bekci = setInterval(() => {
      if (!calisiyor) return;
      const s = performance.now();
      if (s - sonKare > 34) adimAt(s);       // rAF susmuş, yedek sürücü devrede
    }, 16);
  }
}

function durdur(){ calisiyor = false; }

/* ---------------- Güncelleme ---------------- */
function guncelle(dt){
  if (!oyuncu) return;
  let dx = 0, dy = 0;

  if (tuslar["arrowleft"]  || tuslar["a"] || mobilYon.sol)    dx -= 1;
  if (tuslar["arrowright"] || tuslar["d"] || mobilYon.sag)    dx += 1;
  if (tuslar["arrowup"]    || tuslar["w"] || mobilYon.yukari) dy -= 1;
  if (tuslar["arrowdown"]  || tuslar["s"] || mobilYon.asagi)  dy += 1;

  if (dx || dy) oyuncu.hedef = null;          // klavye hedefi iptal eder

  if (!dx && !dy && oyuncu.hedef){
    const hx = oyuncu.hedef.x - oyuncu.x, hy = oyuncu.hedef.y - oyuncu.y;
    const u = Math.hypot(hx, hy);
    if (u < 6){ oyuncu.hedef = null; }
    else { dx = hx / u; dy = hy / u; }
  }

  const u = Math.hypot(dx, dy);
  oyuncu.hareket = u > 0.01;

  if (oyuncu.hareket){
    dx /= u; dy /= u;
    const ax = dx * HIZ * dt, ay = dy * HIZ * dt;
    if (!carpisma(oyuncu.x + ax, oyuncu.y)) oyuncu.x += ax;
    if (!carpisma(oyuncu.x, oyuncu.y + ay)) oyuncu.y += ay;

    oyuncu.yon = yon8Hesapla(dx, dy);

    oyuncu.zaman += dt;
    if (oyuncu.zaman > 0.085){
      oyuncu.zaman = 0;
      oyuncu.kare = (oyuncu.kare + 1) % 8;
      if (++adimSayaci % 4 === 0 && typeof Ses !== "undefined") Ses.cal("adim", 0.10, 400);
    }
  } else {
    oyuncu.kare = 0; oyuncu.zaman = 0;
  }

  /* en yakın etkileşimli varlık */
  let en = null, enU = ETKILESIM_MESAFE;
  varliklar.forEach(v => {
    if (!v.etkilesim) return;
    const m = mesafe(oyuncu, v);
    if (m < enU){ enU = m; en = v; }
  });
  if (en !== yakinVarlik){ yakinVarlik = en; ipucuGuncelle(en); }
}

function mesafe(a, b){ return Math.hypot(a.x - b.x, a.y - b.y); }

/* oyuncunun ayak kutusu ile çarpışma */
function carpisma(x, y){
  const yariEn = 15, ustOfset = 12;
  const noktalar = [
    [x - yariEn, y - ustOfset], [x + yariEn, y - ustOfset],
    [x - yariEn, y], [x + yariEn, y]
  ];
  for (const [px, py] of noktalar){
    if (px < 6 || px > EN - 6 || py < 6 || py > BOY - 6) return true;
    const c = Math.floor(px / TB), r = Math.floor(py / TB);
    if (!kati[r] || kati[r][c]) return true;
  }
  /* karakter varlıklarına da çarpma */
  for (const v of varliklar){
    if (!v.sprite) continue;
    if (Math.abs(x - v.x) < 34 && Math.abs(y - v.y) < 22) return true;
  }
  return false;
}

function etkilesimYap(){
  if (yakinVarlik && etkilesimGeriCagirim) etkilesimGeriCagirim(yakinVarlik.id);
}

function ipucuGuncelle(v){
  if (ipucuEl){
    if (v){
      ipucuEl.textContent = `[E] ${v.etiket}`;
      ipucuEl.classList.remove("gizli");
    } else {
      ipucuEl.classList.add("gizli");
    }
  }
  if (mobilEtkilesimBtn){
    mobilEtkilesimBtn.disabled = !v;
    if (mobilEtkilesimYazi) mobilEtkilesimYazi.textContent = v ? v.etiket : "Etkileşim";
  }
}

/* ---------------- Çizim ---------------- */
function ciz(){
  ctx.fillStyle = harita.arka;
  ctx.fillRect(0, 0, EN, BOY);

  /* zemin */
  for (let r = 0; r < SAT; r++){
    for (let c = 0; c < SUT; c++){
      const t = TILE[harita.zemin[r][c]];
      if (!t) continue;
      if (sahne === "klinik"){
        const x = c * TB, y = r * TB;
        if (t.doku === "zemin_klinik"){
          ctx.fillStyle = (r + c) % 2 ? "#d6d6c6" : "#e0e1d1";
          ctx.fillRect(x, y, TB, TB);
          ctx.strokeStyle = "#b8c0ac";
          ctx.lineWidth = 1;
          ctx.strokeRect(x + .5, y + .5, TB - 1, TB - 1);
        } else if (t.doku === "duvar_tugla"){
          ctx.fillStyle = "#c9c4aa";
          ctx.fillRect(x, y, TB, TB);
          ctx.strokeStyle = "#b3ae96";
          ctx.strokeRect(x + .5, y + .5, TB - 1, TB - 1);
        } else {
          ctx.fillStyle = "#6f755d";
          ctx.fillRect(x, y, TB, TB);
          ctx.fillStyle = "#91967b";
          ctx.fillRect(x, y + TB - 7, TB, 7);
        }
        continue;
      }
      const d = dokuOnbellek[t.doku];
      if (!d) continue;
      ctx.drawImage(d, (c % DOKU_KARO) * TB, (r % DOKU_KARO) * TB, TB, TB,
                       c * TB, r * TB, TB, TB);
    }
  }

  /* nesneler + varlıklar: y sırasına göre */
  const cizilecek = [];
  (harita.objeler || []).forEach(o => {
    cizilecek.push({ y:(o.ty + o.sh) * TB, ciz(){
      if (o.img === "laboratuvar_masasi"){
        laboratuvarMasasiCiz(o);
        return;
      }
      const n = nesneOnbellek[o.img];
      if (!n) return;
      /* kutunun altına yaslanmış, yatayda ortalanmış */
      ctx.drawImage(n, o.tx * TB + (o.sw * TB - n.width) / 2,
                       (o.ty + o.sh) * TB - n.height);
    }});
  });
  varliklar.forEach(v => {
    if (!v.sprite) return;
    cizilecek.push({ y:v.y, ciz(){ spriteCiz(v.sprite, v.x, v.y, v.yon || 0, 0, v.hasta); } });
  });
  if (oyuncu){
    cizilecek.push({ y:oyuncu.y, ciz(){
      spriteCiz("tekniker", oyuncu.x, oyuncu.y, oyuncu.yon,
                oyuncu.hareket ? oyuncu.kare + 1 : 0);
    }});
  }
  cizilecek.sort((a, b) => a.y - b.y).forEach(n => n.ciz());

  /* etkileşim işaretleri */
  varliklar.forEach(v => {
    if (!v.etkilesim) return;
    const yakin = v === yakinVarlik;
    isaretCiz(v, yakin);
  });
}

function laboratuvarMasasiCiz(o){
  const x = o.tx * TB, y = o.ty * TB;
  // Açık renkli, metal ayaklı bir laboratuvar tezgâhı.
  ctx.fillStyle = "#435b58";
  ctx.fillRect(x + 11, y + 48, 8, 42);
  ctx.fillRect(x + 77, y + 48, 8, 42);
  ctx.fillStyle = "#738d88";
  ctx.fillRect(x + 15, y + 55, 3, 32);
  ctx.fillRect(x + 81, y + 55, 3, 32);
  ctx.fillStyle = "#435b58";
  ctx.fillRect(x + 4, y + 38, 88, 20);
  ctx.fillStyle = "#d5e3dc";
  ctx.fillRect(x + 7, y + 39, 82, 11);
  ctx.fillStyle = "#93aca2";
  ctx.fillRect(x + 7, y + 50, 82, 5);
  const mikroskop = img.klinik_mikroskop;
  if (mikroskop && mikroskop.width) ctx.drawImage(mikroskop, x + 26, y + 2, 43, 43);
}

function spriteCiz(ad, x, y, yon, kare, sallan){
  const s = SPRITELAR[ad];
  if (!s) return;
  const kaynak = img[s.kaynak];
  if (!kaynak || !kaynak.width) return null;

  let sx = 0, sy = 0;
  const K = s.kare;
  const y8 = ((yon % YON_SAYISI) + YON_SAYISI) % YON_SAYISI;

  if (s.tip === "yon8anim"){          // satır = yön, sütun = kare
    sx = (kare % s.sutun) * K;
    sy = y8 * K;
  } else if (s.tip === "lpc4"){       // 4 satırlı sheet'e indirge
    sx = (kare % s.sutun) * K;
    sy = LPC4_SATIR[y8] * K;
  } else {                            // yon8: tek satır, sütun = yön
    sx = y8 * K;
    sy = 0;
  }

  const g = K * s.olcek;
  const bob = sallan ? Math.sin(performance.now() / 420) * 2 : 0;
  ctx.drawImage(kaynak, sx, sy, K, K,
                Math.round(x - g/2), Math.round(y - g + s.ayak * s.olcek + bob),
                Math.round(g), Math.round(g));
}

function isaretCiz(v, yakin){
  const zipla = Math.sin(performance.now()/300) * 3;
  /* sprite'lı varlıklarda etiket gerçek karakter boyuna göre yerleşsin */
  const s = v.sprite && SPRITELAR[v.sprite];
  const boy = s ? s.yuk * s.olcek : v.h;
  const tabanY = v.y - boy - 14 + zipla;

  ctx.save();
  ctx.font = "bold 15px 'Segoe UI', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  /* isim etiketi */
  const metin = v.etiket;
  const en = ctx.measureText(metin).width + 18;
  const yuk = 22;
  const ex = Math.round(v.x - en/2), ey = Math.round(tabanY - yuk);

  ctx.globalAlpha = yakin ? 1 : 0.72;
  ctx.fillStyle = "rgba(10,16,11,.88)";
  ctx.fillRect(ex, ey, en, yuk);
  ctx.strokeStyle = yakin ? "#ffd85e" : "rgba(190,214,178,.45)";
  ctx.lineWidth = 2;
  ctx.strokeRect(ex + 1, ey + 1, en - 2, yuk - 2);
  ctx.fillStyle = yakin ? "#ffd85e" : "#cfe0c4";
  ctx.fillText(metin, v.x, ey + yuk/2 + 1);

  /* aşağı bakan üçgen */
  ctx.beginPath();
  ctx.moveTo(v.x - 7, tabanY + 1); ctx.lineTo(v.x + 7, tabanY + 1);
  ctx.lineTo(v.x, tabanY + 11);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* ---------------- Muayene ekranındaki büyük hayvan ---------------- */
function hayvanCiz(canvas, tur, ikon){
  const ad = turSprite(tur, ikon);
  const kaynak = img["muayene_" + ad];
  canvas.width = 960; canvas.height = 720;
  const c = canvas.getContext("2d");
  c.imageSmoothingEnabled = true;
  c.imageSmoothingQuality = "high";
  c.clearRect(0, 0, canvas.width, canvas.height);
  if (!kaynak || !kaynak.width) return null;
  // Portrelerdeki altı piksellik saydam kenarı kırp, başı sağa çevir.
  const px = 6, py = 6, pg = kaynak.width - 12, py2 = kaynak.height - 12;
  const olc = Math.min(canvas.width * .78 / pg, canvas.height * .78 / py2);
  const hx = (canvas.width - pg * olc) / 2;
  const hy = (canvas.height - py2 * olc) / 2;
  const aynala = ["inek", "koyun", "tavuk"].includes(ad);

  c.save();
  if (aynala){
    c.translate(canvas.width, 0);
    c.scale(-1, 1);
    c.drawImage(kaynak, px, py, pg, py2,
                canvas.width - hx - pg * olc, hy, pg * olc, py2 * olc);
  } else {
    c.drawImage(kaynak, px, py, pg, py2,
                hx, hy, pg * olc, py2 * olc);
  }
  c.restore();
  return { x:hx, y:hy, genislik:pg * olc, yukseklik:py2 * olc, tur:ad };
}

/* ---------------- Dışa açılan arayüz ---------------- */
return {
  yukle, kur, sahneAyarla, basla, durdur, hayvanCiz,
  get hazir(){ return hazir; },
  varlikAktif(id, durum){
    const v = varliklar.find(v => v.id === id);
    if (v){ v.etkilesim = durum; if (!durum && yakinVarlik === v){ yakinVarlik = null; ipucuGuncelle(null); } }
  },
  varlikEtiket(id, etiket){
    const v = varliklar.find(v => v.id === id);
    if (v) v.etiket = etiket;
  },
  tuslariSifirla,
  /* hata ayıklama / test için anlık durum */
  durum(){
    return oyuncu ? {
      sahne, x:Math.round(oyuncu.x), y:Math.round(oyuncu.y),
      yon:oyuncu.yon, hareket:oyuncu.hareket,
      yakin: yakinVarlik ? yakinVarlik.id : null,
      varliklar: varliklar.map(v => ({ id:v.id, x:Math.round(v.x), y:Math.round(v.y), aktif:!!v.etkilesim })),
      gorseller: Object.keys(img).map(k => k + "=" + (img[k] && img[k].width ? img[k].width : 0))
    } : null;
  }
};

})();
