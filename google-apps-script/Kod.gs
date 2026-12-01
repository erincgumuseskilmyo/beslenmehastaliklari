/* =========================================================
   ÇİFTLİK KLİNİĞİ — sınav sonucu kaydedici
   Google Apps Script Web App

   Her öğrenci için Drive'da AYRI dosya(lar) oluşturur:
     • Google E-Tablo  → puan tablosu (her deneme bir satır)
     • Google Doküman  → okunabilir vaka raporu (kararlar dâhil)

   Aynı öğrenci tekrar gönderirse yeni dosya açılmaz, mevcut
   dosyalara eklenir.

   Kurulum için GOOGLE-KAYIT-KURULUM.md dosyasına bakınız.
   ========================================================= */

/* ---------------- Ayarlar ---------------- */

/* Sonuç dosyalarının toplanacağı Drive klasörü. Yoksa oluşturulur. */
var KLASOR_ADI = "Çiftlik Kliniği — Sınav Sonuçları";
var KLASOR_ID = "1dVzNV_Rqs4vG9ttDZnHGAnpXpQMVVp4e";

/* Hangi dosya türleri üretilsin? İstemediğini false yap. */
var ETABLO_OLUSTUR  = true;   // puanları sütun sütun tutan e-tablo
var DOKUMAN_OLUSTUR = true;   // öğrencinin kararlarını okunur biçimde veren doküman
var WORD_OLUSTUR    = true;   // raporun Word (.docx) kopyasını Drive'a kaydet
var WORD_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

/* Her öğrencinin e-tablosundaki sütun başlıkları */
var BASLIKLAR = [
  "Gönderim Zamanı", "Ad", "Soyad", "Öğrenci No", "Beyan Onayı",
  "Vaka", "Malzeme", "Anamnez", "Muayene", "Teşhis", "Tedavi",
  "TOPLAM", "Harf Notu", "Teşhis Doğru mu",
  "Kalan Vaka Bütçesi (dk)", "Kalan Sınav Süresi (sn)", "Süre Durumu"
];

/* ---------------- Web App girişi ---------------- */

