// CUET (UG) syllabus page, in our own words, from the CUET (UG) 2026 bulletin and syllabus PDFs of NTA, read on 29 December 2026.
export default {
  title: 'CUET (UG) 2027', checked: '29 December 2026',
  about: 'The Common University Entrance Test is held by NTA for admission to undergraduate courses in central and many other universities. A student can choose up to 5 subjects. Each subject is a separate test.',
  notes: [
    'NTA had not published the 2027 bulletin when we checked. This page follows the 2026 bulletin and syllabus. The 2027 pattern may be different.',
    'Choose your subjects from the rules of the university and course that you want.',
  ],
  official: [['CUET (UG) website of NTA', 'https://cuet.nta.nic.in/'], ['Syllabus of each subject (2026)', 'https://cuet.nta.nic.in/cuetug-2026-syllabus/'], ['Information bulletin', 'https://cuet.nta.nic.in/information-bulletin/']],
  sources: [],
  pattern: {
    head: ['Test', 'Questions', 'Marks', 'Time', 'Correct', 'Wrong'],
    rows: [['Each subject you choose', '50, all compulsory', '250', '60 minutes', '+5', '−1']],
  },
  papers: [
    'There are 100 papers. Each paper is one subject: English 001 to 020, General Aptitude Test 021 to 040, Physics 041 to 055, Chemistry 056 to 070, Mathematics 071 to 085, Biology 086 to 100.',
    'These 6 subjects are ready out of the 37 in CUET. The other languages and subjects do not have papers here yet: Hindi and 11 more Indian languages, Accountancy, Agriculture, Anthropology, Business Studies, Computer Science, Economics, Environmental Science, Fine Arts, Geography, Geology, History, Home Science, Knowledge Tradition and Practices of India, Mass Media, Performing Arts, Physical Education, Political Science, Psychology, Sanskrit and Sociology.',
    'The Mathematics papers cover Section A1 and Section B1 (Mathematics). Applied Mathematics (Section B2) is not covered.',
    'The real General Aptitude Test also asks about current affairs. Our papers ask lasting general knowledge questions instead, because news questions go out of date.',
  ],
  sections: [
    { title: 'English (101)', topics: [
      ['Reading comprehension', 'Factual, narrative and literary passages, up to about 300 words'],
      ['Language', 'Putting parts of a sentence in order, match the following, choosing the correct word, synonyms and antonyms'],
    ] },
    { title: 'General Aptitude Test (501)', topics: [
      ['Knowledge', 'General knowledge and current affairs, general science, environment'],
      ['Number work', 'Arithmetic, algebra, geometry, mensuration and statistics used in simple problems'],
      ['Reasoning', 'General mental ability, logical and analytical reasoning'],
    ] },
    { title: 'Physics (322)', topics: [
      ['Electricity and magnetism', 'Electrostatics, current electricity, magnetic effects of current, magnetism, electromagnetic induction, alternating current, electromagnetic waves'],
      ['Light and modern physics', 'Ray and wave optics, dual nature of matter and radiation, atoms and nuclei, semiconductor devices'],
    ] },
    { title: 'Chemistry (306)', topics: [
      ['Physical chemistry', 'Solutions, electrochemistry, chemical kinetics'],
      ['Inorganic chemistry', 'd- and f-block elements, coordination compounds'],
      ['Organic chemistry', 'Haloalkanes and haloarenes, alcohols, phenols and ethers, aldehydes, ketones and carboxylic acids, amines, biomolecules'],
    ] },
    { title: 'Mathematics (319)', topics: [
      ['Section A1 (everyone)', 'Matrices and determinants, calculus, integration, differential equations, probability, linear programming'],
      ['Section B1 (Mathematics)', 'Relations and functions, inverse trigonometric functions, matrices and determinants, calculus, vectors, three-dimensional geometry, linear programming, probability'],
      ['Section B2 (Applied Mathematics)', 'Not covered here. See the official syllabus.'],
    ] },
    { title: 'Biology (304)', topics: [
      ['Reproduction and genetics', 'Reproduction in plants and humans, reproductive health, inheritance, molecular basis of inheritance, evolution'],
      ['Life and people', 'Health and disease, microbes in human welfare, biotechnology and its uses'],
      ['Ecology', 'Organisms and populations, ecosystems, biodiversity and conservation'],
    ] },
  ],
};
