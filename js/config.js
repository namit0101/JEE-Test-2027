// Public frontend configuration.
//
// Only the Supabase project URL and the *anon* (public) key belong here.
// The anon key is safe in a browser because every table is protected by
// Row Level Security. NEVER put the service_role key in any frontend file.
//
// Leave SUPABASE_URL empty to run in DEMO MODE (data kept only in this browser).

export const CONFIG = {
  SUPABASE_URL: '',        // e.g. 'https://abcdefghijkl.supabase.co'
  SUPABASE_ANON_KEY: '',   // Project Settings -> API -> anon public key
  APP_NAME: 'JEE Main 2027 — Examination Portal',
};
