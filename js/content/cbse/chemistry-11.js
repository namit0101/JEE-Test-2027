import { r, ch, unit, course, source } from './make.js';
export default course({
  subject: 'chemistry', class_level: 11, total: 70, source: source('SecPart2/Chemistry_SecP2_2026-27.pdf'),
  marks: [['Some Basic Concepts of Chemistry', 7], ['Structure of Atom', 9], ['Classification of Elements and Periodicity in Properties', 6], ['Chemical Bonding and Molecular Structure', 7], ['Chemical Thermodynamics', 9], ['Equilibrium', 7], ['Redox Reactions', 4], ['Organic Chemistry: Some Basic Principles and Techniques', 11], ['Hydrocarbons', 10]],
  formative: ['s and p Block Elements', 'The Gaseous State'],
  units: [unit('',
    ch('Some Basic Concepts of Chemistry', r`measurement and uncertainty; laws of chemical combination; Dalton's theory; atomic and molecular masses; mole concept; percentage composition; stoichiometry`, r`
One mole of anything has 6.022 × 10²³ particles. Its mass in grams equals its atomic or molecular mass.
Laws to know: conservation of mass, definite proportions, multiple proportions, Gay-Lussac's law of gas volumes, and Avogadro's law.
The empirical formula is the simplest ratio of atoms. The molecular formula is a whole-number multiple of it.
Always work in moles: convert mass to moles, use the balanced equation, then convert back.
The limiting reagent is used up first and decides how much product forms.
Molarity changes with temperature because volume does. Molality does not.`, r`
Moles :: $n=\frac{\text{mass}}{\text{molar mass}}=\frac{N}{N_A}$
Molarity :: $M=\frac{\text{moles of solute}}{\text{litres of solution}}$
Molality :: $m=\frac{\text{moles of solute}}{\text{kg of solvent}}$
Dilution :: $M_1V_1=M_2V_2$
Mass percent of an element :: $\frac{\text{mass of that element in one mole}}{\text{molar mass}}\times100$`),
    ch('Structure of Atom', r`sub-atomic particles; atomic models; Bohr's model of hydrogen; dual nature and uncertainty; quantum mechanical model`, r`
Atomic number Z = protons. Mass number A = protons + neutrons.
Bohr's model explains hydrogen's lines but not atoms with many electrons or the splitting of lines in a field.
Heisenberg: position and momentum cannot both be known exactly. So we speak of orbitals, not fixed paths.
Four quantum numbers describe an electron: n (shell), l (shape), m (direction) and s (spin).
Filling rules: lowest energy first (Aufbau), no two electrons with all four numbers the same (Pauli), and one electron in each equal orbital before pairing (Hund).
Half-filled and full subshells are extra stable, so Cr is 3d⁵4s¹ and Cu is 3d¹⁰4s¹.`, r`
Light :: $c=\nu\lambda,\quad E=h\nu$
Energy in hydrogen-like atoms :: $E_n=-2.18\times10^{-18}\frac{Z^2}{n^2}\ \mathrm{J}$
Radius :: $r_n=52.9\frac{n^2}{Z}\ \mathrm{pm}$
de Broglie :: $\lambda=\frac{h}{mv}$
Uncertainty :: $\Delta x\cdot\Delta p\ge\frac{h}{4\pi}$
Nodes: radial, angular :: $n-l-1,\quad l$`),
    ch('Classification of Elements and Periodicity in Properties', r`development of the periodic table; modern periodic law; naming elements above 100; electronic configuration and s, p, d, f blocks; periodic trends`, r`
Modern periodic law: properties of elements are a periodic function of their atomic number.
The block is the subshell that receives the last electron: s, p, d or f.
Across a period atomic radius falls, because nuclear charge rises. Down a group it grows, because shells are added.
Ionisation enthalpy generally rises across a period and falls down a group. Be and N are higher than expected because of stable subshells.
Fluorine is the most electronegative element. Chlorine has a more negative electron gain enthalpy than fluorine.
A cation is smaller than its atom; an anion is larger. For ions with equal electrons, more protons means smaller size.`, r`
Size of ions with 10 electrons :: $\mathrm{N^{3-}>O^{2-}>F^->Na^+>Mg^{2+}>Al^{3+}}$`),
    ch('Chemical Bonding and Molecular Structure', r`Lewis approach; ionic bond; bond parameters; VSEPR theory; valence bond theory; hybridisation; molecular orbital theory; hydrogen bonding`, r`
Atoms bond to reach a stable outer shell, often 8 electrons. There are exceptions, such as BF₃ and PCl₅.
Ionic bonds form easily with a low ionisation enthalpy, a highly negative electron gain enthalpy and a high lattice enthalpy.
VSEPR: electron pairs repel and move apart. Lone pairs repel more, so angles go 109.5° in CH₄, 107° in NH₃, 104.5° in H₂O.
Shapes: 2 pairs linear, 3 trigonal planar, 4 tetrahedral, 5 trigonal bipyramidal, 6 octahedral.
A sigma bond is head-on overlap and is stronger than a pi bond, which is sideways overlap.
Molecular orbital theory explains why O₂ is paramagnetic and why He₂ does not exist.
Hydrogen bonds need H joined to F, O or N. They raise the boiling point of water.`, r`
Formal charge :: $V-L-\frac{1}{2}S$ (valence, lone-pair, shared electrons)
Bond order :: $\frac{1}{2}(N_b-N_a)$
Dipole moment :: $\mu=Q\times r$`),
    ch('Chemical Thermodynamics', r`thermodynamic terms; internal energy and enthalpy; calorimetry; reaction enthalpies; spontaneity; Gibbs energy and equilibrium`, r`
State functions (U, H, S, G) depend only on the state. Heat and work depend on the path.
Sign rule in chemistry: heat taken in by the system is positive, and work done on the system is positive.
Hess's law: the enthalpy change is the same however many steps the reaction takes.
The standard enthalpy of formation of an element in its most stable form is zero.
Entropy measures disorder. It rises from solid to liquid to gas.
A process is spontaneous when ΔG is negative at constant temperature and pressure. At equilibrium ΔG = 0.`, r`
First law :: $\Delta U=q+w,\quad w=-p_{ext}\Delta V$
Enthalpy :: $\Delta H=\Delta U+\Delta n_gRT$
From formation enthalpies :: $\Delta_rH^\circ=\sum\Delta_fH^\circ(\text{products})-\sum\Delta_fH^\circ(\text{reactants})$
From bond enthalpies (gases) :: $\Delta_rH=\sum\text{bonds broken}-\sum\text{bonds formed}$
Gibbs energy :: $\Delta G=\Delta H-T\Delta S$
Link with equilibrium :: $\Delta G^\circ=-2.303RT\log K$`),
    ch('Equilibrium', r`physical and chemical equilibrium; equilibrium constants; reaction quotient; Le Chatelier's principle; acids, bases and ionisation; pH; buffers; solubility product`, r`
At equilibrium the forward and backward rates are equal. The reaction has not stopped.
Pure solids and liquids are left out of the equilibrium constant.
Compare Q with K: if Q < K the reaction goes forward, if Q > K it goes backward.
Le Chatelier: a system at equilibrium shifts to reduce a change. Only temperature changes the value of K. A catalyst changes neither K nor the position.
Brønsted: acids give protons, bases accept them. Lewis: acids accept an electron pair, bases give one.
A buffer resists a change in pH. It is a weak acid with its salt, or a weak base with its salt.
A common ion lowers the ionisation of a weak acid and the solubility of a salt. A solid forms when the ionic product is above Ksp.`, r`
Equilibrium constants :: $K_p=K_c(RT)^{\Delta n_g}$
pH and water at 298 K :: $\mathrm{pH}=-\log[\mathrm{H^+}],\quad \mathrm{pH+pOH}=14$
Weak acid (small ionisation) :: $[\mathrm{H^+}]\approx\sqrt{K_ac}$
Acidic buffer :: $\mathrm{pH}=\mathrm{p}K_a+\log\frac{[\text{salt}]}{[\text{acid}]}$
Solubility of an AB salt :: $K_{sp}=s^2$`),
    ch('Redox Reactions', r`oxidation and reduction; electron transfer; oxidation number; balancing; electrode processes`, r`
Oxidation is loss of electrons and reduction is gain. The oxidising agent is itself reduced.
Oxidation number rules: free element 0; oxygen usually −2 (−1 in peroxides); hydrogen +1 (−1 in metal hydrides); fluorine always −1.
The oxidation numbers in a molecule add to zero; in an ion they add to its charge.
In a disproportionation reaction one element is both oxidised and reduced.
Balance by half-reactions: atoms first, then O with H₂O, H with H⁺ and charge with electrons. In a basic medium add OH⁻ at the end.`, r`
Example of disproportionation :: $\mathrm{2H_2O_2\rightarrow2H_2O+O_2}$
Zinc and copper :: $\mathrm{Zn+Cu^{2+}\rightarrow Zn^{2+}+Cu}$`),
    ch('Organic Chemistry: Some Basic Principles and Techniques', r`shapes and structures; classification; IUPAC naming; isomerism; reaction mechanism; purification; qualitative and quantitative analysis`, r`
Hybridisation decides shape: sp³ tetrahedral, sp² planar, sp linear.
IUPAC naming: pick the longest chain with the main functional group, number it so that the group gets the lowest number, then list side groups alphabetically.
Structural isomers differ in how atoms are joined; stereoisomers differ only in their arrangement in space.
Homolysis gives free radicals; heterolysis gives ions. Nucleophiles are rich in electrons; electrophiles need them.
Stability of carbocations and free radicals: tertiary > secondary > primary > methyl.
Effects that move electrons: inductive, resonance, electromeric and hyperconjugation.
Purify by crystallisation, distillation, sublimation, solvent extraction or chromatography. Lassaigne's test finds N, S and halogens.`, r`
Percent carbon :: $\frac{12}{44}\times\frac{\text{mass of }\mathrm{CO_2}}{\text{mass of compound}}\times100$
Percent hydrogen :: $\frac{2}{18}\times\frac{\text{mass of }\mathrm{H_2O}}{\text{mass of compound}}\times100$`),
    ch('Hydrocarbons', r`alkanes; alkenes; alkynes; aromatic hydrocarbons; carcinogenic nature and toxicity`, r`
Alkanes react mainly by free-radical substitution, for example with chlorine in light.
In ethane the staggered form is more stable than the eclipsed form.
Alkenes undergo electrophilic addition. Markovnikov's rule: the negative part adds to the carbon with fewer hydrogens. HBr with a peroxide does the opposite.
Alkenes can show cis-trans isomerism. Ozonolysis helps find where the double bond is.
Terminal alkynes are weakly acidic because the carbon is sp hybridised.
Benzene is aromatic: ring-shaped, planar, with 4n + 2 delocalised pi electrons. It prefers substitution to addition.
Groups such as –OH and –CH₃ direct to ortho and para; –NO₂ and –COOH direct to meta. Some many-ringed hydrocarbons cause cancer.`, r`
Hückel's rule :: $4n+2$ pi electrons
Markovnikov addition :: $\mathrm{CH_3CH{=}CH_2+HBr\rightarrow CH_3CHBrCH_3}$
Nitration :: $\mathrm{C_6H_6+HNO_3\xrightarrow{H_2SO_4}C_6H_5NO_2+H_2O}$`))],
});
