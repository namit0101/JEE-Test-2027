// English questions for the NDA (GAT) and CUET sets. All sentences and passages were written for this portal.
// Drafts written with AI help. A teacher has not checked them yet.
import { tbl, lines } from '../neet/table.js';

const words = (topic, forward, reverse, ...groups) => groups.map((g) => tbl('Vocabulary', topic, forward, reverse, g));

// In each group no two words are close in meaning, so a wrong option can never also be right.
export const SYNONYMS = words('Synonyms', 'Choose the word nearest in meaning to "{}".', 'Which word is nearest in meaning to "{}"?', `
abandon ~ desert
brave ~ courageous
candid ~ frank
diligent ~ hardworking
enormous ~ huge
feeble ~ weak
genuine ~ authentic
hostile ~ unfriendly
imitate ~ copy
jovial ~ cheerful`, `
lucid ~ clear
meagre ~ scanty
novice ~ beginner
obstinate ~ stubborn
prohibit ~ forbid
rapid ~ swift
serene ~ calm
tedious ~ boring
vacant ~ empty
wrath ~ anger`, `
adversity ~ hardship
benevolent ~ kind
conceal ~ hide
deficient ~ lacking
eloquent ~ fluent
famous ~ renowned
gather ~ collect
hazardous ~ dangerous
insolent ~ rude
liberate ~ free`, `
mitigate ~ lessen
nimble ~ agile
opulent ~ wealthy
peculiar ~ strange
reluctant ~ unwilling
sacred ~ holy
timid ~ shy
vanquish ~ defeat
wise ~ sagacious
zeal ~ enthusiasm`, `
acquire ~ obtain
brief ~ short
commence ~ begin
drowsy ~ sleepy
eminent ~ distinguished
fragile ~ breakable
harsh ~ severe
inquisitive ~ curious
pious ~ devout
rectify ~ correct`, `
adequate ~ sufficient
bewilder ~ confuse
compel ~ force
eradicate ~ uproot
futile ~ useless
impartial ~ unbiased
lethal ~ deadly
memorable ~ unforgettable
postpone ~ defer
vigilant ~ watchful`);

export const ANTONYMS = words('Antonyms', 'Choose the word opposite in meaning to "{}".', 'Which word is opposite in meaning to "{}"?', `
ancient ~ modern
bold ~ cowardly
construct ~ demolish
expand ~ contract
generous ~ stingy
humble ~ arrogant
optimistic ~ pessimistic
permanent ~ temporary
transparent ~ opaque
victory ~ defeat`, `
accept ~ reject
barren ~ fertile
conceal ~ reveal
drought ~ flood
encourage ~ dishearten
guilty ~ innocent
artificial ~ natural
major ~ minor
rigid ~ flexible
scarce ~ plentiful`, `
ascend ~ descend
compulsory ~ optional
dawn ~ dusk
export ~ import
friend ~ foe
genuine ~ fake
hasty ~ unhurried
include ~ omit
lenient ~ strict
simple ~ complex`, `
advance ~ retreat
blunt ~ sharp
cruel ~ merciful
diminish ~ increase
extravagant ~ thrifty
lazy ~ industrious
praise ~ blame
rural ~ urban
shallow ~ deep
union ~ separation`, `
absent ~ present
borrow ~ lend
create ~ destroy
eager ~ indifferent
hollow ~ solid
maximum ~ minimum
obey ~ defy
private ~ public
sorrow ~ joy
wax ~ wane`);

const phrase = (topic, forward, reverse, ...groups) => groups.map((g) => tbl('Vocabulary', topic, forward, reverse, g));
export const IDIOMS = phrase('Idioms and phrases', 'The idiom "{}" means:', 'Which idiom means "{}"?', `
a piece of cake ~ something very easy
to burn the midnight oil ~ to work late into the night
to let the cat out of the bag ~ to reveal a secret
once in a blue moon ~ very rarely
to turn a deaf ear ~ to refuse to listen
to hit the nail on the head ~ to say exactly the right thing
to bury the hatchet ~ to make peace
to be in hot water ~ to be in trouble`, `
to beat about the bush ~ to avoid the main point
a white elephant ~ a costly but useless possession
to turn over a new leaf ~ to change one's behaviour for the better
to break the ice ~ to start a conversation
to add fuel to the fire ~ to make a bad situation worse
at the eleventh hour ~ at the last possible moment
to have cold feet ~ to become nervous before doing something
a bolt from the blue ~ a sudden and unexpected event`, `
to throw in the towel ~ to give up
to keep an eye on ~ to watch carefully
to pull someone's leg ~ to tease someone
crocodile tears ~ false sorrow
to spill the beans ~ to give away a secret
to make both ends meet ~ to live within one's income
to call a spade a spade ~ to speak plainly
to blow one's own trumpet ~ to praise oneself`);

