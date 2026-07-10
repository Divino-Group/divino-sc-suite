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
  SUPABASE_URL: "https://pdqozmjfoldluipzqrqj.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBkcW96bWpmb2xkbHVpcHpxcnFqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM2MzA5MjQsImV4cCI6MjA5OTIwNjkyNH0.sJ1dE4lIEpZjW1haEBF45vZn-ByabUvD74Z4CcWDD9U",

  // Biarkan apa adanya kecuali kamu tahu mau mengubahnya:
  TABLE: "app_state",
  ROW_ID: "divino-sc-calculator-v1"
};
