// Question-paper set generator: 100 sets (JEE27-001 … JEE27-100).
//
// Each set has Physics, Chemistry and Mathematics with the JEE Main Paper 1
// pattern: Section A = 20 MCQs, Section B = 5 numerical per subject (75 total).
//
// Every question comes from a template that COMPUTES its answer from the
// randomly chosen values and writes the full method. Answers are therefore
// derived, not typed. Generation is deterministic: the same code always
// gives the same paper, so the answer key can be regenerated at any time.

import { SUBJECTS } from './scoring.js';

export const SET_COUNT = 100;
export const paperCode = (n) => `JEE27-${String(n).padStart(3, '0')}`;
export const setNoFromCode = (code) => {
  const m = /^JEE27-(\d{3})$/.exec(String(code).trim().toUpperCase());
  const n = m ? Number(m[1]) : NaN;
  return n >= 1 && n <= SET_COUNT ? n : null;
};

// ---------------- deterministic RNG ----------------
export function rng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return withHelpers(next);
}

/** int, pick and shuffle on top of a random function. */
export function withHelpers(next) {
  return {
    next,
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    shuffle: (arr) => {
      const a2 = arr.slice();
      for (let i = a2.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a2[i], a2[j]] = [a2[j], a2[i]]; }
      return a2;
    },
  };
}

// ---------------- formatting helpers ----------------
const R = String.raw;
export const fmt = (x) => {
  if (typeof x !== 'number') return String(x);
  const v = Math.round(x * 1e4) / 1e4;
  return Object.is(v, -0) ? '0' : String(v);
};
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
/** LaTeX fraction string, simplified; integer when it divides. */
export function frac(n, d) {
  if (d === 0) throw new Error('frac: zero denominator');
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1; n /= g; d /= g;
  if (d === 1) return `$${n}$`;
  return n < 0 ? R`$-\frac{${-n}}{${d}}$` : R`$\frac{${n}}{${d}}$`;
}
const signed = (n) => (n > 0 ? `+${n}` : String(n));
/** "+ 3x", "- 3x", "" for building equations. */
const term = (coef, sym) => (coef === 0 ? '' : `${coef > 0 ? ' + ' : ' - '}${Math.abs(coef) === 1 && sym ? '' : Math.abs(coef)}${sym}`);
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const nCr = (n, k) => (k < 0 || k > n ? 0 : Math.round(fact(n) / (fact(k) * fact(n - k))));
const nPr = (n, k) => Math.round(fact(n) / fact(n - k));
const LETTERS = 'ABCD';

