// "JEE 2027 Answer" tab, with a tab for each series (NEET, NDA, CUET): answer + full method for every question, by question-paper code.
// Admin only (answer keys). Also imports the paper sets into Supabase with the secret paper key.
import { api, IS_DEMO } from '../../api/index.js';
import { h, mount, field, toast, errorText, badge, emptyState, loading, select } from '../../lib/dom.js';
import { rich } from '../../lib/rich.js';
import { SUBJECT_LABEL } from '../../lib/scoring.js';
import { SERIES, seriesOf, codeIn, numberIn, subjectsOfCode } from '../../lib/series.js';

const NEW_SUBJECTS = '20261229000004_neet.sql and then 20261230000005_nda_cuet.sql';
const MIGRATION = { neet: '20261229000004_neet.sql', ndag: NEW_SUBJECTS, cuet: NEW_SUBJECTS };

export default async function answers(root, { params, navigate }) {
  const { paperByCode } = await import('../../lib/paper-sets.js');
  const series = seriesOf(params.code) || SERIES.jee;
  const SET_COUNT = series.count;
  const codes = Array.from({ length: SET_COUNT }, (_, i) => codeIn(series, i + 1));
  const code = codes[(numberIn(series, params.code) || 1) - 1];
  const no = numberIn(series, code);
  const SUBJECTS = subjectsOfCode(series, code);
  const imported = new Set((await api.admin.importedPaperCodes()).filter((c) => seriesOf(c) === series));
  let subject = 'all';
  let previewKey = ''; // Supabase mode: generate a not-yet-imported set locally with the secret key (never stored)

  const keyArea = h('div');
  const out = h('div');

  const codeSel = select(codes.map((c) => [c, `${c}${imported.has(c) ? '' : IS_DEMO ? '' : ' (not imported)'}`]), code, {
    onchange: (e) => navigate(`/admin/answers/${e.target.value}`), 'aria-label': 'Question paper code',
  });
  const subjSel = select([['all', 'All subjects'], ...SUBJECTS.map((s) => [s, SUBJECT_LABEL[s]])], subject, { onchange: (e) => { subject = e.target.value; draw(); }, 'aria-label': 'Subject' });

  let questions = null;
  async function load() {
    mount(out, loading('Loading answer key…'));
    try {
      if (IS_DEMO) questions = await api.admin.paperAnswers(code);
      else if (imported.has(code)) questions = await api.admin.paperAnswers(code);
      else if (previewKey) questions = paperByCode(code, { salt: previewKey }).questions;
      else questions = null;
      draw();
    } catch (e) { mount(out, h('p', { class: 'form-error' }, errorText(e))); }
  }

  function draw() {
    if (!questions) {
      mount(out, emptyState(`${code} has not been imported yet. Import it below, or enter your paper key to preview it.`));
      return;
    }
    const order = (q) => SUBJECTS.indexOf(q.subject) * 1000 + (q.section === 'A' ? 0 : 100) + q.position;
    const sorted = [...questions].sort((a, b) => order(a) - order(b));
    const shown = sorted.filter((q) => subject === 'all' || q.subject === subject);
    const byNumber = new Map(sorted.map((q, i) => [q, i + 1]));
    const keyTable = h('div', { class: 'card' }, h('h3', {}, `Quick answer key — ${code}`),
      h('div', { class: 'table-wrap' }, h('table', {},
        h('thead', {}, h('tr', {}, h('th', {}, 'Subject'), h('th', {}, 'Section A (MCQ) answers'), series.numerical ? h('th', {}, 'Section B (numerical) answers') : null)),
        h('tbody', {}, SUBJECTS.filter((s) => subject === 'all' || s === subject).map((s) => {
          const qs = sorted.filter((q) => q.subject === s);
          const keyOf = (q) => (q.qtype === 'mcq' ? 'ABCD'[q.correct_option] : String(q.correct_numeric));
          return h('tr', {}, h('td', {}, h('b', { class: `subject-${s}` }, SUBJECT_LABEL[s])),
            h('td', {}, qs.filter((q) => q.section === 'A').map((q) => `Q${byNumber.get(q)}: ${keyOf(q)}`).join('   ')),
            series.numerical ? h('td', {}, qs.filter((q) => q.section === 'B').map((q) => `Q${byNumber.get(q)}: ${keyOf(q)}`).join('   ')) : null);
        })))));
    mount(out, keyTable,
      shown.map((q) => h('div', { class: 'answer-key-item' },
        h('div', { class: 'qhead' }, h('b', {}, `Q${byNumber.get(q)}`), badge(SUBJECT_LABEL[q.subject], 'dark'),
          badge(q.section === 'A' ? 'Section A · MCQ' : 'Section B · Numerical', 'blue'), badge(`${q.chapter} — ${q.topic}`),
          badge(q.difficulty, q.difficulty === 'hard' ? 'bad' : q.difficulty === 'medium' ? 'warn' : 'ok')),
        rich(q.content),
        q.qtype === 'mcq' ? h('ol', { class: 'opts' }, q.options.map((o, i) => h('li', { class: i === q.correct_option ? 'correct' : '' }, `(${'ABCD'[i]}) `, rich(o, 'span')))) : null,
        h('div', { class: 'answer-line' }, h('b', {}, 'Answer: '),
          q.qtype === 'mcq' ? [`(${'ABCD'[q.correct_option]}) `, rich(q.options[q.correct_option], 'span')] : String(q.correct_numeric)),
        h('div', { class: 'method' }, h('b', {}, 'Method: '), rich(q.solution, 'span')))));
  }

  // ---------- Supabase mode: import panel ----------
  if (!IS_DEMO) {
    const progress = h('div', { class: 'progress', hidden: true }, h('span', { style: { width: '0%' } }));
    const status = h('small', { class: 'muted' });
    const keyInput = h('input', { type: 'password', autocomplete: 'off', placeholder: 'Your secret paper key', minlength: 12 });
    const from = h('input', { type: 'number', min: 1, max: SET_COUNT, value: 1 });
    const to = h('input', { type: 'number', min: 1, max: SET_COUNT, value: SET_COUNT });
    const publish = h('input', { type: 'checkbox', checked: true });
    mount(keyArea, h('details', { class: 'card no-print', open: imported.size === 0 },
      h('summary', {}, h('b', {}, `Import ${series.label} paper sets into the database (${imported.size} of ${SET_COUNT} imported)`)),
      MIGRATION[series.id] ? h('p', { class: 'note-dark' }, `First run supabase/migrations/${MIGRATION[series.id]} in Supabase. Without it the import stops, because the database does not know the new subjects yet.`) : null,
      h('p', { class: 'muted' }, 'The generator code is public, so every set is made from your secret paper key. Keep the key private and use the same key every time (store it in a password manager). It is never saved by this app.'),
      h('div', { class: 'form-grid' },
        field('Secret paper key (min. 12 characters)', keyInput),
        h('div', { class: 'form-grid' }, field('From set', from), field('To set', to))),
      h('label', { class: 'check' }, publish, 'Publish imported sets to students as paid papers'),
      h('div', { class: 'toolbar' },
        h('button', { class: 'btn btn-primary', onclick: async (e) => {
          if (keyInput.value.length < 12) { toast('Use a paper key of at least 12 characters', 'error'); return; }
          const a = parseInt(from.value, 10), b = parseInt(to.value, 10);
          if (!(a >= 1 && b <= SET_COUNT && a <= b)) { toast('Choose a valid range 1–100', 'error'); return; }
          e.target.disabled = true; progress.hidden = false;
          try {
            await api.admin.importPaperSets({ series: series.id, salt: keyInput.value, from: a, to: b, publish: publish.checked,
              onProgress: (n, total, c, what) => { progress.firstChild.style.width = `${(n / total) * 100}%`; status.textContent = `${c}: ${what} (${n}/${total})`; } });
            toast('Paper sets imported', 'ok');
            navigate(`/admin/answers/${code}`);
          } catch (ex) { toast(errorText(ex), 'error'); status.textContent = errorText(ex); }
          finally { e.target.disabled = false; }
        } }, 'Import sets'),
        h('button', { class: 'btn', onclick: () => { previewKey = keyInput.value; load(); } }, 'Preview selected set with this key'), status),
      progress));
  }

  mount(root,
    h('div', { class: 'page-head' },
      h('div', {}, h('h1', {}, `${series.id === 'jee' ? 'JEE' : series.label} 2027 Answer`), h('p', {}, `Answer and full method for every question, by question-paper code (${SET_COUNT} sets). Subjects in this set: ${SUBJECTS.map((s) => SUBJECT_LABEL[s]).join(", ")}. Admin only.`)),
      h('div', { class: 'toolbar no-print' }, codeSel, subjSel,
        h('button', { class: 'btn', disabled: no === 1, onclick: () => navigate(`/admin/answers/${codes[no - 2]}`) }, '‹ Prev'),
        h('button', { class: 'btn', disabled: no === SET_COUNT, onclick: () => navigate(`/admin/answers/${codes[no]}`) }, 'Next ›'),
        h('button', { class: 'btn btn-dark', onclick: () => window.print() }, 'Print / Save PDF'))),
    h('div', { class: 'tabs no-print' }, Object.values(SERIES).map((s) =>
      h('button', { class: s === series ? 'active' : '', 'data-series': s.id, onclick: () => navigate(`/admin/answers/${codeIn(s, 1)}`) }, s.label))),
    keyArea, out);
  await load();
}
