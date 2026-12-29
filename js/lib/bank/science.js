// School-level Physics and Chemistry for the NDA General Ability Test, and extra Class 12 Chemistry for CUET.
// Drafts written with AI help. A teacher has not checked them yet.
import { fmt } from '../papers.js';
import { tbl } from '../neet/table.js';

const R = String.raw;
export const q = (chapter, topic, difficulty, content, ans, wrong, solution, unit = '') => ({ chapter, topic, difficulty, unit, content, ans, wrong, solution });

export const NDA_PHYSICS = [
  tbl('Measurement', 'SI units', 'The SI unit of {} is the:', 'The {} is the SI unit of:', `
force ~ newton
energy ~ joule
power ~ watt
pressure ~ pascal
frequency ~ hertz
electric charge ~ coulomb
electric potential ~ volt
electric resistance ~ ohm
luminous intensity ~ candela
temperature ~ kelvin`),
  tbl('Measurement', 'Measuring instruments', 'The {} is used to measure:', 'Which instrument is used to measure {}?', `
barometer ~ atmospheric pressure
hygrometer ~ humidity of air
anemometer ~ wind speed
hydrometer ~ relative density of a liquid
ammeter ~ electric current
voltmeter ~ potential difference
altimeter ~ height above the ground or sea level
sphygmomanometer ~ blood pressure`),
  tbl('Everyday Devices', 'Working principles', 'The {} works on the principle of:', 'Which device works on the principle of {}?', `
hydraulic press ~ Pascal's law
rocket ~ conservation of momentum
submarine ~ Archimedes' principle
electric generator ~ electromagnetic induction
optical fibre ~ total internal reflection
electric iron ~ the heating effect of current
simple periscope ~ reflection by plane mirrors`),
  tbl('Everyday Devices', 'Change of energy', 'What change of energy takes place in the {}?', 'Which device changes {}?', `
battery ~ chemical energy into electrical energy
electric motor ~ electrical energy into mechanical energy
dynamo ~ mechanical energy into electrical energy
solar cell ~ light energy into electrical energy
microphone ~ sound energy into electrical energy
loudspeaker ~ electrical energy into sound energy`),
  tbl('Light', 'Light in nature', 'The main reason for {} is:', 'Which of these is mainly due to {}?', `
the twinkling of stars ~ refraction in the atmosphere
the blue colour of the sky ~ scattering of light
the sparkle of a cut diamond ~ total internal reflection
the colours of a soap film ~ interference of light
an image in a plane mirror ~ regular reflection`),
  tbl('Light', 'Defects of the eye', '{} is corrected with:', 'Which defect of the eye is corrected with {}?', `
Short sight (myopia) ~ a concave lens
Long sight (hypermetropia) ~ a convex lens
Astigmatism ~ a cylindrical lens
Presbyopia with short sight ~ a bifocal lens`),
  tbl('Sound', 'Features of sound', 'The {} of a sound depends mainly on:', 'Which feature of a sound depends mainly on {}?', `
loudness ~ the amplitude of the vibration
pitch ~ the frequency of the vibration
quality ~ the shape of the wave
speed ~ the medium it travels in`),
  tbl('Heat', 'Heat in daily life', '{} is an example of:', 'Which of these is an example of {}?', `
A metal spoon getting hot in tea ~ conduction
A sea breeze ~ convection
Heat of the Sun reaching the Earth ~ radiation
Drying of wet clothes ~ evaporation
Dew on grass ~ condensation
Shrinking of naphthalene balls ~ sublimation`),
  (r) => { const m = r.int(2, 12) * 100, d = r.pick([0.5, 0.8, 2, 2.5, 4, 5, 8]); const v = m / d; return q('Matter', 'Density', 'easy',
    `A body has a mass of ${m} g and a density of ${d} g/cm³. Its volume is:`, v, [m * d, v * 2, v / 2], `Volume = mass ÷ density = ${m} ÷ ${d} = ${fmt(v)} cm³.`, ' cm³'); },
  (r) => { const c = r.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 80, 100]); const f = (c * 9) / 5 + 32; return q('Heat', 'Temperature scales', 'easy',
    `A temperature of ${c} °C on the Fahrenheit scale is:`, f, [f - 32, f + 32, c + 32], `F = (9/5)C + 32 = (9/5) × ${c} + 32 = ${fmt(f)} °F.`, ' °F'); },
  (r) => { const t = r.int(1, 8), v = r.pick([330, 340, 350]); const d = (v * t) / 2; return q('Sound', 'Echo', 'medium',
    `A person hears the echo of a clap from a cliff after ${t} s. If the speed of sound is ${v} m/s, the cliff is at a distance of:`, d, [v * t, d / 2, d + v], `Sound goes to the cliff and back, so distance = ${v} × ${t} ÷ 2 = ${d} m.`, ' m'); },
  (r) => { const F = r.int(2, 12) * 50, A = r.pick([0.5, 2, 4, 5, 10]); const p = F / A; return q('Matter', 'Pressure', 'easy',
    `A force of ${F} N acts at right angles to an area of ${A} m². The pressure is:`, p, [F * A, p * 2, p + 10], `Pressure = force ÷ area = ${F} ÷ ${A} = ${fmt(p)} Pa.`, ' Pa'); },
  (r) => { const W = r.pick([40, 60, 100, 500, 1000, 2000]), h = r.pick([2, 5, 8, 10]), d = r.pick([10, 20, 30]); const u = (W * h * d) / 1000; return q('Electricity', 'Units of electrical energy', 'medium',
    `A ${W} W appliance is used ${h} hours a day for ${d} days. The electrical energy used, in kilowatt-hours (units), is:`, u, [u * 10, u / 10, u * 2], `Energy = ${W} × ${h} × ${d} ÷ 1000 = ${fmt(u)} units.`, ' units'); },
  (r) => { const f = r.int(5, 30); return q('Light', 'Spherical mirrors', 'easy', `The radius of curvature of a spherical mirror is ${2 * f} cm. Its focal length is:`, f, [2 * f, 4 * f, f / 2], `Focal length = half the radius of curvature = ${f} cm.`, ' cm'); },
  (r) => { const u = r.pick([0, 5, 10]), a = r.pick([2, 3, 4, 5]), t = r.int(2, 9); const v = u + a * t; return q('Motion', 'Equations of motion', 'easy',
    `A car moving at ${u} m/s speeds up at ${a} m/s² for ${t} s. Its final speed is:`, v, [a * t + 2 * u + 1, v + a, v - a], `v = u + at = ${u} + ${a} × ${t} = ${v} m/s.`, ' m/s'); },
  (r) => { const m = r.int(2, 40); return q('Motion', 'Mass and weight', 'easy', `Taking g = 10 m/s², the weight of a body of mass ${m} kg is:`, m * 10, [m, m * 100, m * 5], `W = mg = ${m} × 10 = ${m * 10} N.`, ' N'); },
];

