// General knowledge fact tables: history and polity, geography, general science, general awareness.
// Only facts that do not change from month to month. Drafts written with AI help; no teacher has checked them yet.
import { tbl } from '../neet/table.js';

export const HISTORY = [
  tbl('Ancient and Medieval India', 'Founders of dynasties', 'The founder of the {} was:', '{} founded the:', `
Maurya dynasty ~ Chandragupta Maurya
Gupta dynasty ~ Sri Gupta
Slave dynasty of Delhi ~ Qutb-ud-din Aibak
Khalji dynasty ~ Jalal-ud-din Khalji
Tughlaq dynasty ~ Ghiyas-ud-din Tughlaq
Sayyid dynasty ~ Khizr Khan
Lodi dynasty ~ Bahlul Lodi
Mughal dynasty in India ~ Babur
Satavahana dynasty ~ Simuka`),
  tbl('Ancient and Medieval India', 'Books and writers', 'The writer of {} was:', '{} wrote:', `
Arthashastra ~ Kautilya
Indica ~ Megasthenes
Rajatarangini ~ Kalhana
Ain-i-Akbari ~ Abul Fazl
Harshacharita ~ Banabhatta
Mudrarakshasa ~ Vishakhadatta
Abhijnanasakuntalam ~ Kalidasa
Gita Govinda ~ Jayadeva
Humayun-nama ~ Gulbadan Begum
Mahabhashya ~ Patanjali`),
  tbl('Ancient and Medieval India', 'Harappan sites and rivers', 'The Harappan site {} stood near the river:', 'Which Harappan site stood near the river {}?', `
Harappa ~ Ravi
Mohenjo-daro ~ Indus
Kalibangan ~ Ghaggar
Lothal ~ Bhogava
Ropar ~ Sutlej`),
  tbl('Ancient and Medieval India', 'Monuments and builders', 'Who had {} built?', 'Which of these was built by {}?', `
the Taj Mahal ~ Shah Jahan
Fatehpur Sikri ~ Akbar
the Charminar ~ Muhammad Quli Qutb Shah
the Brihadeeswara temple at Thanjavur ~ Rajaraja Chola I
the Kailasa temple at Ellora ~ Krishna I
the Sun temple at Konark ~ Narasimhadeva I
the Alai Darwaza in Delhi ~ Alauddin Khalji`),
  tbl('Ancient and Medieval India', 'Years of battles', 'In which year was the {} fought?', 'Which battle was fought in {}?', `
First Battle of Panipat ~ 1526
Battle of Khanwa ~ 1527
Second Battle of Panipat ~ 1556
Battle of Talikota ~ 1565
Battle of Haldighati ~ 1576
Battle of Plassey ~ 1757
Battle of Wandiwash ~ 1760
Third Battle of Panipat ~ 1761
Battle of Buxar ~ 1764`),
  tbl('Freedom Movement', 'Years of events', 'In which year did this happen: {}?', 'Which event happened in {}?', `
the first session of the Indian National Congress ~ 1885
the partition of Bengal by Curzon ~ 1905
the founding of the Muslim League ~ 1906
the Surat split of the Congress ~ 1907
Gandhi's return to India from South Africa ~ 1915
the Lucknow Pact ~ 1916
the Champaran Satyagraha ~ 1917
the Jallianwala Bagh massacre ~ 1919
the Chauri Chaura incident ~ 1922
the Dandi March ~ 1930
the Poona Pact ~ 1932
the Quit India Movement ~ 1942`),
  tbl('Freedom Movement', 'Societies and founders', 'Who founded the {}?', '{} founded the:', `
Brahmo Samaj ~ Raja Rammohan Roy
Arya Samaj ~ Swami Dayananda Saraswati
Ramakrishna Mission ~ Swami Vivekananda
Satyashodhak Samaj ~ Jyotirao Phule
Servants of India Society ~ Gopal Krishna Gokhale
Forward Bloc ~ Subhas Chandra Bose
Prarthana Samaj ~ Atmaram Pandurang`),
  tbl('Freedom Movement', 'Slogans', 'The slogan {} is linked with:', 'Which slogan is linked with {}?', `
"Swaraj is my birthright and I shall have it" ~ Bal Gangadhar Tilak
"Give me blood and I will give you freedom" ~ Subhas Chandra Bose
"Do or Die" ~ Mahatma Gandhi
"Jai Jawan, Jai Kisan" ~ Lal Bahadur Shastri
"Back to the Vedas" ~ Swami Dayananda Saraswati`),
  tbl('Freedom Movement', 'Newspapers and journals', 'Who started or edited {}?', 'Which paper is linked with {}?', `
Kesari ~ Bal Gangadhar Tilak
Young India ~ Mahatma Gandhi
Al-Hilal ~ Abul Kalam Azad
New India ~ Annie Besant
Mooknayak ~ B. R. Ambedkar
Sambad Kaumudi ~ Raja Rammohan Roy
Comrade ~ Mohammad Ali
National Herald ~ Jawaharlal Nehru`),
  tbl('British Rule', 'Acts of the Governors-General and Viceroys', '{} is linked with:', 'Which of these is linked with {}?', `
the Permanent Settlement of Bengal ~ Lord Cornwallis
the Subsidiary Alliance ~ Lord Wellesley
the ban on sati in 1829 ~ Lord William Bentinck
the Doctrine of Lapse ~ Lord Dalhousie
the Vernacular Press Act ~ Lord Lytton
the Ilbert Bill ~ Lord Ripon
the partition of Bengal ~ Lord Curzon
the last Viceroyalty of India ~ Lord Mountbatten`),
  tbl('British Rule', 'Leaders of the Revolt of 1857', 'In the Revolt of 1857, the leader at {} was:', 'In the Revolt of 1857, {} led the rebels at:', `
Kanpur ~ Nana Saheb
Lucknow ~ Begum Hazrat Mahal
Jhansi ~ Rani Lakshmibai
Bareilly ~ Khan Bahadur Khan
Jagdishpur in Bihar ~ Kunwar Singh`),
  tbl('Independent India', 'Movements and leaders', 'Who is most closely linked with the {}?', '{} is most closely linked with the:', `
Bhoodan movement ~ Vinoba Bhave
Total Revolution of 1974 ~ Jayaprakash Narayan
Chipko movement ~ Sunderlal Bahuguna
Narmada Bachao Andolan ~ Medha Patkar
Green Revolution in India ~ M. S. Swaminathan
White Revolution ~ Verghese Kurien
joining of the princely states to India ~ Sardar Vallabhbhai Patel`),
  tbl('Constitution of India', 'Parts of the Constitution', 'Which Part of the Constitution deals with {}?', 'What does {} of the Constitution deal with?', `
citizenship ~ Part II
Fundamental Rights ~ Part III
Directive Principles of State Policy ~ Part IV
Fundamental Duties ~ Part IVA
the Panchayats ~ Part IX
the Municipalities ~ Part IXA
emergency provisions ~ Part XVIII
amendment of the Constitution ~ Part XX`),
  tbl('Constitution of India', 'Articles of the Constitution', '{} is dealt with in:', 'What does {} of the Constitution deal with?', `
Equality before the law ~ Article 14
Abolition of untouchability ~ Article 17
Protection of life and personal liberty ~ Article 21
The right to education ~ Article 21A
The right to constitutional remedies ~ Article 32
Organisation of village panchayats ~ Article 40
The uniform civil code ~ Article 44
The Finance Commission ~ Article 280
The Election Commission ~ Article 324
National emergency ~ Article 352
President's rule in a State ~ Article 356
Financial emergency ~ Article 360`),
  tbl('Constitution of India', 'Sources of the Constitution', 'From which country was the idea of {} taken?', 'Which feature was taken from {}?', `
Fundamental Rights ~ the United States of America
Directive Principles ~ Ireland
the parliamentary system ~ the United Kingdom
the Concurrent List ~ Australia
a federation with a strong centre ~ Canada
Fundamental Duties ~ the Soviet Union
the procedure for amendment ~ South Africa`),
  tbl('Independent India', 'Five-Year Plans', 'The main aim of the {} was:', 'Which plan had this main aim: {}?', `
First Five-Year Plan ~ growth of agriculture
Second Five-Year Plan ~ rapid growth of heavy industry
Fifth Five-Year Plan ~ removal of poverty and self-reliance
Eleventh Five-Year Plan ~ faster and more inclusive growth`),
  tbl('World History', 'Years in world history', 'In which year did this happen: {}?', 'Which event happened in {}?', `
the American Declaration of Independence ~ 1776
the fall of the Bastille ~ 1789
the Battle of Waterloo ~ 1815
the start of the First World War ~ 1914
the October Revolution in Russia ~ 1917
the Treaty of Versailles after the First World War ~ 1919
the start of the Second World War ~ 1939
the founding of the United Nations ~ 1945`),
  tbl('World History', 'People who changed the world', 'Who is linked with {}?', '{} is linked with:', `
the Protestant Reformation in Germany ~ Martin Luther
the sea route from Europe to India ~ Vasco da Gama
the voyage to the Americas in 1492 ~ Christopher Columbus
the painting Mona Lisa ~ Leonardo da Vinci
the book The Social Contract ~ Jean-Jacques Rousseau
the book The Wealth of Nations ~ Adam Smith
the spinning jenny ~ James Hargreaves
the improved steam engine ~ James Watt
the printing press with movable type in Europe ~ Johannes Gutenberg`),
];

