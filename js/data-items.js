/* =========================================================
   VERİ: Ekipman, muayene bölgeleri, teşhis ve tedavi listeleri
   Tüm tıbbi içerik "Çiftlik Hayvanlarında Beslenme Hastalıkları"
   ders notlarından alınmıştır.
   ========================================================= */

/* ---------------- Kategoriler ---------------- */
const KATEGORILER = [
  { id: "muayene", ad: "Muayene ve Tanı Aletleri" },
  { id: "sivi",    ad: "Sıvı ve Elektrolitler" },
  { id: "ilac",    ad: "İlaç ve Preparatlar" },
  { id: "destek",  ad: "Yem ve Destek Ürünleri" }
];

/* ---------------- Klinik malzeme dolabı ----------------
   kat  : dolap kategorisi
   ikon : assets/img/ekipman/<ikon>.png (renkli görsel)
   aciklama: aletin ne işe yaradığı (vakaya dair ipucu içermez)
   -------------------------------------------------------- */
const ESYALAR = [
  /* ---- Muayene ve tanı ---- */
  { id:"steteskop", ad:"Steteskop", kat:"muayene", ikon:"steteskop",
    aciklama:"Rumen hareketleri, kalp ve akciğer oskültasyonu." },
  { id:"termometre", ad:"Dijital Termometre", kat:"muayene", ikon:"termometre",
    aciklama:"Rektal beden sıcaklığı ölçümü." },
  { id:"perkusyon_cekici", ad:"Perküsyon Çekici", kat:"muayene", ikon:"perkusyon_cekici",
    aciklama:"Perküsyon–oskültasyon; ping sesi ve ağrı denemeleri." },
  { id:"metal_dedektor", ad:"Metal Dedektörü", kat:"muayene", ikon:"metal_dedektor",
    aciklama:"8–12 cm büyüklüğündeki metal cisimleri saptar." },
  { id:"muayene_sopasi", ad:"Muayene Sopası (Götze)", kat:"muayene", ikon:"muayene_sopasi",
    aciklama:"Sopa deneyi ve sırttan sıkma deneyi için." },
  { id:"rumen_sondasi", ad:"Rumen (Mide) Sondası", kat:"muayene", ikon:"rumen_sondasi",
    aciklama:"Rumen sıvısı örneği alma, gaz ve içerik boşaltma." },
  { id:"trokar", ad:"Trokar ve Kanül", kat:"muayene", ikon:"trokar",
    aciklama:"Akut timpanide sol açlık çukurundan gaz boşaltma." },
  { id:"ph_metre", ad:"pH Metre / pH Kağıdı", kat:"muayene", ikon:"ph_metre",
    aciklama:"Rumen sıvısının pH değerini ölçer." },
  { id:"keton_strip", ad:"İdrar/Süt Keton Stribi", kat:"muayene", ikon:"keton_strip",
    aciklama:"İdrar ve sütte keton cisimciklerini gösterir." },
  { id:"bhba_olcer", ad:"Kan BHBA Ölçer", kat:"muayene", ikon:"bhba_olcer",
    aciklama:"Kanda beta-hidroksi bütirik asit düzeyini ölçer." },
  { id:"ultrason", ad:"Ultrason Cihazı", kat:"muayene", ikon:"ultrason",
    aciklama:"Karın organlarının görüntülenmesi." },
  { id:"rektal_eldiven", ad:"Rektal Muayene Eldiveni", kat:"muayene", ikon:"rektal_eldiven",
    aciklama:"Rektal palpasyon uygulaması." },
  { id:"el_feneri", ad:"El Feneri", kat:"muayene", ikon:"el_feneri",
    aciklama:"Göz, pupilla refleksi ve mukoza muayenesi." },
  { id:"miknatisli_sonda", ad:"Mıknatıslı Sonda (Muffley)", kat:"muayene", ikon:"miknatisli_sonda",
    aciklama:"Yüzeysel batmış metal cisimlerin çıkarılması." },
  { id:"mikroskop", ad:"Portatif Mikroskop", kat:"muayene", ikon:"mikroskop",
    aciklama:"Dışkı ve rumen sıvısı içeriğinin incelenmesi." },
  { id:"enjektor", ad:"Enjektör ve İğne Seti", kat:"muayene", ikon:"enjektor",
    aciklama:"Parenteral (İ.V./İ.M./S.C.) uygulamalar için gerekli." },
  { id:"serum_seti", ad:"Serum (İnfüzyon) Seti", kat:"muayene", ikon:"serum_seti",
    aciklama:"Damar içi sıvı uygulaması için gerekli." },
  { id:"vks_karti", ad:"VKS Değerlendirme Kartı", kat:"muayene", ikon:"vks_karti",
    aciklama:"Vücut kondisyon skorunun belirlenmesi." },
  { id:"nitrat_test_kiti", ad:"Nitrat/Nitrit Test Kiti", kat:"muayene", ikon:"nitrat_test_kiti",
    aciklama:"Kan ve idrarda nitrat/nitrit düzeyini gösterir." },
  { id:"pikrat_test_kiti", ad:"Pikrat Test Kiti", kat:"muayene", ikon:"pikrat_test_kiti",
    aciklama:"Siyanojen bileşiklerin belirlenmesi." },
  { id:"idrar_sondasi", ad:"İdrar Sondası (Kateter)", kat:"muayene", ikon:"idrar_sondasi",
    aciklama:"Biriken idrarın boşaltılması ve idrar yolu kontrolü." },
  { id:"yem_ornegi_kabi", ad:"Yem/Rasyon Örnek Kabı", kat:"muayene", ikon:"yem_ornegi_kabi",
    aciklama:"Yemlikten örnek alıp rasyonu incelemek için." },
  { id:"drenc_sisesi", ad:"Drenç Şişesi / Biberon", kat:"muayene", ikon:"drenc_sisesi",
    aciklama:"Ağız yoluyla sıvı ve ilaç içirilmesi." },

  /* ---- Sıvı ve elektrolit ---- */
  { id:"laktatli_ringer", ad:"Laktatlı/Asetatlı Ringer", kat:"sivi", ikon:"laktatli_ringer",
    aciklama:"Yüksek hacimli izotonik damar içi sıvı." },
  { id:"oral_elektrolit", ad:"Oral Elektrolit Solüsyonu", kat:"sivi", ikon:"oral_elektrolit",
    aciklama:"Ağızdan sıvı ve elektrolit desteği." },
  { id:"dekstroz", ad:"%50 Dekstroz Solüsyonu", kat:"sivi", ikon:"dekstroz",
    aciklama:"Kan glikoz düzeyini yükseltir." },
  { id:"sodyum_bikarbonat", ad:"Sodyum Bikarbonat", kat:"sivi", ikon:"sodyum_bikarbonat",
    aciklama:"Asidozda bikarbonat desteği." },
  { id:"potasyum_klorur", ad:"Potasyum Klorür (KCl)", kat:"sivi", ikon:"potasyum_klorur",
    aciklama:"Potasyum eksikliğinin giderilmesi." },

  /* ---- İlaç ve preparatlar ---- */
  { id:"kalsiyum_borogluconat", ad:"Kalsiyum Borogluconat", kat:"ilac", ikon:"kalsiyum_borogluconat",
    aciklama:"Damar içi kalsiyum preparatı." },
  { id:"kalsiyum_magnezyum", ad:"Kalsiyum + Magnezyum Solüsyonu", kat:"ilac", ikon:"kalsiyum_magnezyum",
    aciklama:"%25 Ca borogluconat + %5 Mg hipofosfit içeren preparat." },
  { id:"magnezyum_oksit", ad:"Magnezyum Oksit", kat:"ilac", ikon:"magnezyum_oksit",
    aciklama:"Ağızdan verilen antasit ve magnezyum kaynağı." },
  { id:"propilen_glikol", ad:"Propilen Glikol", kat:"ilac", ikon:"propilen_glikol",
    aciklama:"Ağızdan verilen glikojenik enerji kaynağı." },
  { id:"antibiyotik", ad:"Geniş Spektrumlu Antibiyotik", kat:"ilac", ikon:"antibiyotik",
    aciklama:"Penisilin, tetrasiklin, sülfonamid, enrofloksasin grubu." },
  { id:"kaolin_pektin", ad:"Kaolin–Pektin", kat:"ilac", ikon:"kaolin_pektin",
    aciklama:"Bağırsak mukozasını koruyan protektan." },
  { id:"metilen_mavisi", ad:"%1'lik Metilen Mavisi", kat:"ilac", ikon:"metilen_mavisi",
    aciklama:"Methemoglobini hemoglobine çeviren antidot." },
  { id:"atropin_sulfat", ad:"Atropin Sülfat", kat:"ilac", ikon:"atropin_sulfat",
    aciklama:"Organik fosforlu bileşiklerin antidotu." },
  { id:"sodyum_tiyosulfat", ad:"Sodyum Nitrit + Tiyosülfat", kat:"ilac", ikon:"sodyum_tiyosulfat",
    aciklama:"Siyanür zehirlenmelerinde kullanılan antidot." },
  { id:"sirke", ad:"Sirke (%5 Asetik Asit)", kat:"ilac", ikon:"sirke",
    aciklama:"Rumen içeriğinin asitlendirilmesi." },
  { id:"vitamin_b1", ad:"Vitamin B1 (Tiamin)", kat:"ilac", ikon:"vitamin_b1",
    aciklama:"Sinirsel bulgular ve destek tedavisi." },
  { id:"vitamin_e_selenyum", ad:"Vitamin E + Selenyum", kat:"ilac", ikon:"vitamin_e_selenyum",
    aciklama:"Kas harabiyetlerinde kullanılan preparat." },
  { id:"vitamin_a", ad:"Vitamin A", kat:"ilac", ikon:"vitamin_a",
    aciklama:"Parenteral A vitamini preparatı." },
  { id:"bakir_preparati", ad:"Bakır Preparatı", kat:"ilac", ikon:"bakir_preparati",
    aciklama:"Bakır eksikliğinin giderilmesi." },
  { id:"parafin_likit", ad:"Parafin Likit (Mineral Yağ)", kat:"ilac", ikon:"parafin_likit",
    aciklama:"Kayganlaştırıcı ve sürgüt etkili yağ." },
  { id:"deksametazon", ad:"Deksametazon", kat:"ilac", ikon:"deksametazon",
    aciklama:"Kortikosteroid preparat." },
  { id:"dikalsiyum_fosfat", ad:"Dikalsiyum Fosfat", kat:"ilac", ikon:"dikalsiyum_fosfat",
    aciklama:"Yeme katılan fosfor–kalsiyum kaynağı." },
  { id:"antihistaminik", ad:"Antihistaminik", kat:"ilac", ikon:"antihistaminik",
    aciklama:"Antihistaminik preparat." },
  { id:"furosemid", ad:"Furosemid", kat:"ilac", ikon:"furosemid",
    aciklama:"Diüretik preparat." },
  { id:"aluminyum_sulfat", ad:"Alüminyum Sülfat", kat:"ilac", ikon:"aluminyum_sulfat",
    aciklama:"Alüminyum tuzu preparatı (30 g/gün)." },
  { id:"nisadir", ad:"Nişadır (Amonyum Klorür)", kat:"ilac", ikon:"nisadir",
    aciklama:"Yeme günde 5 g katılan idrar asitleştirici." },
  { id:"kafein", ad:"Kafein", kat:"ilac", ikon:"kafein",
    aciklama:"Kalp ve solunumu uyarıcı." },
  { id:"l_karnitin", ad:"L-Karnitin", kat:"ilac", ikon:"l_karnitin",
    aciklama:"Yağ asidi metabolizmasını destekler." },
  { id:"hidrojen_peroksit", ad:"Hidrojen Peroksit + Bakır Sülfat", kat:"ilac", ikon:"hidrojen_peroksit",
    aciklama:"Askorbik asitle birlikte içirilen karışım." },

  /* ---- Yem ve destek ---- */
  { id:"taze_rumen_icerigi", ad:"Taze Rumen İçeriği", kat:"destek", ikon:"taze_rumen_icerigi",
    aciklama:"Sağlıklı hayvandan alınan rumen içeriği (transfaunasyon)." },
  { id:"probiyotik_maya", ad:"Probiyotik / Maya Kültürü", kat:"destek", ikon:"probiyotik_maya",
    aciklama:"Rumen florasını destekleyen yem katkısı." },
  { id:"kaliteli_kuru_ot", ad:"Kaliteli Kuru Ot", kat:"destek", ikon:"kaliteli_kuru_ot",
    aciklama:"Geviş getirmeyi ve tükürük salgısını uyarır." },
  { id:"kaba_yem_balyasi", ad:"Kaba Yem Balyası", kat:"destek", ikon:"kaba_yem_balyasi",
    aciklama:"Rasyonda kaba yem oranını artırmak için." }
];

