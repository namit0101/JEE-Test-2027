// NEET Biology, Botany half: fact tables written from the NCERT Class 11 and 12 topics.
// Drafts written with AI help. A teacher has not checked them yet.
import { tbl } from './table.js';

export const BOTANY = [
  tbl('The Living World', 'Families', 'The taxonomic family of {} is:', 'Which organism belongs to the family {}?', `
the housefly ~ Muscidae
the mango ~ Anacardiaceae
wheat ~ Poaceae
the human ~ Hominidae
the potato ~ Solanaceae
the lion ~ Felidae
the dog ~ Canidae`),
  tbl('The Living World', 'Orders', 'The taxonomic order of {} is:', 'Which organism belongs to the order {}?', `
the housefly ~ Diptera
the human ~ Primata
the mango ~ Sapindales
wheat ~ Poales
the tiger ~ Carnivora`),
  tbl('The Living World', 'Scientific names', 'The scientific name of {} is:', '{} is the scientific name of:', `
the mango ~ Mangifera indica
the potato ~ Solanum tuberosum
the lion ~ Panthera leo
the human ~ Homo sapiens
the housefly ~ Musca domestica
wheat ~ Triticum aestivum
the brinjal ~ Solanum melongena`),
  tbl('Biological Classification', 'Five kingdoms', 'Which description fits the kingdom {}?', 'Which kingdom has this description: {}?', `
Monera ~ prokaryotic cells without a nuclear membrane
Protista ~ mostly single-celled eukaryotes
Fungi ~ heterotrophs with chitin in the cell wall
Plantae ~ autotrophs with a cellulose cell wall
Animalia ~ multicellular heterotrophs without a cell wall`),
  tbl('Biological Classification', 'Shapes of bacteria', 'The shape of a {} is:', 'Bacteria with this shape are called: {}', `
coccus ~ spherical
bacillus ~ rod-like
vibrio ~ comma-like
spirillum ~ spiral`),
  tbl('Biological Classification', 'Groups of Monera', 'Which statement is true for {}?', 'Which group fits this description: {}?', `
halophiles ~ they live in extremely salty areas
thermoacidophiles ~ they live in hot springs
methanogens ~ they live in marshes and in the gut of ruminants
mycoplasma ~ they have no cell wall and are the smallest living cells
cyanobacteria ~ they carry out oxygen-releasing photosynthesis with chlorophyll a`),
  tbl('Biological Classification', 'Classes of fungi', 'The fungus {} belongs to the class:', '', `
Rhizopus ~ Phycomycetes
Mucor ~ Phycomycetes
Albugo ~ Phycomycetes
Penicillium ~ Ascomycetes
Neurospora ~ Ascomycetes
Claviceps ~ Ascomycetes
Aspergillus ~ Ascomycetes
Agaricus ~ Basidiomycetes
Ustilago ~ Basidiomycetes
Puccinia ~ Basidiomycetes
Alternaria ~ Deuteromycetes
Colletotrichum ~ Deuteromycetes`),
  tbl('Biological Classification', 'Protists', 'Which feature belongs to {}?', 'Which protist fits this description: {}?', `
diatoms ~ silica walls that fit together like a soap box
Gonyaulax ~ rapid growth that causes red tides
Euglena ~ a protein-rich pellicle instead of a cell wall
slime moulds ~ an aggregation called a plasmodium
Trypanosoma ~ the flagellate that causes sleeping sickness
Paramoecium ~ thousands of cilia and a gullet`),
  tbl('Biological Classification', 'Fungi in daily life', 'The fungus {} is known for:', 'Which fungus is known for this: {}?', `
Puccinia ~ rust disease of wheat
Ustilago ~ smut disease
Albugo ~ white spots on mustard leaves
Penicillium ~ being a source of antibiotics
Neurospora ~ its use in biochemical and genetic work
Saccharomyces ~ making bread and beer`),
  tbl('Biological Classification', 'Discovery of viruses and viroids', 'What is the work of {} known for?', 'Which scientist is known for this: {}?', `
Dmitri Ivanowsky ~ finding that the agent of tobacco mosaic is smaller than bacteria
M. W. Beijerinck ~ naming the infectious fluid contagium vivum fluidum
W. M. Stanley ~ showing that viruses can be crystallised
T. O. Diener ~ discovering viroids`),
  tbl('Plant Kingdom', 'Stored food', 'The stored food in {} is:', 'Which group stores this food: {}?', `
green algae ~ starch
brown algae ~ laminarin and mannitol
red algae ~ floridean starch
fungi ~ glycogen`),
  tbl('Plant Kingdom', 'Pigments of algae', 'The main pigments of {} are:', 'Which algae have these pigments: {}?', `
Chlorophyceae ~ chlorophyll a and b
Phaeophyceae ~ chlorophyll a and c with fucoxanthin
Rhodophyceae ~ chlorophyll a and d with r-phycoerythrin
cyanobacteria ~ chlorophyll a with phycocyanin`),
  tbl('Plant Kingdom', 'Classes of algae', 'To which group does {} belong?', '', `
Volvox ~ Chlorophyceae
Ulothrix ~ Chlorophyceae
Spirogyra ~ Chlorophyceae
Chlamydomonas ~ Chlorophyceae
Ectocarpus ~ Phaeophyceae
Dictyota ~ Phaeophyceae
Laminaria ~ Phaeophyceae
Sargassum ~ Phaeophyceae
Fucus ~ Phaeophyceae
Polysiphonia ~ Rhodophyceae
Porphyra ~ Rhodophyceae
Gracilaria ~ Rhodophyceae
Gelidium ~ Rhodophyceae
Nostoc ~ cyanobacteria
Anabaena ~ cyanobacteria`),
  tbl('Plant Kingdom', 'Plant groups', 'To which plant group does {} belong?', '', `
Funaria ~ bryophytes
Marchantia ~ bryophytes
Sphagnum ~ bryophytes
Polytrichum ~ bryophytes
Selaginella ~ pteridophytes
Equisetum ~ pteridophytes
Adiantum ~ pteridophytes
Salvinia ~ pteridophytes
Cycas ~ gymnosperms
Pinus ~ gymnosperms
Ginkgo ~ gymnosperms
Eucalyptus ~ angiosperms
Wolffia ~ angiosperms`),
  tbl('Plant Kingdom', 'Classes of pteridophytes', 'The pteridophyte {} belongs to the class:', '', `
Psilotum ~ Psilopsida
Selaginella ~ Lycopsida
Lycopodium ~ Lycopsida
Equisetum ~ Sphenopsida
Dryopteris ~ Pteropsida
Pteris ~ Pteropsida
Adiantum ~ Pteropsida`),
  tbl('Plant Kingdom', 'Special structures', 'Which plant is known for {}?', 'What is {} known for?', `
gemma cups ~ Marchantia
coralloid roots with cyanobacteria ~ Cycas
mycorrhizal roots and winged pollen ~ Pinus
peat used as packing material ~ Sphagnum
heterospory in a pteridophyte ~ Selaginella`),
  tbl('Morphology of Flowering Plants', 'Modified leaves', 'In {}, the leaf is modified into or works as:', 'Which plant shows this change of the leaf: {}?', `
pea ~ tendrils for climbing
cactus ~ spines for defence
onion ~ fleshy parts that store food
the Venus flytrap ~ a trap for insects
Australian acacia ~ a green petiole that makes food`),
  tbl('Morphology of Flowering Plants', 'Aestivation', 'The aestivation of the petals in {} is:', '', `
Calotropis ~ valvate
China rose ~ twisted
cotton ~ twisted
lady's finger ~ twisted
Cassia ~ imbricate
gulmohur ~ imbricate
pea ~ vexillary
bean ~ vexillary`),
  tbl('Morphology of Flowering Plants', 'Placentation', 'The placentation in {} is:', '', `
pea ~ marginal
China rose ~ axile
tomato ~ axile
lemon ~ axile
mustard ~ parietal
Argemone ~ parietal
Dianthus ~ free central
Primrose ~ free central
sunflower ~ basal
marigold ~ basal`),
  tbl('Morphology of Flowering Plants', 'Roots', 'The special roots of {} are:', 'Which plant has these roots: {}?', `
the banyan ~ prop roots that hang from the branches
maize ~ stilt roots from the lower nodes of the stem
Rhizophora ~ pneumatophores that take in oxygen
mustard ~ a tap root with its branches
carrot ~ a swollen tap root that stores food`),
  tbl('Morphology of Flowering Plants', 'Stamens', 'The condition of the stamens in {} is:', 'Which plant has stamens in this condition: {}?', `
China rose ~ monadelphous (one bundle)
pea ~ diadelphous (two bundles)
citrus ~ polyadelphous (many bundles)
brinjal ~ epipetalous (attached to the petals)
lily ~ epiphyllous (attached to the perianth)`),
  tbl('Morphology of Flowering Plants', 'Modified stems', 'The modified stem of {} is:', 'Which plant has this modified stem: {}?', `
potato ~ a tuber that stores food
ginger ~ an underground rhizome
Colocasia ~ a corm
cucumber ~ a tendril for climbing
Bougainvillea ~ a woody thorn
Opuntia ~ a flat green stem that makes food`),
  tbl('Anatomy of Flowering Plants', 'Plant tissues', 'Which description fits {}?', 'Which tissue or cell fits this description: {}?', `
collenchyma ~ living cells with thick corners of cellulose and pectin
sclerenchyma ~ dead cells with thick lignified walls
parenchyma ~ living, thin-walled cells with spaces between them
xylem vessels ~ long tubes made of dead cells joined end to end
sieve tube elements ~ living cells that have no nucleus when mature`),
  tbl('Anatomy of Flowering Plants', 'Where structures work', 'What is true of {}?', 'Which structure fits this description: {}?', `
bulliform cells ~ they make grass leaves curl to save water
Casparian strips ~ they are suberin bands in the endodermis
the pericycle ~ lateral roots begin from it
guard cells ~ they open and close the stomata
companion cells ~ they help keep the pressure gradient in sieve tubes`),
  tbl('Anatomy of Flowering Plants', 'Dicots and monocots', 'Which internal structure is found in a {}?', 'Which plant part has this structure: {}?', `
dicot root ~ two to four xylem and phloem patches
monocot root ~ more than six xylem bundles and a large pith
dicot stem ~ open vascular bundles in a ring
monocot stem ~ scattered closed vascular bundles
dicot leaf ~ mesophyll divided into palisade and spongy layers`),
  tbl('Cell: The Unit of Life', 'Cell scientists', 'Which work is linked with {}?', 'Who is linked with this work: {}?', `
Matthias Schleiden ~ showing that plants are made of cells
Theodor Schwann ~ studying animal cells and their thin outer layer
Rudolf Virchow ~ stating that new cells come from existing cells
Anton von Leeuwenhoek ~ first seeing and describing a live cell
Robert Brown ~ discovering the nucleus
George Palade ~ first seeing ribosomes as dense particles
Singer and Nicolson ~ the fluid mosaic model of the membrane`),
  tbl('Cell: The Unit of Life', 'Organelles', 'The main work of {} is:', 'Which organelle or structure does this work: {}?', `
lysosomes ~ digestion with hydrolytic enzymes
ribosomes ~ protein synthesis
mitochondria ~ making ATP by aerobic respiration
the Golgi apparatus ~ packing materials and making glycoproteins
the smooth endoplasmic reticulum ~ lipid synthesis
the contractile vacuole ~ removing extra water in Amoeba
the nucleolus ~ making ribosomal RNA`),
  tbl('Cell: The Unit of Life', 'Chromosome types', 'In a {} chromosome, the centromere is:', 'A chromosome is called this when its centromere is {}:', `
metacentric ~ in the middle, giving two equal arms
sub-metacentric ~ slightly away from the middle
acrocentric ~ close to one end
telocentric ~ at the very end`),
  tbl('Cell: The Unit of Life', 'Plastids', '{} contain mainly:', 'Which plastids contain mainly this: {}?', `
Chromoplasts ~ carotenoid pigments
Amyloplasts ~ starch
Elaioplasts ~ oils and fats
Aleuroplasts ~ proteins
Chloroplasts ~ chlorophyll`),
  tbl('Cell: The Unit of Life', 'Bacterial cell', 'In a bacterial cell, what is the role of {}?', 'Which part of a bacterial cell has this role: {}?', `
the mesosome ~ respiration and distribution of DNA to daughter cells
a plasmid ~ carrying extra genes such as antibiotic resistance
fimbriae ~ attachment to rocks and host tissues
the flagellum ~ movement
the capsule ~ a thick, tough outer covering`),
  tbl('Cell Cycle and Cell Division', 'Phases of the cell cycle', 'What happens in the {} phase?', 'In which phase does this happen: {}?', `
G1 ~ the cell grows but does not copy its DNA
S ~ the DNA is copied
G2 ~ proteins are made in preparation for mitosis
M ~ the cell actually divides
G0 ~ the cell stays active but stops dividing`),
  tbl('Cell Cycle and Cell Division', 'Stages of mitosis', 'What happens in {} of mitosis?', 'In which stage of mitosis does this happen: {}?', `
prophase ~ chromatin condenses into chromosomes
metaphase ~ chromosomes line up at the equator
anaphase ~ centromeres split and chromatids move apart
telophase ~ the nuclear envelope forms again`),
  tbl('Cell Cycle and Cell Division', 'Stages of prophase I', 'What happens in {} of meiosis I?', 'In which stage of prophase I does this happen: {}?', `
leptotene ~ chromosomes start to become visible
zygotene ~ homologous chromosomes pair up (synapsis)
pachytene ~ crossing over takes place
diplotene ~ the synaptonemal complex dissolves and chiasmata are seen
diakinesis ~ the chiasmata move to the ends`),
  tbl('Photosynthesis in Higher Plants', 'Pigments in a chromatogram', 'In a chromatogram, {} looks:', 'Which pigment looks {} in a chromatogram?', `
chlorophyll a ~ bright green or blue-green
chlorophyll b ~ yellow-green
xanthophyll ~ yellow
carotenoid ~ yellow to yellow-orange`),
  tbl('Photosynthesis in Higher Plants', 'Early experiments', 'What did {} show?', 'Who showed this: {}?', `
Joseph Priestley ~ that a green plant restores the air a candle uses up
Jan Ingenhousz ~ that sunlight is needed for plants to purify air
Julius von Sachs ~ that glucose is made as plants grow and is stored as starch
T. W. Engelmann ~ the first action spectrum, using a prism, an alga and bacteria
Cornelius van Niel ~ that hydrogen from a donor reduces carbon dioxide
Melvin Calvin ~ the path of carbon, using radioactive carbon-14`),
  tbl('Photosynthesis in Higher Plants', 'C3 and C4 pathways', 'What is the role of {}?', 'Which compound has this role: {}?', `
RuBP ~ the first acceptor of carbon dioxide in C3 plants
PEP ~ the first acceptor of carbon dioxide in C4 plants
PGA ~ the first stable product in C3 plants
oxaloacetic acid ~ the first stable product in C4 plants
phosphoglycolate ~ a two-carbon product of photorespiration`),
  tbl('Respiration in Plants', 'Where the steps happen', 'Where does {} take place?', 'Which process takes place in {}?', `
glycolysis ~ the cytoplasm
the Krebs cycle ~ the mitochondrial matrix
the respiratory electron transport ~ the inner mitochondrial membrane
the light reaction ~ the thylakoid membranes
the Calvin cycle ~ the stroma of the chloroplast`),
  tbl('Respiration in Plants', 'Respiratory quotient', 'The respiratory quotient for {} is:', 'For which substrate is the respiratory quotient {}?', `
carbohydrates ~ exactly 1
fats ~ about 0.7
proteins ~ about 0.9
organic acids ~ more than 1`),
  tbl('Respiration in Plants', 'Electron transport complexes', 'In the electron transport system, {} is:', 'Which complex is {}?', `
Complex I ~ NADH dehydrogenase
Complex II ~ succinate dehydrogenase
Complex III ~ the cytochrome bc1 complex
Complex IV ~ cytochrome c oxidase
Complex V ~ ATP synthase`),
  tbl('Plant Growth and Development', 'Work of growth regulators', 'A main effect of {} is:', 'Which plant growth regulator causes this: {}?', `
auxin ~ apical dominance
gibberellin ~ bolting in rosette plants
cytokinin ~ delay of leaf ageing
ethylene ~ ripening of fruits
abscisic acid ~ closing of stomata under stress`),
  tbl('Plant Growth and Development', 'Discovery of growth regulators', '{} was first obtained from or noticed in:', 'Which growth regulator was first obtained from or noticed in {}?', `
Auxin ~ human urine
Gibberellin ~ a fungus that causes bakanae disease of rice
Kinetin ~ autoclaved herring sperm DNA
Zeatin ~ corn kernels and coconut milk
Ethylene ~ ripened oranges stored near bananas`),
  tbl('Sexual Reproduction in Flowering Plants', 'Anther and pollen', 'What is true of {}?', 'Which part fits this description: {}?', `
the tapetum ~ it feeds the developing pollen grains
the exine ~ it is made of sporopollenin
the intine ~ it is made of cellulose and pectin
the generative cell ~ it divides to form two male gametes
the vegetative cell ~ it is large, with plenty of food reserve
the germ pore ~ sporopollenin is absent here`),
  tbl('Sexual Reproduction in Flowering Plants', 'Embryo sac', 'What is the role or position of {}?', 'Which part of the embryo sac fits this: {}?', `
the filiform apparatus ~ it guides the pollen tube into the synergid
the egg cell ~ it fuses with a male gamete to form the zygote
the central cell ~ its two polar nuclei fuse with a male gamete
the antipodals ~ three cells at the chalazal end`),
  tbl('Sexual Reproduction in Flowering Plants', 'Types of pollination', '{} means:', 'Which term means this: {}?', `
Autogamy ~ pollen reaches the stigma of the same flower
Geitonogamy ~ pollen reaches another flower of the same plant
Xenogamy ~ pollen reaches a flower of a different plant
Cleistogamy ~ pollination inside flowers that never open`),
  tbl('Sexual Reproduction in Flowering Plants', 'Seeds and fruits', '{} is:', 'Which term is used for {}?', `
Apomixis ~ making seeds without fertilisation
Parthenocarpy ~ making fruits without fertilisation
Polyembryony ~ having more than one embryo in a seed
Perisperm ~ nucellus that remains in the seed
The scutellum ~ the single cotyledon of the grass family
The coleorhiza ~ the sheath that covers the radicle`),
  tbl('Principles of Inheritance and Variation', 'Mendelian ratios', 'The expected ratio in {} is:', 'Which cross gives the ratio {}?', `
the F2 phenotypes of a monohybrid cross with dominance ~ 3:1
the F2 phenotypes of a dihybrid cross ~ 9:3:3:1
the F2 phenotypes with incomplete dominance ~ 1:2:1
a monohybrid test cross of a heterozygote ~ 1:1
a dihybrid test cross with independent assortment ~ 1:1:1:1`),
  tbl('Principles of Inheritance and Variation', 'Patterns of inheritance', '{} is an example of:', 'Which is an example of {}?', `
Flower colour in the snapdragon ~ incomplete dominance
The AB blood group ~ co-dominance
Human skin colour ~ polygenic inheritance
Phenylketonuria, with its many effects ~ pleiotropy
White eye and yellow body in Drosophila staying together ~ linkage`),
  tbl('Principles of Inheritance and Variation', 'Sex determination', 'The method of sex determination in {} is:', 'Which animals show this method: {}?', `
grasshoppers ~ XO type, where males have one X
humans ~ XY type, where males have two different sex chromosomes
birds ~ ZW type, where females have two different sex chromosomes
honeybees ~ haplodiploidy, where males come from unfertilised eggs`),
  tbl('Principles of Inheritance and Variation', 'Genetic disorders', 'The cause of {} is:', 'Which disorder has this cause: {}?', `
Down's syndrome ~ an extra chromosome 21
Klinefelter's syndrome ~ an extra X chromosome in a male (XXY)
Turner's syndrome ~ the absence of one X chromosome (XO)
sickle-cell anaemia ~ glutamic acid replaced by valine in haemoglobin
phenylketonuria ~ lack of the enzyme that changes phenylalanine into tyrosine
thalassemia ~ too little of one globin chain being made`),
  tbl('Molecular Basis of Inheritance', 'Landmark experiments', '{} are known for:', 'Who is known for {}?', `
Griffith's mouse experiments ~ showing transformation in pneumococcus
Avery, MacLeod and McCarty ~ finding that DNA is the transforming substance
Hershey and Chase ~ using phages labelled with radioactive isotopes to prove DNA is the genetic material
Meselson and Stahl ~ showing that DNA replication is semiconservative
Jacob and Monod ~ explaining the lac operon
Watson and Crick ~ the double helix model of DNA`),
  tbl('Molecular Basis of Inheritance', 'Enzymes of DNA and RNA', 'What does {} do?', 'Which enzyme does this: {}?', `
helicase ~ it unwinds the DNA double helix
DNA ligase ~ it joins DNA fragments
DNA-dependent DNA polymerase ~ it adds deoxyribonucleotides in the 5' to 3' direction
RNA polymerase ~ it copies DNA into RNA
reverse transcriptase ~ it makes DNA from RNA`),
  tbl('Molecular Basis of Inheritance', 'Codons', 'The codon {} stands for:', 'Which codon stands for {}?', `
AUG ~ methionine, and it also starts translation
UAA ~ stop
UUU ~ phenylalanine
UGG ~ tryptophan
GAG ~ glutamic acid
GUG ~ valine
GGG ~ glycine`),
  tbl('Molecular Basis of Inheritance', 'RNA polymerases', '{} makes:', 'Which enzyme makes {}?', `
RNA polymerase I ~ 28S, 18S and 5.8S rRNA
RNA polymerase II ~ hnRNA, the precursor of mRNA
RNA polymerase III ~ tRNA, 5S rRNA and snRNA
The single bacterial RNA polymerase ~ all types of RNA in the cell`),
  tbl('Molecular Basis of Inheritance', 'The lac operon', 'In the lac operon, {} is linked with:', 'In the lac operon, which part is linked with {}?', `
the i gene ~ the repressor
the z gene ~ beta-galactosidase
the y gene ~ permease
the a gene ~ transacetylase
lactose ~ the inducer`),
  tbl('Microbes in Human Welfare', 'Products from microbes', 'The product obtained from {} is:', 'Which microbe gives this product: {}?', `
Aspergillus niger ~ citric acid
Acetobacter aceti ~ acetic acid
Clostridium butylicum ~ butyric acid
Lactobacillus ~ lactic acid
Trichoderma polysporum ~ cyclosporin A
Monascus purpureus ~ statins
Streptococcus ~ streptokinase
Propionibacterium sharmanii ~ the large holes in Swiss cheese`),
  tbl('Microbes in Human Welfare', 'Biofertilisers and biocontrol', 'The use of {} is:', 'Which organism has this use: {}?', `
Rhizobium ~ fixing nitrogen inside legume root nodules
Azotobacter ~ fixing nitrogen while living free in the soil
Glomus ~ taking up phosphorus as mycorrhiza
Bacillus thuringiensis ~ killing insect caterpillars with a toxin
the ladybird ~ controlling aphids
the dragonfly ~ controlling mosquitoes`),
  tbl('Organisms and Populations', 'Examples of interactions', 'The interaction shown by {} is:', '', `
an orchid on a mango branch ~ commensalism
the fungus and alga of a lichen ~ mutualism
a fig tree and its wasp ~ mutualism
Cuscuta growing on a hedge ~ parasitism
a cuckoo laying eggs in a crow's nest ~ parasitism
two barnacle species on the same rocky coast ~ competition
a tiger and a deer ~ predation
Penicillium stopping the growth of bacteria ~ amensalism`),
  tbl('Organisms and Populations', 'Signs of interactions', 'The effect on the two species in {} is shown as:', 'Which interaction is shown as {}?', `
mutualism ~ (+, +)
competition ~ (−, −)
parasitism ~ (+, −)
commensalism ~ (+, 0)
amensalism ~ (−, 0)`),
  tbl('Ecosystem', 'Steps of decomposition', 'In decomposition, {} means:', 'Which step of decomposition is this: {}?', `
fragmentation ~ detritivores break detritus into small pieces
leaching ~ soluble nutrients move down into the soil
catabolism ~ microbial enzymes break detritus into simpler substances
humification ~ a dark, slowly changing substance builds up
mineralisation ~ inorganic nutrients are released from humus`),
  tbl('Ecosystem', 'Terms of productivity', 'In an ecosystem, {} means:', 'Which term means this: {}?', `
gross primary productivity ~ the rate of making organic matter in photosynthesis
net primary productivity ~ gross primary productivity minus respiration loss
secondary productivity ~ the rate of making new organic matter by consumers
standing crop ~ the mass of living material at a trophic level at a given time
standing state ~ the amount of nutrients in the soil at a given time`),
  tbl('Biodiversity and Conservation', 'Extinct animals', 'The {} became extinct in:', 'Which extinct animal lived in {}?', `
dodo ~ Mauritius
quagga ~ Africa
thylacine ~ Australia
Steller's sea cow ~ Russia`),
  tbl('Biodiversity and Conservation', 'Causes of loss', '{} is an example of:', 'Which is an example of {}?', `
Clearing the Amazon rainforest ~ habitat loss and fragmentation
The Nile perch in Lake Victoria ~ alien species invasion
The end of Steller's sea cow ~ over-exploitation
A host fish dying out with its own parasites ~ co-extinction`),
  tbl('Biodiversity and Conservation', 'Sacred groves', 'According to NCERT, the sacred groves of {} are in:', 'According to NCERT, which sacred groves are in {}?', `
the Khasi and Jaintia Hills ~ Meghalaya
the Aravalli Hills ~ Rajasthan
the Western Ghats ~ Karnataka and Maharashtra
Sarguja, Chanda and Bastar ~ Madhya Pradesh`),
];
