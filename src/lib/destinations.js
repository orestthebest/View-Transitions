// All destination data for the site.
// Every page imports from here, so the content lives in one place.
// Photos are in /static/img: the main photo is <id>.jpg, the gallery photos are listed in `gallery`.

/**
 * @typedef {Object} Destination
 * @property {string} id        URL slug, also used in view-transition-names (photo-<id>, name-<id>)
 * @property {string} name
 * @property {string} country
 * @property {string} region
 * @property {string[]} types   used by the filter: 'beach' | 'culture' | 'nature'
 * @property {string} photo     caption / alt text of the main photo
 * @property {string} pos       CSS object-position, keeps the subject in frame when the photo is cropped
 * @property {[string, string, string][]} gallery  [file name, caption, object-position]
 * @property {string} best      best time to travel
 * @property {[number, number]} stay   suggested stay in days (min, max)
 * @property {string} money
 * @property {string} lang
 * @property {string} tz
 * @property {1|2|3} cost
 * @property {string} line      one-line description under the title
 * @property {string} intro
 * @property {string} more
 * @property {string[]} known
 * @property {[string, string][]} todo
 * @property {[string, string][]} prac
 */

/** @type {Destination[]} */
export const destinations = [
	{
		id: 'maldives', name: 'Maldives', country: 'Indian Ocean', region: 'Asia', types: ['beach'],
		photo: 'Sunset over the atoll', pos: '50% 55%',
		gallery: [['maldives-2', 'Overwater villas from above', '50% 50%'], ['maldives-3', 'Water villas at dusk', '50% 60%']],
		best: 'December to April', stay: [5, 7], money: 'Maldivian rufiyaa (US dollars at resorts)', lang: 'Dhivehi, English widely spoken', tz: 'UTC+5', cost: 3,
		line: 'Clear lagoons and white sand on islands that barely rise above the sea.',
		intro: 'The Maldives is a chain of about 1,200 coral islands in the Indian Ocean, most of them a single resort or a small local village. You come for the water: some of the best snorkelling and diving in the world starts right from the beach.',
		more: 'Resorts take up a whole island each, so where you stay shapes the trip. Guesthouses on local islands such as Maafushi cost a fraction of the price and show everyday island life.',
		known: ['Overwater villas', 'Snorkelling', 'Diving', 'Sandbanks'],
		todo: [
			['House reef snorkelling', 'Many resorts sit on their own reef, with turtles and reef sharks a few metres from the beach.'],
			['Whale sharks', 'South Ari Atoll is one of the few places where whale sharks are seen all year.'],
			['Sandbank picnic', 'Take a boat to a strip of sand in the middle of the ocean for a day of nothing.'],
			['Local island stay', 'Spend a night on an inhabited island to see the Maldives beyond the resorts.']
		],
		prac: [
			['Getting there', 'Velana International Airport (MLE), next to the capital, Malé.'],
			['Getting around', 'Speedboats or seaplanes to the resorts, usually booked with your stay.'],
			['Good to know', 'Alcohol is served only on resort islands. Dress modestly on local islands.']
		]
	},
	{
		id: 'kyoto', name: 'Kyoto', country: 'Japan', region: 'Asia', types: ['culture'],
		photo: 'Kiyomizu-dera in cherry blossom season', pos: '50% 50%',
		gallery: [['kyoto-2', 'Fushimi Inari torii gates', '40% 50%'], ['kyoto-3', 'The Arashiyama bamboo grove', '55% 50%']],
		best: 'March to May, October to November', stay: [3, 5], money: 'Japanese yen', lang: 'Japanese', tz: 'UTC+9', cost: 2,
		line: 'Temples, gardens and wooden streets in Japan’s old imperial capital.',
		intro: 'Kyoto was Japan’s capital for more than a thousand years and still has around 1,600 temples. Spend mornings among red shrine gates and moss gardens, and evenings in the lantern-lit lanes of Gion.',
		more: 'Spring brings cherry blossoms and autumn turns the maples red, which makes both seasons beautiful and busy. Start early: the famous sights are quiet for an hour after sunrise.',
		known: ['Temples', 'Gardens', 'Tea ceremony', 'Cherry blossoms', 'Food'],
		todo: [
			['Fushimi Inari', 'Thousands of red torii gates climb the forest of Mount Inari. Go at dawn.'],
			['Arashiyama', 'Walk the tall bamboo grove, then cross the river to the monkey park.'],
			['Kinkaku-ji', 'The Golden Pavilion, a Zen temple covered in gold leaf above a still pond.'],
			['Gion', 'The old geisha district of wooden teahouses. Look, but never follow or block a maiko.']
		],
		prac: [
			['Getting there', 'Kansai International Airport (KIX), then about 75 minutes by train.'],
			['Getting around', 'Buses and the subway; many temples are close enough to walk between.'],
			['Good to know', 'Book popular restaurants and tea houses ahead in spring and autumn.']
		]
	},
	{
		id: 'torres-del-paine', name: 'Torres del Paine', country: 'Patagonia, Chile', region: 'South America', types: ['nature'],
		photo: 'The towers at sunrise', pos: '45% 40%',
		gallery: [['torres-del-paine-2', 'The granite towers up close', '50% 35%'], ['torres-del-paine-3', 'The lagoon at the Base of the Towers', '50% 50%']],
		best: 'November to March', stay: [5, 7], money: 'Chilean peso', lang: 'Spanish', tz: 'UTC−3', cost: 2,
		line: 'Granite towers, glaciers and wind in the far south of Chile.',
		intro: 'Torres del Paine National Park is famous for three granite towers rising above a turquoise lake. It is hiking country: wild weather, guanacos on the plains and blue glaciers that break into lakes.',
		more: 'The summer season is short and popular, so refugios and campsites fill months ahead. Pack for four seasons in one day.',
		known: ['Hiking', 'Glaciers', 'Wildlife', 'Lakes'],
		todo: [
			['The W Trek', 'The classic four-to-five-day trek past the park’s highlights, staying in refugios or campsites.'],
			['Base of the Towers', 'A long day hike, about 8 to 10 hours return, to the lake below the towers.'],
			['Grey Glacier', 'Take the boat across Lago Grey right up to the glacier’s wall of ice.'],
			['Wildlife', 'Look for guanacos, condors and, with luck, pumas.']
		],
		prac: [
			['Getting there', 'Fly to Punta Arenas or Puerto Natales, then take a bus or drive into the park.'],
			['Getting around', 'Park shuttles, the catamaran across Lago Pehoé, and your own feet.'],
			['Good to know', 'Book refugios and campsites months ahead. Gusts can top 100 km/h.']
		]
	},
	{
		id: 'bali', name: 'Bali', country: 'Indonesia', region: 'Asia', types: ['beach', 'culture'],
		photo: 'Tegallalang rice terraces', pos: '50% 50%',
		gallery: [['bali-2', 'Diamond Beach, Nusa Penida', '50% 50%'], ['bali-3', 'The beach at Nusa Dua', '50% 50%']],
		best: 'April to October', stay: [7, 10], money: 'Indonesian rupiah', lang: 'Indonesian, Balinese', tz: 'UTC+8', cost: 1,
		line: 'Rice terraces, cliff temples and surf on Indonesia’s island of the gods.',
		intro: 'Bali mixes green volcanic hills with long beaches and a Hindu culture you see everywhere, from small offerings on the pavement to temple ceremonies. Base yourself in Ubud for culture and on the south coast for the sea.',
		more: 'The dry season from April to October is the easiest time to visit. Traffic in the south is heavy, so plan days around one area at a time.',
		known: ['Rice terraces', 'Temples', 'Surfing', 'Yoga', 'Volcanoes'],
		todo: [
			['Tegallalang rice terraces', 'Walk the stepped green paddies north of Ubud, best early before the crowds.'],
			['Uluwatu Temple', 'A temple on a cliff above the Indian Ocean. Stay for the Kecak fire dance at sunset.'],
			['Mount Batur sunrise', 'A two-hour night hike up an active volcano to watch the sun rise over Lake Batur.'],
			['Nusa Penida', 'A day trip by boat to dramatic cliffs and Kelingking Beach.']
		],
		prac: [
			['Getting there', 'Ngurah Rai International Airport (DPS), near Denpasar.'],
			['Getting around', 'Hire a driver for the day or ride a scooter; buses are rare.'],
			['Good to know', 'Cover shoulders and knees in temples; sarongs are often lent at the entrance.']
		]
	},
	{
		id: 'marrakech', name: 'Marrakech', country: 'Morocco', region: 'Africa', types: ['culture'],
		photo: 'A lane in the souks', pos: '45% 50%',
		gallery: [['marrakech-2', 'A riad courtyard', '50% 60%'], ['marrakech-3', 'Koutoubia Mosque at night', '50% 40%']],
		best: 'March to May, September to November', stay: [3, 4], money: 'Moroccan dirham', lang: 'Arabic and Berber, French widely spoken', tz: 'UTC+1 most of the year', cost: 1,
		line: 'Spice-scented souks, riads and the Atlas Mountains on the horizon.',
		intro: 'Marrakech’s old medina is a maze of markets, palaces and hidden riads built around quiet courtyards. At night the main square, Jemaa el-Fnaa, fills with food stalls, musicians and storytellers.',
		more: 'Stay in a riad inside the medina to hear the call to prayer over the rooftops. Summers are very hot, so spring and autumn are the best seasons.',
		known: ['Souks', 'Riads', 'Gardens', 'Moroccan food', 'Desert trips'],
		todo: [
			['Jemaa el-Fnaa', 'The great square comes alive after dark with grills, music and crowds.'],
			['Jardin Majorelle', 'A cobalt-blue garden of cactus and palms, once owned by Yves Saint Laurent.'],
			['The souks', 'Lanes of leather, lamps, spices and carpets. Bargaining is expected.'],
			['Atlas Mountains', 'A day trip to Berber villages and the Ourika Valley, about an hour away.']
		],
		prac: [
			['Getting there', 'Marrakech Menara Airport (RAK), about 15 minutes from the medina.'],
			['Getting around', 'On foot in the medina; petit taxis elsewhere. Agree the price or ask for the meter.'],
			['Good to know', 'Dress modestly. Some shops close around Friday midday prayers.']
		]
	},
	{
		id: 'bora-bora', name: 'Bora Bora', country: 'French Polynesia', region: 'Oceania', types: ['beach'],
		photo: 'Mount Otemanu above the lagoon', pos: '35% 38%',
		gallery: [['bora-bora-2', 'A jetty facing Mount Otemanu', '55% 50%'], ['bora-bora-3', 'Breakfast in the lagoon', '50% 40%']],
		best: 'May to October', stay: [5, 7], money: 'CFP franc', lang: 'French, Tahitian', tz: 'UTC−10', cost: 3,
		line: 'A green volcanic peak inside a turquoise lagoon in the South Pacific.',
		intro: 'Bora Bora is a small island in French Polynesia, ringed by a coral reef and a lagoon of every shade of blue. Mount Otemanu, the core of an old volcano, rises from the middle.',
		more: 'Most visitors stay in overwater bungalows on the outer islets. Family-run guesthouses on the main island cost far less and are close to the best public beach.',
		known: ['Lagoon', 'Overwater bungalows', 'Snorkelling', 'Honeymoons'],
		todo: [
			['Lagoon tour', 'Snorkel with stingrays and blacktip reef sharks in shallow, warm water.'],
			['Matira Beach', 'The island’s best public beach, with soft sand and calm water.'],
			['Island 4x4 tour', 'Bumpy tracks up to viewpoints over the lagoon and Mount Otemanu.'],
			['Overwater bungalow', 'Sleep above the lagoon and watch fish through the glass floor.']
		],
		prac: [
			['Getting there', 'Fly to Tahiti (PPT), then about 50 minutes to Bora Bora with Air Tahiti.'],
			['Getting around', 'The airport is on a small islet, so a boat takes you to your hotel. Bikes and scooters on the main island.'],
			['Good to know', 'Everything is expensive; a pension (guesthouse) saves a lot.']
		]
	},
	{
		id: 'zanzibar', name: 'Zanzibar', country: 'Tanzania', region: 'Africa', types: ['beach', 'culture'],
		photo: 'The beach at Nungwi', pos: '45% 60%',
		gallery: [['zanzibar-2', 'The Rock, a restaurant on its own islet', '50% 50%'], ['zanzibar-3', 'A beach resort pool', '50% 60%']],
		best: 'June to October, December to February', stay: [5, 7], money: 'Tanzanian shilling (US dollars common)', lang: 'Swahili, English', tz: 'UTC+3', cost: 1,
		line: 'Spice islands, coral beaches and the winding lanes of Stone Town.',
		intro: 'Zanzibar is an island off the coast of Tanzania, with powder-white beaches on one side and the old trading port of Stone Town on the other. Its history mixes African, Arab, Indian and European influences.',
		more: 'Many visitors combine it with a safari on the mainland. The long rains from March to May make some beach hotels close.',
		known: ['Beaches', 'Stone Town', 'Spices', 'Snorkelling'],
		todo: [
			['Stone Town', 'A UNESCO-listed old town of narrow lanes and huge carved wooden doors.'],
			['Spice farm tour', 'Taste cloves, vanilla, cinnamon and nutmeg straight from the plant.'],
			['Nungwi', 'A beach in the north where you can swim at almost any tide.'],
			['Jozani Forest', 'Home of the rare Zanzibar red colobus monkey.']
		],
		prac: [
			['Getting there', 'Abeid Amani Karume International Airport (ZNZ), or a ferry of about two hours from Dar es Salaam.'],
			['Getting around', 'Taxis, or shared dala-dala minibuses for the adventurous.'],
			['Good to know', 'Most people are Muslim; cover shoulders and knees away from the beach.']
		]
	},
	{
		id: 'machu-picchu', name: 'Machu Picchu', country: 'Peru', region: 'South America', types: ['culture', 'nature'],
		photo: 'The citadel and Huayna Picchu', pos: '50% 50%',
		gallery: [['machu-picchu-2', 'Morning light on the ruins', '40% 50%'], ['machu-picchu-3', 'A carved stone face in Machu Picchu town', '50% 40%']],
		best: 'May to September', stay: [3, 4], money: 'Peruvian sol', lang: 'Spanish, Quechua', tz: 'UTC−5', cost: 2,
		line: 'The Inca city in the clouds of the Peruvian Andes.',
		intro: 'Built in the 15th century and brought to world attention in 1911, Machu Picchu sits on a ridge about 2,430 m high above the Urubamba River. Most trips start in Cusco, the old Inca capital.',
		more: 'Entry is by timed ticket and numbers are limited, so book well ahead. The Inca Trail closes every February for maintenance.',
		known: ['Inca ruins', 'Hiking', 'Andes', 'Cusco'],
		todo: [
			['The Inca Trail', 'The classic four-day trek that ends at the Sun Gate. Permits sell out months ahead.'],
			['Huayna Picchu', 'The steep peak behind the citadel, with a limited number of tickets each day.'],
			['Sacred Valley', 'Inca terraces, salt pans and markets between Cusco and Machu Picchu.'],
			['Cusco', 'Colonial churches built on top of Inca stone walls.']
		],
		prac: [
			['Getting there', 'Fly to Cusco (CUZ), take the train to Aguas Calientes, then the bus up to the site.'],
			['Getting around', 'Timed entry tickets for the site; buy them in advance.'],
			['Good to know', 'Cusco sits at about 3,400 m. Take a day or two to get used to the altitude.']
		]
	}
];

/** Find one destination by its id (the URL slug). Returns undefined if there is none. */
export const byId = (id) => destinations.find((d) => d.id === id);

/** "5–7 days" */
export const days = (d) => `${d.stay[0]}–${d.stay[1]} days`;

export const COST = ['', 'Budget-friendly', 'Mid-range', 'Expensive'];