const ESYA_HARITA = {};
ESYALAR.forEach(e => ESYA_HARITA[e.id] = e);

/* ---------------- Muayene bölgeleri ----------------
   Konumlar türlere göre game.js içindeki MUAYENE_KONUMLARI'nda tanımlanır.
   -------------------------------------------------- */
const BOLGELER = {
  ruminant: [
    { id:"genel",    ad:"Genel Durum",         x:14, y:16 },
    { id:"bas",      ad:"Baş, Göz, Mukoza",    x:80, y:24 },
    { id:"agiz",     ad:"Ağız, Burun, Solunum",x:88, y:44 },
    { id:"boyun",    ad:"Boyun ve Cidago",     x:62, y:22 },
    { id:"solKarin", ad:"Sol Açlık Çukuru",    x:42, y:44 },
    { id:"sagKarin", ad:"Sağ Karın Bölgesi",   x:30, y:60 },
    { id:"meme",     ad:"Meme / Karın Altı",   x:52, y:74 },
    { id:"ayak",     ad:"Ayak ve Tırnak",      x:74, y:82 },
    { id:"diski",    ad:"Dışkı ve Anüs",       x:14, y:52 },
    { id:"idrar",    ad:"İdrar / Ürogenital",  x:16, y:76 }
  ],
  kanatli: [
    { id:"genel",    ad:"Genel Durum",         x:14, y:16 },
    { id:"bas",      ad:"Baş, İbik, Göz",      x:76, y:22 },
    { id:"agiz",     ad:"Gaga ve Kursak",      x:84, y:42 },
    { id:"kanat",    ad:"Kanat Eklemleri",     x:48, y:34 },
    { id:"ayak",     ad:"Bacak ve Ayaklar",    x:52, y:80 },
    { id:"karin",    ad:"Karın ve Kloaka",     x:22, y:62 },
    { id:"diski",    ad:"Dışkı",               x:14, y:44 },
    { id:"yumurta",  ad:"Yumurta Verimi",      x:80, y:70 },
    { id:"kumes",    ad:"Kümes ve Yemlik",     x:30, y:14 }
  ]
};

