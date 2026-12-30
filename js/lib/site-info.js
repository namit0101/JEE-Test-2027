// The site owner's public details, shown on the About and Contact pages and used by the help chatbot.
// Edit here only: every page reads from this one place.
// Everything in this file is PUBLIC: it is shown to every visitor.

/** The site's own name and tagline (header, sign-in page, footer). The browser-tab title is in index.html: change it there too. */
export const BRAND = { name: 'Direct To Career', tagline: 'Mentorship For Future Growth' };

export const OWNER = {
  name: 'Namit Shukla',
  role: 'Student · Creator of this portal',
  phone: '9325735442',            // 10-digit Indian mobile number
  phoneDisplay: '+91 93257 35442',
  email: 'namitshukla008@gmail.com',
  upi: 'namitshukla008@okhdfcbank', // also set in js/config.js for payments
  // Optional extras: fill in to show them on the About page (leave '' to hide).
  city: '',
  school: '',
  photo: '',                      // e.g. 'assets/namit.jpg'
};

export const telLink = () => `tel:+91${OWNER.phone}`;

/** mailto: link with an encoded subject and body (nothing is sent by this site itself). */
export function mailLink(subject = '', body = '') {
  const q = [];
  if (subject) q.push('subject=' + encodeURIComponent(subject));
  if (body) q.push('body=' + encodeURIComponent(body));
  return `mailto:${OWNER.email}${q.length ? '?' + q.join('&') : ''}`;
}

export const initials = (name = OWNER.name) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