export const ONE_WORD = phrase('One-word substitution', 'Choose one word for: {}.', 'What does the word "{}" mean?', `
a person who loves books ~ bibliophile
a person who does not believe in God ~ atheist
a person who can use both hands equally well ~ ambidextrous
a government by the people ~ democracy
a life story written by oneself ~ autobiography
a place where birds are kept ~ aviary
a speech made without preparation ~ extempore
a person who eats no meat ~ vegetarian`, `
a person who looks at the bright side of things ~ optimist
a disease that spreads over a large area ~ epidemic
that which cannot be heard ~ inaudible
a person who walks on foot ~ pedestrian
the killing of a king ~ regicide
a person who speaks many languages ~ polyglot
a place where bees are kept ~ apiary
a remedy for all diseases ~ panacea`, `
that which cannot be read ~ illegible
a child whose parents are dead ~ orphan
government by a small group ~ oligarchy
a person new to a job or skill ~ novice
that which cannot be avoided ~ inevitable
an animal that lives on land and in water ~ amphibian
a person who collects stamps ~ philatelist
a list of books ~ catalogue`);

const L = (s) => lines(s).map((l) => l.split(' | '));

const FILL = L(`
She has been living in Pune ____ 2019. | since | for, from, by
He has been waiting ____ two hours. | for | since, from, until
The committee is composed ____ nine members. | of | with, by, from
She is good ____ mathematics. | at | on, over, by
The boy was accused ____ theft. | of | for, with, about
He is senior ____ me by two years. | to | than, from, over
We must abide ____ the rules. | by | with, on, to
The old man died ____ malaria. | of | with, by, for
She is fond ____ music. | of | with, for, at
The thief jumped ____ the wall and ran away. | over | in, at, of
He insisted ____ paying the bill. | on | for, at, to
The train arrived ____ the station on time. | at | to, into, on
She prefers tea ____ coffee. | to | than, over, from
Neither Ravi nor his brothers ____ present yesterday. | were | was, is, has been
Each of the students ____ given a book. | was | were, are, have been
If I ____ you, I would accept the offer. | were | am, was being, will be
By the time we reached the hall, the film ____. | had started | has started, starts, will start
He is ____ honest man. | an | a, the, some
The Ganga is ____ longest river in India. | the | a, an, any
The news ____ too good to be true. | was | were, are, have been
You had better ____ a doctor. | see | to see, seeing, seen
I look forward to ____ you. | meeting | meet, met, have met
He ran fast ____ he should miss the bus. | lest | unless, until, if
____ he was ill, he attended the meeting. | Although | Because, Unless, Since
There is hardly ____ water left in the bottle. | any | some, no, many
The teacher made the boys ____ the sentence again. | write | to write, writing, wrote
This is the boy ____ won the first prize. | who | whom, which, whose
A flock of sheep ____ grazing on the hill. | was | have, are being, have been
The soldiers fought ____ to save the fort. | bravely | brave, bravery, braver
Her ____ of the poem moved everyone. | recitation | recite, reciting, recited`);

