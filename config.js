/* ============================================================
   Divino SC Suite — Supabase connection
   ------------------------------------------------------------
   Isi dua nilai di bawah ini dengan punyamu sendiri.
   Ambil dari: Supabase Dashboard -> Project Settings -> API
     - SUPABASE_URL      = "Project URL"      (mis. https://abcd1234.supabase.co)
     - SUPABASE_ANON_KEY = "anon public" key  (kunci panjang yang diawali eyJ...)

   Catatan:
   - Kunci "anon" MEMANG dirancang untuk dipakai di browser / publik. Aman
     dicommit ke repo. JANGAN pernah pakai kunci "service_role" di sini.
   - Kalau kedua nilai dibiarkan kosong, aplikasi tetap jalan penuh secara
     OFFLINE (data cuma di browser ini). Isi nilainya untuk aktifkan sinkron
     cloud lintas perangkat.
   ============================================================ */
window.DIVINO_CONFIG = {
  SUPABASE_URL: "",       // <-- tempel Project URL di sini
  SUPABASE_ANON_KEY: "",  // <-- tempel anon public key di sini

  // Biarkan apa adanya kecuali kamu tahu mau mengubahnya:
  TABLE: "app_state",
  ROW_ID: "divino-sc-calculator-v1"
};
