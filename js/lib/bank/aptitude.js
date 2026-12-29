// Number work and reasoning for the CUET General Aptitude Test. Every answer is computed from the numbers in the question.
import { frac } from '../papers.js';
import { q } from './science.js';

const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const shift = (w, k) => [...w].map((c) => A[(A.indexOf(c) + k + 26) % 26]).join('');
const WORDS = ['TRAIN', 'PLANT', 'RIVER', 'STONE', 'CLOUD', 'BREAD', 'HOUSE', 'LIGHT', 'MUSIC', 'TIGER'];

export const NUMBERS = [
  (r) => { const p = r.pick([5, 10, 12, 15, 20, 25, 30, 40, 60]), n = r.int(2, 20) * 100; const v = (p * n) / 100; return q('Arithmetic', 'Percentage', 'easy', `${p}% of ${n} is:`, v, [v * 10, v + p, n - v], `${p} × ${n} ÷ 100 = ${v}.`); },
  (r) => { const c = r.int(2, 20) * 50, p = r.pick([10, 20, 30, 40, 50]); const s = (c * (100 + p)) / 100; return q('Arithmetic', 'Profit and loss', 'easy', `An article bought for ₹${c} is sold at a profit of ${p}%. The selling price is:`, `₹${s}`, [c + p, (c * (100 - p)) / 100, s + 50].map((x) => `₹${x}`), `Selling price = ${c} × ${100 + p} ÷ 100 = ₹${s}.`); },
  (r) => { const P = r.int(2, 20) * 500, R = r.pick([4, 5, 6, 8, 10]), T = r.int(2, 5); const I = (P * R * T) / 100; return q('Arithmetic', 'Simple interest', 'easy', `The simple interest on ₹${P} at ${R}% a year for ${T} years is:`, `₹${I}`, [I * 2, I / 2, P + I].map((x) => `₹${x}`), `I = PRT ÷ 100 = ${P} × ${R} × ${T} ÷ 100 = ₹${I}.`); },
  (r) => { const P = r.int(1, 10) * 1000, R = r.pick([5, 10, 20]); const I = P * ((1 + R / 100) ** 2 - 1); const v = Math.round(I * 100) / 100; return q('Arithmetic', 'Compound interest', 'medium', `The compound interest on ₹${P} at ${R}% a year for 2 years, compounded yearly, is:`, `₹${v}`, [(P * R * 2) / 100, v + P, v * 2].map((x) => `₹${x}`), `Amount = ${P} × (1 + ${R}/100)², so the interest is ₹${v}.`); },
  (r) => { const a = r.int(1, 5), b = a + r.int(1, 4), k = r.int(10, 60); return q('Arithmetic', 'Ratio', 'easy', `₹${(a + b) * k} is shared between two people in the ratio ${a} : ${b}. The larger share is:`, `₹${b * k}`, [a * k, (a + b) * k, (b - a) * k + 1].map((x) => `₹${x}`), `One part = ${(a + b) * k} ÷ ${a + b} = ${k}. The larger share is ${b} × ${k} = ₹${b * k}.`); },
  (r) => { const m = r.int(10, 40), d = [r.int(1, 6), r.int(1, 6)]; const xs = [m - d[0], m + d[0], m - d[1], m + d[1], m]; return q('Statistics', 'Average', 'easy', `The average of ${r.shuffle(xs).join(', ')} is:`, m, [m + 1, m - 1, m + 2], `Sum = ${5 * m}; ${5 * m} ÷ 5 = ${m}.`); },
  (r) => { const [a, b, t] = r.pick([[10, 15, 6], [12, 6, 4], [20, 30, 12], [12, 24, 8], [20, 5, 4], [30, 15, 10], [18, 9, 6]]); return q('Arithmetic', 'Time and work', 'medium', `A can do a piece of work in ${a} days and B in ${b} days. Working together they finish it in:`, t, [a + b, (a + b) / 2, t + 2], `In one day they do 1/${a} + 1/${b} = 1/${t} of the work, so they need ${t} days.`, ' days'); },
  (r) => { const v = r.pick([36, 54, 72, 90]), t = r.int(6, 20); const L = (v * 5 * t) / 18; return q('Arithmetic', 'Speed and distance', 'medium', `A train running at ${v} km/h passes a pole in ${t} s. The length of the train is:`, L, [v * t, L * 2, L + 50], `${v} km/h = ${(v * 5) / 18} m/s. Length = ${(v * 5) / 18} × ${t} = ${L} m.`, ' m'); },
  (r) => { const b = r.int(8, 20), s = r.int(1, 5); return q('Arithmetic', 'Boats and streams', 'medium', `A boat goes downstream at ${b + s} km/h and upstream at ${b - s} km/h. The speed of the stream is:`, s, [b, 2 * s, s + 2], `Speed of stream = (${b + s} − ${b - s}) ÷ 2 = ${s} km/h.`, ' km/h'); },
  (r) => { const g = r.int(3, 12), [x, y] = r.pick([[2, 3], [3, 4], [3, 5], [4, 5], [2, 5], [5, 6]]); const h = r.next() < 0.5; return q('Arithmetic', h ? 'HCF' : 'LCM', 'easy', `The ${h ? 'HCF' : 'LCM'} of ${g * x} and ${g * y} is:`, h ? g : g * x * y, h ? [g * 2, g + 1, g * x * y] : [g, g * g * x * y, g * (x + y)], `${g * x} = ${g} × ${x} and ${g * y} = ${g} × ${y}, so the HCF is ${g} and the LCM is ${g * x * y}.`); },
  (r) => { const l = r.int(8, 30), b = r.int(3, l - 2); return q('Mensuration', 'Rectangle', 'easy', `A rectangle is ${l} cm long and ${b} cm wide. Its area is:`, l * b, [2 * (l + b), l * b * 2, l + b], `Area = ${l} × ${b} = ${l * b} cm².`, ' cm²'); },
  (r) => { const k = r.pick([7, 14, 21, 28, 35]); const a = (22 * k * k) / 7; return q('Mensuration', 'Circle', 'easy', `The area of a circle of radius ${k} cm is (take π = 22/7):`, a, [(44 * k) / 7, a * 2, a / 2], `Area = (22/7) × ${k}² = ${a} cm².`, ' cm²'); },
  (r) => { const a = r.int(2, 12); const v = r.next() < 0.5; return q('Mensuration', 'Cube', 'easy', `The ${v ? 'volume' : 'total surface area'} of a cube of side ${a} cm is:`, v ? a ** 3 : 6 * a * a, v ? [a * a, 3 * a, a ** 3 + a] : [4 * a * a, 12 * a, 6 * a * a + 6], v ? `Volume = ${a}³ = ${a ** 3} cm³.` : `Surface area = 6 × ${a}² = ${6 * a * a} cm².`, v ? ' cm³' : ' cm²'); },
  (r) => { const x = r.int(2, 15), a = r.int(2, 9), b = r.int(1, 20); return q('Algebra', 'Simple equations', 'easy', `If ${a}x + ${b} = ${a * x + b}, then x is:`, x, [x + 1, x - 1, x + 2], `${a}x = ${a * x}, so x = ${x}.`); },
  (r) => { const son = r.int(6, 16), k = r.pick([2, 3, 4]); return q('Algebra', 'Ages', 'medium', `A father is ${k + 1} times as old as his son. Together their ages add up to ${son * (k + 2)} years. The son's age is:`, son, [son + 2, son * 2, son - 1], `Ages are x and ${k + 1}x, so ${k + 2}x = ${son * (k + 2)} and x = ${son}.`, ' years'); },
  (r) => { const a = r.int(20, 80), b = r.int(20, 80); return q('Geometry', 'Angles of a triangle', 'easy', `Two angles of a triangle are ${a}° and ${b}°. The third angle is:`, 180 - a - b, [a + b, 360 - a - b, 190 - a - b], `The angles add up to 180°, so the third is 180 − ${a} − ${b} = ${180 - a - b}°.`, '°'); },
  (r) => { const n = r.int(4, 10), k = r.int(1, n - 2); return q('Statistics', 'Simple probability', 'easy', `A bag has ${k} red and ${n - k} blue balls. One ball is taken out without looking. The probability that it is red is:`, frac(k, n), [frac(n - k, n), frac(k, n - k), frac(1, n), frac(k + 1, n)], `${k} of the ${n} balls are red, so the probability is ${frac(k, n)}.`); },
];

