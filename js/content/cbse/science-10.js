import { r, ch, unit, course, source } from './make.js';
const NCERT = { name_source: 'ncert' };
export default course({
  subject: 'science', class_level: 10, total: 80, source: source('SecPart1/Science_SecP1_2026-27.pdf'),
  marks: [['Unit I: Chemical Substances', 25], ['Unit II: World of Living', 25], ['Unit III: Natural Phenomena', 12], ['Unit IV: Effects of Current', 13], ['Unit V: Natural Resources', 5]],
  formative: ['Periodic Classification of Elements', 'Evolution', 'Electric motor, electromagnetic induction and electric generator'],
  units: [
    unit('Chemical Substances: Nature and Behaviour',
      ch('Chemical Reactions and Equations', r`balanced chemical equations; combination, decomposition, displacement, double displacement and precipitation reactions; endothermic and exothermic reactions; oxidation and reduction`, r`
A chemical equation shows reactants on the left and products on the right. It must be balanced because atoms are neither made nor destroyed.
Balance by changing the coefficients (numbers in front), never the formulas.
Combination: two or more substances form one. Decomposition: one substance breaks into two or more, using heat, light or electricity.
Displacement: a more reactive element pushes out a less reactive one, such as iron displacing copper from copper sulphate.
Double displacement: two compounds exchange ions. If an insoluble solid forms, it is also a precipitation reaction.
Exothermic reactions give out heat; endothermic reactions take it in.
Oxidation is gain of oxygen or loss of hydrogen. Reduction is the opposite. Both happen together in a redox reaction.`, r`
Combination (quicklime and water) :: $\mathrm{CaO + H_2O \rightarrow Ca(OH)_2}$
Displacement :: $\mathrm{Fe + CuSO_4 \rightarrow FeSO_4 + Cu}$
Precipitation :: $\mathrm{Na_2SO_4 + BaCl_2 \rightarrow BaSO_4\downarrow + 2NaCl}$`),
      ch('Acids, Bases and Salts', r`acids and bases as sources of H⁺ and OH⁻; indicators; chemical properties; neutralisation; pH scale and its importance; sodium hydroxide, bleaching powder, baking soda, washing soda, plaster of Paris`, r`
Acids give H⁺ ions in water and turn blue litmus red. Bases that dissolve in water give OH⁻ ions and turn red litmus blue.
Acid + metal usually gives salt + hydrogen. Acid + metal carbonate gives salt + water + carbon dioxide.
Acid + base gives salt + water. This is neutralisation.
pH below 7 is acidic, 7 is neutral, above 7 is basic. A lower pH means more H⁺ ions.
pH matters in daily life: tooth decay starts when the mouth falls below about pH 5.5, and antacids treat extra stomach acid.
Always add acid to water slowly, never water to acid, because mixing gives out a lot of heat.`, r`
Neutralisation :: $\mathrm{HCl + NaOH \rightarrow NaCl + H_2O}$
Baking soda (sodium hydrogencarbonate) :: $\mathrm{NaHCO_3}$
Washing soda :: $\mathrm{Na_2CO_3\cdot 10H_2O}$
Plaster of Paris :: $\mathrm{CaSO_4\cdot \tfrac{1}{2}H_2O}$`),
      ch('Metals and Non-metals', r`properties of metals and non-metals; reactivity series; ionic compounds; basic metallurgy; corrosion and its prevention`, r`
Metals are usually shiny, malleable, ductile and good conductors. Non-metals are usually dull, brittle and poor conductors. Graphite is a non-metal that conducts.
Most metal oxides are basic; most non-metal oxides are acidic. Aluminium and zinc oxides are amphoteric: they react with both acids and bases.
The reactivity series lists metals from most to least reactive. A metal can displace any metal below it from its salt solution.
Ionic compounds form when a metal gives electrons to a non-metal. They have high melting points and conduct when molten or dissolved, not when solid.
Highly reactive metals are extracted by electrolysis; metals in the middle by reducing their oxides, often with carbon.
Roasting (heating in air) is used for sulphide ores; calcination (heating in little air) for carbonate ores.
Rusting needs both air and water. Painting, oiling, galvanising and alloying prevent it.`, r`
Part of the reactivity series :: $\mathrm{K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Hg > Ag > Au}$
Thermit reaction :: $\mathrm{Fe_2O_3 + 2Al \rightarrow 2Fe + Al_2O_3 + heat}$`),
      ch('Carbon and its Compounds', r`covalent bonds; versatile nature of carbon; saturated and unsaturated hydrocarbons; homologous series; nomenclature and functional groups; combustion, oxidation, addition, substitution; ethanol and ethanoic acid; soaps and detergents`, r`
Carbon has 4 outer electrons and shares them, forming covalent bonds. Covalent compounds usually have low melting points and do not conduct.
Carbon forms so many compounds because of catenation (joining to itself) and its valency of 4.
Alkanes have only single bonds (saturated). Alkenes have a double bond and alkynes a triple bond (unsaturated).
Members of a homologous series have the same functional group and differ by one CH₂ from the next member.
Unsaturated hydrocarbons undergo addition reactions; saturated ones undergo substitution, for example with chlorine in sunlight.
Ethanol and ethanoic acid react with an acid catalyst to form a sweet-smelling ester.
Soap molecules have a water-loving head and an oil-loving tail. They surround dirt in groups called micelles. Hard water forms scum with soap but not with detergents.`, r`
Alkanes, alkenes, alkynes :: $\mathrm{C_nH_{2n+2}},\ \mathrm{C_nH_{2n}},\ \mathrm{C_nH_{2n-2}}$
Combustion of methane :: $\mathrm{CH_4 + 2O_2 \rightarrow CO_2 + 2H_2O}$
Esterification :: $\mathrm{CH_3COOH + C_2H_5OH \rightleftharpoons CH_3COOC_2H_5 + H_2O}$`)),
    unit('World of Living',
      ch('Life Processes', r`nutrition; respiration; transport; excretion, in plants and animals`, r`
Life processes are the jobs that keep an organism alive: nutrition, respiration, transport and excretion.
Green plants are autotrophs. They use light, chlorophyll, water and carbon dioxide to make food; stomata let gases in and out.
In humans, digestion starts in the mouth, continues in the stomach and is completed in the small intestine, where villi absorb food.
Aerobic respiration uses oxygen and releases much more energy than anaerobic respiration. In muscles short of oxygen, lactic acid forms.
The human heart has four chambers. Blood passes through it twice in one full circuit: this is double circulation, and it keeps oxygen-rich and oxygen-poor blood apart.
In plants, xylem carries water and minerals up; phloem carries food to all parts.
Nephrons in the kidneys filter blood and take back useful substances. The rest leaves as urine.`, r`
Photosynthesis :: $\mathrm{6CO_2 + 12H_2O \xrightarrow{light,\ chlorophyll} C_6H_{12}O_6 + 6O_2 + 6H_2O}$`),
      ch('Control and Coordination', r`tropic movements and plant hormones; nervous system; voluntary, involuntary and reflex action; animal hormones`, r`
A nerve cell (neuron) receives a signal at its dendrites and passes it along the axon. At a synapse the signal crosses the gap as a chemical.
A reflex is a quick automatic action. Its path is receptor, sensory neuron, spinal cord, motor neuron, then muscle or gland.
The forebrain handles thinking, the cerebellum controls balance and posture, and the medulla controls involuntary actions such as heartbeat.
Plants respond by growth: towards light (phototropism), with gravity (geotropism), towards water (hydrotropism).
Auxins help cells grow longer, gibberellins help stems grow, cytokinins promote cell division, and abscisic acid slows growth.
Hormones are chemical messengers in the blood. Insulin lowers blood sugar, thyroxine controls metabolism and needs iodine, and adrenaline prepares the body for action.
Feedback controls how much hormone is released.`),
      ch('How do Organisms Reproduce?', r`asexual and sexual reproduction in plants and animals; reproductive health; family planning; HIV/AIDS; women's health`, r`
Asexual reproduction needs one parent and gives nearly identical offspring: fission, budding, fragmentation, spores and vegetative propagation.
Sexual reproduction joins two gametes and creates more variation, which helps a species survive change.
In flowers, the stamen makes pollen and the pistil holds the ovules. Pollination carries pollen to the stigma; fertilisation follows in the ovule.
After fertilisation the ovule becomes the seed and the ovary becomes the fruit.
In humans, testes make sperm and ovaries release eggs. Fertilisation happens in the fallopian tube and the embryo grows in the uterus.
The placenta passes oxygen and food to the embryo and removes its waste.
Contraception can be barrier, hormonal, intra-uterine or surgical. Condoms also lower the risk of infections such as HIV.`, '', NCERT),
      ch('Heredity', r`Mendel's contribution; laws of inheritance of traits; sex determination`, r`
Heredity is the passing of traits from parents to children. Genes are parts of DNA that carry the instructions.
Each person has two copies of a gene, one from each parent. A dominant trait shows with one copy; a recessive trait needs two.
Mendel crossed tall and short pea plants. All the first generation were tall, but short plants came back in the second generation.
A cross of two different traits gives new combinations, showing that the traits are inherited independently.
Humans have 23 pairs of chromosomes. Women are XX and men are XY, so the father's sperm decides the sex of the child.`, r`
One-trait cross, second generation :: $\text{tall} : \text{short} = 3 : 1$
Two-trait cross, second generation :: $9 : 3 : 3 : 1$`, { check: 'The CBSE document lists Heredity in Unit II, but a teacher note in the same document says "Heredity and Evolution" is not in the year-end exam. Please confirm with your teacher.' })),
    unit('Natural Phenomena',
      ch('Light: Reflection and Refraction', r`spherical mirrors and their images; mirror formula and magnification; laws of refraction and refractive index; lenses; lens formula; power of a lens`, r`
Reflection: the angle of incidence equals the angle of reflection.
A concave mirror can form real or virtual images. A convex mirror always forms a small, upright, virtual image, so it is used as a rear-view mirror.
Refraction is the bending of light when its speed changes. Going into a denser medium, light bends towards the normal.
A convex lens converges light; a concave lens diverges it and always forms a small, upright, virtual image of a real object.
Sign rule: measure all distances from the pole or optical centre. Distances along the incoming light are positive, against it are negative.
The power of a convex lens is positive and of a concave lens negative.`, r`
Mirror formula :: $\frac{1}{v}+\frac{1}{u}=\frac{1}{f},\quad f=\frac{R}{2}$
Mirror magnification :: $m=-\frac{v}{u}=\frac{h'}{h}$
Refractive index :: $n=\frac{\sin i}{\sin r}=\frac{c}{v}$
Lens formula and magnification :: $\frac{1}{v}-\frac{1}{u}=\frac{1}{f},\quad m=\frac{v}{u}$
Power (f in metres, unit dioptre) :: $P=\frac{1}{f}$`, NCERT),
      ch('The Human Eye and the Colourful World', r`working of the eye lens; defects of vision and correction; refraction through a prism; dispersion; scattering of light`, r`
The eye lens forms a real, inverted image on the retina. Ciliary muscles change its focal length; this is accommodation.
A normal eye sees clearly from about 25 cm to infinity.
Myopia (short sight): the image of a far object forms in front of the retina. It is corrected with a concave lens.
Hypermetropia (long sight): the image of a near object would form behind the retina. It is corrected with a convex lens.
Presbyopia comes with age as the eye loses accommodation. Bifocal lenses may help.
A prism splits white light into seven colours (dispersion). Violet bends most and red least.
Stars twinkle because the atmosphere keeps bending their light. The sky looks blue because air scatters blue light more than red.`, '', NCERT)),
    unit('Effects of Current',
      ch('Electricity', r`current and potential difference; Ohm's law; resistance and resistivity; series and parallel resistors; heating effect; electric power`, r`
Current is the flow of charge. An ammeter is joined in series and a voltmeter in parallel.
Ohm's law: at constant temperature, current is proportional to potential difference.
Resistance grows with length and falls with thickness. Resistivity depends on the material and temperature, not on the size.
In series the current is the same everywhere. In parallel the voltage is the same across each branch.
Homes use parallel circuits so each appliance gets full voltage and works on its own.
Current heats a resistor. Heaters and fuses use this effect.
One unit on an electricity bill is 1 kilowatt-hour.`, r`
Current and voltage :: $I=\frac{Q}{t},\quad V=\frac{W}{Q}$
Ohm's law and resistance :: $V=IR,\quad R=\rho\frac{l}{A}$
Series and parallel :: $R_s=R_1+R_2+\dots,\quad \frac{1}{R_p}=\frac{1}{R_1}+\frac{1}{R_2}+\dots$
Heating :: $H=I^2Rt$
Power :: $P=VI=I^2R=\frac{V^2}{R}$
Electrical energy unit :: $1\ \mathrm{kWh}=3.6\times10^{6}\ \mathrm{J}$`, NCERT),
      ch('Magnetic Effects of Electric Current', r`magnetic field and field lines; field of a wire, coil and solenoid; force on a conductor; Fleming's left-hand rule; direct and alternating current; domestic circuits`, r`
Magnetic field lines leave the north pole and enter the south pole outside a magnet. They never cross, and are closer where the field is stronger.
A straight current-carrying wire has circular field lines around it. Right-hand thumb rule: thumb along the current, fingers curl along the field.
A solenoid behaves like a bar magnet. The field inside a long solenoid is uniform.
A wire carrying current across a magnetic field feels a force. Fleming's left-hand rule gives its direction: first finger field, second finger current, thumb force.
AC changes direction again and again; in India its frequency is 50 Hz. AC can be sent over long distances with less energy loss than DC.
House wiring has live, neutral and earth wires. A fuse melts when the current is too large; earthing protects people from shocks.`, '', NCERT)),
    unit('Natural Resources',
      ch('Our Environment', r`ecosystem; environmental problems; ozone depletion; waste and its management; biodegradable and non-biodegradable substances`, r`
An ecosystem includes all the living things in an area and their non-living surroundings.
Food chains go from producers to consumers. Decomposers return nutrients to the soil.
Only about 10% of the energy at one level passes to the next, so food chains are short.
Energy flows one way; it is not recycled.
Harmful chemicals that do not break down collect more at higher levels of the food chain. This is biological magnification.
The ozone layer blocks harmful UV rays. CFCs damaged it, so countries agreed to limit them.
Biodegradable waste is broken down by microbes; non-biodegradable waste such as most plastic is not, so reduce, reuse and recycle it.`)),
  ],
});