// =====================================================================
// PHYSICS
// =====================================================================
const PHY_MCQ = [
  (r) => { const a = r.pick([2, 4, 6, 8]), t = r.pick([2, 3, 4, 5, 6]); const s = (a * t * t) / 2;
    return { chapter: 'Kinematics', topic: 'Equations of motion', difficulty: 'easy', unit: ' m',
      content: R`A particle starts from rest and moves with a uniform acceleration of $${a}\,\text{m/s}^2$. The distance covered in the first $${t}\,\text{s}$ is:`,
      ans: s, wrong: [a * t * t, a * t, (a * t) / 2, s + a],
      solution: R`Using $s = ut + \tfrac12 at^2$ with $u = 0$: $s = \tfrac12 (${a})(${t})^2 = ${s}\,\text{m}$.` }; },
  (r) => { const t = r.int(1, 6); const h = 5 * t * t;
    return { chapter: 'Kinematics', topic: 'Free fall', difficulty: 'easy', unit: ' m',
      content: R`A stone is dropped from rest from the top of a tower and reaches the ground in $${t}\,\text{s}$. Taking $g = 10\,\text{m/s}^2$, the height of the tower is:`,
      ans: h, wrong: [10 * t * t, 5 * t, 10 * t, 2.5 * t * t],
      solution: R`$h = \tfrac12 g t^2 = \tfrac12 (10)(${t})^2 = ${h}\,\text{m}$.` }; },
  (r) => { const u = r.pick([10, 20, 30, 40]); const R0 = (u * u) / 10;
    return { chapter: 'Motion in a Plane', topic: 'Projectile motion', difficulty: 'medium', unit: ' m',
      content: R`A ball is projected with speed $${u}\,\text{m/s}$ at the angle that gives maximum horizontal range. With $g = 10\,\text{m/s}^2$, the maximum range is:`,
      ans: R0, wrong: [R0 / 2, R0 * 2, R0 / 4],
      solution: R`Maximum range occurs at $45^\circ$: $R_{max} = \dfrac{u^2}{g} = \dfrac{${u}^2}{10} = ${R0}\,\text{m}$.` }; },
  (r) => { const m = r.pick([2, 4, 5]), a = r.pick([3, 4, 6]); const F = m * a;
    return { chapter: 'Laws of Motion', topic: "Newton's second law", difficulty: 'easy', unit: R` m/s²`,
      content: R`A net force of $${F}\,\text{N}$ acts on a body of mass $${m}\,\text{kg}$. The acceleration of the body is:`,
      ans: a, wrong: [F * m, a * 2, a / 2, a + m],
      solution: R`$a = \dfrac{F}{m} = \dfrac{${F}}{${m}} = ${a}\,\text{m/s}^2$.` }; },
  (r) => { const mu = r.pick([0.1, 0.2, 0.25, 0.4, 0.5]), m = r.pick([2, 4, 5, 10]); const f = Math.round(mu * m * 10 * 100) / 100;
    return { chapter: 'Laws of Motion', topic: 'Friction', difficulty: 'easy', unit: ' N',
      content: R`A block of mass $${m}\,\text{kg}$ rests on a horizontal surface with coefficient of static friction $${mu}$. Taking $g = 10\,\text{m/s}^2$, the maximum static friction force is:`,
      ans: f, wrong: [mu * m, m * 10, f / 2, f * 2],
      solution: R`$f_{max} = \mu N = \mu mg = ${mu} \times ${m} \times 10 = ${fmt(f)}\,\text{N}$.` }; },
  (r) => { const F = r.pick([10, 20, 40, 50]), d = r.pick([2, 4, 5]); const W = (F * d) / 2;
    return { chapter: 'Work, Energy and Power', topic: 'Work done', difficulty: 'easy', unit: ' J',
      content: R`A force of $${F}\,\text{N}$ acting at $60^\circ$ to the direction of motion moves a body through $${d}\,\text{m}$. The work done is:`,
      ans: W, wrong: [F * d, W / 2, 2 * F * d, W + F],
      solution: R`$W = Fd\cos\theta = ${F} \times ${d} \times \cos 60^\circ = ${F * d} \times \tfrac12 = ${W}\,\text{J}$.` }; },
  (r) => { const m = r.pick([10, 20, 50]), h = r.pick([5, 10, 20]), t = r.pick([2, 5, 10]); const P = (m * 10 * h) / t;
    return { chapter: 'Work, Energy and Power', topic: 'Power', difficulty: 'easy', unit: ' W',
      content: R`A motor lifts a load of $${m}\,\text{kg}$ through a height of $${h}\,\text{m}$ in $${t}\,\text{s}$ at constant speed. Taking $g = 10\,\text{m/s}^2$, the power delivered is:`,
      ans: P, wrong: [(m * h) / t, m * 10 * h, P / 2, P * 2],
      solution: R`$P = \dfrac{mgh}{t} = \dfrac{${m} \times 10 \times ${h}}{${t}} = ${fmt(P)}\,\text{W}$.` }; },
  (r) => { const m1 = r.pick([1, 2, 3]), m2 = r.pick([1, 2, 3]), k = r.pick([2, 3, 4]); const v1 = (m1 + m2) * k; const v = m1 * k;
    return { chapter: 'System of Particles', topic: 'Conservation of momentum', difficulty: 'medium', unit: ' m/s',
      content: R`A body of mass $${m1}\,\text{kg}$ moving at $${v1}\,\text{m/s}$ collides with a stationary body of mass $${m2}\,\text{kg}$ and the two stick together. Their common velocity after collision is:`,
      ans: v, wrong: [v1, v1 / 2, m2 * k, v * 2],
      solution: R`Momentum is conserved: $${m1} \times ${v1} = (${m1} + ${m2})v \Rightarrow v = \dfrac{${m1 * v1}}{${m1 + m2}} = ${v}\,\text{m/s}$.` }; },
  (r) => { const m = r.pick([1, 2, 5]), v = r.pick([2, 4, 6, 10]), rad = r.pick([1, 2, 4]); const F = (m * v * v) / rad;
    return { chapter: 'Laws of Motion', topic: 'Circular motion', difficulty: 'easy', unit: ' N',
      content: R`A body of mass $${m}\,\text{kg}$ moves in a circle of radius $${rad}\,\text{m}$ with a constant speed of $${v}\,\text{m/s}$. The centripetal force on it is:`,
      ans: F, wrong: [(m * v) / rad, m * v * v * rad, F / 2, F * 2],
      solution: R`$F = \dfrac{mv^2}{r} = \dfrac{${m} \times ${v}^2}{${rad}} = ${fmt(F)}\,\text{N}$.` }; },
  (r) => { const k = r.pick([1, 2, 3]); const d = (1 + k) ** 2;
    return { chapter: 'Gravitation', topic: 'Variation of g', difficulty: 'medium',
      content: R`If $g$ is the acceleration due to gravity on the Earth's surface, its value at a height $h = ${k === 1 ? '' : k}R$ above the surface ($R$ = radius of Earth) is:`,
      ans: `$g/${d}$`, wrong: [`$g/${1 + k}$`, `$g/${2 * (1 + k)}$`, `$g/${d + 1}$`, `$g/${(1 + k) ** 3}$`],
      solution: R`$g_h = \dfrac{g}{(1 + h/R)^2} = \dfrac{g}{(1 + ${k})^2} = \dfrac{g}{${d}}$.` }; },
  (r) => { const n = r.pick([2, 3, 4]);
    return { chapter: 'Oscillations', topic: 'Spring-mass system', difficulty: 'medium',
      content: R`The time period of a spring–mass system is $T$. If the mass is made $${n * n}$ times, keeping the spring the same, the new time period is:`,
      ans: `$${n}T$`, wrong: [`$${n * n}T$`, `$T/${n}$`, R`$\sqrt{${n}}\,T$`],
      solution: R`$T = 2\pi\sqrt{m/k} \propto \sqrt m$. So $T' = \sqrt{${n * n}}\,T = ${n}T$.` }; },
  (r) => { const R0 = r.pick([2, 3, 4, 6]), I = r.pick([2, 3, 4, 6]); const V = R0 * I;
    return { chapter: 'Current Electricity', topic: "Ohm's law", difficulty: 'easy', unit: ' A',
      content: R`A potential difference of $${V}\,\text{V}$ is applied across a resistor of $${R0}\,\Omega$. The current through it is:`,
      ans: I, wrong: [V * R0, R0 / V, I / 2, I * 2],
      solution: R`$I = \dfrac{V}{R} = \dfrac{${V}}{${R0}} = ${I}\,\text{A}$.` }; },
  (r) => { const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9); const s = a + b + c;
    return { chapter: 'Current Electricity', topic: 'Series combination', difficulty: 'easy', unit: ' Ω',
      content: R`Three resistors of $${a}\,\Omega$, $${b}\,\Omega$ and $${c}\,\Omega$ are connected in series. The equivalent resistance is:`,
      ans: s, wrong: [s - a, s + b, a * b, Math.max(a, b, c)],
      solution: R`In series, $R = R_1 + R_2 + R_3 = ${a} + ${b} + ${c} = ${s}\,\Omega$.` }; },
  (r) => { const R0 = r.pick([6, 12, 24, 60]), n = r.pick([2, 3, 4, 6]); const Req = R0 / n;
    return { chapter: 'Current Electricity', topic: 'Parallel combination', difficulty: 'easy', unit: ' Ω',
      content: R`$${n}$ identical resistors, each of $${R0}\,\Omega$, are connected in parallel. The equivalent resistance is:`,
      ans: Req, wrong: [n * R0, R0, Req / 2, R0 / (n * n)],
      solution: R`For $n$ equal resistors in parallel, $R_{eq} = R/n = ${R0}/${n} = ${fmt(Req)}\,\Omega$.` }; },
  (r) => { const V = r.pick([10, 20, 40]), R0 = r.pick([2, 4, 5, 10]); const P = (V * V) / R0;
    return { chapter: 'Current Electricity', topic: 'Electric power', difficulty: 'easy', unit: ' W',
      content: R`A resistor of $${R0}\,\Omega$ is connected across a $${V}\,\text{V}$ supply. The power dissipated is:`,
      ans: P, wrong: [V / R0, V * R0, P / 2, P * 2],
      solution: R`$P = \dfrac{V^2}{R} = \dfrac{${V}^2}{${R0}} = ${fmt(P)}\,\text{W}$.` }; },
  (r) => { const [c1, c2] = r.pick([[3, 6], [4, 12], [6, 12], [2, 2], [10, 15], [6, 3], [20, 30]]); const C = (c1 * c2) / (c1 + c2);
    return { chapter: 'Electrostatic Potential and Capacitance', topic: 'Capacitors in series', difficulty: 'easy', unit: ' μF',
      content: R`Capacitors of $${c1}\,\mu\text{F}$ and $${c2}\,\mu\text{F}$ are connected in series. The equivalent capacitance is:`,
      ans: C, wrong: [c1 + c2, (c1 + c2) / 2, C * 2, c1 * c2],
      solution: R`$\dfrac{1}{C} = \dfrac1{${c1}} + \dfrac1{${c2}} \Rightarrow C = \dfrac{${c1} \times ${c2}}{${c1} + ${c2}} = ${fmt(C)}\,\mu\text{F}$.` }; },
  (r) => { const k = r.pick([2, 3, 4]);
    return { chapter: 'Electric Charges and Fields', topic: "Coulomb's law", difficulty: 'easy',
      content: R`The electrostatic force between two point charges is $F$. If the distance between them is made $${k}$ times, the force becomes:`,
      ans: `$F/${k * k}$`, wrong: [`$F/${k}$`, `$${k}F$`, `$${k * k}F$`],
      solution: R`$F \propto \dfrac{1}{r^2}$, so $F' = \dfrac{F}{${k}^2} = \dfrac{F}{${k * k}}$.` }; },
  (r) => { const f = r.pick([10, 20, 25, 40, 50, 100]); const P = 100 / f;
    return { chapter: 'Ray Optics', topic: 'Power of a lens', difficulty: 'easy', unit: ' D',
      content: R`A convex lens has a focal length of $${f}\,\text{cm}$. Its power is:`,
      ans: P, wrong: [f / 100, -P, P * 10, P / 10],
      solution: R`$P = \dfrac{100}{f\,(\text{cm})} = \dfrac{100}{${f}} = ${fmt(P)}\,\text{D}$.` }; },
  (r) => { const E = r.pick([4, 5, 6]), phi = r.pick([1.5, 2, 2.5, 3]); const K = E - phi;
    return { chapter: 'Dual Nature of Radiation', topic: 'Photoelectric effect', difficulty: 'easy', unit: ' eV',
      content: R`Photons of energy $${E}\,\text{eV}$ fall on a metal of work function $${phi}\,\text{eV}$. The maximum kinetic energy of the emitted photoelectrons is:`,
      ans: K, wrong: [E + phi, phi, E, K / 2],
      solution: R`$K_{max} = h\nu - \phi = ${E} - ${phi} = ${fmt(K)}\,\text{eV}$.` }; },
  (r) => { const N0 = r.pick([800, 1600, 3200]), n = r.pick([2, 3, 4]), T = r.pick([5, 10, 20]); const N = N0 / 2 ** n;
    return { chapter: 'Nuclei', topic: 'Radioactive decay', difficulty: 'medium', unit: ' nuclei',
      content: R`A radioactive sample has $${N0}$ undecayed nuclei and a half-life of $${T}\,\text{min}$. The number of undecayed nuclei left after $${n * T}\,\text{min}$ is:`,
      ans: N, wrong: [N0 / 2 ** (n - 1), N0 / 2 ** (n + 1), N0 / n, N0 / (2 * n)],
      solution: R`$t/T_{1/2} = ${n * T}/${T} = ${n}$ half-lives, so $N = N_0/2^{${n}} = ${N0}/${2 ** n} = ${fmt(N)}$.` }; },
  (r) => { const [Th, Tc] = r.pick([[500, 300], [400, 300], [600, 300], [800, 600], [1000, 600], [500, 400]]); const eta = Math.round((1 - Tc / Th) * 100);
    return { chapter: 'Thermodynamics', topic: 'Carnot engine', difficulty: 'medium', unit: '%',
      content: R`A Carnot engine works between a source at $${Th}\,\text{K}$ and a sink at $${Tc}\,\text{K}$. Its efficiency is:`,
      ans: eta, wrong: [Math.round((Tc / Th) * 100), 100 - eta + 10, eta / 2, eta + 10],
      solution: R`$\eta = 1 - \dfrac{T_C}{T_H} = 1 - \dfrac{${Tc}}{${Th}} = ${eta / 100} = ${eta}\%$.` }; },
  (r) => { const f = r.pick([100, 200, 250, 500]), lam = r.pick([0.5, 1, 1.5, 2]); const v = f * lam;
    return { chapter: 'Waves', topic: 'Wave speed', difficulty: 'easy', unit: ' m/s',
      content: R`A wave of frequency $${f}\,\text{Hz}$ has a wavelength of $${lam}\,\text{m}$. Its speed is:`,
      ans: v, wrong: [f / lam, 2 * v, v / 2],
      solution: R`$v = f\lambda = ${f} \times ${lam} = ${fmt(v)}\,\text{m/s}$.` }; },
];

