// Seed data for DEMO MODE only (no Supabase configured).
// These demo test accounts exist only inside your own browser's storage.
//   Admin:    admin@demo.local     / Admin@2027
//   Student:  student1@demo.local  / Student@2027
//   Student:  student2@demo.local  / Student@2027  (compensatory time: 4 hours)

const mcq = (subject, chapter, topic, difficulty, content, options, correct_option, solution) =>
  ({ subject, chapter, topic, difficulty, qtype: 'mcq', content, options, correct_option, solution });
const num = (subject, chapter, topic, difficulty, content, correct_numeric, solution, tolerance = 0) =>
  ({ subject, chapter, topic, difficulty, qtype: 'numerical', content, correct_numeric, tolerance, solution });

export const SEED_QUESTIONS = [
  // ---------------- Physics ----------------
  mcq('physics', 'Kinematics', 'Uniform acceleration', 'easy',
    'A body starts from rest and moves with a uniform acceleration of $2\\,\\text{m/s}^2$. The distance covered in the first $5\\,\\text{s}$ is:',
    ['10 m', '25 m', '50 m', '12.5 m'], 1, '$s = ut + \\tfrac12 at^2 = 0 + \\tfrac12 (2)(5^2) = 25\\,\\text{m}$'),
  mcq('physics', 'Current Electricity', 'Resistors', 'easy',
    'Resistors of $6\\,\\Omega$ and $3\\,\\Omega$ are connected in parallel. The equivalent resistance is:',
    ['$2\\,\\Omega$', '$9\\,\\Omega$', '$4.5\\,\\Omega$', '$18\\,\\Omega$'], 0, '$\\frac{1}{R} = \\frac16 + \\frac13 = \\frac12 \\Rightarrow R = 2\\,\\Omega$'),
  mcq('physics', 'Units and Measurements', 'Dimensions', 'medium',
    'The dimensional formula of Planck\'s constant $h$ is:',
    ['$[MLT^{-1}]$', '$[ML^2T^{-2}]$', '$[ML^2T^{-1}]$', '$[ML^{-1}T^{-2}]$'], 2, '$E = h\\nu \\Rightarrow [h] = [E]/[\\nu] = [ML^2T^{-2}]/[T^{-1}] = [ML^2T^{-1}]$'),
  mcq('physics', 'Gravitation', 'Escape velocity', 'easy',
    'The escape velocity from the surface of the Earth is approximately:',
    ['7.9 km/s', '11.2 km/s', '25 km/s', '3.1 km/s'], 1, '$v_e = \\sqrt{2gR} \\approx \\sqrt{2 \\times 9.8 \\times 6.4\\times10^6} \\approx 11.2\\,\\text{km/s}$'),
  mcq('physics', 'Ray Optics', 'Mirrors', 'easy',
    'A concave mirror has a radius of curvature of $40\\,\\text{cm}$. Its focal length is:',
    ['40 cm', '10 cm', '80 cm', '20 cm'], 3, '$f = R/2 = 20\\,\\text{cm}$'),
  num('physics', 'Work, Energy and Power', 'Kinetic energy', 'easy',
    'A body of mass $2\\,\\text{kg}$ moves with a speed of $3\\,\\text{m/s}$. Its kinetic energy (in joules) is ____.',
    9, '$K = \\tfrac12 mv^2 = \\tfrac12 (2)(9) = 9\\,\\text{J}$'),
  num('physics', 'Electrostatics', 'Capacitors', 'medium',
    'A $4\\,\\mu\\text{F}$ capacitor is charged to $50\\,\\text{V}$. The energy stored (in mJ) is ____.',
    5, '$U = \\tfrac12 CV^2 = \\tfrac12 (4\\times10^{-6})(2500) = 5\\times10^{-3}\\,\\text{J} = 5\\,\\text{mJ}$'),

  // ---------------- Chemistry ----------------
  mcq('chemistry', 'Some Basic Concepts', 'Mole concept', 'easy',
    'The number of moles in $22\\,\\text{g}$ of $\\text{CO}_2$ is:',
    ['0.25', '0.5', '1', '2'], 1, 'Molar mass of CO$_2$ = 44 g/mol, so $n = 22/44 = 0.5$'),
  mcq('chemistry', 'Chemical Bonding', 'Hybridisation', 'easy',
    'The hybridisation of each carbon atom in ethyne ($\\text{C}_2\\text{H}_2$) is:',
    ['$sp^3$', '$sp^2$', '$sp$', '$dsp^2$'], 2, 'Each carbon forms a triple bond and one single bond: two σ bonds, so $sp$.'),
  mcq('chemistry', 'Equilibrium', 'pH', 'easy',
    'The pH of a $0.001\\,\\text{M}$ HCl solution is:',
    ['3', '1', '2', '11'], 0, 'HCl is a strong acid: $[\\text{H}^+] = 10^{-3}$, so pH $= 3$.'),
  mcq('chemistry', 'p-Block Elements', 'Noble gases', 'easy',
    'Which of the following is a noble gas?',
    ['Nitrogen', 'Argon', 'Chlorine', 'Oxygen'], 1, 'Argon belongs to Group 18.'),
  mcq('chemistry', 'Organic Chemistry Basics', 'IUPAC nomenclature', 'easy',
    'The IUPAC name of $\\text{CH}_3\\text{CH}_2\\text{OH}$ is:',
    ['Methanol', 'Ethanal', 'Ethanoic acid', 'Ethanol'], 3, 'Two-carbon chain with an –OH group: ethanol.'),
  num('chemistry', 'd- and f-Block Elements', 'Electronic configuration', 'medium',
    'The number of unpaired electrons in a gaseous $\\text{Fe}^{3+}$ ion is ____.',
    5, '$\\text{Fe}^{3+}$: [Ar] $3d^5$, five unpaired electrons.'),
  num('chemistry', 'Some Basic Concepts', 'Molar mass', 'easy',
    'The molar mass of $\\text{H}_2\\text{SO}_4$ in g/mol (H = 1, S = 32, O = 16) is ____.',
    98, '$2(1) + 32 + 4(16) = 98$'),

  // ---------------- Mathematics ----------------
  mcq('mathematics', 'Integral Calculus', 'Definite integrals', 'easy',
    'The value of $\\displaystyle\\int_0^1 x^2\\,dx$ is:',
    ['$\\frac12$', '$\\frac13$', '$1$', '$\\frac23$'], 1, '$\\left[\\frac{x^3}{3}\\right]_0^1 = \\frac13$'),
  mcq('mathematics', 'Trigonometry', 'Ratios', 'easy',
    'If $\\sin\\theta = \\frac35$ and $\\theta$ is acute, then $\\cos\\theta$ equals:',
    ['$\\frac45$', '$\\frac34$', '$\\frac54$', '$\\frac53$'], 0, '$\\cos\\theta = \\sqrt{1 - \\frac{9}{25}} = \\frac45$'),
  mcq('mathematics', 'Differential Calculus', 'Derivatives', 'easy',
    '$\\dfrac{d}{dx}\\left(e^{2x}\\right)$ equals:',
    ['$e^{2x}$', '$2e^{x}$', '$2e^{2x}$', '$\\frac{e^{2x}}{2}$'], 2, 'Chain rule: $2e^{2x}$'),
  mcq('mathematics', 'Permutations and Combinations', 'Arrangements', 'medium',
    'The number of distinct arrangements of the letters of the word "JEE" is:',
    ['6', '3', '2', '1'], 1, '$\\frac{3!}{2!} = 3$'),
  mcq('mathematics', 'Quadratic Equations', 'Roots', 'easy',
    'The sum of the roots of $x^2 - 5x + 6 = 0$ is:',
    ['$-5$', '$6$', '$-6$', '$5$'], 3, 'Sum of roots $= -b/a = 5$'),
  num('mathematics', 'Limits', 'Standard limits', 'easy',
    '$\\displaystyle\\lim_{x\\to 0} \\frac{\\sin 3x}{x} =$ ____.',
    3, '$\\lim_{x\\to0} 3\\cdot\\frac{\\sin 3x}{3x} = 3$'),
  num('mathematics', 'Vector Algebra', 'Magnitude', 'easy',
    'If $\\vec a = \\hat i + 2\\hat j + 2\\hat k$, then $|\\vec a| =$ ____.',
    3, '$\\sqrt{1 + 4 + 4} = 3$'),
];