/** Local time from longitude: 15 degrees = 1 hour. */
const localTime = (r) => { const k = r.int(1, 7), east = r.next() < 0.5, h = r.int(8, 11); const deg = 15 * k;
  const show = (x) => { const y = ((x % 24) + 24) % 24; return `${y % 12 || 12} ${y < 12 ? 'a.m.' : 'p.m.'}`; };
  const right = h + (east ? k : -k);
  return { chapter: 'The Earth', topic: 'Longitude and time', difficulty: 'medium', content: `It is ${show(h)} local time at the prime meridian (0°). What is the local time at ${deg}° ${east ? 'East' : 'West'}?`,
    ans: show(right), wrong: [h + (east ? -k : k), right + 1, right - 1, right + 2].map(show),
    solution: `The Earth turns 15° in 1 hour, so ${deg}° is ${k} hour(s). Places to the ${east ? 'east are ahead' : 'west are behind'}, so the time is ${show(right)}.` }; };

export const GEOGRAPHY = [
  tbl('India: Water and Power', 'Dams and rivers', 'The {} is built on the river:', 'Which dam is built on the river {}?', `
Bhakra Dam ~ Sutlej
Hirakud Dam ~ Mahanadi
Tehri Dam ~ Bhagirathi
Sardar Sarovar Dam ~ Narmada
Nagarjuna Sagar Dam ~ Krishna
Mettur Dam ~ Kaveri
Ukai Dam ~ Tapi
Salal Dam ~ Chenab
Jayakwadi Dam ~ Godavari`),
  tbl('India: Water and Power', 'Tributaries', 'The river {} is a tributary of the:', 'Which river is a tributary of the {}?', `
Yamuna ~ Ganga
Teesta ~ Brahmaputra
Tungabhadra ~ Krishna
Pranhita ~ Godavari
Kabini ~ Kaveri
Tawa ~ Narmada`),
  tbl('India: Land and Wildlife', 'National parks', '{} National Park is in:', 'Which national park is in {}?', `
Kaziranga ~ Assam
Jim Corbett ~ Uttarakhand
Gir ~ Gujarat
Sundarbans ~ West Bengal
Kanha ~ Madhya Pradesh
Ranthambore ~ Rajasthan
Bandipur ~ Karnataka
Periyar ~ Kerala
Keibul Lamjao ~ Manipur
Simlipal ~ Odisha
Namdapha ~ Arunachal Pradesh`),
  tbl('India: Land and Wildlife', 'Lakes', '{} Lake is in:', 'Which lake is in {}?', `
Chilika ~ Odisha
Wular ~ Jammu and Kashmir
Vembanad ~ Kerala
Loktak ~ Manipur
Sambhar ~ Rajasthan
Lonar ~ Maharashtra`),
  tbl('India: Land and Wildlife', 'Mountain passes', 'The {} pass is in:', 'Which pass is in {}?', `
Nathu La ~ Sikkim
Shipki La ~ Himachal Pradesh
Lipulekh ~ Uttarakhand
Bom Di La ~ Arunachal Pradesh`),
  tbl('India: Land and Wildlife', 'Soils of India', 'Which description fits {}?', 'Which soil fits this description: {}?', `
black soil ~ formed from lava and very good for cotton
alluvial soil ~ laid down by rivers in the northern plains
laterite soil ~ formed by heavy leaching in hot, wet areas
arid soil ~ sandy and salty, found in western Rajasthan
peaty soil ~ dark and rich in organic matter, found in very wet areas`),
  tbl('India: Industry and Trade', 'Minerals and places', '{} is known for:', 'Which place is known for {}?', `
Khetri ~ copper
Kolar ~ gold
Jharia ~ coal
Panna ~ diamonds
Digboi ~ petroleum
Jaduguda ~ uranium
Bailadila ~ iron ore`),
  tbl('India: Industry and Trade', 'Steel plants', 'The steel plant at {} is in:', 'Which steel plant is in {}?', `
Bhilai ~ Chhattisgarh
Rourkela ~ Odisha
Durgapur ~ West Bengal
Bokaro ~ Jharkhand
Salem ~ Tamil Nadu
Bhadravati ~ Karnataka`),
  tbl('India: Industry and Trade', 'Sea ports', 'The port of {} is in:', 'Which port is in {}?', `
Kandla ~ Gujarat
Mormugao ~ Goa
Paradip ~ Odisha
Kochi ~ Kerala
Visakhapatnam ~ Andhra Pradesh
Haldia ~ West Bengal
New Mangalore ~ Karnataka
Thoothukudi ~ Tamil Nadu`),
  tbl('The Earth', 'Important lines on the globe', 'The {} is at:', 'Which line is at {}?', `
Equator ~ 0° latitude
Tropic of Cancer ~ 23½° North
Tropic of Capricorn ~ 23½° South
Arctic Circle ~ 66½° North
Antarctic Circle ~ 66½° South
Prime Meridian ~ 0° longitude`),
  tbl('The Earth', 'The Earth and the Sun', 'In the northern hemisphere, the usual date of the {} is about:', 'What happens in the northern hemisphere on about {}?', `
summer solstice ~ 21 June
winter solstice ~ 22 December
spring equinox ~ 21 March
autumn equinox ~ 23 September`),
  tbl('The Earth', 'Rocks', 'Which description fits {}?', 'Which rock fits this description: {}?', `
granite ~ an igneous rock formed deep below the surface
basalt ~ an igneous rock formed from lava at the surface
marble ~ a metamorphic rock formed from limestone
slate ~ a metamorphic rock formed from shale
quartzite ~ a metamorphic rock formed from sandstone
conglomerate ~ a sedimentary rock made of rounded pebbles`),
  tbl('The Earth', 'Landforms', 'A {} is formed by:', 'Which landform is formed by {}?', `
moraine ~ glaciers
barchan ~ wind
stalactite ~ underground water
delta ~ rivers
sea arch ~ sea waves`),
  tbl('Atmosphere and Oceans', 'Layers of the atmosphere', 'Which statement is true of the {}?', 'Which layer fits this statement: {}?', `
troposphere ~ almost all weather takes place in it
stratosphere ~ it holds most of the ozone layer
mesosphere ~ most meteors burn up in it
ionosphere ~ it reflects radio waves back to the Earth`),
  tbl('Atmosphere and Oceans', 'Local winds', 'The {} is a local wind of:', 'Which local wind belongs to {}?', `
Chinook ~ the Rocky Mountains
Foehn ~ the Alps
Loo ~ the plains of northern India
Harmattan ~ West Africa
Mistral ~ the Rhone valley in France
Pampero ~ Argentina`),
  tbl('Atmosphere and Oceans', 'Ocean currents', 'The {} flows in the:', '', `
Gulf Stream ~ North Atlantic Ocean
Labrador Current ~ North Atlantic Ocean
Kuroshio Current ~ North Pacific Ocean
California Current ~ North Pacific Ocean
Humboldt Current ~ South Pacific Ocean
East Australian Current ~ South Pacific Ocean
Benguela Current ~ South Atlantic Ocean
Brazil Current ~ South Atlantic Ocean
Agulhas Current ~ Indian Ocean`),
  tbl('The World', 'Grasslands', 'The {} are grasslands of:', 'What are the grasslands of {} called?', `
Prairies ~ North America
Pampas ~ South America
Steppes ~ Europe and Asia
Velds ~ South Africa
Downs ~ Australia`),
  tbl('The World', 'Highest peaks', 'The highest peak of {} is:', '{} is the highest peak of:', `
Asia ~ Mount Everest
Africa ~ Kilimanjaro
North America ~ Denali
South America ~ Aconcagua
Europe ~ Mount Elbrus
Antarctica ~ Vinson Massif`),
  tbl('The World', 'Straits', 'The {} lies between:', 'Which strait lies between {}?', `
Palk Strait ~ India and Sri Lanka
Strait of Gibraltar ~ Spain and Morocco
Bering Strait ~ Russia and Alaska
Strait of Malacca ~ the Malay Peninsula and Sumatra
Strait of Dover ~ England and France
Strait of Hormuz ~ Iran and Oman`),
  localTime,
];

