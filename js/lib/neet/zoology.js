// NEET Biology, Zoology half: fact tables written from the NCERT Class 11 and 12 topics.
// Drafts written with AI help. A teacher has not checked them yet.
import { tbl } from './table.js';

export const ZOOLOGY = [
  tbl('Animal Kingdom', 'Special features of phyla', 'A special feature of {} is:', 'Which phylum has this special feature: {}?', `
Porifera ~ a water canal system lined by collar cells
Cnidaria ~ stinging cells called cnidoblasts
Ctenophora ~ eight rows of ciliated comb plates
Platyhelminthes ~ a flat body with flame cells
Arthropoda ~ jointed appendages with a chitinous covering
Mollusca ~ a mantle, and a radula for feeding
Echinodermata ~ a water vascular system`),
  tbl('Animal Kingdom', 'Phyla and examples', '{} belongs to the phylum:', 'Which animal belongs to the phylum {}?', `
Sycon ~ Porifera
Physalia ~ Cnidaria
Pleurobrachia ~ Ctenophora
Taenia ~ Platyhelminthes
Ascaris ~ Aschelminthes
Nereis ~ Annelida
Limulus ~ Arthropoda
Pila ~ Mollusca
Asterias ~ Echinodermata
Balanoglossus ~ Hemichordata`),
  tbl('Animal Kingdom', 'Common names of cnidarians', 'The common name of {} is:', 'Which animal is called the {}?', `
Physalia ~ Portuguese man-of-war
Adamsia ~ sea anemone
Pennatula ~ sea pen
Gorgonia ~ sea fan
Meandrina ~ brain coral`),
  tbl('Animal Kingdom', 'Common names of molluscs', 'The common name of {} is:', 'Which mollusc is called the {}?', `
Pila ~ apple snail
Pinctada ~ pearl oyster
Sepia ~ cuttlefish
Loligo ~ squid
Octopus ~ devil fish
Aplysia ~ sea hare
Dentalium ~ tusk shell
Chaetopleura ~ chiton`),
  tbl('Animal Kingdom', 'Common names of echinoderms', 'The common name of {} is:', 'Which echinoderm is called the {}?', `
Asterias ~ star fish
Echinus ~ sea urchin
Antedon ~ sea lily
Cucumaria ~ sea cucumber
Ophiura ~ brittle star`),
  tbl('Animal Kingdom', 'Classes of vertebrates', '{} belongs to the class:', '', `
Petromyzon ~ Cyclostomata
Scoliodon ~ Chondrichthyes
Pristis ~ Chondrichthyes
Trygon ~ Chondrichthyes
Labeo ~ Osteichthyes
Hippocampus ~ Osteichthyes
Ichthyophis ~ Amphibia
Salamandra ~ Amphibia
Chelone ~ Reptilia
Naja ~ Reptilia
Pavo ~ Aves
Struthio ~ Aves
Pteropus ~ Mammalia
Balaenoptera ~ Mammalia
Ornithorhynchus ~ Mammalia`),
  tbl('Animal Kingdom', 'Excretory organs', 'The excretory organs of {} are:', 'Which animals excrete through {}?', `
flatworms ~ flame cells
earthworms ~ nephridia
cockroaches ~ Malpighian tubules
prawns ~ green glands
frogs ~ kidneys`),
  tbl('Structural Organisation in Animals', 'The frog', 'In a frog, what is the role of {}?', 'In a frog, which part has this role: {}?', `
the nictitating membrane ~ protecting the eye in water
the tympanum ~ receiving sound
the vocal sacs of the male ~ making the croaking louder
the cloaca ~ passing out faeces, urine and gametes
the webbed feet ~ helping in swimming
the moist skin ~ exchange of gases and absorbing water`),
  tbl('Structural Organisation in Animals', 'Epithelial tissue', 'Where is {} found?', 'Which epithelium is found in {}?', `
squamous epithelium ~ the walls of blood vessels and the air sacs of lungs
cuboidal epithelium ~ the ducts of glands and the tubes of nephrons
columnar epithelium ~ the lining of the stomach and intestine
ciliated epithelium ~ the bronchioles and fallopian tubes
compound epithelium ~ the dry skin and the lining of the mouth`),
  tbl('Biomolecules', 'Proteins at work', 'The work of {} is:', 'Which protein does this work: {}?', `
collagen ~ forming the intercellular ground substance
trypsin ~ digesting proteins as an enzyme
insulin ~ acting as a hormone
an antibody ~ fighting infectious agents
GLUT-4 ~ letting glucose enter cells`),
  tbl('Biomolecules', 'Classes of enzymes', 'What do {} catalyse?', 'Which class of enzymes catalyses this: {}?', `
oxidoreductases ~ oxidation and reduction between two substrates
transferases ~ moving a group from one substrate to another
hydrolases ~ breaking bonds by adding water
lyases ~ removing groups without water, leaving double bonds
isomerases ~ changing one isomer into another
ligases ~ joining two compounds together`),
  tbl('Biomolecules', 'Structure of proteins', 'The {} structure of a protein is:', 'Which level of protein structure is {}?', `
primary ~ the order of its amino acids
secondary ~ the folding of the chain into a helix or a sheet
tertiary ~ the overall three-dimensional folding of one chain
quaternary ~ the arrangement of two or more chains together`),
  tbl('Biomolecules', 'Bonds in biomolecules', 'The bond that joins the units of {} is the:', 'Which molecule has units joined by the {}?', `
a protein ~ peptide bond
a polysaccharide ~ glycosidic bond
a nucleic acid ~ phosphodiester bond
a triglyceride ~ ester bond`),
  tbl('Biomolecules', 'Secondary metabolites', '{} is grouped among the:', 'Which substance is grouped among the {}?', `
Morphine ~ alkaloids
Concanavalin A ~ lectins
Ricin ~ toxins
Vinblastin ~ drugs
Carotene ~ pigments
Rubber ~ polymeric substances`),
  tbl('Breathing and Exchange of Gases', 'Lung volumes', 'In a healthy adult, the {} is about:', 'Which lung volume is about {}?', `
tidal volume ~ 500 mL
inspiratory reserve volume ~ 2500 to 3000 mL
expiratory reserve volume ~ 1000 to 1100 mL
residual volume ~ 1100 to 1200 mL`),
  tbl('Breathing and Exchange of Gases', 'Partial pressure of oxygen', 'The partial pressure of oxygen in {} is about:', 'Where is the partial pressure of oxygen about {}?', `
atmospheric air ~ 159 mm Hg
the alveoli ~ 104 mm Hg
oxygenated blood ~ 95 mm Hg
deoxygenated blood ~ 40 mm Hg`),
  tbl('Breathing and Exchange of Gases', 'Transport of gases', 'The share of {} is about:', 'What has a share of about {}?', `
carbon dioxide carried as bicarbonate ~ 70 per cent
carbon dioxide carried by haemoglobin ~ 20 to 25 per cent
carbon dioxide dissolved in plasma ~ 7 per cent
oxygen carried by red blood cells ~ 97 per cent
oxygen dissolved in plasma ~ 3 per cent`),
  tbl('Breathing and Exchange of Gases', 'Respiratory organs', '{} mainly exchange gases through:', 'Which animals mainly exchange gases through {}?', `
Insects ~ a network of tracheal tubes
Fishes ~ gills
Earthworms ~ a moist cuticle
Mammals ~ lungs only`),
  tbl('Breathing and Exchange of Gases', 'Disorders of breathing', 'What happens in {}?', 'In which disorder does this happen: {}?', `
asthma ~ the bronchi are inflamed, which causes wheezing
emphysema ~ the walls of the alveoli are damaged, often by smoking
silicosis ~ long exposure to dust causes fibrosis of the lungs
pneumonia ~ an infection fills the alveoli with fluid`),
  tbl('Body Fluids and Circulation', 'Share of white blood cells', 'Among white blood cells, the share of {} is about:', 'Which white blood cells make up about {} of the total?', `
neutrophils ~ 60 to 65 per cent
lymphocytes ~ 20 to 25 per cent
monocytes ~ 6 to 8 per cent
eosinophils ~ 2 to 3 per cent
basophils ~ 0.5 to 1 per cent`),
  tbl('Body Fluids and Circulation', 'Work of blood cells', 'The main work of {} is:', 'Which blood cells do this work: {}?', `
neutrophils ~ destroying germs by phagocytosis
eosinophils ~ taking part in allergic reactions
basophils ~ releasing histamine, serotonin and heparin
lymphocytes ~ immune responses by B and T cells
platelets ~ helping blood to clot
erythrocytes ~ carrying oxygen`),
  tbl('Body Fluids and Circulation', 'ABO blood groups', 'In a person with blood group {}, the plasma has:', 'Which blood group has {} in the plasma?', `
A ~ anti-B antibodies only
B ~ anti-A antibodies only
AB ~ neither anti-A nor anti-B antibodies
O ~ both anti-A and anti-B antibodies`),
  tbl('Body Fluids and Circulation', 'Parts of the heart', 'What is true of {}?', 'Which part of the heart fits this: {}?', `
the sino-atrial node ~ it starts the heartbeat as the pacemaker
the tricuspid valve ~ it lies between the right atrium and right ventricle
the bicuspid valve ~ it lies between the left atrium and left ventricle
the semilunar valves ~ they guard the openings into the aorta and pulmonary artery`),
  tbl('Body Fluids and Circulation', 'ECG and heart sounds', '{} is linked with:', 'Which of these is linked with {}?', `
The P wave ~ depolarisation of the atria
The QRS complex ~ depolarisation of the ventricles
The T wave ~ repolarisation of the ventricles
The first heart sound (lub) ~ closing of the tricuspid and bicuspid valves
The second heart sound (dub) ~ closing of the semilunar valves`),
  tbl('Body Fluids and Circulation', 'Disorders of circulation', 'In {}:', 'Which condition is this: {}?', `
hypertension ~ blood pressure stays at 140/90 or more
coronary artery disease ~ deposits make the arteries of the heart narrow
angina ~ chest pain comes when heart muscle gets too little oxygen
heart failure ~ the heart does not pump enough blood for the body
cardiac arrest ~ the heart stops beating`),
  tbl('Body Fluids and Circulation', 'Proteins of blood', 'The main work of {} is:', 'Which blood protein does this work: {}?', `
fibrinogen ~ clotting of blood
globulins ~ defence of the body
albumins ~ keeping the osmotic balance
haemoglobin ~ carrying oxygen`),
  tbl('Excretory Products and their Elimination', 'Parts of the nephron', 'What happens in the {}?', 'In which part of the nephron does this happen: {}?', `
glomerulus ~ blood is filtered under pressure
proximal convoluted tubule ~ most of the water, glucose and salts are taken back
descending limb of Henle's loop ~ water leaves but salts hardly pass
ascending limb of Henle's loop ~ salts leave but water cannot pass
collecting duct ~ much water is taken back to make concentrated urine`),
  tbl('Excretory Products and their Elimination', 'Disorders of excretion', '{} means:', 'Which condition is this: {}?', `
Uremia ~ urea collects in the blood
Renal calculi ~ stones of salts form in the kidney
Glomerulonephritis ~ the glomeruli are inflamed
Glycosuria ~ glucose is present in urine
Ketonuria ~ ketone bodies are present in urine`),
  tbl('Excretory Products and their Elimination', 'Control of the kidney', 'What does {} do?', 'Which substance does this: {}?', `
antidiuretic hormone ~ it helps the later tubules take back water
aldosterone ~ it makes the distal tubules take back sodium ions and water
renin ~ it changes angiotensinogen into angiotensin I
atrial natriuretic factor ~ it widens blood vessels and checks the renin system`),
  tbl('Locomotion and Movement', 'Parts of a muscle', 'What is the role of {}?', 'Which part of muscle has this role: {}?', `
actin ~ forming the thin filaments
myosin ~ forming the thick filaments with cross arms
troponin ~ binding calcium ions on the thin filament
the sarcoplasmic reticulum ~ storing calcium ions
myoglobin ~ storing oxygen in red muscle fibres`),
  tbl('Locomotion and Movement', 'Number of bones', 'In an adult human, the number of bones in {} is:', 'Which part of the adult skeleton has {} bones?', `
the cranium ~ 8
the face ~ 14
the vertebral column ~ 26
the ribs ~ 24
each limb ~ 30
the ear ossicles of both ears ~ 6`),
  tbl('Locomotion and Movement', 'Types of joints', 'The joint {} is a:', 'Which joint is a {}?', `
between the humerus and the pectoral girdle ~ ball and socket joint
of the knee ~ hinge joint
between the atlas and the axis ~ pivot joint
between the carpals ~ gliding joint
between the carpal and metacarpal of the thumb ~ saddle joint
between the flat bones of the skull ~ fibrous joint
between two vertebrae next to each other ~ cartilaginous joint`),
  tbl('Locomotion and Movement', 'Disorders of muscles and bones', 'The cause or sign of {} is:', 'Which disorder is this: {}?', `
myasthenia gravis ~ an autoimmune attack on the neuromuscular junction
muscular dystrophy ~ a genetic, slow loss of skeletal muscle
tetany ~ muscle spasms due to low calcium in body fluid
osteoporosis ~ lower bone mass, common with less oestrogen
gout ~ joint swelling due to uric acid crystals`),
  tbl('Neural Control and Coordination', 'Parts of the brain', 'The {} controls:', 'Which part of the brain controls {}?', `
cerebellum ~ balance and posture
medulla ~ breathing, heart reflexes and gastric secretion
hypothalamus ~ body temperature, hunger and thirst
cerebral association areas ~ memory, communication and linking of senses`),
  tbl('Neural Control and Coordination', 'Parts of a neuron', 'What is true of {}?', 'Which part of a neuron fits this: {}?', `
dendrites ~ they carry impulses towards the cell body
the axon ~ it carries impulses away from the cell body
Schwann cells ~ they form the myelin sheath of peripheral nerves
nodes of Ranvier ~ they are the gaps between two myelin sheaths
synaptic knobs ~ they hold vesicles with neurotransmitters
Nissl granules ~ they are the granular bodies of the cell body and dendrites`),
  tbl('Chemical Coordination and Integration', 'Glands and hormones', 'The hormone made by the {} is:', 'Which gland or cells make {}?', `
pineal gland ~ melatonin
thymus ~ thymosins
alpha cells of the pancreas ~ glucagon
beta cells of the pancreas ~ insulin
adrenal medulla ~ adrenaline
thyroid follicles ~ thyroxine
corpus luteum ~ progesterone
Leydig cells ~ androgens`),
  tbl('Chemical Coordination and Integration', 'Hormonal disorders', 'The cause of {} is:', 'Which disorder has this cause: {}?', `
Addison's disease ~ too little hormone from the adrenal cortex
cretinism ~ too little thyroid hormone during pregnancy
Graves' disease ~ too much thyroid hormone
diabetes mellitus ~ too little insulin or poor response to it
diabetes insipidus ~ too little antidiuretic hormone
acromegaly ~ too much growth hormone in adults`),
  tbl('Chemical Coordination and Integration', 'Hormones of other organs', 'The action of {} is:', 'Which hormone has this action: {}?', `
erythropoietin ~ starting the making of red blood cells
gastrin ~ secretion of hydrochloric acid and pepsinogen
secretin ~ secretion of water and bicarbonate from the pancreas
cholecystokinin ~ release of pancreatic enzymes and bile
gastric inhibitory peptide ~ slowing gastric secretion and movement
atrial natriuretic factor ~ lowering of blood pressure`),
  tbl('Chemical Coordination and Integration', 'Pituitary hormones', 'The action of {} is:', 'Which pituitary hormone has this action: {}?', `
TSH ~ making the thyroid release its hormones
ACTH ~ making the adrenal cortex release glucocorticoids
LH ~ causing ovulation in females
prolactin ~ growth of mammary glands and making of milk
oxytocin ~ strong contraction of the uterus at birth
MSH ~ control of skin pigment through melanocytes`),
  tbl('Human Reproduction', 'Male reproductive system', 'What is the role of {}?', 'Which part has this role: {}?', `
Sertoli cells ~ feeding the germ cells
Leydig cells ~ secreting androgens
the epididymis ~ storing sperms while they mature
the acrosome ~ holding enzymes that help in fertilisation
the middle piece of a sperm ~ giving energy from its mitochondria
the scrotum ~ keeping the testes cooler than the body`),
  tbl('Human Reproduction', 'Female reproductive system', 'What is true of {}?', 'Which part fits this: {}?', `
the fimbriae ~ they collect the ovum after ovulation
the ampulla of the fallopian tube ~ it is the usual place of fertilisation
the endometrium ~ it changes in every menstrual cycle
the myometrium ~ it contracts strongly at birth
the zona pellucida ~ it is the layer around the ovum that blocks extra sperms`),
  tbl('Human Reproduction', 'The menstrual cycle', 'In the {} phase:', 'In which phase does this happen: {}?', `
menstrual ~ the lining of the uterus breaks down
follicular ~ follicles grow and the lining of the uterus is built again
ovulatory ~ an LH surge causes release of the ovum
luteal ~ the corpus luteum secretes much progesterone`),
  tbl('Human Reproduction', 'Early embryo', 'What is true of {}?', 'Which of these fits this: {}?', `
the morula ~ it has 8 to 16 blastomeres
the blastocyst ~ it gets implanted in the uterus
the trophoblast ~ it is the outer layer that attaches to the endometrium
the inner cell mass ~ it develops into the embryo
chorionic villi ~ they are finger-like growths that help form the placenta`),
  tbl('Human Reproduction', 'Growth of the foetus', 'By about what time does this appear: {}?', 'What appears by about {}?', `
the heart ~ the end of the first month
limbs and digits ~ the end of the second month
most major organ systems ~ the end of 12 weeks
first movements and hair on the head ~ the fifth month
fine body hair, separate eyelids and eyelashes ~ the end of 24 weeks`),
  tbl('Reproductive Health', 'Methods of contraception', '{} works as or is:', 'Which method is {}?', `
CuT ~ a copper-releasing intrauterine device
LNG-20 ~ a hormone-releasing intrauterine device
Lippes loop ~ a non-medicated intrauterine device
Saheli ~ a non-steroidal oral pill
A condom ~ a barrier method
Vasectomy ~ a surgical method for males
Tubectomy ~ a surgical method for females`),
  tbl('Reproductive Health', 'Assisted reproduction', 'In {}:', 'Which method is this: {}?', `
ZIFT ~ a zygote or early embryo is placed in the fallopian tube
IUT ~ an embryo with more than 8 blastomeres is placed in the uterus
GIFT ~ a donor's ovum is placed in the fallopian tube
ICSI ~ a sperm is injected directly into the ovum
IUI ~ semen is placed in the uterus`),
  tbl('Evolution', 'Scientists and ideas', 'What is the work of {} known for?', 'Whose work is known for {}?', `
Oparin and Haldane ~ the idea of chemical evolution of life
S. L. Miller ~ making amino acids from gases with an electric discharge
Louis Pasteur ~ showing that life comes only from life
Lamarck ~ the idea of use and disuse of organs
Hugo de Vries ~ the mutation theory
Alfred Wallace ~ reaching ideas like Darwin's in the Malay Archipelago`),
  tbl('Evolution', 'Human evolution', '{} is described as:', 'Which human ancestor is described as {}?', `
Dryopithecus ~ more ape-like
Ramapithecus ~ more man-like
Homo habilis ~ having a brain of about 650 to 800 cc
Homo erectus ~ having a brain of about 900 cc
Neanderthal man ~ having a brain of about 1400 cc and burying the dead`),
  tbl('Evolution', 'Forces of evolution', '{} means:', 'Which term means this: {}?', `
Gene flow ~ genes move between populations by migration
Genetic drift ~ allele frequencies change by chance
The founder effect ~ a small drifted group starts a new population
Stabilising selection ~ more individuals get the mean value of a trait
Directional selection ~ the peak moves towards one end
Disruptive selection ~ two peaks form at the two ends`),
  tbl('Human Health and Diseases', 'Diseases and pathogens', '{} is caused by:', 'Which disease is caused by {}?', `
Typhoid ~ Salmonella typhi
Pneumonia ~ Streptococcus pneumoniae
The common cold ~ rhinoviruses
Malaria ~ Plasmodium
Amoebiasis ~ Entamoeba histolytica
Filariasis ~ Wuchereria
Ringworm ~ Microsporum
Ascariasis ~ Ascaris`),
  tbl('Human Health and Diseases', 'Barriers of innate immunity', '{} is an example of a:', '', `
Skin ~ physical barrier
Mucus of the respiratory tract ~ physical barrier
Acid in the stomach ~ physiological barrier
Tears in the eyes ~ physiological barrier
The neutrophil ~ cellular barrier
The natural killer cell ~ cellular barrier
Interferon ~ cytokine barrier`),
  tbl('Human Health and Diseases', 'Antibodies', 'The antibody {} is known for:', 'Which antibody is known for {}?', `
IgA ~ being plentiful in the first milk (colostrum)
IgE ~ its role in allergy
IgG ~ crossing the placenta to the foetus
IgM ~ being the first one made in a primary response`),
  tbl('Human Health and Diseases', 'Sources of drugs', '{} is obtained from:', 'Which drug is obtained from {}?', `
Morphine ~ Papaver somniferum
Cocaine ~ Erythroxylum coca
Charas ~ Cannabis sativa
Nicotine ~ tobacco`),
  tbl('Human Health and Diseases', 'Lymphoid organs', 'What is the role of the {}?', 'Which lymphoid organ has this role: {}?', `
bone marrow ~ making all blood cells, including lymphocytes
thymus ~ maturing T-lymphocytes
spleen ~ filtering blood and trapping blood-borne microbes
lymph nodes ~ trapping microbes from lymph`),
  tbl('Biotechnology: Principles and Processes', 'Enzymes used', 'What is the use of {}?', 'Which enzyme has this use: {}?', `
a restriction endonuclease ~ cutting DNA at a specific sequence inside it
an exonuclease ~ removing nucleotides from the ends of DNA
DNA ligase ~ joining DNA pieces with sticky ends
Taq polymerase ~ extending primers at high temperature in PCR`),
  tbl('Biotechnology: Principles and Processes', 'Breaking open cells', '{} is used to break down:', 'Which enzyme is used to break down {}?', `
Lysozyme ~ the wall of bacteria
Cellulase ~ the wall of plant cells
Chitinase ~ the wall of fungi
Ribonuclease ~ RNA
Protease ~ proteins`),
  tbl('Biotechnology: Principles and Processes', 'The vector pBR322', 'In pBR322, {} is:', 'In pBR322, which part is {}?', `
ori ~ the place where replication starts
rop ~ the gene for proteins used in replication of the plasmid
ampR ~ an antibiotic resistance gene used as a selectable marker
the EcoRI site ~ a place where a restriction enzyme can cut`),
  tbl('Biotechnology: Principles and Processes', 'Methods', '{} is used for:', 'Which method is used for {}?', `
Gel electrophoresis ~ separating DNA fragments by size
Elution ~ taking separated DNA out of the gel piece
PCR ~ making many copies of a gene
Micro-injection ~ putting DNA straight into the nucleus of an animal cell
Biolistics ~ shooting DNA-coated gold or tungsten into plant cells
Downstream processing ~ separating and purifying the product`),
  tbl('Biotechnology and its Applications', 'Uses of biotechnology', '{} is linked with:', 'What is linked with {}?', `
The gene cryIAc ~ control of cotton bollworms
The gene cryIAb ~ control of the corn borer
RNA interference ~ protecting tobacco roots from a nematode
Adenosine deaminase deficiency ~ the first clinical gene therapy
The transgenic cow Rosie ~ human protein-enriched milk
Alpha-1-antitrypsin ~ treating emphysema
The company Eli Lilly ~ human insulin from E. coli`),
];