const PHY_NUM = [
  (r) => { const m = r.pick([2, 4, 6, 10]), v = r.pick([2, 3, 4, 5, 10]); const K = (m * v * v) / 2;
    return { chapter: 'Work, Energy and Power', topic: 'Kinetic energy', difficulty: 'easy',
      content: R`A body of mass $${m}\,\text{kg}$ moves with a speed of $${v}\,\text{m/s}$. Its kinetic energy (in joules) is ________.`,
      ans: K, solution: R`$K = \tfrac12 mv^2 = \tfrac12 (${m})(${v})^2 = ${K}\,\text{J}$.` }; },
  (r) => { const C = r.pick([2, 4, 6, 10]), V = r.pick([5, 10, 20]); const U = (C * V * V) / 2;
    return { chapter: 'Electrostatic Potential and Capacitance', topic: 'Energy stored', difficulty: 'easy',
      content: R`A $${C}\,\mu\text{F}$ capacitor is charged to $${V}\,\text{V}$. The energy stored in it (in $\mu\text{J}$) is ________.`,
      ans: U, solution: R`$U = \tfrac12 CV^2 = \tfrac12 (${C}\,\mu\text{F})(${V})^2 = ${U}\,\mu\text{J}$.` }; },
  (r) => { const m = r.pick([1, 2, 5]), dT = r.pick([10, 20, 50]); const Q = (m * dT * 42) / 10;
    return { chapter: 'Thermal Properties of Matter', topic: 'Specific heat', difficulty: 'easy',
      content: R`The heat required (in kJ) to raise the temperature of $${m}\,\text{kg}$ of water by $${dT}^\circ\text{C}$ is ________. (Specific heat of water $= 4200\,\text{J kg}^{-1}\text{K}^{-1}$)`,
      ans: Q, solution: R`$Q = mc\Delta T = ${m} \times 4200 \times ${dT} = ${Q * 1000}\,\text{J} = ${Q}\,\text{kJ}$.` }; },
  (r) => { const n = r.int(1, 6); const h = 5 * n * n;
    return { chapter: 'Kinematics', topic: 'Free fall', difficulty: 'easy',
      content: R`A ball is dropped from rest from a height of $${h}\,\text{m}$. Taking $g = 10\,\text{m/s}^2$, the time taken (in seconds) to reach the ground is ________.`,
      ans: n, solution: R`$h = \tfrac12 g t^2 \Rightarrow t = \sqrt{2h/g} = \sqrt{${2 * h}/10} = \sqrt{${n * n}} = ${n}\,\text{s}$.` }; },
  (r) => { const [L, f] = r.pick([[0.85, 100], [0.425, 200], [0.17, 500], [1.7, 50], [0.34, 250], [0.5, 170]]);
    return { chapter: 'Waves', topic: 'Organ pipes', difficulty: 'medium',
      content: R`A pipe closed at one end has a length of $${L}\,\text{m}$. If the speed of sound in air is $340\,\text{m/s}$, the fundamental frequency (in Hz) is ________.`,
      ans: f, solution: R`For a closed pipe, $f_1 = \dfrac{v}{4L} = \dfrac{340}{4 \times ${L}} = ${f}\,\text{Hz}$.` }; },
  (r) => { const h = r.pick([2, 5, 10, 20, 50]); const P = 10 * h;
    return { chapter: 'Mechanical Properties of Fluids', topic: 'Hydrostatic pressure', difficulty: 'easy',
      content: R`The gauge pressure (in kPa) at a depth of $${h}\,\text{m}$ below the surface of water is ________. ($\rho = 1000\,\text{kg/m}^3$, $g = 10\,\text{m/s}^2$)`,
      ans: P, solution: R`$P = \rho g h = 1000 \times 10 \times ${h} = ${P * 1000}\,\text{Pa} = ${P}\,\text{kPa}$.` }; },
];

// =====================================================================
// CHEMISTRY
// =====================================================================
const COMPOUNDS = [['CO_2', 44], ['H_2O', 18], ['NaOH', 40], ['CaCO_3', 100], ['NH_3', 17], ['CH_4', 16]];
const HYB = [['CH_4', 'sp^3'], ['C_2H_4', 'sp^2'], ['C_2H_2', 'sp'], ['BF_3', 'sp^2'], ['BeCl_2', 'sp'], ['NH_3', 'sp^3'], ['H_2O', 'sp^3'], ['CO_2', 'sp'], ['SF_6', 'sp^3d^2'], ['PCl_5', 'sp^3d']];
const HYB_ALL = ['sp', 'sp^2', 'sp^3', 'sp^3d', 'sp^3d^2'];
const SHAPES = [['CH_4', 'Tetrahedral'], ['NH_3', 'Trigonal pyramidal'], ['H_2O', 'Bent (V-shaped)'], ['BF_3', 'Trigonal planar'], ['CO_2', 'Linear'], ['SF_6', 'Octahedral'], ['PCl_5', 'Trigonal bipyramidal'], ['XeF_4', 'Square planar']];
const OX = [['KMnO_4', 'Mn', 7], ['K_2Cr_2O_7', 'Cr', 6], ['H_2SO_4', 'S', 6], ['HNO_3', 'N', 5], ['NH_3', 'N', -3], ['H_2O_2', 'O', -1], ['SO_2', 'S', 4], ['CrO_3', 'Cr', 6], ['MnO_2', 'Mn', 4], ['Fe_2O_3', 'Fe', 3], ['NaH', 'H', -1], ['OF_2', 'O', 2], ['HClO_4', 'Cl', 7]];
const GROUPS = [[11, 1], [12, 2], [13, 13], [14, 14], [15, 15], [16, 16], [17, 17], [18, 18], [19, 1], [20, 2], [9, 17], [7, 15]];
const ALKANES = ['Methane', 'Ethane', 'Propane', 'Butane', 'Pentane', 'Hexane', 'Heptane', 'Octane'];
const FUNC = [['CH_3CH_2OH', 'Alcohol'], ['CH_3CHO', 'Aldehyde'], ['CH_3COOH', 'Carboxylic acid'], ['CH_3COCH_3', 'Ketone'], ['CH_3NH_2', 'Amine'], ['CH_3COOCH_3', 'Ester'], ['CH_3OCH_3', 'Ether']];
const ATOMS = [['H_2O', 3], ['CO_2', 3], ['NH_3', 4], ['CH_4', 5], ['H_2SO_4', 7], ['C_6H_{12}O_6', 24], ['O_2', 2]];
const TRENDS = [
  ['Which of the following has the highest electronegativity?', 'F', ['O', 'N', 'Cl'], 'Electronegativity increases across a period and decreases down a group; fluorine is the most electronegative element (3.98 on the Pauling scale).'],
  ['Which of the following has the largest atomic radius?', 'Cs', ['Li', 'Na', 'K'], 'Atomic radius increases down a group as new shells are added; Cs is lowest in Group 1 among these.'],
  ['Which of the following has the highest first ionisation enthalpy?', 'He', ['Ne', 'Ar', 'H'], 'He has a very small, completely filled $1s^2$ shell with no shielding, giving the highest first ionisation enthalpy of all elements.'],
  ['Which of the following elements is a metalloid?', 'Si', ['Na', 'S', 'Ca'], 'Silicon shows properties intermediate between metals and non-metals.'],
  ['Which of the following is the most electropositive element?', 'Cs', ['F', 'O', 'Mg'], 'Electropositive character increases down Group 1; Cs loses its valence electron most easily.'],
];
const VANT = [['NaCl', 2], ['CaCl_2', 3], ['K_2SO_4', 3], [R`\text{glucose}`, 1], ['AlCl_3', 4], [R`\text{urea}`, 1], ['MgSO_4', 2], ['K_4[Fe(CN)_6]', 5]];
const ISOMERS = [[4, 2], [5, 3], [6, 5], [7, 9]];
const CELLS = [['Cu', 0.34, 'Zn', -0.76], ['Ag', 0.80, 'Cu', 0.34], ['Ag', 0.80, 'Zn', -0.76], ['Cu', 0.34, 'Fe', -0.44], ['Ag', 0.80, 'Fe', -0.44], ['Cu', 0.34, 'Mg', -2.37]];
const ce = (f) => R`$\mathrm{${f}}$`;

