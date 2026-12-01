/* =========================================================
   VERİ: Vakalar
   Tüm klinik içerik "Çiftlik Hayvanlarında Beslenme Hastalıkları"
   ders notlarından türetilmiştir.

   bulgular anahtarı  : "bolgeId:aletId"   (alet yerine "elle" de olabilir)
   kritikBulgular     : puanlanan muayeneler
   ========================================================= */

const VAKALAR = [

/* =====================================================================
   1 — BUZAĞI / Ozmotik (beslenme kaynaklı) ishal
   ===================================================================== */
{
  id:"buzagi_ozmotik_ishal",
  tur:"buzagi", grup:"ruminant",
  hayvanAd:"Buzağı", hayvanIkon:"ch_cow", ses:"kuzu", sahne:"ahir",
  sahipAd:"Hasan Bey",
  telefon:"Alo, sayın tekniker? Ben Hasan, aşağı mahalledeki besiciyim. On günlük buzağım iki gündür sulu ishal yapıyor. Dün akşamdan beri de biberonu zor emiyor, ayakta zar zor duruyor. Bir an önce gelebilir misiniz?",
  hayvanTanim:"Yaklaşık 10 günlük, siyah-beyaz bir buzağı. Başı önde, kulakları düşük; kuru altlığın üzerinde duruyor ama ağırlığını zorlukla taşıyor. Arka bacaklarının iç yüzü dışkı ile bulaşık.",

  anamnez:[
    { s:"Doğum hangi koşullarda gerçekleşti?", c:"Ahırın içinde doğdu. Altlığı o gün değiştirememiştik, doğrusu pek temiz sayılmazdı." },
    { s:"İlk 24 saatte kolostrum aldı mı?", c:"Aldı. Doğar doğmaz annesini emdi, sonra da biz iki öğün ağız sütü verdik.", kritik:true },
    { s:"Hangi sütle besliyorsunuz? Yakın zamanda değişiklik oldu mu?", c:"Bir haftadır süt ikame yemi (mama) veriyoruz. Ondan önce artık süt veriyorduk, geçen hafta bir anda mamaya geçtik.", kritik:true },
    { s:"Mamayı nasıl hazırlıyorsunuz? Ölçü ve sıcaklık nedir?", c:"Ölçeğimiz yok, gözle koyuyoruz. Bazen sulu kalıyor. Su ılık olsun diye bakıyoruz ama termometreyle ölçmüyoruz.", kritik:true },
    { s:"Tek seferde ne kadar süt/mama içiriyorsunuz?", c:"Günde iki öğün. Bazen kova ağzına kadar dolu oluyor, iki litreyi geçtiği de oluyor.", kritik:true },
    { s:"Sürüde başka ishalli buzağı var mı?", c:"Yok, sadece bu. Diğer üç buzağı gayet iyi." },
    { s:"Dışkının rengi ve miktarı nasıl?", c:"Sarımsı ve çok sulu. Ama miktar olarak çok değil, öyle her yeri batırmıyor." },
    { s:"Emme refleksi nasıl?", c:"Dünden beri zayıfladı. Biberona ağzını dayıyor ama pek çekmiyor." },
    { s:"Ayrıca su veriyor musunuz? Ne zaman?", c:"Sütü içirir içirmez önüne su koyuyoruz." },
    { s:"Son günlerde taşıma, aşılama, boynuz köreltme gibi bir işlem oldu mu?", c:"Hayır, hiçbiri olmadı." },
    { s:"Buzağıya nişasta içeren bir yem verdiniz mi?", c:"Mamanın içinde ne var bilmem ama biz ayrıca bir şey vermedik." }
  ],

  bulgular:{
    "genel:elle":"Buzağı belirgin şekilde durgun. Boyun derisinden yapılan kıvrım testinde deri eski pozisyonunu ancak 2–5 saniyede alıyor.",
    "genel:vks_karti":"Kondisyon zayıflamış; kısa sürede belirgin canlı ağırlık kaybı olduğu anlaşılıyor.",
    "genel:termometre":"Rektal beden sıcaklığı 38,4 °C. Belirgin bir ateş yükselmesi yok.",
    "genel:yem_ornegi_kabi":"Mama kabında topaklanmış toz kalıntıları var; karışım dipte çökmüş, üstte yağ tabakası toplanmış.",
    "diski:termometre":"Rektal beden sıcaklığı 38,4 °C.",
    "bas:elle":"Gözler yaklaşık 4–6 mm çukura inmiş durumda. Burun ucu ve mukozalar kuru.",
    "bas:el_feneri":"Mukozalar soluk ve kuru; pupilla refleksi korunmuş, körlük bulgusu yok.",
    "agiz:elle":"Emme refleksi belirgin şekilde zayıflamış, ancak tamamen kaybolmamış.",
    "agiz:steteskop":"Solunum sesleri temiz; akciğerde patolojik ses yok.",
    "diski:elle":"Dışkı sulu ve sarımsı. Hacim olarak fazla değil, ancak su içeriği çok yüksek. Kan veya siyah renk yok, keskin bir kokusu da yok.",
    "diski:mikroskop":"Dışkıda sindirilememiş süt/mama artıkları göze çarpıyor. Belirgin bir etken bulgusu seçilemiyor.",
    "solKarin:steteskop":"Rumen hareketleri bu yaş için beklenen düzeyde, zayıf. Aşırı gaz sesi yok.",
    "solKarin:elle":"Sol açlık çukurunda gerginlik veya şişkinlik yok, rumen aşırı dolgun değil.",
    "sagKarin:elle":"Sağ karın bölgesinde ağrı belirtisi veya dolgunluk saptanmıyor.",
    "meme:elle":"Karın altında ödem veya gerginlik yok.",
    "ayak:elle":"Ekstremiteler soğuk hissediliyor; tırnaklarda patolojik bulgu yok.",
    "idrar:elle":"İdrar miktarı azalmış, rengi koyu."
  },
  kritikBulgular:["genel:elle","bas:elle","diski:elle","genel:termometre"],

  dogruTeshis:"ozmotik_ishal",
  dogruTedavi:["izotonik_iv","nabic_destek","sut_duzeni","kaolin_ver","oral_sivi"],
  onerilenAletler:["termometre","serum_seti","laktatli_ringer","sodyum_bikarbonat","kaolin_pektin","oral_elektrolit","drenc_sisesi","steteskop"]
},

/* =====================================================================
   2 — BUZAĞI / Ruminal timpani
   ===================================================================== */
{
  id:"buzagi_ruminal_timpani",
  tur:"buzagi", grup:"ruminant",
  hayvanAd:"Buzağı", hayvanIkon:"ch_cow", ses:"kuzu", sahne:"ahir",
  sahipAd:"Emine Hanım",
  telefon:"Merhaba, iki aylık buzağımın karnı sol tarafından davul gibi şişti. Sabahtan beri huzursuz, nefes almakta zorlanıyor gibi. Hemen bir gelin ne olur!",
  hayvanTanim:"Yaklaşık 2 aylık bir buzağı. Sol açlık çukuru belirgin şekilde kabarmış. Sık sık yatıp kalkıyor, arada karnına doğru tekme atıyor. Solunumu hızlanmış.",

  anamnez:[
    { s:"Sütü hangi düzende ve hangi sıcaklıkta veriyorsunuz?", c:"Sabah çok erken, akşam da geç veriyoruz; saatler pek tutmuyor. Bazen süt soğuk oluyor, ısıtmaya vakit bulamıyoruz.", kritik:true },
    { s:"Süt kovasını hangi yükseklikte tutuyorsunuz?", c:"Kovayı kulübenin tabanına koyuyoruz, yerden yüksekte değil.", kritik:true },
    { s:"Buzağı sütü isteyerek içiyor mu?", c:"Son zamanlarda isteksiz içiyor, yarısını bırakıyor.", kritik:true },
    { s:"Ne tür tane yem veriyorsunuz?", c:"Buğday ve arpa kırması veriyoruz, başlangıç yemi bitince ona geçtik.", kritik:true },
    { s:"Su devamlı önünde bulunuyor mu?", c:"Hayır, günde bir kez veriyoruz. Verince de tek seferde kovayı boşaltıyor.", kritik:true },
    { s:"Son zamanlarda stres yaratacak bir uygulama oldu mu?", c:"Geçen hafta boynuzunu körelttik, o günden beri biraz tuhaf." },
    { s:"Şikâyet ne zaman başladı?", c:"Sabah sütünü verdikten birkaç saat sonra karnı şişmeye başladı." },
    { s:"Kaba yem veriyor musunuz?", c:"Pek vermiyoruz, kesif yem daha iyi büyütür diye duyduk." },
    { s:"Dışkısı nasıl?", c:"Biraz yumuşak ama sulu sayılmaz." },
    { s:"Daha önce de böyle şişkinlik oldu mu?", c:"Birkaç kez hafif oldu, kendiliğinden geçti." }
  ],

  bulgular:{
    "genel:elle":"Buzağı huzursuz; ayakta duramıyor, sık sık yatıp kalkıyor. Zaman zaman karın bölgesine tekme atıyor ve diş gıcırdatıyor.",
    "genel:termometre":"Rektal beden sıcaklığı 38,7 °C, normal sınırlarda.",
    "genel:yem_ornegi_kabi":"Yemlikte ince kırılmış buğday ve arpa var; kaba yem hemen hemen hiç yok. Suluk kuru.",
    "solKarin:elle":"Sol açlık çukuru belirgin şekilde kabarmış ve gergin. Elle bastırıldığında gerilim hissediliyor.",
    "solKarin:perkusyon_cekici":"Sol açlık çukuruna vurulduğunda davul sesine benzer, tok olmayan bir ses alınıyor.",
    "solKarin:steteskop":"Rumen hareketleri yok denecek kadar azalmış; üst kesimde gaz birikimine ait sesler duyuluyor.",
    "solKarin:rumen_sondasi":"Sonda ilerletildiğinde bol miktarda gaz boşalıyor ve şişkinlik gözle görülür şekilde geriliyor. Gelen içerikte fermente süt kokusu var.",
    "solKarin:ph_metre":"Alınan rumen sıvısının pH'ı 5,6 civarında ölçülüyor.",
    "solKarin:trokar":"Trokar uygulandığında gaz hızla boşalıyor, hayvan belirgin şekilde rahatlıyor.",
    "solKarin:metal_dedektor":"Metal dedektörü herhangi bir sinyal vermiyor.",
    "agiz:steteskop":"Solunum yüzeysel ve hızlanmış; rumenin diyaframa yaptığı basınç solunumu güçleştiriyor.",
    "agiz:elle":"Yutak girişinde tıkanma yapan bir cisim ele gelmiyor.",
    "bas:elle":"Mukozalar hafif konjeste; gözlerde çukurlaşma yok.",
    "bas:el_feneri":"Pupilla refleksi normal, körlük bulgusu yok.",
    "sagKarin:elle":"Sağ karın bölgesinde belirgin bir dolgunluk yok.",
    "boyun:muayene_sopasi":"Sopa deneyinde inleme veya ağrı tepkisi alınmıyor.",
    "diski:elle":"Dışkı yumuşak kıvamda, kan yok.",
    "ayak:elle":"Tırnaklarda ısı artışı veya ağrı yok."
  },
  kritikBulgular:["solKarin:elle","solKarin:perkusyon_cekici","solKarin:steteskop","genel:elle"],

  dogruTeshis:"ruminal_timpani",
  dogruTedavi:["sonda_gaz","fermente_kes","oral_sivi","temiz_su","kaba_yem_artir"],
  onerilenAletler:["rumen_sondasi","trokar","steteskop","perkusyon_cekici","termometre","oral_elektrolit","kaba_yem_balyasi","ph_metre"]
},

/* =====================================================================
   3 — BUZAĞI / Abomazum ülseri
   ===================================================================== */
{
  id:"buzagi_abomazum_ulseri",
  tur:"buzagi", grup:"ruminant",
  hayvanAd:"Buzağı", hayvanIkon:"ch_cow", ses:"kuzu", sahne:"ahir",
  sahipAd:"Kadir Bey",
  telefon:"İyi günler. Bir aylık buzağımın dışkısı birkaç gündür kapkara, katran gibi. Kendisi de gittikçe soluklaşıyor, halsiz. Yem de pek yemiyor.",
  hayvanTanim:"Yaklaşık 1 aylık bir buzağı. Solgun, halsiz görünüyor. Kuyruk altı koyu renkli dışkı ile bulaşık. Duvara ve demirlere yalanma davranışı gösteriyor.",

  anamnez:[
    { s:"Ne tür kaba yem veriyorsunuz?", c:"Elimizde kalitesiz kuru ot ve saman var, onu veriyoruz. Başka bir şey bulamıyoruz.", kritik:true },
    { s:"Buzağıda kıl yalama gibi bir davranış gördünüz mü?", c:"Evet, sürekli kendini ve diğer buzağıları yalıyor. Duvarları da yalıyor.", kritik:true },
    { s:"Dışkının rengi tam olarak nasıl?", c:"Kapkara, katran gibi ve parlak. Kanlı gibi görünüyor ama kırmızı değil.", kritik:true },
    { s:"Buzağı kaç haftalık?", c:"Dört haftayı geçti." },
    { s:"Süt beslemesi nasıl gidiyor?", c:"Normal, günde iki öğün veriyoruz. Miktarı da abartmıyoruz." },
    { s:"İştahı nasıl?", c:"Gittikçe azaldı. Bugün hiç yemedi." },
    { s:"Başka kronik bir hastalığı var mı?", c:"Doğduğundan beri zayıf kaldı, hep geride oldu." },
    { s:"Sürüde başka aynı belirtiyi gösteren var mı?", c:"Yok, sadece bu." },
    { s:"Karnında şişkinlik veya sancı belirtisi var mı?", c:"Şişkinlik yok. Ara sıra inliyor ama sürekli değil." },
    { s:"Ateşi olduğunu düşündünüz mü?", c:"Elleyince sıcak gelmiyor." }
  ],

  bulgular:{
    "genel:elle":"Buzağı halsiz ve durgun. Kıl örtüsü donuk. Çevredeki cisimleri yalama davranışı (pika) dikkat çekiyor.",
    "genel:termometre":"Rektal beden sıcaklığı 38,6 °C, normal sınırlarda.",
    "genel:vks_karti":"Kondisyon düşük; yaşıtlarına göre belirgin şekilde geri kalmış.",
    "genel:yem_ornegi_kabi":"Yemlikte kalitesiz, sap oranı yüksek kuru ot ve saman var.",
    "diski:elle":"Dışkı koyu siyah-kırmızı renkte, katran kıvamında (melena). Miktarı az.",
    "diski:mikroskop":"Dışkıda sindirilmiş kan artıkları göze çarpıyor; parazit yumurtası görülmüyor.",
    "bas:elle":"Mukozalar belirgin şekilde solgun.",
    "bas:el_feneri":"Konjunktiva ve ağız mukozası soluk; anemik görünüm belirgin. Pupilla refleksi normal.",
    "boyun:steteskop":"Kalp frekansı artmış (taşikardi), ritim düzenli.",
    "sagKarin:elle":"Sağ kostal arkın gerisinde derin palpasyonda hafif ağrı tepkisi alınıyor.",
    "sagKarin:steteskop":"Belirgin bir ping sesi alınmıyor.",
    "solKarin:elle":"Sol açlık çukurunda şişkinlik veya gerginlik yok.",
    "solKarin:steteskop":"Rumen hareketleri azalmış.",
    "agiz:elle":"Ağız boşluğunda yara yok; emme refleksi zayıf.",
    "boyun:muayene_sopasi":"Sopa deneyinde belirgin ağrı tepkisi yok.",
    "ayak:elle":"Ayaklarda ısı artışı, ağrı veya topallık yok.",
    "idrar:elle":"İdrarda anormallik saptanmıyor."
  },
  kritikBulgular:["diski:elle","bas:elle","genel:elle","boyun:steteskop"],

  dogruTeshis:"abomazum_ulseri",
  dogruTedavi:["mgo_oral","kaolin_ver","kuru_ot_ver","antibiyotik_ver"],
  onerilenAletler:["termometre","steteskop","el_feneri","magnezyum_oksit","kaolin_pektin","kaliteli_kuru_ot","antibiyotik","enjektor","vks_karti"]
},

/* =====================================================================
   4 — İNEK / Süt humması (hipokalsemi)
   ===================================================================== */
{
  id:"inek_sut_hummasi",
  tur:"inek", grup:"ruminant",
  hayvanAd:"İnek", hayvanIkon:"ch_cow", ses:"inek", sahne:"ahir",
  sahipAd:"Mustafa Bey",
  telefon:"Sayın tekniker, en iyi süt ineğim dün gece doğum yaptı. Bu sabahtan beri titriyor, ayakta duramıyor. Şimdi de yattı, kalkamıyor. Yedinci buzağısıydı, çok süt verirdi. Ne olur çabuk gelin!",
  hayvanTanim:"Yüksek verimli, yaşlıca bir süt ineği. Sternal pozisyonda yatıyor, başını böğrüne doğru çevirmiş. Kulakları ve ayakları soğuk hissediliyor. Kaslarında gevşeklik dikkat çekiyor.",

  anamnez:[
    { s:"Doğum ne zaman gerçekleşti?", c:"Dün gece yarısı doğurdu. Yaklaşık on iki saat oldu.", kritik:true },
    { s:"Kaçıncı laktasyonu ve süt verimi ne kadar?", c:"Yedinci buzağısı. Geçen laktasyonda günde 35–38 litre veriyordu.", kritik:true },
    { s:"Kuru dönemde rasyonu neydi?", c:"Yonca ağırlıklı besledik, bir de kalsiyumlu mineral yem verdik ki doğumda sıkıntı olmasın diye.", kritik:true },
    { s:"Rasyonda potasyum, sodyum veya ham protein düzeyi yüksek miydi?", c:"Bilmiyorum ama karma yemi bol bol verdik, tuz da hep önündeydi." },
    { s:"Doğum sırasında yem tüketimi azaldı mı?", c:"Evet, son iki gündür pek yemiyordu." },
    { s:"Dışkılama ve idrar yapma var mı?", c:"Sabahtan beri hiç görmedim.", kritik:true },
    { s:"Titreme veya diş gıcırdatma gördünüz mü?", c:"Sabah baş ve ayaklarında titreme vardı, dilini de tuhaf tuhaf oynatıyordu.", kritik:true },
    { s:"Daha önce böyle bir şey yaşadınız mı?", c:"Geçen doğumunda da hafif olmuştu ama kendiliğinden düzelmişti." },
    { s:"Yem değişikliği veya mera değişimi oldu mu?", c:"Hayır, kışlık rasyonla devam ediyoruz." },
    { s:"Süt vermeye devam ediyor mu?", c:"Sabah sağmaya çalıştık, çok az geldi." },
    { s:"Ahırın zemini kaygan mı?", c:"Beton, biraz kaygan sayılır." }
  ],

  bulgular:{
    "genel:elle":"İnek sternal pozisyonda yatıyor, başını göğsü üzerine kıvırmış. Kaslar gevşek, uyarılara tepkisi azalmış. Ayağa kalkma çabası göstermiyor.",
    "genel:termometre":"Beden sıcaklığı 37,1 °C. Hipotermi mevcut.",
    "genel:vks_karti":"Vücut kondisyon skoru yüksek; doğum öncesi iyi beslenmiş bir hayvan.",
    "genel:yem_ornegi_kabi":"Kuru dönem rasyonunda kalsiyum bakımından zengin yonca ve mineral yem ağırlıkta.",
    "bas:elle":"Mermede ve göz çevresinde belirgin kuruma dikkat çekiyor.",
    "bas:el_feneri":"Pupilla refleksi belirgin şekilde azalmış.",
    "boyun:steteskop":"Kalp sesleri zayıf ve güçlükle duyuluyor; frekans artmış.",
    "agiz:elle":"Dilini oynatma ve diş gıcırdatma gözleniyor. Yutma refleksi zayıflamış.",
    "agiz:steteskop":"Solunum yüzeysel, akciğerde patolojik ses yok.",
    "solKarin:steteskop":"Rumen hareketleri durmuş.",
    "solKarin:elle":"Rumen hareketlerinin durmasına bağlı sekonder timpani gelişmeye başlamış; sol açlık çukuru hafif kabarık.",
    "solKarin:perkusyon_cekici":"Hafif timpanik ses alınıyor; belirgin metalik ping sesi yok.",
    "sagKarin:steteskop":"Ping sesi alınmıyor.",
    "sagKarin:elle":"Sağ karın bölgesinde ağrı veya dolgunluk yok.",
    "meme:elle":"Meme dolgun ancak sağımda çok az süt geliyor. Mastitis bulgusu yok.",
    "meme:keton_strip":"Sütte keton cisimcikleri saptanmıyor.",
    "idrar:keton_strip":"İdrarda keton cisimcikleri negatif.",
    "ayak:elle":"Ekstremiteler ve kulak uçları belirgin şekilde soğuk.",
    "diski:elle":"Rektumda dışkı miktarı azalmış; dışkılama gözlenmiyor.",
    "diski:rektal_eldiven":"Rektal muayenede rektum boşa yakın; abomazum veya rumen deplasmanına ait bulgu yok.",
    "boyun:muayene_sopasi":"Ağrı deneyleri negatif."
  },
  kritikBulgular:["genel:elle","genel:termometre","bas:elle","solKarin:steteskop","ayak:elle"],

  dogruTeshis:"sut_hummasi",
  dogruTedavi:["ca_iv","kafein_ver","mgo_oral"],
  onerilenAletler:["termometre","steteskop","kalsiyum_borogluconat","enjektor","el_feneri","kafein","magnezyum_oksit","rektal_eldiven"]
},

/* =====================================================================
   5 — İNEK / Ketozis (asetonemi)
   ===================================================================== */
{
  id:"inek_ketozis",
  tur:"inek", grup:"ruminant",
  hayvanAd:"İnek", hayvanIkon:"ch_cow", ses:"inek", sahne:"ahir",
  sahipAd:"Nuray Hanım",
  telefon:"Merhaba. Doğum yapalı bir ay oldu, ineğim gittikçe zayıflıyor. Sütü düştü, önce yemi yemez oldu, şimdi silajı bile yemiyor. Nefesinde tuhaf bir koku var, aseton gibi.",
  hayvanTanim:"Yüksek verimli bir süt ineği. Belirgin şekilde zayıflamış, kaburgaları sayılıyor. Kıl örtüsü kuru ve mat, kıllar dikleşmiş. Hareket etmeye isteksiz.",

  anamnez:[
    { s:"Doğum ne zaman oldu?", c:"Yaklaşık beş hafta önce doğurdu.", kritik:true },
    { s:"Süt verimi nasıl seyretti?", c:"Doğumdan sonra çok iyi başladı, günde 40 litreye çıktı. Son bir haftada hızla düştü.", kritik:true },
    { s:"İştah kaybı hangi sırayla gelişti?", c:"Önce karma yemi yemez oldu, sonra silajı, en son kuru otu da bıraktı.", kritik:true },
    { s:"Doğum öncesi kondisyonu nasıldı?", c:"Çok iyiydi, hatta biraz fazla yağlıydı diyebilirim.", kritik:true },
    { s:"Kuru dönemde nasıl beslediniz?", c:"Bol bol yem verdik, iyi beslensin istedik. Pek hareket de etmedi, hep bağlıydı." },
    { s:"Nefeste veya sütte koku fark ettiniz mi?", c:"Evet, nefesinde ve sütünde aseton gibi tatlımsı bir koku var.", kritik:true },
    { s:"Dışkısı nasıl?", c:"Kuru ve sert, miktarı az." },
    { s:"Ateşi var mı?", c:"Elleyince normal geliyor." },
    { s:"Mastitis, metritis gibi başka bir hastalığı oldu mu?", c:"Hayır, doğum temiz geçti, meme de sağlam." },
    { s:"Sendeleme, körlük ya da tuhaf davranış gördünüz mü?", c:"Bir kez duvara başını dayadı ama sonra geçti." },
    { s:"Kilo kaybı ne kadar hızlı oldu?", c:"Bir ayda gözle görülür şekilde eridi." }
  ],

  bulgular:{
    "genel:elle":"Hayvan depresif, hareketlerinde isteksiz. Kıl örtüsü kuru, mat ve kıllar dikleşmiş. Deri elastikiyeti azalmış.",
    "genel:termometre":"Beden sıcaklığı 38,6 °C; normal.",
    "genel:vks_karti":"Vücut kondisyon skoru belirgin şekilde düşmüş; doğum öncesi 3,5–4 düzeyinden hızla gerilemiş.",
    "genel:bhba_olcer":"Kanda BHBA düzeyi belirgin şekilde yüksek ölçülüyor.",
    "boyun:bhba_olcer":"Kandaki beta-hidroksi bütirik asit düzeyi yüksek.",
    "genel:yem_ornegi_kabi":"Yemlikte konsantre yem el değmemiş duruyor; silajın da çoğu kalmış.",
    "idrar:keton_strip":"İdrarda keton cisimcikleri belirgin şekilde pozitif.",
    "meme:keton_strip":"Sütte keton cisimcikleri pozitif.",
    "meme:elle":"Meme boşalmış, süt verimi belirgin şekilde azalmış. Mastitis bulgusu yok.",
    "agiz:elle":"Nefeste belirgin aseton kokusu alınıyor.",
    "agiz:steteskop":"Solunum frekansı normal, akciğer sesleri temiz.",
    "boyun:steteskop":"Kalp frekansı normal sınırlarda, ritim düzenli.",
    "solKarin:steteskop":"Rumen hareketleri azalmış ve zayıflamış.",
    "solKarin:elle":"Sol açlık çukurunda aşırı dolgunluk veya gerginlik yok.",
    "solKarin:perkusyon_cekici":"Metalik ping sesi alınmıyor.",
    "sagKarin:steteskop":"Sağ tarafta ping sesi alınmıyor.",
    "sagKarin:elle":"Sağ karın palpasyonunda dolgunluk saptanmıyor.",
    "boyun:muayene_sopasi":"Ağrı deneyleri negatif; sopa deneyinde inleme yok.",
    "bas:el_feneri":"Görme refleksleri korunmuş; kalıcı körlük bulgusu yok.",
    "bas:elle":"Baş bölgesinde anormallik yok.",
    "diski:elle":"Dışkı kuru ve sert, miktarı az.",
    "ayak:elle":"Ayaklarda laminitis bulgusu yok."
  },
  kritikBulgular:["idrar:keton_strip","genel:vks_karti","agiz:elle","genel:elle"],

  dogruTeshis:"ketozis",
  dogruTedavi:["dekstroz_iv","propilen_ver","deksa_ver","karnitin_ver"],
  onerilenAletler:["keton_strip","bhba_olcer","vks_karti","dekstroz","enjektor","propilen_glikol","deksametazon","l_karnitin","steteskop"]
},

/* =====================================================================
   6 — İNEK / Akut rumen asidozisi
   ===================================================================== */
{
  id:"inek_asidozis",
  tur:"inek", grup:"ruminant",
  hayvanAd:"İnek", hayvanIkon:"ch_cow", ses:"inek", sahne:"ahir",
  sahipAd:"Recep Bey",
  telefon:"Sayın tekniker, dün akşam yem deposunun kapısı açık kalmış. İnek gece boyunca arpa kırmasına dalmış. Sabah baktığımızda yem yemiyordu, şimdi de köpüklü ishal başladı. Ayakta zor duruyor.",
  hayvanTanim:"Orta yaşlı bir süt ineği. Yem tüketimi tamamen durmuş. Ayakta dururken ağırlığını sürekli değiştiriyor. Kuyruk altı ve arka bacaklar köpüklü, açık renkli dışkı ile bulaşık.",

  anamnez:[
    { s:"Son 24 saatte ne yedi?", c:"Depo kapısı açık kalmış, gece boyunca arpa kırmasına dalmış. Ne kadar yediğini bilmiyoruz ama epey.", kritik:true },
    { s:"Bu yeme alıştırma yapılmış mıydı?", c:"Hayır, normalde günde iki üç kilo veriyorduk. Bir anda karşısına çıktı.", kritik:true },
    { s:"Belirtiler ne zaman başladı?", c:"Sabah fark ettik, birkaç saat sonra da ishal başladı.", kritik:true },
    { s:"Dışkının görünümü nasıl?", c:"Köpüklü ve sulu, rengi de açıldı. Kokusu çok keskin.", kritik:true },
    { s:"Süt verimi ne durumda?", c:"Sabah sağımında yarı yarıya düştü." },
    { s:"Su içiyor mu?", c:"Pek içmiyor." },
    { s:"Ayaklarında bir sorun fark ettiniz mi?", c:"Sürekli ayak değiştiriyor, basmakta zorlanıyor gibi." },
    { s:"Rasyonda kaba yem oranı nedir?", c:"Kışın kuru ot azalınca kesif yemi artırmıştık." },
    { s:"Sürüde benzer durum olan başka hayvan var mı?", c:"Yok, sadece bu depoya girmiş." },
    { s:"Ateşi var mı?", c:"Bilmiyoruz, ölçmedik." }
  ],

  bulgular:{
    "genel:elle":"Hayvan durgun, yem tüketimi tamamen durmuş. Dehidrasyon bulguları başlamış: deri kıvrımı geç düzeliyor.",
    "genel:termometre":"Beden sıcaklığı 38,3 °C.",
    "genel:yem_ornegi_kabi":"Yem deposunda çok miktarda arpa kırması tüketilmiş; kaba yem neredeyse hiç yenmemiş.",
    "solKarin:ph_metre":"Alınan rumen sıvısının pH'ı 5,3 olarak ölçülüyor (normal 5,8–6,4).",
    "solKarin:rumen_sondasi":"Rumen içeriği sulu ve ekşi kokulu; bol miktarda sıvı geliyor.",
    "solKarin:steteskop":"Rumen hareketleri belirgin şekilde azalmış.",
    "solKarin:elle":"Rumen sıvı dolu kıvamda hissediliyor, aşırı gaz gerginliği yok.",
    "solKarin:perkusyon_cekici":"Hafif timpanik ses var, metalik ping sesi yok.",
    "solKarin:mikroskop":"Rumen sıvısında protozoon hareketliliği belirgin şekilde azalmış.",
    "diski:elle":"Dışkı köpüklü ve sulu, rengi açılmış, kokusu keskin.",
    "diski:mikroskop":"Dışkıda parçalanmamış yem taneleri ve hava kabarcıkları göze çarpıyor.",
    "ayak:elle":"Tırnaklarda ısı artışı ve ağrı var; hayvan sürekli ağırlık değiştiriyor. Laminitis bulguları başlamış.",
    "meme:elle":"Süt verimi belirgin şekilde azalmış; meme sağlam.",
    "boyun:steteskop":"Kalp frekansı hafif artmış.",
    "sagKarin:steteskop":"Ping sesi alınmıyor.",
    "sagKarin:elle":"Sağ karında dolgunluk yok.",
    "bas:elle":"Gözlerde hafif çukurlaşma; dehidrasyon bulgusu.",
    "bas:el_feneri":"Pupilla refleksi normal.",
    "agiz:steteskop":"Solunum hafif hızlanmış.",
    "boyun:muayene_sopasi":"Ağrı deneyleri negatif.",
    "idrar:elle":"İdrar miktarı azalmış."
  },
  kritikBulgular:["solKarin:ph_metre","diski:elle","solKarin:steteskop","ayak:elle"],

  dogruTeshis:"asidozis",
  dogruTedavi:["rumen_bosalt","transfaunasyon","nabic_destek","b1_ver","kuru_ot_ver","antihistaminik_ver"],
  onerilenAletler:["ph_metre","rumen_sondasi","steteskop","taze_rumen_icerigi","sodyum_bikarbonat","vitamin_b1","kaliteli_kuru_ot","antihistaminik","enjektor"]
},

/* =====================================================================
   7 — İNEK / Retikulo-peritonitis travmatika (RPT)
   ===================================================================== */
{
  id:"inek_rpt",
  tur:"inek", grup:"ruminant",
  hayvanAd:"İnek", hayvanIkon:"ch_cow", ses:"inek", sahne:"ahir",
  sahipAd:"Şaban Bey",
  telefon:"Merhaba. İneğim iki gündür tuhaf. Sütü bir anda üçte birine düştü. Yürümek istemiyor, sırtı kamburlaştı. Yatıp kalkarken inliyor. Hep ayakta durmayı tercih ediyor.",
  hayvanTanim:"Orta yaşlı bir süt ineği. Sırtında belirgin kamburluk var, karnı çekik. Ayakta duruyor, hareket etmeye isteksiz. Dirsekleri hafif dışa dönük; solunumu yüzeysel ve göğüs tipinde.",

  anamnez:[
    { s:"Kaba yemi nereden temin ediyorsunuz?", c:"Balyaları köyün girişindeki boş arsadan topluyoruz. Orası eskiden çöplük gibiydi, tel, çivi ne ararsan var.", kritik:true },
    { s:"Süt veriminde ne kadar düşüş oldu?", c:"Bir anda üçte birine düştü, iki gün içinde.", kritik:true },
    { s:"Şikâyet ne kadar sürede başladı?", c:"Aniden başladı, dün sabah birden bire.", kritik:true },
    { s:"Hayvan gebe mi?", c:"Evet, yedi aylık gebe." },
    { s:"Yatıp kalkma davranışı nasıl?", c:"Ayakta durmayı tercih ediyor. Yatarken ve kalkarken inliyor.", kritik:true },
    { s:"Dışkılama nasıl?", c:"Az ve sert. Dışkılarken de inliyor." },
    { s:"Daha önce pika, toprak yeme gibi davranış gördünüz mü?", c:"Ara ara duvar yalıyordu." },
    { s:"İştahı nasıl?", c:"Kısmen yiyor ama eskisi gibi değil." },
    { s:"Ateşi ölçtünüz mü?", c:"Hayır." },
    { s:"Dışkısında kan var mı?", c:"Hayır, kan görmedik." },
    { s:"Karnında şişkinlik var mı?", c:"Aksine karnı biraz çekilmiş gibi." }
  ],

  bulgular:{
    "genel:elle":"Sırtta belirgin kamburluk, karında çekiklik. Hareket etmede isteksizlik; ayakta durmayı tercih ediyor, yatıp kalkarken inliyor.",
    "genel:termometre":"Beden sıcaklığı 39,4 °C; hafif ateş mevcut.",
    "boyun:steteskop":"Kalp frekansı artmış; kalbin oskültasyon bulguları normal, sürtünme sesi yok.",
    "agiz:steteskop":"Solunum yüzeysel ve torakal tipte; frekansı artmış.",
    "boyun:muayene_sopasi":"Götze'nin sopa deneyi pozitif: sopa ekspirasyon başlangıcında aniden bırakıldığında hayvan belirgin şekilde inliyor.",
    "boyun:elle":"Sırttan sıkma deneyi pozitif: cidago derisi kavranıp bastırıldığında hayvan sırtını çökertiyor ve ağrı tepkisi veriyor.",
    "boyun:perkusyon_cekici":"Diyafram hizasından perküsyon çekici ile vurulduğunda ağrı tepkisi alınıyor.",
    "boyun:metal_dedektor":"Metal dedektörü retikulum bölgesinde belirgin sinyal veriyor.",
    "solKarin:metal_dedektor":"Retikulum hizasında metal sinyali alınıyor.",
    "solKarin:steteskop":"Rumen hareketleri yavaşlamış, ruminasyon kaybolmuş.",
    "solKarin:elle":"Sol açlık çukurunda kronik hafif timpani mevcut; aşırı dolgunluk yok.",
    "solKarin:perkusyon_cekici":"Ping sesi alınmıyor.",
    "sagKarin:steteskop":"Sağ tarafta ping sesi alınmıyor.",
    "sagKarin:elle":"Sağ karın bölgesinde belirgin dolgunluk yok.",
    "solKarin:ph_metre":"Rumen sıvısı pH'ı 6,2; normale yakın.",
    "diski:elle":"Dışkı kuru ve sert, miktarı az. Kan yok.",
    "diski:rektal_eldiven":"Rektal muayenede abomazum deplasmanına ait bulgu saptanmıyor.",
    "meme:elle":"Meme sağlam, mastitis bulgusu yok. Süt verimi belirgin şekilde azalmış.",
    "bas:elle":"Mukozalar normal renkte.",
    "bas:el_feneri":"Pupilla refleksi normal.",
    "idrar:elle":"Ürinasyon sırasında inleme gözleniyor.",
    "ayak:elle":"Tırnaklarda ısı artışı veya laminitis bulgusu yok."
  },
  kritikBulgular:["boyun:muayene_sopasi","boyun:metal_dedektor","genel:elle","genel:termometre"],

  dogruTeshis:"rpt",
  dogruTedavi:["antibiyotik_ver","miknatis_uygula","operasyon","kuru_ot_ver"],
  onerilenAletler:["muayene_sopasi","metal_dedektor","termometre","steteskop","miknatisli_sonda","antibiyotik","enjektor","perkusyon_cekici","kaliteli_kuru_ot"]
},

/* =====================================================================
   8 — İNEK / Abomazumun sola deplasmanı
   ===================================================================== */
{
  id:"inek_sola_deplasman",
  tur:"inek", grup:"ruminant",
  hayvanAd:"İnek", hayvanIkon:"ch_cow", ses:"inek", sahne:"ahir",
  sahipAd:"Bilal Bey",
  telefon:"Selam. On gün önce doğum yapan ineğim yem yemiyor. Tuhaf olan şu: karma yemi hiç yemiyor ama kuru ota yöneliyor. Sütü de düştü. Karnı küçülmüş gibi duruyor.",
  hayvanTanim:"Yüksek verimli, yeni doğum yapmış bir süt ineği. Karnı normale göre daha küçük görünüyor. İştahsız; karma yeme dokunmuyor, kuru ota yöneliyor. Genel durumu orta.",

  anamnez:[
    { s:"Doğum ne zaman oldu?", c:"On gün önce doğurdu.", kritik:true },
    { s:"Doğum öncesi ve sonrası rasyonda ne vardı?", c:"Doğuma iki hafta kala kaba yemi azaltıp enerjisi yüksek karma yemi artırdık. Doğumdan sonra da bir anda çok karma yem verdik.", kritik:true },
    { s:"Hangi yemi yiyor, hangisini reddediyor?", c:"Karma yeme hiç dokunmuyor, kuru ota yöneliyor.", kritik:true },
    { s:"Doğum sonrası metritis, mastitis gibi bir sorun oldu mu?", c:"Son (eş) biraz geç düştü, sonra da akıntısı oldu.", kritik:true },
    { s:"Doğum öncesi kondisyonu nasıldı?", c:"Yağlıydı, kondisyon skoru 4'ün üzerindeydi diyebilirim." },
    { s:"Dışkısı nasıl?", c:"Az miktarda ve yapışkan. Arada ishal gibi de oluyor." },
    { s:"Süt verimi ne durumda?", c:"Yarıya yakın düştü." },
    { s:"Yem küflü ya da bozuk olabilir mi?", c:"Silajın üstü biraz küflenmişti, alt kısmını kullandık." },
    { s:"Ateşi var mı?", c:"Elleyince normal gibi." },
    { s:"Karnında bir şişkinlik dikkatinizi çekti mi?", c:"Aksine, karnı küçülmüş gibi duruyor." },
    { s:"Kalsiyum ile ilgili bir sorunu oldu mu?", c:"Doğumdan sonra hafif titremesi olmuştu, kendiliğinden geçti." }
  ],

  bulgular:{
    "genel:elle":"Abdomen normale göre daha küçük görünüyor. Hayvanın genel durumu orta; iştah azalmış, kaba yeme yönelme belirgin.",
    "genel:termometre":"Beden sıcaklığı 38,7 °C, normal sınırlarda.",
    "genel:vks_karti":"Doğum öncesi yüksek olan kondisyon hızla düşmeye başlamış.",
    "genel:yem_ornegi_kabi":"Yemlikte konsantre yem el değmemiş; kaba yem tüketilmiş. Silajın bir kısmı küflü.",
    "solKarin:steteskop":"Sol tarafta 9–13. kostalar arasında belirgin metalik PING sesi alınıyor.",
    "solKarin:perkusyon_cekici":"Perküsyon–oskültasyonda solda 9–13. kostalar arası tipik ping sesi net şekilde duyuluyor.",
    "solKarin:elle":"Sol açlık çukurunda rumen küçülmüş; kostalar arasında dolgunluk hissediliyor.",
    "solKarin:ultrason":"Ultrasonografide sol tarafta rumen ile karın duvarı arasında gaz-sıvı dolu organ görüntüleniyor.",
    "solKarin:ph_metre":"Punksiyonla alınan sıvının pH'ı 4,2 (4,5'in altında) ölçülüyor; yanık badem kokusu alınıyor.",
    "solKarin:rumen_sondasi":"Rumen içeriği normale yakın, aşırı gaz veya asit kokusu yok.",
    "diski:rektal_eldiven":"Rektal muayenede rumenin küçüldüğü ve sol açlık çukurunda abomazumun hissedildiği saptanıyor.",
    "diski:elle":"Dışkı az miktarda ve yapışkan; arada ishal.",
    "sagKarin:steteskop":"Sağ tarafta ping sesi alınmıyor.",
    "sagKarin:elle":"Sağ kostal ark gerisinde dolgunluk saptanmıyor.",
    "boyun:steteskop":"Kalp frekansı hafif artmış, ritim düzenli.",
    "boyun:muayene_sopasi":"Sopa deneyi negatif; ağrı tepkisi yok.",
    "boyun:metal_dedektor":"Metal sinyali alınmıyor.",
    "idrar:keton_strip":"İdrarda keton cisimcikleri hafif pozitif.",
    "meme:elle":"Meme sağlam; süt verimi azalmış.",
    "bas:elle":"Mukozalar normal.",
    "bas:el_feneri":"Pupilla refleksi normal.",
    "ayak:elle":"Ayaklarda patolojik bulgu yok.",
    "agiz:steteskop":"Solunum normal."
  },
  kritikBulgular:["solKarin:steteskop","diski:rektal_eldiven","genel:elle","solKarin:perkusyon_cekici"],

  dogruTeshis:"sola_deplasman",
  dogruTedavi:["operasyon","izotonik_iv","kaba_yem_artir","kademeli_alistir"],
  onerilenAletler:["steteskop","perkusyon_cekici","rektal_eldiven","ultrason","laktatli_ringer","serum_seti","kaba_yem_balyasi","termometre","keton_strip"]
},

/* =====================================================================
   9 — İNEK / Üre zehirlenmesi
   ===================================================================== */
{
  id:"inek_ure_zehirlenmesi",
  tur:"inek", grup:"ruminant",
  hayvanAd:"İnek", hayvanIkon:"ch_cow", ses:"inek", sahne:"ahir",
  sahipAd:"Veysel Bey",
  telefon:"Acil! Yeni aldığımız üreli yemi bu sabah verdik. Bir saat sonra inek böğürmeye, ağzından köpük gelmeye başladı. Karnı şişti, titriyor. Ne yapacağımı bilmiyorum!",
  hayvanTanim:"Erişkin bir sığır. Şiddetli huzursuz, böğürüyor. Ağzından ve burnundan bol köpüklü salya geliyor. Karnı şişmiş, kaslarında titreme var. Yürürken koordinasyonu bozuk.",

  anamnez:[
    { s:"Bugün hangi yemi verdiniz?", c:"Yeni aldığımız üre katkılı karma yemi ilk kez bu sabah verdik.", kritik:true },
    { s:"Üreli yeme alıştırma dönemi uyguladınız mı?", c:"Hayır, direkt normal miktarda verdik. Böyle bir şey gerektiğini bilmiyorduk.", kritik:true },
    { s:"Yem iyi karıştırılmış mıydı?", c:"Çuvaldan aldık, kendimiz kaba yemle karıştırdık ama pek iyi karışmamış olabilir.", kritik:true },
    { s:"Belirtiler ne kadar sürede başladı?", c:"Yemden yaklaşık bir saat sonra başladı.", kritik:true },
    { s:"Rasyonun enerji düzeyi nasıl?", c:"Bu ara kesif yem azaldı, daha çok saman veriyorduk." },
    { s:"Başka hayvanlarda belirti var mı?", c:"Aynı yemi yiyen iki hayvan daha huzursuz." },
    { s:"Salya ve burun akıntısı nasıl?", c:"Ağzından köpük köpük salya akıyor, burnundan da köpük geliyor." },
    { s:"Böğürme ve sancı belirtisi var mı?", c:"Sürekli böğürüyor, çok huzursuz." },
    { s:"Nitratlı gübre veya ilaçlı bir yem verdiniz mi?", c:"Hayır, sadece bu yem." },
    { s:"Su kaynağınızda değişiklik oldu mu?", c:"Hayır, aynı kuyu suyu." }
  ],

  bulgular:{
    "genel:elle":"Şiddetli sancı belirtileri; hayvan böğürüyor, huzursuz. Kaslarda titreme, inkoordinasyon ve halsizlik mevcut.",
    "genel:termometre":"Beden sıcaklığı 38,9 °C.",
    "genel:yem_ornegi_kabi":"Yemlikte üre katkılı karma yem var; karışım homojen değil, üre topakları göze çarpıyor.",
    "agiz:elle":"Ağızdan aşırı köpüklü salivasyon, burundan köpüklü akıntı geliyor.",
    "agiz:steteskop":"Solunum güçlüğü belirgin; solunum sesleri kaba.",
    "solKarin:elle":"Rumende belirgin timpani; sol açlık çukuru gergin ve kabarık.",
    "solKarin:ph_metre":"Rumen sıvısının pH'ı 8,2 olarak ölçülüyor. Rumen belirgin şekilde alkali.",
    "solKarin:rumen_sondasi":"Sonda ile bol gaz boşalıyor; gelen içerikte keskin amonyak kokusu var.",
    "solKarin:steteskop":"Rumen hareketleri durmuş.",
    "solKarin:perkusyon_cekici":"Belirgin timpanik ses alınıyor.",
    "solKarin:pikrat_test_kiti":"Pikrat testi negatif; siyanojen bileşik saptanmıyor.",
    "bas:elle":"Baş bölgesinde aşırı duyarlılık dikkat çekiyor. Mukozalar hafif konjeste.",
    "bas:el_feneri":"Mukozalarda kahverengi-grimtırak renk değişimi yok; pupillalar normal.",
    "bas:nitrat_test_kiti":"Kanda nitrat/nitrit düzeyi normal sınırlarda.",
    "idrar:nitrat_test_kiti":"İdrarda nitrat düzeyi yüksek değil.",
    "boyun:steteskop":"Kalp frekansı artmış, ritim düzenli.",
    "boyun:muayene_sopasi":"Ağrı deneyleri belirsiz; hayvanın genel huzursuzluğu değerlendirmeyi güçleştiriyor.",
    "diski:elle":"Dışkı yumuşak; belirgin ishal yok.",
    "meme:elle":"Meme sağlam.",
    "ayak:elle":"Ayaklarda patolojik bulgu yok.",
    "sagKarin:elle":"Sağ karında ayrı bir dolgunluk yok."
  },
  kritikBulgular:["solKarin:ph_metre","agiz:elle","genel:elle","solKarin:elle"],

  dogruTeshis:"ure_zehirlenmesi",
  dogruTedavi:["sirke_ver","rumen_bosalt","kesif_azalt","kaynaktan_uzaklastir"],
  onerilenAletler:["ph_metre","rumen_sondasi","sirke","steteskop","termometre","trokar","nitrat_test_kiti","drenc_sisesi"]
},

/* =====================================================================
   10 — İNEK / Nitrit-nitrat zehirlenmesi
   ===================================================================== */
{
  id:"inek_nitrit_nitrat",
  tur:"inek", grup:"ruminant",
  hayvanAd:"İnek", hayvanIkon:"ch_cow", ses:"inek", sahne:"mera",
  sahipAd:"Cemal Bey",
  telefon:"Sayın tekniker acele gelin! Hayvanları gübrelediğimiz tarlaya saldık, sorgum otu vardı. Şimdi biri çok kötü, nefes alamıyor, dili morarmış gibi. Titriyor, sallanarak yürüyor.",
  hayvanTanim:"Erişkin bir sığır. Şiddetli solunum güçlüğü içinde. Mukozaları kahverengi-grimtırak renkte. Kaslarında titreme var, sallantılı yürüyor. Sık sık idrar yapıyor.",

  anamnez:[
    { s:"Hayvanları nerede otlattınız?", c:"Yeni gübrelediğimiz tarlaya saldık. İçinde sorgum ve sudan otu vardı.", kritik:true },
    { s:"Tarlaya nitratlı gübre attınız mı?", c:"Evet, iki hafta önce nitratlı gübre attık.", kritik:true },
    { s:"Belirtiler ne zaman başladı?", c:"Otlatmadan birkaç saat sonra." },
    { s:"Mukozalarında renk değişimi fark ettiniz mi?", c:"Dili ve dişetleri kahverengi-gri gibi oldu.", kritik:true },
    { s:"Solunumu nasıl?", c:"Çok hızlı ve zorlu nefes alıyor.", kritik:true },
    { s:"Kusma, ishal, salya var mı?", c:"Salyası aktı, biraz ishal de yaptı, hatta kustu." },
    { s:"İdrar yapma sıklığı nasıl?", c:"Sık sık idrar yapıyor." },
    { s:"Başka hayvanlarda da belirti var mı?", c:"Aynı tarlada otlayan iki hayvan daha halsiz." },
    { s:"Üreli yem veriyor musunuz?", c:"Hayır, üreli yem kullanmıyoruz." },
    { s:"Ateşi var mı?", c:"Bilmiyoruz." }
  ],

  bulgular:{
    "genel:elle":"Kaslarda titreme, halsizlik ve sallantılı yürüyüş. Hayvan son dönemde yere yatma eğiliminde.",
    "genel:termometre":"Beden sıcaklığı 38,5 °C; normal.",
    "genel:yem_ornegi_kabi":"Otlatılan alanda sorgum ve sudan otu ağırlıkta; toprak yakın zamanda nitratlı gübre ile gübrelenmiş.",
    "bas:el_feneri":"Mukozalarda siyanoz ve belirgin kahverengi-grimtırak renk değişimi dikkat çekiyor.",
    "bas:elle":"Mukozalar kahverengimsi-gri; parlak kırmızı değil.",
    "bas:nitrat_test_kiti":"Kanda nitrat/nitrit düzeyi belirgin şekilde yüksek saptanıyor.",
    "idrar:nitrat_test_kiti":"İdrarda nitrat düzeyi yüksek.",
    "agiz:steteskop":"Solunum sayısında aşırı artış ve şiddetli dispne mevcut.",
    "agiz:elle":"Salivasyon artmış; burun akıntısı köpüklü değil.",
    "boyun:steteskop":"Kalp frekansı 200'ün üzerine çıkmış, nabız zayıflamış.",
    "solKarin:ph_metre":"Rumen sıvısı pH'ı 6,4; alkali değil.",
    "solKarin:pikrat_test_kiti":"Pikrat testi negatif.",
    "solKarin:steteskop":"Rumen hareketleri azalmış.",
    "solKarin:elle":"Belirgin timpani yok.",
    "diski:elle":"Hafif ishal mevcut.",
    "idrar:elle":"Sık ve bol idrar yapma dikkat çekiyor.",
    "meme:elle":"Meme sağlam.",
    "ayak:elle":"Ayaklarda patolojik bulgu yok.",
    "boyun:muayene_sopasi":"Ağrı deneyleri negatif.",
    "sagKarin:elle":"Sağ karında dolgunluk yok."
  },
  kritikBulgular:["bas:el_feneri","boyun:steteskop","agiz:steteskop","genel:elle"],

  dogruTeshis:"nitrit_nitrat",
  dogruTedavi:["metilen_ver","antibiyotik_ver","kaynaktan_uzaklastir"],
  onerilenAletler:["el_feneri","nitrat_test_kiti","steteskop","metilen_mavisi","antibiyotik","termometre","pikrat_test_kiti","drenc_sisesi"]
},

/* =====================================================================
   11 — İNEK / Çayır tetanisi (hipomagnezemi)
   ===================================================================== */
{
  id:"inek_cayir_tetanisi",
  tur:"inek", grup:"ruminant",
  hayvanAd:"İnek", hayvanIkon:"ch_cow", ses:"inek", sahne:"mera",
  sahipAd:"Ayşe Hanım",
  telefon:"Merhaba. Geçen hafta hayvanları ilk kez meraya çıkardık. Bu sabah ineklerden biri çok sinirli, diş gıcırdatıyor, sendeleyerek yürüyor. Dokununca daha çok titriyor. Arka ayakları ve kuyruğu kasılıyor.",
  hayvanTanim:"Laktasyon başındaki, yüksek verimli bir süt ineği. Aşırı uyarılabilir; yaklaşıldığında irkiliyor. Sendeleyerek yürüyor, arka ayaklarında ve kuyruğunda tetanik kasılmalar dikkat çekiyor.",

  anamnez:[
    { s:"Hayvanlar ne zaman meraya çıkarıldı?", c:"Bir hafta önce ilk kez çıkardık. Ahır besisinden bir anda meraya geçtik.", kritik:true },
    { s:"Meranın bitki örtüsü nasıl?", c:"Gür, taze buğdaygil otları var. İlkbahar, otlar hızlı büyüdü.", kritik:true },
    { s:"Meraya çıkarmadan önce kuru ot verdiniz mi?", c:"Hayır, doğrudan çıkardık.", kritik:true },
    { s:"Hayvan kaç yaşında ve laktasyonun neresinde?", c:"Beş yaşında, laktasyonun başındayız. Sütü çok iyi.", kritik:true },
    { s:"Rasyonda kalsiyum veya amonyum fazlalığı var mıydı?", c:"Kışın kalsiyumlu mineral yem veriyorduk, bol bol." },
    { s:"Magnezyumlu yem katkısı kullandınız mı?", c:"Hayır, öyle bir şey vermedik." },
    { s:"Doğum ne zaman oldu?", c:"Yaklaşık iki ay önce." },
    { s:"Uyarılara tepkisi nasıl?", c:"Yanına yaklaşınca ürküyor, dokununca titremeleri artıyor." },
    { s:"Süt verimi düştü mü?", c:"Bugün belirgin düştü." },
    { s:"Hayvan ithal mi?", c:"Evet, kuzey ülkelerinden gelen bir partiden almıştık." },
    { s:"Kalsiyum tedavisi denediniz mi?", c:"Hayır, denemedik." }
  ],

  bulgular:{
    "genel:elle":"Hayvan sinirli, anormal hareketler sergiliyor. Uyarılara karşı aşırı duyarlı; dokunulduğunda titremeler artıyor. Sendeleyerek yürüyor.",
    "genel:termometre":"Beden sıcaklığı 38,9 °C.",
    "genel:vks_karti":"Kondisyon orta düzeyde; belirgin kilo kaybı yok.",
    "genel:yem_ornegi_kabi":"Merada buğdaygil familyasına ait gür otlar baskın; kuru ot desteği verilmemiş.",
    "agiz:elle":"Belirgin diş gıcırtısı duyuluyor.",
    "agiz:steteskop":"Solunum hızlanmış.",
    "boyun:steteskop":"Taşikardi ve gürültülü kalp sesleri dikkat çekiyor.",
    "ayak:elle":"Arka ayaklarda ve kuyrukta tetanik kasılmalar mevcut.",
    "bas:elle":"Baş bölgesinde aşırı duyarlılık; gözlerde titreme.",
    "bas:el_feneri":"Pupilla refleksi korunmuş; körlük bulgusu yok.",
    "solKarin:steteskop":"Rumen hareketleri azalmış ancak durmamış.",
    "solKarin:elle":"Belirgin timpani veya dolgunluk yok.",
    "solKarin:perkusyon_cekici":"Ping sesi alınmıyor.",
    "solKarin:ph_metre":"Rumen sıvısı pH'ı 6,3; normal.",
    "idrar:keton_strip":"İdrarda keton cisimcikleri negatif.",
    "meme:keton_strip":"Sütte keton cisimcikleri negatif.",
    "meme:elle":"Meme sağlam; süt verimi bugün düşmüş.",
    "diski:elle":"Dışkı normal kıvamda.",
    "diski:rektal_eldiven":"Rektal muayenede patolojik bulgu yok.",
    "boyun:muayene_sopasi":"Ağrı deneyleri negatif.",
    "sagKarin:steteskop":"Ping sesi yok."
  },
  kritikBulgular:["genel:elle","ayak:elle","boyun:steteskop","agiz:elle"],

  dogruTeshis:"cayir_tetanisi",
  dogruTedavi:["ca_mg_iv","mgo_oral","kuru_ot_ver","kademeli_alistir"],
  onerilenAletler:["kalsiyum_magnezyum","enjektor","magnezyum_oksit","steteskop","termometre","kaliteli_kuru_ot","keton_strip","el_feneri"]
},

/* =====================================================================
   12 — KOYUN / Gebelik toksemisi
   ===================================================================== */
{
  id:"koyun_gebelik_toksemisi",
  tur:"kucukbas", grup:"ruminant",
  hayvanAd:"Koyun", hayvanIkon:"ch_sheep", ses:"koyun", sahne:"ahir",
  sahipAd:"İbrahim Bey",
  telefon:"Merhaba. Gebe koyunlarımdan biri sürüden ayrı duruyor. Gözü görmüyor gibi, önündeki yemliğe çarpıyor. Diş gıcırdatıyor, sendeliyor. İkiz gebe olduğunu düşünüyoruz, karnı çok büyük.",
  hayvanTanim:"Gebeliğinin son döneminde, karnı belirgin şekilde büyük bir koyun. Sürüden ayrı duruyor. Bakışları boş; önündeki engellere çarpıyor. Diş gıcırdatıyor, yürürken sendeliyor.",

  anamnez:[
    { s:"Koyun kaç yavrulu ve gebeliğin hangi döneminde?", c:"Ultrasonda ikiz görünmüştü. Doğumuna iki hafta kaldı.", kritik:true },
    { s:"Nasıl besliyorsunuz?", c:"Kışın hep ağılda tuttuk, dışarı çıkarmadık. Yem de kısıtlıydı, enerjili yem pek veremedik.", kritik:true },
    { s:"Kesif yemi günde kaç öğün veriyorsunuz?", c:"Tek seferde veriyoruz, sabahları.", kritik:true },
    { s:"Kuru ot yeterli mi?", c:"Yetersiz kaldı, bu sene ot pahalıydı." },
    { s:"Hayvanlar gezinebiliyor mu?", c:"Hayır, kışın hiç çıkarmadık. Sürekli kapalı ortamda." },
    { s:"Nefesinde koku fark ettiniz mi?", c:"Evet, tuhaf bir aseton kokusu var.", kritik:true },
    { s:"Görme ile ilgili bir sorun var mı?", c:"Gözü açık ama görmüyor gibi, engellere çarpıyor.", kritik:true },
    { s:"Sürüde başka aynı durumda olan var mı?", c:"İki tane daha var, onlar da ikiz gebe." },
    { s:"Paraziter mücadele yaptınız mı?", c:"Bu sene ilaçlamayı geciktirdik." },
    { s:"Silaj veriyor musunuz?", c:"Evet, gebelere de silaj veriyoruz." },
    { s:"Yavru atma oldu mu?", c:"Bir koyun ölü kuzu doğurdu geçen hafta." }
  ],

  bulgular:{
    "genel:elle":"Hayvan sürüden ayrı duruyor. Yürürken sendeliyor, diş gıcırdatıyor. Kaslarda titreme mevcut. Yürütüldüğünde dönme hareketi yapıyor.",
    "genel:termometre":"Beden sıcaklığı 38,8 °C; normal.",
    "genel:vks_karti":"Kondisyon düşük; gebeliğin son döneminde olmasına rağmen zayıf.",
    "genel:yem_ornegi_kabi":"Yemlikte enerji bakımından yetersiz rasyon var; kaba yem miktarı az. Silaj verildiği görülüyor.",
    "bas:el_feneri":"Göz refleksleri zayıf; hayvan görmüyor gibi davranıyor (bakar körlük). Pupillalar ışığa yavaş yanıt veriyor.",
    "bas:elle":"Baş bölgesinde belirgin anormallik yok; görme bozukluğu dikkat çekiyor.",
    "agiz:elle":"Solunum havasında belirgin aseton kokusu alınıyor.",
    "agiz:steteskop":"Solunum sesleri temiz.",
    "idrar:keton_strip":"İdrarda keton cisimcikleri belirgin şekilde pozitif.",
    "genel:bhba_olcer":"Kanda BHBA düzeyi yüksek ölçülüyor.",
    "meme:elle":"Karın belirgin şekilde büyük; birden fazla yavru palpe ediliyor.",
    "meme:ultrason":"Ultrasonografide iki adet fötüs görüntüleniyor.",
    "solKarin:steteskop":"Rumen hareketleri azalmış.",
    "solKarin:elle":"Rumen aşırı dolgun değil; gebe uterusun basısı hissediliyor.",
    "solKarin:ph_metre":"Rumen sıvısı pH'ı 6,5; normal.",
    "boyun:steteskop":"Kalp frekansı hafif artmış.",
    "ayak:elle":"Arka ayaklarda felç veya çökme yok; genel halsizlik mevcut.",
    "diski:elle":"Dışkı normale yakın, miktarı azalmış.",
    "idrar:elle":"İdrar yapma mevcut."
  },
  kritikBulgular:["idrar:keton_strip","agiz:elle","bas:el_feneri","genel:elle"],

  dogruTeshis:"gebelik_toksemisi",
  dogruTedavi:["dekstroz_iv","propilen_ver","kcl_ver","suruden_ayir"],
  onerilenAletler:["keton_strip","dekstroz","enjektor","propilen_glikol","potasyum_klorur","el_feneri","termometre","vks_karti","bhba_olcer"]
},

/* =====================================================================
   13 — KUZU / Beyaz kas hastalığı
   ===================================================================== */
{
  id:"kuzu_beyaz_kas",
  tur:"kucukbas", grup:"ruminant",
  hayvanAd:"Kuzu", hayvanIkon:"ch_sheep", ses:"kuzu", sahne:"ahir",
  sahipAd:"Zeynep Hanım",
  telefon:"İyi günler. Bir aylık kuzularımdan ikisi ayağa kalkamıyor. Kasları gevşek duruyor, kafalarını bile tutamıyorlar. Nefes alışları da hızlandı. Anneleri sadece merada otladı, ilave yem vermedik.",
  hayvanTanim:"Yaklaşık 5 haftalık bir kuzu. Ayağa kalkamıyor; kaldırıldığında kasları gevşek duruyor ve başını dik tutamıyor. Duruşu kambur; arka ayaklarını kaldıramıyor, köpek oturuşu yapıyor.",

  anamnez:[
    { s:"Anne koyunları nasıl beslediniz?", c:"Sadece merada otladılar, ilave yem vermedik.", kritik:true },
    { s:"Yemlerde selenyum ve E vitamini katkısı var mıydı?", c:"Hayır, öyle bir katkı kullanmadık.", kritik:true },
    { s:"Gebelik döneminde vitamin-mineral enjeksiyonu yaptınız mı?", c:"Hayır, hiç yapmadık.", kritik:true },
    { s:"Kuzular kaç haftalık?", c:"Beş haftalık oldular.", kritik:true },
    { s:"Kaç kuzuda bu durum var?", c:"İki kuzuda var. Diğerleri iyi." },
    { s:"Yemleriniz uzun süre depolanmış mıydı?", c:"Geçen seneden kalma yem kullandık, epey bekledi." },
    { s:"Yağlı tohum veya küspe verdiniz mi?", c:"Ayçiçeği küspesi verdik, epey bol verdik." },
    { s:"Koyunlarda döl tutma sorunu yaşadınız mı?", c:"Evet, bu sene döl verimi düşük oldu." },
    { s:"Kuzularda ishal var mı?", c:"Hayır, dışkıları normal." },
    { s:"Ateşleri var mı?", c:"Elleyince normal geliyor." },
    { s:"Sendeleme, paytak yürüme veya felç var mı?", c:"Ayağa kalkamıyorlar, yürüyemiyorlar zaten." }
  ],

  bulgular:{
    "genel:elle":"Kuzu ayağa kalkamıyor. Kasları gevşek; kaldırıldığında başını dik tutamıyor. Kambur duruş ve tutuk yürüyüş çabası var, köpek oturuşu dikkat çekiyor.",
    "genel:termometre":"Beden sıcaklığı 39,0 °C; normal sınırlarda.",
    "genel:vks_karti":"Kondisyon yaşına göre orta düzeyde.",
    "genel:yem_ornegi_kabi":"Rasyonda selenyum ve E vitamini içeren katkı yok; uzun süre depolanmış yem ve bol yağlı tohum küspesi kullanılmış.",
    "ayak:elle":"Arka ayaklarını kaldıramıyor; kaslar gevşek ve güçsüz. Eklemlerde şişlik veya ağrı yok.",
    "agiz:steteskop":"Solunum belirgin şekilde hızlanmış.",
    "boyun:steteskop":"Kalp sesleri hızlı; kalp yetmezliği bulguları gelişmekte.",
    "bas:el_feneri":"Görme normal; körlük bulgusu yok.",
    "bas:elle":"Baş bölgesinde anormallik yok, ancak boyun kasları güçsüz.",
    "solKarin:steteskop":"Rumen hareketleri bu yaş için normal.",
    "solKarin:elle":"Timpani veya dolgunluk yok.",
    "diski:elle":"Dışkı normal kıvamda; ishal yok.",
    "diski:mikroskop":"Dışkıda parazit yumurtası veya patolojik bulgu yok.",
    "idrar:elle":"İdrar rengi ve miktarı normal.",
    "meme:elle":"Karın altında anormallik yok.",
    "boyun:muayene_sopasi":"Ağrı deneyleri negatif.",
    "agiz:elle":"Emme refleksi zayıflamış ancak mevcut."
  },
  kritikBulgular:["genel:elle","ayak:elle","agiz:steteskop","boyun:steteskop"],

  dogruTeshis:"beyaz_kas",
  dogruTedavi:["e_se_ver","dcp_ver"],
  onerilenAletler:["vitamin_e_selenyum","enjektor","steteskop","termometre","dikalsiyum_fosfat","vks_karti","el_feneri"]
},

/* =====================================================================
   14 — KOYUN / İdrar taşları
   ===================================================================== */
{
  id:"koyun_idrar_taslari",
  tur:"kucukbas", grup:"ruminant",
  hayvanAd:"Toklu (Erkek Koyun)", hayvanIkon:"ch_sheep", ses:"koyun", sahne:"ahir",
  sahipAd:"Ömer Bey",
  telefon:"Sayın tekniker, besiye aldığımız erkek toklulardan biri idrarını yapamıyor. Damla damla geliyor, bazen de hiç. Sürekli yatıp karnına vuruyor, çok huzursuz. Bugün idrarında kan gördüm.",
  hayvanTanim:"Besideki genç bir erkek koyun. Aşırı huzursuz; sürekli yatıp kalkıyor, karnına doğru vuruyor. Kuyruk altı ıslak; damla damla kanlı idrar geliyor. Karın altı gergin.",

  anamnez:[
    { s:"Hayvana ne tür yem veriyorsunuz?", c:"Besi yemi, epey kesif yem veriyoruz. Bir de bol miktarda pancar posası ve buğday samanı.", kritik:true },
    { s:"Su tüketimi nasıl?", c:"Az içiyor. Suyumuz da kireçli, mineral oranı yüksek diyorlar.", kritik:true },
    { s:"Hayvan ne zaman besiye alındı?", c:"Erken aldık, henüz gençti.", kritik:true },
    { s:"Mera besisinden ağıl besisine geçiş nasıl oldu?", c:"Bir anda geçtik, alıştırma yapmadık.", kritik:true },
    { s:"Kaba yem veriyor musunuz?", c:"Çok az. Kesif yem daha çabuk kilo aldırıyor diye." },
    { s:"A veya D vitamini uygulaması yaptınız mı?", c:"Bir arkadaşın tavsiyesiyle D vitamini iğnesi yaptık, dozunu bilmiyorum." },
    { s:"İdrar yapma şekli nasıl?", c:"Damla damla geliyor, bazen hiç yapamıyor. Zorlanıyor." },
    { s:"İdrarda kan var mı?", c:"Evet, bugün kanlı gördüm." },
    { s:"Sürüde başka benzer hayvan var mı?", c:"Bir tane daha zorlanıyor gibi." },
    { s:"Şikâyet ne zaman başladı?", c:"İki gündür var, bugün ağırlaştı." },
    { s:"İştahı nasıl?", c:"Bugün hiç yemedi." }
  ],

  bulgular:{
    "genel:elle":"Hayvan aşırı huzursuz; sürekli yatıp kalkıyor ve karnına doğru vuruyor. Genel durumu bozulmaya başlamış.",
    "genel:termometre":"Beden sıcaklığı 39,1 °C.",
    "genel:yem_ornegi_kabi":"Rasyonda aşırı kesif yem, bol pancar posası ve buğday samanı var; kaliteli kaba yem çok az.",
    "idrar:elle":"İdrar damla damla geliyor, kanlı. Zor idrar yapma ve sürekli idrar yapma çabası belirgin.",
    "idrar:idrar_sondasi":"Sonda ilerletildiğinde tıkanma hissediliyor; boşaltılan idrar kanlı ve az miktarda.",
    "idrar:rektal_eldiven":"Rektal muayenede idrar kesesinin aşırı dolu olduğu hissediliyor.",
    "idrar:mikroskop":"İdrarda kristal yapılar ve eritrositler görülüyor.",
    "meme:elle":"Karın altı gergin; idrar kesesi bölgesi dolgun ve ağrılı.",
    "meme:ultrason":"Ultrasonografide aşırı dolu idrar kesesi görüntüleniyor.",
    "solKarin:steteskop":"Rumen hareketleri azalmış.",
    "solKarin:elle":"Rumende belirgin timpani yok.",
    "solKarin:ph_metre":"Rumen sıvısı pH'ı 6,1; normale yakın.",
    "diski:elle":"Dışkı az miktarda ve sert.",
    "boyun:steteskop":"Kalp frekansı artmış.",
    "bas:elle":"Mukozalar hafif konjeste.",
    "bas:el_feneri":"Pupilla refleksi normal.",
    "ayak:elle":"Ayaklarda patolojik bulgu yok.",
    "agiz:steteskop":"Solunum hafif hızlanmış.",
    "boyun:muayene_sopasi":"Ağrı deneyleri negatif."
  },
  kritikBulgular:["idrar:elle","meme:elle","genel:elle","idrar:rektal_eldiven"],

  dogruTeshis:"idrar_taslari",
  dogruTedavi:["nisadir_ver","idrar_sonda_uygula","kesif_azalt","kuru_ot_ver","temiz_su"],
  onerilenAletler:["idrar_sondasi","nisadir","kaliteli_kuru_ot","steteskop","termometre","rektal_eldiven","ultrason","mikroskop"]
},

/* =====================================================================
   15 — KEÇİ / Primer timpani
   ===================================================================== */
{
  id:"keci_primer_timpani",
  tur:"kucukbas", grup:"ruminant",
  hayvanAd:"Keçi", hayvanIkon:"ch_goat", ses:"keci", sahne:"mera",
  sahipAd:"Hatice Hanım",
  telefon:"Acele gelin! Keçileri sabah erkenden kırağılı meraya saldık, yonca da vardı. Bir tanesinin karnı bir anda davul gibi şişti. Nefes alamıyor, ayakta duramıyor!",
  hayvanTanim:"Erişkin bir keçi. Sol açlık çukuru aşırı derecede kabarmış. Ağzı açık, güçlükle nefes alıyor. Ayakta duramıyor, sık sık yere çöküyor.",

  anamnez:[
    { s:"Hayvanları nerede otlattınız?", c:"Sabah erkenden kırağılı meraya saldık. İçinde bol yonca ve taze yeşil ot vardı.", kritik:true },
    { s:"Meraya alıştırma yaptınız mı?", c:"Hayır, ağıldan doğrudan çıkardık.", kritik:true },
    { s:"Meraya çıkmadan önce kuru ot verdiniz mi?", c:"Hayır, vermedik.", kritik:true },
    { s:"Belirtiler ne kadar sürede başladı?", c:"Otlamadan yaklaşık iki saat sonra karnı şişmeye başladı.", kritik:true },
    { s:"Başka hayvanlarda da var mı?", c:"İki keçide daha hafif şişkinlik var." },
    { s:"Ekmek, meyve, pancar gibi yem verdiniz mi?", c:"Bazen bayat ekmek veriyoruz ama bugün vermedik." },
    { s:"Hayvan geviş getiriyor mu?", c:"Hayır, hiç getirmiyor." },
    { s:"Dışkısı nasıl?", c:"Bugün hiç dışkılamadı." },
    { s:"Daha önce böyle bir şey oldu mu?", c:"İlkbaharda birkaç kez oldu." },
    { s:"Ateşi var mı?", c:"Bilmiyoruz." }
  ],

  bulgular:{
    "genel:elle":"Hayvan aşırı huzursuz; ayakta duramıyor. Geviş getirme tamamen durmuş. Solunum güçlüğü belirgin.",
    "genel:termometre":"Beden sıcaklığı 39,2 °C.",
    "genel:yem_ornegi_kabi":"Meranın çiçeklenme öncesi taze yonca ve körpe yeşil ot bakımından zengin olduğu görülüyor; kırağı izleri hâlâ var.",
    "solKarin:elle":"Sol açlık çukuru aşırı derecede kabarmış ve son derece gergin.",
    "solKarin:perkusyon_cekici":"Sol açlık çukuruna vurulduğunda belirgin davul sesi (timpanik ses) alınıyor.",
    "solKarin:steteskop":"Rumen hareketleri durmuş; üstte gaz tabakasına ait sesler duyuluyor.",
    "solKarin:rumen_sondasi":"Sonda ilerletiliyor ancak gaz köpüklü olduğu için kolay boşalmıyor; sondadan köpük geliyor.",
    "solKarin:trokar":"Trokar uygulandığında köpüklü içerik geliyor; gaz kısmen boşalıyor.",
    "solKarin:ph_metre":"Rumen sıvısı pH'ı 6,2; normal sınırlarda.",
    "agiz:steteskop":"Solunum çok güçleşmiş; rumenin diyaframa yaptığı basınç akciğerleri sıkıştırıyor.",
    "agiz:elle":"Yutak girişinde tıkanma yapan bir cisim ele gelmiyor. Ağız açık, dil dışarıda.",
    "boyun:steteskop":"Kalp frekansı belirgin şekilde artmış.",
    "bas:elle":"Mukozalar konjeste, siyanoza eğilimli.",
    "bas:el_feneri":"Mukozalarda kahverengi-gri renk değişimi yok; konjesyon mevcut.",
    "diski:elle":"Bugün dışkılama olmamış.",
    "sagKarin:elle":"Sağ karın da gerginleşmiş; şiddetli olguda çift taraflı şişlik.",
    "meme:elle":"Karın altı gergin.",
    "ayak:elle":"Ayaklarda patolojik bulgu yok.",
    "boyun:muayene_sopasi":"Ağrı deneyleri değerlendirilemiyor; hayvan aşırı gergin.",
    "idrar:elle":"Anormallik saptanmıyor."
  },
  kritikBulgular:["solKarin:elle","solKarin:perkusyon_cekici","agiz:steteskop","genel:elle"],

  dogruTeshis:"primer_timpani",
  dogruTedavi:["suruden_ayir","on_taraf_yukselt","yag_deterjan","sonda_gaz","trokar_uygula"],
  onerilenAletler:["rumen_sondasi","trokar","parafin_likit","perkusyon_cekici","steteskop","termometre","kaliteli_kuru_ot"]
},

/* =====================================================================
   16 — TAVUK / Kafes yorgunluğu
   ===================================================================== */
{
  id:"tavuk_kafes_yorgunlugu",
  tur:"tavuk", grup:"kanatli",
  hayvanAd:"Yumurta Tavuğu", hayvanIkon:"ch_chicken", ses:"tavuk", sahne:"kumes",
  sahipAd:"Selim Bey",
  telefon:"Merhaba. Kafesli yumurta tavuklarımdan birkaçı yumurtladıktan sonra bir yanları üzerine düşüp kalıyorlar. Kalkamıyorlar, yemliğe de ulaşamıyorlar. Birkaçı da hiçbir belirti göstermeden öldü.",
  hayvanTanim:"Kafeste yetiştirilen, yüksek verimli bir yumurta tavuğu. Yumurtladıktan sonra bir yanı üzerine düşmüş, ayağa kalkamıyor. Yem ve suya ulaşamıyor. Kondisyonu görünürde iyi.",

  anamnez:[
    { s:"Tavuklar kaç haftalık?", c:"Yirmi altı haftalık. Yumurta verimine yeni girdiler.", kritik:true },
    { s:"Yemin enerji düzeyi nedir?", c:"Yüksek enerjili yem kullanıyoruz. Yem tüketimi de biraz azaldı.", kritik:true },
    { s:"Yemdeki kalsiyum ve fosfor oranları nedir?", c:"Kalsiyumu yüksek tuttuk ki kabuk sağlam olsun. Fosfor konusunda pek dikkat etmedik.", kritik:true },
    { s:"Kümes sıcaklığı nasıl?", c:"Bu ara sıcak, havalandırma yetersiz kalıyor.", kritik:true },
    { s:"Barındırma şekli nedir?", c:"Hepsi kafeste, hareket alanları çok kısıtlı." },
    { s:"Bağırsak paraziti kontrolü yapıldı mı?", c:"Uzun zamandır yapmadık." },
    { s:"Belirtiler ne zaman ortaya çıkıyor?", c:"Genelde yumurtladıktan hemen sonra düşüyorlar." },
    { s:"Ölümler nasıl gerçekleşiyor?", c:"Bazıları hiçbir belirti göstermeden ölüyor. Bazıları da birkaç gün içinde." },
    { s:"Yumurta verimi ne durumda?", c:"Verim iyi sayılır, çok düşmedi." },
    { s:"Kafesten alıp yere koyduğunuz oldu mu?", c:"Bir tanesini almıştık, birkaç günde toparladı." },
    { s:"Yemde küflenme veya bozulma var mı?", c:"Hayır, yem taze." }
  ],

  bulgular:{
    "genel:elle":"Tavuk bir yanı üzerine düşmüş, ayağa kalkamıyor. Kondisyonu görünürde iyi. Yem ve suya ulaşamadığı için hızla zayıflıyor.",
    "genel:termometre":"Beden sıcaklığı normal sınırlarda.",
    "genel:vks_karti":"Kondisyon başlangıçta iyi; hareketsizliğe bağlı hızlı kayıp başlamış.",
    "kumes:elle":"Kümeste tüm hayvanlar kafeste; hareket alanı çok kısıtlı. Çevre ısısı yüksek, havalandırma yetersiz.",
    "kumes:yem_ornegi_kabi":"Yem yüksek enerjili; kalsiyum düzeyi yüksek, fosfor düzeyi düşük. Yem tüketimi azalmış.",
    "genel:yem_ornegi_kabi":"Rasyonda Ca:P oranı bozuk; fosfor yetersiz, kalsiyum yüksek.",
    "ayak:elle":"Bacak kemikleri kırılgan hissediliyor; eklemlerde şişlik veya ürat birikimi yok. Bacaklarda deformasyon yok.",
    "kanat:elle":"Kanat eklemlerinde şişlik, ağrı veya nohut büyüklüğünde oluşum yok.",
    "bas:elle":"İbik normal renkte; mavimsi renk değişimi yok.",
    "bas:el_feneri":"Gözlerde ve ibikte patolojik bulgu yok.",
    "agiz:elle":"Kursak boş; su birikimi veya yem yığılması yok.",
    "karin:elle":"Karın bölgesinde belirgin dolgunluk yok. Kloakada prolapsus yok.",
    "karin:ultrason":"Karın boşluğunda belirgin serbest sıvı veya kitle saptanmıyor.",
    "diski:elle":"Dışkı normale yakın; belirgin diyare yok.",
    "diski:mikroskop":"Dışkıda sindirilmemiş yem taneleri veya belirgin parazit bulgusu göze çarpmıyor.",
    "yumurta:elle":"Yumurta verimi belirgin şekilde düşmemiş; yumurta boyutu normal. Kabuk mukavemeti azalmış.",
    "karin:steteskop":"Solunum sesleri temiz."
  },
  kritikBulgular:["genel:elle","ayak:elle","kumes:yem_ornegi_kabi","yumurta:elle"],

  dogruTeshis:"kafes_yorgunlugu",
  dogruTedavi:["kafesten_al","ca_p_dengele","dcp_ver","cevre_duzelt"],
  onerilenAletler:["vks_karti","yem_ornegi_kabi","dikalsiyum_fosfat","termometre","el_feneri","mikroskop"]
},

/* =====================================================================
   17 — TAVUK / Karaciğer yağlanması
   ===================================================================== */
{
  id:"tavuk_karaciger_yaglanmasi",
  tur:"tavuk", grup:"kanatli",
  hayvanAd:"Yumurta Tavuğu", hayvanIkon:"ch_chicken", ses:"tavuk", sahne:"kumes",
  sahipAd:"Fatma Hanım",
  telefon:"İyi günler. Kafes tavuklarımda yumurta verimi bir hafta içinde %80'lerden %50'lere düştü. Ama tavuklar sağlıklı görünüyor, hasta gibi durmuyorlar. Anlamadım, bir bakabilir misiniz?",
  hayvanTanim:"Kafeste yetiştirilen, yumurtlama döneminin başındaki bir Leghorn tavuğu. Görünürde sağlıklı; tüyleri düzgün, kondisyonu iyi. Ancak sürüde yumurta verimi hızla düşmüş.",

  anamnez:[
    { s:"Yumurta verimi ne kadar sürede ne kadar düştü?", c:"Bir hafta içinde %80'lerden %50'lere düştü.", kritik:true },
    { s:"Tavukların görünen sağlık durumu nasıl?", c:"Gayet iyi görünüyorlar. Kondisyonları da yerinde.", kritik:true },
    { s:"Yemin enerji, protein ve amino asit dengesi nasıl?", c:"Enerjisi yüksek bir yem kullanıyoruz. Protein ve amino asit tarafına pek bakmadık.", kritik:true },
    { s:"Yemin enerjisini neyle karşılıyorsunuz?", c:"Yağ kullanmıyoruz, buğday ve arpa ile enerjiyi yükseltiyoruz.", kritik:true },
    { s:"Hangi ırk?", c:"Leghorn." },
    { s:"Mevsim ve kümes sıcaklığı nasıl?", c:"Yaz sıcağı, kümes epey sıcak." },
    { s:"Barındırma şekli nedir?", c:"Kafes, sıkışık. Kas aktiviteleri çok az." },
    { s:"Biotin veya vitamin katkısı kullanıyor musunuz?", c:"Ayrıca bir vitamin katkısı vermiyoruz." },
    { s:"Ölüm oldu mu, nekropside ne gördünüz?", c:"Birkaç ölüm oldu. Açtığımızda karaciğer sarı ve yağlıydı, üzerinde kan pıhtısı vardı.", kritik:true },
    { s:"Yemde küflenme veya mikotoksin şüphesi var mı?", c:"Yemi kuru yerde tutuyoruz, küf görmedik." },
    { s:"Kanibalizm veya gagalama davranışı var mı?", c:"Hayır, öyle bir şey yok." }
  ],

  bulgular:{
    "genel:elle":"Tavuğun görünür sağlık durumu iyi; kondisyonu yerinde. Yumurta verimindeki azalma dışında bir belirti yok.",
    "genel:termometre":"Beden sıcaklığı normal.",
    "genel:vks_karti":"Kondisyon iyi, hatta yağlı. Kas aktivitesinin az olduğu anlaşılıyor.",
    "genel:yem_ornegi_kabi":"Yem yüksek enerjili; yağ bakımından yetersiz, enerji buğday ve arpa ile karşılanmış. Amino asit ve protein düzeyi yetersiz.",
    "kumes:yem_ornegi_kabi":"Rasyonda yağ yok, enerji tahılla karşılanmış. Biotin katkısı bulunmuyor.",
    "kumes:elle":"Kümes sıcak ve sıkışık; kafeslerde kas aktivitesi çok kısıtlı.",
    "yumurta:elle":"Yumurta verimi bir hafta içinde belirgin şekilde düşmüş; yumurta boyutu küçülmüş.",
    "karin:elle":"Karın bölgesi palpasyonda yağlı ve dolgun hissediliyor.",
    "karin:ultrason":"Karaciğer bölgesinde büyüme ve homojen olmayan yapı dikkat çekiyor.",
    "karin:steteskop":"Solunum sesleri temiz.",
    "bas:elle":"İbik normal renkte; mavimsi renk değişimi yok.",
    "bas:el_feneri":"Gözlerde keratokonjunktivitis bulgusu yok.",
    "ayak:elle":"Bacak eklemlerinde şişlik veya deformasyon yok; kemik yapısı normal.",
    "kanat:elle":"Kanat eklemlerinde şişlik veya ürat birikimi yok.",
    "agiz:elle":"Kursakta yem veya su birikimi yok; gagada anormallik yok.",
    "diski:elle":"Dışkı normal; diyare yok.",
    "diski:mikroskop":"Dışkıda sindirilmemiş yem taneleri yok."
  },
  kritikBulgular:["genel:elle","yumurta:elle","genel:yem_ornegi_kabi","karin:elle"],

  dogruTeshis:"karaciger_yaglanmasi",
  dogruTedavi:["enerji_dusur","cevre_duzelt","kufu_onle"],
  onerilenAletler:["yem_ornegi_kabi","vks_karti","ultrason","termometre","el_feneri"]
},

/* =====================================================================
   18 — TAVUK / Viseral gut
   ===================================================================== */
{
  id:"tavuk_gut",
  tur:"tavuk", grup:"kanatli",
  hayvanAd:"Tavuk", hayvanIkon:"ch_chicken", ses:"tavuk", sahne:"kumes",
  sahipAd:"Rıza Bey",
  telefon:"Merhaba. Tavuklarımda ishal ve bitkinlik var, ölümler de başladı. Ölenleri açtığımızda iç organların üzeri tebeşir tozu serpilmiş gibi bembeyaz. İbikleri de mavimsi görünüyor. Bir bakın lütfen.",
  hayvanTanim:"Yetişkin bir tavuk. Bitkin görünüyor, tüyleri kabarık. İbikte mavimsi bir renk dikkat çekiyor. Kuyruk altı sulu dışkı ile bulaşık.",

  anamnez:[
    { s:"Rasyondaki protein düzeyi nedir?", c:"Protein oranını epey yüksek tuttuk, verim artsın diye.", kritik:true },
    { s:"Sodyum bikarbonat gibi bir katkı kullandınız mı?", c:"Evet, yeme sodyum bikarbonat ekledik. Dozu tam ayarlayamadık.", kritik:true },
    { s:"A vitamini katkısı kullanıyor musunuz?", c:"Hayır, ayrı bir A vitamini vermiyoruz.", kritik:true },
    { s:"Ölenleri açtığınızda ne gördünüz?", c:"İç organların dış yüzü tebeşir tozu gibi ince beyaz bir tabakayla kaplıydı. Böbrekler de beyaz lekeliydi, üreterler şişkindi.", kritik:true },
    { s:"İbiklerde renk değişimi var mı?", c:"Evet, mavimsi bir renk aldı." },
    { s:"Civcivlerde yem tüketimi nasıl?", c:"Civcivlerde yem tüketimi azaldı." },
    { s:"Bacak eklemlerinde şişlik var mı?", c:"Birkaç tanesinde var ama çoğunda yok." },
    { s:"Su tüketimi nasıl?", c:"Normal görünüyor." },
    { s:"Daha önce böbrek hastalığı geçirdiler mi?", c:"Bir dönem mavi ibik hastalığı geçirdiler." },
    { s:"Dışkı nasıl?", c:"Sulu, ishal var." },
    { s:"Yem küflü mü?", c:"Hayır, yem kuru." }
  ],

  bulgular:{
    "genel:elle":"Tavuk bitkin, tüyleri kabarık. Diyare mevcut. Genel durumu bozulmuş.",
    "genel:termometre":"Beden sıcaklığı normal sınırlarda.",
    "genel:vks_karti":"Kondisyon düşmüş.",
    "genel:yem_ornegi_kabi":"Rasyonda protein düzeyi yüksek; sodyum bikarbonat katkısı fazla. A vitamini desteği yok.",
    "kumes:yem_ornegi_kabi":"Yüksek proteinli rasyon ve aşırı sodyum bikarbonat kullanımı dikkat çekiyor.",
    "kumes:elle":"Kümes koşulları kabul edilebilir; aşırı sıkışıklık veya sıcaklık sorunu yok.",
    "bas:elle":"İbikte belirgin mavimsi renk değişimi mevcut.",
    "bas:el_feneri":"İbik ve sakalda siyanotik görünüm; gözlerde belirgin patoloji yok.",
    "diski:elle":"Dışkı sulu; belirgin diyare mevcut.",
    "diski:mikroskop":"Dışkıda ürat kristallerine benzer beyaz partiküller göze çarpıyor.",
    "karin:elle":"Karın palpasyonunda böbrek bölgesinde şişkinlik hissediliyor.",
    "karin:ultrason":"Böbrek bölgesinde büyüme ve yoğunluk artışı dikkat çekiyor.",
    "karin:steteskop":"Solunum sesleri temiz.",
    "kanat:elle":"Kanat eklemlerinde belirgin şişlik yok; birkaç hayvanda hafif şişlik tarif ediliyor.",
    "ayak:elle":"Bacak eklemlerinde belirgin şişlik veya nohut büyüklüğünde oluşum yok; deformasyon yok.",
    "agiz:elle":"Kursakta yem veya su birikimi yok.",
    "yumurta:elle":"Yumurta veriminde azalma var; kabuk yapısı belirgin şekilde bozulmamış."
  },
  kritikBulgular:["bas:elle","diski:elle","karin:elle","genel:yem_ornegi_kabi"],

  dogruTeshis:"gut_viseral",
  dogruTedavi:["protein_dusur","a_vit_ver","temiz_su"],
  onerilenAletler:["yem_ornegi_kabi","el_feneri","vitamin_a","enjektor","mikroskop","termometre","vks_karti"]
}

];

/* Tür etiketleri ve sahne eşlemeleri */
const TUR_BILGI = {
  buzagi:   { ad:"Buzağı",       teshisGrubu:"buzagi",   tedaviTur:"ruminant" },
  inek:     { ad:"İnek",         teshisGrubu:"inek",     tedaviTur:"ruminant" },
  kucukbas: { ad:"Koyun / Keçi", teshisGrubu:"kucukbas", tedaviTur:"ruminant" },
  tavuk:    { ad:"Kanatlı",      teshisGrubu:"tavuk",    tedaviTur:"kanatli" }
};
