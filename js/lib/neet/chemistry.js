// Extra Chemistry questions for the NEET papers: computed questions and fact tables.
import { fmt } from '../papers.js';
import { tbl } from './table.js';
const R = String.raw;
const q = (chapter, topic, difficulty, content, ans, wrong, solution, unit = '') => ({ chapter, topic, difficulty, unit, content, ans, wrong, solution });

export const CHEMISTRY_TABLES = [
  tbl('Structure of Atom', 'Scientists', 'What is {} known for?', 'Who is known for {}?', `
J. J. Thomson ~ discovering the electron
Rutherford ~ the nuclear model from the alpha scattering experiment
Chadwick ~ discovering the neutron
Millikan ~ the oil drop experiment for the charge on the electron
Heisenberg ~ the uncertainty principle
de Broglie ~ the idea that matter has wave nature`),
  tbl('Chemical Bonding', 'Bond order', 'By molecular orbital theory, the bond order of {} is:', '', R`
$\mathrm{N_2}$ ~ 3
$\mathrm{O_2}$ ~ 2
$\mathrm{O_2^-}$ ~ 1.5
$\mathrm{O_2^+}$ ~ 2.5
$\mathrm{F_2}$ ~ 1
$\mathrm{O_2^{2-}}$ ~ 1`),
  tbl('Chemical Kinetics', 'Units of the rate constant', 'The unit of the rate constant of a {} reaction is:', 'Which reaction has a rate constant with the unit {}?', R`
zero-order ~ $\text{mol L}^{-1}\text{s}^{-1}$
first-order ~ $\text{s}^{-1}$
second-order ~ $\text{L mol}^{-1}\text{s}^{-1}$
third-order ~ $\text{L}^2\text{mol}^{-2}\text{s}^{-1}$`),
  tbl('d- and f-Block Elements', 'Uses of transition metals', '{} is used as or in:', 'Which substance is used as or in {}?', R`
$\mathrm{TiO_2}$ ~ the pigment industry
$\mathrm{V_2O_5}$ ~ the catalyst for making sulphuric acid
Finely divided iron ~ the catalyst for making ammonia
Nickel ~ the catalyst for adding hydrogen to oils
$\mathrm{PdCl_2}$ ~ the Wacker process for making ethanal
$\mathrm{TiCl_4}$ with $\mathrm{Al(CH_3)_3}$ ~ the Ziegler catalyst for polythene`),
  tbl('Coordination Compounds', 'Metals in important complexes', 'The metal in {} is:', 'Which substance contains {}?', `
chlorophyll ~ magnesium
haemoglobin ~ iron
vitamin B12 ~ cobalt
cis-platin ~ platinum
Wilkinson's catalyst ~ rhodium`),
  tbl('Coordination Compounds', 'Coordination number', 'The coordination number of the metal in {} is:', '', R`
$\mathrm{[Ag(NH_3)_2]^+}$ ~ 2
$\mathrm{[Ni(CO)_4]}$ ~ 4
$\mathrm{[PtCl_4]^{2-}}$ ~ 4
$\mathrm{[Co(NH_3)_6]^{3+}}$ ~ 6
$\mathrm{[Co(en)_3]^{3+}}$ ~ 6
$\mathrm{[Fe(CO)_5]}$ ~ 5`),
  tbl('Coordination Compounds', 'Types of isomerism', 'The isomers in the pair {} show:', 'Which pair shows {}?', R`
$\mathrm{[Co(NH_3)_5(NO_2)]Cl_2}$ and $\mathrm{[Co(NH_3)_5(ONO)]Cl_2}$ ~ linkage isomerism
$\mathrm{[Co(NH_3)_5(SO_4)]Br}$ and $\mathrm{[Co(NH_3)_5Br]SO_4}$ ~ ionisation isomerism
$\mathrm{[Co(NH_3)_6][Cr(CN)_6]}$ and $\mathrm{[Cr(NH_3)_6][Co(CN)_6]}$ ~ coordination isomerism
$\mathrm{[Cr(H_2O)_6]Cl_3}$ and $\mathrm{[Cr(H_2O)_5Cl]Cl_2 \cdot H_2O}$ ~ solvate (hydrate) isomerism`),
  tbl('Haloalkanes, Alcohols, Aldehydes and Amines', 'Named reactions', 'What does the {} do?', 'Which reaction does this: {}?', `
Wurtz reaction ~ it joins two alkyl halides with sodium in dry ether
Sandmeyer reaction ~ it changes a diazonium salt into a haloarene with a copper(I) salt
Reimer-Tiemann reaction ~ it puts a CHO group on phenol with chloroform and alkali
Kolbe reaction ~ it makes salicylic acid from sodium phenoxide and carbon dioxide
Rosenmund reduction ~ it changes an acid chloride into an aldehyde
Clemmensen reduction ~ it changes a carbonyl group into CH2 with zinc amalgam and HCl
Hoffmann bromamide reaction ~ it changes an amide into an amine with one carbon less
Cannizzaro reaction ~ it turns an aldehyde without alpha-hydrogen into an alcohol and an acid salt`),
  tbl('Organic Chemistry', 'Chemical tests', '{} is used to:', 'Which reagent is used to {}?', `
Lucas reagent ~ tell primary, secondary and tertiary alcohols apart
Tollens' reagent ~ give a silver mirror with aldehydes
Bromine water ~ test for unsaturation
Hinsberg's reagent ~ tell primary, secondary and tertiary amines apart
Neutral ferric chloride ~ give a violet colour with phenol`),
  tbl('Organic Chemistry', 'IUPAC names', 'The IUPAC name of {} is:', 'The common name of {} is:', `
acetone ~ propanone
acetaldehyde ~ ethanal
formic acid ~ methanoic acid
acetic acid ~ ethanoic acid
isopropyl alcohol ~ propan-2-ol
ethyl methyl ether ~ methoxyethane`),
  tbl('Organic Chemistry', 'Purification methods', '{} is a good way to separate or purify:', 'Which method is good for {}?', `
Sublimation ~ naphthalene mixed with a salt that does not sublime
Simple distillation ~ chloroform and aniline, whose boiling points differ a lot
Fractional distillation ~ acetone and methanol, whose boiling points are close
Steam distillation ~ aniline, which is volatile in steam and does not mix with water
Vacuum distillation ~ glycerol, which breaks down below its boiling point`),
  tbl('Biomolecules', 'Vitamins and deficiency', 'Lack of {} causes:', 'Lack of which vitamin causes {}?', `
vitamin A ~ night blindness
vitamin B1 ~ beri-beri
vitamin B12 ~ pernicious anaemia
vitamin C ~ scurvy
vitamin D ~ rickets
vitamin K ~ longer blood clotting time`),
  tbl('Biomolecules', 'Hydrolysis of carbohydrates', 'On hydrolysis, {} gives:', 'Which carbohydrate gives {} on hydrolysis?', `
sucrose ~ glucose and fructose
lactose ~ glucose and galactose
maltose ~ two molecules of glucose
starch ~ many molecules of alpha-glucose
cellulose ~ many molecules of beta-glucose`),
  tbl('Principles of Practical Chemistry', 'Flame test', 'In the flame test, {} ions give:', 'Which ions give {} in the flame test?', `
calcium ~ a brick red flame
strontium ~ a crimson red flame
barium ~ an apple green flame
copper(II) ~ a green flame with a blue centre`),
  tbl('Principles of Practical Chemistry', 'Salt analysis', 'The group reagent for the cation group with {} is:', 'Which ion belongs to the group whose reagent is {}?', R`
$\mathrm{Pb^{2+}}$ (group I) ~ dilute HCl
$\mathrm{Cu^{2+}}$ (group II) ~ hydrogen sulphide with dilute HCl
$\mathrm{Fe^{3+}}$ (group III) ~ ammonium hydroxide with ammonium chloride
$\mathrm{Zn^{2+}}$ (group IV) ~ hydrogen sulphide with ammonium hydroxide
$\mathrm{Ba^{2+}}$ (group V) ~ ammonium carbonate with ammonium hydroxide`),
  tbl('Classification of Elements', 'Names of heavy elements', 'The temporary IUPAC name for atomic number {} is:', '', `
101 ~ unnilunium
104 ~ unnilquadium
106 ~ unnilhexium
109 ~ unnilennium
110 ~ ununnilium
120 ~ unbinilium`),
  tbl('Solutions', 'Types of solution', '{} is an example of:', 'Which is an example of {}?', `
Air ~ a gas dissolved in a gas
Soda water ~ a gas dissolved in a liquid
Glucose in water ~ a solid dissolved in a liquid
An alloy such as brass ~ a solid dissolved in a solid
Amalgam of mercury with sodium ~ a liquid dissolved in a solid`),
];