export const SEED_USERS = [
  { email: 'admin@demo.local', password: 'Admin@2027', role: 'admin', full_name: 'Demo Administrator', student_code: null },
  // student1 starts with 5 free paper credits so the UI can be tried at once (e.g. open JEE27-001).
  { email: 'student1@demo.local', password: 'Student@2027', role: 'student', full_name: 'Aarav Sharma', student_code: 'JEE27-0001', credits: 5,
    // Sample study details (Phase 1): CBSE, Class 12, PCM, English.
    preferred_language: 'en', country_code: 'IN', state_code: 'MH', board_code: 'CBSE', class_level: 12, subject_combo: 'PCM', study_medium: 'en', academic_year: '2026-27' },
  { email: 'student2@demo.local', password: 'Student@2027', role: 'student', full_name: 'Diya Patel', student_code: 'JEE27-0002', compensatory_time: true, unlimited: true },
];

// ---------------- Study details lookups (Phase 1) ----------------
// The same rows are inserted by supabase/migrations/20261228000003_study_profile.sql.
// Boards are the ones named in the project brief plus "Other State Board"; an admin can add more.
// content_status: 'pilot' = first board to get study content (CBSE), 'later' = after the pilot.
const st = (code, name_en, name_hi) => ({ code, name_en, name_hi, is_active: true });
const STATES = [
  st('AP', 'Andhra Pradesh', 'आंध्र प्रदेश'), st('AR', 'Arunachal Pradesh', 'अरुणाचल प्रदेश'), st('AS', 'Assam', 'असम'),
  st('BR', 'Bihar', 'बिहार'), st('CG', 'Chhattisgarh', 'छत्तीसगढ़'), st('GA', 'Goa', 'गोवा'), st('GJ', 'Gujarat', 'गुजरात'),
  st('HR', 'Haryana', 'हरियाणा'), st('HP', 'Himachal Pradesh', 'हिमाचल प्रदेश'), st('JH', 'Jharkhand', 'झारखंड'),
  st('KA', 'Karnataka', 'कर्नाटक'), st('KL', 'Kerala', 'केरल'), st('MP', 'Madhya Pradesh', 'मध्य प्रदेश'),
  st('MH', 'Maharashtra', 'महाराष्ट्र'), st('MN', 'Manipur', 'मणिपुर'), st('ML', 'Meghalaya', 'मेघालय'), st('MZ', 'Mizoram', 'मिज़ोरम'),
  st('NL', 'Nagaland', 'नागालैंड'), st('OD', 'Odisha', 'ओडिशा'), st('PB', 'Punjab', 'पंजाब'), st('RJ', 'Rajasthan', 'राजस्थान'),
  st('SK', 'Sikkim', 'सिक्किम'), st('TN', 'Tamil Nadu', 'तमिलनाडु'), st('TG', 'Telangana', 'तेलंगाना'), st('TR', 'Tripura', 'त्रिपुरा'),
  st('UP', 'Uttar Pradesh', 'उत्तर प्रदेश'), st('UK', 'Uttarakhand', 'उत्तराखंड'), st('WB', 'West Bengal', 'पश्चिम बंगाल'),
  st('AN', 'Andaman and Nicobar Islands', 'अंडमान और निकोबार द्वीपसमूह'), st('CH', 'Chandigarh', 'चंडीगढ़'),
  st('DD', 'Dadra and Nagar Haveli and Daman and Diu', 'दादरा और नगर हवेली और दमन और दीव'), st('DL', 'Delhi', 'दिल्ली'),
  st('JK', 'Jammu and Kashmir', 'जम्मू और कश्मीर'), st('LA', 'Ladakh', 'लद्दाख'), st('LD', 'Lakshadweep', 'लक्षद्वीप'),
  st('PY', 'Puducherry', 'पुडुचेरी'),
].map((s, i) => ({ ...s, sort_order: i + 1 }));

