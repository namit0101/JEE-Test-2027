// Chooses the backend: Supabase when configured, otherwise the in-browser demo.
import { CONFIG } from '../config.js';

const useSupabase = Boolean(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY);

if (/service_role/i.test(CONFIG.SUPABASE_ANON_KEY) || isServiceRoleJwt(CONFIG.SUPABASE_ANON_KEY)) {
  // Fail closed: refuse to run with a privileged key in the browser.
  document.body.textContent = 'Configuration error: a service_role key was placed in js/config.js. Remove it and use the anon key.';
  throw new Error('service_role key in frontend config');
}

export const api = useSupabase
  ? (await import('./supabase.js')).createSupabaseApi(CONFIG)
  : (await import('./demo.js')).createDemoApi();

export const IS_DEMO = !useSupabase;

function isServiceRoleJwt(key) {
  try {
    const payload = JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.role === 'service_role';
  } catch { return false; }
}
