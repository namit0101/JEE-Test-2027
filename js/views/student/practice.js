// A chapter test: instructions, then the questions with a timer, then the result with answers.
import { h, mount } from '../../lib/dom.js';
import { rich } from '../../lib/rich.js';
import { t } from '../../lib/i18n.js';
import { formatHMS } from '../../lib/timer.js';
import { findChapter } from '../../lib/board-study.js';
import { loadTests, makeSheet, markSheet, myPractice, savePractice, TEST_MINUTES } from '../../lib/practice.js';
import { openCourse, notFound, back, head, subjectName, classLine } from './board.js';

export default async function practice(root, { profile, params }) {
  const place = await openCourse(root, profile, params);
  if (!place) return undefined;
  const { course, base, p } = place;
  const chapter = findChapter(course, params.no)?.chapter;
  const questions = chapter && (await loadTests(course.subject, course.class_level))?.[chapter.no];
  if (!questions) { notFound(root, base, subjectName(course.subject)); return undefined; }

  const chapterHref = `${base}/${chapter.no}`;
  const key = `${course.subject}-${course.class_level}-${chapter.no}`;
  const top = () => [back(chapterHref, `${chapter.no}. ${chapter.name}`),
    head(`${t('ts.chapter_test')}: ${chapter.name}`, `${classLine(p)} · ${subjectName(course.subject)}`)];
  let ticker = null;
  const stop = () => { clearInterval(ticker); ticker = null; };

  function intro() {
    const mine = myPractice(profile.id)[key];
    mount(root, top(), h('div', { class: 'card', 'data-test': 'practice-intro' }, h('h2', {}, t('ts.instructions')),
      h('ul', {},
        h('li', {}, t('ts.rule_count', { n: questions.length, min: TEST_MINUTES })),
        h('li', {}, t('ts.rule_marks')),
        h('li', {}, t('ts.rule_time')),
        h('li', {}, t('ts.rule_saved'))),
      mine ? h('p', { class: 'muted' }, t('ts.best', { best: mine.best, max: mine.max, n: mine.attempts })) : null,
      h('p', { class: 'note-dark' }, t('ts.draft')),
      h('button', { class: 'btn btn-accent btn-lg', 'data-test': 'practice-start', onclick: start }, t('ts.start'))));
  }

  function start() {
    const sheet = makeSheet(questions);
    const answers = sheet.map(() => null);
    const ends = Date.now() + TEST_MINUTES * 60000;
    const clock = h('b', { class: 'pt-clock', role: 'timer' }, formatHMS(TEST_MINUTES * 60000));
    const finish = () => {
      if (ticker === null) return; // already finished
      stop();
      const result = markSheet(sheet, answers);
      savePractice(profile.id, key, result);
      showResult(sheet, answers, result);
    };
    mount(root, top(),
      h('div', { class: 'pt-bar', style: { top: `${(document.querySelector('.topbar')?.offsetHeight || 0) + 6}px` } }, h('span', {}, t('ts.time_left')), clock),
      sheet.map((x, i) => h('fieldset', { class: 'card pt-q', 'data-question': i + 1 },
        h('legend', {}, t('ts.question', { n: i + 1 })), rich(x.q),
        x.options.map((o, j) => h('label', { class: 'pt-opt' },
          h('input', { type: 'radio', name: `q${i}`, value: j, onchange: () => { answers[i] = j; } }), rich(o, 'span'))))),
      h('div', { class: 'bs-steps' }, h('span'), h('button', { class: 'btn btn-accent btn-lg', 'data-test': 'practice-submit', onclick: finish }, t('ts.submit'))));
    ticker = setInterval(() => {
      const left = Math.max(0, ends - Date.now());
      clock.textContent = formatHMS(left);
      if (!left) finish();
    }, 500);
    window.scrollTo(0, 0);
  }

  function showResult(sheet, answers, r) {
    mount(root, top(),
      h('div', { class: 'card', 'data-test': 'practice-result' }, h('h2', {}, t('ts.score', { score: r.score, max: r.max })),
        h('p', { class: 'muted' }, t('ts.counts', { right: r.score, wrong: r.wrong, skipped: r.skipped })),
        h('div', { class: 'toolbar' }, h('button', { class: 'btn btn-primary', onclick: intro }, t('ts.again')),
          h('a', { class: 'btn', href: `#${chapterHref}` }, t('ts.read_notes')))),
      h('div', { class: 'pt-answers' }, sheet.map((x, i) => {
        const state = answers[i] == null ? 'skipped' : answers[i] === x.correct ? 'right' : 'wrong';
        return h('div', { class: 'card pt-q', 'data-state': state },
          h('div', { class: 'toolbar' }, h('b', {}, t('ts.question', { n: i + 1 })), h('span', { class: `pt-tag pt-${state}` }, t(`ts.${state}`))),
          rich(x.q),
          state === 'wrong' ? h('p', {}, `${t('ts.your_answer')}: `, rich(x.options[answers[i]], 'span')) : null,
          h('p', {}, h('b', {}, `${t('ts.answer')}: `), rich(x.options[x.correct], 'span')),
          rich(x.why, 'p', 'muted'));
      })));
    window.scrollTo(0, 0);
  }

  intro();
  return stop;
}
