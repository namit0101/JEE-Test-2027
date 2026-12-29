// Extra Physics questions for the NEET papers. Each one computes its answer, like js/lib/papers.js.
import { fmt } from '../papers.js';
import { tbl } from './table.js';
const R = String.raw;
const q = (chapter, topic, difficulty, content, ans, wrong, solution, unit = '') => ({ chapter, topic, difficulty, unit, content, ans, wrong, solution });

export const PHYSICS_TABLES = [
  tbl('Units and Measurements', 'Dimensions', 'The dimensional formula of {} is:', 'Which quantity has the dimensional formula {}?', R`
force ~ $[MLT^{-2}]$
energy ~ $[ML^2T^{-2}]$
power ~ $[ML^2T^{-3}]$
pressure ~ $[ML^{-1}T^{-2}]$
momentum ~ $[MLT^{-1}]$
surface tension ~ $[MT^{-2}]$
the coefficient of viscosity ~ $[ML^{-1}T^{-1}]$
Planck's constant ~ $[ML^2T^{-1}]$`),
  tbl('Electromagnetic Waves', 'Uses of the spectrum', '{} are used in:', 'Which waves are used in {}?', `
Radio waves ~ AM and FM broadcasting
Microwaves ~ radar for aircraft navigation
Infrared rays ~ remote controls of household devices
Ultraviolet rays ~ killing germs in water purifiers
X-rays ~ taking pictures of broken bones
Gamma rays ~ destroying cancer cells`),
  tbl('Semiconductor Electronics', 'Logic gates', 'For two inputs, the output of the {} gate is:', 'Which two-input gate has this output: {}?', `
AND ~ 1 only when both inputs are 1
OR ~ 0 only when both inputs are 0
NAND ~ 0 only when both inputs are 1
NOR ~ 1 only when both inputs are 0`),
];