const CHE_MCQ = [
  (r) => { const [f, M] = r.pick(COMPOUNDS), n = r.pick([0.25, 0.5, 1, 2, 3]); const mass = M * n;
    return { chapter: 'Some Basic Concepts of Chemistry', topic: 'Mole concept', difficulty: 'easy', unit: ' mol',
      content: R`The number of moles present in $${fmt(mass)}\,\text{g}$ of ${ce(f)} (molar mass $${M}\,\text{g mol}^{-1}$) is:`,
      ans: n, wrong: [n * 2, n / 2, n + 1, mass],
      solution: R`$n = \dfrac{\text{mass}}{M} = \dfrac{${fmt(mass)}}{${M}} = ${fmt(n)}\,\text{mol}$.` }; },
  (r) => { const n = r.pick([0.1, 0.2, 0.5, 1]), V = r.pick([250, 500, 1000]); const Mo = n / (V / 1000); const g = n * 40;
    return { chapter: 'Some Basic Concepts of Chemistry', topic: 'Molarity', difficulty: 'easy', unit: ' M',
      content: R`$${fmt(g)}\,\text{g}$ of NaOH (molar mass $40\,\text{g mol}^{-1}$) is dissolved in water to make $${V}\,\text{mL}$ of solution. The molarity is:`,
      ans: Mo, wrong: [n, Mo * 2, Mo / 2, g / V],
      solution: R`$n = ${fmt(g)}/40 = ${fmt(n)}\,\text{mol}$; $M = \dfrac{n}{V(\text{L})} = \dfrac{${fmt(n)}}{${V / 1000}} = ${fmt(Mo)}\,\text{M}$.` }; },
  (r) => { const x = r.int(1, 5);
    return { chapter: 'Equilibrium', topic: 'pH of strong acids', difficulty: 'easy',
      content: R`The pH of a $10^{-${x}}\,\text{M}$ HCl solution at $25^\circ\text{C}$ is:`,
      ans: x, wrong: [14 - x, x + 1, x + 2, x - 1 > 0 ? x - 1 : 7],
      solution: R`HCl ionises completely, so $[\text{H}^+] = 10^{-${x}}\,\text{M}$ and $\text{pH} = -\log[\text{H}^+] = ${x}$.` }; },
  (r) => { const x = r.int(1, 4); const pH = 14 - x;
    return { chapter: 'Equilibrium', topic: 'pH of strong bases', difficulty: 'easy',
      content: R`The pH of a $10^{-${x}}\,\text{M}$ NaOH solution at $25^\circ\text{C}$ is:`,
      ans: pH, wrong: [x, pH + 1, pH - 1, 7],
      solution: R`$[\text{OH}^-] = 10^{-${x}}$, so $\text{pOH} = ${x}$ and $\text{pH} = 14 - ${x} = ${pH}$.` }; },
  (r) => { const [f, h] = r.pick(HYB);
    return { chapter: 'Chemical Bonding', topic: 'Hybridisation', difficulty: 'medium',
      content: R`The hybridisation of the central atom in ${ce(f)} is:`,
      ans: `$${h}$`, wrong: HYB_ALL.filter((x) => x !== h).map((x) => `$${x}$`),
      solution: R`Count the steric number (σ bonds + lone pairs on the central atom) of ${ce(f)}; it corresponds to $${h}$ hybridisation.` }; },
  (r) => { const [f, s] = r.pick(SHAPES);
    return { chapter: 'Chemical Bonding', topic: 'VSEPR theory', difficulty: 'medium',
      content: R`According to VSEPR theory, the shape of ${ce(f)} is:`,
      ans: s, wrong: SHAPES.map((x) => x[1]).filter((x) => x !== s),
      solution: R`From the number of bond pairs and lone pairs around the central atom of ${ce(f)}, VSEPR theory predicts a ${s.toLowerCase()} shape.` }; },
  (r) => { const [f, el, ox] = r.pick(OX);
    return { chapter: 'Redox Reactions', topic: 'Oxidation number', difficulty: 'easy',
      content: R`The oxidation state of ${el} in ${ce(f)} is:`,
      ans: signed(ox), wrong: [signed(ox + 1), signed(ox - 1), signed(-ox), signed(ox + 2), signed(ox - 2)],
      solution: R`Assign known oxidation states (H = +1, O = −2, alkali metals = +1, F = −1; in peroxides O = −1; in metal hydrides H = −1) and make the sum equal to the overall charge. This gives ${el} = ${signed(ox)}.` }; },
  (r) => { const [Z, g] = r.pick(GROUPS);
    return { chapter: 'Classification of Elements', topic: 'Periodic table', difficulty: 'easy',
      content: R`An element has atomic number $${Z}$. It belongs to group:`,
      ans: g, wrong: [1, 2, 13, 14, 15, 16, 17, 18].filter((x) => x !== g),
      solution: R`Write the configuration for $Z = ${Z}$ and look at the valence shell: an $s$-block element's group = number of valence electrons; a $p$-block element's group = 10 + valence electrons. This gives group ${g}.` }; },
  (r) => { const n = r.int(1, 8); const name = ALKANES[n - 1];
    return { chapter: 'Organic Chemistry – Basic Principles', topic: 'IUPAC nomenclature', difficulty: 'easy',
      content: R`The IUPAC name of the straight-chain alkane $\mathrm{C_{${n}}H_{${2 * n + 2}}}$ is:`,
      ans: name, wrong: ALKANES.filter((x) => x !== name),
      solution: R`Alkanes follow $\mathrm{C_nH_{2n+2}}$. Here $n = ${n}$, so the parent name is ${name.toLowerCase()}.` }; },
  (r) => { const [f, cls] = r.pick(FUNC);
    return { chapter: 'Organic Chemistry – Basic Principles', topic: 'Functional groups', difficulty: 'easy',
      content: R`${ce(f)} belongs to which class of organic compounds?`,
      ans: cls, wrong: FUNC.map((x) => x[1]).filter((x) => x !== cls),
      solution: R`Identify the functional group in ${ce(f)}: it is a(n) ${cls.toLowerCase()}.` }; },
  (r) => { const m = r.pick([0, 1, 2]), f = r.pick([2, 3]); const factor = f ** m;
    return { chapter: 'Chemical Kinetics', topic: 'Order of reaction', difficulty: 'medium', unit: ' times',
      content: R`For the reaction $A + B \to P$, rate $= k[A]^{${m}}[B]$. If $[A]$ is made $${f}$ times while $[B]$ stays constant, the rate becomes:`,
      ans: factor, wrong: [f, f * f, f ** 3, 1],
      solution: R`Rate $\propto [A]^{${m}}$, so the rate changes by $${f}^{${m}} = ${factor}$ times.` }; },
  (r) => { const t = r.pick([5, 10, 20, 30, 40, 50]); const k = 0.693 / t;
    return { chapter: 'Chemical Kinetics', topic: 'First-order half-life', difficulty: 'easy', unit: ' min',
      content: R`The rate constant of a first-order reaction is $${fmt(k)}\,\text{min}^{-1}$. Its half-life is:`,
      ans: t, wrong: [t * 2, t / 2, t * 3],
      solution: R`$t_{1/2} = \dfrac{0.693}{k} = \dfrac{0.693}{${fmt(k)}} = ${t}\,\text{min}$.` }; },
  (r) => { const P1 = r.pick([1, 2, 4]), V1 = r.pick([2, 4, 6, 10]), k = r.pick([2, 4]); const up = r.next() < 0.5;
    const P2 = up ? P1 * k : P1 / k; const V2 = up ? V1 / k : V1 * k;
    return { chapter: 'States of Matter', topic: "Boyle's law", difficulty: 'easy', unit: ' L',
      content: R`A gas occupies $${V1}\,\text{L}$ at $${P1}\,\text{atm}$. At constant temperature its pressure is changed to $${fmt(P2)}\,\text{atm}$. The new volume is:`,
      ans: V2, wrong: [up ? V1 * k : V1 / k, V1, V2 * 2, V2 / 2],
      solution: R`$P_1V_1 = P_2V_2 \Rightarrow V_2 = \dfrac{${P1} \times ${V1}}{${fmt(P2)}} = ${fmt(V2)}\,\text{L}$.` }; },
  (r) => { const n = r.pick([0.5, 1, 2, 3]); const V = 22.4 * n;
    return { chapter: 'States of Matter', topic: 'Molar volume', difficulty: 'easy', unit: ' L',
      content: R`The volume occupied by $${n}\,\text{mol}$ of an ideal gas at STP (taking molar volume $= 22.4\,\text{L}$) is:`,
      ans: V, wrong: [11.2 * n, 44.8 * n, 22.4, 22.4 / n],
      solution: R`$V = n \times 22.4 = ${n} \times 22.4 = ${fmt(V)}\,\text{L}$.` }; },
  (r) => { const [f, a] = r.pick(ATOMS), n = r.pick([0.5, 1, 2]); const tot = n * a;
    const NA = (x) => R`$${fmt(x)}\,N_A$`;
    return { chapter: 'Some Basic Concepts of Chemistry', topic: 'Avogadro number', difficulty: 'easy',
      content: R`The total number of atoms in $${n}\,\text{mol}$ of ${ce(f)} is ($N_A$ = Avogadro constant):`,
      ans: NA(tot), wrong: [NA(n), NA(a), NA(tot * 2), NA(tot / 2), NA(tot + 1), NA(n * (a + 1)), NA(tot * 3)],
      solution: R`Each molecule of ${ce(f)} has ${a} atoms, so atoms $= ${n} \times ${a} \times N_A = ${fmt(tot)}\,N_A$.` }; },
  (r) => { const n = r.int(1, 4); const e = 2 * n * n;
    return { chapter: 'Structure of Atom', topic: 'Electron capacity of shells', difficulty: 'easy',
      content: R`The maximum number of electrons that can be accommodated in the shell with principal quantum number $n = ${n}$ is:`,
      ans: e, wrong: [n * n, 2 * n, 4 * n, e + 2],
      solution: R`Maximum electrons $= 2n^2 = 2(${n})^2 = ${e}$.` }; },
  (r) => { const [q, a, w, sol] = r.pick(TRENDS);
    return { chapter: 'Classification of Elements', topic: 'Periodic trends', difficulty: 'easy',
      content: q, ans: a, wrong: w, solution: sol }; },
  (r) => { const [f, i] = r.pick(VANT);
    return { chapter: 'Solutions', topic: "van 't Hoff factor", difficulty: 'medium',
      content: R`Assuming complete dissociation, the van 't Hoff factor $i$ for ${ce(f)} in water is:`,
      ans: i, wrong: [1, 2, 3, 4, 5].filter((x) => x !== i),
      solution: R`$i$ equals the number of particles produced per formula unit. For ${ce(f)} this is ${i}${i === 1 ? ' (a non-electrolyte does not dissociate)' : ''}.` }; },
  (r) => { const dH = r.pick([-120, -80, -40, 40]), dS = r.pick([-100, -50, 50, 100, 200]); const dG = dH - (300 * dS) / 1000;
    return { chapter: 'Thermodynamics', topic: 'Gibbs energy', difficulty: 'medium', unit: ' kJ mol⁻¹',
      content: R`For a reaction at $300\,\text{K}$, $\Delta H = ${dH}\,\text{kJ mol}^{-1}$ and $\Delta S = ${dS}\,\text{J K}^{-1}\text{mol}^{-1}$. The value of $\Delta G$ is:`,
      ans: dG, wrong: [dH + (300 * dS) / 1000, dH, -dG, dH - 300 * dS],
      solution: R`$\Delta G = \Delta H - T\Delta S = ${dH} - 300 \times (${dS / 1000}) = ${fmt(dG)}\,\text{kJ mol}^{-1}$ (convert $\Delta S$ to kJ).` }; },
  (r) => { const A = r.pick([1, 2, 4]), B = r.pick([1, 2, 4]), C = r.pick([2, 4, 6]), D = r.pick([2, 4, 6]); const K = (C * D) / (A * B);
    return { chapter: 'Equilibrium', topic: 'Equilibrium constant', difficulty: 'easy',
      content: R`For $A + B \rightleftharpoons C + D$, the equilibrium concentrations are $[A] = ${A}$, $[B] = ${B}$, $[C] = ${C}$ and $[D] = ${D}$ (in mol L$^{-1}$). The value of $K_c$ is:`,
      ans: K, wrong: [(A * B) / (C * D), (C + D) / (A + B), C * D, K * 2],
      solution: R`$K_c = \dfrac{[C][D]}{[A][B]} = \dfrac{${C} \times ${D}}{${A} \times ${B}} = ${fmt(K)}$.` }; },
  (r) => { const [c, n] = r.pick(ISOMERS);
    return { chapter: 'Hydrocarbons', topic: 'Structural isomerism', difficulty: 'medium',
      content: R`The number of structural (chain) isomers possible for $\mathrm{C_{${c}}H_{${2 * c + 2}}}$ is:`,
      ans: n, wrong: [1, 2, 3, 4, 5, 6, 9].filter((x) => x !== n),
      solution: R`Draw all distinct carbon skeletons for ${c} carbon atoms: $\mathrm{C_{${c}}H_{${2 * c + 2}}}$ has ${n} chain isomers.` }; },
  (r) => { const [cat, ec, an, ea] = r.pick(CELLS); const E = Math.round((ec - ea) * 100) / 100;
    const v = (x) => `${x.toFixed(2)} V`;
    return { chapter: 'Electrochemistry', topic: 'Standard cell potential', difficulty: 'medium',
      content: R`For a galvanic cell made from ${an} and ${cat} electrodes, $E^\circ(\mathrm{${cat}^{n+}/${cat}}) = ${ec.toFixed(2)}\,\text{V}$ and $E^\circ(\mathrm{${an}^{n+}/${an}}) = ${ea.toFixed(2)}\,\text{V}$. The standard emf of the cell is:`,
      ans: v(E), wrong: [v(Math.round((ec + ea) * 100) / 100), v(-E), v(Math.abs(ea)), v(Math.round((E + 0.5) * 100) / 100)],
      solution: R`$E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode} = ${ec.toFixed(2)} - (${ea.toFixed(2)}) = ${E.toFixed(2)}\,\text{V}$ (${cat} is the cathode as it has the higher reduction potential).` }; },
];