export const NDA_CHEMISTRY = [
  tbl('Compounds', 'Common names', 'The chemical formula of {} is:', '{} is the formula of:', `
baking soda ~ NaHCO₃
washing soda ~ Na₂CO₃·10H₂O
quicklime ~ CaO
slaked lime ~ Ca(OH)₂
gypsum ~ CaSO₄·2H₂O
plaster of Paris ~ CaSO₄·½H₂O
blue vitriol ~ CuSO₄·5H₂O
caustic soda ~ NaOH
limestone ~ CaCO₃`),
  tbl('Metals', 'Ores', '{} is an ore of:', 'Which of these is an ore of {}?', `
Haematite ~ iron
Bauxite ~ aluminium
Galena ~ lead
Cinnabar ~ mercury
Malachite ~ copper
Zinc blende ~ zinc
Pitchblende ~ uranium
Cassiterite ~ tin`),
  tbl('Metals', 'Alloys', 'The main elements in {} are:', 'Which alloy is made mainly of {}?', `
brass ~ copper and zinc
bronze ~ copper and tin
solder ~ lead and tin
German silver ~ copper, zinc and nickel
duralumin ~ aluminium and copper
steel ~ iron and carbon`),
  tbl('Acids, Bases and Salts', 'Acids around us', 'The main acid in {} is:', '{} is the main acid in:', `
lemon ~ citric acid
vinegar ~ acetic acid
curd ~ lactic acid
tamarind ~ tartaric acid
an ant's sting ~ formic acid
gastric juice ~ hydrochloric acid`),
  tbl('Materials', 'What things are made from', 'The main raw materials of {} are:', '{} are the main raw materials of:', `
glass ~ sand, soda ash and limestone
cement ~ limestone and clay
soap ~ oil or fat and caustic soda
gunpowder ~ charcoal, sulphur and potassium nitrate
paper ~ wood pulp and other plant fibres`),
  tbl('Carbon', 'Forms of carbon', 'Which statement is true of {}?', 'Which form of carbon fits this statement: {}?', `
diamond ~ it is the hardest natural substance
graphite ~ it is soft, slippery and conducts electricity
fullerene ~ its molecules are like hollow balls
activated charcoal ~ it takes up gases and colours on its surface`),
  tbl('Laws of Chemical Combination', 'Laws and scientists', 'Who stated the {}?', '{} stated the:', `
law of conservation of mass ~ Antoine Lavoisier
law of definite proportions ~ Joseph Proust
law of multiple proportions ~ John Dalton
law of gaseous volumes ~ Joseph Gay-Lussac`),
  tbl('Air and Gases', 'Making gases in the laboratory', '{} is made in the laboratory from:', 'Which gas is made from {}?', `
Hydrogen ~ zinc and dilute sulphuric acid
Carbon dioxide ~ marble and dilute hydrochloric acid
Oxygen ~ potassium chlorate heated with manganese dioxide
Ammonia ~ ammonium chloride and slaked lime
Chlorine ~ manganese dioxide and concentrated hydrochloric acid`),
  tbl('Air and Gases', 'Uses of gases', '{} is used:', 'Which gas is used {}?', `
Helium ~ to fill weather balloons safely
Chlorine ~ to kill germs in drinking water
Acetylene ~ with oxygen, to weld metals
Carbon dioxide ~ in many fire extinguishers
Argon ~ to fill electric bulbs`),
  tbl('Atomic Structure', 'Particles and discoverers', 'Who discovered the {}?', '{} discovered the:', `
electron ~ J. J. Thomson
neutron ~ James Chadwick
atomic nucleus ~ Ernest Rutherford
X-rays ~ Wilhelm Röntgen`),
  tbl('Changes', 'Physical and chemical changes', '{} is an example of:', 'Which of these is an example of {}?', `
Rusting of iron ~ slow oxidation
Burning of a candle ~ combustion
Turning of milk into curd ~ fermentation
Melting of ice ~ a physical change
Vinegar reacting with baking soda ~ an acid and a base giving off a gas`),
  (r) => { const [n, z, a] = r.pick([['sodium', 11, 23], ['chlorine', 17, 35], ['aluminium', 13, 27], ['phosphorus', 15, 31], ['calcium', 20, 40], ['fluorine', 9, 19], ['iron', 26, 56], ['potassium', 19, 39]]);
    return q('Atomic Structure', 'Number of neutrons', 'easy', `An atom of ${n} has atomic number ${z} and mass number ${a}. The number of neutrons in it is:`, a - z, [z, a, a + z], `Neutrons = mass number − atomic number = ${a} − ${z} = ${a - z}.`); },
  (r) => { const [n, m, how] = r.pick([['water, H₂O', 18, '2 × 1 + 16'], ['carbon dioxide, CO₂', 44, '12 + 2 × 16'], ['ammonia, NH₃', 17, '14 + 3 × 1'], ['methane, CH₄', 16, '12 + 4 × 1'], ['sulphuric acid, H₂SO₄', 98, '2 × 1 + 32 + 4 × 16'], ['calcium carbonate, CaCO₃', 100, '40 + 12 + 3 × 16'], ['nitric acid, HNO₃', 63, '1 + 14 + 3 × 16']]);
    return q('Atomic Structure', 'Molecular weight', 'easy', `The molecular (formula) weight of ${n}, is (H = 1, C = 12, N = 14, O = 16, S = 32, Ca = 40):`, m, [m + 2, m - 2, m * 2], `${how} = ${m}.`); },
];

