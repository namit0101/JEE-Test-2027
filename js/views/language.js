// First-open language screen (English / Hindi). The choice is kept on this device,
// and on the student's profile when they are signed in.
import { api } from '../api/index.js';
import { h, mount, toast, errorText } from '../lib/dom.js';
import { t, getLang, setLang, storedLang } from '../lib/i18n.js';
import { BRAND } from '../lib/site-info.js';

export const AFTER_LANG_KEY = 'app-after-lang';

export default async function languageScreen(root, { profile, navigate }) {
  let chosen = storedLang() || getLang();
  const title = h('h1', { id: 'lang-title' });
  const sub = h('p', { class: 'muted' });
  const go = h('button', { class: 'btn btn-accent btn-block btn-lg', type: 'button' });
  const choice = (code, label, hint) => h('button', {
    type: 'button', class: 'lang-btn', 'data-lang': code, 'aria-pressed': 'false', lang: code,
    onclick: () => { chosen = code; paint(); },
  }, h('b', {}, label), h('small', {}, hint));
  const en = choice('en', 'English', 'Study in English');
  const hi = choice('hi', 'हिन्दी', 'हिन्दी में पढ़ें');

  function paint() {
    // Preview the screen in the chosen language before saving.
    title.textContent = t('lang.title', {}, chosen);
    sub.textContent = t('lang.sub', {}, chosen);
    go.textContent = t('lang.continue', {}, chosen);
    for (const b of [en, hi]) {
      const on = b.dataset.lang === chosen;
      b.classList.toggle('selected', on); b.setAttribute('aria-pressed', String(on));
    }
  }

  go.addEventListener('click', async () => {
    setLang(chosen);
    if (profile && api.student?.setLanguage) {
      try { await api.student.setLanguage(chosen); } catch (e) { toast(errorText(e), 'error'); }
    }
    let next = '/about';
    try { next = sessionStorage.getItem(AFTER_LANG_KEY) || next; sessionStorage.removeItem(AFTER_LANG_KEY); } catch { /* ignore */ }
    if (next === '/language' || next === '/') next = profile ? '/home' : '/about';
    navigate(next);
  });

  mount(root, h('div', { class: 'lang-page' },
    h('div', { class: 'card lang-card', role: 'group', 'aria-labelledby': 'lang-title' },
      h('img', { src: 'assets/dtc-logo.png', alt: `${BRAND.name} logo`, class: 'lang-logo' }),
      title, sub,
      h('div', { class: 'lang-grid' }, en, hi),
      go)));
  paint();
}
