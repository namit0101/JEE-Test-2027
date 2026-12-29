import { r, ch, unit, course, source } from './make.js';
export default course({
  subject: 'chemistry', class_level: 12, total: 70, source: source('SecPart2/Chemistry_SecP2_2026-27.pdf'),
  marks: [['Solutions', 7], ['Electrochemistry', 9], ['Chemical Kinetics', 7], ['d- and f-Block Elements', 7], ['Coordination Compounds', 7], ['Haloalkanes and Haloarenes', 6], ['Alcohols, Phenols and Ethers', 6], ['Aldehydes, Ketones and Carboxylic Acids', 8], ['Amines', 6], ['Biomolecules', 7]],
  formative: ['Surface Chemistry', 'General Principles and Processes of Isolation of Elements', 'Polymers', 'Chemistry in Everyday Life'],
  units: [unit('',
    ch('Solutions', r`types of solutions; concentration; solubility; vapour pressure; ideal and non-ideal solutions; colligative properties; abnormal molar mass`, r`
Henry's law: the solubility of a gas in a liquid rises with its pressure. It falls as temperature rises.
Raoult's law: the partial vapour pressure of each volatile liquid is proportional to its mole fraction.
Positive deviation means weaker attraction between unlike molecules (ethanol and acetone). Negative means stronger (chloroform and acetone).
Azeotropes boil at a constant temperature without changing composition, so simple fractional distillation cannot separate them.
Colligative properties depend only on the number of solute particles.
If the solute splits into ions, the van't Hoff factor i is above 1; if its molecules join together, i is below 1.
Reverse osmosis, with pressure above the osmotic pressure, makes drinking water from sea water.`, r`
Henry's law :: $p=K_Hx$
Raoult's law :: $p_1=x_1p_1^\circ$
Relative lowering of vapour pressure :: $\frac{p_1^\circ-p_1}{p_1^\circ}=x_2$
Boiling and freezing point :: $\Delta T_b=iK_bm,\quad \Delta T_f=iK_fm$
Osmotic pressure :: $\Pi=iCRT$`),
    ch('Electrochemistry', r`galvanic cells; Nernst equation; conductance of solutions; electrolysis; batteries; fuel cells; corrosion`, r`
In any cell, oxidation happens at the anode and reduction at the cathode.
In a galvanic cell the anode is negative; in an electrolytic cell the anode is positive.
The standard hydrogen electrode is taken as 0 V. A higher reduction potential means a stronger oxidising agent.
On dilution, conductivity falls but molar conductivity rises.
Kohlrausch's law: at infinite dilution each ion adds its own share. This gives the limiting value for weak electrolytes.
Faraday: the amount deposited is proportional to the charge passed. One mole of electrons carries about 96,500 C.
Rusting is an electrochemical process. Zinc coating or a more reactive metal protects iron.`, r`
Cell potential :: $E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode}$
Nernst equation at 298 K :: $E=E^\circ-\frac{0.0591}{n}\log Q$
Gibbs energy :: $\Delta G^\circ=-nFE^\circ_{cell}$
Molar conductivity (κ in S/cm) :: $\Lambda_m=\frac{\kappa\times1000}{M}$
Degree of dissociation :: $\alpha=\frac{\Lambda_m}{\Lambda_m^\circ}$`),
    ch('Chemical Kinetics', r`rate of reaction and factors; integrated rate equations; effect of temperature; collision theory`, r`
Rate is the change in concentration per unit time. Divide by the coefficient so that every substance gives the same rate.
Order is found by experiment and can be zero or a fraction. Molecularity is a whole number for one elementary step.
In a zero-order reaction the rate does not depend on concentration.
For first order, half-life does not depend on the starting concentration. Radioactive decay is an example.
For many reactions a 10° rise roughly doubles the rate constant.
A catalyst gives a path with lower activation energy. It does not change ΔG or the equilibrium constant.
Collisions work only with enough energy and the right orientation.`, r`
Rate law :: $\text{rate}=k[A]^x[B]^y$
Zero order :: $k=\frac{[R]_0-[R]}{t},\quad t_{1/2}=\frac{[R]_0}{2k}$
First order :: $k=\frac{2.303}{t}\log\frac{[R]_0}{[R]},\quad t_{1/2}=\frac{0.693}{k}$
Arrhenius :: $k=Ae^{-E_a/RT}$
Two temperatures :: $\log\frac{k_2}{k_1}=\frac{E_a}{2.303R}\left(\frac{T_2-T_1}{T_1T_2}\right)$`),
    ch('d- and f-Block Elements', r`position and electronic configuration; general properties of transition elements; important compounds; lanthanoids; actinoids; applications`, r`
Transition elements have an incomplete d subshell in the atom or a common ion. Zn, Cd and Hg do not, so they are usually not counted.
They show many oxidation states because the (n−1)d and ns electrons are close in energy.
Most of their ions are coloured because of d-d transitions, and many are paramagnetic because of unpaired electrons.
They make good catalysts, form alloys easily and form many complexes.
KMnO₄ and K₂Cr₂O₇ are strong oxidising agents. In acid, MnO₄⁻ becomes Mn²⁺ and Cr₂O₇²⁻ becomes Cr³⁺.
Lanthanoid contraction is the steady fall in size across the lanthanoids. It makes Zr and Hf almost the same size.
Lanthanoids are mostly +3. Actinoids show more oxidation states, and all are radioactive.`, r`
Spin-only magnetic moment :: $\mu=\sqrt{n(n+2)}\ \mathrm{BM}$
Permanganate in acid :: $\mathrm{MnO_4^-+8H^++5e^-\rightarrow Mn^{2+}+4H_2O}$
Dichromate in acid :: $\mathrm{Cr_2O_7^{2-}+14H^++6e^-\rightarrow2Cr^{3+}+7H_2O}$`),
    ch('Coordination Compounds', r`Werner's theory; important terms; naming; isomerism; bonding; metal carbonyls; importance`, r`
Werner: a metal has a primary valency (its oxidation state) and a secondary valency (its coordination number, with a fixed shape).
Ligands donate electron pairs. A ligand that binds through two or more atoms forms a ring, called a chelate, which is more stable.
Naming: ligands in alphabetical order, then the metal with its oxidation state in Roman numerals. In an anion the metal ends in -ate.
Isomerism: geometrical (cis/trans, fac/mer), optical, linkage, ionisation, solvate and coordination.
Valence bond theory: d²sp³ is an inner orbital octahedral complex; sp³d² is an outer orbital one.
Crystal field theory: in an octahedral field d orbitals split into lower t₂g and higher e_g. Strong ligands such as CN⁻ pair electrons up (low spin).
Examples in life: haemoglobin (Fe), chlorophyll (Mg), vitamin B₁₂ (Co), and cisplatin in cancer treatment.`, r`
Octahedral stabilisation energy (without pairing energy) :: $(-0.4x+0.6y)\Delta_o$ for $t_{2g}^{x}e_g^{y}$
Tetrahedral splitting :: $\Delta_t=\frac{4}{9}\Delta_o$
Common strong and weak ligands :: $\mathrm{CO>CN^->NH_3>H_2O>F^->Cl^->I^-}$`),
    ch('Haloalkanes and Haloarenes', r`classification and naming; nature of the C–X bond; preparation; physical properties; reactions; polyhalogen compounds`, r`
The C–X bond is polar, so the carbon is attacked by nucleophiles.
SN2 is one step, needs an open carbon and inverts the shape: methyl > primary > secondary > tertiary.
SN1 goes through a carbocation and gives a mixture of both forms: tertiary > secondary > primary.
Aqueous KOH mainly gives substitution (alcohol); alcoholic KOH mainly gives elimination (alkene).
Saytzeff's rule: the main alkene is the more substituted one.
Haloarenes react slowly with nucleophiles because resonance strengthens the C–X bond. A –NO₂ group at ortho or para makes it easier.
Chloroform is kept in dark, full bottles because air and light turn it into poisonous phosgene. CFCs harm the ozone layer.`, r`
Finkelstein reaction :: $\mathrm{R{-}Cl+NaI\xrightarrow{acetone}R{-}I+NaCl}$
Wurtz reaction :: $\mathrm{2RX+2Na\xrightarrow{dry\ ether}R{-}R+2NaX}$
Grignard reagent :: $\mathrm{RX+Mg\xrightarrow{dry\ ether}RMgX}$`),
    ch('Alcohols, Phenols and Ethers', r`classification and naming; structure; preparation and reactions of alcohols and phenols; important alcohols; ethers`, r`
Alcohols boil higher than similar hydrocarbons and ethers because of hydrogen bonding.
Lucas test: tertiary alcohols turn cloudy at once, secondary in about five minutes, primary not at room temperature.
Primary alcohols oxidise to aldehydes and then acids; secondary to ketones; tertiary resist oxidation.
Phenol is more acidic than alcohols because its ion is stabilised by resonance. An –NO₂ group makes it more acidic.
Phenol reacts easily at ortho and para positions. With bromine water it gives a white solid, 2,4,6-tribromophenol.
Williamson synthesis makes ethers from an alkoxide and a primary halide. A tertiary halide gives an alkene instead.
Methanol is very poisonous. Ethanol is made by fermentation.`, r`
Williamson synthesis :: $\mathrm{R{-}ONa+R'{-}X\rightarrow R{-}O{-}R'+NaX}$
Kolbe reaction :: phenol $\xrightarrow{\mathrm{NaOH,\ CO_2,\ H^+}}$ salicylic acid
Reimer-Tiemann reaction :: phenol $\xrightarrow{\mathrm{CHCl_3,\ NaOH,\ H^+}}$ salicylaldehyde`),
    ch('Aldehydes, Ketones and Carboxylic Acids', r`naming and structure; preparation; physical properties and reactions; uses, for carbonyl compounds and carboxylic acids`, r`
The carbonyl carbon is slightly positive, so nucleophiles add to it. Aldehydes react faster than ketones.
Tests: aldehydes give a silver mirror with Tollens' reagent. Aliphatic aldehydes give a red-brown solid with Fehling's solution. Ketones give neither.
Compounds with a CH₃CO– group give yellow iodoform with iodine and NaOH.
Aldol reaction needs an alpha hydrogen. Without one, aldehydes undergo the Cannizzaro reaction in strong base.
Carboxylic acids are stronger than phenols. Electron-pulling groups such as –Cl raise acidity.
Acids form hydrogen-bonded pairs (dimers), so their boiling points are high.
Only carboxylic acids (not phenol) fizz with sodium hydrogencarbonate.`, r`
Clemmensen reduction :: $\mathrm{{>}C{=}O\xrightarrow{Zn(Hg),\ HCl}{>}CH_2}$
Wolff-Kishner reduction :: $\mathrm{{>}C{=}O\xrightarrow{NH_2NH_2,\ KOH}{>}CH_2}$
Cannizzaro reaction :: $\mathrm{2HCHO+KOH\rightarrow CH_3OH+HCOOK}$
Hell-Volhard-Zelinsky :: $\mathrm{RCH_2COOH\xrightarrow{X_2,\ red\ P}RCHXCOOH}$`),
    ch('Amines', r`structure, classification and naming; preparation; physical and chemical properties; diazonium salts and their use`, r`
Amines are bases because nitrogen has a lone pair.
In water, aliphatic amines are stronger bases than ammonia. Aniline is weaker because its lone pair is shared with the ring.
Hoffmann bromamide reaction gives an amine with one carbon less than the amide.
Gabriel synthesis gives pure primary aliphatic amines, not aromatic ones.
Carbylamine test: only primary amines give a very bad-smelling isocyanide.
Hinsberg test separates primary, secondary and tertiary amines.
Diazonium salts are made at 0–5 °C. They let you put –Cl, –Br, –CN, –OH and other groups on the ring, and form coloured azo dyes.`, r`
Hoffmann bromamide :: $\mathrm{RCONH_2+Br_2+4NaOH\rightarrow RNH_2+Na_2CO_3+2NaBr+2H_2O}$
Diazotisation :: $\mathrm{C_6H_5NH_2+NaNO_2+2HCl\xrightarrow{0-5^\circ C}C_6H_5N_2^+Cl^-+NaCl+2H_2O}$`),
    ch('Biomolecules', r`carbohydrates; proteins; enzymes; vitamins; nucleic acids; hormones`, r`
Glucose is an aldohexose and fructose a ketohexose. Both are reducing sugars; sucrose is not.
Starch and glycogen are made of alpha-glucose; cellulose of beta-glucose, which humans cannot digest.
Amino acids join by peptide bonds. In water they exist as zwitterions with both charges.
Protein structure has four levels: primary (sequence), secondary (helix or sheet), tertiary (folding) and quaternary (several chains).
Denaturation by heat or acid breaks the shape but not the primary structure. Boiling an egg is an example.
Vitamins A, D, E and K dissolve in fat; B and C dissolve in water.
DNA has deoxyribose and A, T, G, C in a double helix. RNA has ribose, U in place of T, and usually one strand.`, r`
Base pairs :: A with T (2 hydrogen bonds), G with C (3 hydrogen bonds)
Sucrose in water with acid or enzyme :: $\mathrm{C_{12}H_{22}O_{11}+H_2O\rightarrow C_6H_{12}O_6\,(glucose)+C_6H_{12}O_6\,(fructose)}$`))],
});
