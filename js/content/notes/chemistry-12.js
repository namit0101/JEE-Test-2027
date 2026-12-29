import { notes } from './make.js';
export default notes(String.raw`
# 1
## Ways to state concentration
Mass %, volume %, ppm, mole fraction, molarity (mol per L of solution) and molality (mol per kg of solvent). Molality and mole fraction do not change with temperature; molarity does.
Ex: 18 g glucose (0.1 mol) in 500 g water is 0.2 m.
## Solubility of gases
Henry's law: $p = K_Hx$. More pressure means more gas dissolves. A higher $K_H$ means lower solubility. Gases dissolve less in warm water.
Ex: Soda bottles are sealed under high CO₂ pressure. When opened, the pressure falls and gas bubbles out. Fish are more comfortable in cold water, which holds more oxygen.
## Raoult's law
For two volatile liquids, $p_A = p_A^\circ x_A$ and $p_{total} = p_A + p_B$. Ideal solutions obey this at all concentrations, with $\Delta_{mix}H = 0$ and $\Delta_{mix}V = 0$, such as benzene and toluene.
Positive deviation: A–B attraction is weaker, so vapour pressure is higher (ethanol and acetone). Negative deviation: A–B attraction is stronger, so it is lower (chloroform and acetone). Azeotropes boil without changing composition: minimum boiling for large positive, maximum boiling for large negative deviation.
Pic: Plot vapour pressure against mole fraction. The ideal line is straight. Positive deviation bends above it and negative deviation bends below it.
## Colligative properties
These depend only on the number of solute particles. Relative lowering of vapour pressure $= x_2$. Boiling point rises: $\Delta T_b = K_bm$. Freezing point falls: $\Delta T_f = K_fm$. Osmotic pressure $\pi = CRT$.
Osmosis is the flow of solvent through a semipermeable membrane to the more concentrated side. If you press harder than $\pi$, water flows the other way: reverse osmosis, used to clean sea water.
Ex: 0.1 mol of glucose in 1 kg water ($K_f = 1.86$): freezing point is −0.186°C. Salt on icy roads works the same way.
## van't Hoff factor
If the solute splits or joins, the number of particles changes. $i = \frac{\text{observed}}{\text{calculated}}$. Multiply each formula by $i$. For splitting, $i = 1 + (n - 1)\alpha$. For joining, $i = 1 + \left(\frac1n - 1\right)\alpha$.
Ex: KCl fully split has $i = 2$, so 0.1 m KCl freezes at −0.372°C. Benzoic acid pairs up in benzene, so $i$ is near 0.5.
# 2
## Galvanic cell
A cell turns chemical energy into electricity. Oxidation happens at the anode (−) and reduction at the cathode (+). Electrons go from anode to cathode in the wire. The salt bridge keeps the charge balanced. $E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}$, using reduction potentials.
Pic: Draw two beakers. Left: a zinc rod in zinc sulphate. Right: a copper rod in copper sulphate. Join the rods by a wire with a bulb and the liquids by an upside-down U-tube. The zinc gets thinner and the copper thicker.
Ex: Daniell cell: $0.34 - (-0.76) = 1.10$ V.
## Nernst equation
$E = E^\circ - \frac{0.059}n\log Q$ at 298 K. At equilibrium $E = 0$, so $\log K = \frac{nE^\circ}{0.059}$. Also $\Delta G^\circ = -nFE^\circ$. A positive E means a spontaneous cell reaction.
Ex: Daniell cell with [Zn²⁺] = 0.1 M and [Cu²⁺] = 0.001 M: $E = 1.10 - \frac{0.059}2\log100 = 1.04$ V.
## Conductance
Conductivity $\kappa = G \times \frac lA$. Molar conductivity $\Lambda_m = \frac{\kappa \times 1000}M$. On dilution, $\kappa$ falls (fewer ions per mL) but $\Lambda_m$ rises. For strong electrolytes the rise is small: $\Lambda_m = \Lambda_m^\circ - A\sqrt c$. For weak ones it is steep near zero concentration.
Kohlrausch: $\Lambda_m^\circ$ is the sum of the values of the ions. Degree of dissociation $\alpha = \frac{\Lambda_m}{\Lambda_m^\circ}$.
Ex: $\Lambda^\circ(CH_3COOH) = \Lambda^\circ(CH_3COONa) + \Lambda^\circ(HCl) - \Lambda^\circ(NaCl)$.
## Electrolysis
Here electricity drives a reaction. Faraday's first law: mass is proportional to charge, $Q = It$. One mole of electrons is 96,500 C.
Ex: 2 A for 965 s through CuSO₄: $Q = 1930$ C = 0.02 mol electrons, so 0.01 mol Cu = 0.635 g.
## Batteries and corrosion
Dry cell: primary, cannot be recharged. Lead storage battery: Pb and PbO₂ in sulphuric acid, can be recharged. Fuel cell: H₂ and O₂ are fed in all the time and only water comes out. Rusting is an electrochemical process: iron acts as the anode, and oxygen and H⁺ take the electrons. Painting and coating with zinc stop it; zinc protects even when scratched.
# 3
## Rate of a reaction
Rate = change in concentration ÷ time. For $aA \rightarrow bB$: rate $= -\frac1a\frac{d[A]}{dt} = \frac1b\frac{d[B]}{dt}$. It depends on concentration, temperature, surface area, catalyst and sometimes light.
Ex: Powdered marble reacts with acid faster than a lump, as it has more surface.
## Rate law and order
Rate $= k[A]^x[B]^y$. The powers are found by experiment, not from the equation. Order $= x + y$; it can be 0 or a fraction. Molecularity is the number of particles that meet in one simple step. It is a whole number and never zero.
Unit of $k$: $(\text{mol L}^{-1})^{1-n}\text{s}^{-1}$.
Ex: When [A] is doubled the rate becomes 4 times, so the order in A is 2.
## Integrated equations
Zero order: $[R] = [R]_0 - kt$, $t_{1/2} = \frac{[R]_0}{2k}$. First order: $k = \frac{2.303}t\log\frac{[R]_0}{[R]}$, $t_{1/2} = \frac{0.693}k$, which does not depend on the starting amount.
Pic: For zero order, [R] against time is a straight line going down. For first order, it is a curve that halves in equal steps, and log[R] against time is the straight line.
Ex: A first-order reaction with $t_{1/2} = 10$ min: after 30 min $\left(\frac12\right)^3 = 12.5\%$ is left. 99.9% completion takes about 10 half-lives.
## Temperature
For many reactions a 10° rise nearly doubles the rate. Arrhenius: $k = Ae^{-E_a/RT}$, or $\log\frac{k_2}{k_1} = \frac{E_a}{2.303R}\left(\frac1{T_1} - \frac1{T_2}\right)$. A plot of $\ln k$ against $\frac1T$ is straight with slope $-\frac{E_a}R$.
## Collision theory
Molecules must hit with enough energy (activation energy) and in the right direction. A catalyst gives a path with lower activation energy. It speeds up both directions equally and does not change $\Delta G$ or the equilibrium.
Pic: Draw a hill between two valleys. The reactants must climb over it. A catalyst makes a tunnel lower down; the valleys stay at the same height.
# 4
## Electron arrangement
Transition elements have a partly filled d subshell in the atom or a common ion. So Zn, Cd and Hg (d¹⁰) are usually not counted. Outer pattern: $(n - 1)d^{1-10}ns^{1-2}$. Cr is 3d⁵4s¹ and Cu is 3d¹⁰4s¹. When ions form, the ns electrons leave first.
## General properties
They are hard, dense metals with high melting points, as d electrons also take part in metallic bonding. The size changes little across a series. They show several oxidation states, because ns and (n − 1)d energies are close; Mn goes up to +7.
Many ions are coloured, because electrons jump between split d levels (d–d transition). Ions with d⁰ or d¹⁰, such as Sc³⁺ and Zn²⁺, are colourless. Unpaired electrons make them paramagnetic: $\mu = \sqrt{n(n + 2)}$ BM. They form complexes, alloys and interstitial compounds, and are good catalysts.
Ex: Fe²⁺ is 3d⁶ with 4 unpaired electrons: $\mu = \sqrt{24} = 4.9$ BM. Fe in the Haber process and V₂O₅ in making sulphuric acid are catalysts.
## Two important compounds
$K_2Cr_2O_7$ (orange) is made from chromite ore. In base it changes to yellow chromate, and in acid it returns. In acid it is a strong oxidiser: $Cr_2O_7^{2-} + 14H^+ + 6e^- \rightarrow 2Cr^{3+} + 7H_2O$.
$KMnO_4$ (purple) is made from MnO₂. In acid: $MnO_4^- + 8H^+ + 5e^- \rightarrow Mn^{2+} + 4H_2O$. It turns Fe²⁺ to Fe³⁺, oxalate to CO₂ and iodide to iodine.
## Lanthanoids and actinoids
In lanthanoids the 4f level fills. The common state is +3. Size falls slowly from La to Lu, because 4f electrons shield poorly: lanthanoid contraction. So Zr and Hf have almost equal size and are hard to separate.
Actinoids fill 5f, are all radioactive and show more oxidation states.
Pic: Picture a crowd holding thin umbrellas (4f electrons). They hardly block the Sun (nuclear charge), so everyone inside is pulled a little closer with each step.
Uses: Fe and steels for building, TiO₂ in white paint, Ni in making fats, Cu and Ni in coins, Pt and Pd as catalysts, and misch metal in lighter flints.
# 5
## Werner's idea
A metal ion has two kinds of valency. The primary valency is its charge and is satisfied by ions. The secondary valency is the number of groups fixed around it (coordination number) and has a definite shape.
Ex: CoCl₃·6NH₃ gives 3 AgCl with silver nitrate, so it is $[Co(NH_3)_6]Cl_3$. CoCl₃·5NH₃ gives 2, so it is $[Co(NH_3)_5Cl]Cl_2$.
## Terms
Ligands give electron pairs to the metal. A didentate ligand such as en holds at two points; EDTA holds at six. Ligands that hold at more than one point make rings (chelates), which are extra stable. Ambidentate ligands, such as NO₂⁻ and SCN⁻, can join by either of two atoms.
## Naming
Positive ion first. Inside the bracket, name ligands in alphabetical order, then the metal with its oxidation number in Roman numerals. If the complex is a negative ion, the metal ends in -ate.
Ex: $K_4[Fe(CN)_6]$ is potassium hexacyanidoferrate(II). $[Co(NH_3)_5Cl]Cl_2$ is pentaamminechloridocobalt(III) chloride.
## Isomers
Geometrical: cis (same groups next to each other) and trans (opposite), or fac and mer. Optical: mirror images that do not match, such as $[Co(en)_3]^{3+}$. Linkage, ionisation, coordination and solvate isomers differ in how the groups are joined.
Pic: Draw an octahedron with a metal in the centre and six corners. For $MA_4B_2$, put the two B at neighbouring corners for cis, or at top and bottom for trans.
## Bonding
Valence bond theory: d²sp³ is an inner-orbital octahedral complex and sp³d² an outer one; sp³ is tetrahedral and dsp² is square planar.
Crystal field theory: in an octahedral field the d level splits into lower $t_{2g}$ and higher $e_g$, with gap $\Delta_o$. Strong ligands (CN⁻, CO) make a large gap, so electrons pair up: low spin. Weak ligands (F⁻, Cl⁻) give high spin. $\Delta_t = \frac49\Delta_o$. The gap also explains colour.
Ex: $[Fe(CN)_6]^{4-}$ is d⁶ low spin with no unpaired electrons. $[FeF_6]^{3-}$ is d⁵ high spin with five.
## Metal carbonyls and uses
In carbonyls, CO gives electrons to the metal, and the metal gives some back into the empty orbital of CO. This makes the bond strong. Complexes matter in life and work: haemoglobin (Fe), chlorophyll (Mg), vitamin B₁₂ (Co), cis-platin against cancer, EDTA for hard water and lead poisoning.
# 6
## The C–X bond
The halogen pulls the shared electrons, so carbon is slightly positive and attracts nucleophiles. From F to I the bond becomes longer and weaker, so R–I reacts fastest. In haloarenes the bond is shorter and stronger, because the lone pair of X joins the ring by resonance and the carbon is sp².
## Preparation
From alcohols with HX, PCl₅ or SOCl₂. SOCl₂ is best, as the other products are gases. From alkenes by adding HX or X₂. By halogen exchange: NaI in acetone (Finkelstein), AgF (Swarts). Aryl halides from diazonium salts (Sandmeyer).
## SN1 and SN2
SN2: one step. The nucleophile attacks from the back while X leaves. The shape turns inside out (inversion). Crowding slows it, so primary > secondary > tertiary. SN1: two steps through a carbocation. Tertiary > secondary > primary. An optically active halide gives a nearly racemic mixture.
Pic: SN2 is like an umbrella turned inside out by the wind. SN1 is like a person leaving a chair first, and then someone else sitting down from either side.
Ex: tert-Butyl bromide with water goes by SN1. Bromomethane with OH⁻ goes by SN2.
## Elimination and metals
Alcoholic KOH removes HX and gives an alkene; the more substituted alkene is the main product (Zaitsev). Magnesium in dry ether gives a Grignard reagent RMgX, which must be kept away from water. Sodium gives the Wurtz reaction.
Haloarenes hardly react with nucleophiles unless −NO₂ groups are at ortho or para. They do substitution on the ring, slowly, at ortho and para.
Ex: 2-Bromobutane with alcoholic KOH gives mainly but-2-ene.
## Polyhalogen compounds
CHCl₃ slowly turns into poisonous phosgene in light and air, so it is kept in dark, full bottles. CCl₄ harms the liver and the ozone layer. Freons damage ozone. DDT stays in nature for years and builds up in food chains.
# 7
## Structure and boiling point
In alcohols, −OH is on an sp³ carbon; in phenols, on a benzene ring. Hydrogen bonding makes alcohols boil much higher than ethers or hydrocarbons of similar mass, and lets small alcohols mix with water. Branching lowers the boiling point.
## Preparing alcohols and phenols
Alcohols: water added to alkenes; hydroboration–oxidation (gives the anti-Markovnikov product); reduction of aldehydes and ketones; Grignard reagents with carbonyls (HCHO gives primary, other aldehydes secondary, ketones tertiary). Phenol: from cumene, chlorobenzene or a diazonium salt.
Ex: CH₃MgBr + CH₃CHO, then water, gives propan-2-ol.
## Reactions of alcohols
Lucas test (conc. HCl + ZnCl₂): tertiary turns cloudy at once, secondary in about 5 minutes, primary not at room temperature. Losing water: ethanol with conc. H₂SO₄ gives ethene at 443 K and ether at 413 K. Oxidation: primary alcohol gives an aldehyde (with PCC) and then an acid; secondary gives a ketone; tertiary resists.
## Phenol
Phenol is more acidic than alcohols, because the phenoxide ion spreads its charge over the ring. −NO₂ makes it more acidic and −CH₃ less. The ring is very reactive: bromine water gives a white solid, 2,4,6-tribromophenol. Kolbe reaction: with NaOH and CO₂ gives salicylic acid. Reimer–Tiemann: with CHCl₃ and NaOH gives salicylaldehyde.
Pic: Draw phenoxide with the minus sign first on oxygen, then on the ortho carbon, then para, then the other ortho. The charge is shared, so the ion is calm and stable.
## Ethers and uses
Williamson synthesis: $RO^- + R'X \rightarrow ROR'$. Use a primary halide, as a tertiary one gives an alkene. HI cuts ethers; with one methyl or primary group the iodide forms on the smaller group. Anisole always gives phenol + CH₃I.
Ethanol is made by fermentation of sugar with yeast. Methanol, "wood spirit", is poisonous: it can cause blindness and death.
# 8
## The carbonyl group
C=O is flat and polar: carbon is slightly positive, so nucleophiles attack it. Aldehydes react faster than ketones: they have less crowding and only one alkyl group pushing electrons.
## Preparation
Oxidise primary alcohols with PCC for aldehydes and secondary alcohols for ketones. Ozonolysis of alkenes. Rosenmund: acid chloride + H₂ on Pd–BaSO₄ gives an aldehyde. Friedel–Crafts acylation gives aromatic ketones. Etard and Gattermann–Koch give benzaldehyde.
## Addition reactions
HCN gives cyanohydrins. NaHSO₃ gives a crystalline solid. Alcohols give acetals. Ammonia derivatives give C=N compounds; 2,4-DNP gives an orange-yellow solid, the test for C=O. Reduction: NaBH₄ gives alcohols; Clemmensen (Zn–Hg, HCl) and Wolff–Kishner (NH₂NH₂, KOH) give CH₂.
## Telling them apart
Tollens' reagent gives a silver mirror with aldehydes, not ketones. Fehling's solution gives a red solid with aliphatic aldehydes only. Iodoform test: CH₃CO− compounds, ethanal and alcohols with CH₃CH(OH)− give a yellow solid with I₂ and NaOH.
Ex: Propanal and propanone: propanal gives the silver mirror; propanone gives the yellow iodoform.
Aldol: two molecules with an alpha hydrogen join in dilute base. Cannizzaro: aldehydes without an alpha hydrogen, such as HCHO and benzaldehyde, give one alcohol and one acid salt in strong base.
Pic: In an aldol reaction, one molecule loses an H from the carbon next to C=O and becomes the attacker. It joins the C=O carbon of the second one, like two links of a chain.
## Carboxylic acids
Made by oxidising primary alcohols or alkylbenzenes, by hydrolysis of nitriles, or from Grignard + CO₂. They boil high, because two molecules pair up by hydrogen bonds. They are stronger acids than phenol: the negative charge is shared by two oxygens. Electron-pulling groups raise acidity: $CF_3COOH > CCl_3COOH > ClCH_2COOH > CH_3COOH$.
Reactions: esters with alcohols, chlorides with SOCl₂, amides with NH₃, reduction with LiAlH₄. HVZ puts Cl or Br on the alpha carbon.
Uses: methanal in resins and to keep specimens, propanone as a solvent, ethanoic acid in vinegar, benzoates to preserve food.
# 9
## Structure and names
Amines come from ammonia by replacing H with carbon groups. Primary RNH₂, secondary R₂NH, tertiary R₃N. The lone pair on N makes them bases and nucleophiles. The shape is a pyramid.
Ex: $CH_3CH_2NH_2$ is ethanamine. $C_6H_5NHCH_3$ is N-methylaniline.
## Preparation
Reduce nitro compounds (Sn + HCl, or Fe + HCl), nitriles or amides. Ammonia with halides gives a mixture. Gabriel phthalimide gives pure primary aliphatic amines, but not aniline. Hoffmann bromamide: $RCONH_2 + Br_2 + 4NaOH \rightarrow RNH_2$ with one carbon less.
## Strength as bases
In gas, more alkyl groups mean a stronger base. In water, hydrogen bonding and crowding also matter: for ethyl, $2° > 3° > 1° > NH_3$; for methyl, $2° > 1° > 3° > NH_3$. Aniline is much weaker, because its lone pair is shared with the ring. −NO₂ makes it weaker still, and −CH₃ a little stronger.
Pic: Think of the lone pair as a hand held out to catch H⁺. In aniline the hand is busy holding on to the ring.
## Tests
Hinsberg (benzenesulphonyl chloride): primary gives a product that dissolves in alkali, secondary gives one that does not, tertiary does not react. Carbylamine test: primary amines with CHCl₃ and KOH give a very bad smell.
Aniline with bromine water gives 2,4,6-tribromoaniline at once. To add only one Br, first protect −NH₂ by acetylation.
## Diazonium salts
$ArNH_2 + NaNO_2 + 2HX \rightarrow ArN_2^+X^-$ at 273–278 K. They are kept cold and used at once. $N_2$ leaves easily, so −N₂⁺ can be replaced by Cl, Br, CN (Sandmeyer), I, F, OH or H. With phenol or aniline they couple to give bright azo dyes.
Ex: Aniline to phenol: make the diazonium salt in the cold, then warm it with water.
# 10
## Carbohydrates
Monosaccharides cannot be broken into simpler sugars: glucose, fructose, ribose. Disaccharides give two: sucrose (glucose + fructose), maltose (glucose + glucose), lactose (glucose + galactose). Polysaccharides are long chains: starch, cellulose, glycogen.
Glucose is an aldohexose. It gives n-hexane with HI, so its six carbons are in a straight chain. It gives gluconic acid with bromine water, so it has −CHO. But it mostly exists as a ring, in alpha and beta forms, which differ only at C1.
Reducing sugars have a free aldehyde or ketone group in the open form. Sucrose does not, as both groups are used in the link.
Ex: Starch has alpha links, and we can digest it. Cellulose has beta links, and we cannot.
## Proteins
Amino acids have −NH₂ and −COOH. In water they exist as zwitterions, with both charges. They join by peptide bonds (−CO−NH−). Primary structure: the order. Secondary: alpha helix or beta sheet, by hydrogen bonds. Tertiary: full 3D folding. Quaternary: several chains together, as in haemoglobin.
Heat or acid breaks the folding (denaturation) but leaves the order unchanged.
Pic: The primary structure is beads on a string. The secondary is the string wound like a spring. The tertiary is the spring folded into a ball. The quaternary is several balls together.
Ex: Boiling an egg makes the white hard: denaturation.
## Enzymes, vitamins and hormones
Enzymes are proteins that speed up one particular reaction by lowering its activation energy. Fat-soluble vitamins (A, D, E, K) can be stored. Water-soluble ones (B group, C) must be eaten often.
Lack of A: night blindness. B₁: beri-beri. B₁₂: pernicious anaemia. C: scurvy. D: rickets. K: slow clotting. Hormones carry messages: insulin controls blood sugar, thyroxine controls metabolism.
## Nucleic acids
A nucleotide = base + sugar + phosphate. DNA has deoxyribose and the bases A, G, C, T; RNA has ribose and U in place of T. DNA is a double helix with A paired to T (2 hydrogen bonds) and G to C (3). DNA stores the information; RNA helps to make proteins.
Ex: If one strand reads A T G C, the other reads T A C G.
`);