/* Hangi alet hangi bölgede anlamlı kullanılabilir?
   (bulunmayan kombinasyonlar "bu aletle burada muayene yapılamaz" verir) */
const GECERLI_MUAYENE = {
  elle:            ["genel","bas","agiz","boyun","solKarin","sagKarin","meme","ayak","diski","idrar","kanat","karin","yumurta","kumes"],
  steteskop:       ["solKarin","sagKarin","agiz","boyun","genel","karin"],
  termometre:      ["genel","diski"],
  perkusyon_cekici:["solKarin","sagKarin","boyun","genel"],
  metal_dedektor:  ["boyun","solKarin","sagKarin"],
  muayene_sopasi:  ["boyun","solKarin","genel"],
  rumen_sondasi:   ["solKarin","agiz"],
  trokar:          ["solKarin"],
  ph_metre:        ["solKarin"],
  keton_strip:     ["idrar","meme","genel"],
  bhba_olcer:      ["genel","boyun"],
  ultrason:        ["solKarin","sagKarin","meme","karin"],
  rektal_eldiven:  ["diski","idrar","sagKarin","solKarin"],
  el_feneri:       ["bas","agiz","genel"],
  miknatisli_sonda:["agiz","boyun"],
  mikroskop:       ["diski","solKarin","idrar"],
  enjektor:        [],
  serum_seti:      [],
  vks_karti:       ["genel"],
  nitrat_test_kiti:["idrar","boyun","bas"],
  pikrat_test_kiti:["solKarin","agiz"],
  idrar_sondasi:   ["idrar"],
  yem_ornegi_kabi: ["kumes","genel","solKarin"],
  drenc_sisesi:    []
};