// Three parts of a sentence, the wrong part (1-3, or 0 for no error) and the reason.
const ERRORS = L(`
Each of the boys | have finished | his homework. | 2 | "Each" is singular, so use "has finished".
She is one of the best | singer | in our school. | 2 | "One of the" takes a plural noun: "singers".
He did not | went to school | yesterday. | 2 | After "did not" use the base form: "go to school".
The furnitures | in this room | looked very old. | 1 | "Furniture" has no plural form.
I have seen | that film | last week. | 1 | With a past time such as "last week" use the simple past: "I saw".
He is more taller | than | his elder brother. | 1 | Do not use two comparatives: "He is taller".
Bread and butter | are my usual | breakfast. | 2 | "Bread and butter" is one dish here, so use "is my usual".
The sun rises | in the east and | set in the west. | 3 | The verb must agree with "the sun": "sets".
Unless you do not | work hard, | you will fail. | 1 | "Unless" already means "if not": "Unless you".
She asked me | that why | I was late. | 2 | Do not use "that" before "why".
My father gave me | many advices | before I left home. | 2 | "Advice" has no plural: "much advice".
The quality of | these mangoes | are not good. | 3 | The subject is "quality": "is not good".
He has been ill | since | five days. | 2 | Use "for" with a length of time.
No sooner did the bell ring | when the students | ran out. | 2 | "No sooner" is followed by "than".
The captain, with all his players, | was | on the field. | 0 | The subject is "the captain", so "was" is right.
Neither of the two answers | is | correct. | 0 | "Neither" is singular, so "is" is right.
Mathematics | is | my favourite subject. | 0 | "Mathematics" takes a singular verb.
If he had worked harder, | he would have | passed the test. | 0 | The third conditional is used correctly.
The police | have arrested | the thief. | 0 | "Police" takes a plural verb.
I am knowing | the answer | to this question. | 1 | "Know" is not used in the continuous form: "I know".
He entered into | the room | without knocking. | 1 | "Enter" needs no preposition here: "He entered".
We discussed about | the matter | for an hour. | 1 | "Discuss" needs no preposition: "We discussed".
She speaks | English | very good. | 3 | An adverb is needed: "very well".
The boy who sits beside me | are | from Assam. | 2 | The subject is "the boy": "is".
One should do | your duty | with care. | 2 | "One" is followed by "one's".`);

// Sentences in four parts, in the right order.
const ORDER = L(`
The old fort | which stood on the hill | was built by a king | who ruled three hundred years ago.
When the rain stopped, | the children ran outside | to see whose paper boat | would float the longest.
Because the bridge was broken, | the villagers had to walk | nearly ten kilometres | to reach the market.
The scientist worked for years | in a small laboratory | before the world | took notice of her discovery.
If you read a little every day, | you will finish the book | long before the examination | begins in March.
The soldier wrote a letter | in which he told his mother | that he would return | to help with the harvest.
Although the road was long, | the travellers kept walking | because they wished to reach home | before dark.
The teacher asked the class | to write a short essay | on the importance of trees | in our towns.
As soon as the whistle blew, | the runners shot forward | and raced towards the line | that marked the finish.
The doctor advised the patient | to walk every morning | and to avoid food | that was too oily.
Hearing the noise, | the watchman picked up his torch | and hurried to the gate | where a cow was standing.
The farmer sowed his seeds early | because he had been warned | that the rains | might fail that year.
After the match was over, | the two captains shook hands | and thanked the crowd | for its support.
The library was so quiet | that one could hear | the ticking of the clock | on the far wall.
The boat drifted slowly | down the river | until it came to rest | against a fallen tree.
Honesty may not always bring | quick success, | but it earns a respect | that lasts for life.
The young pilot checked every instrument | twice | before he asked for permission | to take off.
The birds had flown so far | that they rested for two days | on the roof of a school | whose children brought them grain.`);

const base = (topic, difficulty) => ({ chapter: topic === 'Sentence order' ? 'Cohesion in Text' : 'Grammar and Usage', topic, difficulty });
export const FILL_BLANKS = [(r) => { const [s, ans, wrong] = r.pick(FILL);
  return { ...base('Choosing the correct word', 'easy'), content: `Choose the correct word for the blank:\n${s}`, ans, wrong: wrong.split(', '), solution: `The correct sentence is: ${s.replace('____', ans)}` }; }];
export const SPOT_ERROR = [(r) => { const [a, b, c, n, why] = r.pick(ERRORS); const parts = [a, b, c, 'No error'];
  const i = n === '0' ? 3 : Number(n) - 1;
  return { ...base('Spotting errors', 'medium'), content: `Which part of the sentence has an error?\n${a} / ${b} / ${c}`, ans: parts[i], wrong: parts.filter((_, k) => k !== i), solution: why }; }];
