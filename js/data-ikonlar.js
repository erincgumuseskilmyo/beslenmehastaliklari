/* =========================================================
   RENKLİ İKON LİSTESİ
   Bu adların assets/img/ekipman/ altında renkli PNG karşılığı
   vardır ve oyunda CSS maskesi yerine doğrudan görsel olarak
   çizilirler. Listede olmayan ikonlar (ui_*, ch_*) eski tek
   renkli SVG maskesiyle çizilmeye devam eder.
   ========================================================= */
const RENKLI_IKONLAR = new Set([
  "aluminyum_sulfat", "antibiyotik", "antihistaminik", "atropin_sulfat",
  "bakir_preparati", "bhba_olcer", "deksametazon", "dekstroz",
  "dikalsiyum_fosfat", "drenc_sisesi", "el_feneri", "enjektor",
  "furosemid", "hidrojen_peroksit", "idrar_sondasi", "kaba_yem_balyasi",
  "kafein", "kaliteli_kuru_ot", "kalsiyum_borogluconat", "kalsiyum_magnezyum",
  "kaolin_pektin", "keton_strip", "l_karnitin", "laktatli_ringer",
  "magnezyum_oksit", "metal_dedektor", "metilen_mavisi", "miknatisli_sonda",
  "mikroskop", "muayene_sopasi", "nisadir", "nitrat_test_kiti",
  "oral_elektrolit", "parafin_likit", "perkusyon_cekici", "ph_metre",
  "pikrat_test_kiti", "potasyum_klorur", "probiyotik_maya", "propilen_glikol",
  "rektal_eldiven", "rumen_sondasi", "serum_seti", "sirke",
  "sodyum_bikarbonat", "sodyum_tiyosulfat", "steteskop", "taze_rumen_icerigi",
  "termometre", "trokar", "ultrason", "vitamin_a",
  "vitamin_b1", "vitamin_e_selenyum", "vks_karti", "yem_ornegi_kabi"
]);