const MOLAR = [['H_2SO_4', 98, '2(1) + 32 + 4(16)'], ['HNO_3', 63, '1 + 14 + 3(16)'], ['CaCO_3', 100, '40 + 12 + 3(16)'], ['C_6H_{12}O_6', 180, '6(12) + 12(1) + 6(16)'], ['KMnO_4', 158, '39 + 55 + 4(16)'], ['CO_2', 44, '12 + 2(16)'], ['CH_3COOH', 60, '2(12) + 4(1) + 2(16)'], ['Na_2CO_3', 106, '2(23) + 12 + 3(16)'], ['MgSO_4', 120, '24 + 32 + 4(16)']];
const UNPAIRED = [['Fe^{3+}', 5, '3d^5'], ['Mn^{2+}', 5, '3d^5'], ['Cr^{3+}', 3, '3d^3'], ['Cu^{2+}', 1, '3d^9'], ['Ni^{2+}', 2, '3d^8'], ['Co^{2+}', 3, '3d^7'], ['Fe^{2+}', 4, '3d^6'], ['Ti^{3+}', 1, '3d^1'], ['V^{3+}', 2, '3d^2'], ['Zn^{2+}', 0, '3d^{10}']];
const DBE = [['C_6H_6', 6, 6, 4], ['C_2H_4', 2, 4, 1], ['C_4H_6', 4, 6, 2], ['C_7H_8', 7, 8, 4], ['C_{10}H_8', 10, 8, 7], ['C_3H_4', 3, 4, 2], ['C_5H_8', 5, 8, 2]];