export const PHYSICS_EXTRA = [
  (r) => { const [n, s] = r.pick([['0.0045', 2], ['6.320', 4], ['2.05', 3], ['0.30100', 5], ['0.007', 1], ['50.08', 4], ['0.0230', 3]]);
    return q('Units and Measurements', 'Significant figures', 'easy', `The number of significant figures in ${n} is:`, s, [s + 1, s + 2, s > 1 ? s - 1 : s + 3],
      `Zeros before the first non-zero digit do not count; zeros after it, following the decimal point, do. So ${n} has ${s} significant figure(s).`); },
  (r) => { const a = r.pick([60, 72, 54]), b = r.pick([36, 18, 48]); return q('Motion in a Straight Line', 'Relative velocity', 'easy',
    R`Two trains move towards each other on parallel tracks at $${a}\,\text{km/h}$ and $${b}\,\text{km/h}$. The speed of one as seen from the other is:`, a + b, [a - b, (a + b) / 2, a],
    R`For opposite directions the speeds add: $${a} + ${b} = ${a + b}\,\text{km/h}$.`, ' km/h'); },
  (r) => { const [mu, rad, v] = r.pick([[0.4, 25, 10], [0.5, 20, 10], [0.2, 50, 10], [0.5, 5, 5], [0.4, 100, 20], [0.5, 45, 15]]); return q('Laws of Motion', 'Car on a level curve', 'medium',
    R`A car takes a level circular turn of radius $${rad}\,\text{m}$. The coefficient of static friction is $${mu}$ and $g = 10\,\text{m/s}^2$. The greatest safe speed is:`, v, [2 * v, v / 2, v * v, v + 5],
    R`$v_{max} = \sqrt{\mu r g} = \sqrt{${mu} \times ${rad} \times 10} = \sqrt{${v * v}} = ${v}\,\text{m/s}$.`, ' m/s'); },
  (r) => { const f = r.pick([10, 20, 25, 40]), t = r.pick([0.1, 0.2, 0.5]); const J = Math.round(f * t * 100) / 100; return q('Laws of Motion', 'Impulse', 'easy',
    R`A constant force of $${f}\,\text{N}$ acts on a ball for $${t}\,\text{s}$. The change in its momentum is:`, J, [f / t, J * 2, J / 2, f],
    R`Change in momentum = impulse $= Ft = ${f} \times ${t} = ${fmt(J)}\,\text{kg m/s}$.`, ' kg m/s'); },
  (r) => { const k = r.pick([100, 200, 400, 800]), x = r.pick([0.1, 0.2, 0.5]); const U = Math.round(k * x * x * 50) / 100; return q('Work, Energy and Power', 'Energy of a spring', 'easy',
    R`A spring of force constant $${k}\,\text{N/m}$ is stretched by $${x}\,\text{m}$. The potential energy stored is:`, U, [U * 2, k * x, U / 2],
    R`$U = \tfrac12 kx^2 = \tfrac12 \times ${k} \times (${x})^2 = ${fmt(U)}\,\text{J}$.`, ' J'); },
  (r) => { const F = r.pick([10, 20, 30]), d = r.pick([0.5, 2, 3]); const t = F * d / 2; return q('Rotational Motion', 'Torque', 'easy',
    R`A force of $${F}\,\text{N}$ acts at a distance of $${d}\,\text{m}$ from the axis, at $30^\circ$ to the position vector. The torque is:`, t, [F * d, t / 2, F / d, 4 * t],
    R`$\tau = rF\sin\theta = ${d} \times ${F} \times \tfrac12 = ${fmt(t)}\,\text{N m}$.`, ' N m'); },
  (r) => { const I = r.pick([2, 4, 6]), w = r.pick([6, 10, 12]), k = r.pick([2, 3]); const w2 = w / k; return q('Rotational Motion', 'Conservation of angular momentum', 'medium',
    R`A dancer spins at $${w}\,\text{rad/s}$ with moment of inertia $${I}\,\text{kg m}^2$. They open their arms and the moment of inertia becomes $${I * k}\,\text{kg m}^2$. The new angular speed is:`, w2, [w, w * k, w / (k * k)],
    R`No outside torque acts, so $I_1\omega_1 = I_2\omega_2$: $\omega_2 = \dfrac{${I} \times ${w}}{${I * k}} = ${fmt(w2)}\,\text{rad/s}$.`, ' rad/s'); },
  (r) => { const M = r.pick([2, 4, 10]), a = r.pick([0.2, 0.5, 1]); const I = Math.round(M * a * a * 5000) / 10000; return q('Rotational Motion', 'Moment of inertia', 'easy',
    R`A uniform disc has mass $${M}\,\text{kg}$ and radius $${a}\,\text{m}$. Its moment of inertia about the axis through its centre, perpendicular to its plane, is:`, I, [2 * I, I / 2, 3 * I],
    R`$I = \tfrac12 MR^2 = \tfrac12 \times ${M} \times (${a})^2 = ${fmt(I)}\,\text{kg m}^2$.`, ' kg m²'); },
  (r) => { const [m, R1, k] = r.pick([[4, 1, '2v'], [9, 1, '3v'], [8, 2, '2v'], [18, 2, '3v'], [1, 4, 'v/2'], [2, 8, 'v/2']]); return q('Gravitation', 'Escape speed', 'medium',
    R`The escape speed from the Earth is $v$. For a planet with ${m === 1 ? 'the same mass' : `${m} times the mass`} and ${R1 === 1 ? 'the same radius' : `${R1} times the radius`}, the escape speed is:`, `$${k}$`, ['$v$', '$2v$', '$3v$', '$v/2$', '$4v$'],
    R`$v_e = \sqrt{2GM/R}$, so it changes by $\sqrt{${m}/${R1}}$. The new value is $${k}$.`); },
  (r) => { const Y = r.pick([1, 2]), s = r.pick([2, 4, 6, 8]); const e = s / Y; return q('Mechanical Properties of Solids', "Young's modulus", 'medium',
    R`A wire has Young's modulus $${Y} \times 10^{11}\,\text{N/m}^2$. The stress on it is $${s} \times 10^{7}\,\text{N/m}^2$. The strain is:`, R`$${fmt(e)} \times 10^{-4}$`, [R`$${fmt(e)} \times 10^{-3}$`, R`$${fmt(e * 2)} \times 10^{-4}$`, R`$${fmt(e / 2)} \times 10^{-4}$`],
    R`Strain = stress $\div\ Y = \dfrac{${s} \times 10^{7}}{${Y} \times 10^{11}} = ${fmt(e)} \times 10^{-4}$.`); },
  (r) => { const k = r.pick([2, 3, 4]); return q('Mechanical Properties of Fluids', 'Terminal velocity', 'medium',
    R`A small steel ball falls through oil with terminal velocity $v$. A ball of the same steel with ${k} times the radius falls in the same oil with terminal velocity:`, `$${k * k}v$`, [`$${k}v$`, `$v/${k}$`, `$${k ** 3}v$`],
    R`Terminal velocity $\propto r^2$, so it becomes $${k}^2 v = ${k * k}v$.`); },
  (r) => { const A = r.pick([10, 20, 40]), k = r.pick([2, 4, 5]), v = r.pick([1, 2, 3]); return q('Mechanical Properties of Fluids', 'Equation of continuity', 'easy',
    R`Water flows at $${v}\,\text{m/s}$ through a pipe of area $${A}\,\text{cm}^2$. The pipe narrows to $${A / k}\,\text{cm}^2$. The speed there is:`, v * k, [v / k, v, v * k * k, v + k],
    R`$A_1v_1 = A_2v_2 \Rightarrow v_2 = \dfrac{${A} \times ${v}}{${A / k}} = ${v * k}\,\text{m/s}$.`, ' m/s'); },
  (r) => { const T = r.pick([0.03, 0.025, 0.04]), rad = r.pick([1, 2, 5]); const P = Math.round((4 * T / (rad / 100)) * 100) / 100; return q('Mechanical Properties of Fluids', 'Soap bubble', 'medium',
    R`The surface tension of a soap solution is $${T}\,\text{N/m}$. The extra pressure inside a soap bubble of radius $${rad}\,\text{cm}$ is:`, P, [P / 2, P * 2, P / 4],
    R`A bubble has two surfaces: $\Delta P = \dfrac{4T}{r} = \dfrac{4 \times ${T}}{${rad / 100}} = ${fmt(P)}\,\text{Pa}$.`, ' Pa'); },
  (r) => { const k = r.pick([2, 3]); return q('Thermal Properties of Matter', "Stefan's law", 'easy',
    R`The absolute temperature of a black body is made ${k} times. The energy it radiates per second becomes:`, k ** 4, [k, k * k, k ** 3],
    R`$E \propto T^4$, so it becomes $${k}^4 = ${k ** 4}$ times.`, ' times'); },
  (r) => { const Q = r.pick([100, 200, 300, 500]), W = r.pick([40, 60, 80]); return q('Thermodynamics', 'First law', 'easy',
    R`A gas takes in $${Q}\,\text{J}$ of heat and does $${W}\,\text{J}$ of work. Its internal energy increases by:`, Q - W, [Q + W, W, Q],
    R`$\Delta U = \Delta Q - \Delta W = ${Q} - ${W} = ${Q - W}\,\text{J}$.`, ' J'); },
  (r) => { const k = r.pick([2, 3, 4]), T = 300; return q('Kinetic Theory', 'rms speed', 'medium',
    R`The rms speed of the molecules of a gas at $${T}\,\text{K}$ is $v$. It becomes $${k}v$ at a temperature of:`, T * k * k, [T * k, T * k * k + 300, T / k],
    R`$v_{rms} \propto \sqrt T$, so $T' = ${k}^2 \times ${T} = ${T * k * k}\,\text{K}$.`, ' K'); },
  (r) => { const [name, f] = r.pick([['monatomic gas', 3], ['rigid diatomic gas', 5]]); const ans = f === 3 ? '$5/3$' : '$7/5$'; return q('Kinetic Theory', 'Ratio of specific heats', 'medium',
    R`For a ${name}, the ratio $\gamma = C_p/C_v$ is:`, ans, ['$5/3$', '$7/5$', '$4/3$', '$3/2$'],
    R`It has ${f} degrees of freedom, and $\gamma = 1 + \dfrac{2}{f} = 1 + \dfrac{2}{${f}}$, which is ${ans}.`); },
  (r) => { const A = r.pick([0.1, 0.2, 0.5]), w = r.pick([10, 20, 30]); const v = Math.round(A * w * 100) / 100; return q('Oscillations', 'Maximum speed in SHM', 'easy',
    R`A particle moves in simple harmonic motion with amplitude $${A}\,\text{m}$ and angular frequency $${w}\,\text{rad/s}$. Its greatest speed is:`, v, [v * 2, v / 2, w / A, v * w],
    R`$v_{max} = A\omega = ${A} \times ${w} = ${fmt(v)}\,\text{m/s}$.`, ' m/s'); },
  (r) => { const k = r.pick([2, 3, 4]); return q('Oscillations', 'Simple pendulum', 'easy',
    R`The time period of a simple pendulum is $T$. If its length is made ${k * k} times, the period becomes:`, `$${k}T$`, [`$${k * k}T$`, `$T/${k}$`, '$T$'],
    R`$T = 2\pi\sqrt{l/g} \propto \sqrt l$, so it becomes $\sqrt{${k * k}}\,T = ${k}T$.`); },
  (r) => { const f = r.pick([256, 300, 440, 512]), b = r.pick([2, 3, 4, 5, 6]); return q('Waves', 'Beats', 'easy',
    R`Two tuning forks of frequencies $${f}\,\text{Hz}$ and $${f + b}\,\text{Hz}$ sound together. The number of beats heard per second is:`, b, [b * 2, b + 1, f, 2 * f + b],
    R`Beat frequency $= |f_1 - f_2| = ${f + b} - ${f} = ${b}$.`); },
  (r) => { const c = r.pick([1, 2, 4, 5]), d = r.pick([10, 20, 30]); const V = (9 * c * 100) / d; return q('Electrostatic Potential and Capacitance', 'Potential of a point charge', 'easy',
    R`The electric potential at $${d}\,\text{cm}$ from a point charge of $${c}\,\text{nC}$ is: ($1/4\pi\varepsilon_0 = 9 \times 10^9\,\text{N m}^2/\text{C}^2$)`, V, [V * 2, V / 2, V * 10],
    R`$V = \dfrac{kq}{r} = \dfrac{9 \times 10^9 \times ${c} \times 10^{-9}}{${d / 100}} = ${fmt(V)}\,\text{V}$.`, ' V'); },
  (r) => { const E = r.pick([2, 3, 5, 6]); const d = r.pick([2, 5, 10]); return q('Electric Charges and Fields', 'Torque on a dipole', 'medium',
    R`A dipole of moment $${d} \times 10^{-8}\,\text{C m}$ is at right angles to a uniform field of $${E} \times 10^{5}\,\text{N/C}$. The torque on it is:`, `${fmt(d * E / 1000)} N m`, [`${fmt(d * E / 100)} N m`, `${fmt(d * E / 2000)} N m`, `${fmt(d * E / 500)} N m`],
    R`$\tau = pE\sin 90^\circ = ${d} \times 10^{-8} \times ${E} \times 10^5 = ${fmt(d * E / 1000)}\,\text{N m}$.`); },
  (r) => { const P = r.pick([2, 4, 5]), Q = r.pick([10, 20, 30]), k = r.pick([2, 3, 5]); return q('Current Electricity', 'Wheatstone bridge', 'easy',
    R`In a balanced Wheatstone bridge, $P = ${P}\,\Omega$, $Q = ${Q}\,\Omega$ and $R = ${P * k}\,\Omega$. The value of $S$ is:`, Q * k, [Q, Q / k, Q + P * k, 2 * Q * k],
    R`At balance $\dfrac PQ = \dfrac RS$, so $S = \dfrac{${Q} \times ${P * k}}{${P}} = ${Q * k}\,\Omega$.`, ' Ω'); },
  (r) => { const ri = r.pick([0.5, 1, 2]), I = r.pick([1, 2, 3]), Re = r.pick([3, 4, 5]); const E = I * (Re + ri); return q('Current Electricity', 'Internal resistance', 'medium',
    R`A cell of emf $${fmt(E)}\,\text{V}$ and internal resistance $${ri}\,\Omega$ is joined to a $${Re}\,\Omega$ resistor. The terminal voltage of the cell is:`, I * Re, [E, I * ri, E + I * ri],
    R`$I = \dfrac{E}{R + r} = \dfrac{${fmt(E)}}{${Re + ri}} = ${I}\,\text{A}$, so $V = IR = ${I} \times ${Re} = ${I * Re}\,\text{V}$.`, ' V'); },
  (r) => { const B = r.pick([0.2, 0.5, 1]), I = r.pick([2, 4, 5]), L = r.pick([0.5, 1, 2]); const F = Math.round(B * I * L * 100) / 100; return q('Moving Charges and Magnetism', 'Force on a wire', 'easy',
    R`A wire of length $${L}\,\text{m}$ carries $${I}\,\text{A}$ at right angles to a magnetic field of $${B}\,\text{T}$. The force on it is:`, F, [F * 2, F / 2, F * 4],
    R`$F = BIL = ${B} \times ${I} \times ${L} = ${fmt(F)}\,\text{N}$.`, ' N'); },
  (r) => { const N = r.pick([10, 50, 100]), I = r.pick([1, 2, 5]), A = r.pick([0.01, 0.02, 0.05]); const m = Math.round(N * I * A * 100) / 100; return q('Moving Charges and Magnetism', 'Magnetic moment of a coil', 'easy',
    R`A flat coil of $${N}$ turns and area $${A}\,\text{m}^2$ carries $${I}\,\text{A}$. Its magnetic moment is:`, m, [m / 2, m * 2, m * 10],
    R`$m = NIA = ${N} \times ${I} \times ${A} = ${fmt(m)}\,\text{A m}^2$.`, ' A m²'); },
  (r) => { const L = r.pick([0.1, 0.2, 0.5]), dI = r.pick([2, 4, 5]), t = r.pick([0.1, 0.2, 0.5]); const e = Math.round((L * dI / t) * 100) / 100; return q('Electromagnetic Induction', 'Self-induction', 'easy',
    R`The current in a coil of self-inductance $${L}\,\text{H}$ changes by $${dI}\,\text{A}$ in $${t}\,\text{s}$. The size of the induced emf is:`, e, [e * 2, e / 2, L * dI * t],
    R`$|e| = L\dfrac{\Delta I}{\Delta t} = ${L} \times \dfrac{${dI}}{${t}} = ${fmt(e)}\,\text{V}$.`, ' V'); },
  (r) => { const Np = r.pick([1000, 2000, 500]), k = r.pick([2, 4, 5, 10]), V = r.pick([220, 200, 240]); return q('Alternating Current', 'Transformer', 'easy',
    R`An ideal transformer has $${Np}$ turns in the primary and $${Np / k}$ in the secondary. If the primary voltage is $${V}\,\text{V}$, the secondary voltage is:`, V / k, [V * k, V, V / (k * k)],
    R`$V_s = V_p\dfrac{N_s}{N_p} = ${V} \times \dfrac{${Np / k}}{${Np}} = ${fmt(V / k)}\,\text{V}$.`, ' V'); },
  (r) => { const I = r.pick([2, 4, 5, 10]); return q('Alternating Current', 'rms value', 'easy',
    R`The peak value of an alternating current is $${I}\sqrt2\,\text{A}$. Its rms value is:`, I, [2 * I, I / 2, 4 * I],
    R`$I_{rms} = \dfrac{I_0}{\sqrt2} = \dfrac{${I}\sqrt2}{\sqrt2} = ${I}\,\text{A}$.`, ' A'); },
  (r) => { const [f, u, v] = r.pick([[10, 15, 30], [10, 30, 15], [20, 30, 60], [20, 60, 30], [15, 20, 60], [12, 36, 18]]); return q('Ray Optics', 'Lens formula', 'medium',
    R`An object is placed $${u}\,\text{cm}$ in front of a convex lens of focal length $${f}\,\text{cm}$. The distance of the image from the lens is:`, v, [f, u, u + f, u - f],
    R`$\dfrac1v = \dfrac1f - \dfrac1{|u|} = \dfrac1{${f}} - \dfrac1{${u}}$, so $v = ${v}\,\text{cm}$, on the other side.`, ' cm'); },
  (r) => { const n = r.pick([1.5, 1.2, 2, 2.5]); const v = 3 / n; return q('Ray Optics', 'Refractive index', 'easy',
    R`The refractive index of a medium is $${n}$. The speed of light in it is: ($c = 3 \times 10^8\,\text{m/s}$)`, R`$${fmt(v)} \times 10^8\,\text{m/s}$`, [R`$${fmt(3 * n)} \times 10^8\,\text{m/s}$`, R`$3 \times 10^8\,\text{m/s}$`, R`$${fmt(v / 2)} \times 10^8\,\text{m/s}$`],
    R`$v = \dfrac cn = \dfrac{3 \times 10^8}{${n}} = ${fmt(v)} \times 10^8\,\text{m/s}$.`); },
  (r) => { const l = r.pick([400, 500, 600]), D = r.pick([1, 2]), d = r.pick([0.5, 1, 2]); const b = l * D / (d * 1000); return q('Wave Optics', "Young's double slit", 'medium',
    R`In Young's experiment the wavelength is $${l}\,\text{nm}$, the slits are $${d}\,\text{mm}$ apart and the screen is $${D}\,\text{m}$ away. The fringe width is:`, b, [b * 2, b / 2, b * 4],
    R`$\beta = \dfrac{\lambda D}{d} = \dfrac{${l} \times 10^{-9} \times ${D}}{${d} \times 10^{-3}}\,\text{m} = ${fmt(b)}\,\text{mm}$.`, ' mm'); },
  (r) => { const k = r.pick([2, 3, 4, 5]); return q('Dual Nature of Radiation', 'de Broglie wavelength', 'medium',
    R`An electron accelerated through $V$ volts has de Broglie wavelength $\lambda$. If the voltage is made ${k * k} times, the wavelength becomes:`, R`$\lambda/${k}$`, [R`$\lambda/${k * k}$`, R`$${k}\lambda$`, R`$${k * k}\lambda$`],
    R`$\lambda = \dfrac{h}{\sqrt{2meV}} \propto \dfrac1{\sqrt V}$, so it becomes $\dfrac{\lambda}{\sqrt{${k * k}}} = \lambda/${k}$.`); },
  (r) => { const n = r.int(1, 4); const E = { 1: '13.6', 2: '3.4', 3: '1.51', 4: '0.85' }; return q('Atoms', 'Energy levels of hydrogen', 'easy',
    R`The energy of the electron in the $n = ${n}$ orbit of hydrogen is about:`, `−${E[n]} eV`, Object.values(E).filter((x) => x !== E[n]).map((x) => `−${x} eV`).concat(`+${E[n]} eV`),
    R`$E_n = -\dfrac{13.6}{n^2}\,\text{eV} = -\dfrac{13.6}{${n * n}}\,\text{eV}$, which is about −${E[n]} eV.`); },
  (r) => { const n = r.pick([2, 3, 4]); return q('Atoms', 'Radius of Bohr orbits', 'easy',
    R`The radius of the first Bohr orbit of hydrogen is $a_0$. The radius of the orbit with $n = ${n}$ is:`, `$${n * n}a_0$`, [`$${n}a_0$`, `$a_0/${n * n}$`, `$${2 * n * n}a_0$`],
    R`$r_n \propto n^2$, so $r = ${n}^2a_0 = ${n * n}a_0$.`); },
  (r) => { const [a, b, x, y] = r.pick([[27, 8, 3, 2], [64, 27, 4, 3], [125, 64, 5, 4], [125, 27, 5, 3], [216, 125, 6, 5]]); return q('Nuclei', 'Size of the nucleus', 'medium',
    `Two nuclei have mass numbers ${a} and ${b}. The ratio of their radii is:`, `${x} : ${y}`, [`${a} : ${b}`, `${y} : ${x}`, `${x * x} : ${y * y}`],
    R`$R \propto A^{1/3}$. So the ratio is $(${a})^{1/3} : (${b})^{1/3}$ = ${x} : ${y}.`); },
];