export const GENERAL_SCIENCE = [
  tbl('Human Body and Health', 'Diseases of deficiency', 'Lack of {} causes:', 'Lack of which of these causes {}?', `
vitamin A ~ night blindness
vitamin B1 ~ beriberi
vitamin C ~ scurvy
vitamin D ~ rickets
iodine ~ goitre
iron ~ anaemia
niacin (vitamin B3) ~ pellagra`),
  tbl('Human Body and Health', 'Carriers of disease', '{} is spread by the:', 'Which disease is spread by the {}?', `
Malaria ~ female Anopheles mosquito
Dengue ~ Aedes mosquito
Kala-azar ~ sandfly
Bubonic plague ~ rat flea
Sleeping sickness ~ tsetse fly`),
  tbl('Human Body and Health', 'Organs harmed by disease', '{} mainly affects the:', 'Which disease mainly affects the {}?', `
Pneumonia ~ lungs
Hepatitis ~ liver
Arthritis ~ joints
Trachoma ~ eyes
Encephalitis ~ brain`),
  tbl('Human Body and Health', 'Work of organs', 'The main work of the {} is to:', 'Which organ does this work: {}?', `
kidneys ~ filter waste from the blood
heart ~ pump blood
lungs ~ exchange oxygen and carbon dioxide
liver ~ make bile
small intestine ~ absorb digested food`),
  tbl('Living World', 'Parts of a cell', 'The main work of the {} is to:', 'Which part of the cell does this work: {}?', `
mitochondria ~ release energy from food
nucleus ~ control the cell
ribosomes ~ make proteins
chloroplasts ~ carry out photosynthesis
lysosomes ~ digest worn-out parts`),
  tbl('Living World', 'Branches of science', '{} is the study of:', 'The study of {} is called:', `
Ornithology ~ birds
Entomology ~ insects
Mycology ~ fungi
Ichthyology ~ fishes
Seismology ~ earthquakes
Cardiology ~ the heart
Palaeontology ~ fossils`),
  tbl('Scientists', 'Discoveries', 'Who is linked with {}?', '{} is linked with:', `
the discovery of penicillin ~ Alexander Fleming
the smallpox vaccine ~ Edward Jenner
the circulation of blood ~ William Harvey
the discovery of X-rays ~ Wilhelm Röntgen
the discovery of radium ~ Marie and Pierre Curie
the law of universal gravitation ~ Isaac Newton
the Sun-centred model of the planets ~ Nicolaus Copernicus
the scattering of light named after an Indian scientist ~ C. V. Raman`),
  tbl('Solar System', 'The planets', 'Which statement is true of {}?', 'Which planet fits this statement: {}?', `
Mercury ~ it is the smallest planet
Venus ~ it is the hottest planet
Mars ~ it is called the Red Planet
Jupiter ~ it is the largest planet
Saturn ~ it has the lowest density
Uranus ~ it spins almost on its side
Neptune ~ it is the farthest planet from the Sun`),
  tbl('Solar System', 'Bodies in space', 'Which description fits the word "{}"?', 'Which body fits this description: {}?', `
comet ~ a body of ice and dust that grows a tail near the Sun
meteorite ~ a piece of rock from space that reaches the ground
asteroid ~ a rocky body, mostly between Mars and Jupiter
natural satellite ~ a body that moves round a planet
star ~ a body that makes its own light and heat`),
  tbl('Environment', 'Pollution and its effects', 'The main cause of {} is:', 'What is caused mainly by {}?', `
ozone depletion ~ chlorofluorocarbons
acid rain ~ oxides of sulphur and nitrogen
Minamata disease ~ mercury
itai-itai disease ~ cadmium
blue baby syndrome ~ nitrates in drinking water`),
  tbl('Environment', 'Environment agreements', 'The {} is about:', 'Which agreement is about {}?', `
Montreal Protocol ~ protecting the ozone layer
Kyoto Protocol ~ cutting greenhouse gases
Ramsar Convention ~ saving wetlands
CITES ~ trade in endangered wild animals and plants
Basel Convention ~ movement of hazardous waste`),
];