const s = (x) => R`$${x}$`;
export const CHEMISTRY_EXTRA = [
  (r) => { const l = r.int(0, 3); const n = 2 * l + 1; return q('Structure of Atom', 'Orbitals in a subshell', 'easy',
    R`The number of orbitals in the subshell with $l = ${l}$ is:`, n, [2 * n, n + 2, n + 1, 9], R`Number of orbitals $= 2l + 1 = 2(${l}) + 1 = ${n}$.`); },
  (r) => { const [o, n, l] = r.pick([['2s', 2, 0], ['3s', 3, 0], ['3p', 3, 1], ['4s', 4, 0], ['4p', 4, 1], ['4d', 4, 2], ['3d', 3, 2]]); const k = n - l - 1; return q('Structure of Atom', 'Radial nodes', 'medium',
    `The number of radial nodes in a ${o} orbital is:`, k, [k + 1, k + 2, k + 3], R`Radial nodes $= n - l - 1 = ${n} - ${l} - 1 = ${k}$.`); },
  (r) => { const a = r.pick([1, 2, 3]), b = r.pick([4, 7, 8, 9]); const x = a / (a + b); return q('Solutions', 'Mole fraction', 'easy',
    `A solution has ${a} mol of solute in ${b} mol of solvent. The mole fraction of the solute is:`, `$${a}/${a + b}$`, [`$${a}/${b}$`, `$${b}/${a + b}$`, `$${b}/${a}$`],
    R`$x = \dfrac{n_{solute}}{n_{total}} = \dfrac{${a}}{${a} + ${b}}$, which is ${fmt(x)}.`); },
  (r) => { const m = r.pick([1, 2, 3]), i = r.pick([['glucose', 1], ['NaCl', 2]]); const T = Math.round(0.52 * m * i[1] * 100) / 100; return q('Solutions', 'Rise in boiling point', 'medium',
    R`The rise in boiling point of a ${m} molal solution of ${i[0]} in water is: ($K_b = 0.52\,\text{K kg mol}^{-1}$; assume full dissociation of salts)`, T, [T * 2, T / 2, T + 0.52, 0.52 * m * 3],
    R`$\Delta T_b = iK_bm = ${i[1]} \times 0.52 \times ${m} = ${fmt(T)}\,\text{K}$.`, ' K'); },
  (r) => { const [ion, n] = r.pick([['Al^{3+}', 3], ['Cu^{2+}', 2], ['Ag^+', 1], ['Mg^{2+}', 2], ['Na^+', 1]]), k = r.pick([1, 2]); return q('Electrochemistry', 'Faraday and moles', 'easy',
    R`The charge needed to reduce ${k} mol of $\mathrm{${ion}}$ to the metal is:`, `${n * k} F`, [1, 2, 3, 4, 6, 5].filter((x) => x !== n * k).map((x) => `${x} F`),
    R`Each ion takes ${n} electron(s), so the charge is $${n} \times ${k} = ${n * k}$ F.`); },
  (r) => { const Q = r.pick([50, 100, 200]), W = r.pick([20, 30, 40]); return q('Thermodynamics', 'First law', 'easy',
    `A system takes in ${Q} J of heat, and ${W} J of work is done on it. The change in its internal energy is:`, Q + W, [Q - W, Q, W - Q],
    R`$\Delta U = q + w = ${Q} + ${W} = ${Q + W}\,\text{J}$ (work done on the system is positive).`, ' J'); },
  (r) => { const [eqn, d] = r.pick([[R`\mathrm{N_2 + 3H_2 \rightleftharpoons 2NH_3}`, -2], [R`\mathrm{PCl_5 \rightleftharpoons PCl_3 + Cl_2}`, 1], [R`\mathrm{H_2 + I_2 \rightleftharpoons 2HI}`, 0], [R`\mathrm{2SO_2 + O_2 \rightleftharpoons 2SO_3}`, -1], [R`\mathrm{N_2O_4 \rightleftharpoons 2NO_2}`, 1]]);
    const f = (x) => (x === 0 ? '$K_p = K_c$' : x === 1 ? '$K_p = K_c(RT)$' : `$K_p = K_c(RT)^{${x}}$`); return q('Equilibrium', 'Kp and Kc', 'medium',
      `For the gas reaction $${eqn}$, the correct relation is:`, f(d), [-2, -1, 0, 1, 2].filter((x) => x !== d).map(f),
      R`$K_p = K_c(RT)^{\Delta n}$. Here $\Delta n$ = moles of gas products − moles of gas reactants $= ${d}$. So ${f(d)}.`); },
  (r) => { const x = r.pick([2, 3, 4, 5]); return q('Equilibrium', 'Solubility product', 'medium',
    R`The solubility of a salt $AB$ in water is $10^{-${x}}\,\text{mol L}^{-1}$. Its solubility product is:`, s(`10^{-${2 * x}}`), [s(`10^{-${x}}`), s(`10^{-${3 * x}}`), s(`10^{-${2 * x + 1}}`)],
    R`For $AB$, $K_{sp} = s^2 = (10^{-${x}})^2 = 10^{-${2 * x}}$.`); },
  (r) => { const p = r.pick([4.7, 4.8, 9.2, 3.8]), k = r.pick([1, 10, 100]); const e = Math.log10(k); return q('Equilibrium', 'Buffer solutions', 'medium',
    R`An acidic buffer has $\text{p}K_a = ${p}$ and $[\text{salt}]/[\text{acid}] = ${k}$. Its pH is:`, p + e, [p - e - 1, p + e + 1, p + e + 2, 14 - p],
    R`$\text{pH} = \text{p}K_a + \log\dfrac{[\text{salt}]}{[\text{acid}]} = ${p} + ${e} = ${fmt(p + e)}$.`); },
  (r) => { const n = r.int(1, 5); const mu = (k) => Math.sqrt(k * (k + 2)).toFixed(2); return q('d- and f-Block Elements', 'Magnetic moment', 'medium',
    `An ion has ${n} unpaired electron(s). Its spin-only magnetic moment is:`, `${mu(n)} BM`, [1, 2, 3, 4, 5].filter((k) => k !== n).map((k) => `${mu(k)} BM`),
    R`$\mu = \sqrt{n(n+2)} = \sqrt{${n} \times ${n + 2}}$ = ${mu(n)} BM.`); },
  (r) => { const c = r.pick([10, 20, 40]), k = r.pick([3, 4, 5]); const n = r.pick([10, 15]); return q('Chemical Kinetics', 'First-order decay', 'medium',
    R`A first-order reaction has a half-life of $${n}\,\text{min}$. Starting from $${c}\,\text{g}$, the mass left after $${n * k}\,\text{min}$ is:`, c / 2 ** k, [c / 2 ** (k - 1), c / 2 ** (k + 1), c / k],
    R`$${n * k}/${n} = ${k}$ half-lives, so $\dfrac{${c}}{2^{${k}}} = ${fmt(c / 2 ** k)}\,\text{g}$ is left.`, ' g'); },
  (r) => { const [a, w, why] = r.pick([
    ['Trichloroacetic acid', ['Dichloroacetic acid', 'Chloroacetic acid', 'Acetic acid'], 'Three chlorine atoms pull electrons most strongly and make the anion most stable.'],
    ['Formic acid', ['Acetic acid', 'Propanoic acid', 'Butanoic acid'], 'Alkyl groups push electrons and weaken the acid; formic acid has none.'],
    ['Fluoroacetic acid', ['Chloroacetic acid', 'Bromoacetic acid', 'Iodoacetic acid'], 'Fluorine is the most electronegative halogen, so its −I effect is strongest.'],
    ['Acetic acid', ['Phenol', 'Water', 'Ethanol'], 'The carboxylate ion is more stable than the phenoxide, hydroxide and ethoxide ions.']]);
    return q('Aldehydes, Ketones and Carboxylic Acids', 'Strength of acids', 'medium', `Which of these is the strongest acid: ${r.shuffle([a, ...w]).map((x) => x.toLowerCase()).join(', ')}?`, a, w, why); },
  (r) => { const [a, w, why] = r.pick([
    [R`$\mathrm{(CH_3)_3C^+}$`, [R`$\mathrm{(CH_3)_2CH^+}$`, R`$\mathrm{CH_3CH_2^+}$`, R`$\mathrm{CH_3^+}$`], 'Three methyl groups spread the positive charge by the +I effect and hyperconjugation.'],
    [R`$\mathrm{(C_6H_5)_3C^+}$`, [R`$\mathrm{(C_6H_5)_2CH^+}$`, R`$\mathrm{C_6H_5CH_2^+}$`, R`$\mathrm{CH_3CH_2^+}$`], 'Resonance with three benzene rings spreads the positive charge the most.']]);
    return q('Organic Chemistry', 'Stability of carbocations', 'medium', `Which of these carbocations is the most stable: ${r.shuffle([a, ...w]).join(', ')}?`, a, w, why); },
  (r) => { const [f, sg, pi] = r.pick([['C_2H_4', 5, 1], ['C_2H_2', 3, 2], ['C_6H_6', 12, 3], ['CH_2=CH-CH=CH_2', 9, 2], ['CH_3-CH=CH_2', 8, 1]]); const t = (a, b) => `${a} σ and ${b} π`; return q('Organic Chemistry', 'Sigma and pi bonds', 'easy',
    R`The numbers of σ and π bonds in $\mathrm{${f}}$ are:`, t(sg, pi), [t(sg + 1, pi), t(sg, pi + 1), t(sg - 1, pi + 1), t(pi, sg)],
    `A single bond is one σ bond, a double bond is one σ and one π, and a triple bond is one σ and two π. Counting every bond gives ${t(sg, pi)}.`); },
];
