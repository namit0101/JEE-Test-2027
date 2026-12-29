import { r, ch, unit, course, source } from './make.js';
export default course({
  subject: 'biology', class_level: 12, total: 70, source: source('SecPart2/Biology_SecP2_2026-27.pdf'),
  marks: [['Unit VI: Reproduction', 16], ['Unit VII: Genetics and Evolution', 20], ['Unit VIII: Biology and Human Welfare', 12], ['Unit IX: Biotechnology and its Applications', 12], ['Unit X: Ecology and Environment', 10]],
  formative: ['Environmental Issues'],
  units: [
    unit('Reproduction',
      ch('Sexual Reproduction in Flowering Plants', r`flower structure; male and female gametophytes; pollination; pollen-pistil interaction; double fertilisation; endosperm, embryo, seed and fruit; apomixis, parthenocarpy, polyembryony`, r`
The anther makes pollen. A pollen grain has a tough outer wall of sporopollenin.
The usual embryo sac has 7 cells and 8 nuclei: egg, two synergids, three antipodals and a central cell with two polar nuclei.
Pollination: within the same flower (autogamy), another flower of the same plant (geitonogamy) or another plant (xenogamy).
Plants avoid selfing by ripening at different times, self-incompatibility or separate male and female flowers.
Double fertilisation is found only in flowering plants. One male gamete joins the egg, the other joins the polar nuclei.
The endosperm feeds the embryo. The ovule becomes the seed and the ovary the fruit.
Apomixis makes seeds without fertilisation. Parthenocarpy makes fruit without fertilisation, as in banana.`, r`
Zygote :: $n+n=2n$
Endosperm :: $n+n+n=3n$`),
      ch('Human Reproduction', r`male and female systems; testis and ovary; gamete formation; menstrual cycle; fertilisation to implantation; pregnancy, birth and lactation`, r`
Sperm form in the seminiferous tubules. Leydig cells make testosterone; Sertoli cells feed the sperm.
One primary spermatocyte gives four sperm. One primary oocyte gives one egg and small polar bodies.
The menstrual cycle is about 28 days: menstrual, follicular, ovulation (about day 14) and luteal phases.
A surge of LH causes ovulation. The corpus luteum makes progesterone, which maintains the uterus lining.
Fertilisation happens in the ampulla of the fallopian tube. Cleavage gives a morula, then a blastocyst, which implants.
The placenta exchanges food, gases and waste, and makes hormones such as hCG.
Birth is started by signals from the baby and placenta, and oxytocin. The first milk, colostrum, is rich in antibodies.`),
      ch('Reproductive Health', r`need for reproductive health; prevention of STDs; contraception and MTP; amniocentesis; infertility and assisted methods`, r`
Reproductive health means physical, emotional, social and behavioural well-being in all matters of reproduction.
Contraceptive methods: natural, barrier, intra-uterine devices, pills, injections or implants, and surgery (vasectomy, tubectomy).
Condoms also protect against sexually transmitted diseases.
Many STDs can be cured if treated early. Hepatitis B, genital herpes and HIV are not fully curable.
Amniocentesis tests the fluid around the foetus for genetic disorders. Using it to find the sex of the baby is illegal in India.
Assisted methods: IVF with embryo transfer, ZIFT (early embryo into the tube), GIFT (egg into the tube), ICSI (sperm injected into an egg).`)),
    unit('Genetics and Evolution',
      ch('Principles of Inheritance and Variation', r`Mendelian inheritance; incomplete dominance, co-dominance, multiple alleles; pleiotropy; polygenic traits; chromosome theory; sex determination; linkage; genetic disorders`, r`
Law of segregation: the two alleles of a pair separate when gametes form.
Law of independent assortment: genes for different traits separate independently, if they are not linked.
A test cross with a recessive parent shows whether a dominant plant is pure.
Incomplete dominance gives an in-between form (pink snapdragon). Co-dominance shows both (AB blood group).
Pleiotropy: one gene affects many traits. Polygenic: many genes affect one trait, such as skin colour.
Linked genes on one chromosome tend to be inherited together. Crossing over separates some.
Haemophilia and colour blindness are X-linked recessive, so they are more common in males. Thalassaemia is autosomal recessive.
Down's syndrome: extra chromosome 21. Turner's: 45, X0. Klinefelter's: 47, XXY.`, r`
Monohybrid F2: appearance, genes :: $3:1,\quad 1:2:1$
Dihybrid F2 :: $9:3:3:1$
Incomplete dominance F2 :: $1:2:1$`),
      ch('Molecular Basis of Inheritance', r`search for genetic material; structure of DNA and RNA; packaging; replication; transcription; genetic code; translation; lac operon; genome projects; DNA fingerprinting`, r`
Griffith, then Avery and team, and finally Hershey and Chase showed that DNA is the genetic material.
DNA is a double helix with strands in opposite directions. A pairs with T, G pairs with C.
DNA wraps around eight histone proteins to form a nucleosome.
Replication is semi-conservative, as Meselson and Stahl showed. One strand is copied continuously, the other in Okazaki fragments.
Transcription makes RNA from the template strand. In eukaryotes introns are then removed (splicing), and a cap and tail are added.
The genetic code is in triplets, is nearly universal, and is degenerate. AUG starts; UAA, UAG and UGA stop.
Lac operon: lactose removes the repressor, so the genes switch on.
DNA fingerprinting compares repeated sequences (VNTRs) that differ between people.`, r`
Chargaff's rule :: $[A]=[T],\ [G]=[C]$
Central dogma :: $\mathrm{DNA\rightarrow RNA\rightarrow protein}$
Distance between base pairs :: $0.34\ \mathrm{nm}$`),
      ch('Evolution', r`origin of life; evidence; Darwin and the modern theory; variation and natural selection; gene flow and drift; Hardy-Weinberg principle; adaptive radiation; human evolution`, r`
Miller made amino acids from simple gases, which supports the chemical origin of life.
Homologous organs have the same structure but different uses (divergent evolution). Analogous organs have the same use but different structure (convergent evolution).
Fossils, embryos, body structure and molecules all give evidence of evolution.
Darwin: organisms vary, and those better suited leave more young. This is natural selection.
Selection can be stabilising (favours the middle), directional (one end) or disruptive (both ends).
Hardy-Weinberg: allele frequencies stay constant unless there is mutation, selection, gene flow, drift or non-random mating.
Adaptive radiation: one ancestor gives many forms, such as Darwin's finches.
Human line in simple order: Australopithecus, Homo habilis, Homo erectus, Neanderthals (a side branch), Homo sapiens.`, r`
Hardy-Weinberg :: $p^2+2pq+q^2=1,\quad p+q=1$`)),
    unit('Biology and Human Welfare',
      ch('Human Health and Diseases', r`pathogens and common diseases; immunity and vaccines; cancer; HIV and AIDS; drug and alcohol abuse`, r`
Typhoid and pneumonia are caused mainly by bacteria; the common cold, dengue and chikungunya by viruses; malaria by Plasmodium, a protozoan.
Female Anopheles mosquitoes spread malaria; Aedes spread dengue and chikungunya; Culex can spread filariasis.
Innate immunity is present from birth and general. Acquired immunity is specific and has memory.
B cells make antibodies; T cells help them and kill infected cells.
Active immunity: the body makes its own antibodies (vaccine). Passive: ready-made antibodies are given.
Cancer cells divide without control. Malignant tumours spread to other parts (metastasis).
HIV attacks helper T cells. It spreads through unsafe sex, infected blood, shared needles, and from mother to baby. ELISA is a common test.
Drugs and alcohol cause dependence and harm the brain and liver. Early help from family, teachers and counsellors matters.`),
      ch('Microbes in Human Welfare', r`microbes in food, industry, sewage treatment and energy; biocontrol and biofertilisers; antibiotics and their wise use`, r`
Lactic acid bacteria turn milk into curd and add vitamin B₁₂. Yeast makes bread rise and makes alcohol.
Penicillin, the first antibiotic, came from the fungus Penicillium. Fleming discovered it by chance.
Other products: citric acid from Aspergillus niger, cyclosporin A from Trichoderma, statins from Monascus.
Sewage: primary treatment is physical, secondary is biological. Microbes lower the BOD, which measures organic pollution.
Methanogens make biogas, mostly methane, from dung and sludge.
Biocontrol uses living things against pests, such as Bacillus thuringiensis and ladybirds.
Rhizobium, Azotobacter, cyanobacteria and mycorrhiza act as biofertilisers.
Using antibiotics without need makes bacteria resistant. Take them only on a doctor's advice, and as advised.`)),
    unit('Biotechnology and its Applications',
      ch('Biotechnology: Principles and Processes', r`genetic engineering (recombinant DNA technology)`, r`
Two main ideas: changing genetic material, and keeping a sterile process to grow only the wanted cells.
Restriction enzymes cut DNA at specific palindromic sequences, often leaving sticky ends. DNA ligase joins pieces.
Gel electrophoresis separates DNA by size. DNA is negative, so it moves to the positive end, and small pieces go further.
A cloning vector needs an origin of replication, a selectable marker and cloning sites. pBR322 is an example.
Insertional inactivation, such as blue-white selection, shows which cells have the new DNA.
PCR copies DNA in three steps: denaturation, annealing, extension. Taq polymerase survives the heat.
Bioreactors grow cells in large volumes. Separating and purifying the product is downstream processing.`, r`
Copies after n cycles of PCR (from one molecule) :: $2^n$
EcoRI recognises :: 5′–GAATTC–3′`),
      ch('Biotechnology and its Applications', r`human insulin and vaccines; stem cells; gene therapy; Bt crops; transgenic animals; biosafety, biopiracy and patents`, r`
Bt crops carry a gene from Bacillus thuringiensis. The toxin becomes active in the alkaline gut of the insect and kills it.
RNA interference protects tobacco roots from a nematode by silencing its gene.
Human insulin was made by Eli Lilly in 1983: chains A and B were made in E. coli and then joined.
Gene therapy adds a working gene. The first case, in 1990, treated ADA deficiency.
Stem cells can divide and turn into other cell types, so they may repair tissues.
PCR and ELISA help find diseases early.
Transgenic animals help study diseases, make useful proteins and test vaccine safety.
In India the GEAC looks at the safety of GM organisms. Biopiracy is using biological resources or traditional knowledge without permission or payment.`)),
    unit('Ecology and Environment',
      ch('Organisms and Populations', r`population interactions; population attributes: growth, birth and death rate, age distribution`, r`
A population is a group of one species living in one area. It has a birth rate, death rate, sex ratio and age distribution.
Age pyramids can be expanding, stable or declining.
Density rises with births and immigration, and falls with deaths and emigration.
With unlimited resources growth is exponential (J-shaped). With limited resources it is logistic (S-shaped) and levels off at the carrying capacity K.
Interactions: mutualism (+/+), competition (−/−), predation and parasitism (+/−), commensalism (+/0), amensalism (−/0).
Gause: two species competing for the same limited resource cannot live together for ever.
Examples: lichens and fig-wasp for mutualism, Cuscuta for parasitism.`, r`
Change in density :: $N_{t+1}=N_t+[(B+I)-(D+E)]$
Exponential growth :: $\frac{dN}{dt}=rN,\quad N_t=N_0e^{rt}$
Logistic growth :: $\frac{dN}{dt}=rN\left(\frac{K-N}{K}\right)$`),
      ch('Ecosystem', r`structure; productivity; decomposition; energy flow; pyramids of number, biomass and energy`, r`
An ecosystem has living parts (producers, consumers, decomposers) and non-living parts.
Gross primary productivity is all the food made. Net is what is left after the plants' own respiration.
Steps of decomposition: fragmentation, leaching, catabolism, humification, mineralisation. Warm, moist, airy conditions speed it up.
Energy flows one way. Only about 10% passes to the next level.
The grazing food chain starts with green plants; the detritus chain starts with dead matter.
The pyramid of energy is always upright. The pyramid of biomass in the sea is usually inverted.`, r`
Net primary productivity :: $NPP=GPP-R$`),
      ch('Biodiversity and its Conservation', r`meaning, patterns and importance; loss of biodiversity; hotspots, endangered species and Red Data Book; sacred groves, reserves, parks, sanctuaries and Ramsar sites`, r`
Biodiversity has three levels: genetic, species and ecological.
Species are most varied near the equator and fewer towards the poles. Larger areas have more species.
Four main causes of loss: habitat loss and fragmentation, over-use, alien species, and co-extinction.
Alien species such as Nile perch, water hyacinth and Lantana have harmed native ones.
Reasons to conserve: direct use (food, medicine), ecosystem services (oxygen, pollination) and ethics.
In situ (in the natural place): national parks, sanctuaries, biosphere reserves, sacred groves. Ex situ (outside it): zoos, botanical gardens, seed banks, frozen storage.
Hotspots have very many species found nowhere else and are under threat. Ramsar sites are important wetlands. The Red Data Book lists threatened species.`, r`
Species-area relation :: $\log S=\log C+Z\log A$`)),
  ],
});