/* ---------------- Teşhis listeleri (tür bazlı) ---------------- */
const TESHISLER = {
  buzagi: [
    { id:"sekretorik_ishal",   ad:"Sekretorik ishal (viral/bakteriyel)" },
    { id:"ozmotik_ishal",      ad:"Ozmotik (beslenme kaynaklı) ishal" },
    { id:"pihtilasma_ishali",  ad:"Abomazumda pıhtılaşma bozukluğuna bağlı ishal" },
    { id:"sutten_kesim_ishali",ad:"Sütten kesim sonrası ishal" },
    { id:"d_laktik_asidozis",  ad:"D-Laktik asidozis" },
    { id:"mama_problemi",      ad:"Buzağı mamasına bağlı problem" },
    { id:"ozofagal_oluk",      ad:"Özofagal oluk fonksiyon bozukluğu" },
    { id:"ruminal_timpani",    ad:"Ruminal timpani" },
    { id:"rumen_kabizligi",    ad:"Rumen kabızlığı" },
    { id:"abomazum_deplasmani",ad:"Abomazum deplasmanı" },
    { id:"abomazum_ulseri",    ad:"Abomazum ülseri" },
    { id:"kolik",              ad:"Kolik" }
  ],
  inek: [
    { id:"rumen_dolgunlugu",     ad:"Rumenin aşırı dolgunluğu" },
    { id:"rumen_atonisi",        ad:"Rumen atonisi" },
    { id:"asidozis",             ad:"Rumen asidozisi (akut)" },
    { id:"subklinik_asidozis",   ad:"Subklinik asidozis" },
    { id:"timpani",              ad:"Timpani" },
    { id:"rumen_alkolozu",       ad:"Rumen alkolozu" },
    { id:"rumen_kokusmasi",      ad:"Rumen kokuşması" },
    { id:"rpt",                  ad:"Retikulo-peritonitis travmatika (RPT)" },
    { id:"ostium_tikanmasi",     ad:"Ostium retikulo-omasikumun tıkanması" },
    { id:"omasum_konstipasyonu", ad:"Omasum konstipasyonu" },
    { id:"abomazum_konstipasyonu",ad:"Abomazum konstipasyonu" },
    { id:"sola_deplasman",       ad:"Abomazumun sola deplasmanı" },
    { id:"saga_deplasman",       ad:"Abomazumun sağa deplasmanı" },
    { id:"abomazum_ulseri",      ad:"Abomazum ülserleri" },
    { id:"sut_hummasi",          ad:"Süt humması (hipokalsemi)" },
    { id:"yatalak_inek",         ad:"Yatalak inek sendromu" },
    { id:"osteomalazi",          ad:"Osteomalazi" },
    { id:"hipokalemi",           ad:"Akut hipokalemi" },
    { id:"cayir_tetanisi",       ad:"Çayır tetanisi (hipomagnezemi)" },
    { id:"a_vitamini_eksikligi", ad:"A vitamini eksikliği" },
    { id:"ketozis",              ad:"Ketozis (asetonemi)" },
    { id:"yagli_karaciger",      ad:"Yağlı karaciğer sendromu" },
    { id:"ure_zehirlenmesi",     ad:"Üre zehirlenmesi" },
    { id:"nitrit_nitrat",        ad:"Nitrit–nitrat zehirlenmesi" },
    { id:"siyanojen",            ad:"Siyanojen bitki zehirlenmesi" },
    { id:"ofi_zehirlenmesi",     ad:"Organik fosforlu insektisid zehirlenmesi" },
    { id:"flor_zehirlenmesi",    ad:"Flor zehirlenmesi" },
    { id:"tuz_zehirlenmesi",     ad:"Tuz zehirlenmesi" },
    { id:"aflatoksin",           ad:"Aflatoksin zehirlenmesi" }
  ],
  kucukbas: [
    { id:"basit_indigasyon",  ad:"Basit indigasyon" },
    { id:"rumen_asidozu",     ad:"Rumen asidozu" },
    { id:"rumen_alkolozu",    ad:"Rumen alkolozu" },
    { id:"primer_timpani",    ad:"Primer timpani" },
    { id:"gebelik_toksemisi", ad:"Gebelik toksemisi" },
    { id:"kalsiyum_eksikligi",ad:"Kalsiyum eksikliği" },
    { id:"cayir_tetanisi",    ad:"Çayır tetanisi (hipomagnezemi)" },
    { id:"bakir_eksikligi",   ad:"Bakır eksikliği (enzootik ataksi)" },
    { id:"beyaz_kas",         ad:"Beyaz kas hastalığı" },
    { id:"idrar_taslari",     ad:"İdrar taşları" }
  ],
  tavuk: [
    { id:"kafes_yorgunlugu",     ad:"Kafes yorgunluğu" },
    { id:"karaciger_yaglanmasi", ad:"Karaciğer yağlanması (yağlı karaciğer sendromu)" },
    { id:"gut_viseral",          ad:"Viseral gut" },
    { id:"gut_artikuler",        ad:"Artiküler gut" },
    { id:"perozis",              ad:"Perozis" },
    { id:"kanibalizmus",         ad:"Kanibalizmus" },
    { id:"taslik_erozyonu",      ad:"Taşlık erozyonu" },
    { id:"cig_yem_atma",         ad:"Çiğ yem atma sendromu" },
    { id:"su_yetersizligi",      ad:"Su yetersizliği" },
    { id:"su_fazlaligi",         ad:"Aşırı su alımı (kursak birikimi)" },
    { id:"asidoz_alkoloz",       ad:"Asidoz–alkaloz dengesizliği" }
  ]
};