function doGet(e) {
  /* Durum sorgusu rapor veya öğrenci bilgisi içermez. */
  var cb = String((e && e.parameter && e.parameter.callback) || "callback")
             .replace(/[^A-Za-z0-9_$]/g, "");
  var sonuc;
  try {
    var id = String((e && e.parameter && e.parameter.id) || "");
    if (!/^[a-zA-Z0-9-]{10,80}$/.test(id)) throw new Error("geçersiz işlem kimliği");
    var kayit = CacheService.getScriptCache().get("sonuc_" + id);
    sonuc = kayit ? JSON.parse(kayit) : { bekliyor:true };
  } catch (hata) {
    sonuc = { ok: false, hata: String((hata && hata.message) || hata) };
  }
  return ContentService
    .createTextOutput(cb + "(" + JSON.stringify(sonuc) + ");")
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function doPost(e) {
  var id = "", sonuc;
  try {
    var paket = JSON.parse(e.postData.contents);
    id = String(paket.id || "");
    if (!/^[a-zA-Z0-9-]{10,80}$/.test(id)) throw new Error("geçersiz işlem kimliği");
    var onceki = CacheService.getScriptCache().get("sonuc_" + id);
    if (onceki) return ContentService.createTextOutput(onceki).setMimeType(ContentService.MimeType.JSON);
    kaydet_(paket.veri || {}, id);
    sonuc = {ok:true, word:WORD_OLUSTUR};
  } catch (hata) {
    sonuc = {ok:false, hata:String((hata && hata.message) || hata)};
  }
  if (id && /^[a-zA-Z0-9-]{10,80}$/.test(id))
    CacheService.getScriptCache().put("sonuc_" + id, JSON.stringify(sonuc), 21600);
  return ContentService.createTextOutput(JSON.stringify(sonuc)).setMimeType(ContentService.MimeType.JSON);
}

function kaydet_(v, islemId) {
  var ad    = temiz_(v.ad);
  var soyad = temiz_(v.soyad);
  var no    = temiz_(v.no);
  if (!ad || !soyad || !no) throw new Error("öğrenci bilgisi eksik");

  var kokAd = no + " - " + ad + " " + soyad;
  var uretilen = [];

  /* İki öğrenci aynı anda gönderirse aynı dosya iki kez oluşmasın */
  var kilit = LockService.getScriptLock();
  kilit.waitLock(30000);
  try {
    var klasor = KLASOR_ID ? DriveApp.getFolderById(KLASOR_ID) : klasorBul_(KLASOR_ADI);

    if (ETABLO_OLUSTUR) {
      etabloyaYaz_(klasor, kokAd + " (Notlar)", ad, soyad, no, v);
      uretilen.push("e-tablo");
    }
    if (DOKUMAN_OLUSTUR || WORD_OLUSTUR) {
      var dokumanId = dokumanaYaz_(klasor, kokAd + " (Rapor)", ad, soyad, no, v);
      uretilen.push("doküman");
      if (WORD_OLUSTUR) {
        wordOlustur_(klasor, dokumanId, kokAd, islemId || Utilities.getUuid());
        uretilen.push("Word");
      }
    }
    return { ok: true, dosya: kokAd, uretilen: uretilen.join(" + ") };
  } finally {
    kilit.releaseLock();
  }
}

/* ---------------- Google E-Tablo ---------------- */

function etabloyaYaz_(klasor, dosyaAdi, ad, soyad, no, v) {
  var ss = dosyaBulVeyaOlustur_(
    klasor, dosyaAdi, MimeType.GOOGLE_SHEETS,
    function () { return SpreadsheetApp.create(dosyaAdi).getId(); });
  ss = SpreadsheetApp.openById(ss);
  var sayfa = ss.getSheets()[0];

  if (sayfa.getLastRow() === 0) {
    sayfa.appendRow(BASLIKLAR);
    sayfa.getRange(1, 1, 1, BASLIKLAR.length).setFontWeight("bold");
    sayfa.setFrozenRows(1);
  }
  sayfa.appendRow([
    new Date(), ad, soyad, no, temiz_(v.onayZamani),
    temiz_(v.vakaAd), sayi_(v.puanMalzeme), sayi_(v.puanAnamnez),
    sayi_(v.puanMuayene), sayi_(v.puanTeshis), sayi_(v.puanTedavi),
    sayi_(v.toplam), temiz_(v.harf), temiz_(v.teshisDogru),
    sayi_(v.kalanButce), sayi_(v.kalanSinavSn), temiz_(v.sureBitti)
  ]);
  sayfa.autoResizeColumns(1, BASLIKLAR.length);
}

/* ---------------- Google Doküman ---------------- */

function dokumanaYaz_(klasor, dosyaAdi, ad, soyad, no, v) {
  var yeni = false;
  var id = dosyaBulVeyaOlustur_(
    klasor, dosyaAdi, MimeType.GOOGLE_DOCS,
    function () { yeni = true; return DocumentApp.create(dosyaAdi).getId(); });

  var doc  = DocumentApp.openById(id);
  var govde = doc.getBody();

  if (yeni) {
    govde.clear();
    govde.appendParagraph("Çiftlik Kliniği — Sınav Raporu")
         .setHeading(DocumentApp.ParagraphHeading.TITLE);
    govde.appendParagraph(ad + " " + soyad + "  ·  Öğrenci No: " + no)
         .setHeading(DocumentApp.ParagraphHeading.SUBTITLE);
  }

  var sira = govde.getNumChildren();
  govde.appendHorizontalRule();
  govde.appendParagraph(
      Utilities.formatDate(new Date(), Session.getScriptTimeZone(),
                           "dd.MM.yyyy HH:mm") + "  —  " + temiz_(v.vakaAd))
       .setHeading(DocumentApp.ParagraphHeading.HEADING1);

  /* Puan tablosu */
  var tablo = govde.appendTable([
    ["Bölüm", "Puan"],
    ["Malzeme seçimi", sayi_(v.puanMalzeme) + " / 15"],
    ["Anamnez",        sayi_(v.puanAnamnez) + " / 15"],
    ["Muayene",        sayi_(v.puanMuayene) + " / 20"],
    ["Teşhis",         sayi_(v.puanTeshis)  + " / 30"],
    ["Tedavi",         sayi_(v.puanTedavi)  + " / 20"],
    ["TOPLAM",         sayi_(v.toplam) + " / 100  (" + temiz_(v.harf) + ")"]
  ]);
  tablo.getRow(0).editAsText().setBold(true);
  tablo.getRow(6).editAsText().setBold(true);

  govde.appendParagraph("Teşhis doğru mu: " + temiz_(v.teshisDogru) +
                        "   ·   Süre durumu: " + temiz_(v.sureBitti));

  /* Öğrencinin kararları — oyunun ürettiği tam rapor metni */
  govde.appendParagraph("Öğrencinin kararları")
       .setHeading(DocumentApp.ParagraphHeading.HEADING2);
  var satirlar = String(v.rapor || "(rapor yok)").split("\n");
  for (var i = 0; i < satirlar.length; i++) {
    var p = govde.appendParagraph(satirlar[i] || " ");
    p.editAsText().setFontFamily("Courier New").setFontSize(9);
    p.setSpacingBefore(0).setSpacingAfter(0);
  }
  doc.saveAndClose();
  return id;
}

function wordOlustur_(klasor, dokumanId, kokAd, islemId) {
  var adres = "https://www.googleapis.com/drive/v3/files/" + encodeURIComponent(dokumanId) +
    "/export?mimeType=" + encodeURIComponent(WORD_MIME);
  var yanit = UrlFetchApp.fetch(adres, {
    headers: {Authorization:"Bearer " + ScriptApp.getOAuthToken()},
    muteHttpExceptions:true
  });
  if (yanit.getResponseCode() !== 200)
    throw new Error("Word raporu oluşturulamadı (HTTP " + yanit.getResponseCode() + ")");
  var tarih = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH-mm-ss");
  var dosyaAdi = kokAd + " - " + tarih + " - " + islemId.slice(0, 8) + ".docx";
  klasor.createFile(yanit.getBlob().setName(dosyaAdi).setContentType(WORD_MIME));
}

/* ---------------- Drive yardımcıları ---------------- */

function klasorBul_(adi) {
  var it = DriveApp.getFoldersByName(adi);
  return it.hasNext() ? it.next() : DriveApp.createFolder(adi);
}

/* Klasörde verilen ad ve türde dosya arar; yoksa olustur() ile üretip
   klasöre taşır. Her iki durumda da dosya kimliğini döndürür. */
function dosyaBulVeyaOlustur_(klasor, dosyaAdi, tur, olustur) {
  var it = klasor.getFilesByName(dosyaAdi);
  while (it.hasNext()) {
    var f = it.next();
    if (f.getMimeType() === tur) return f.getId();
  }
  var id = olustur();
  var dosya = DriveApp.getFileById(id);
  klasor.addFile(dosya);
  DriveApp.getRootFolder().removeFile(dosya);   // kök dizinden kaldır
  return id;
}

function temiz_(x) {
  return String(x === undefined || x === null ? "" : x).slice(0, 5000);
}
function sayi_(x) {
  var n = Number(x);
  return isNaN(n) ? "" : n;
}

/* Kurulumu denemek için: Apps Script düzenleyicisinde bu fonksiyonu çalıştır.
   Klasörde örnek bir öğrenci için e-tablo ve doküman oluşmalı. */
function denemeKaydi() {
  Logger.log(kaydet_({
    ad: "Deneme", soyad: "Öğrenci", no: "000000000",
    onayZamani: new Date().toISOString(),
    vakaAd: "İnek — Deneme vakası",
    puanMalzeme: 10, puanAnamnez: 12, puanMuayene: 15,
    puanTeshis: 30, puanTedavi: 18, toplam: 85, harf: "BA",
    teshisDogru: "Evet", kalanButce: 9, kalanSinavSn: 640,
    sureBitti: "Hayır",
    rapor: "VAKA RAPORU\n===========\nBu bir kurulum denemesidir."
  }));
}
