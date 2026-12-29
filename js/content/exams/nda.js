// NDA & NA syllabus page. Written in our own words from public syllabus pages (see `sources`), checked on 29 December 2026.
// The UPSC site refuses automated reading, so the official notice itself was NOT read. The page says so.
export default {
  title: 'NDA & NA 2027', checked: '29 December 2026',
  about: 'The National Defence Academy and Naval Academy examination is held by UPSC. It has a written exam (900 marks) and then an SSB interview (900 marks). The sets here are for the written exam.',
  notes: [
    'We could not read the official UPSC notice, because the UPSC site does not allow automated reading. This page was made from the exam-preparation sites listed below. Please check it against the notice on the UPSC site.',
    'Those sites say that the NDA & NA (I) 2027 notice came out on 2 December 2026 and that the written exam is on 11 April 2027. Check the date on the UPSC site before you plan.',
  ],
  official: [['UPSC (notice, dates, application)', 'https://www.upsc.gov.in/']],
  sources: [['Adda247: NDA syllabus', 'https://www.adda247.com/nda/syllabus'], ['Singularity Educators: NDA syllabus', 'https://www.singularityeducators.com/exams/nda/syllabus'],
    ['Crack Defence Exams: NDA 1 2027 notification', 'https://crackdefenceexams.com/uncategorized/nda-1-2027-notification-eligibility-exam-date-salary-selection-process-and-application-process/']],
  pattern: {
    head: ['Paper', 'Questions', 'Marks', 'Time', 'Correct', 'Wrong'],
    rows: [['Paper I: Mathematics', '120', '300', '2½ hours', '+2.5', '−0.83'], ['Paper II: General Ability Test (English)', '50', '200', '2½ hours for the whole of Paper II', '+4', '−1.33'],
      ['Paper II: General Ability Test (General Knowledge)', '100', '400', 'same paper', '+4', '−1.33']],
  },
  papers: [
    'There are 100 full sets. Each set has two papers with the same number, for example NDA27-M001 (Mathematics) and NDA27-G001 (General Ability Test).',
    'You take the two papers separately, so a full set uses 2 paper credits.',
    'The real paper also asks about current events. Our sets ask lasting general awareness questions instead, because news questions go out of date. Read a newspaper every day.',
  ],
  sections: [
    { title: 'Paper I: Mathematics', topics: [
      ['Algebra', 'Sets and Venn diagrams, relations, complex numbers and cube roots of unity, binary numbers, AP, GP and HP, quadratic equations, linear inequations, permutations and combinations, binomial theorem, logarithms'],
      ['Matrices and determinants', 'Types of matrices, operations, determinant, adjoint and inverse, solving linear equations by Cramer\'s rule and by matrices'],
      ['Trigonometry', 'Degrees and radians, ratios and identities, sum and difference formulas, multiple angles, inverse functions, heights and distances, properties of triangles'],
      ['Analytical geometry (2D and 3D)', 'Lines, distance of a point from a line, circle, parabola, ellipse and hyperbola, points in space, direction cosines and ratios, line, plane and sphere'],
      ['Differential calculus', 'Functions, limits, continuity, derivatives, derivative as rate of change, second-order derivatives, increasing and decreasing functions, maxima and minima'],
      ['Integral calculus and differential equations', 'Integration by substitution and by parts, definite integrals, areas, order and degree, forming and solving simple differential equations, growth and decay'],
      ['Vector algebra', 'Vectors in two and three dimensions, scalar and vector products, work done by a force, moment of a force'],
      ['Statistics and probability', 'Frequency tables and graphs, mean, median and mode, variance and standard deviation, correlation and regression, probability, Bayes\' theorem, binomial distribution'],
    ] },
    { title: 'Paper II, Part A: English', topics: [
      ['Grammar and usage', 'Choosing the correct word, spotting errors'],
      ['Vocabulary', 'Synonyms, antonyms, idioms and phrases, one-word substitution'],
      ['Comprehension and cohesion', 'Reading passages, putting the parts of a sentence in order'],
    ] },
    { title: 'Paper II, Part B: General Knowledge', topics: [
      ['Physics (about 25%)', 'Matter, mass, weight, density, motion, force, gravitation, work and energy, heat, sound, light, magnets, electricity, X-rays, how everyday devices work'],
      ['Chemistry (about 15%)', 'Physical and chemical changes, elements, mixtures and compounds, laws of combination, air and water, common gases, oxidation and reduction, acids, bases and salts, carbon, fertilisers, materials such as soap, glass, cement and paper, structure of the atom'],
      ['General Science (about 10%)', 'Living things, the cell, the human body, common diseases and how to prevent them, food and balanced diet, the solar system, great scientists'],
      ['History and freedom movement (about 20%)', 'Indian history, culture, the freedom movement, the Constitution, Five-Year Plans, Panchayati Raj, the Renaissance, the American, French, Industrial and Russian revolutions, the United Nations'],
      ['Geography (about 20%)', 'The Earth, latitude, longitude and time, rocks, earthquakes and volcanoes, ocean currents and tides, atmosphere, climate, regions of India, minerals, agriculture, industries, ports'],
      ['Current events (about 10%)', 'Important events in India and the world, well-known people, culture and sports'],
    ] },
  ],
};