const PAIRS = `Doctor : Hospital | Teacher : School | Farmer : Crop; Judge : Law; Pilot : Sky
Bird : Nest | Bee : Hive | Lion : Roar; Fish : Fin; Horse : Rider
Pen : Write | Knife : Cut | Book : Paper; Chair : Wood; Cup : Tea
Hot : Cold | High : Low | Wet : Water; Fast : Quick; Big : Large
Author : Book | Composer : Song | Reader : Library; Driver : Road; Actor : Stage
Puppy : Dog | Calf : Cow | Cat : Milk; Hen : Egg; Goat : Grass
Thermometer : Temperature | Clock : Time | Radio : Song; Lamp : Oil; Camera : Lens
India : New Delhi | Japan : Tokyo | Paris : France; Asia : India; Kerala : Tamil Nadu`.split('\n').map((l) => l.split(' | '));
const ODD = `Mango, Apple, Banana | Potato | a vegetable grown under the ground; the others are fruits
Copper, Iron, Zinc | Oxygen | a gas; the others are metals
Square, Rectangle, Rhombus | Circle | a curved figure; the others have four sides
Eagle, Sparrow, Parrot | Bat | a mammal; the others are birds
Mercury, Venus, Mars | Moon | a satellite; the others are planets
Tabla, Dholak, Mridangam | Flute | a wind instrument; the others are drums
3, 5, 7 | 9 | not a prime number; the others are prime
16, 36, 100 | 40 | not a perfect square; the others are`.split('\n').map((l) => l.split(' | '));
const FAMILY = `Ravi says, "She is the daughter of my grandfather's only son." How is she related to Ravi? | Sister | Cousin; Aunt; Niece | Grandfather's only son is Ravi's father (taking the father's side), so she is his sister.
Pointing to a man, Sita says, "He is my mother's only brother." How is the man related to Sita? | Uncle | Cousin; Father; Grandfather | A mother's brother is an uncle.
A is the father of B. B is the sister of C. How is A related to C? | Father | Brother; Uncle; Grandfather | B and C have the same parents, so A is the father of C.
P is the mother of Q, and Q is the father of R. How is P related to R? | Grandmother | Mother; Aunt; Sister | The mother of one's father is one's grandmother.
X is the brother of Y, and Y is the mother of Z. How is X related to Z? | Uncle | Father; Brother; Cousin | A mother's brother is an uncle.`.split('\n').map((l) => l.split(' | '));
const LOGIC = `All roses are flowers. All flowers are plants. | All roses are plants. | All plants are roses.; No rose is a plant.; All flowers are roses.
No cat is a dog. All poodles are dogs. | No poodle is a cat. | All poodles are cats.; Some cats are poodles.; All dogs are poodles.
All pilots are graduates. Meena is a pilot. | Meena is a graduate. | All graduates are pilots.; Meena is not a graduate.; Only Meena is a pilot.
All squares are rectangles. No circle is a rectangle. | No circle is a square. | All rectangles are squares.; Some circles are squares.; All circles are squares.
All members voted. Arun did not vote. | Arun is not a member. | Arun is a member.; No member voted.; Everyone who voted is Arun.`.split('\n').map((l) => l.split(' | '));
const ord = (n) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'}`;
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const REASONING = [
  (r) => { const a = r.int(2, 15), d = r.int(3, 12); const s = [0, 1, 2, 3, 4].map((i) => a + i * d); return q('Number Series', 'Equal steps', 'easy', `Find the next number: ${s.join(', ')}, ?`, a + 5 * d, [a + 5 * d + 1, a + 6 * d, a + 5 * d - 2], `Each number is ${d} more than the one before.`); },
  (r) => { const a = r.int(1, 6), k = r.pick([2, 3]); const s = [0, 1, 2, 3].map((i) => a * k ** i); return q('Number Series', 'Multiplying', 'easy', `Find the next number: ${s.join(', ')}, ?`, a * k ** 4, [a * k ** 3 + k, a * k ** 4 + k, a * k ** 5], `Each number is ${k} times the one before.`); },
  (r) => { const a = r.int(1, 8), c = r.int(0, 5); const f = (i) => (a + i) ** 2 + c; return q('Number Series', 'Squares', 'medium', `Find the next number: ${[0, 1, 2, 3].map(f).join(', ')}, ?`, f(4), [f(4) + 2, f(5), f(4) - 3], `The numbers are ${a}², ${a + 1}², ${a + 2}² … ${c ? `plus ${c}` : ''}. The next is ${f(4)}.`); },
  (r) => { const a = r.int(1, 9), d = r.int(1, 4); const s = [a]; for (let i = 0; i < 5; i++) s.push(s[i] + d + i); return q('Number Series', 'Growing steps', 'medium', `Find the next number: ${s.slice(0, 5).join(', ')}, ?`, s[5], [s[5] + 1, s[5] - 1, s[5] + 3], `The steps are ${d}, ${d + 1}, ${d + 2}, ${d + 3}; the next step is ${d + 4}, which gives ${s[5]}.`); },
  (r) => { const w = r.pick(WORDS), v = r.pick(WORDS.filter((x) => x !== w)), k = r.pick([1, 2, 3, -1, -2]); return q('Coding', 'Letter shift', 'medium', `In a code, ${w} is written as ${shift(w, k)}. How is ${v} written in that code?`, shift(v, k), [shift(v, k + 1), shift(v, -k), shift(v, k + 2)], `Each letter moves ${Math.abs(k)} place(s) ${k > 0 ? 'forward' : 'back'}, so ${v} becomes ${shift(v, k)}.`); },
  (r) => { const [a, b, c] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]); const [x, y] = r.pick([['north', 'east'], ['south', 'west'], ['north', 'west'], ['south', 'east']]); return q('Direction Sense', 'Shortest distance', 'medium', `Asha walks ${a} km ${x} and then ${b} km ${y}. How far is she from the start, in a straight line?`, c, [a + b, b - a, c + 1], `The paths make a right angle, so the distance is √(${a}² + ${b}²) = ${c} km.`, ' km'); },
  (r) => { const n = r.int(20, 50), k = r.int(5, n - 5); return q('Ranking', 'Position in a row', 'easy', `In a row of ${n} students, Imran is ${ord(k)} from the left. His position from the right is:`, ord(n - k + 1), [n - k, n - k + 2, k].map(ord), `Position from the right = ${n} − ${k} + 1 = ${n - k + 1}.`); },
  (r) => { const d = r.int(0, 6), n = r.int(10, 99); return q('Calendar', 'Day of the week', 'medium', `Today is ${DAYS[d]}. What day will it be after ${n} days?`, DAYS[(d + n) % 7], [1, 2, 3, 4].map((x) => DAYS[(d + n + x) % 7]), `${n} = 7 × ${Math.floor(n / 7)} + ${n % 7}, so move ${n % 7} day(s) ahead: ${DAYS[(d + n) % 7]}.`); },
  (r) => { const h = r.int(1, 11); const a = Math.min(h * 30, 360 - h * 30); return q('Clock', 'Angle between the hands', 'medium', `The smaller angle between the hands of a clock at ${h} o'clock is:`, a, [a + 15, a + 30, a > 30 ? a - 30 : a + 60], `Each hour mark is 30° from the next, so the angle is ${a}°.`, '°'); },
  (r) => { const [a, ans, w] = r.pick(PAIRS); return q('Analogy', 'Word pairs', 'easy', `${a} is most like which pair?`, ans, w.split('; '), `The two words in ${ans} are linked in the same way as in ${a}.`); },
  (r) => { const [three, ans, why] = r.pick(ODD); return q('Classification', 'Odd one out', 'easy', `Which one is different from the others: ${r.shuffle([...three.split(', '), ans]).join(', ')}?`, ans, three.split(', '), `${ans} is ${why}.`); },
  (r) => { const [s, ans, w, why] = r.pick(FAMILY); return q('Blood Relations', 'Family', 'medium', s, ans, w.split('; '), why); },
  (r) => { const [s, ans, w] = r.pick(LOGIC); return q('Logic', 'Conclusions', 'medium', `${s} Which conclusion must be true?`, ans, w.split('; '), `Only "${ans}" follows from the statements.`); },
];

