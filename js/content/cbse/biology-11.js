import { r, ch, unit, course, source } from './make.js';
export default course({
  subject: 'biology', class_level: 11, total: 70, source: source('SecPart2/Biology_SecP2_2026-27.pdf'),
  marks: [['Unit I: Diversity of Living Organisms', 15], ['Unit II: Structural Organisation in Plants and Animals', 10], ['Unit III: Cell: Structure and Function', 15], ['Unit IV: Plant Physiology', 12], ['Unit V: Human Physiology', 18]],
  formative: ['Digestion and Absorption'],
  units: [
    unit('Diversity of Living Organisms',
      ch('The Living World', r`biodiversity; need for classification; three domains of life; taxonomy and systematics; species and taxonomic hierarchy; binomial nomenclature`, r`
Biodiversity is the number and variety of organisms on Earth. Classification makes it possible to study them.
Taxonomy covers identifying, naming and classifying. Systematics also studies how organisms are related by evolution.
The three domains are Bacteria, Archaea and Eukarya.
Order of ranks: kingdom, phylum (division in plants), class, order, family, genus, species. Going down, members share more features.
Scientific names have two parts: Genus with a capital letter, species with a small letter, in italics or underlined when handwritten, such as Mangifera indica.`),
      ch('Biological Classification', r`five kingdoms; Monera, Protista and Fungi; lichens, viruses and viroids`, r`
Whittaker's five kingdoms are Monera, Protista, Fungi, Plantae and Animalia. They are based on cell type, body organisation, nutrition, reproduction and evolutionary links.
Monera are prokaryotes. Archaebacteria live in extreme places; cyanobacteria make their own food.
Protists are single-celled eukaryotes: diatoms, dinoflagellates, euglenoids, slime moulds and protozoans.
Fungi are heterotrophs with chitin in the cell wall. Groups: Phycomycetes, Ascomycetes, Basidiomycetes and Deuteromycetes.
Lichens are an alga and a fungus living together. They do not grow well in polluted air.
Viruses have genetic material in a protein coat and multiply only inside living cells. Viroids are only free RNA.`),
      ch('Plant Kingdom', r`algae, bryophytes, pteridophytes, gymnosperms and angiosperms: main features and examples`, r`
Algae are simple and mostly live in water. Green, brown and red algae have different pigments and stored food.
Bryophytes (mosses, liverworts) live on land but need water for fertilisation. The main plant body is the gametophyte.
Pteridophytes (ferns) are the first plants with xylem and phloem. The main plant body is the sporophyte.
Gymnosperms (pine, Cycas) have naked seeds, not enclosed in a fruit.
Angiosperms have flowers, and seeds inside fruits. They are monocots or dicots.
Selaginella and Salvinia make two kinds of spores (heterospory), a step towards the seed.`),
      ch('Animal Kingdom', r`basis of classification; non-chordates up to phylum; chordates up to class`, r`
Animals are grouped by level of organisation, symmetry, germ layers, body cavity (coelom), segments and notochord.
Porifera have pores and canals. Cnidaria have stinging cells. Ctenophora have comb plates.
Flatworms have no body cavity; roundworms have a false one; from annelids onwards it is a true coelom.
Arthropoda is the largest phylum: jointed legs and a chitin covering. Molluscs have soft bodies, often with a shell. Echinoderms have a water vascular system.
All chordates have, at some stage, a notochord, a dorsal hollow nerve cord and pharyngeal gill slits.
Vertebrate classes: Cyclostomata, Chondrichthyes (cartilage fish), Osteichthyes (bony fish), Amphibia, Reptilia, Aves and Mammalia.
Birds and mammals are warm-blooded. Mammals have hair and mammary glands.`)),
    unit('Structural Organisation in Plants and Animals',
      ch('Morphology of Flowering Plants', r`root, stem, leaf, inflorescence, flower, fruit and seed; family Solanaceae`, r`
Dicots usually have a tap root and net-like leaf veins. Monocots usually have fibrous roots and parallel veins.
Racemose inflorescence: the main axis keeps growing. Cymose: it ends in a flower.
A flower has four whorls: calyx, corolla, androecium (male) and gynoecium (female).
Ovary position: superior (hypogynous), half-inferior (perigynous) or inferior (epigynous).
Aestivation is how petals overlap in the bud; placentation is how ovules are arranged in the ovary.
Solanaceae (potato, tomato, brinjal): five joined petals, five stamens on the petals, superior ovary with two carpels, many ovules and a swollen placenta.`, r`
Floral formula of Solanaceae (bracts and symmetry left out) :: K(5) C(5) A5 G(2), with A joined to C and a superior ovary`),
      ch('Anatomy of Flowering Plants', r`tissue systems and internal structure of dicots and monocots`, r`
There are three tissue systems: epidermal (covering), ground (filling) and vascular (transport).
Xylem and phloem are side by side in stem bundles (conjoint) and on different radii in roots (radial).
Dicot stem: bundles in a ring, open, with cambium. Monocot stem: bundles scattered and closed, without cambium.
Dicot root: usually 2 to 4 xylem bundles and little pith. Monocot root: usually more than 6 and a large pith.
Dicot leaf: palisade and spongy tissue. Monocot leaf: mesophyll is not divided, and bulliform cells help the leaf roll.
Guard cells open and close the stomata.`),
      ch('Structural Organisation in Animals', r`frog: outer features and the digestive, circulatory, respiratory, nervous and reproductive systems`, r`
The frog lives on land and in water and is cold-blooded.
Its skin is moist, so it breathes through the skin in water, and through the skin, mouth cavity and lungs on land.
The digestive canal is short because frogs eat other animals. It ends in the cloaca, which is shared with urine and gametes.
The heart has three chambers: two atria and one ventricle.
There are ten pairs of cranial nerves.
The adult frog excretes urea. Male frogs have vocal sacs and a pad on the first finger.
Fertilisation is external, and the tadpole changes into an adult (metamorphosis).`)),
    unit('Cell: Structure and Function',
      ch('Cell: The Unit of Life', r`cell theory; prokaryotic and eukaryotic cells; membrane, wall and organelles; cytoskeleton, cilia, flagella and centrioles; nucleus`, r`
Cell theory: all living things are made of cells and their products, and all cells come from existing cells.
Prokaryotes have no true nucleus or membrane-bound organelles, and have 70S ribosomes. Eukaryotes have 80S ribosomes in the cytoplasm.
Fluid mosaic model: the membrane is a moving double layer of lipids with proteins in it.
The endomembrane system is the ER, Golgi, lysosomes and vacuoles. Rough ER makes proteins; smooth ER makes lipids; Golgi packs and sends.
Mitochondria make ATP and plastids hold pigments. Both have their own DNA and 70S ribosomes.
Cilia and flagella have a 9 + 2 pattern of microtubules; centrioles have 9 triplets.
The nucleus holds chromatin and the nucleolus, where ribosomal RNA is made.`),
      ch('Biomolecules', r`proteins, carbohydrates, lipids and nucleic acids; enzymes: types, properties and action`, r`
Proteins are chains of amino acids and have primary, secondary, tertiary and sometimes quaternary structure.
Polysaccharides include starch (store in plants), glycogen (store in animals) and cellulose (cell walls).
Lipids are not strictly polymers. Oils are liquid at room temperature because they have more unsaturated fatty acids.
A nucleotide is a base, a sugar and a phosphate.
Almost all enzymes are proteins. They speed up reactions by lowering the activation energy and are not used up.
Enzymes work best at a certain temperature and pH. High heat destroys them.
A competitive inhibitor looks like the substrate and blocks the active site. Cofactors help some enzymes work.`, '', { check: 'CBSE leaves out some topics of this chapter: bonds linking monomers, dynamic state of body constituents, concept of metabolism, metabolic basis of living, and the living state.' }),
      ch('Cell Cycle and Cell Division', r`cell cycle; mitosis; meiosis; significance`, r`
The cell cycle has interphase (G₁, S, G₂) and the M phase. DNA doubles in the S phase, but the chromosome number does not.
Mitosis: prophase, metaphase (chromosomes line up), anaphase (chromatids separate), telophase. It gives two identical cells.
Mitosis is for growth, repair and asexual reproduction.
Meiosis has two divisions and gives four cells with half the chromosomes.
In prophase I homologous chromosomes pair and cross over, mainly at pachytene. This creates variation.
Homologous chromosomes separate in anaphase I; sister chromatids separate in anaphase II.`, r`
Stages of prophase I :: leptotene, zygotene, pachytene, diplotene, diakinesis`)),
    unit('Plant Physiology',
      ch('Photosynthesis in Higher Plants', r`site and pigments; light reactions; cyclic and non-cyclic photophosphorylation; chemiosmosis; C3 and C4 pathways; photorespiration; factors`, r`
Light reactions happen in the grana (thylakoids). They make ATP, NADPH and oxygen. The oxygen comes from water.
Non-cyclic flow uses photosystems II and I and makes ATP and NADPH. Cyclic flow uses only photosystem I and makes ATP.
Chemiosmosis: a proton gradient across the thylakoid membrane drives ATP synthase.
In the stroma, the Calvin cycle fixes CO₂ with RuBisCO: carboxylation, reduction, regeneration.
C4 plants (maize, sugarcane) first make a 4-carbon acid and have Kranz anatomy. They lose very little to photorespiration.
Photorespiration wastes energy: RuBisCO binds O₂ in place of CO₂.
The factor in shortest supply limits the rate: light, CO₂, temperature or water.`, r`
Overall :: $\mathrm{6CO_2+12H_2O\xrightarrow{light}C_6H_{12}O_6+6H_2O+6O_2}$
Calvin cycle, for each CO₂ :: 3 ATP and 2 NADPH`),
      ch('Respiration in Plants', r`glycolysis; fermentation; TCA cycle; electron transport; ATP count; amphibolic pathway; respiratory quotient`, r`
Glycolysis happens in the cytoplasm. One glucose gives two pyruvates, with a net gain of 2 ATP and 2 NADH.
Without oxygen, yeast makes ethanol and CO₂, and muscles make lactic acid.
With oxygen, pyruvate becomes acetyl CoA and enters the TCA cycle in the mitochondrial matrix.
The electron transport system is on the inner membrane. Oxygen is the last electron acceptor and forms water.
The ATP total is a theoretical count. Textbooks have given 36 or 38 for each glucose, so use the value in your current NCERT book.
Respiration is amphibolic: it both breaks down molecules and supplies parts for making others.`, r`
Respiratory quotient :: $RQ=\frac{\text{volume of }\mathrm{CO_2}\text{ released}}{\text{volume of }\mathrm{O_2}\text{ used}}$
Usual values :: carbohydrates 1, fats about 0.7, proteins about 0.9`),
      ch('Plant Growth and Development', r`seed germination; phases and rate of growth; conditions; differentiation, dedifferentiation and redifferentiation; growth regulators`, r`
Plant growth is open: meristems keep adding cells through life.
Phases of growth: cell division, elongation, maturation.
Arithmetic growth is a straight line; geometric growth in a limited space gives an S-shaped curve.
Differentiated cells can divide again (dedifferentiation) and then specialise again (redifferentiation).
Auxin: apical dominance and rooting of cuttings. Gibberellin: stem length and malting. Cytokinin: cell division and delayed ageing.
Ethylene is a gas that ripens fruit. Abscisic acid closes stomata and keeps seeds dormant, so it is called the stress hormone.`, r`
Arithmetic growth :: $L_t=L_0+rt$
Exponential growth :: $W_1=W_0e^{rt}$`)),
    unit('Human Physiology',
      ch('Breathing and Exchange of Gases', r`respiratory system; mechanism and regulation of breathing; exchange and transport of gases; volumes; disorders`, r`
Breathing in: the diaphragm and external rib muscles contract, the chest gets bigger and pressure falls, so air enters.
Gases are exchanged by diffusion in the alveoli, following partial pressures.
About 97% of oxygen travels bound to haemoglobin. Most carbon dioxide (about 70%) travels as bicarbonate.
High CO₂, more H⁺ and higher temperature make haemoglobin release oxygen. The curve shifts right.
The rhythm centre is in the medulla. It responds mainly to CO₂ and H⁺, not to oxygen.
Asthma narrows the airways; emphysema damages alveolar walls, often because of smoking.`, r`
Tidal volume :: about 500 mL
Vital capacity :: $VC=TV+IRV+ERV$
Total lung capacity :: $TLC=VC+RV$`),
      ch('Body Fluids and Circulation', r`blood and blood groups; clotting; lymph; heart and vessels; cardiac cycle, output and ECG; double circulation; disorders`, r`
Blood is plasma plus red cells, white cells and platelets.
ABO groups depend on antigens A and B. In simple terms O can give to all and AB can receive from all.
Rh problem: an Rh-negative mother with an Rh-positive baby may make antibodies that harm a later baby.
In clotting, thrombin turns fibrinogen into fibrin threads. Calcium is needed.
The heartbeat starts at the SA node, the pacemaker, and passes to the AV node.
ECG: P is excitation of the atria, QRS of the ventricles, T is their recovery.
Heart sounds: "lub" when the AV valves close, "dub" when the semilunar valves close.`, r`
Cardiac output :: $CO=\text{stroke volume}\times\text{heart rate}\approx70\ \mathrm{mL}\times72\approx5\ \mathrm{L/min}$`),
      ch('Excretory Products and their Elimination', r`types of excretion; human excretory system; urine formation; osmoregulation; hormonal control; other organs; disorders; dialysis`, r`
Ammonia needs the most water to remove, urea less, uric acid the least. Humans remove mainly urea.
The nephron is the working unit of the kidney. Urine forms by filtration, reabsorption and secretion.
Most reabsorption happens in the proximal tubule.
The loop of Henle and vasa recta work as a counter-current system that makes concentrated urine.
ADH increases water reabsorption. Too little ADH causes diabetes insipidus.
Low blood pressure starts the renin-angiotensin system; ANF from the heart works against it.
Lungs, liver and skin also remove waste. Dialysis cleans the blood when kidneys fail.`, r`
Glomerular filtration rate :: about 125 mL per minute, or 180 L per day`),
      ch('Locomotion and Movement', r`types of movement; skeletal muscle and contraction; skeletal system; joints; disorders`, r`
Movement can be ciliary, flagellar, muscular or amoeboid.
A sarcomere is the part between two Z lines. It is the unit of contraction.
Sliding filament theory: actin slides over myosin. The filaments do not shorten.
Calcium binds to troponin and uncovers the sites on actin. ATP powers the myosin heads.
In contraction the I band and H zone get shorter; the A band stays the same.
The adult human has 206 bones: 80 axial and 126 appendicular.
Joints are fibrous (skull), cartilaginous (vertebrae) or synovial (knee, shoulder).
Myasthenia gravis is an autoimmune disorder; osteoporosis is loss of bone; gout is from uric acid crystals.`),
      ch('Neural Control and Coordination', r`neuron and nerves; central, peripheral and visceral nervous systems; nerve impulse`, r`
A neuron has a cell body, dendrites and an axon. Myelin makes the impulse travel faster.
At rest the inside of the neuron is negative (about −70 mV). The sodium-potassium pump moves 3 Na⁺ out for 2 K⁺ in.
A stimulus opens sodium channels and Na⁺ rushes in: this is depolarisation. K⁺ leaving restores the resting state.
At a chemical synapse, neurotransmitters carry the signal across the gap.
The central nervous system is the brain and spinal cord. Nerves form the peripheral system.
Forebrain: cerebrum, thalamus and hypothalamus (temperature, hunger). Hindbrain: pons, cerebellum (balance), medulla (heartbeat, breathing).`),
      ch('Chemical Coordination and Integration', r`endocrine glands and hormones; how hormones act; disorders of too much or too little hormone`, r`
Hormones are chemical messengers made in small amounts and carried in the blood.
The hypothalamus controls the pituitary, which controls many other glands.
Growth hormone: too little in childhood causes dwarfism; too much in an adult causes acromegaly.
Thyroid: lack of iodine causes goitre, low hormone in babies causes cretinism, and Graves' disease causes bulging eyes.
Insulin lowers blood glucose and glucagon raises it. Diabetes mellitus is a problem of insulin.
Parathyroid hormone raises blood calcium. Low adrenal cortex hormones cause Addison's disease.
Protein hormones act through receptors on the cell surface and second messengers. Steroid hormones enter the cell and act on genes.`)),
  ],
});