export const CUET_PHYSICS = [
  tbl('Semiconductor Electronics', 'Semiconductors and diodes', 'Which statement is true of {}?', 'Which of these fits the statement: {}?', `
an n-type semiconductor ~ most of its charge carriers are electrons
a p-type semiconductor ~ most of its charge carriers are holes
a pn junction in forward bias ~ its depletion layer becomes narrower
a pn junction in reverse bias ~ its depletion layer becomes wider
a full-wave rectifier ~ it uses both halves of the alternating input`),
  tbl('Electromagnetic Induction', 'Laws of electricity and magnetism', '{} gives:', 'Which law or rule gives {}?', `
Gauss's law ~ the electric flux through a closed surface
Faraday's law ~ the size of the induced emf
Lenz's law ~ the direction of the induced current
the Biot–Savart law ~ the magnetic field of a small piece of current
Coulomb's law ~ the force between two point charges`),
  tbl('Wave Optics', 'Light as a wave', '{} is explained by:', 'Which of these is explained by {}?', `
the bright and dark fringes of two slits ~ interference
the bending of light round a narrow slit ~ diffraction
the cutting of glare by special sunglasses ~ polarisation
the splitting of white light by a prism ~ dispersion`),
  (r) => { const f = r.int(2, 30); const l = Math.round(3e4 / f) / 100; return q('Electromagnetic Waves', 'Wavelength and frequency', 'easy',
    R`An electromagnetic wave in vacuum has a frequency of $${f}\,\text{MHz}$. With $c = 3 \times 10^8\,\text{m/s}$, its wavelength is about:`, l, [l * 2, l / 2, l * 10], R`$\lambda = \dfrac{c}{f} = \dfrac{3 \times 10^8}{${f} \times 10^6} = ${fmt(l)}\,\text{m}$.`, ' m'); },
  (r) => { const w = r.pick([1.5, 2, 2.2, 2.5, 3, 4]), e = r.pick([0.5, 1, 1.5, 2, 3]); const s = Math.round((w + e) * 10) / 10; return q('Dual Nature of Radiation', 'Stopping potential', 'medium',
    R`Light of photon energy $${s}\,\text{eV}$ falls on a metal of work function $${w}\,\text{eV}$. The stopping potential is:`, e, [s, w + 0.1, e + 1], R`$eV_0 = h\nu - \phi = ${s} - ${w} = ${e}\,\text{eV}$, so $V_0 = ${e}\,\text{V}$.`, ' V'); },
  (r) => { const c = r.pick([[30, '2'], [45, R`\sqrt2`], [60, R`\frac{2}{\sqrt3}`]]); return q('Ray Optics', 'Critical angle', 'medium',
    R`A transparent medium has refractive index $${c[1]}$. Its critical angle with air is:`, c[0], [30, 45, 60, 90].filter((x) => x !== c[0]), R`$\sin C = \dfrac{1}{n}$, so $C = ${c[0]}^\circ$.`, '°'); },
  (r) => { const a = r.int(2, 9), b = r.int(1, 9), t = r.int(1, 5); const v = 2 * a * t + b; return q('Electromagnetic Induction', 'Induced emf', 'medium',
    R`The magnetic flux through a coil is $\Phi = ${a}t^2 + ${b}t$ (weber, with $t$ in seconds). The size of the induced emf at $t = ${t}\,\text{s}$ is:`, v, [a * t * t + b * t, a * t + b, 2 * a + b], R`$|e| = \dfrac{d\Phi}{dt} = ${2 * a}t + ${b} = ${v}\,\text{V}$.`, ' V'); },
  (r) => { const [R0, X, Z] = r.pick([[3, 4, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [30, 40, 50], [9, 12, 15]]); return q('Alternating Current', 'Impedance', 'easy',
    R`A resistance of $${R0}\,\Omega$ and an inductive reactance of $${X}\,\Omega$ are in series in an AC circuit. The impedance is:`, Z, [R0 + X, Math.abs(X - R0), R0 * X], R`$Z = \sqrt{R^2 + X_L^2} = \sqrt{${R0 * R0} + ${X * X}} = ${Z}\,\Omega$.`, ' Ω'); },
  (r) => { const B = r.pick([0.1, 0.2, 0.5, 1, 2]), l = r.pick([0.5, 1, 2]), v = r.int(2, 12); const e = Math.round(B * l * v * 1000) / 1000; return q('Electromagnetic Induction', 'Motional emf', 'easy',
    R`A rod of length $${l}\,\text{m}$ moves at $${v}\,\text{m/s}$ at right angles to a magnetic field of $${B}\,\text{T}$. The emf across its ends is:`, e, [e * 2, e / 2, e + v], R`$e = Blv = ${B} \times ${l} \times ${v} = ${fmt(e)}\,\text{V}$.`, ' V'); },
  (r) => { const f = r.int(1, 12) * 5, F = f + r.int(1, 8) * 10; return q('Ray Optics', 'Mirror and focal length', 'easy',
    R`An object is placed at the centre of curvature of a concave mirror of focal length $${f}\,\text{cm}$. The image is formed at a distance from the mirror of:`, 2 * f, [f, 4 * f, F], R`An object at $C$ has its image at $C$, at a distance $2f = ${2 * f}\,\text{cm}$.`, ' cm'); },
];

export const CUET_CHEMISTRY = [
  tbl('Electrochemistry', 'Products of electrolysis', 'With inert electrodes, the electrolysis of {} gives:', 'Which electrolysis (inert electrodes) gives {}?', `
molten sodium chloride ~ sodium at the cathode and chlorine at the anode
strong sodium chloride solution ~ hydrogen at the cathode and chlorine at the anode
dilute sulphuric acid ~ hydrogen at the cathode and oxygen at the anode
copper sulphate solution ~ copper at the cathode and oxygen at the anode`),
  tbl('Electrochemistry', 'Cells and batteries', 'Which statement is true of the {}?', 'Which cell fits this statement: {}?', `
lead storage battery ~ it has a lead anode, a lead dioxide cathode and sulphuric acid
dry cell (Leclanché cell) ~ it has a zinc container as the anode
mercury cell ~ its voltage stays constant and it is used in hearing aids
fuel cell ~ it changes the energy of a fuel directly into electricity`),
  tbl('Coordination Compounds', 'Ligands', 'The number of donor atoms in {} is:', '', `
ammonia ~ 1
water ~ 1
ethane-1,2-diamine (en) ~ 2
oxalate ion ~ 2
diethylenetriamine ~ 3
EDTA ion ~ 6`),
  tbl('Coordination Compounds', 'Names of complexes', 'The IUPAC name of {} is:', 'The formula of {} is:', `
K₄[Fe(CN)₆] ~ potassium hexacyanidoferrate(II)
K₃[Fe(CN)₆] ~ potassium hexacyanidoferrate(III)
[Co(NH₃)₆]Cl₃ ~ hexaamminecobalt(III) chloride
[Ni(CO)₄] ~ tetracarbonylnickel(0)
[Ag(NH₃)₂]Cl ~ diamminesilver(I) chloride`),
  tbl('d- and f-Block Elements', 'Colours of ions', 'In water, the colour of {} is:', 'In water, which ion has the colour {}?', `
Cu²⁺ ~ blue
MnO₄⁻ ~ purple
Cr₂O₇²⁻ ~ orange
CrO₄²⁻ ~ yellow
Ni²⁺ ~ green`),
  tbl('Haloalkanes and Haloarenes', 'Uses of polyhalogen compounds', '{} is known as:', 'Which compound is known as {}?', `
CHI₃ ~ an antiseptic with a strong smell
CCl₂F₂ ~ a freon once used in refrigerators
DDT ~ an insecticide that stays in the food chain
CHCl₃ ~ a solvent once used to make patients unconscious`),
  tbl('Alcohols, Phenols and Ethers', 'Reagents', '{} gives:', 'Which reaction gives {}?', `
Phenol with bromine water ~ 2,4,6-tribromophenol
Ethanol with concentrated sulphuric acid at 443 K ~ ethene
Ethanol with concentrated sulphuric acid at 413 K ~ ethoxyethane
Phenol with zinc dust ~ benzene
Ethanol with acidified potassium dichromate, fully oxidised ~ ethanoic acid`),
  tbl('Aldehydes, Ketones and Carboxylic Acids', 'Named reactions', 'The {} is:', 'Which reaction is {}?', `
Clemmensen reduction ~ the change of C=O to CH₂ with zinc amalgam and hydrochloric acid
Rosenmund reduction ~ the change of an acid chloride to an aldehyde with hydrogen and poisoned palladium
Cannizzaro reaction ~ the reaction of an aldehyde without α-hydrogen with strong alkali to give an alcohol and an acid salt
aldol reaction ~ the joining of two molecules that have α-hydrogen in dilute alkali
Hell–Volhard–Zelinsky reaction ~ the placing of a halogen at the α-carbon of a carboxylic acid`),
  tbl('Amines', 'Kinds of amine', '{} is a:', '', `
Ethanamine ~ primary aliphatic amine
Propan-2-amine ~ primary aliphatic amine
N-Methylethanamine ~ secondary aliphatic amine
N,N-Dimethylmethanamine ~ tertiary aliphatic amine
Aniline ~ primary aromatic amine
N,N-Dimethylaniline ~ tertiary aromatic amine`),
  tbl('Amines', 'Reactions of amines', 'The {} is:', 'Which reaction is {}?', `
Hoffmann bromamide reaction ~ the change of an amide to an amine with one carbon less
carbylamine test ~ the test in which a primary amine gives a foul-smelling isocyanide
Gabriel synthesis ~ the making of pure primary aliphatic amines from phthalimide
Sandmeyer reaction ~ the change of a diazonium salt to chloro- or bromobenzene with a copper(I) salt`),
  tbl('Biomolecules', 'Kinds of carbohydrate', '{} is a:', '', `
Glucose ~ monosaccharide with an aldehyde group
Fructose ~ monosaccharide with a ketone group
Sucrose ~ disaccharide that is non-reducing
Maltose ~ disaccharide that is reducing
Lactose ~ disaccharide that is reducing
Starch ~ polysaccharide stored by plants
Glycogen ~ polysaccharide stored by animals`),
  (r) => { const n = r.pick([1, 2, 3]), E = r.pick([0.2, 0.4, 0.5, 1, 1.1, 1.5, 2]); const G = n * 96.5 * E; return q('Electrochemistry', 'Cell potential and Gibbs energy', 'medium',
    R`For a cell reaction, $n = ${n}$ and $E^\circ_{cell} = ${E}\,\text{V}$. Taking $F = 96500\,\text{C mol}^{-1}$, $\Delta G^\circ$ is:`, -G, [G, -G / 2, -G * 2], R`$\Delta G^\circ = -nFE^\circ = -${n} \times 96.5 \times ${E} = ${fmt(-G)}\,\text{kJ mol}^{-1}$.`, ' kJ/mol'); },
  (r) => { const n = r.pick([0.1, 0.2, 0.5, 1, 1.5, 2]), kg = r.pick([0.25, 0.5, 1, 2]); const m = n / kg; return q('Solutions', 'Molality', 'easy',
    R`$${n}\,\text{mol}$ of a solute is dissolved in $${kg}\,\text{kg}$ of water. The molality of the solution is:`, m, [n * kg + 0.05, m * 2, m / 2], R`$m = \dfrac{\text{moles of solute}}{\text{kg of solvent}} = \dfrac{${n}}{${kg}} = ${fmt(m)}\,\text{mol kg}^{-1}$.`, ' mol/kg'); },
  (r) => { const m = r.pick([0.1, 0.2, 0.5, 1, 2]), i = r.pick([['glucose', 1], ['NaCl', 2], ['urea', 1], ['CaCl₂', 3], ['KCl', 2]]); const d = 1.86 * m * i[1]; return q('Solutions', 'Fall in freezing point', 'medium',
    R`The fall in freezing point of a $${m}$ molal solution of ${i[0]} in water is ($K_f = 1.86\,\text{K kg mol}^{-1}$; take full ionisation of salts):`, d, [d * 2, d / 2, d + 1.86], R`$\Delta T_f = iK_f m = ${i[1]} \times 1.86 \times ${m} = ${fmt(d)}\,\text{K}$.`, ' K'); },
  (r) => { const C = r.pick([0.1, 0.2, 0.5, 1]), T = r.pick([300, 310]); const p = Math.round(C * 0.083 * T * 1000) / 1000; return q('Solutions', 'Osmotic pressure', 'medium',
    R`The osmotic pressure of a $${C}\,\text{M}$ solution of glucose at $${T}\,\text{K}$ is ($R = 0.083\,\text{L bar K}^{-1}\text{mol}^{-1}$):`, p, [p * 2, p / 2, p * 10], R`$\pi = CRT = ${C} \times 0.083 \times ${T} = ${fmt(p)}\,\text{bar}$.`, ' bar'); },
  (r) => { const a = r.pick([0.4, 0.5, 1, 2, 4]), k = r.pick([0.01, 0.02, 0.05]); const t = a / (2 * k); return q('Chemical Kinetics', 'Zero-order half-life', 'medium',
    R`A zero-order reaction has $k = ${k}\,\text{mol L}^{-1}\text{s}^{-1}$ and starts with $[A]_0 = ${a}\,\text{mol L}^{-1}$. Its half-life is:`, t, [2 * t, t / 2, 0.693 / k], R`For zero order, $t_{1/2} = \dfrac{[A]_0}{2k} = \dfrac{${a}}{2 \times ${k}} = ${fmt(t)}\,\text{s}$.`, ' s'); },
];