const CHE_NUM = [
  (r) => { const [f, M, how] = r.pick(MOLAR);
    return { chapter: 'Some Basic Concepts of Chemistry', topic: 'Molar mass', difficulty: 'easy',
      content: R`The molar mass of ${ce(f)} in g mol$^{-1}$ is ________. (H = 1, C = 12, N = 14, O = 16, Na = 23, Mg = 24, S = 32, K = 39, Ca = 40, Mn = 55)`,
      ans: M, solution: R`$M = ${how} = ${M}\,\text{g mol}^{-1}$.` }; },
  (r) => { const [ion, n, cfg] = r.pick(UNPAIRED);
    return { chapter: 'd- and f-Block Elements', topic: 'Electronic configuration', difficulty: 'medium',
      content: R`The number of unpaired electrons in a gaseous $\mathrm{${ion}}$ ion is ________.`,
      ans: n, solution: R`$\mathrm{${ion}}$ has the configuration [Ar] $${cfg}$. Filling the five $3d$ orbitals singly first (Hund's rule) leaves ${n} unpaired electron(s).` }; },
  (r) => { const x = r.int(1, 5);
    return { chapter: 'Equilibrium', topic: 'pH', difficulty: 'easy',
      content: R`The pH of a $${'0.' + '0'.repeat(x - 1) + '1'}\,\text{M}$ solution of HCl is ________.`,
      ans: x, solution: R`$[\text{H}^+] = 10^{-${x}}\,\text{M}$ (complete ionisation), so pH $= ${x}$.` }; },
  (r) => { const M = r.pick([0.1, 0.2, 0.5, 1]), V = r.pick([250, 500, 1000]); const g = Math.round(((M * V) / 1000) * 40 * 1000) / 1000;
    return { chapter: 'Some Basic Concepts of Chemistry', topic: 'Molarity', difficulty: 'easy',
      content: R`The mass of NaOH (in g) needed to prepare $${V}\,\text{mL}$ of a $${M}\,\text{M}$ solution is ________. (Molar mass of NaOH = $40\,\text{g mol}^{-1}$)`,
      ans: g, solution: R`moles $= M \times V(\text{L}) = ${M} \times ${V / 1000} = ${fmt((M * V) / 1000)}$; mass $= ${fmt((M * V) / 1000)} \times 40 = ${fmt(g)}\,\text{g}$.` }; },
  (r) => { const [f, C, H, d] = r.pick(DBE);
    return { chapter: 'Organic Chemistry – Basic Principles', topic: 'Degree of unsaturation', difficulty: 'medium',
      content: R`The degree of unsaturation (double-bond equivalent) of ${ce(f)} is ________.`,
      ans: d, solution: R`$\text{DBE} = \dfrac{2C + 2 - H}{2} = \dfrac{2(${C}) + 2 - ${H}}{2} = ${d}$.` }; },
  (r) => { const n = r.pick([1, 2, 3, 5]); const m = 44 * n;
    return { chapter: 'Some Basic Concepts of Chemistry', topic: 'Stoichiometry', difficulty: 'easy',
      content: R`The mass of $\mathrm{CO_2}$ (in g) formed by the complete combustion of $${n}\,\text{mol}$ of carbon ($\mathrm{C + O_2 \to CO_2}$) is ________.`,
      ans: m, solution: R`1 mol C gives 1 mol $\mathrm{CO_2}$ (44 g). So $${n} \times 44 = ${m}\,\text{g}$.` }; },
];

