import { notes } from './make.js';
export default notes(String.raw`
# 1
## Laws of combination
Mass is conserved in a reaction. A compound always has the same elements in the same ratio by mass (definite proportions). When two elements form more than one compound, the masses of one that join with a fixed mass of the other are in small whole-number ratios (multiple proportions). Gases combine in simple volume ratios. Equal volumes of gases at the same temperature and pressure have equal numbers of molecules (Avogadro).
Ex: In CO, 12 g of carbon joins 16 g of oxygen. In CO₂ it joins 32 g. The ratio 16 : 32 is 1 : 2.
## The mole
Atoms are too small to count one by one, so we count them in groups. One mole is $6.022 \times 10^{23}$ particles. Its mass in grams equals the atomic or molecular mass. One mole of an ideal gas fills 22.7 L at 273 K and 1 bar (22.4 L at 1 atm).
Pic: Put the mole in the middle of a triangle. The three corners are mass (÷ molar mass), number of particles (÷ $N_A$) and gas volume (÷ molar volume). To go from one corner to another, always pass through the mole.
Ex: 9 g of water = 0.5 mol = $3.01 \times 10^{23}$ molecules, with 1 mol of H atoms.
## Formulas from percentages
Divide each percentage by the atomic mass, then divide all by the smallest. This gives the empirical formula. Molecular formula $= n \times$ empirical formula, where $n = \frac{\text{molar mass}}{\text{empirical formula mass}}$.
Ex: C 40%, H 6.7%, O 53.3%: moles 3.33, 6.7, 3.33, so CH₂O (mass 30). If the molar mass is 180, $n = 6$ and the formula is C₆H₁₂O₆.
## Stoichiometry and limiting reagent
A balanced equation gives mole ratios. The reactant that is used up first is the limiting reagent; it decides the amount of product.
Ex: $N_2 + 3H_2 \rightarrow 2NH_3$ with 1 mol N₂ and 2 mol H₂. H₂ needed is 3 mol, so H₂ is limiting. NH₃ formed $= \frac23 \times 2 = 1.33$ mol.
## Strength of solutions
Molarity = moles of solute per litre of solution. It changes with temperature, because volume does. Molality = moles per kg of solvent, and it does not change. Mole fraction = moles of one part ÷ total moles. On dilution $M_1V_1 = M_2V_2$.
Ex: 4 g NaOH (0.1 mol) in 250 mL gives 0.4 M.
# 2
## Finding the parts of an atom
Thomson found electrons with cathode rays. Rutherford's gold foil experiment showed a tiny, heavy, positive nucleus. Chadwick found the neutron. Atomic number Z = protons. Mass number A = protons + neutrons. Isotopes have the same Z; isobars have the same A.
## Light and energy packets
Light has $c = \nu\lambda$. Planck said energy comes in packets: $E = h\nu$. The photoelectric effect supports this: a photon must have at least the work function to free an electron, and the extra becomes kinetic energy.
Ex: For $\lambda = 400$ nm, $E = \frac{6.626 \times 10^{-34} \times 3 \times 10^8}{4 \times 10^{-7}} = 4.97 \times 10^{-19}$ J.
## Bohr's model
Electrons move in fixed orbits with fixed energy: $E_n = -2.18 \times 10^{-18}\frac{Z^2}{n^2}$ J and $r_n = 52.9\frac{n^2}Z$ pm. A jump down gives out light; a jump up takes it in. $\frac1\lambda = 109677\left(\frac1{n_1^2} - \frac1{n_2^2}\right)$ cm⁻¹ for hydrogen. The model fails for atoms with more electrons and for splitting of lines in a magnetic field.
Pic: Draw a ladder whose rungs get closer together at the top. An electron can stand on a rung but not between rungs. A fall to rung 2 gives visible light; a fall to rung 1 gives ultraviolet.
## Waves and uncertainty
Moving matter has a wavelength: $\lambda = \frac h{mv}$. Heisenberg: we cannot know both position and momentum exactly, $\Delta x\cdot\Delta p \ge \frac h{4\pi}$. So exact orbits make no sense for electrons, and we speak of orbitals: regions where the electron is likely to be found.
## Quantum numbers and filling
$n$ gives the shell and size, $l$ (0 to $n - 1$) the shape, $m_l$ ($-l$ to $+l$) the direction and $m_s$ ($\pm\frac12$) the spin. s is a ball, p is a dumb-bell, and most d orbitals have four lobes. Radial nodes $= n - l - 1$ and angular nodes $= l$.
Fill lower $n + l$ first (Aufbau). No two electrons have all four numbers the same (Pauli). Put one electron in each equal orbital before pairing (Hund).
Ex: Cr is [Ar] 3d⁵4s¹ and Cu is [Ar] 3d¹⁰4s¹, because half-filled and full d sets are extra stable.
# 3
## How the table grew
Döbereiner made groups of three. Newlands saw every eighth element repeat. Mendeleev arranged elements by atomic mass, left gaps, and predicted new elements such as gallium and germanium. Moseley showed that atomic number is the right basis. Modern law: properties repeat periodically with atomic number.
## Blocks
The block is the type of subshell filled last. s-block: groups 1–2. p-block: 13–18. d-block: 3–12. f-block: the two rows below. The period number is the highest $n$. Elements above 100 get names from digits: 0 nil, 1 un, 2 bi, 3 tri … then -ium.
Ex: Z = 17 is 3s²3p⁵: period 3, group 17. Z = 114 is un-un-quad-ium by rule (now called flerovium).
## Trends
Pic: Draw the table as a box. An arrow left to right means a stronger pull of the nucleus: size falls, ionisation enthalpy rises. An arrow downwards means a new shell each time: size grows, ionisation enthalpy falls.
Atomic radius falls across a period and grows down a group. A positive ion is smaller than its atom; a negative ion is larger. In ions with equal electrons, more protons mean smaller size: $Al^{3+} < Mg^{2+} < Na^+ < F^- < O^{2-}$.
Ionisation enthalpy is the energy to remove an electron from a gas atom. It generally rises across. Exceptions: B < Be, because a 2p electron is easier to remove than 2s; and O < N, because N has a stable half-filled set.
Electron gain enthalpy is most negative for halogens. Cl is more negative than F, because F is so small that its electrons repel the new one. Electronegativity is highest for F.
## Using the trends
Metals are on the left and bottom, and non-metals on the top right. Oxides change from basic (Na₂O) through amphoteric (Al₂O₃) to acidic (Cl₂O₇) across period 3. The first element of a group is often different, because it is small, has high electronegativity and no d orbitals.
Ex: Li is like Mg, and Be is like Al. This is the diagonal relationship.
# 4
## Why atoms bond
Atoms join to reach lower energy, usually with eight outer electrons. Ionic bond: electrons are transferred. It is favoured by low ionisation enthalpy, high electron gain enthalpy and high lattice enthalpy. Covalent bond: electrons are shared. Formal charge $= V - L - \frac12S$, with V the valence electrons, L the lone-pair electrons and S the shared electrons.
The octet rule has exceptions: too few (BF₃), odd (NO) and too many (PCl₅, SF₆).
## Bond facts
More shared pairs mean a shorter and stronger bond: C–C > C=C > C≡C in length. Resonance: when one Lewis structure is not enough, the real molecule is a mix of them, as in CO₃²⁻ and benzene. A bond between unlike atoms is polar. The dipole of the whole molecule depends on shape: CO₂ is linear, so its dipoles cancel; H₂O is bent, so they do not.
## Shapes: VSEPR
Electron pairs around the central atom stay as far apart as they can. Lone pairs push more than bond pairs, so angles shrink.
Ex: CH₄, NH₃ and H₂O all have four pairs. Their angles are 109.5°, 107° and 104.5°, with 0, 1 and 2 lone pairs. PCl₅ is a trigonal bipyramid; SF₆ is an octahedron; XeF₄ is square planar.
Pic: Tie two balloons at their necks: they point opposite ways. Three make a flat triangle, four a tetrahedron. This is how electron pairs arrange themselves.
## Hybridisation
Atomic orbitals mix to make equal new ones. Count sigma bonds + lone pairs: 2 is sp (linear), 3 is sp² (flat triangle), 4 is sp³ (tetrahedral), 5 is sp³d, 6 is sp³d². Head-on overlap gives a sigma bond; sideways overlap gives a weaker pi bond.
Ex: Ethene: each C is sp², with one sigma and one pi bond between them. Ethyne: sp, with one sigma and two pi bonds.
## Molecular orbitals
Atomic orbitals join to give bonding orbitals (lower energy) and antibonding ones (higher). Bond order $= \frac12(N_b - N_a)$.
Ex: O₂ has bond order 2 and two unpaired electrons, so it is paramagnetic. Lewis structures cannot explain this. He₂ has bond order 0 and does not exist.
## Hydrogen bond
When H is joined to F, O or N, it is attracted to a lone pair on another such atom. Between molecules it raises boiling points, as in water. Inside one molecule it lowers them, as in o-nitrophenol.
# 5
## System and surroundings
The system is the part we study. Open: exchanges matter and energy. Closed: energy only. Isolated: neither. State functions, such as U, H, S and G, depend only on the state. Heat and work depend on the path.
## First law
$\Delta U = q + w$. In chemistry, work done on the system is positive: $w = -p_{ext}\Delta V$. Enthalpy $H = U + pV$, so at constant pressure $\Delta H = q_p$. For gases $\Delta H = \Delta U + \Delta n_gRT$. For reversible isothermal expansion, $w = -2.303nRT\log\frac{V_2}{V_1}$.
Ex: For $N_2 + 3H_2 \rightarrow 2NH_3$, $\Delta n_g = -2$, so $\Delta H = \Delta U - 2RT$.
Ex: A gas takes in 500 J and does 200 J of work: $\Delta U = 500 - 200 = 300$ J.
## Reaction enthalpies
$\Delta_rH^\circ = \sum\Delta_fH^\circ(\text{products}) - \sum\Delta_fH^\circ(\text{reactants})$. For elements in their standard state, $\Delta_fH^\circ = 0$. From bond enthalpies: bonds broken − bonds formed.
Hess's law: the total enthalpy change is the same by any path, so equations can be added like sums.
Ex: C + O₂ → CO₂, −393.5 kJ. CO + ½O₂ → CO₂, −283 kJ. Subtract: C + ½O₂ → CO is −110.5 kJ.
Pic: You climb from the ground to the fifth floor by the stairs or by the lift. The height gained is the same. Enthalpy works like height.
## Which way will it go?
Entropy S measures disorder. Gas has more than liquid, and liquid more than solid. A change is spontaneous when the total entropy (system + surroundings) rises. For the system alone, use Gibbs energy: $\Delta G = \Delta H - T\Delta S$. $\Delta G < 0$ is spontaneous, 0 is equilibrium.
If $\Delta H < 0$ and $\Delta S > 0$, it is spontaneous at every temperature. If both are positive, only at high temperature. If both are negative, only at low temperature.
Ex: $\Delta H = 30$ kJ and $\Delta S = 100$ J/K. The change happens above $T = \frac{30000}{100} = 300$ K.
$\Delta G^\circ = -2.303RT\log K$ links energy to equilibrium.
# 6
## What equilibrium is
In a closed vessel, a reversible reaction reaches a state where forward and backward rates are equal. Amounts stop changing, but both reactions go on. It is dynamic.
Pic: Two people shovel sand over a wall at the same speed in opposite directions. The heaps stay the same size, though the work never stops.
## Equilibrium constant
For $aA + bB \rightleftharpoons cC + dD$: $K_c = \frac{[C]^c[D]^d}{[A]^a[B]^b}$. Leave out pure solids and liquids. $K_p = K_c(RT)^{\Delta n}$. K depends only on temperature. Reverse the equation: $\frac1K$. Double it: $K^2$.
Reaction quotient Q has the same form at any moment. $Q < K$: goes forward. $Q > K$: goes backward.
Ex: $H_2 + I_2 \rightleftharpoons 2HI$ starts with 1 mol of each in 1 L, $K = 49$. $\frac{(2x)^2}{(1 - x)^2} = 49$, so $2x = 7(1 - x)$ and $x = 0.78$.
## Le Chatelier's principle
If you disturb an equilibrium, it shifts to reduce the disturbance. Add a reactant: forward. Raise pressure: to the side with fewer gas moles. Raise temperature: in the endothermic direction. A catalyst only gets it there sooner.
Ex: Making ammonia is exothermic with fewer moles of gas on the right. So high pressure and a moderate temperature (about 700 K) with an iron catalyst are used.
## Acids, bases and pH
Arrhenius: acids give H⁺. Brønsted: acids give a proton and bases take it; the two form conjugate pairs. Lewis: acids accept an electron pair. $pH = -\log[H^+]$ and $pH + pOH = 14$ at 298 K.
For a weak acid $K_a = \frac{c\alpha^2}{1 - \alpha}$, so $[H^+] \approx \sqrt{K_ac}$.
Ex: 0.1 M acetic acid with $K_a = 1.8 \times 10^{-5}$: $[H^+] = 1.34 \times 10^{-3}$, pH = 2.87.
## Buffers and solubility
A buffer keeps its pH nearly fixed: a weak acid with its salt, or a weak base with its salt. $pH = pK_a + \log\frac{[\text{salt}]}{[\text{acid}]}$. A common ion pushes back the ionisation of a weak acid.
$K_{sp}$ is the product of ion concentrations in a saturated solution. For AgCl, $K_{sp} = s^2$; for CaF₂, $K_{sp} = 4s^3$. A solid settles when the ionic product is more than $K_{sp}$.
Ex: AgCl with $K_{sp} = 1.8 \times 10^{-10}$ has $s = 1.34 \times 10^{-5}$ M in water, but only $1.8 \times 10^{-9}$ M in 0.1 M NaCl.
# 7
## Two halves of one change
Oxidation is loss of electrons; reduction is gain. They always happen together. The oxidising agent takes electrons and is itself reduced. The reducing agent gives them and is oxidised.
Ex: $Zn + Cu^{2+} \rightarrow Zn^{2+} + Cu$. Zn loses two electrons (oxidised); Cu²⁺ gains them (reduced).
Pic: Imagine passing a ball. The one who throws it is oxidised and the one who catches it is reduced. There is no throw without a catch.
## Oxidation number
It is the charge an atom would have if every bond were fully ionic. Rules: free element 0; simple ion = its charge; F is −1; O is −2 (but −1 in peroxides and +2 in OF₂); H is +1 (−1 in metal hydrides). The sum equals the total charge. A rise is oxidation and a fall is reduction.
Ex: In $K_2Cr_2O_7$: $2(+1) + 2x + 7(-2) = 0$, so $x = +6$. In $S_4O_6^{2-}$ the average is +2.5.
Types: combination, decomposition, displacement and disproportionation. In the last, one element is both oxidised and reduced, as in $2H_2O_2 \rightarrow 2H_2O + O_2$.
## Balancing by half reactions
Split into two halves. Balance the main atoms, then O with H₂O, H with H⁺, and charge with electrons. Make the electrons equal and add. In base, add OH⁻ to both sides to remove H⁺.
Ex: $MnO_4^- + 8H^+ + 5e^- \rightarrow Mn^{2+} + 4H_2O$ and $Fe^{2+} \rightarrow Fe^{3+} + e^-$. Multiply the second by 5 and add: $MnO_4^- + 5Fe^{2+} + 8H^+ \rightarrow Mn^{2+} + 5Fe^{3+} + 4H_2O$.
## Electrodes
If the two halves are kept in separate vessels joined by a wire and a salt bridge, the electrons flow through the wire: a cell. A more negative standard electrode potential means a stronger reducing agent. Zinc (−0.76 V) gives electrons to copper (+0.34 V).
Ex: Zn can displace Cu from its salt, but Cu cannot displace Zn.
# 8
## Drawing and naming
Carbon forms four bonds, so chains, branches and rings are possible. In a bond-line drawing, each corner and end is a carbon, and hydrogens are not shown.
IUPAC naming: find the longest chain with the main functional group, number it so that this group gets the lowest number, then name the side groups in alphabetical order.
Ex: $CH_3CH(CH_3)CH_2CH_2OH$ is 3-methylbutan-1-ol.
## Isomers
Same molecular formula, different arrangement. Chain, position, functional group and metamerism are structural isomers. Stereoisomers have the same links but different arrangement in space.
Ex: C₂H₆O can be ethanol or methoxymethane: functional isomers.
## How bonds break
Equal split (homolysis) gives free radicals. Unequal split (heterolysis) gives a carbocation or a carbanion. Nucleophiles have electrons to give (OH⁻, CN⁻, NH₃); electrophiles want electrons (H⁺, NO₂⁺, BF₃).
Stability of carbocations and radicals: tertiary > secondary > primary > methyl. Carbanions go the other way.
Pic: Draw a curved arrow from the electrons to the place they go. The tail starts at a bond or lone pair, never at a plus sign.
## Electron shifts
Inductive effect: a pull through sigma bonds that fades with distance; Cl pulls (−I) and alkyl groups push (+I). Resonance: pi electrons or lone pairs spread over the molecule. Hyperconjugation: C–H sigma electrons spread into a nearby empty or pi orbital. Electromeric effect: a temporary shift when a reagent comes close.
Ex: Chloroacetic acid is stronger than acetic acid, because Cl pulls electrons and steadies the negative ion.
## Purifying and testing
Crystallisation uses a difference in solubility. Distillation uses a difference in boiling point; steam distillation suits substances that do not mix with water. Chromatography uses a difference in how strongly things stick to a surface, $R_f = \frac{\text{distance of substance}}{\text{distance of solvent}}$.
Lassaigne's test fuses the sample with sodium: N gives Prussian blue, S gives a violet colour with nitroprusside, Cl gives a white solid with silver nitrate that dissolves in ammonia.
To find how much: C and H are burnt to CO₂ and H₂O, N by Dumas or Kjeldahl, halogen by Carius.
Ex: 0.2 g of a compound gives 0.44 g CO₂. %C $= \frac{12}{44} \times \frac{0.44}{0.2} \times 100 = 60\%$.
# 9
## Alkanes
General formula CₙH₂ₙ₊₂; only sigma bonds. They are made by adding hydrogen to alkenes, by the Wurtz reaction ($2RX + 2Na \rightarrow R-R + 2NaX$) or by heating sodium salts of acids with soda lime. Boiling point rises with size and falls with branching.
They react with chlorine in light by free radicals in three steps: initiation, propagation, termination. Ethane can turn around its C–C bond; the staggered form is most stable and the eclipsed form least.
Pic: Look at ethane end-on. In the staggered form, the back three H atoms show in the gaps between the front three. In the eclipsed form they hide right behind them.
## Alkenes
A double bond is one sigma and one pi bond. It cannot turn, so cis and trans forms exist. Alkenes are made by removing HX from haloalkanes with alcoholic KOH, or water from alcohols.
They add H₂, Br₂ (the brown colour goes) and HX. Markovnikov's rule: H goes to the carbon that already has more H, because this gives the more stable carbocation. With HBr and peroxide, the addition is the other way round. Ozonolysis cuts the double bond into two C=O groups and shows where it was.
Ex: Propene + HBr gives 2-bromopropane. With peroxide it gives 1-bromopropane.
## Alkynes
A triple bond has one sigma and two pi bonds. Ethyne is made from calcium carbide and water. The H on a triple-bond carbon is weakly acidic, because an sp carbon has more s character and pulls electrons strongly. So ethyne reacts with sodium. With water and mercury(II) sulphate in acid, ethyne gives ethanal.
## Benzene
Benzene is a flat ring of six sp² carbons with six pi electrons spread over all. All C–C bonds are equal, 139 pm. A flat ring with $4n + 2$ pi electrons is aromatic (Hückel).
Because the ring is so stable, it prefers substitution to addition: nitration, halogenation, sulphonation, Friedel–Crafts alkylation and acylation. Each uses an electrophile. Groups such as −OH and −CH₃ send the next group to ortho and para and speed it up. −NO₂ and −COOH send it to meta and slow it down. Halogens slow it down but direct to ortho and para.
Ex: Toluene with nitrating mixture gives mainly o- and p-nitrotoluene.
## Safety
Benzene and many fused-ring hydrocarbons, formed when tobacco, coal or petrol burns without enough air, can damage DNA and cause cancer.
`);