const bd = (code, name_en, name_hi, board_type, state_code = null, content_status = 'later') =>
  ({ code, name_en, name_hi, board_type, state_code, content_status, is_active: true });
const BOARDS = [
  bd('CBSE', 'CBSE (Central Board of Secondary Education)', 'CBSE (केंद्रीय माध्यमिक शिक्षा बोर्ड)', 'national', null, 'pilot'),
  bd('CISCE', 'ICSE / ISC (CISCE)', 'ICSE / ISC (CISCE)', 'national'),
  bd('NIOS', 'NIOS (National Institute of Open Schooling)', 'NIOS (राष्ट्रीय मुक्त विद्यालयी शिक्षा संस्थान)', 'open'),
  bd('MH_SB', 'Maharashtra State Board', 'महाराष्ट्र राज्य बोर्ड', 'state', 'MH'),
  bd('GJ_SB', 'Gujarat State Board', 'गुजरात राज्य बोर्ड', 'state', 'GJ'),
  bd('UP_SB', 'Uttar Pradesh Board', 'उत्तर प्रदेश बोर्ड', 'state', 'UP'),
  bd('RJ_SB', 'Rajasthan Board', 'राजस्थान बोर्ड', 'state', 'RJ'),
  bd('KA_SB', 'Karnataka State Board', 'कर्नाटक राज्य बोर्ड', 'state', 'KA'),
  bd('TN_SB', 'Tamil Nadu State Board', 'तमिलनाडु राज्य बोर्ड', 'state', 'TN'),
  bd('WB_SB', 'West Bengal Board', 'पश्चिम बंगाल बोर्ड', 'state', 'WB'),
  bd('BR_SB', 'Bihar Board', 'बिहार बोर्ड', 'state', 'BR'),
  bd('OTHER_SB', 'Other State Board', 'अन्य राज्य बोर्ड', 'state'),
].map((b, i) => ({ ...b, sort_order: i + 1 }));

