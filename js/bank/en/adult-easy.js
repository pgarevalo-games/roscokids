(function (global) {
  'use strict';

  const BANK_DATA = {
    'adult-easy': {
      A: [
        {
          matchType: 'starts',
          answer: 'alibi',
          aliases: [],
          clue: 'Proof that someone was in another place when a crime happened.'
        },
        {
          matchType: 'starts',
          answer: 'agenda',
          aliases: [],
          clue: 'Ordered list of topics or items to be discussed during a business meeting.'
        },
        {
          matchType: 'starts',
          answer: 'airport',
          aliases: [],
          clue: 'Busy facility with runways and terminals where commercial planes take off and land.'
        },
        {
          matchType: 'starts',
          answer: 'allergy',
          aliases: [],
          clue: 'Overreaction by the immune system to pollen, peanuts, dust, or other everyday triggers.'
        },
        {
          matchType: 'starts',
          answer: 'almond',
          aliases: [],
          clue: 'Oval pale nut with a mild sweet taste often sliced over pastries or made into milk.'
        },
        {
          matchType: 'starts',
          answer: 'amateur',
          aliases: [],
          clue: 'Person who pursues a sport, art, or hobby for enjoyment rather than as a paid profession.'
        },
        {
          matchType: 'starts',
          answer: 'ambulance',
          aliases: [],
          clue: 'Emergency medical vehicle equipped with sirens and gear to rush patients to a hospital.'
        },
        {
          matchType: 'starts',
          answer: 'anchor',
          aliases: [],
          clue: 'Heavy hooked metal weight dropped from a ship to hold it steady in the water.'
        },
        {
          matchType: 'starts',
          answer: 'anniversary',
          aliases: [],
          clue: 'Annual date marking a wedding, founding, or other memorable milestone from a past year.'
        },
        {
          matchType: 'starts',
          answer: 'antique',
          aliases: [],
          clue: 'Collectible piece of furniture, art, or ornament valued for its age and craftsmanship.'
        },
        {
          matchType: 'starts',
          answer: 'appetizer',
          aliases: ['appetiser', 'starter'],
          clue: 'Small savory dish served before the main course at a restaurant meal.'
        },
        {
          matchType: 'starts',
          answer: 'applause',
          aliases: [],
          clue: 'Sound of an audience clapping their hands together to praise a live performance.'
        },
        {
          matchType: 'starts',
          answer: 'apron',
          aliases: [],
          clue: 'Protective cloth garment tied around the waist to keep clothes clean while cooking.'
        },
        {
          matchType: 'starts',
          answer: 'aquarium',
          aliases: [],
          clue: 'Glass tank or public attraction where fish and other marine creatures are kept on view.'
        },
        {
          matchType: 'starts',
          answer: 'archipelago',
          aliases: [],
          clue: 'Chain or cluster of many islands grouped together across a stretch of sea.'
        },
        {
          matchType: 'starts',
          answer: 'architect',
          aliases: [],
          clue: 'Trained professional who designs buildings and oversees their construction plans.'
        },
        {
          matchType: 'starts',
          answer: 'arena',
          aliases: [],
          clue: 'Large enclosed stadium with tiered seating built for concerts, sports, or live shows.'
        },
        {
          matchType: 'starts',
          answer: 'aroma',
          aliases: [],
          clue: 'Pleasant distinctive scent rising from freshly brewed coffee, spices, or baking bread.'
        },
        {
          matchType: 'starts',
          answer: 'atlas',
          aliases: [],
          clue: 'Bound volume of geographical maps showing countries, cities, and terrain around the world.'
        },
        {
          matchType: 'starts',
          answer: 'auction',
          aliases: [],
          clue: 'Public sale where items go to whichever buyer places the highest competing bid.'
        },
        {
          matchType: 'starts',
          answer: 'avocado',
          aliases: [],
          clue: 'Creamy green fruit with a large central pit used as the base of guacamole.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'bachelor',
          aliases: [],
          clue: 'Unmarried man, or an undergraduate college degree earned after four years of study.'
        },
        {
          matchType: 'starts',
          answer: 'bakery',
          aliases: [],
          clue: 'Neighborhood shop where fresh bread, rolls, croissants, and cakes are made and sold.'
        },
        {
          matchType: 'starts',
          answer: 'balcony',
          aliases: [],
          clue: 'Railed outdoor platform projecting from an upper floor of an apartment or theater.'
        },
        {
          matchType: 'starts',
          answer: 'ballot',
          aliases: [],
          clue: 'Printed slip or electronic form used to cast a secret vote in an election.'
        },
        {
          matchType: 'starts',
          answer: 'bamboo',
          aliases: [],
          clue: 'Fast-growing hollow tropical grass widely used in Asian construction and furniture.'
        },
        {
          matchType: 'starts',
          answer: 'banquet',
          aliases: [],
          clue: 'Elaborate formal dinner or feast held for a large gathering of guests.'
        },
        {
          matchType: 'starts',
          answer: 'bargain',
          aliases: [],
          clue: 'Item purchased at a remarkably low price, well below its usual retail value.'
        },
        {
          matchType: 'starts',
          answer: 'barista',
          aliases: [],
          clue: 'Skilled coffeehouse worker who brews espresso drinks and steams milk to order.'
        },
        {
          matchType: 'starts',
          answer: 'barometer',
          aliases: [],
          clue: 'Weather instrument that measures atmospheric pressure to help forecast storms.'
        },
        {
          matchType: 'starts',
          answer: 'basement',
          aliases: [],
          clue: 'Lowest story of a house or building built partly or wholly below ground level.'
        },
        {
          matchType: 'starts',
          answer: 'basil',
          aliases: [],
          clue: 'Fragrant green culinary herb essential to classic Italian pesto and Margherita pizza.'
        },
        {
          matchType: 'starts',
          answer: 'battery',
          aliases: [],
          clue: 'Portable power cell that stores chemical energy to run phones, remotes, or cars.'
        },
        {
          matchType: 'starts',
          answer: 'beverage',
          aliases: [],
          clue: 'Formal or menu term for any drink other than plain water.'
        },
        {
          matchType: 'starts',
          answer: 'biography',
          aliases: [],
          clue: 'Detailed written account of a real person\'s life authored by someone else.'
        },
        {
          matchType: 'starts',
          answer: 'bistro',
          aliases: [],
          clue: 'Small, cozy casual restaurant serving hearty meals and wine, originally in France.'
        },
        {
          matchType: 'starts',
          answer: 'blizzard',
          aliases: [],
          clue: 'Severe winter storm combining heavy falling snow with fierce, blinding winds.'
        },
        {
          matchType: 'starts',
          answer: 'bonus',
          aliases: [],
          clue: 'Extra sum of money paid to an employee on top of their regular salary.'
        },
        {
          matchType: 'starts',
          answer: 'bouquet',
          aliases: [],
          clue: 'Decorative bunch of cut flowers arranged and tied together as a gift.'
        },
        {
          matchType: 'starts',
          answer: 'brochure',
          aliases: [],
          clue: 'Folded glossy pamphlet providing promotional details about a resort, tour, or service.'
        },
        {
          matchType: 'starts',
          answer: 'budget',
          aliases: [],
          clue: 'Planned breakdown of expected income and expenses over a month or year.'
        },
        {
          matchType: 'starts',
          answer: 'buffet',
          aliases: [],
          clue: 'Meal setup where guests serve themselves from a long table of hot and cold dishes.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'cabaret',
          aliases: [],
          clue: 'Live evening entertainment featuring music, singing, and comedy in a nightclub setting.'
        },
        {
          matchType: 'starts',
          answer: 'caffeine',
          aliases: [],
          clue: 'Natural stimulant found in coffee beans, tea leaves, and dark chocolate.'
        },
        {
          matchType: 'starts',
          answer: 'calendar',
          aliases: [],
          clue: 'Chart or app dividing the year into months, weeks, and days to track dates.'
        },
        {
          matchType: 'starts',
          answer: 'calorie',
          aliases: [],
          clue: 'Unit used on nutrition labels to measure the energy provided by food and drinks.'
        },
        {
          matchType: 'starts',
          answer: 'cameo',
          aliases: [],
          clue: 'Brief surprise appearance by a famous actor or celebrity in a film or TV show.'
        },
        {
          matchType: 'starts',
          answer: 'campus',
          aliases: [],
          clue: 'Grounds and collection of buildings belonging to a college or university.'
        },
        {
          matchType: 'starts',
          answer: 'canal',
          aliases: [],
          clue: 'Artificial waterway dug across land to allow boats and ships to pass through.'
        },
        {
          matchType: 'starts',
          answer: 'candidate',
          aliases: [],
          clue: 'Person running for elected office or applying to be hired for an open job.'
        },
        {
          matchType: 'starts',
          answer: 'canyon',
          aliases: [],
          clue: 'Deep narrow gorge with steep rocky walls carved over ages by a flowing river.'
        },
        {
          matchType: 'starts',
          answer: 'cappuccino',
          aliases: [],
          clue: 'Italian espresso drink topped with equal parts steamed milk and thick velvety foam.'
        },
        {
          matchType: 'starts',
          answer: 'caravan',
          aliases: [],
          clue: 'Group of travelers journeying together across a desert, or a towable travel trailer.'
        },
        {
          matchType: 'starts',
          answer: 'cargo',
          aliases: [],
          clue: 'Commercial goods and freight carried aboard a ship, plane, train, or truck.'
        },
        {
          matchType: 'starts',
          answer: 'carnival',
          aliases: [],
          clue: 'Festive street celebration featuring parades, colorful costumes, music, and rides.'
        },
        {
          matchType: 'starts',
          answer: 'catalog',
          aliases: ['catalogue'],
          clue: 'Organized print or online directory listing all products available from a retailer.'
        },
        {
          matchType: 'starts',
          answer: 'cathedral',
          aliases: [],
          clue: 'Grand historic church that serves as the principal seat of a bishop.'
        },
        {
          matchType: 'starts',
          answer: 'ceiling',
          aliases: [],
          clue: 'Overhead interior surface that forms the top limit of a room.'
        },
        {
          matchType: 'starts',
          answer: 'celery',
          aliases: [],
          clue: 'Crisp pale-green vegetable stalk often eaten raw with dips or diced into soups.'
        },
        {
          matchType: 'starts',
          answer: 'chauffeur',
          aliases: [],
          clue: 'Professional driver employed to operate a luxury sedan or limousine for passengers.'
        },
        {
          matchType: 'starts',
          answer: 'checkbook',
          aliases: ['chequebook'],
          clue: 'Bound folder of printed paper slips used to draw payments directly from a bank account.'
        },
        {
          matchType: 'starts',
          answer: 'cinnamon',
          aliases: [],
          clue: 'Warm, sweet brown spice ground from the dried inner bark of a tropical tree.'
        },
        {
          matchType: 'starts',
          answer: 'compass',
          aliases: [],
          clue: 'Navigation tool with a magnetized needle that always points toward magnetic north.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'dairy',
          aliases: [],
          clue: 'Food category covering milk, butter, cheese, and other products made from milk.'
        },
        {
          matchType: 'starts',
          answer: 'deadline',
          aliases: [],
          clue: 'Strict final date or time by which a project, payment, or task must be finished.'
        },
        {
          matchType: 'starts',
          answer: 'debut',
          aliases: [],
          clue: 'First public appearance of a performer, sports star, album, or new product.'
        },
        {
          matchType: 'starts',
          answer: 'decade',
          aliases: [],
          clue: 'Span of ten consecutive years in history or a person\'s life.'
        },
        {
          matchType: 'starts',
          answer: 'decaf',
          aliases: [],
          clue: 'Coffee or tea processed to remove almost all of its natural stimulant.'
        },
        {
          matchType: 'starts',
          answer: 'deduction',
          aliases: [],
          clue: 'Expense subtracted from taxable income, or a logical conclusion drawn from clues.'
        },
        {
          matchType: 'starts',
          answer: 'deli',
          aliases: ['delicatessen'],
          clue: 'Specialty shop selling sliced cold cuts, artisanal cheeses, and freshly made sandwiches.'
        },
        {
          matchType: 'starts',
          answer: 'delta',
          aliases: [],
          clue: 'Fan-shaped area of fertile land formed where a river splits before entering the sea.'
        },
        {
          matchType: 'starts',
          answer: 'democracy',
          aliases: [],
          clue: 'System of government in which citizens choose their leaders through free elections.'
        },
        {
          matchType: 'starts',
          answer: 'dentist',
          aliases: [],
          clue: 'Medical specialist trained to clean, examine, and repair teeth and gums.'
        },
        {
          matchType: 'starts',
          answer: 'deposit',
          aliases: [],
          clue: 'Initial partial payment put down to secure a rental apartment or major purchase.'
        },
        {
          matchType: 'starts',
          answer: 'dessert',
          aliases: [],
          clue: 'Sweet final course such as cake, gelato, or pie served at the end of a meal.'
        },
        {
          matchType: 'starts',
          answer: 'detective',
          aliases: [],
          clue: 'Investigator who gathers evidence and interviews witnesses to solve mysteries or crimes.'
        },
        {
          matchType: 'starts',
          answer: 'detour',
          aliases: [],
          clue: 'Temporary alternate route drivers must follow when the main road is closed.'
        },
        {
          matchType: 'starts',
          answer: 'dialect',
          aliases: [],
          clue: 'Regional variety of a language with its own accent, phrases, and vocabulary.'
        },
        {
          matchType: 'starts',
          answer: 'dialogue',
          aliases: ['dialog'],
          clue: 'Spoken conversation exchanged between characters in a movie, play, or novel.'
        },
        {
          matchType: 'starts',
          answer: 'diary',
          aliases: [],
          clue: 'Private notebook where someone records daily thoughts, experiences, and personal reflections.'
        },
        {
          matchType: 'starts',
          answer: 'diplomat',
          aliases: [],
          clue: 'Government envoy who represents their country abroad and handles international relations.'
        },
        {
          matchType: 'starts',
          answer: 'discount',
          aliases: [],
          clue: 'Price reduction offered during a seasonal sale or with a promotional code.'
        },
        {
          matchType: 'starts',
          answer: 'donut',
          aliases: ['doughnut'],
          clue: 'Sweet ring-shaped fried pastry often glazed, frosted, or dusted with sugar.'
        },
        {
          matchType: 'starts',
          answer: 'drought',
          aliases: [],
          clue: 'Prolonged dry period with far less rainfall than normal, leading to water shortages.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'eclipse',
          aliases: [],
          clue: 'Astronomical event when one celestial body passes into another\'s shadow, dimming the sun or moon.'
        },
        {
          matchType: 'starts',
          answer: 'economy',
          aliases: [],
          clue: 'System of production, trade, and spending that drives a nation\'s wealth and jobs.'
        },
        {
          matchType: 'starts',
          answer: 'editorial',
          aliases: [],
          clue: 'Newspaper or magazine article expressing the official opinion of its publishers.'
        },
        {
          matchType: 'starts',
          answer: 'eggplant',
          aliases: ['aubergine'],
          clue: 'Glossy deep-purple vegetable baked into parmigiana and roasted for baba ganoush.'
        },
        {
          matchType: 'starts',
          answer: 'elbow',
          aliases: [],
          clue: 'Hinged middle joint of the arm connecting the upper arm to the forearm.'
        },
        {
          matchType: 'starts',
          answer: 'election',
          aliases: [],
          clue: 'Formal public process in which voters cast ballots to pick political representatives.'
        },
        {
          matchType: 'starts',
          answer: 'elevator',
          aliases: ['lift'],
          clue: 'Enclosed motorized cabin that carries passengers vertically between floors of a building.'
        },
        {
          matchType: 'starts',
          answer: 'embargo',
          aliases: [],
          clue: 'Official government ban restricting trade or shipping with a particular foreign country.'
        },
        {
          matchType: 'starts',
          answer: 'embassy',
          aliases: [],
          clue: 'Official residence and headquarters of a nation\'s ambassador in a foreign capital.'
        },
        {
          matchType: 'starts',
          answer: 'emerald',
          aliases: [],
          clue: 'Precious vivid-green gemstone prized in rings, necklaces, and fine jewelry.'
        },
        {
          matchType: 'starts',
          answer: 'encore',
          aliases: [],
          clue: 'Extra song or piece performed at the end of a concert after enthusiastic audience cheers.'
        },
        {
          matchType: 'starts',
          answer: 'encyclopedia',
          aliases: ['encyclopaedia'],
          clue: 'Comprehensive reference work with alphabetized articles covering all branches of knowledge.'
        },
        {
          matchType: 'starts',
          answer: 'envelope',
          aliases: [],
          clue: 'Folded paper sleeve with a gummed flap used to seal and mail a letter.'
        },
        {
          matchType: 'starts',
          answer: 'epicenter',
          aliases: ['epicentre'],
          clue: 'Point on Earth\'s surface located directly above the underground origin of an earthquake.'
        },
        {
          matchType: 'starts',
          answer: 'episode',
          aliases: [],
          clue: 'Single installment of a television series or serialized podcast.'
        },
        {
          matchType: 'starts',
          answer: 'equator',
          aliases: [],
          clue: 'Imaginary horizontal line circling the middle of Earth halfway between the poles.'
        },
        {
          matchType: 'starts',
          answer: 'errand',
          aliases: [],
          clue: 'Short everyday trip outside the home to run a quick chore like picking up dry cleaning.'
        },
        {
          matchType: 'starts',
          answer: 'escalator',
          aliases: [],
          clue: 'Continuously moving staircase that carries shoppers smoothly between floors in a mall.'
        },
        {
          matchType: 'starts',
          answer: 'espresso',
          aliases: [],
          clue: 'Concentrated shot of rich dark coffee brewed by forcing hot water through fine grounds.'
        },
        {
          matchType: 'starts',
          answer: 'etiquette',
          aliases: [],
          clue: 'Accepted code of polite manners and proper behavior in social or dining settings.'
        },
        {
          matchType: 'starts',
          answer: 'eviction',
          aliases: [],
          clue: 'Legal removal of a tenant from a rented property by a landlord.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'fabric',
          aliases: [],
          clue: 'Woven or knitted cloth such as linen, silk, or denim used to make garments and drapes.'
        },
        {
          matchType: 'starts',
          answer: 'facade',
          aliases: [],
          clue: 'Decorative front exterior face of a building, or an outward show hiding true feelings.'
        },
        {
          matchType: 'starts',
          answer: 'famine',
          aliases: [],
          clue: 'Extreme widespread shortage of food affecting a large region or population.'
        },
        {
          matchType: 'starts',
          answer: 'fanatic',
          aliases: [],
          clue: 'Person filled with intense, sometimes obsessive enthusiasm for a team, band, or cause.'
        },
        {
          matchType: 'starts',
          answer: 'fare',
          aliases: [],
          clue: 'Ticket price charged to ride a bus, train, taxi, or commercial flight.'
        },
        {
          matchType: 'starts',
          answer: 'faucet',
          aliases: ['tap'],
          clue: 'Plumbing fixture with a handle and spout that controls water flow into a sink.'
        },
        {
          matchType: 'starts',
          answer: 'ferry',
          aliases: [],
          clue: 'Boat or ship that regularly carries passengers and vehicles across a harbor or strait.'
        },
        {
          matchType: 'starts',
          answer: 'festival',
          aliases: [],
          clue: 'Organized multi-day celebration showcasing live music, films, food, or local culture.'
        },
        {
          matchType: 'starts',
          answer: 'fiction',
          aliases: [],
          clue: 'Books, stories, and films created from imagination rather than strictly factual history.'
        },
        {
          matchType: 'starts',
          answer: 'finale',
          aliases: [],
          clue: 'Grand concluding episode, scene, or musical number that wraps up a show.'
        },
        {
          matchType: 'starts',
          answer: 'finance',
          aliases: [],
          clue: 'Management of money, investments, banking, and credit for individuals or corporations.'
        },
        {
          matchType: 'starts',
          answer: 'fingerprint',
          aliases: [],
          clue: 'Unique pattern of tiny ridges on the tip of a human digit used for identification.'
        },
        {
          matchType: 'starts',
          answer: 'fjord',
          aliases: [],
          clue: 'Long, deep, narrow sea inlet framed by towering rocky cliffs, iconic in Norway.'
        },
        {
          matchType: 'starts',
          answer: 'flamingo',
          aliases: [],
          clue: 'Tall slender wading bird famous for its pink plumage and habit of standing on one leg.'
        },
        {
          matchType: 'starts',
          answer: 'flavor',
          aliases: ['flavour'],
          clue: 'Distinctive taste sensed on the tongue when eating a food or sipping a drink.'
        },
        {
          matchType: 'starts',
          answer: 'fleet',
          aliases: [],
          clue: 'Group of ships sailing under one command, or all vehicles operated by a single company.'
        },
        {
          matchType: 'starts',
          answer: 'folklore',
          aliases: [],
          clue: 'Traditional myths, customs, proverbs, and stories passed down across generations.'
        },
        {
          matchType: 'starts',
          answer: 'fondue',
          aliases: [],
          clue: 'Swiss communal dish of melted cheese or chocolate kept warm in a pot for dipping.'
        },
        {
          matchType: 'starts',
          answer: 'forecast',
          aliases: [],
          clue: 'Meteorologist\'s prediction of upcoming temperatures, rainfall, and sky conditions.'
        },
        {
          matchType: 'starts',
          answer: 'fossil',
          aliases: [],
          clue: 'Preserved ancient remains or imprint of a prehistoric plant or animal locked in rock.'
        },
        {
          matchType: 'starts',
          answer: 'foyer',
          aliases: [],
          clue: 'Welcoming entrance hall or lobby inside the front door of a house, hotel, or theater.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gadget',
          aliases: [],
          clue: 'Clever compact electronic or mechanical tool designed to perform a handy task.'
        },
        {
          matchType: 'starts',
          answer: 'gala',
          aliases: [],
          clue: 'Glamorous formal evening party or fundraiser featuring black-tie attire and dining.'
        },
        {
          matchType: 'starts',
          answer: 'gallery',
          aliases: [],
          clue: 'Exhibition room or venue where paintings, sculptures, and photographs are displayed for viewing.'
        },
        {
          matchType: 'starts',
          answer: 'garage',
          aliases: [],
          clue: 'Covered structure attached to or near a house for parking cars and storing tools.'
        },
        {
          matchType: 'starts',
          answer: 'garlic',
          aliases: [],
          clue: 'Pungent white culinary bulb divided into cloves and used to season savory dishes worldwide.'
        },
        {
          matchType: 'starts',
          answer: 'garnish',
          aliases: [],
          clue: 'Small edible touch like a sprig of parsley or lemon twist placed on a dish for presentation.'
        },
        {
          matchType: 'starts',
          answer: 'gazebo',
          aliases: [],
          clue: 'Freestanding open-sided garden pavilion with a roof where people sit outdoors in shade.'
        },
        {
          matchType: 'starts',
          answer: 'gelato',
          aliases: [],
          clue: 'Dense, slow-churned Italian frozen dessert richer and creamier than standard ice cream.'
        },
        {
          matchType: 'starts',
          answer: 'genealogy',
          aliases: [],
          clue: 'Study and tracing of family trees, lineages, and ancestral history over the centuries.'
        },
        {
          matchType: 'starts',
          answer: 'genre',
          aliases: [],
          clue: 'Distinct category of movies, music, or books such as thriller, jazz, or sci-fi.'
        },
        {
          matchType: 'starts',
          answer: 'geyser',
          aliases: [],
          clue: 'Natural hot spring that periodically shoots a steaming column of water high into the air.'
        },
        {
          matchType: 'starts',
          answer: 'ginger',
          aliases: [],
          clue: 'Spicy aromatic root widely grated into Asian stir-fries, teas, and festive cookies.'
        },
        {
          matchType: 'starts',
          answer: 'glacier',
          aliases: [],
          clue: 'Massive slow-moving river of compacted snow and ice creeping down a mountain valley.'
        },
        {
          matchType: 'starts',
          answer: 'glamour',
          aliases: ['glamor'],
          clue: 'Exciting, polished allure associated with movie stars, red carpets, and high fashion.'
        },
        {
          matchType: 'starts',
          answer: 'glossary',
          aliases: [],
          clue: 'Alphabetical list of specialized terms and their definitions found at the end of a book.'
        },
        {
          matchType: 'starts',
          answer: 'gondola',
          aliases: [],
          clue: 'Long narrow flat-bottomed boat propelled with a single oar along the canals of Venice.'
        },
        {
          matchType: 'starts',
          answer: 'gossip',
          aliases: [],
          clue: 'Casual rumor or juicy personal chatter spread about other people\'s private lives.'
        },
        {
          matchType: 'starts',
          answer: 'gourmet',
          aliases: [],
          clue: 'Relating to fine, expertly crafted food and wine made with top-quality ingredients.'
        },
        {
          matchType: 'starts',
          answer: 'graffiti',
          aliases: [],
          clue: 'Unauthorized drawings, murals, or lettering spray-painted onto public walls and buildings.'
        },
        {
          matchType: 'starts',
          answer: 'gratuity',
          aliases: [],
          clue: 'Voluntary extra sum left for a waiter, driver, or bellhop in appreciation of good service.'
        },
        {
          matchType: 'starts',
          answer: 'gravity',
          aliases: [],
          clue: 'Invisible natural force that pulls objects toward Earth and keeps planets in orbit.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'habitat',
          aliases: [],
          clue: 'Natural home environment where a particular species of plant or animal lives and thrives.'
        },
        {
          matchType: 'starts',
          answer: 'haiku',
          aliases: [],
          clue: 'Traditional Japanese three-line poem following a five-seven-five syllable structure.'
        },
        {
          matchType: 'starts',
          answer: 'hallmark',
          aliases: [],
          clue: 'Distinctive defining trait, or an official stamp certifying the purity of gold or silver.'
        },
        {
          matchType: 'starts',
          answer: 'hammock',
          aliases: [],
          clue: 'Sling of woven fabric or netting hung between two trees for relaxing outdoors.'
        },
        {
          matchType: 'starts',
          answer: 'handbook',
          aliases: [],
          clue: 'Concise pocket guide offering rules, tips, or key instructions for employees or travelers.'
        },
        {
          matchType: 'starts',
          answer: 'harbor',
          aliases: ['harbour'],
          clue: 'Sheltered stretch of coastal water where ships dock safely away from rough waves.'
        },
        {
          matchType: 'starts',
          answer: 'harmony',
          aliases: [],
          clue: 'Pleasing blend of musical notes played together, or peaceful agreement between people.'
        },
        {
          matchType: 'starts',
          answer: 'harvest',
          aliases: [],
          clue: 'Seasonal gathering of ripe crops, fruit, or grapes from fields and vineyards.'
        },
        {
          matchType: 'starts',
          answer: 'hazard',
          aliases: [],
          clue: 'Potential source of danger or risk on a highway, workplace, or golf course.'
        },
        {
          matchType: 'starts',
          answer: 'headline',
          aliases: [],
          clue: 'Bold large-print title at the top of a newspaper story summarizing the main news.'
        },
        {
          matchType: 'starts',
          answer: 'heirloom',
          aliases: [],
          clue: 'Valued antique ring, clock, or keepsake passed down within a family for generations.'
        },
        {
          matchType: 'starts',
          answer: 'hemisphere',
          aliases: [],
          clue: 'Exact half of the globe, divided either north-south by the equator or east-west.'
        },
        {
          matchType: 'starts',
          answer: 'herbal',
          aliases: [],
          clue: 'Made from dried leaves, flowers, or roots rather than traditional black tea leaves.'
        },
        {
          matchType: 'starts',
          answer: 'heritage',
          aliases: [],
          clue: 'Historic monuments, traditions, and cultural legacy inherited from earlier generations.'
        },
        {
          matchType: 'starts',
          answer: 'hibernate',
          aliases: [],
          clue: 'Spend the cold winter months in a deep, energy-saving dormant state as bears do.'
        },
        {
          matchType: 'starts',
          answer: 'highway',
          aliases: [],
          clue: 'Major multi-lane road built for fast, long-distance travel between cities.'
        },
        {
          matchType: 'starts',
          answer: 'horizon',
          aliases: [],
          clue: 'Distant apparent line where the earth or ocean seems to meet the sky.'
        },
        {
          matchType: 'starts',
          answer: 'horoscope',
          aliases: [],
          clue: 'Daily or monthly astrological forecast based on the positions of the stars and planets.'
        },
        {
          matchType: 'starts',
          answer: 'hostel',
          aliases: [],
          clue: 'Budget-friendly lodging favored by backpackers, often featuring shared bunk rooms.'
        },
        {
          matchType: 'starts',
          answer: 'hummus',
          aliases: [],
          clue: 'Smooth Middle Eastern dip blended from chickpeas, tahini, olive oil, lemon, and garlic.'
        },
        {
          matchType: 'starts',
          answer: 'humor',
          aliases: ['humour'],
          clue: 'Quality of being funny, or a person\'s ability to appreciate jokes and comedy.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'iceberg',
          aliases: [],
          clue: 'Towering frozen freshwater mass broken off a glacier and drifting in polar seas.'
        },
        {
          matchType: 'starts',
          answer: 'icon',
          aliases: [],
          clue: 'Widely revered symbol, celebrity, or tiny clickable graphic on a computer screen.'
        },
        {
          matchType: 'starts',
          answer: 'igloo',
          aliases: [],
          clue: 'Dome-shaped Arctic shelter traditionally constructed out of packed blocks of snow.'
        },
        {
          matchType: 'starts',
          answer: 'illusion',
          aliases: [],
          clue: 'Visual trick or magic act that fools the eyes into seeing something that is not really there.'
        },
        {
          matchType: 'starts',
          answer: 'immigrant',
          aliases: [],
          clue: 'Person who moves permanently from their native country to settle in a new nation.'
        },
        {
          matchType: 'starts',
          answer: 'immunity',
          aliases: [],
          clue: 'Body\'s natural resistance to a disease, or legal protection from prosecution.'
        },
        {
          matchType: 'starts',
          answer: 'import',
          aliases: [],
          clue: 'Bring foreign-made merchandise into a country for domestic sale or use.'
        },
        {
          matchType: 'starts',
          answer: 'impulse',
          aliases: [],
          clue: 'Sudden strong urge to act or buy something on the spot without planning ahead.'
        },
        {
          matchType: 'starts',
          answer: 'incentive',
          aliases: [],
          clue: 'Reward, perk, or discount offered to motivate people to work harder or make a purchase.'
        },
        {
          matchType: 'starts',
          answer: 'income',
          aliases: [],
          clue: 'Regular money earned from wages, investments, rental properties, or running a business.'
        },
        {
          matchType: 'starts',
          answer: 'indigo',
          aliases: [],
          clue: 'Deep rich dye shade sitting between blue and violet on the color spectrum.'
        },
        {
          matchType: 'starts',
          answer: 'inflation',
          aliases: [],
          clue: 'General rise in consumer prices over time that lowers the purchasing power of money.'
        },
        {
          matchType: 'starts',
          answer: 'ingredient',
          aliases: [],
          clue: 'Any individual food item, spice, or liquid listed in a recipe to prepare a dish.'
        },
        {
          matchType: 'starts',
          answer: 'inherit',
          aliases: [],
          clue: 'Receive money, property, or physical traits from parents or earlier relatives.'
        },
        {
          matchType: 'starts',
          answer: 'insomnia',
          aliases: [],
          clue: 'Persistent difficulty falling asleep or staying asleep through the night.'
        },
        {
          matchType: 'starts',
          answer: 'insurance',
          aliases: [],
          clue: 'Paid policy that financially protects against accidents, illness, theft, or property damage.'
        },
        {
          matchType: 'starts',
          answer: 'interest',
          aliases: [],
          clue: 'Extra fee charged for borrowing money, or the return earned on a savings account.'
        },
        {
          matchType: 'starts',
          answer: 'intermission',
          aliases: [],
          clue: 'Short scheduled break halfway through a stage play, opera, or symphony concert.'
        },
        {
          matchType: 'starts',
          answer: 'interview',
          aliases: [],
          clue: 'Formal question-and-answer meeting between a job applicant and a hiring manager.'
        },
        {
          matchType: 'starts',
          answer: 'invoice',
          aliases: [],
          clue: 'Itemized bill sent by a seller or freelancer requesting payment for goods or work completed.'
        },
        {
          matchType: 'starts',
          answer: 'itinerary',
          aliases: [],
          clue: 'Detailed day-by-day travel schedule listing flights, hotels, and planned sightseeing stops.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jackpot',
          aliases: [],
          clue: 'Massive top cash prize won in a lottery drawing, game show, or slot machine.'
        },
        {
          matchType: 'starts',
          answer: 'jade',
          aliases: [],
          clue: 'Smooth ornamental green gemstone deeply treasured in Chinese art and carvings.'
        },
        {
          matchType: 'starts',
          answer: 'jaguar',
          aliases: [],
          clue: 'Powerful spotted big cat native to the rainforests of Central and South America.'
        },
        {
          matchType: 'starts',
          answer: 'jambalaya',
          aliases: [],
          clue: 'Hearty spiced Louisiana rice dish cooked with sausage, seafood, chicken, and vegetables.'
        },
        {
          matchType: 'starts',
          answer: 'jargon',
          aliases: [],
          clue: 'Specialized technical lingo used by a profession that outsiders often find hard to follow.'
        },
        {
          matchType: 'starts',
          answer: 'jasmine',
          aliases: [],
          clue: 'Climbing shrub prized for its fragrant white blossoms used to scent green tea and perfume.'
        },
        {
          matchType: 'starts',
          answer: 'javelin',
          aliases: [],
          clue: 'Light spear-like shaft thrown for maximum distance in track-and-field competitions.'
        },
        {
          matchType: 'starts',
          answer: 'jazz',
          aliases: [],
          clue: 'Expressive musical genre born in New Orleans, celebrated for improvisation and brass solos.'
        },
        {
          matchType: 'starts',
          answer: 'jealousy',
          aliases: [],
          clue: 'Envious feeling of resentment toward a rival\'s success, possessions, or affection.'
        },
        {
          matchType: 'starts',
          answer: 'jersey',
          aliases: [],
          clue: 'Numbered athletic shirt worn by members of a sports team, or a stretchy knitted fabric.'
        },
        {
          matchType: 'starts',
          answer: 'jetlag',
          aliases: ['jet lag'],
          clue: 'Temporary sleepiness and fatigue caused by flying rapidly across several time zones.'
        },
        {
          matchType: 'starts',
          answer: 'jewelry',
          aliases: ['jewellery'],
          clue: 'Decorative personal ornaments such as rings, bracelets, necklaces, and earrings.'
        },
        {
          matchType: 'starts',
          answer: 'jigsaw',
          aliases: [],
          clue: 'Interlocking picture puzzle made of hundreds of irregularly shaped pieces to assemble.'
        },
        {
          matchType: 'starts',
          answer: 'jingle',
          aliases: [],
          clue: 'Short catchy musical tune written to make a radio or TV commercial memorable.'
        },
        {
          matchType: 'starts',
          answer: 'jockey',
          aliases: [],
          clue: 'Professional rider who steers racehorses on a track during competitive events.'
        },
        {
          matchType: 'starts',
          answer: 'journal',
          aliases: [],
          clue: 'Academic periodical, accounting ledger, or daily notebook for recording personal entries.'
        },
        {
          matchType: 'starts',
          answer: 'journey',
          aliases: [],
          clue: 'Extended trip or passage from one destination to another, often involving adventure.'
        },
        {
          matchType: 'starts',
          answer: 'jubilee',
          aliases: [],
          clue: 'Special milestone celebration, especially a monarch\'s twenty-fifth or fiftieth year on the throne.'
        },
        {
          matchType: 'starts',
          answer: 'jukebox',
          aliases: [],
          clue: 'Coin-operated vintage music machine in diners that plays selected records on demand.'
        },
        {
          matchType: 'starts',
          answer: 'junction',
          aliases: [],
          clue: 'Intersection or hub where two or more highways, rail lines, or rivers meet.'
        },
        {
          matchType: 'starts',
          answer: 'jury',
          aliases: [],
          clue: 'Panel of citizens sworn to hear trial evidence in court and reach a fair verdict.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kaleidoscope',
          aliases: [],
          clue: 'Optical tube with angled mirrors and colored bits that creates shifting symmetrical patterns.'
        },
        {
          matchType: 'starts',
          answer: 'kangaroo',
          aliases: [],
          clue: 'Large leaping Australian marsupial known for carrying its joey inside a front pouch.'
        },
        {
          matchType: 'starts',
          answer: 'karaoke',
          aliases: [],
          clue: 'Lively pastime where people sing popular hits into a mic while lyrics scroll on screen.'
        },
        {
          matchType: 'starts',
          answer: 'karate',
          aliases: [],
          clue: 'Traditional Japanese martial art emphasizing swift strikes, blocks, and disciplined kicks.'
        },
        {
          matchType: 'starts',
          answer: 'karma',
          aliases: [],
          clue: 'Spiritual idea that a person\'s good or bad deeds come back to shape their future fate.'
        },
        {
          matchType: 'starts',
          answer: 'kayak',
          aliases: [],
          clue: 'Sleek narrow watercraft paddled from a seated position using a double-bladed oar.'
        },
        {
          matchType: 'starts',
          answer: 'kebab',
          aliases: ['kabob'],
          clue: 'Skewered pieces of marinated meat and vegetables cooked over an open grill.'
        },
        {
          matchType: 'starts',
          answer: 'keepsake',
          aliases: [],
          clue: 'Small sentimental token saved in fond memory of a loved one or special trip.'
        },
        {
          matchType: 'starts',
          answer: 'kennel',
          aliases: [],
          clue: 'Small outdoor shelter for a pet dog, or a commercial facility that boards dogs overnight.'
        },
        {
          matchType: 'starts',
          answer: 'kernel',
          aliases: [],
          clue: 'Edible inner seed inside a nutshell, or a single grain popped to make cinema snacks.'
        },
        {
          matchType: 'starts',
          answer: 'ketchup',
          aliases: ['catsup'],
          clue: 'Classic tangy red table condiment made from tomatoes, vinegar, and sugar.'
        },
        {
          matchType: 'starts',
          answer: 'kettle',
          aliases: [],
          clue: 'Spouted metal pot or electric kitchen appliance used to bring water to a boil.'
        },
        {
          matchType: 'starts',
          answer: 'keyboard',
          aliases: [],
          clue: 'Row of lettered buttons for typing on a computer, or an electronic piano-style instrument.'
        },
        {
          matchType: 'starts',
          answer: 'kidney',
          aliases: [],
          clue: 'Either of two bean-shaped internal organs that filter waste out of the bloodstream.'
        },
        {
          matchType: 'starts',
          answer: 'kilometer',
          aliases: ['kilometre'],
          clue: 'Metric unit of road distance equal to about six-tenths of a mile, used on highways worldwide.'
        },
        {
          matchType: 'starts',
          answer: 'kilt',
          aliases: [],
          clue: 'Pleated tartan garment traditionally worn around the waist by Scottish Highlanders.'
        },
        {
          matchType: 'starts',
          answer: 'kimono',
          aliases: [],
          clue: 'Traditional long, wide-sleeved Japanese robe secured at the waist with a broad sash.'
        },
        {
          matchType: 'starts',
          answer: 'kindergarten',
          aliases: [],
          clue: 'Introductory school year for five-year-olds bridging preschool and first grade.'
        },
        {
          matchType: 'starts',
          answer: 'kingdom',
          aliases: [],
          clue: 'Realm or sovereign country ruled by a crowned monarch.'
        },
        {
          matchType: 'starts',
          answer: 'kiosk',
          aliases: [],
          clue: 'Compact freestanding booth or counter selling tickets, coffee, or magazines in a public place.'
        },
        {
          matchType: 'starts',
          answer: 'kiwi',
          aliases: [],
          clue: 'Fuzzy brown oval fruit with tart bright-green flesh and tiny black seeds.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'labyrinth',
          aliases: [],
          clue: 'Intricate maze of twisting passages designed to confuse anyone trying to find the exit.'
        },
        {
          matchType: 'starts',
          answer: 'lagoon',
          aliases: [],
          clue: 'Calm shallow stretch of coastal water separated from the open ocean by a reef or sandbar.'
        },
        {
          matchType: 'starts',
          answer: 'landmark',
          aliases: [],
          clue: 'Iconic monument, tower, or natural feature that immediately identifies a city or region.'
        },
        {
          matchType: 'starts',
          answer: 'landlord',
          aliases: [],
          clue: 'Property owner who rents out an apartment, house, or storefront to tenants.'
        },
        {
          matchType: 'starts',
          answer: 'lantern',
          aliases: [],
          clue: 'Portable light source enclosed in glass or paper panels to protect the flame or bulb from wind.'
        },
        {
          matchType: 'starts',
          answer: 'lasagna',
          aliases: ['lasagne'],
          clue: 'Baked Italian comfort dish built from flat pasta sheets layered with sauce and melted cheese.'
        },
        {
          matchType: 'starts',
          answer: 'latitude',
          aliases: [],
          clue: 'Geographic measurement of how far north or south a location lies from the equator.'
        },
        {
          matchType: 'starts',
          answer: 'laundry',
          aliases: [],
          clue: 'Pile of worn clothes, towels, and bedsheets waiting to be washed, dried, and folded.'
        },
        {
          matchType: 'starts',
          answer: 'lavender',
          aliases: [],
          clue: 'Fragrant purple-flowered plant widely used in soaps, sachets, and calming essential oils.'
        },
        {
          matchType: 'starts',
          answer: 'lawyer',
          aliases: ['attorney'],
          clue: 'Licensed legal professional who advises clients and represents them in court.'
        },
        {
          matchType: 'starts',
          answer: 'layover',
          aliases: [],
          clue: 'Scheduled waiting stop between connecting flights at an intermediate airport.'
        },
        {
          matchType: 'starts',
          answer: 'lease',
          aliases: [],
          clue: 'Binding contract granting a tenant use of a home, office, or car for a set period and fee.'
        },
        {
          matchType: 'starts',
          answer: 'legacy',
          aliases: [],
          clue: 'Money, property, or lasting reputation handed down to future generations.'
        },
        {
          matchType: 'starts',
          answer: 'lemonade',
          aliases: [],
          clue: 'Refreshing chilled summer drink mixed from fresh yellow citrus juice, water, and sweetener.'
        },
        {
          matchType: 'starts',
          answer: 'license',
          aliases: ['licence'],
          clue: 'Official government permit authorizing someone to drive a car, fish, or practice a trade.'
        },
        {
          matchType: 'starts',
          answer: 'limousine',
          aliases: ['limo'],
          clue: 'Extra-long luxury chauffeur-driven car hired for weddings, proms, and VIP events.'
        },
        {
          matchType: 'starts',
          answer: 'linen',
          aliases: [],
          clue: 'Crisp, breathable natural fabric woven from flax fibers, popular for summer shirts and tablecloths.'
        },
        {
          matchType: 'starts',
          answer: 'lobby',
          aliases: [],
          clue: 'Spacious public entrance hall inside a hotel, office tower, or cinema where guests gather.'
        },
        {
          matchType: 'starts',
          answer: 'longitude',
          aliases: [],
          clue: 'Imaginary vertical measurement marking how far east or west a place lies from Greenwich.'
        },
        {
          matchType: 'starts',
          answer: 'lottery',
          aliases: [],
          clue: 'Game of chance where players buy numbered tickets hoping to draw a huge cash prize.'
        },
        {
          matchType: 'starts',
          answer: 'luggage',
          aliases: ['baggage'],
          clue: 'Suitcases, duffels, and carry-on bags packed with belongings for a trip.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'macaroni',
          aliases: [],
          clue: 'Short curved hollow pasta tubes famously baked with a rich creamy cheese sauce.'
        },
        {
          matchType: 'starts',
          answer: 'magazine',
          aliases: [],
          clue: 'Glossy periodical publication filled with feature articles, interviews, and photography.'
        },
        {
          matchType: 'starts',
          answer: 'magnet',
          aliases: [],
          clue: 'Piece of iron or alloy that creates an invisible field attracting other metallic objects.'
        },
        {
          matchType: 'starts',
          answer: 'manicure',
          aliases: [],
          clue: 'Cosmetic salon treatment that trims, shapes, and polishes the fingernails.'
        },
        {
          matchType: 'starts',
          answer: 'mansion',
          aliases: [],
          clue: 'Grand, sprawling private residence with dozens of rooms and landscaped grounds.'
        },
        {
          matchType: 'starts',
          answer: 'marathon',
          aliases: [],
          clue: 'Grueling long-distance footrace covering twenty-six point two miles.'
        },
        {
          matchType: 'starts',
          answer: 'margarita',
          aliases: [],
          clue: 'Classic Mexican cocktail shaken with tequila, lime juice, and orange liqueur in a salted glass.'
        },
        {
          matchType: 'starts',
          answer: 'marina',
          aliases: [],
          clue: 'Modern harbor basin lined with slips and docks for mooring pleasure boats and sailboats.'
        },
        {
          matchType: 'starts',
          answer: 'marmalade',
          aliases: [],
          clue: 'Tangy breakfast spread simmered from sugar and citrus fruit including strips of peel.'
        },
        {
          matchType: 'starts',
          answer: 'mascot',
          aliases: [],
          clue: 'Costumed character or animal emblem that cheers on fans and represents a sports team.'
        },
        {
          matchType: 'starts',
          answer: 'matinee',
          aliases: [],
          clue: 'Afternoon screening of a movie or daytime stage performance, often with cheaper tickets.'
        },
        {
          matchType: 'starts',
          answer: 'mattress',
          aliases: [],
          clue: 'Thick cushioned pad resting on a bed frame that supports the body during sleep.'
        },
        {
          matchType: 'starts',
          answer: 'memoir',
          aliases: [],
          clue: 'Nonfiction book in which an author recounts personal experiences from a chapter of their own life.'
        },
        {
          matchType: 'starts',
          answer: 'mentor',
          aliases: [],
          clue: 'Experienced advisor who guides, coaches, and supports a younger colleague\'s career.'
        },
        {
          matchType: 'starts',
          answer: 'menu',
          aliases: [],
          clue: 'Printed card or digital list showing all dishes and drinks available to order at a restaurant.'
        },
        {
          matchType: 'starts',
          answer: 'meridian',
          aliases: [],
          clue: 'Imaginary line of longitude running from the North Pole to the South Pole.'
        },
        {
          matchType: 'starts',
          answer: 'metaphor',
          aliases: [],
          clue: 'Figure of speech that describes one thing as being another without using "like" or "as."'
        },
        {
          matchType: 'starts',
          answer: 'mileage',
          aliases: [],
          clue: 'Total distance a vehicle has traveled, or its fuel efficiency measured per gallon.'
        },
        {
          matchType: 'starts',
          answer: 'mirage',
          aliases: [],
          clue: 'Optical phenomenon in hot deserts that makes distant air shimmer like a pool of water.'
        },
        {
          matchType: 'starts',
          answer: 'monopoly',
          aliases: [],
          clue: 'Market situation where a single company dominates an entire industry with no competition.'
        },
        {
          matchType: 'starts',
          answer: 'mortgage',
          aliases: [],
          clue: 'Long-term bank loan taken out specifically to purchase a home or real estate.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'napkin',
          aliases: ['serviette'],
          clue: 'Folded square of cloth or paper placed on the lap to wipe hands and lips while dining.'
        },
        {
          matchType: 'starts',
          answer: 'narrator',
          aliases: [],
          clue: 'Unseen voice or storyteller who guides the audience through a novel or documentary.'
        },
        {
          matchType: 'starts',
          answer: 'nausea',
          aliases: [],
          clue: 'Queasy, unsettled feeling in the stomach that often accompanies motion sickness.'
        },
        {
          matchType: 'starts',
          answer: 'nectar',
          aliases: [],
          clue: 'Sweet sugary liquid produced inside flowers that attracts bees and hummingbirds.'
        },
        {
          matchType: 'starts',
          answer: 'neighbor',
          aliases: ['neighbour'],
          clue: 'Person who lives next door or right down the street from your home.'
        },
        {
          matchType: 'starts',
          answer: 'neon',
          aliases: [],
          clue: 'Bright glowing gas sealed in glass tubes to create vivid illuminated storefront signs.'
        },
        {
          matchType: 'starts',
          answer: 'nephew',
          aliases: [],
          clue: 'Son of a person\'s brother or sister, or of their spouse\'s sibling.'
        },
        {
          matchType: 'starts',
          answer: 'newsletter',
          aliases: [],
          clue: 'Periodic email or printed bulletin sharing updates, curated tips, or club announcements.'
        },
        {
          matchType: 'starts',
          answer: 'nomad',
          aliases: [],
          clue: 'Member of a community that moves seasonally from place to place rather than settling permanently.'
        },
        {
          matchType: 'starts',
          answer: 'noodle',
          aliases: [],
          clue: 'Long thin strip or ribbon of unleavened dough boiled in soups or tossed in stir-fries.'
        },
        {
          matchType: 'starts',
          answer: 'nostalgia',
          aliases: [],
          clue: 'Warm, bittersweet longing for the happy memories and styles of bygone days.'
        },
        {
          matchType: 'starts',
          answer: 'notary',
          aliases: [],
          clue: 'Officially commissioned witness who verifies signatures on deeds, contracts, and legal forms.'
        },
        {
          matchType: 'starts',
          answer: 'novel',
          aliases: [],
          clue: 'Full-length work of narrative prose fiction telling an extended story with developed characters.'
        },
        {
          matchType: 'starts',
          answer: 'novice',
          aliases: [],
          clue: 'Beginner who is brand-new to a sport, craft, or profession and still learning the basics.'
        },
        {
          matchType: 'starts',
          answer: 'nuance',
          aliases: [],
          clue: 'Subtle shade of meaning, tone, or color that takes careful attention to spot.'
        },
        {
          matchType: 'starts',
          answer: 'nugget',
          aliases: [],
          clue: 'Small solid lump of natural gold, or a bite-sized piece of breaded fried chicken.'
        },
        {
          matchType: 'starts',
          answer: 'nuisance',
          aliases: [],
          clue: 'Persistent minor annoyance, pest, or inconvenience that gets on people\'s nerves.'
        },
        {
          matchType: 'starts',
          answer: 'nursery',
          aliases: [],
          clue: 'Garden center where young plants and trees are grown for sale, or a baby\'s bedroom.'
        },
        {
          matchType: 'starts',
          answer: 'nutmeg',
          aliases: [],
          clue: 'Warm, fragrant spice grated from a hard brown tropical seed onto eggnog and pies.'
        },
        {
          matchType: 'starts',
          answer: 'nutrition',
          aliases: [],
          clue: 'Process of fueling the body with balanced vitamins, proteins, and wholesome foods.'
        },
        {
          matchType: 'starts',
          answer: 'nylon',
          aliases: [],
          clue: 'Lightweight, durable synthetic fiber invented in the 1930s for stockings, tents, and parachutes.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'oasis',
          aliases: [],
          clue: 'Lush fertile spot with fresh spring water and palm trees in the middle of an arid desert.'
        },
        {
          matchType: 'starts',
          answer: 'oath',
          aliases: [],
          clue: 'Solemn formal promise, such as swearing to tell the truth in a courtroom.'
        },
        {
          matchType: 'starts',
          answer: 'obituary',
          aliases: [],
          clue: 'Published newspaper notice announcing a person\'s death along with a brief life summary.'
        },
        {
          matchType: 'starts',
          answer: 'obstacle',
          aliases: [],
          clue: 'Physical barrier or tough challenge that blocks progress along a course or plan.'
        },
        {
          matchType: 'starts',
          answer: 'octagon',
          aliases: [],
          clue: 'Flat geometric shape with eight straight sides, famously used for red traffic stop signs.'
        },
        {
          matchType: 'starts',
          answer: 'octopus',
          aliases: [],
          clue: 'Clever sea creature with a soft rounded body and eight flexible suction-cupped arms.'
        },
        {
          matchType: 'starts',
          answer: 'odometer',
          aliases: [],
          clue: 'Dashboard gauge in a vehicle that tracks the total distance driven over its lifetime.'
        },
        {
          matchType: 'starts',
          answer: 'olive',
          aliases: [],
          clue: 'Small savory Mediterranean fruit cured for snacking or pressed into golden cooking oil.'
        },
        {
          matchType: 'starts',
          answer: 'omelet',
          aliases: ['omelette'],
          clue: 'Folded breakfast dish of beaten eggs cooked in a skillet around cheese, herbs, or veggies.'
        },
        {
          matchType: 'starts',
          answer: 'opera',
          aliases: [],
          clue: 'Grand theatrical art form where performers sing the entire drama accompanied by an orchestra.'
        },
        {
          matchType: 'starts',
          answer: 'optimist',
          aliases: [],
          clue: 'Cheerful person who naturally expects favorable outcomes and sees the glass half full.'
        },
        {
          matchType: 'starts',
          answer: 'orbit',
          aliases: [],
          clue: 'Curved gravitational path that a planet, moon, or satellite follows around a larger body.'
        },
        {
          matchType: 'starts',
          answer: 'orchard',
          aliases: [],
          clue: 'Cultivated grove of trees planted specifically to grow apples, peaches, or other fruit.'
        },
        {
          matchType: 'starts',
          answer: 'orchestra',
          aliases: [],
          clue: 'Large ensemble of string, brass, woodwind, and percussion musicians led by a conductor.'
        },
        {
          matchType: 'starts',
          answer: 'oregano',
          aliases: [],
          clue: 'Earthy dried Mediterranean herb generously sprinkled over pizza and Greek salads.'
        },
        {
          matchType: 'starts',
          answer: 'origami',
          aliases: [],
          clue: 'Traditional Japanese art of folding flat square sheets of paper into intricate figures.'
        },
        {
          matchType: 'starts',
          answer: 'ornament',
          aliases: [],
          clue: 'Decorative glass ball or miniature figurine hung on the branches of a winter tree.'
        },
        {
          matchType: 'starts',
          answer: 'outlaw',
          aliases: [],
          clue: 'Historic fugitive or bandit who lived on the run defying legal authorities.'
        },
        {
          matchType: 'starts',
          answer: 'ovation',
          aliases: [],
          clue: 'Enthusiastic prolonged burst of applause when an audience rises to honor a great show.'
        },
        {
          matchType: 'starts',
          answer: 'overtime',
          aliases: [],
          clue: 'Extra hours worked beyond a regular shift, or an added period played to break a sports tie.'
        },
        {
          matchType: 'starts',
          answer: 'oyster',
          aliases: [],
          clue: 'Rough-shelled bivalve mollusk served raw on the half shell and prized for producing pearls.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'pajamas',
          aliases: ['pyjamas'],
          clue: 'Comfortable loose-fitting two-piece outfit worn for sleeping at night.'
        },
        {
          matchType: 'starts',
          answer: 'palace',
          aliases: [],
          clue: 'Magnificent official residence of a king, queen, or royal family.'
        },
        {
          matchType: 'starts',
          answer: 'palette',
          aliases: [],
          clue: 'Thin flat board on which a painter mixes colors, or a coordinated scheme of shades.'
        },
        {
          matchType: 'starts',
          answer: 'pamphlet',
          aliases: [],
          clue: 'Small unbound paper booklet distributed to inform readers about a topic or cause.'
        },
        {
          matchType: 'starts',
          answer: 'pancake',
          aliases: [],
          clue: 'Flat round breakfast treat cooked from batter on a griddle and stacked with butter and maple syrup.'
        },
        {
          matchType: 'starts',
          answer: 'panorama',
          aliases: [],
          clue: 'Wide, sweeping, unobstructed view stretching across a skyline or mountain range.'
        },
        {
          matchType: 'starts',
          answer: 'pantry',
          aliases: [],
          clue: 'Small walk-in closet or cupboard off the kitchen where dry groceries and jars are stored.'
        },
        {
          matchType: 'starts',
          answer: 'paparazzi',
          aliases: [],
          clue: 'Freelance photographers who trail celebrities to snap candid pictures for tabloids.'
        },
        {
          matchType: 'starts',
          answer: 'paprika',
          aliases: [],
          clue: 'Vibrant red ground spice made from dried sweet or smoked peppers, famous in Hungarian dishes.'
        },
        {
          matchType: 'starts',
          answer: 'parachute',
          aliases: [],
          clue: 'Large fabric canopy that billows open to slow a skydiver\'s descent safely to the ground.'
        },
        {
          matchType: 'starts',
          answer: 'paradox',
          aliases: [],
          clue: 'Seemingly self-contradictory statement that turns out to express a surprising truth.'
        },
        {
          matchType: 'starts',
          answer: 'parcel',
          aliases: [],
          clue: 'Wrapped package or box sent through the postal service or a courier.'
        },
        {
          matchType: 'starts',
          answer: 'parody',
          aliases: [],
          clue: 'Humorous imitation that pokes playful fun at a well-known song, movie, or genre.'
        },
        {
          matchType: 'starts',
          answer: 'passport',
          aliases: [],
          clue: 'Official government booklet confirming citizenship and required for international air travel.'
        },
        {
          matchType: 'starts',
          answer: 'pasta',
          aliases: [],
          clue: 'Staple Italian food shaped into spaghetti, penne, or fusilli from wheat dough and boiled.'
        },
        {
          matchType: 'starts',
          answer: 'patio',
          aliases: [],
          clue: 'Paved outdoor seating area right beside a house, furnished for dining and lounging.'
        },
        {
          matchType: 'starts',
          answer: 'payroll',
          aliases: [],
          clue: 'Company ledger of active staff and the total wages distributed to them on a set schedule.'
        },
        {
          matchType: 'starts',
          answer: 'pedestrian',
          aliases: [],
          clue: 'Person traveling on foot along a crosswalk or city street rather than in a vehicle.'
        },
        {
          matchType: 'starts',
          answer: 'pendulum',
          aliases: [],
          clue: 'Suspended weighted rod swinging steadily back and forth to regulate a grandfather clock.'
        },
        {
          matchType: 'starts',
          answer: 'peninsula',
          aliases: [],
          clue: 'Piece of land jutting into the sea so that it is surrounded by water on three sides.'
        },
        {
          matchType: 'starts',
          answer: 'pharmacy',
          aliases: ['chemist'],
          clue: 'Licensed retail counter where prescription medications and over-the-counter remedies are dispensed.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quail',
          aliases: [],
          clue: 'Small plump speckled game bird prized in fine dining and known for its tiny spotted eggs.'
        },
        {
          matchType: 'starts',
          answer: 'quality',
          aliases: [],
          clue: 'Level of excellence and craftsmanship that sets a superior product apart from a cheap one.'
        },
        {
          matchType: 'starts',
          answer: 'quantity',
          aliases: [],
          clue: 'Exact countable number or measurable amount of a substance or item.'
        },
        {
          matchType: 'starts',
          answer: 'quarantine',
          aliases: [],
          clue: 'Mandatory period of separation used to keep a contagious illness from spreading.'
        },
        {
          matchType: 'starts',
          answer: 'quarry',
          aliases: [],
          clue: 'Vast open-air pit where limestone, marble, or granite is cut and extracted from the earth.'
        },
        {
          matchType: 'starts',
          answer: 'quarter',
          aliases: [],
          clue: 'One of four equal fractions of a whole, or a silver-colored US coin worth twenty-five cents.'
        },
        {
          matchType: 'starts',
          answer: 'quartet',
          aliases: [],
          clue: 'Musical ensemble composed of four vocalists or string players performing together.'
        },
        {
          matchType: 'starts',
          answer: 'quartz',
          aliases: [],
          clue: 'Sparkling natural mineral crystal used inside modern watches to keep precise time.'
        },
        {
          matchType: 'starts',
          answer: 'queen',
          aliases: [],
          clue: 'Female sovereign who wears the crown, or the strongest versatile piece on a chessboard.'
        },
        {
          matchType: 'starts',
          answer: 'quench',
          aliases: [],
          clue: 'Satisfy a dry throat and strong thirst with a cool refreshing drink.'
        },
        {
          matchType: 'starts',
          answer: 'query',
          aliases: [],
          clue: 'Polite question or formal search request submitted to look up data in a system.'
        },
        {
          matchType: 'starts',
          answer: 'quest',
          aliases: [],
          clue: 'Epic adventurous mission undertaken to find a treasure or achieve a noble goal.'
        },
        {
          matchType: 'starts',
          answer: 'queue',
          aliases: [],
          clue: 'Orderly single-file line of customers or vehicles waiting patiently for their turn.'
        },
        {
          matchType: 'starts',
          answer: 'quiche',
          aliases: [],
          clue: 'Savory baked French tart filled with creamy egg custard, cheese, and vegetables or bacon.'
        },
        {
          matchType: 'starts',
          answer: 'quicksand',
          aliases: [],
          clue: 'Treacherous patch of waterlogged loose grit that drags down anything heavy stepping onto it.'
        },
        {
          matchType: 'starts',
          answer: 'quilt',
          aliases: [],
          clue: 'Cozy bed blanket crafted by stitching patterned patchwork fabric over a padded layer.'
        },
        {
          matchType: 'starts',
          answer: 'quinoa',
          aliases: [],
          clue: 'Nutritious fluffy South American seed cooked in boiling water as a protein-rich alternative to rice.'
        },
        {
          matchType: 'starts',
          answer: 'quintet',
          aliases: [],
          clue: 'Group of five musicians, singers, or basketball players working together as a unit.'
        },
        {
          matchType: 'starts',
          answer: 'quirk',
          aliases: [],
          clue: 'Amusing little eccentricity or unusual personal habit that makes someone memorable.'
        },
        {
          matchType: 'starts',
          answer: 'quiz',
          aliases: [],
          clue: 'Short playful trivia contest or quick informal test of general knowledge.'
        },
        {
          matchType: 'starts',
          answer: 'quota',
          aliases: [],
          clue: 'Fixed numerical target or allocated share set for sales reps, imports, or production.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'radar',
          aliases: [],
          clue: 'Detection system using radio waves to track aircraft, ships, and approaching rainstorms.'
        },
        {
          matchType: 'starts',
          answer: 'raffle',
          aliases: [],
          clue: 'Charity fundraiser where numbered tickets are drawn at random to award donated prizes.'
        },
        {
          matchType: 'starts',
          answer: 'ranch',
          aliases: [],
          clue: 'Expansive rural property dedicated to raising cattle, horses, or sheep.'
        },
        {
          matchType: 'starts',
          answer: 'ransom',
          aliases: [],
          clue: 'Sum of money demanded by kidnappers in exchange for releasing a captive safely.'
        },
        {
          matchType: 'starts',
          answer: 'rapport',
          aliases: [],
          clue: 'Warm, easy mutual understanding and trust that makes conversation flow naturally.'
        },
        {
          matchType: 'starts',
          answer: 'ravioli',
          aliases: [],
          clue: 'Classic Italian pasta pillows stuffed with ricotta, spinach, or seasoned meat.'
        },
        {
          matchType: 'starts',
          answer: 'receipt',
          aliases: [],
          clue: 'Printed or digital proof of purchase showing every item bought and the total paid.'
        },
        {
          matchType: 'starts',
          answer: 'recipe',
          aliases: [],
          clue: 'Step-by-step kitchen guide listing exact ingredients and instructions for preparing a dish.'
        },
        {
          matchType: 'starts',
          answer: 'referee',
          aliases: [],
          clue: 'Neutral sports official who blows a whistle to enforce the rules during a match.'
        },
        {
          matchType: 'starts',
          answer: 'refund',
          aliases: [],
          clue: 'Return of money to a shopper after bringing back a faulty or unwanted item.'
        },
        {
          matchType: 'starts',
          answer: 'rehearsal',
          aliases: [],
          clue: 'Practice session where actors, dancers, or musicians run through a show before opening night.'
        },
        {
          matchType: 'starts',
          answer: 'remake',
          aliases: [],
          clue: 'Newly filmed modern version of a classic older movie or video game.'
        },
        {
          matchType: 'starts',
          answer: 'rent',
          aliases: [],
          clue: 'Regular monthly payment made by a tenant to occupy a house, apartment, or studio.'
        },
        {
          matchType: 'starts',
          answer: 'replica',
          aliases: [],
          clue: 'Exact scale model or faithful copy crafted to match an original artwork or historic object.'
        },
        {
          matchType: 'starts',
          answer: 'resort',
          aliases: [],
          clue: 'Vacation destination complex offering hotels, pools, dining, and leisure activities all in one place.'
        },
        {
          matchType: 'starts',
          answer: 'resume',
          aliases: ['cv'],
          clue: 'Concise document summarizing a job seeker\'s work history, education, and skills.'
        },
        {
          matchType: 'starts',
          answer: 'retail',
          aliases: [],
          clue: 'Sale of consumer merchandise directly to everyday shoppers in stores or online.'
        },
        {
          matchType: 'starts',
          answer: 'rhythm',
          aliases: [],
          clue: 'Regular recurring beat or pulse that drives a song and gets listeners tapping their feet.'
        },
        {
          matchType: 'starts',
          answer: 'risotto',
          aliases: [],
          clue: 'Creamy northern Italian rice dish slowly stirred with warm broth, butter, and parmesan.'
        },
        {
          matchType: 'starts',
          answer: 'royalty',
          aliases: [],
          clue: 'Monarchs and their family, or the ongoing percentage paid to an author or musician per sale.'
        },
        {
          matchType: 'starts',
          answer: 'rumor',
          aliases: ['rumour'],
          clue: 'Unverified piece of hearsay circulating from person to person without confirmed proof.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'safari',
          aliases: [],
          clue: 'Guided wildlife-viewing expedition across the plains and game reserves of Africa.'
        },
        {
          matchType: 'starts',
          answer: 'saffron',
          aliases: [],
          clue: 'Luxurious crimson spice harvested from crocus threads that turns paella and rice golden.'
        },
        {
          matchType: 'starts',
          answer: 'salary',
          aliases: [],
          clue: 'Fixed annual compensation paid regularly to an employee, usually biweekly or monthly.'
        },
        {
          matchType: 'starts',
          answer: 'salsa',
          aliases: [],
          clue: 'Zesty Mexican dip of chopped tomatoes, onions, and chilies, or an energetic Latin dance.'
        },
        {
          matchType: 'starts',
          answer: 'sauna',
          aliases: [],
          clue: 'Wood-paneled steamy hot room designed for sweating and unwinding, hugely popular in Finland.'
        },
        {
          matchType: 'starts',
          answer: 'savanna',
          aliases: ['savannah'],
          clue: 'Vast tropical grassland dotted with scattered acacia trees, home to lions and giraffes.'
        },
        {
          matchType: 'starts',
          answer: 'scandal',
          aliases: [],
          clue: 'Shocking public controversy caused by unethical, dishonest, or outrageous behavior.'
        },
        {
          matchType: 'starts',
          answer: 'scenery',
          aliases: [],
          clue: 'Picturesque natural landscapes admired while traveling, or painted backdrops on a stage.'
        },
        {
          matchType: 'starts',
          answer: 'schedule',
          aliases: [],
          clue: 'Organized timetable listing appointment times, class hours, or train departures.'
        },
        {
          matchType: 'starts',
          answer: 'scholarship',
          aliases: [],
          clue: 'Financial grant awarded to help a talented student cover college tuition.'
        },
        {
          matchType: 'starts',
          answer: 'sculptor',
          aliases: [],
          clue: 'Visual artist who carves stone, shapes clay, or casts bronze into three-dimensional figures.'
        },
        {
          matchType: 'starts',
          answer: 'sequel',
          aliases: [],
          clue: 'Follow-up movie or novel that continues the story of an earlier hit work.'
        },
        {
          matchType: 'starts',
          answer: 'serenade',
          aliases: [],
          clue: 'Romantic song performed outdoors at night beneath a sweetheart\'s window.'
        },
        {
          matchType: 'starts',
          answer: 'shampoo',
          aliases: [],
          clue: 'Foaming liquid cleanser massaged into wet hair to wash away oil and dirt.'
        },
        {
          matchType: 'starts',
          answer: 'sidewalk',
          aliases: ['pavement'],
          clue: 'Raised concrete path running along the edge of a street to keep pedestrians safe from traffic.'
        },
        {
          matchType: 'starts',
          answer: 'silhouette',
          aliases: [],
          clue: 'Solid dark outline of a person or skyline seen dramatically against a bright background.'
        },
        {
          matchType: 'starts',
          answer: 'sitcom',
          aliases: [],
          clue: 'Lighthearted half-hour television comedy built around a recurring cast in everyday situations.'
        },
        {
          matchType: 'starts',
          answer: 'snorkel',
          aliases: [],
          clue: 'Curved breathing tube that lets swimmers float face down and watch coral reefs below.'
        },
        {
          matchType: 'starts',
          answer: 'sommelier',
          aliases: [],
          clue: 'Trained restaurant wine expert who curates the cellar and recommends pairings with meals.'
        },
        {
          matchType: 'starts',
          answer: 'souvenir',
          aliases: [],
          clue: 'Small keepsake, magnet, or postcard bought on a trip to remember a destination.'
        },
        {
          matchType: 'starts',
          answer: 'sweater',
          aliases: ['jumper', 'pullover'],
          clue: 'Warm knitted long-sleeved upper garment worn on top of a shirt during chilly weather.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'tabloid',
          aliases: [],
          clue: 'Sensationalist newspaper packed with celebrity gossip, bold photos, and dramatic headlines.'
        },
        {
          matchType: 'starts',
          answer: 'taco',
          aliases: [],
          clue: 'Folded Mexican tortilla filled with seasoned meat, beans, fresh toppings, and lime.'
        },
        {
          matchType: 'starts',
          answer: 'tailor',
          aliases: [],
          clue: 'Skilled garment maker who measures, alters, and custom-fits suits and trousers.'
        },
        {
          matchType: 'starts',
          answer: 'tango',
          aliases: [],
          clue: 'Passionate, dramatic partner dance with sharp footwork that originated in Buenos Aires.'
        },
        {
          matchType: 'starts',
          answer: 'tariff',
          aliases: [],
          clue: 'Government duty or customs charge imposed on imported goods crossing a national border.'
        },
        {
          matchType: 'starts',
          answer: 'tattoo',
          aliases: [],
          clue: 'Permanent decorative design inked beneath the surface of the skin with fine needles.'
        },
        {
          matchType: 'starts',
          answer: 'tavern',
          aliases: [],
          clue: 'Cozy traditional pub or inn serving ale, wine, and hearty comfort food to locals and travelers.'
        },
        {
          matchType: 'starts',
          answer: 'telescope',
          aliases: [],
          clue: 'Long optical instrument with lenses or mirrors used to view distant stars and planets.'
        },
        {
          matchType: 'starts',
          answer: 'tempo',
          aliases: [],
          clue: 'Speed or pace at which a musical piece is played or sung.'
        },
        {
          matchType: 'starts',
          answer: 'tenant',
          aliases: [],
          clue: 'Person or business paying rent to occupy someone else\'s apartment or commercial space.'
        },
        {
          matchType: 'starts',
          answer: 'terminal',
          aliases: [],
          clue: 'Major airport building where passengers check in, clear security, and board flights.'
        },
        {
          matchType: 'starts',
          answer: 'terrace',
          aliases: [],
          clue: 'Raised open paved deck or stepped hillside garden overlooking a scenic view.'
        },
        {
          matchType: 'starts',
          answer: 'theater',
          aliases: ['theatre'],
          clue: 'Venue with rows of seats and a stage or big screen for live plays and movies.'
        },
        {
          matchType: 'starts',
          answer: 'thermos',
          aliases: [],
          clue: 'Insulated double-walled flask that keeps soup piping hot or water icy cold for hours.'
        },
        {
          matchType: 'starts',
          answer: 'thriller',
          aliases: [],
          clue: 'Fast-paced, suspenseful film or novel filled with tension, twists, and high stakes.'
        },
        {
          matchType: 'starts',
          answer: 'tiramisu',
          aliases: [],
          clue: 'Layered Italian dessert of espresso-soaked ladyfingers, creamy mascarpone, and cocoa powder.'
        },
        {
          matchType: 'starts',
          answer: 'tire',
          aliases: ['tyre'],
          clue: 'Air-filled rubber ring mounted around a car or bicycle wheel to grip the road.'
        },
        {
          matchType: 'starts',
          answer: 'toll',
          aliases: [],
          clue: 'Fee collected from drivers to cross a bridge, tunnel, or express highway.'
        },
        {
          matchType: 'starts',
          answer: 'tornado',
          aliases: [],
          clue: 'Violently rotating funnel-shaped column of wind touching down from a severe thunderstorm.'
        },
        {
          matchType: 'starts',
          answer: 'trivia',
          aliases: [],
          clue: 'Entertaining collection of obscure facts and general-knowledge questions popular at pub quizzes.'
        },
        {
          matchType: 'starts',
          answer: 'trophy',
          aliases: [],
          clue: 'Shiny cup, plaque, or gilded statue awarded to the champion of a tournament or contest.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'ukulele',
          aliases: [],
          clue: 'Compact four-stringed acoustic instrument closely linked with sunny Hawaiian melodies.'
        },
        {
          matchType: 'starts',
          answer: 'ultimatum',
          aliases: [],
          clue: 'Final non-negotiable demand backed by a serious consequence if refused.'
        },
        {
          matchType: 'starts',
          answer: 'umbrella',
          aliases: [],
          clue: 'Folding fabric canopy on metal ribs carried overhead to block rain or harsh sunlight.'
        },
        {
          matchType: 'starts',
          answer: 'umpire',
          aliases: [],
          clue: 'Official positioned behind home plate or in a high chair to call plays in baseball or tennis.'
        },
        {
          matchType: 'starts',
          answer: 'underdog',
          aliases: [],
          clue: 'Competitor or sports team widely expected to lose against a much stronger favorite.'
        },
        {
          matchType: 'starts',
          answer: 'unicorn',
          aliases: [],
          clue: 'Mythical snow-white horse-like creature depicted with a single spiral horn on its forehead.'
        },
        {
          matchType: 'starts',
          answer: 'uniform',
          aliases: [],
          clue: 'Matching standardized outfit worn by pilots, nurses, students, or sports teammates.'
        },
        {
          matchType: 'starts',
          answer: 'union',
          aliases: [],
          clue: 'Organized association of employees that bargains collectively for fair wages and benefits.'
        },
        {
          matchType: 'starts',
          answer: 'unison',
          aliases: [],
          clue: 'Singing, speaking, or playing the exact same pitch or words simultaneously together.'
        },
        {
          matchType: 'starts',
          answer: 'universe',
          aliases: [],
          clue: 'Infinite expanse containing every galaxy, star, planet, and bit of matter in existence.'
        },
        {
          matchType: 'starts',
          answer: 'university',
          aliases: [],
          clue: 'Degree-granting institution of higher learning made up of academic colleges and faculties.'
        },
        {
          matchType: 'starts',
          answer: 'upgrade',
          aliases: [],
          clue: 'Complimentary or paid move to a roomier flight cabin, better hotel suite, or newer device.'
        },
        {
          matchType: 'starts',
          answer: 'upholstery',
          aliases: [],
          clue: 'Cushioned cloth or leather material fitted neatly onto sofas, dining chairs, and car seats.'
        },
        {
          matchType: 'starts',
          answer: 'upkeep',
          aliases: [],
          clue: 'Regular maintenance and ongoing expenses required to preserve a home or car in good condition.'
        },
        {
          matchType: 'starts',
          answer: 'uproar',
          aliases: [],
          clue: 'Sudden loud wave of public outrage, shouting, or boisterous commotion.'
        },
        {
          matchType: 'starts',
          answer: 'upset',
          aliases: [],
          clue: 'Shocking sports victory where a heavy favorite gets defeated by a lower-ranked opponent.'
        },
        {
          matchType: 'starts',
          answer: 'urban',
          aliases: [],
          clue: 'Characteristic of bustling cities and metropolitan districts rather than quiet countryside.'
        },
        {
          matchType: 'starts',
          answer: 'urn',
          aliases: [],
          clue: 'Tall decorative footed vessel used either to serve hot coffee at events or hold ashes.'
        },
        {
          matchType: 'starts',
          answer: 'usher',
          aliases: [],
          clue: 'Attendant who checks tickets and escorts guests to their seats at a wedding or concert hall.'
        },
        {
          matchType: 'starts',
          answer: 'utensil',
          aliases: [],
          clue: 'Everyday handheld dining or kitchen implement such as a fork, ladle, or whisk.'
        },
        {
          matchType: 'starts',
          answer: 'utopia',
          aliases: [],
          clue: 'Imagined perfect society where peace, justice, and prosperity prevail for everyone.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'vacancy',
          aliases: [],
          clue: 'Unbooked hotel room ready for a guest, or an open position waiting to be filled at work.'
        },
        {
          matchType: 'starts',
          answer: 'vacation',
          aliases: ['holiday'],
          clue: 'Extended break taken away from the office to travel, unwind, and recharge.'
        },
        {
          matchType: 'starts',
          answer: 'vaccine',
          aliases: [],
          clue: 'Preventive medical dose that trains the immune system to fight off a specific infection.'
        },
        {
          matchType: 'starts',
          answer: 'vacuum',
          aliases: ['hoover'],
          clue: 'Electric household cleaner that uses suction to pull crumbs and dust out of carpets.'
        },
        {
          matchType: 'starts',
          answer: 'valet',
          aliases: [],
          clue: 'Uniformed hotel or restaurant attendant who parks guests\' vehicles and brings them back on request.'
        },
        {
          matchType: 'starts',
          answer: 'valley',
          aliases: [],
          clue: 'Low-lying stretch of fertile land nestled between mountain ridges or rolling hills.'
        },
        {
          matchType: 'starts',
          answer: 'vampire',
          aliases: [],
          clue: 'Legendary fanged nocturnal figure from Gothic folklore said to shun sunlight and garlic.'
        },
        {
          matchType: 'starts',
          answer: 'vanilla',
          aliases: [],
          clue: 'Classic sweet baking extract derived from the cured beans of a tropical orchid.'
        },
        {
          matchType: 'starts',
          answer: 'vapor',
          aliases: ['vapour'],
          clue: 'Visible mist or steam formed when heated liquid rises as gas into the surrounding air.'
        },
        {
          matchType: 'starts',
          answer: 'vault',
          aliases: [],
          clue: 'Steel-lined bank chamber with a massive combination door built to guard cash and valuables.'
        },
        {
          matchType: 'starts',
          answer: 'vegan',
          aliases: [],
          clue: 'Person whose diet excludes all meat, seafood, dairy, eggs, and animal-based foods.'
        },
        {
          matchType: 'starts',
          answer: 'velvet',
          aliases: [],
          clue: 'Plush woven cloth admired for its rich sheen and remarkably soft brushed surface.'
        },
        {
          matchType: 'starts',
          answer: 'vendor',
          aliases: [],
          clue: 'Merchant or street cart operator who sells snacks, souvenirs, or supplies to buyers.'
        },
        {
          matchType: 'starts',
          answer: 'venison',
          aliases: [],
          clue: 'Lean, flavorful red meat obtained from deer and often served in hearty autumn stews.'
        },
        {
          matchType: 'starts',
          answer: 'venue',
          aliases: [],
          clue: 'Specific concert hall, arena, or banquet space booked to host a live event.'
        },
        {
          matchType: 'starts',
          answer: 'verdict',
          aliases: [],
          clue: 'Final official decision announced by a jury declaring a defendant guilty or not guilty.'
        },
        {
          matchType: 'starts',
          answer: 'veteran',
          aliases: [],
          clue: 'Seasoned pro with years of experience, or someone who previously served in the military.'
        },
        {
          matchType: 'starts',
          answer: 'veterinarian',
          aliases: ['vet'],
          clue: 'Qualified medical doctor dedicated to treating pets, livestock, and zoo animals.'
        },
        {
          matchType: 'starts',
          answer: 'vintage',
          aliases: [],
          clue: 'Wine harvested in a prized year, or classic retro fashion preserved from an earlier decade.'
        },
        {
          matchType: 'starts',
          answer: 'visa',
          aliases: [],
          clue: 'Official embassy stamp or permit inside a passport authorizing entry into a foreign country.'
        },
        {
          matchType: 'starts',
          answer: 'voucher',
          aliases: [],
          clue: 'Printed or digital certificate redeemable toward a hotel night, meal, or future flight.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'waffle',
          aliases: [],
          clue: 'Golden crisp griddle cake stamped with a deep checkerboard grid to catch butter and syrup.'
        },
        {
          matchType: 'starts',
          answer: 'wager',
          aliases: [],
          clue: 'Friendly bet or sum of money staked on the outcome of a sporting match or card hand.'
        },
        {
          matchType: 'starts',
          answer: 'waiter',
          aliases: ['waitress', 'server'],
          clue: 'Dining-room staff member who greets guests, takes meal orders, and delivers plates.'
        },
        {
          matchType: 'starts',
          answer: 'wallet',
          aliases: [],
          clue: 'Slim folding leather or cloth pocket holder for cash, IDs, and credit cards.'
        },
        {
          matchType: 'starts',
          answer: 'walnut',
          aliases: [],
          clue: 'Hard-shelled edible seed with a bumpy two-lobed kernel popular in brownies and salads.'
        },
        {
          matchType: 'starts',
          answer: 'waltz',
          aliases: [],
          clue: 'Elegant ballroom dance in three-quarter time where partners sweep across the floor in circles.'
        },
        {
          matchType: 'starts',
          answer: 'wardrobe',
          aliases: [],
          clue: 'Tall standing closet for hanging garments, or a person\'s entire personal clothing collection.'
        },
        {
          matchType: 'starts',
          answer: 'warehouse',
          aliases: [],
          clue: 'Vast industrial storage facility where wholesalers stock inventory before shipping it out.'
        },
        {
          matchType: 'starts',
          answer: 'warranty',
          aliases: [],
          clue: 'Written manufacturer promise to fix or replace a defective appliance within a set period.'
        },
        {
          matchType: 'starts',
          answer: 'wasabi',
          aliases: [],
          clue: 'Pungent bright-green Japanese condiment served in small dabs beside sushi rolls.'
        },
        {
          matchType: 'starts',
          answer: 'waterfall',
          aliases: [],
          clue: 'Dramatic natural cascade where a rushing river plunges steeply over a high rocky cliff.'
        },
        {
          matchType: 'starts',
          answer: 'webcam',
          aliases: [],
          clue: 'Tiny digital lens perched on a laptop or monitor for video meetings and live broadcasts.'
        },
        {
          matchType: 'starts',
          answer: 'wedding',
          aliases: [],
          clue: 'Joyous ceremony and reception celebrating two people tying the knot in marriage.'
        },
        {
          matchType: 'starts',
          answer: 'whale',
          aliases: [],
          clue: 'Colossal ocean-dwelling mammal that surfaces to breathe through a blowhole on its back.'
        },
        {
          matchType: 'starts',
          answer: 'wharf',
          aliases: [],
          clue: 'Sturdy pier or platform built along a coastline where cargo ships and fishing boats moor.'
        },
        {
          matchType: 'starts',
          answer: 'wholesale',
          aliases: [],
          clue: 'Business model of supplying merchandise in large bulk quantities directly to shops at discounted unit prices.'
        },
        {
          matchType: 'starts',
          answer: 'wildlife',
          aliases: [],
          clue: 'Undomesticated creatures living freely across forests, deserts, and national parks.'
        },
        {
          matchType: 'starts',
          answer: 'windshield',
          aliases: ['windscreen'],
          clue: 'Curved front glass panel of a car equipped with wipers to keep the driver\'s view clear.'
        },
        {
          matchType: 'starts',
          answer: 'witness',
          aliases: [],
          clue: 'Bystander who observes an incident firsthand and testifies about what happened in court.'
        },
        {
          matchType: 'starts',
          answer: 'wok',
          aliases: [],
          clue: 'Deep, wide round-bottomed metal pan essential for tossing high-heat Asian stir-fries.'
        },
        {
          matchType: 'starts',
          answer: 'wrench',
          aliases: ['spanner'],
          clue: 'Heavy metal hand tool with shaped jaws used to tighten or loosen hexagonal bolts.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'x-ray',
          aliases: ['xray'],
          clue: 'Medical imaging scan that uses penetrating beams to capture pictures of bones inside the body.'
        },
        {
          matchType: 'starts',
          answer: 'xylophone',
          aliases: [],
          clue: 'Musical percussion instrument made of graduated wooden bars struck with small mallets.'
        },
        {
          matchType: 'contains',
          answer: 'appendix',
          aliases: [],
          clue: 'Small tube-like organ off the large intestine, or a supplemental reference section at the back of a book.'
        },
        {
          matchType: 'contains',
          answer: 'boxer',
          aliases: [],
          clue: 'Fighter who competes inside a roped ring wearing padded gloves, or a playful short-haired dog breed.'
        },
        {
          matchType: 'contains',
          answer: 'climax',
          aliases: [],
          clue: 'Peak moment of highest suspense and drama near the end of a film or story.'
        },
        {
          matchType: 'contains',
          answer: 'complex',
          aliases: [],
          clue: 'Cluster of linked apartments or sports buildings, or something intricate with many parts.'
        },
        {
          matchType: 'contains',
          answer: 'detox',
          aliases: [],
          clue: 'Short wellness cleanse intended to reset the body or take a break from unhealthy habits.'
        },
        {
          matchType: 'contains',
          answer: 'duplex',
          aliases: [],
          clue: 'Residential building split into two self-contained homes sharing one central wall or floor.'
        },
        {
          matchType: 'contains',
          answer: 'exhibit',
          aliases: [],
          clue: 'Curated public display of paintings, fossils, or historical treasures inside a museum.'
        },
        {
          matchType: 'contains',
          answer: 'exotic',
          aliases: [],
          clue: 'Strikingly rare, colorful, or originating from a distant tropical corner of the globe.'
        },
        {
          matchType: 'contains',
          answer: 'export',
          aliases: [],
          clue: 'Ship locally manufactured goods or crops abroad to be sold in foreign countries.'
        },
        {
          matchType: 'contains',
          answer: 'flexible',
          aliases: [],
          clue: 'Able to bend easily without snapping, or happy to adjust plans at short notice.'
        },
        {
          matchType: 'contains',
          answer: 'galaxy',
          aliases: [],
          clue: 'Immense cosmic swirl of billions of stars, dust, and nebulae bound together by gravity.'
        },
        {
          matchType: 'contains',
          answer: 'hoax',
          aliases: [],
          clue: 'Cleverly staged public prank or fabricated story meant to fool gullible audiences.'
        },
        {
          matchType: 'contains',
          answer: 'index',
          aliases: [],
          clue: 'Alphabetical directory of names and page numbers printed at the very back of a nonfiction book.'
        },
        {
          matchType: 'contains',
          answer: 'luxury',
          aliases: [],
          clue: 'Lavish comfort, fine craftsmanship, and indulgence well beyond everyday necessities.'
        },
        {
          matchType: 'contains',
          answer: 'mixer',
          aliases: [],
          clue: 'Countertop kitchen gadget that whips batter and cream, or a casual networking party.'
        },
        {
          matchType: 'contains',
          answer: 'oxygen',
          aliases: [],
          clue: 'Essential colorless gas in Earth\'s atmosphere that humans inhale with every breath.'
        },
        {
          matchType: 'contains',
          answer: 'reflex',
          aliases: [],
          clue: 'Instant involuntary bodily reaction, like jerking a finger away from a hot stove.'
        },
        {
          matchType: 'contains',
          answer: 'tax',
          aliases: [],
          clue: 'Mandatory government levy collected on wages, retail purchases, or property to fund public services.'
        },
        {
          matchType: 'contains',
          answer: 'tuxedo',
          aliases: [],
          clue: 'Crisp formal black evening suit with satin lapels traditionally paired with a bow tie.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yacht',
          aliases: [],
          clue: 'Sleek luxury sailing or motor vessel built for private cruising and coastal getaways.'
        },
        {
          matchType: 'starts',
          answer: 'yak',
          aliases: [],
          clue: 'Shaggy long-haired horned ox native to the chilly high plateaus of Tibet and the Himalayas.'
        },
        {
          matchType: 'starts',
          answer: 'yam',
          aliases: [],
          clue: 'Starchy orange or white tropical root vegetable commonly roasted, mashed, or baked.'
        },
        {
          matchType: 'starts',
          answer: 'yank',
          aliases: [],
          clue: 'Pull on a rope, handle, or lever with one sharp, sudden tug.'
        },
        {
          matchType: 'starts',
          answer: 'yard',
          aliases: [],
          clue: 'Grassy enclosed plot beside a suburban house, or an imperial distance of three feet.'
        },
        {
          matchType: 'starts',
          answer: 'yarn',
          aliases: [],
          clue: 'Spun strand of wool, cotton, or acrylic wound into skeins for knitting scarves and blankets.'
        },
        {
          matchType: 'starts',
          answer: 'yawn',
          aliases: [],
          clue: 'Wide involuntary stretch of the jaw with a deep inhale triggered by drowsiness or boredom.'
        },
        {
          matchType: 'starts',
          answer: 'year',
          aliases: [],
          clue: 'Complete cycle of twelve calendar months, matching one full trip of Earth around the Sun.'
        },
        {
          matchType: 'starts',
          answer: 'yeast',
          aliases: [],
          clue: 'Microscopic living fungus that leavens rising bread dough and ferments craft beer.'
        },
        {
          matchType: 'starts',
          answer: 'yell',
          aliases: [],
          clue: 'Shout at the top of one\'s lungs in excitement, alarm, or cheering at a stadium.'
        },
        {
          matchType: 'starts',
          answer: 'yellow',
          aliases: [],
          clue: 'Sunny primary shade of ripe lemons, daffodils, and classic New York City cabs.'
        },
        {
          matchType: 'starts',
          answer: 'yen',
          aliases: [],
          clue: 'Official currency of Japan, or a sudden strong craving for a particular treat.'
        },
        {
          matchType: 'starts',
          answer: 'yeti',
          aliases: [],
          clue: 'Mythical shaggy ape-like giant rumored to wander the snowy peaks of the Himalayas.'
        },
        {
          matchType: 'starts',
          answer: 'yield',
          aliases: [],
          clue: 'Produce an agricultural harvest or investment return, or let oncoming traffic go first.'
        },
        {
          matchType: 'starts',
          answer: 'yodel',
          aliases: [],
          clue: 'Traditional Alpine singing technique that flips rapidly between low chest notes and high falsetto.'
        },
        {
          matchType: 'starts',
          answer: 'yoga',
          aliases: [],
          clue: 'Ancient Indian wellness practice blending mindful breathing, stretching poses, and balance.'
        },
        {
          matchType: 'starts',
          answer: 'yogurt',
          aliases: ['yoghurt'],
          clue: 'Smooth tangy dairy snack made by fermenting milk with beneficial live cultures.'
        },
        {
          matchType: 'starts',
          answer: 'yoke',
          aliases: [],
          clue: 'Carved wooden crossbar fitted across the shoulders of a pair of oxen pulling a plow.'
        },
        {
          matchType: 'starts',
          answer: 'yolk',
          aliases: [],
          clue: 'Rich golden-yellow center nestled inside the clear white of a bird\'s egg.'
        },
        {
          matchType: 'starts',
          answer: 'youth',
          aliases: [],
          clue: 'Energetic stage of life between childhood and mature adulthood.'
        },
        {
          matchType: 'starts',
          answer: 'yurt',
          aliases: [],
          clue: 'Circular portable tent lined with thick felt, traditionally pitched by Central Asian nomads.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zany',
          aliases: [],
          clue: 'Playfully wild, eccentric, and absurdly comical in style or humor.'
        },
        {
          matchType: 'starts',
          answer: 'zap',
          aliases: [],
          clue: 'Hit briefly with a quick electric spark, or reheat leftovers rapidly in a microwave.'
        },
        {
          matchType: 'starts',
          answer: 'zeal',
          aliases: [],
          clue: 'Eager, passionate enthusiasm and wholehearted drive toward a cause or goal.'
        },
        {
          matchType: 'starts',
          answer: 'zebra',
          aliases: [],
          clue: 'Iconic African grazing mammal covered in bold black-and-white stripes.'
        },
        {
          matchType: 'starts',
          answer: 'zen',
          aliases: [],
          clue: 'Japanese meditative tradition often used in conversation to mean calm, balanced mindfulness.'
        },
        {
          matchType: 'starts',
          answer: 'zenith',
          aliases: [],
          clue: 'Highest point directly overhead in the sky, or the shining peak of a career.'
        },
        {
          matchType: 'starts',
          answer: 'zeppelin',
          aliases: [],
          clue: 'Enormous cigar-shaped rigid airship famous from early twentieth-century sky travel.'
        },
        {
          matchType: 'starts',
          answer: 'zero',
          aliases: [],
          clue: 'Numerical digit meaning nothing at all, or the temperature at which water freezes in Celsius.'
        },
        {
          matchType: 'starts',
          answer: 'zest',
          aliases: [],
          clue: 'Finely grated bright outer peel of a lemon, lime, or orange used to brighten dishes.'
        },
        {
          matchType: 'starts',
          answer: 'zigzag',
          aliases: [],
          clue: 'Line, stitch, or mountain trail making sharp alternating angles left and right.'
        },
        {
          matchType: 'starts',
          answer: 'zillion',
          aliases: [],
          clue: 'Lighthearted everyday exaggeration for an impossibly huge, uncountable number.'
        },
        {
          matchType: 'starts',
          answer: 'zinc',
          aliases: [],
          clue: 'Bluish-white metallic element used to galvanize steel and sold as an immune-support mineral.'
        },
        {
          matchType: 'starts',
          answer: 'zinger',
          aliases: [],
          clue: 'Clever, snappy punchline or sharp witty comeback that lands a laugh.'
        },
        {
          matchType: 'starts',
          answer: 'zipline',
          aliases: ['zip line'],
          clue: 'High suspended steel cable that adventure seekers glide down in a strapped harness.'
        },
        {
          matchType: 'starts',
          answer: 'zipper',
          aliases: ['zip'],
          clue: 'Sliding garment fastener with two rows of interlocking metal or plastic teeth.'
        },
        {
          matchType: 'starts',
          answer: 'zodiac',
          aliases: [],
          clue: 'Circle of twelve astrological star signs linked to the calendar months of birth.'
        },
        {
          matchType: 'starts',
          answer: 'zombie',
          aliases: [],
          clue: 'Fictional shambling undead creature popularized by classic horror films and TV dramas.'
        },
        {
          matchType: 'starts',
          answer: 'zone',
          aliases: [],
          clue: 'Designated area set apart for a particular rule, climate band, or regional clock offset.'
        },
        {
          matchType: 'starts',
          answer: 'zoo',
          aliases: [],
          clue: 'Public wildlife park where animals from every continent are cared for and shown to visitors.'
        },
        {
          matchType: 'starts',
          answer: 'zoom',
          aliases: [],
          clue: 'Magnify a camera view closely onto a subject, or race past at rapid speed.'
        },
        {
          matchType: 'starts',
          answer: 'zucchini',
          aliases: ['courgette'],
          clue: 'Tender dark-green summer squash commonly grilled, roasted, or pan-fried in Mediterranean cooking.'
        }
      ]
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BANK_DATA;
  } else if (global.RoscoKids && global.RoscoKids.Questions && typeof global.RoscoKids.Questions.addQuestions === 'function') {
    global.RoscoKids.Questions.addQuestions(BANK_DATA, 'en');
  }
})(typeof window !== 'undefined' ? window : globalThis);
