/* =========================================================
   AYARLAR
   Dersi veren kişinin düzenleyeceği tek dosya budur.
   ========================================================= */
const AYAR = {

  /* Sınav süresi (gerçek dakika). Öğrenci "Göreve Başla" dediği an işlemeye
     başlar; süre bitince vaka otomatik kapanır ve sonuç kaydedilir. */
  sinavDakika: 30,

  /* Sonuçların yazılacağı Google Apps Script Web App adresi.
     Kurulum için GOOGLE-KAYIT-KURULUM.md dosyasına bakınız.
     Boş bırakılırsa oyun yine sorunsuz çalışır; sonuç kaydedilmez,
     öğrenci raporu ekrandan kopyalayıp elle teslim eder.

     Örnek:
     kayitAdresi: "https://script.google.com/macros/s/AKfy.../exec"  */
  kayitAdresi: "https://script.google.com/macros/s/AKfycbw1dnyZ-tUV5H-Smksqwshp0PNKx1elL6RzTPnwP_HisyOrwg4QlcpL1tw-RZy3vdhUJw/exec"
};
