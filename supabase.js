
const SUPABASE_URL =
  'https://iiotkszszjscfmhdmcnd.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_dHJlezi5Aq1o0ateq-sE5Q_HQFFcTYT';

const { createClient } = window.supabase;

window.jumboJaySupabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

console.log('JumboJay Supabase connected');