const YEARS = [
  { code: '2026-27', label: '2026–27', is_current: true, is_active: true, sort_order: 1 },
  { code: '2027-28', label: '2027–28', is_current: false, is_active: true, sort_order: 2 },
];

const COMBOS = [
  { code: 'SCI10', name_en: 'Science and Mathematics', name_hi: 'विज्ञान और गणित', class_levels: [10], subjects: ['science', 'mathematics'] },
  { code: 'PCM', name_en: 'PCM: Physics, Chemistry, Mathematics', name_hi: 'PCM: भौतिकी, रसायन विज्ञान, गणित', class_levels: [11, 12], subjects: ['physics', 'chemistry', 'mathematics'] },
  { code: 'PCB', name_en: 'PCB: Physics, Chemistry, Biology', name_hi: 'PCB: भौतिकी, रसायन विज्ञान, जीव विज्ञान', class_levels: [11, 12], subjects: ['physics', 'chemistry', 'biology'] },
  { code: 'PCMB', name_en: 'PCMB: Physics, Chemistry, Mathematics, Biology', name_hi: 'PCMB: भौतिकी, रसायन विज्ञान, गणित, जीव विज्ञान', class_levels: [11, 12], subjects: ['physics', 'chemistry', 'mathematics', 'biology'] },
].map((c, i) => ({ ...c, is_active: true, sort_order: i + 1 }));

export const SEED_LOOKUPS = { states: STATES, education_boards: BOARDS, academic_years: YEARS, subject_combinations: COMBOS };