// =====================================================================
// MATHEMATICS
// =====================================================================
const WORDS = [['LEVEL', 30, R`\dfrac{5!}{2!\,2!}`], ['APPLE', 60, R`\dfrac{5!}{2!}`], ['BANANA', 60, R`\dfrac{6!}{3!\,2!}`], ['MATHS', 120, '5!'], ['SUCCESS', 420, R`\dfrac{7!}{3!\,2!}`], ['EXAM', 24, '4!'], ['PAPER', 60, R`\dfrac{5!}{2!}`], ['INDIA', 60, R`\dfrac{5!}{2!}`], ['ASSESS', 30, R`\dfrac{6!}{4!}`]];
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10]];
const QUADS = [[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [2, 10, 11, 15]];
const INTEGRALS = [[1, 2], [1, 4], [1, 6], [2, 3], [2, 6], [3, 2], [3, 4]];
const vecStr = (v) => R`${v[0]}\hat i ${v[1] < 0 ? '-' : '+'} ${Math.abs(v[1])}\hat j ${v[2] < 0 ? '-' : '+'} ${Math.abs(v[2])}\hat k`;
const nz = (r, lo, hi) => { let x = 0; while (x === 0) x = r.int(lo, hi); return x; };

const MAT_MCQ = [
  (r) => { const [n, a] = r.pick(INTEGRALS); const v = a ** (n + 1) / (n + 1);
    return { chapter: 'Integral Calculus', topic: 'Definite integrals', difficulty: 'easy',
      content: R`The value of $\displaystyle\int_0^{${a}} x^{${n}}\,dx$ is:`,
      ans: v, wrong: [a ** (n + 1), a ** n, v * 2, v / 2],
      solution: R`$\displaystyle\int_0^{${a}} x^{${n}}dx = \left[\frac{x^{${n + 1}}}{${n + 1}}\right]_0^{${a}} = \frac{${a ** (n + 1)}}{${n + 1}} = ${fmt(v)}$.` }; },
  (r) => { const n = r.int(2, 5), a = r.int(1, 3); const v = n * a ** (n - 1);
    return { chapter: 'Differential Calculus', topic: 'Derivatives', difficulty: 'easy',
      content: R`If $f(x) = x^{${n}}$, then $f'(${a})$ equals:`,
      ans: v, wrong: [a ** n, n * a ** n, (n - 1) * a ** (n - 1), v + n],
      solution: R`$f'(x) = ${n}x^{${n - 1}}$, so $f'(${a}) = ${n}(${a})^{${n - 1}} = ${v}$.` }; },
  (r) => { let p = r.int(1, 9), q = r.int(1, 9); if (p === q) q = (q % 9) + 1; const S = p + q, P = p * q; const askSum = r.next() < 0.5;
    return { chapter: 'Quadratic Equations', topic: 'Relation between roots and coefficients', difficulty: 'easy',
      content: R`If $\alpha$ and $\beta$ are the roots of $x^2 - ${S}x + ${P} = 0$, then $${askSum ? R`\alpha + \beta` : R`\alpha\beta`}$ equals:`,
      ans: askSum ? S : P, wrong: askSum ? [-S, P, S + 1, -P] : [-P, S, P + 1, -S],
      solution: askSum ? R`For $ax^2 + bx + c = 0$, $\alpha + \beta = -b/a = ${S}$.` : R`For $ax^2 + bx + c = 0$, $\alpha\beta = c/a = ${P}$.` }; },
  (r) => { const a = r.int(1, 10), d = r.int(2, 7), n = r.int(10, 30); const t = a + (n - 1) * d;
    return { chapter: 'Sequences and Series', topic: 'Arithmetic progression', difficulty: 'easy',
      content: R`The $${n}^{\text{th}}$ term of the AP $${a}, ${a + d}, ${a + 2 * d}, \ldots$ is:`,
      ans: t, wrong: [a + n * d, a + (n - 2) * d, n * d, t + 1],
      solution: R`$a_n = a + (n-1)d = ${a} + (${n} - 1)(${d}) = ${t}$.` }; },
  (r) => { const a = r.int(1, 9), d = r.int(1, 5), n = r.pick([10, 15, 20]); const S = (n * (2 * a + (n - 1) * d)) / 2;
    return { chapter: 'Sequences and Series', topic: 'Sum of an AP', difficulty: 'medium',
      content: R`The sum of the first $${n}$ terms of the AP $${a}, ${a + d}, ${a + 2 * d}, \ldots$ is:`,
      ans: S, wrong: [n * (a + (n - 1) * d), S + n, (n * (2 * a + n * d)) / 2, S - d],
      solution: R`$S_n = \dfrac{n}{2}[2a + (n-1)d] = \dfrac{${n}}{2}[${2 * a} + ${(n - 1) * d}] = ${S}$.` }; },
  (r) => { const a = r.int(1, 3), q = r.pick([2, 3]), n = r.int(4, 7); const t = a * q ** (n - 1);
    return { chapter: 'Sequences and Series', topic: 'Geometric progression', difficulty: 'easy',
      content: R`The $${n}^{\text{th}}$ term of the GP $${a}, ${a * q}, ${a * q * q}, \ldots$ is:`,
      ans: t, wrong: [a * q ** n, a * q ** (n - 2), a * n * q, t + q],
      solution: R`$a_n = ar^{n-1} = ${a} \times ${q}^{${n - 1}} = ${t}$.` }; },
  (r) => { const [w, c, how] = r.pick(WORDS); const n = w.length;
    return { chapter: 'Permutations and Combinations', topic: 'Arrangements with repetition', difficulty: 'medium',
      content: R`The number of distinct arrangements of all the letters of the word "${w}" is:`,
      ans: c, wrong: [fact(n), fact(n) / 2, c * 2, c / 2],
      solution: R`The word has ${n} letters; divide $${n}!$ by the factorials of repeated letters: $${how} = ${c}$.` }; },
  (r) => { const n = r.int(5, 10), k = r.pick([2, 3]); const v = nCr(n, k);
    return { chapter: 'Permutations and Combinations', topic: 'Combinations', difficulty: 'easy',
      content: R`The number of ways of selecting $${k}$ students from a group of $${n}$ students is:`,
      ans: v, wrong: [nPr(n, k), n * k, nCr(n, k - 1), v + n],
      solution: R`$^{${n}}C_{${k}} = \dfrac{${n}!}{${k}!\,${n - k}!} = ${v}$.` }; },
  (r) => { const s = r.int(3, 11); const c = 6 - Math.abs(s - 7);
    return { chapter: 'Probability', topic: 'Classical probability', difficulty: 'easy',
      content: R`Two fair dice are thrown together. The probability that the sum of the numbers shown is $${s}$ is:`,
      ans: frac(c, 36), wrong: [frac(c + 1, 36), frac(1, 6), frac(c, 12), frac(c - 1 || 7, 36), frac(c + 2, 36)],
      solution: R`There are 36 equally likely outcomes, and ${c} of them give a sum of ${s}. So $P = ${c}/36 =$ ${frac(c, 36)}.` }; },
  (r) => { const [a, b, c] = r.pick(TRIPLES), x1 = r.int(-3, 3), y1 = r.int(-3, 3);
    return { chapter: 'Straight Lines', topic: 'Distance formula', difficulty: 'easy',
      content: R`The distance between the points $(${x1}, ${y1})$ and $(${x1 + a}, ${y1 + b})$ is:`,
      ans: c, wrong: [a + b, Math.abs(b - a) || c + 2, c + 1, c * c],
      solution: R`$d = \sqrt{(${a})^2 + (${b})^2} = \sqrt{${a * a + b * b}} = ${c}$.` }; },
  (r) => { const x1 = r.int(-4, 4), y1 = r.int(-4, 4); const dx = nz(r, -5, 5); let dy = nz(r, -5, 5); if (Math.abs(dy) === Math.abs(dx)) dy = dy > 0 ? dy + 1 : dy - 1;
    return { chapter: 'Straight Lines', topic: 'Slope', difficulty: 'easy',
      content: R`The slope of the line joining $(${x1}, ${y1})$ and $(${x1 + dx}, ${y1 + dy})$ is:`,
      ans: frac(dy, dx), wrong: [frac(dx, dy), frac(-dy, dx), frac(-dx, dy), frac(dy + dx, dx)],
      solution: R`$m = \dfrac{y_2 - y_1}{x_2 - x_1} = \dfrac{${dy}}{${dx}} =$ ${frac(dy, dx)}.` }; },
  (r) => { const h = r.int(-3, 3), k = r.int(-3, 3), rad = r.int(2, 6); const c = h * h + k * k - rad * rad;
    const eq = R`x^2 + y^2${term(-2 * h, 'x')}${term(-2 * k, 'y')}${c === 0 ? '' : (c > 0 ? ' + ' : ' - ') + Math.abs(c)} = 0`;
    return { chapter: 'Conic Sections', topic: 'Circle', difficulty: 'medium',
      content: R`The radius of the circle $${eq}$ is:`,
      ans: rad, wrong: [rad * rad, rad + 1, 2 * rad, rad - 1],
      solution: R`Centre $(${h}, ${k})$; $r = \sqrt{g^2 + f^2 - c} = \sqrt{${h * h} + ${k * k} - (${c})} = \sqrt{${rad * rad}} = ${rad}$.` }; },
  (r) => { const a = r.int(-5, 9), b = r.int(-5, 9), c = r.int(-5, 9), d = r.int(-5, 9); const D = a * d - b * c;
    return { chapter: 'Matrices and Determinants', topic: 'Determinant', difficulty: 'easy',
      content: R`The value of $\begin{vmatrix} ${a} & ${b} \\ ${c} & ${d} \end{vmatrix}$ is:`,
      ans: D, wrong: [a * d + b * c, b * c - a * d, a * c - b * d, D + 1],
      solution: R`$\Delta = ad - bc = (${a})(${d}) - (${b})(${c}) = ${D}$.` }; },
  (r) => { const [a, b, c] = r.pick(TRIPLES); const sa = r.pick([1, -1]), sb = r.pick([1, -1]);
    return { chapter: 'Complex Numbers', topic: 'Modulus', difficulty: 'easy',
      content: R`The modulus of the complex number $z = ${sa * a} ${sb < 0 ? '-' : '+'} ${b}i$ is:`,
      ans: c, wrong: [a + b, c + 1, c * c, Math.abs(a - b)],
      solution: R`$|z| = \sqrt{(${sa * a})^2 + (${sb * b})^2} = \sqrt{${a * a + b * b}} = ${c}$.` }; },
  (r) => { const k = r.int(2, 9);
    return { chapter: 'Limits and Continuity', topic: 'Standard limits', difficulty: 'easy',
      content: R`$\displaystyle\lim_{x \to 0} \frac{\sin ${k}x}{x}$ equals:`,
      ans: `$${k}$`, wrong: ['$1$', frac(1, k), '$0$', `$${k * k}$`],
      solution: R`$\displaystyle\lim_{x\to0}\frac{\sin ${k}x}{x} = ${k}\cdot\lim_{x\to0}\frac{\sin ${k}x}{${k}x} = ${k} \times 1 = ${k}$.` }; },
  (r) => { const [a, b, c] = r.pick(TRIPLES);
    return { chapter: 'Trigonometry', topic: 'Trigonometric ratios', difficulty: 'easy',
      content: R`If $\sin\theta = ${frac(a, c).slice(1, -1)}$ and $\theta$ is acute, then $\tan\theta$ equals:`,
      ans: frac(a, b), wrong: [frac(b, a), frac(b, c), frac(c, b), frac(a, c)],
      solution: R`$\cos\theta = \sqrt{1 - \sin^2\theta} = ${frac(b, c).slice(1, -1)}$, so $\tan\theta = \dfrac{\sin\theta}{\cos\theta} =$ ${frac(a, b)}.` }; },
  (r) => { const b = r.pick([2, 3, 5, 10]), k = r.int(2, 5); const N = b ** k;
    return { chapter: 'Basic Algebra', topic: 'Logarithms', difficulty: 'easy',
      content: R`The value of $\log_{${b}} ${N}$ is:`,
      ans: k, wrong: [k + 1, k - 1, b * k, N / b],
      solution: R`$${N} = ${b}^{${k}}$, so $\log_{${b}} ${N} = ${k}$.` }; },
  (r) => { const n = r.int(5, 10), k = r.int(2, 4); const v = nCr(n, k);
    return { chapter: 'Binomial Theorem', topic: 'General term', difficulty: 'medium',
      content: R`The coefficient of $x^{${k}}$ in the expansion of $(1 + x)^{${n}}$ is:`,
      ans: v, wrong: [nCr(n, k + 1), nCr(n, k - 1), n * k, v + 1],
      solution: R`$T_{r+1} = {}^{n}C_r x^r$, so the coefficient of $x^{${k}}$ is $^{${n}}C_{${k}} = ${v}$.` }; },
  (r) => { const a = [r.int(-3, 5), r.int(-3, 5), r.int(-3, 5)], b = [r.int(-3, 5), r.int(-3, 5), r.int(-3, 5)];
    const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    return { chapter: 'Vector Algebra', topic: 'Scalar product', difficulty: 'easy',
      content: R`If $\vec a = ${vecStr(a)}$ and $\vec b = ${vecStr(b)}$, then $\vec a \cdot \vec b$ equals:`,
      ans: d, wrong: [a[0] * b[0] + a[1] * b[1] - a[2] * b[2], a[0] * b[0] - a[1] * b[1] + a[2] * b[2], d + 2, d - 2],
      solution: R`$\vec a\cdot\vec b = (${a[0]})(${b[0]}) + (${a[1]})(${b[1]}) + (${a[2]})(${b[2]}) = ${d}$.` }; },
  (r) => { const A = r.int(20, 60), B = r.int(20, 60), I = r.int(5, Math.min(A, B) - 5); const U = A + B - I;
    return { chapter: 'Sets', topic: 'Union of sets', difficulty: 'easy',
      content: R`If $n(A) = ${A}$, $n(B) = ${B}$ and $n(A \cap B) = ${I}$, then $n(A \cup B)$ equals:`,
      ans: U, wrong: [A + B, A + B - 2 * I, A + B + I, U + 1],
      solution: R`$n(A \cup B) = n(A) + n(B) - n(A \cap B) = ${A} + ${B} - ${I} = ${U}$.` }; },
  (r) => { const a = r.int(2, 12), b = r.int(2, 12); const ar = (a * b) / 2;
    return { chapter: 'Coordinate Geometry', topic: 'Area of a triangle', difficulty: 'easy', unit: ' sq. units',
      content: R`The area of the triangle with vertices $(0, 0)$, $(${a}, 0)$ and $(0, ${b})$ is:`,
      ans: ar, wrong: [a * b, a + b, ar / 2, ar + 1],
      solution: R`It is a right triangle with legs ${a} and ${b}: area $= \tfrac12 \times ${a} \times ${b} = ${fmt(ar)}$.` }; },
  (r) => { const n = r.int(10, 100); const m = (n + 1) / 2;
    return { chapter: 'Statistics', topic: 'Mean', difficulty: 'easy',
      content: R`The arithmetic mean of the first $${n}$ natural numbers is:`,
      ans: m, wrong: [n / 2, (n * (n + 1)) / 2, (n - 1) / 2, m + 1],
      solution: R`Mean $= \dfrac{1 + 2 + \cdots + n}{n} = \dfrac{n(n+1)/2}{n} = \dfrac{n+1}{2} = \dfrac{${n + 1}}{2} = ${fmt(m)}$.` }; },
];

const MAT_NUM = [
  (r) => { const k = r.int(2, 9), fn = r.pick(['sin', 'tan']);
    return { chapter: 'Limits and Continuity', topic: 'Standard limits', difficulty: 'easy',
      content: R`The value of $\displaystyle\lim_{x \to 0} \frac{\${fn} ${k}x}{x}$ is ________.`,
      ans: k, solution: R`$\displaystyle\lim_{x\to0}\frac{\${fn} ${k}x}{${k}x} = 1$, so the limit $= ${k}$.` }; },
  (r) => { const [a, b, c, m] = r.pick(QUADS);
    return { chapter: 'Vector Algebra', topic: 'Magnitude of a vector', difficulty: 'easy',
      content: R`If $\vec a = ${vecStr([a, b, c])}$, then $|\vec a|$ is ________.`,
      ans: m, solution: R`$|\vec a| = \sqrt{${a}^2 + ${b}^2 + ${c}^2} = \sqrt{${a * a + b * b + c * c}} = ${m}$.` }; },
  (r) => { const n = r.int(6, 12), k = r.int(2, 4); const v = nCr(n, k);
    return { chapter: 'Permutations and Combinations', topic: 'Combinations', difficulty: 'easy',
      content: R`The value of $^{${n}}C_{${k}}$ is ________.`,
      ans: v, solution: R`$^{${n}}C_{${k}} = \dfrac{${n}!}{${k}!\,(${n - k})!} = ${v}$.` }; },
  (r) => { const a = r.int(1, 9), d = r.int(1, 5), n = r.pick([10, 20, 25]); const S = (n * (2 * a + (n - 1) * d)) / 2;
    return { chapter: 'Sequences and Series', topic: 'Sum of an AP', difficulty: 'medium',
      content: R`The sum of the first $${n}$ terms of the AP whose first term is $${a}$ and common difference is $${d}$ is ________.`,
      ans: S, solution: R`$S_n = \dfrac{n}{2}[2a + (n-1)d] = \dfrac{${n}}{2}[${2 * a} + ${(n - 1) * d}] = ${S}$.` }; },
  (r) => { const a = r.int(-5, 9), b = r.int(-5, 9), c = r.int(-5, 9), d = r.int(-5, 9); const D = a * d - b * c;
    return { chapter: 'Matrices and Determinants', topic: 'Determinant', difficulty: 'easy',
      content: R`If $A = \begin{bmatrix} ${a} & ${b} \\ ${c} & ${d} \end{bmatrix}$, then $\det(A)$ is ________.`,
      ans: D, solution: R`$\det(A) = ad - bc = (${a})(${d}) - (${b})(${c}) = ${D}$.` }; },
  (r) => { const [n, a] = r.pick(INTEGRALS.filter(([n2, a2]) => Number.isInteger(a2 ** (n2 + 1) / (n2 + 1)))); const v = a ** (n + 1) / (n + 1);
    return { chapter: 'Integral Calculus', topic: 'Definite integrals', difficulty: 'easy',
      content: R`The value of $\displaystyle\int_0^{${a}} x^{${n}}\,dx$ is ________.`,
      ans: v, solution: R`$\left[\dfrac{x^{${n + 1}}}{${n + 1}}\right]_0^{${a}} = \dfrac{${a ** (n + 1)}}{${n + 1}} = ${v}$.` }; },
];

export const TEMPLATES = {
  physics: { mcq: PHY_MCQ, num: PHY_NUM },
  chemistry: { mcq: CHE_MCQ, num: CHE_NUM },
  mathematics: { mcq: MAT_MCQ, num: MAT_NUM },
};

// ---------------- builders ----------------
export function buildMcq(r, t, subject, position) {
  const f = (v) => (typeof v === 'number' ? fmt(v) + (t.unit || '') : String(v));
  const correct = f(t.ans);
  const cands = r.shuffle((t.wrong || []).filter((v) => v !== null && v !== undefined && !(typeof v === 'number' && !Number.isFinite(v))).map(f));
  if (typeof t.ans === 'number') {
    const step = Math.abs(t.ans) >= 10 ? Math.max(1, Math.round(Math.abs(t.ans) / 10)) : 1;
    for (const k of [1, 2, -1, 3, -2, 5]) cands.push(f(t.ans + k * step));
  }
  const seen = new Set([correct]);
  const wrongs = [];
  for (const c of cands) { if (!seen.has(c)) { seen.add(c); wrongs.push(c); } if (wrongs.length === 3) break; }
  if (wrongs.length < 3) throw new Error(`Template produced too few distractors (${subject} ${t.topic})`);
  const options = r.shuffle([correct, ...wrongs]);
  const idx = options.indexOf(correct);
  return {
    subject, section: 'A', position, qtype: 'mcq', chapter: t.chapter, topic: t.topic, difficulty: t.difficulty,
    content: t.content, options, correct_option: idx, correct_numeric: null, tolerance: 0,
    solution: t.solution, answer_text: `(${LETTERS[idx]}) ${correct}`, marks_correct: 4, marks_incorrect: -1,
  };
}

function buildNum(t, subject, position) {
  return {
    subject, section: 'B', position, qtype: 'numerical', chapter: t.chapter, topic: t.topic, difficulty: t.difficulty,
    content: t.content, options: null, correct_option: null, correct_numeric: t.ans, tolerance: 0,
    solution: t.solution, answer_text: fmt(t.ans), marks_correct: 4, marks_incorrect: -1,
  };
}

const cache = new Map();

/** Public salt used ONLY in demo mode. Production papers use the admin's secret paper key. */
export const DEMO_SALT = 'demo-mode-public-salt';

/** FNV-1a 32-bit hash: turns (secret key, set, subject) into an RNG seed. */
export function hashSeed(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h >>> 0;
}

/**
 * Generate the paper for set number 1..100. Deterministic for the same salt.
 * The salt is the admin's secret paper key: because this code is public, papers
 * generated with an unknown salt cannot be reproduced by students.
 */
export function generatePaper(setNo, { salt = DEMO_SALT, pattern = { mcq: 20, num: 5 } } = {}) {
  if (!(setNo >= 1 && setNo <= SET_COUNT)) throw new Error('Set number must be 1–100');
  if (!salt) throw new Error('A paper key is required');
  const key = `${hashSeed(salt)}:${setNo}:${pattern.mcq}:${pattern.num}`;
  if (cache.has(key)) return cache.get(key);
  const code = paperCode(setNo);
  const questions = [];
  SUBJECTS.forEach((subject, si) => {
    const r = rng(hashSeed(`${salt}|${setNo}|${subject}|${si}`));
    const T = TEMPLATES[subject];
    if (pattern.mcq > T.mcq.length || pattern.num > T.num.length) throw new Error('Pattern larger than template pool');
    r.shuffle(T.mcq).slice(0, pattern.mcq).forEach((tpl, i) => questions.push(buildMcq(r, tpl(r), subject, i + 1)));
    r.shuffle(T.num).slice(0, pattern.num).forEach((tpl, i) => questions.push(buildNum(tpl(r), subject, i + 1)));
  });
  questions.forEach((q, i) => { q.number = i + 1; q.paper_code = code; });
  const paper = { setNo, code, questions };
  cache.set(key, paper);
  return paper;
}

export function allPaperCodes() {
  return Array.from({ length: SET_COUNT }, (_, i) => paperCode(i + 1));
}
