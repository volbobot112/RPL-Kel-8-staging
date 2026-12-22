const PRODUCTION = window.location.pathname.toLowerCase().startsWith("/rpl-kel-8-/");

const SUPABASE_URL = PRODUCTION
  ? "https://mmtlvtbsgsmroqmxkilv.supabase.co"
  : "URL_PROYEK_STAGING";
const SUPABASE_KEY = PRODUCTION
  ? "sb_publishable_ZZfSAwOfVaFdUzs_76g7nw_YRMCJYOV"
  : "GANTI_DENGAN_KEY_STAGING";

if (!PRODUCTION) document.title = "[STAGING] " + document.title;
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);