export const SENTENCE_ORDER = [(r) => { const parts = r.pick(ORDER); const at = r.shuffle([0, 1, 2, 3]); // at[k] = the part shown as letter k
  const code = (perm) => perm.map((k) => 'PQRS'[k]).join(' ');
  const right = code(parts.map((_, i) => at.indexOf(i)));
  const wrong = new Set(); while (wrong.size < 3) { const c = code([at.indexOf(0), ...r.shuffle([1, 2, 3].map((k) => at.indexOf(k)))]); if (c !== right) wrong.add(c); } // the first part is easy to see, so every option starts with it
  return { ...base('Sentence order', 'medium'), content: ['Put the parts in the right order to make a good sentence:', ...at.map((k, i) => `${'PQRS'[i]}: ${parts[k].replace(/[.,]$/, '')}`)].join('\n'),
    ans: right, wrong: [...wrong], solution: `The sentence is: ${parts.join(' ')}` }; }];

const P = (kind, text, qs) => ({ kind, text, qs: L(qs) });
// Question | answer | three wrong options, split by ;
export const PASSAGES = [
  P('factual', 'Honeybees live in large groups called colonies. A colony has one queen, a few hundred drones and many thousands of workers. The queen lays the eggs. The workers, all of them female, clean the hive, feed the young, guard the entrance and collect nectar. When a worker finds a rich patch of flowers, she returns and performs a dance. The angle of the dance shows the direction of the flowers, and its length shows how far away they are. In this way the whole colony can share the discovery of a single bee.', `
Who lays the eggs in a colony? | The queen | The workers; The drones; All the bees
What does the length of the dance show? | How far away the flowers are | The colour of the flowers; The number of bees needed; The time of day
Which statement about workers is true? | They are all female | They are fewer than the drones; They lay most of the eggs; They never leave the hive
The word "rich" in the passage means: | having plenty | wealthy in money; heavy; costly
The main idea of the passage is that: | bees live and work as a team | bees are dangerous; honey is good for health; queens do all the work`),
  P('factual', 'Salt was once so valuable that it was used in trade almost like money. Before refrigerators existed, salt was the best way to stop meat and fish from spoiling, because it draws out the water that germs need. Towns grew rich beside salt mines, and rulers taxed salt to fill their treasuries. In India the salt tax became a symbol of unfair rule, and in 1930 Mahatma Gandhi walked to the sea at Dandi to make salt in protest. Today salt is cheap, and doctors warn us not to eat too much of it.', `
Why does salt stop food from spoiling? | It removes the water that germs need | It makes food cold; It adds vitamins; It changes the colour of food
Why did rulers tax salt? | To collect money | To improve health; To protect the mines; To help the poor
What did the march to Dandi oppose? | The salt tax | The use of refrigerators; The sale of fish; Salt mining by machines
The word "treasuries" refers to: | stores of public money | salt mines; kitchens; ships
What do doctors say today? | We should not eat too much salt | Salt should be taxed again; Salt has no effect on health; Everyone needs more salt`),
  P('factual', 'A desert is not simply a hot place; it is a place that receives very little rain. Antarctica, covered with ice, is the largest desert on Earth. Plants and animals of dry lands have clever ways to save water. The cactus stores water in its thick stem, and its leaves have become spines, which lose very little moisture. Many small animals stay underground during the day and come out only at night. The camel can go for days without drinking, and its broad feet do not sink into the sand.', `
What makes a place a desert? | Very little rain | Great heat; Loose sand; The absence of animals
Which is the largest desert according to the passage? | Antarctica | The Sahara; The Thar; The Gobi
Where does a cactus store water? | In its stem | In its spines; In its flowers; In its seeds
Why do many small desert animals come out at night? | To avoid the heat of the day | To look for camels; To collect rain; To find ice
The word "moisture" means: | water in small amounts | heat; sand; food`),
  P('factual', 'The first bicycles had no pedals. The rider sat on a wooden bar between two wheels and pushed the ground with his feet. Pedals came later, and for a time the front wheel was made very large so that one turn of the pedals would carry the rider a long way. These tall machines were fast but unsafe, because a small stone could throw the rider over the front. The chain solved the problem. It allowed both wheels to be the same size, and the "safety bicycle" of the 1880s looks much like the bicycle we ride today.', `
How did riders move the first bicycles? | By pushing the ground with their feet | By turning a chain; By using a sail; By pedalling the front wheel
Why was the front wheel made very large? | To travel farther with each turn | To look attractive; To make the ride safer; To carry goods
Why were the tall machines unsafe? | The rider could be thrown over the front | The chain often broke; The brakes were too strong; They were too slow
What did the chain make possible? | Wheels of equal size | Riding without pedals; Larger front wheels; Wooden frames
What is the passage mainly about? | How the bicycle developed | How to repair a bicycle; Why bicycles are cheap; Famous bicycle races`),
  P('narrative', 'Meera had missed the last bus. The road was empty, and the only light came from a tea stall at the corner. The old man who ran it was closing his shutters, but he stopped when he saw her. "Sit," he said, and put the kettle back on the fire. He asked no questions. When the tea was ready he telephoned his son, who drove a taxi. Within half an hour Meera was at her own door. She reached for her purse, but the driver shook his head. "Father says you are to pay it forward," he said, and drove away.', `
Why was Meera on the empty road? | She had missed the last bus | She was looking for the stall; She had lost her purse; She was meeting a friend
What was the old man doing when she arrived? | Closing his shop | Drinking tea; Driving a taxi; Talking to his son
How did Meera get home? | In the taxi of the old man's son | By bus; On foot; With a neighbour
What does "pay it forward" mean here? | Help someone else in turn | Pay before the journey; Send the money later; Pay double the fare
Which word best describes the old man? | Kind | Curious; Greedy; Careless`),
  P('narrative', 'On the morning of the race Arjun found that one of his shoes had split along the side. There was no time to buy another pair. His rival Kabir, who was tying his own laces nearby, looked at the shoe and then opened his bag. "They are old, but they will hold," he said, and held out a spare pair. Arjun ran in them and finished second, one step behind Kabir. At the prize-giving Kabir called him up to the stage. "I wanted to win a race," he told the crowd, "not a walk."', `
What was Arjun's problem? | His shoe was torn | He was late; He had hurt his foot; He had forgotten his number
Who helped Arjun? | Kabir | His coach; A shopkeeper; A stranger in the crowd
Who won the race? | Kabir | Arjun; Neither of them; Both together
What did Kabir mean by his last words? | He wanted a fair contest | He disliked walking; The race was too short; He was tired
The word "rival" means: | competitor | relative; teacher; follower`),
  P('narrative', 'Every evening Grandfather wound the tall clock in the hall, and every evening little Tara asked him why. "Because it forgets," he would say. One winter he fell ill and lay in his room for a week. On the first night the house was strangely silent, and Tara could not sleep. She climbed on a stool, found the key and turned it slowly, counting as he did. The ticking began again. In the morning Grandfather was sitting up. "I heard it," he said. "I knew then that the house was in good hands."', `
What did Grandfather do every evening? | He wound the clock | He told a story; He locked the door; He counted money
Why was the house silent on the first night? | The clock had stopped | Everyone had left; It was snowing; Tara was asleep
What did Tara do? | She wound the clock herself | She called a doctor; She hid the key; She woke her grandfather
What did Grandfather feel in the morning? | Pride in Tara | Anger with Tara; Fear of the dark; Sorrow for the clock
"In good hands" means: | well cared for | newly built; full of people; easy to clean`),
  P('narrative', 'The boatman had crossed the river ten thousand times, and he did not like the look of the sky. "We wait," he told the passengers. A merchant with a heavy case protested loudly. He had a meeting, he said, and he would pay double. The boatman sat down on an upturned basket and began to mend a net. Twenty minutes later the wind came down the valley like a wall, and the far bank vanished behind the rain. No one spoke. When it had passed, the merchant picked up his case and took his seat quietly at the back.', `
Why did the boatman refuse to leave? | He expected a storm | He wanted more money; The boat was broken; He was tired
What did the merchant offer? | To pay double | To row the boat; To buy the net; To wait until evening
What does "vanished" mean? | disappeared | shone; moved closer; broke
Why was the merchant quiet at the end? | He saw that the boatman had been right | He had lost his case; He was asleep; He had missed his meeting
What quality does the boatman show? | Good judgement | Pride in his wealth; Fear of water; Love of argument`),
  P('literary', 'The garden in October is like a guest who will not say goodbye. The roses have gone, yet one bud, late and foolish, opens against the wall as though it were spring. The leaves come down without hurry, and each seems to choose its own place on the grass. I sweep them into heaps, and the wind, which has a sense of humour, scatters them again. I have stopped minding. There is a kind of peace in work that can never be finished, for nobody can ask you when it will be done.', `
To what does the writer compare the garden? | A guest who is slow to leave | A foolish child; A finished task; A heap of leaves
Why is the bud called "foolish"? | It opens at the wrong time of year | It has no scent; It grows on the grass; It is too small
What does the wind do? | Scatters the heaps of leaves | Breaks the wall; Brings the rain; Opens the roses
How does the writer feel about the endless work? | At peace | Angry; Ashamed; Afraid
"The wind has a sense of humour" is an example of: | personification | rhyme; exaggeration of number; a question`),
  P('literary', 'Books are patient friends. They do not sulk when we neglect them, nor do they boast when we return. A book read at fifteen and again at forty is not the same book, though not a letter has moved; it is the reader who has travelled. That is why I never give away the novels of my youth. Between their pages, along with a bus ticket and a pressed flower, I sometimes meet the boy I used to be, and we look at each other with some surprise.', `
Why does the writer call books "patient"? | They wait without complaint | They are long; They are hard to read; They are cheap
Why does a book seem different at forty? | The reader has changed | The letters have moved; The pages are lost; It has been printed again
What does the writer keep between the pages? | A bus ticket and a flower | A letter and a coin; A photograph; A map
Whom does the writer "meet" in the old novels? | His younger self | An old teacher; The author; His son
The word "neglect" means: | fail to care for | lend; praise; repair`),
  P('literary', 'The city never truly sleeps; it only lowers its voice. After midnight the great roads, which roared all day, begin to murmur. A milk van passes, then a policeman on a bicycle, then a dog with important business of its own. High in a dark building one window is still yellow, and I wonder who sits behind it: a student, a nurse, a poet, a man who cannot find his spectacles. By four o\'clock the first sweepers are out, and with long, soft strokes they rub away yesterday.', `
What happens to the city after midnight? | It becomes quieter | It falls completely silent; It becomes more crowded; It grows brighter
What does the writer see high in a building? | One lighted window | A policeman; A milk van; A dog
What do the sweepers "rub away"? | The dirt of the day before | The paint on the road; The names of shops; The light
"It only lowers its voice" suggests that the city is like: | a person | a machine; a river; a book
The tone of the passage is: | thoughtful and gentle | angry; frightened; official`),
  P('literary', 'My grandmother measured time in seasons, not in hours. "When the mangoes come," she would say, or "after the second rain," and we understood her perfectly. She owned a wristwatch, a gift from my uncle, but she kept it in a drawer, wrapped in a handkerchief, as if it might catch cold. Hurry, to her, was a kind of bad manners. The bread rose when it was ready; the guests came when they came. I, who run from one appointment to the next, have never been as punctual as she was.', `
How did the grandmother measure time? | By the seasons | By the wristwatch; By the radio; By the sun's shadow
Where did she keep the watch? | In a drawer | On her wrist; On the wall; In the kitchen
What did she think of hurry? | It was bad manners | It was necessary; It was a virtue; It was amusing
What does the last sentence suggest? | A calm life can still be a well-ordered one | The writer owns a better watch; The grandmother was always late; Appointments are pleasant
The word "punctual" means: | on time | polite; slow; proud`),
];

/** All five questions of a passage, as ready questions (each repeats the passage). */
export const passageQuestions = (p) => p.qs.map(([question, ans, wrong]) => ({
  chapter: 'Reading Comprehension', topic: `${p.kind[0].toUpperCase()}${p.kind.slice(1)} passage`, difficulty: 'medium',
  content: `Read the passage and answer the question.\n${p.text}\n\n${question}`, ans, wrong: wrong.split('; '), solution: `The passage supports the answer: ${ans}.`,
}));