/* ---------------- Tedavi seçenekleri ----------------
   gerek : uygulanabilmesi için çantada bulunması gereken malzeme(ler)
   tur   : ruminant | kanatli | hepsi  (listede gösterim filtresi)
   ---------------------------------------------------- */
const TEDAVILER = [
  /* --- Sıvı ve elektrolit --- */
  { id:"izotonik_iv", ad:"Yüksek hacimli izotonik sıvı (laktatlı/asetatlı Ringer) İ.V.",
    not:"Sıvı ihtiyacı 2–6 saat içinde kapatılmalı.", gerek:["laktatli_ringer","serum_seti"], tur:"ruminant" },
  { id:"oral_sivi", ad:"Ağız yoluyla oral elektrolit solüsyonu verilmesi",
    gerek:["oral_elektrolit"], tur:"hepsi" },
  { id:"nabic_destek", ad:"Sodyum bikarbonat desteği",
    gerek:["sodyum_bikarbonat"], tur:"ruminant" },
  { id:"kcl_ver", ad:"Potasyum klorür uygulaması",
    gerek:["potasyum_klorur"], tur:"ruminant" },
  { id:"dekstroz_iv", ad:"%50 dekstroz solüsyonu İ.V. uygulaması",
    gerek:["dekstroz","enjektor"], tur:"ruminant" },

  /* --- Mineral ve vitamin --- */
  { id:"ca_iv", ad:"Kalsiyum borogluconat İ.V. uygulaması (1 g/45 kg)",
    gerek:["kalsiyum_borogluconat","enjektor"], tur:"ruminant" },
  { id:"ca_mg_iv", ad:"%25 Ca borogluconat + %5 Mg hipofosfit İ.V. uygulaması",
    gerek:["kalsiyum_magnezyum","enjektor"], tur:"ruminant" },
  { id:"mgo_oral", ad:"Ağız yoluyla magnezyum oksit verilmesi",
    gerek:["magnezyum_oksit"], tur:"hepsi" },
  { id:"b1_ver", ad:"Vitamin B1 (tiamin) uygulaması",
    gerek:["vitamin_b1","enjektor"], tur:"ruminant" },
  { id:"e_se_ver", ad:"Vitamin E + selenyum uygulaması",
    gerek:["vitamin_e_selenyum","enjektor"], tur:"hepsi" },
  { id:"a_vit_ver", ad:"Parenteral A vitamini uygulaması",
    gerek:["vitamin_a","enjektor"], tur:"hepsi" },
  { id:"bakir_ver", ad:"Bakır preparatı uygulaması",
    gerek:["bakir_preparati"], tur:"ruminant" },
  { id:"dcp_ver", ad:"Yeme dikalsiyum fosfat katılması (100–150 g/baş/gün)",
    gerek:["dikalsiyum_fosfat"], tur:"hepsi" },

  /* --- Enerji --- */
  { id:"propilen_ver", ad:"Ağız yoluyla propilen glikol verilmesi",
    gerek:["propilen_glikol"], tur:"ruminant" },
  { id:"deksa_ver", ad:"Deksametazon uygulaması",
    gerek:["deksametazon","enjektor"], tur:"ruminant" },
  { id:"karnitin_ver", ad:"L-karnitin uygulaması",
    gerek:["l_karnitin"], tur:"ruminant" },

  /* --- Rumen girişimleri --- */
  { id:"sonda_gaz", ad:"Rumen sondası ile gazın boşaltılması",
    gerek:["rumen_sondasi"], tur:"ruminant" },
  { id:"trokar_uygula", ad:"Trokar ile akut timpaninin giderilmesi",
    gerek:["trokar"], tur:"ruminant" },
  { id:"rumen_bosalt", ad:"Rumen içeriğinin sonda ile boşaltılması",
    gerek:["rumen_sondasi"], tur:"ruminant" },
  { id:"transfaunasyon", ad:"Taze rumen içeriği verilmesi (transfaunasyon)",
    gerek:["taze_rumen_icerigi"], tur:"ruminant" },
  { id:"probiyotik_ver", ad:"Probiyotik / maya kültürü ilavesi",
    gerek:["probiyotik_maya"], tur:"hepsi" },
  { id:"sirke_ver", ad:"Sirke (%5 asetik asit) sulandırılarak içirilmesi",
    gerek:["sirke"], tur:"ruminant" },
  { id:"h2o2_ver", ad:"Hidrojen peroksit + bakır sülfat + askorbik asit karışımı",
    gerek:["hidrojen_peroksit"], tur:"ruminant" },
  { id:"masaj_yurut", ad:"Hayvanın yürütülmesi ve rumenin ovulması",
    gerek:[], tur:"ruminant" },
  { id:"on_taraf_yukselt", ad:"Ön tarafın yükseltilmesi / yokuş yukarı yönlendirme",
    gerek:[], tur:"ruminant" },
  { id:"yag_deterjan", ad:"Sabun/deterjan + bitkisel yağ karışımının içirilmesi",
    gerek:["parafin_likit"], tur:"ruminant" },

  /* --- Sindirim ve koruyucu --- */
  { id:"kaolin_ver", ad:"Kaolin–pektin gibi protektanların verilmesi",
    gerek:["kaolin_pektin"], tur:"hepsi" },
  { id:"parafin_ver", ad:"Parafin likit verilmesi",
    gerek:["parafin_likit"], tur:"hepsi" },
  { id:"antibiyotik_ver", ad:"Parenteral geniş spektrumlu antibiyotik uygulaması",
    gerek:["antibiyotik","enjektor"], tur:"hepsi" },
  { id:"antihistaminik_ver", ad:"Antihistaminik uygulaması",
    gerek:["antihistaminik"], tur:"hepsi" },
  { id:"kafein_ver", ad:"Kalp ve solunumu uyarmak için kafein uygulaması",
    gerek:["kafein"], tur:"ruminant" },

  /* --- Antidot --- */
  { id:"metilen_ver", ad:"%1'lik metilen mavisi solüsyonunun oral verilmesi",
    gerek:["metilen_mavisi"], tur:"ruminant" },
  { id:"atropin_ver", ad:"Atropin sülfatın normal dozun 2–3 katı İ.V. uygulanması",
    gerek:["atropin_sulfat","enjektor"], tur:"ruminant" },
  { id:"tiyosulfat_ver", ad:"Sodyum nitrit + sodyum tiyosülfat İ.V. uygulaması",
    gerek:["sodyum_tiyosulfat","enjektor"], tur:"ruminant" },
  { id:"aluminyum_ver", ad:"Alüminyum sülfat verilmesi (30 g/gün)",
    gerek:["aluminyum_sulfat"], tur:"ruminant" },
  { id:"furosemid_ver", ad:"Furosemid gibi diüretik uygulaması",
    gerek:["furosemid"], tur:"hepsi" },
  { id:"nisadir_ver", ad:"Yeme günde 5 g nişadır (amonyum klorür) eklenmesi",
    gerek:["nisadir"], tur:"ruminant" },
  { id:"idrar_sonda_uygula", ad:"Sonda ile biriken idrarın boşaltılması",
    gerek:["idrar_sondasi"], tur:"ruminant" },
  { id:"miknatis_uygula", ad:"Muffley'in mıknatıslı sondasının uygulanması",
    gerek:["miknatisli_sonda"], tur:"ruminant" },

  /* --- Bakım–besleme düzenlemeleri (malzeme gerektirmez) --- */
  { id:"kuru_ot_ver", ad:"İyi kaliteli kuru ot verilmesi",
    gerek:["kaliteli_kuru_ot"], tur:"hepsi" },
  { id:"kaba_yem_artir", ad:"Rasyonda kaba yem oranının ve partikül boyutunun artırılması",
    gerek:["kaba_yem_balyasi"], tur:"hepsi" },
  { id:"kesif_azalt", ad:"Konsantre (kesif) yem miktarının azaltılması",
    gerek:[], tur:"hepsi" },
  { id:"yem_kes", ad:"İlk gün yem kesilmesi, sadece kuru ot verilmesi",
    gerek:[], tur:"ruminant" },
  { id:"kademeli_alistir", ad:"Konsantre yeme kademeli olarak alıştırılması",
    gerek:[], tur:"hepsi" },
  { id:"temiz_su", ad:"Önünde sürekli temiz ve taze su bulundurulması",
    gerek:[], tur:"hepsi" },
  { id:"sut_duzeni", ad:"Süt/mama miktarının, sıcaklığının ve veriliş düzeninin ayarlanması",
    gerek:[], tur:"ruminant" },
  { id:"fermente_kes", ad:"Süt, mama ve konsantre yemin bir hafta kesilmesi",
    gerek:[], tur:"ruminant" },
  { id:"suruden_ayir", ad:"Hasta hayvanın sürüden ayrılması",
    gerek:[], tur:"hepsi" },
  { id:"kaynaktan_uzaklastir", ad:"Hayvanın zararlı kaynaktan/ortamdan uzaklaştırılması",
    gerek:[], tur:"hepsi" },
  { id:"pozisyon_degistir", ad:"Bol kuru altlık; 4–6 saatte bir yatış pozisyonunun değiştirilmesi",
    gerek:[], tur:"ruminant" },
  { id:"kas_masaji", ad:"Kas masajı ve askı ile ayağa kaldırma desteği",
    gerek:[], tur:"ruminant" },
  { id:"operasyon", ad:"Operasyon (abomasopeksi / rumenotomi / laparotomi)",
    gerek:[], tur:"ruminant" },
  { id:"stres_kaldir", ad:"Stres faktörlerinin ortadan kaldırılması",
    gerek:[], tur:"hepsi" },

  /* --- Kanatlılara özgü --- */
  { id:"kafesten_al", ad:"Hayvanın kafesten alınıp yerde beslenmesinin sağlanması",
    gerek:[], tur:"kanatli" },
  { id:"gaga_kesimi", ad:"7–10 gün içinde gaga kesimi uygulanması",
    gerek:[], tur:"kanatli" },
  { id:"isik_azalt", ad:"Kümes ışık şiddetinin azaltılması",
    gerek:[], tur:"kanatli" },
  { id:"metionin_ekle", ad:"Yeme amino asit (DL-methionin) ilavesi",
    gerek:[], tur:"kanatli" },
  { id:"selüloz_artir", ad:"Rasyonda selüloz miktarının yükseltilmesi",
    gerek:[], tur:"kanatli" },
  { id:"enerji_dusur", ad:"Rasyon enerji düzeyinin düşürülmesi, protein–amino asit dengesinin düzeltilmesi",
    gerek:[], tur:"kanatli" },
  { id:"protein_dusur", ad:"Rasyondaki protein düzeyinin düşürülmesi",
    gerek:[], tur:"kanatli" },
  { id:"ca_p_dengele", ad:"Rasyonda Ca:P oranının düzeltilmesi, fosfor düzeyinin artırılması",
    gerek:[], tur:"kanatli" },
  { id:"kufu_onle", ad:"Yemlerin küflenme, acılaşma ve mikotoksin yönünden kontrolü",
    gerek:[], tur:"hepsi" },
  { id:"cevre_duzelt", ad:"Kümeste optimum çevre koşullarının (sıcaklık, yoğunluk, havalandırma) sağlanması",
    gerek:[], tur:"kanatli" }
];

const TEDAVI_HARITA = {};
TEDAVILER.forEach(t => TEDAVI_HARITA[t.id] = t);