export const AWARENESS = [
  tbl('Defence', 'Training academies', 'The {} is at:', 'Which institution is at {}?', `
National Defence Academy ~ Khadakwasla
Indian Military Academy ~ Dehradun
Indian Naval Academy ~ Ezhimala
Air Force Academy ~ Dundigal
Officers Training Academy ~ Chennai
Defence Services Staff College ~ Wellington`),
  tbl('Defence', 'Equal ranks', 'The Indian Navy rank equal to {} in the Army is:', 'The Army rank equal to {} in the Indian Navy is:', `
Major ~ Lieutenant Commander
Lieutenant Colonel ~ Commander
Brigadier ~ Commodore
Major General ~ Rear Admiral
Lieutenant General ~ Vice Admiral
General ~ Admiral`),
  tbl('Defence', 'Missiles', 'The {} missile is:', 'Which missile is {}?', `
BrahMos ~ a supersonic cruise missile
Akash ~ a surface-to-air missile
Nag ~ an anti-tank missile
Astra ~ an air-to-air missile
Agni-V ~ a long-range ballistic missile`),
  tbl('India', 'Important days', '{} is observed in India on:', 'What is observed in India on {}?', `
Army Day ~ 15 January
National Science Day ~ 28 February
Kargil Vijay Diwas ~ 26 July
National Sports Day ~ 29 August
Teachers' Day ~ 5 September
Air Force Day ~ 8 October
Constitution Day ~ 26 November
Navy Day ~ 4 December`),
  tbl('India', 'First in India', 'The first {} was:', '{} was the first:', `
President of India ~ Rajendra Prasad
woman Prime Minister of India ~ Indira Gandhi
Indian in space ~ Rakesh Sharma
woman President of India ~ Pratibha Patil
Field Marshal of India ~ Sam Manekshaw
Chief of Defence Staff of India ~ Bipin Rawat
Indian to win a Nobel Prize ~ Rabindranath Tagore
Indian woman to climb Mount Everest ~ Bachendri Pal`),
  tbl('India', 'Classical dances', 'The classical dance {} comes from:', 'Which classical dance comes from {}?', `
Bharatanatyam ~ Tamil Nadu
Kathakali ~ Kerala
Kuchipudi ~ Andhra Pradesh
Odissi ~ Odisha
Sattriya ~ Assam`),
  tbl('India', 'Books by Indian writers', 'Who wrote {}?', '{} wrote:', `
The Discovery of India ~ Jawaharlal Nehru
Wings of Fire ~ A. P. J. Abdul Kalam
Gitanjali ~ Rabindranath Tagore
Godan ~ Munshi Premchand
Anandamath ~ Bankim Chandra Chatterjee
Malgudi Days ~ R. K. Narayan
Train to Pakistan ~ Khushwant Singh`),
  tbl('The World', 'Headquarters', 'The headquarters of the {} is in:', 'Which body has its headquarters in {}?', `
United Nations ~ New York
World Health Organization ~ Geneva
UNESCO ~ Paris
International Monetary Fund ~ Washington, D.C.
International Court of Justice ~ The Hague
International Atomic Energy Agency ~ Vienna
Food and Agriculture Organization ~ Rome
SAARC Secretariat ~ Kathmandu`),
  tbl('The World', 'Capitals', 'The capital of {} is:', '{} is the capital of:', `
Australia ~ Canberra
Canada ~ Ottawa
Bhutan ~ Thimphu
Turkey ~ Ankara
New Zealand ~ Wellington
Brazil ~ Brasília
Vietnam ~ Hanoi
Egypt ~ Cairo
Kenya ~ Nairobi`),
  tbl('The World', 'Currencies', 'The currency of {} is the:', 'Which country uses the {}?', `
Japan ~ yen
Bangladesh ~ taka
Thailand ~ baht
Russia ~ rouble
South Korea ~ won
Bhutan ~ ngultrum
Myanmar ~ kyat`),
  tbl('Sports', 'Trophies', 'The {} is linked with:', 'Which trophy is linked with {}?', `
Ranji Trophy ~ cricket
Santosh Trophy ~ football
Davis Cup ~ tennis
Thomas Cup ~ badminton
Rangaswami Cup ~ hockey`),
  tbl('Sports', 'Number of players', 'The number of players of one side on the field or court in {} is:', '', `
football ~ 11
hockey ~ 11
cricket ~ 11
kabaddi ~ 7
volleyball ~ 6
basketball ~ 5
kho-kho ~ 9`),
];
