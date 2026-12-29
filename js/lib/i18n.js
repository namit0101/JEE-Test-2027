// English / Hindi text for the new screens (language choice, registration,
// study details, section picker). Older JEE pages are still English only.
// Every key must exist in both languages: tests/tests.js checks this.
// The Hindi text is a first draft and should be checked by a Hindi teacher.

export const LANGS = ['en', 'hi'];
const STORE_KEY = 'app-lang';

export const TEXT = {
  en: {
    'lang.title': 'Choose your language',
    'lang.sub': 'Study notes, tests and explanations will use this language where it is available. You can change it later.',
    'lang.continue': 'Continue',
    'lang.change': 'भाषा बदलें / Change language',
    'lang.label': 'App language',

    'reg.title': 'Create your student account',
    'reg.sub': 'Register free. Buy a plan when you are ready to start the paid question papers.',
    'reg.account': 'Your account',
    'reg.name': 'Full name',
    'reg.email': 'Email',
    'reg.mobile': 'Mobile number',
    'reg.mobile_hint': 'Optional. Used on payment receipts.',
    'reg.password': 'Password',
    'reg.password_hint': 'At least 8 characters.',
    'reg.confirm': 'Confirm password',
    'reg.agree': 'I agree to use this portal fairly and not share paper content.',
    'reg.submit': 'Create account',
    'reg.submitting': 'Creating account…',
    'reg.have_account': 'Already registered?',
    'reg.sign_in': 'Sign in',
    'reg.check_email': 'Check your email',
    'reg.check_email_text': 'We sent a confirmation link to {email}. Open it to activate your account, then sign in.',
    'reg.go_sign_in': 'Go to sign in',
    'reg.welcome': 'Welcome! Your account is ready.',

    'sp.heading': 'Your study details',
    'sp.hint': 'We use these to show the syllabus of your board and class.',
    'sp.country': 'Country',
    'sp.india': 'India',
    'sp.state': 'State / Union territory',
    'sp.board': 'Education board',
    'sp.class': 'Class',
    'sp.class_n': 'Class {n}',
    'sp.subjects': 'Subjects',
    'sp.medium': 'Medium of study',
    'sp.year': 'Academic year',
    'sp.choose': 'Choose…',
    'sp.medium_en': 'English medium',
    'sp.medium_hi': 'Hindi medium',
    'sp.title': 'Study details',
    'sp.save': 'Save study details',
    'sp.saved': 'Study details saved.',
    'sp.board_later': 'Study content for this board comes after CBSE.',

    'err.name': 'Enter your full name.',
    'err.email': 'Enter a valid email address.',
    'err.mobile': 'Enter a valid mobile number (10–15 digits).',
    'err.password': 'Password must be at least 8 characters.',
    'err.confirm': 'Passwords do not match.',
    'err.agree': 'Please accept the fair-use statement.',
    'err.lang': 'Choose English or Hindi.',
    'err.country': 'Only India is supported for now.',
    'err.state': 'Choose your state or union territory.',
    'err.board': 'Choose your education board.',
    'err.board_state': 'This state board belongs to another state. Check your state or board.',
    'err.class': 'Choose Class 10, 11 or 12.',
    'err.combo': 'Choose a subject group that fits your class.',
    'err.medium': 'Choose your medium of study.',
    'err.year': 'Choose your academic year.',

    'hub.hello': 'Hello, {name}',
    'hub.pick': 'What would you like to do today?',
    'hub.board_title': 'Board Study',
    'hub.board_desc': 'Chapters and short notes for your board exams.',
    'hub.comp_title': 'Competitive Exams',
    'hub.comp_desc': 'Full mock tests for JEE Main. JEE Advanced and NEET will be added later.',
    'hub.open': 'Open',
    'hub.need_profile': 'Add your board, class and subjects to use Board Study.',
    'hub.add_profile': 'Add study details',
    'hub.your_profile': 'Your study details',
    'hub.edit': 'Change',
    'hub.ready_note': 'Chapters and short notes for your subjects are ready.',
    'hub.open_board': 'Open Board Study',
    'hub.later_note': 'Study content for {board} will come after CBSE. You can use the Competitive section now.',

    'subj.science': 'Science',
    'subj.mathematics': 'Mathematics',
    'subj.physics': 'Physics',
    'subj.chemistry': 'Chemistry',
    'subj.biology': 'Biology',

    'bs.count': '{n} chapters · theory paper of {marks} marks',
    'bs.open_chapters': 'See chapters',
    'bs.chapters': 'Chapters',
    'bs.marks': 'Marks in the theory paper',
    'bs.total': 'Total',
    'bs.formative': 'Extra topics, not in the year-end exam',
    'bs.formative_note': 'CBSE keeps these in the syllabus for class work only. Notes for them are not added yet.',
    'bs.topics': 'What CBSE asks for',
    'bs.notes': 'Key points',
    'bs.formulas': 'Formulas and facts',
    'bs.prev': 'Previous chapter',
    'bs.next': 'Next chapter',
    'bs.source': 'Based on the official CBSE syllabus {session}, read on {date}.',
    'bs.source_link': 'Open the CBSE document',
    'bs.name_note': 'CBSE lists only the topics here, so this chapter name follows the NCERT book and was not checked against a CBSE document.',
    'bs.draft': 'Draft notes, written with AI help. A teacher has not checked them yet. Use them with your NCERT book.',
    'bs.english_only': 'Study notes are in English only for now. Hindi will be added later.',
    'bs.year_note': 'This is the CBSE syllabus for {session}. The {year} syllabus is not added yet and may be different.',
    'bs.not_found': 'This page is not in your class and subjects.',
    'nav.home': 'Home',
  },
  hi: {
    'lang.title': 'अपनी भाषा चुनें',
    'lang.sub': 'जहाँ उपलब्ध होगा, अध्ययन सामग्री, टेस्ट और व्याख्याएँ इसी भाषा में दिखेंगी। आप इसे बाद में बदल सकते हैं।',
    'lang.continue': 'आगे बढ़ें',
    'lang.change': 'भाषा बदलें / Change language',
    'lang.label': 'ऐप की भाषा',

    'reg.title': 'अपना विद्यार्थी खाता बनाएँ',
    'reg.sub': 'पंजीकरण मुफ़्त है। जब आप पेड प्रश्न-पत्र शुरू करना चाहें, तब प्लान खरीदें।',
    'reg.account': 'आपका खाता',
    'reg.name': 'पूरा नाम',
    'reg.email': 'ईमेल',
    'reg.mobile': 'मोबाइल नंबर',
    'reg.mobile_hint': 'वैकल्पिक। भुगतान रसीद पर उपयोग होता है।',
    'reg.password': 'पासवर्ड',
    'reg.password_hint': 'कम से कम 8 अक्षर।',
    'reg.confirm': 'पासवर्ड दोबारा लिखें',
    'reg.agree': 'मैं इस पोर्टल का सही उपयोग करूँगा/करूँगी और प्रश्न-पत्र की सामग्री साझा नहीं करूँगा/करूँगी।',
    'reg.submit': 'खाता बनाएँ',
    'reg.submitting': 'खाता बन रहा है…',
    'reg.have_account': 'पहले से पंजीकृत हैं?',
    'reg.sign_in': 'साइन इन करें',
    'reg.check_email': 'अपना ईमेल देखें',
    'reg.check_email_text': 'हमने {email} पर एक पुष्टि लिंक भेजा है। खाता चालू करने के लिए उसे खोलें, फिर साइन इन करें।',
    'reg.go_sign_in': 'साइन इन पर जाएँ',
    'reg.welcome': 'स्वागत है! आपका खाता तैयार है।',

    'sp.heading': 'आपकी पढ़ाई की जानकारी',
    'sp.hint': 'इससे हम आपके बोर्ड और कक्षा का पाठ्यक्रम दिखाते हैं।',
    'sp.country': 'देश',
    'sp.india': 'भारत',
    'sp.state': 'राज्य / केंद्र शासित प्रदेश',
    'sp.board': 'शिक्षा बोर्ड',
    'sp.class': 'कक्षा',
    'sp.class_n': 'कक्षा {n}',
    'sp.subjects': 'विषय',
    'sp.medium': 'पढ़ाई का माध्यम',
    'sp.year': 'शैक्षणिक वर्ष',
    'sp.choose': 'चुनें…',
    'sp.medium_en': 'अंग्रेज़ी माध्यम',
    'sp.medium_hi': 'हिन्दी माध्यम',
    'sp.title': 'पढ़ाई की जानकारी',
    'sp.save': 'जानकारी सहेजें',
    'sp.saved': 'पढ़ाई की जानकारी सहेज ली गई।',
    'sp.board_later': 'इस बोर्ड की अध्ययन सामग्री CBSE के बाद आएगी।',

    'err.name': 'अपना पूरा नाम लिखें।',
    'err.email': 'सही ईमेल पता लिखें।',
    'err.mobile': 'सही मोबाइल नंबर लिखें (10–15 अंक)।',
    'err.password': 'पासवर्ड कम से कम 8 अक्षर का होना चाहिए।',
    'err.confirm': 'दोनों पासवर्ड एक जैसे नहीं हैं।',
    'err.agree': 'कृपया सही उपयोग वाली शर्त स्वीकार करें।',
    'err.lang': 'अंग्रेज़ी या हिन्दी चुनें।',
    'err.country': 'अभी केवल भारत उपलब्ध है।',
    'err.state': 'अपना राज्य या केंद्र शासित प्रदेश चुनें।',
    'err.board': 'अपना शिक्षा बोर्ड चुनें।',
    'err.board_state': 'यह राज्य बोर्ड किसी दूसरे राज्य का है। अपना राज्य या बोर्ड जाँचें।',
    'err.class': 'कक्षा 10, 11 या 12 चुनें।',
    'err.combo': 'अपनी कक्षा के अनुसार विषय समूह चुनें।',
    'err.medium': 'पढ़ाई का माध्यम चुनें।',
    'err.year': 'शैक्षणिक वर्ष चुनें।',

    'hub.hello': 'नमस्ते, {name}',
    'hub.pick': 'आज आप क्या करना चाहेंगे?',
    'hub.board_title': 'बोर्ड की पढ़ाई',
    'hub.board_desc': 'अपनी बोर्ड परीक्षा के लिए अध्याय और छोटे नोट्स।',
    'hub.comp_title': 'प्रतियोगी परीक्षाएँ',
    'hub.comp_desc': 'JEE Main के पूरे मॉक टेस्ट। JEE Advanced और NEET बाद में जोड़े जाएँगे।',
    'hub.open': 'खोलें',
    'hub.need_profile': 'बोर्ड की पढ़ाई के लिए अपना बोर्ड, कक्षा और विषय जोड़ें।',
    'hub.add_profile': 'पढ़ाई की जानकारी जोड़ें',
    'hub.your_profile': 'आपकी पढ़ाई की जानकारी',
    'hub.edit': 'बदलें',
    'hub.ready_note': 'आपके विषयों के अध्याय और छोटे नोट्स तैयार हैं।',
    'hub.open_board': 'बोर्ड की पढ़ाई खोलें',
    'hub.later_note': '{board} की अध्ययन सामग्री CBSE के बाद आएगी। आप अभी प्रतियोगी परीक्षा वाला भाग उपयोग कर सकते हैं।',

    'subj.science': 'विज्ञान',
    'subj.mathematics': 'गणित',
    'subj.physics': 'भौतिकी',
    'subj.chemistry': 'रसायन विज्ञान',
    'subj.biology': 'जीव विज्ञान',

    'bs.count': '{n} अध्याय · {marks} अंकों का सैद्धांतिक प्रश्न-पत्र',
    'bs.open_chapters': 'अध्याय देखें',
    'bs.chapters': 'अध्याय',
    'bs.marks': 'सैद्धांतिक प्रश्न-पत्र में अंक',
    'bs.total': 'कुल',
    'bs.formative': 'अतिरिक्त विषय, जो वार्षिक परीक्षा में नहीं आते',
    'bs.formative_note': 'CBSE ने इन्हें केवल कक्षा के काम के लिए पाठ्यक्रम में रखा है। इनके नोट्स अभी नहीं जोड़े गए हैं।',
    'bs.topics': 'CBSE क्या पूछता है',
    'bs.notes': 'मुख्य बातें',
    'bs.formulas': 'सूत्र और तथ्य',
    'bs.prev': 'पिछला अध्याय',
    'bs.next': 'अगला अध्याय',
    'bs.source': 'CBSE के आधिकारिक पाठ्यक्रम {session} पर आधारित, {date} को पढ़ा गया।',
    'bs.source_link': 'CBSE का दस्तावेज़ खोलें',
    'bs.name_note': 'CBSE ने यहाँ केवल विषय-बिंदु दिए हैं, इसलिए अध्याय का नाम NCERT की किताब के अनुसार है और CBSE के दस्तावेज़ से जाँचा नहीं गया है।',
    'bs.draft': 'ये नोट्स AI की मदद से लिखे गए मसौदे हैं। अभी किसी शिक्षक ने इन्हें नहीं जाँचा है। इन्हें अपनी NCERT किताब के साथ पढ़ें।',
    'bs.english_only': 'अध्ययन नोट्स अभी केवल अंग्रेज़ी में हैं। हिन्दी बाद में जोड़ी जाएगी।',
    'bs.year_note': 'यह CBSE का {session} का पाठ्यक्रम है। {year} का पाठ्यक्रम अभी नहीं जोड़ा गया है और अलग हो सकता है।',
    'bs.not_found': 'यह पेज आपकी कक्षा और विषयों में नहीं है।',
    'nav.home': 'होम',
  },
};

let current = null;

function storage() { try { return globalThis.localStorage; } catch { return null; } }

/** The language saved on this device, or null if the student has not chosen yet. */
export function storedLang() {
  const v = storage()?.getItem(STORE_KEY);
  return LANGS.includes(v) ? v : null;
}

export function getLang() { return current || storedLang() || 'en'; }

/** Saves the choice on this device and sets <html lang>. Unknown codes fall back to English. */
export function setLang(lang) {
  current = LANGS.includes(lang) ? lang : 'en';
  storage()?.setItem(STORE_KEY, current);
  if (globalThis.document?.documentElement) document.documentElement.lang = current;
  return current;
}

/** Text for a key in the current (or given) language, with {name} style fill-ins. Falls back to English, then the key. */
export function t(key, vars = {}, lang = getLang()) {
  const s = TEXT[lang]?.[key] ?? TEXT.en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

/** Picks name_hi or name_en from a lookup row (board, state ...). */
export function nameOf(row, lang = getLang()) {
  if (!row) return '';
  return (lang === 'hi' && row.name_hi) || row.name_en || row.code || '';
}
