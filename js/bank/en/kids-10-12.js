(function (global) {
  'use strict';

  const BANK_DATA = {
    '10-12': {
      A: [
        {
          matchType: 'starts',
          answer: 'archipelago',
          aliases: ['archipelagos', 'archipelagoes'],
          clue: 'A chain or group of many islands scattered close together in a sea or ocean.'
        },
        {
          matchType: 'starts',
          answer: 'algorithm',
          aliases: ['algorithms'],
          clue: 'A clear, step-by-step set of rules or instructions that a computer follows to solve a problem.'
        },
        {
          matchType: 'starts',
          answer: 'atmosphere',
          aliases: ['atmospheres'],
          clue: 'The layered blanket of gases surrounding Earth or another planet, held in place by gravity.'
        },
        {
          matchType: 'starts',
          answer: 'archaeology',
          aliases: ['archeology'],
          clue: 'The scientific study of past human societies through buried ruins, tools, and pottery.'
        },
        {
          matchType: 'starts',
          answer: 'asteroid',
          aliases: ['asteroids'],
          clue: 'A rocky space object orbiting the Sun, mostly found in a wide belt between Mars and Jupiter.'
        },
        {
          matchType: 'starts',
          answer: 'antonym',
          aliases: ['antonyms'],
          clue: 'A word whose meaning is the exact opposite of another word, such as ancient and modern.'
        },
        {
          matchType: 'starts',
          answer: 'amphibian',
          aliases: ['amphibians'],
          clue: 'A cold-blooded vertebrate like a frog or salamander that begins life in water and later lives on land.'
        },
        {
          matchType: 'starts',
          answer: 'antarctica',
          aliases: [],
          clue: 'The frozen, windswept continent at the southern end of Earth, home to emperor penguins and science bases.'
        },
        {
          matchType: 'starts',
          answer: 'aluminum',
          aliases: ['aluminium'],
          clue: 'A lightweight, silvery metal extracted from bauxite ore and widely used to build airplanes and soda cans.'
        },
        {
          matchType: 'starts',
          answer: 'anatomy',
          aliases: [],
          clue: 'The branch of science that studies the physical structure of bones, organs, and tissues inside living bodies.'
        },
        {
          matchType: 'starts',
          answer: 'alliteration',
          aliases: [],
          clue: 'A literary device in which neighboring words begin with the same consonant sound, like wild windy waves.'
        },
        {
          matchType: 'starts',
          answer: 'altitude',
          aliases: ['altitudes'],
          clue: 'The vertical height of a mountain peak, balloon, or airplane measured above sea level.'
        },
        {
          matchType: 'starts',
          answer: 'artery',
          aliases: ['arteries'],
          clue: 'A strong blood vessel that carries oxygen-rich blood away from the heart to the rest of the body.'
        },
        {
          matchType: 'starts',
          answer: 'atom',
          aliases: ['atoms'],
          clue: 'The tiny basic building block of matter, made of protons, neutrons, and orbiting electrons.'
        },
        {
          matchType: 'starts',
          answer: 'aurora',
          aliases: ['auroras', 'aurorae', 'northern lights', 'southern lights'],
          clue: 'Shimmering curtains of green and violet light glowing across polar night skies when solar particles strike upper air.'
        },
        {
          matchType: 'starts',
          answer: 'archery',
          aliases: [],
          clue: 'The precision Olympic sport and ancient skill of shooting arrows at a bullseye target using a curved bow.'
        },
        {
          matchType: 'starts',
          answer: 'atlas',
          aliases: ['atlases'],
          clue: 'A bound book containing geographical maps of continents, nations, and oceans, named after a Greek Titan.'
        },
        {
          matchType: 'starts',
          answer: 'anemometer',
          aliases: ['anemometers'],
          clue: 'A spinning-cup weather instrument used by forecasters to measure how fast the wind is blowing.'
        },
        {
          matchType: 'starts',
          answer: 'abacus',
          aliases: ['abacuses', 'abaci'],
          clue: 'An ancient wooden counting frame with sliding beads on parallel rods used for arithmetic.'
        },
        {
          matchType: 'starts',
          answer: 'artifact',
          aliases: ['artifacts', 'artefact', 'artefacts'],
          clue: 'An object crafted or used by humans in the distant past, such as a flint arrowhead or painted clay jar.'
        },
        {
          matchType: 'starts',
          answer: 'armor',
          aliases: ['armour'],
          clue: 'Protective plates of steel or linked metal rings worn by medieval knights in battle.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'biome',
          aliases: ['biomes'],
          clue: 'A major ecological region of Earth defined by its climate, soil, plants, and wildlife, such as desert or tundra.'
        },
        {
          matchType: 'starts',
          answer: 'barometer',
          aliases: ['barometers'],
          clue: 'A weather instrument that tracks atmospheric air pressure to help forecasters predict approaching storms.'
        },
        {
          matchType: 'starts',
          answer: 'biodiversity',
          aliases: [],
          clue: 'The rich variety of all living species, including plants, animals, fungi, and microbes, thriving within a natural region.'
        },
        {
          matchType: 'starts',
          answer: 'biography',
          aliases: ['biographies'],
          clue: 'A nonfiction book telling the true life story of a real person, written by someone else.'
        },
        {
          matchType: 'starts',
          answer: 'binary',
          aliases: ['binary code'],
          clue: 'The base-two number system using only zeros and ones that computers rely on to process information.'
        },
        {
          matchType: 'starts',
          answer: 'botany',
          aliases: [],
          clue: 'The branch of life science dedicated to studying plants, their growth, seeds, and classification.'
        },
        {
          matchType: 'starts',
          answer: 'buoyancy',
          aliases: [],
          clue: 'The upward pushing force of water or another fluid that allows boats and icebergs to stay afloat.'
        },
        {
          matchType: 'starts',
          answer: 'bronze',
          aliases: [],
          clue: 'A historic reddish-brown metal alloy created by melting copper and tin together for tools and statues.'
        },
        {
          matchType: 'starts',
          answer: 'bacterium',
          aliases: ['bacteria'],
          clue: 'A microscopic single-celled organism without a nucleus, found everywhere from forest soil to human stomachs.'
        },
        {
          matchType: 'starts',
          answer: 'basalt',
          aliases: [],
          clue: 'A dark, dense volcanic rock formed when runny lava cools rapidly on land or along the ocean floor.'
        },
        {
          matchType: 'starts',
          answer: 'baroque',
          aliases: [],
          clue: 'An ornate seventeenth-century European style of music, art, and architecture celebrated by composers like Bach.'
        },
        {
          matchType: 'starts',
          answer: 'ballad',
          aliases: ['ballads'],
          clue: 'A traditional narrative poem or folk song written in short verses that recounts a dramatic or heroic tale.'
        },
        {
          matchType: 'starts',
          answer: 'bison',
          aliases: ['buffalo'],
          clue: 'A massive, shaggy-maned wild grazing mammal that once thundered across the North American Great Plains in millions.'
        },
        {
          matchType: 'starts',
          answer: 'bioluminescence',
          aliases: [],
          clue: 'The natural cold light produced by chemical reactions inside living creatures like fireflies and deep-sea anglerfish.'
        },
        {
          matchType: 'starts',
          answer: 'braille',
          aliases: [],
          clue: 'A tactile reading and writing system of raised dots arranged in cells for people who are blind or have low vision.'
        },
        {
          matchType: 'starts',
          answer: 'boomerang',
          aliases: ['boomerangs'],
          clue: 'A curved wooden throwing tool invented by Indigenous Australians that spins through the air and can return.'
        },
        {
          matchType: 'starts',
          answer: 'babylon',
          aliases: [],
          clue: 'The legendary ancient Mesopotamian city famed for its blue Ishtar Gate and fabled Hanging Gardens.'
        },
        {
          matchType: 'starts',
          answer: 'badminton',
          aliases: [],
          clue: 'A swift racquet sport in which players volley a feathered shuttlecock back and forth across a high net.'
        },
        {
          matchType: 'starts',
          answer: 'bisector',
          aliases: ['bisectors'],
          clue: 'A geometric line or ray that divides an angle or line segment into two completely equal halves.'
        },
        {
          matchType: 'starts',
          answer: 'baobab',
          aliases: ['baobabs'],
          clue: 'A towering African tree with an enormously wide trunk that stores water to survive long dry seasons.'
        },
        {
          matchType: 'starts',
          answer: 'bilingual',
          aliases: [],
          clue: 'An adjective describing a person who can speak, read, and understand two different languages fluently.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'camouflage',
          aliases: [],
          clue: 'Colors, patterns, or body shapes that help an animal blend into its surroundings to hide from predators or prey.'
        },
        {
          matchType: 'starts',
          answer: 'carnivore',
          aliases: ['carnivores'],
          clue: 'An animal such as a tiger, shark, or golden eagle whose diet consists almost entirely of meat.'
        },
        {
          matchType: 'starts',
          answer: 'chlorophyll',
          aliases: [],
          clue: 'The green pigment inside plant leaves that absorbs sunlight energy to manufacture food.'
        },
        {
          matchType: 'starts',
          answer: 'constellation',
          aliases: ['constellations'],
          clue: 'A recognizable pattern of stars in the night sky named after mythological figures or animals, such as Orion.'
        },
        {
          matchType: 'starts',
          answer: 'circumference',
          aliases: ['circumferences'],
          clue: 'The complete outer distance measured all the way around the curved edge of a circle.'
        },
        {
          matchType: 'starts',
          answer: 'compass',
          aliases: ['compasses'],
          clue: 'A navigational tool with a magnetized needle that always swings to point toward magnetic north.'
        },
        {
          matchType: 'starts',
          answer: 'continent',
          aliases: ['continents'],
          clue: 'One of Earth\'s seven vast unbroken landmasses, such as Africa, Asia, Europe, or South America.'
        },
        {
          matchType: 'starts',
          answer: 'condensation',
          aliases: [],
          clue: 'The water-cycle change in which invisible vapor cools and turns back into liquid droplets, forming clouds and dew.'
        },
        {
          matchType: 'starts',
          answer: 'cartography',
          aliases: [],
          clue: 'The art and science of measuring landscapes and drawing accurate geographical maps.'
        },
        {
          matchType: 'starts',
          answer: 'colosseum',
          aliases: ['coliseum'],
          clue: 'The gigantic oval stone amphitheater in ancient Rome where gladiators competed before cheering crowds.'
        },
        {
          matchType: 'starts',
          answer: 'comet',
          aliases: ['comets'],
          clue: 'An icy space wanderer orbiting the Sun that grows a bright glowing tail of gas and dust as it warms up.'
        },
        {
          matchType: 'starts',
          answer: 'chronology',
          aliases: ['chronologies'],
          clue: 'The arrangement of historical events in the exact order of time in which they occurred.'
        },
        {
          matchType: 'starts',
          answer: 'catalyst',
          aliases: ['catalysts'],
          clue: 'A chemical substance that speeds up a reaction without being permanently used up itself.'
        },
        {
          matchType: 'starts',
          answer: 'crescendo',
          aliases: ['crescendos', 'crescendoes'],
          clue: 'An Italian musical direction instructing performers to gradually play or sing louder and louder.'
        },
        {
          matchType: 'starts',
          answer: 'calligraphy',
          aliases: [],
          clue: 'The refined artistic craft of decorative handwriting created with special ink brushes or nibbed pens.'
        },
        {
          matchType: 'starts',
          answer: 'centaur',
          aliases: ['centaurs'],
          clue: 'A mythical Greek creature combining the head and torso of a human with the four-legged body of a horse.'
        },
        {
          matchType: 'starts',
          answer: 'crustacean',
          aliases: ['crustaceans'],
          clue: 'A mostly aquatic invertebrate with jointed legs and a tough outer shell, including lobsters, crabs, and shrimp.'
        },
        {
          matchType: 'starts',
          answer: 'climate',
          aliases: ['climates'],
          clue: 'The long-term pattern of temperatures, rainfall, and winds recorded across a region over many decades.'
        },
        {
          matchType: 'starts',
          answer: 'chameleon',
          aliases: ['chameleons'],
          clue: 'A tree-dwelling lizard famed for independently swiveling eyes, a sticky tongue, and color-shifting skin.'
        },
        {
          matchType: 'starts',
          answer: 'cylinder',
          aliases: ['cylinders'],
          clue: 'A three-dimensional geometric solid shaped like a soup can, featuring two parallel circular bases.'
        },
        {
          matchType: 'starts',
          answer: 'catalog',
          aliases: ['catalogue', 'catalogs', 'catalogues'],
          clue: 'An organized list or directory of library books, museum pieces, or merchandise arranged in systematic order.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'delta',
          aliases: ['deltas'],
          clue: 'A fan-shaped lowland of fertile soil built up from silt where a large river empties into a sea or ocean.'
        },
        {
          matchType: 'starts',
          answer: 'diameter',
          aliases: ['diameters'],
          clue: 'A straight line segment passing directly through the center of a circle from one edge to the opposite edge.'
        },
        {
          matchType: 'starts',
          answer: 'democracy',
          aliases: ['democracies'],
          clue: 'A system of government born in ancient Athens in which citizens vote to choose their leaders and laws.'
        },
        {
          matchType: 'starts',
          answer: 'deciduous',
          aliases: [],
          clue: 'An adjective describing trees such as oaks, birches, and maples that shed all of their leaves every autumn.'
        },
        {
          matchType: 'starts',
          answer: 'drought',
          aliases: ['droughts'],
          clue: 'A prolonged spell of dangerously scarce rainfall that dries out rivers, soil, and farm crops.'
        },
        {
          matchType: 'starts',
          answer: 'density',
          aliases: ['densities'],
          clue: 'A physical measurement of how tightly packed matter is inside a given volume of an object or liquid.'
        },
        {
          matchType: 'starts',
          answer: 'dynasty',
          aliases: ['dynasties'],
          clue: 'A long succession of royal rulers belonging to the same family who govern a kingdom or empire across generations.'
        },
        {
          matchType: 'starts',
          answer: 'decomposer',
          aliases: ['decomposers'],
          clue: 'A living organism like a mushroom or earthworm that breaks down dead matter and recycles nutrients into soil.'
        },
        {
          matchType: 'starts',
          answer: 'diaphragm',
          aliases: ['diaphragms'],
          clue: 'The dome-shaped sheet of muscle below your lungs that contracts and relaxes to draw air in and out.'
        },
        {
          matchType: 'starts',
          answer: 'decimal',
          aliases: ['decimals'],
          clue: 'A number written with a dot and base-ten place values such as tenths and hundredths.'
        },
        {
          matchType: 'starts',
          answer: 'defense',
          aliases: ['defence', 'defenses', 'defences'],
          clue: 'The protective action or team strategy used in sports or nature to guard against an opponent trying to score or attack.'
        },
        {
          matchType: 'starts',
          answer: 'dialogue',
          aliases: ['dialog', 'dialogues', 'dialogs'],
          clue: 'A spoken conversation between two or more characters inside a novel, stage play, or movie.'
        },
        {
          matchType: 'starts',
          answer: 'decibel',
          aliases: ['decibels'],
          clue: 'The standard scientific unit used to measure the loudness or intensity of any sound.'
        },
        {
          matchType: 'starts',
          answer: 'denominator',
          aliases: ['denominators'],
          clue: 'The bottom number written below the bar in a fraction, showing how many equal parts make up one whole.'
        },
        {
          matchType: 'starts',
          answer: 'dune',
          aliases: ['dunes'],
          clue: 'A curving ridge or mound of loose sand piled up and sculpted by blowing wind in deserts or along beaches.'
        },
        {
          matchType: 'starts',
          answer: 'dragonfly',
          aliases: ['dragonflies'],
          clue: 'An agile, four-winged hovering pond insect that darts like a tiny helicopter while hunting mosquitoes.'
        },
        {
          matchType: 'starts',
          answer: 'dialect',
          aliases: ['dialects'],
          clue: 'A regional form of a language with its own distinctive local vocabulary, phrasing, and pronunciation.'
        },
        {
          matchType: 'starts',
          answer: 'digestion',
          aliases: [],
          clue: 'The bodily process of breaking swallowed food down into small nutrients that cells can absorb for energy.'
        },
        {
          matchType: 'starts',
          answer: 'diplomacy',
          aliases: [],
          clue: 'The peaceful skill of negotiating treaties and maintaining friendly relations between different nations.'
        },
        {
          matchType: 'starts',
          answer: 'decathlon',
          aliases: ['decathlons'],
          clue: 'A grueling two-day Olympic track-and-field championship combining ten separate running, jumping, and throwing events.'
        },
        {
          matchType: 'starts',
          answer: 'diorama',
          aliases: ['dioramas'],
          clue: 'A miniature three-dimensional scene crafted inside a box or museum case to depict wildlife or history.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'ecosystem',
          aliases: ['ecosystems'],
          clue: 'A living community of plants, animals, and microbes interacting with air, water, and soil in one shared environment.'
        },
        {
          matchType: 'starts',
          answer: 'eclipse',
          aliases: ['eclipses'],
          clue: 'An astronomical event when one space body moves into the shadow of another, briefly darkening the Sun or Moon.'
        },
        {
          matchType: 'starts',
          answer: 'evaporation',
          aliases: [],
          clue: 'The water-cycle change in which liquid absorbs heat energy and rises into the air as an invisible gas.'
        },
        {
          matchType: 'starts',
          answer: 'erosion',
          aliases: [],
          clue: 'The gradual wearing away and carrying off of rock and soil by flowing water, wind, or moving ice.'
        },
        {
          matchType: 'starts',
          answer: 'estuary',
          aliases: ['estuaries'],
          clue: 'A wide coastal waterway where a freshwater river meets and mixes with the salty ocean tide.'
        },
        {
          matchType: 'starts',
          answer: 'electron',
          aliases: ['electrons'],
          clue: 'A tiny negatively charged subatomic particle that zips rapidly around the central core of an atom.'
        },
        {
          matchType: 'starts',
          answer: 'epicenter',
          aliases: ['epicentre', 'epicenters', 'epicentres'],
          clue: 'The exact point on Earth\'s surface situated directly above the underground origin of a seismic tremor.'
        },
        {
          matchType: 'starts',
          answer: 'emperor',
          aliases: ['emperors'],
          clue: 'A supreme sovereign monarch who rules over a vast realm made up of multiple conquered territories or peoples.'
        },
        {
          matchType: 'starts',
          answer: 'encyclopedia',
          aliases: ['encyclopaedia', 'encyclopedias', 'encyclopaedias'],
          clue: 'A comprehensive reference collection packed with factual articles on countless subjects arranged alphabetically.'
        },
        {
          matchType: 'starts',
          answer: 'endangered',
          aliases: [],
          clue: 'The conservation status given to a wild plant or animal species facing a very high risk of vanishing forever.'
        },
        {
          matchType: 'starts',
          answer: 'echolocation',
          aliases: [],
          clue: 'The natural sonar skill used by bats and dolphins to navigate and hunt in darkness by listening to bouncing sound waves.'
        },
        {
          matchType: 'starts',
          answer: 'electricity',
          aliases: [],
          clue: 'A form of energy powered by the steady flow of tiny charged particles through wires, batteries, or lightning bolts.'
        },
        {
          matchType: 'starts',
          answer: 'equation',
          aliases: ['equations'],
          clue: 'A mathematical statement with two balanced expressions separated by a double horizontal sign showing they have the same value.'
        },
        {
          matchType: 'starts',
          answer: 'electromagnet',
          aliases: ['electromagnets'],
          clue: 'A temporary iron-core device that attracts metal objects only while a current flows through its coiled wire.'
        },
        {
          matchType: 'starts',
          answer: 'evergreen',
          aliases: ['evergreens'],
          clue: 'A tree or shrub, such as a pine, spruce, or holly, that keeps its leaves or needles all year round.'
        },
        {
          matchType: 'starts',
          answer: 'esophagus',
          aliases: ['oesophagus', 'gullet'],
          clue: 'The muscular tube connecting your throat to your stomach that pushes swallowed food downward.'
        },
        {
          matchType: 'starts',
          answer: 'exponent',
          aliases: ['exponents'],
          clue: 'A small raised number written beside a base showing how many times to multiply that base by itself.'
        },
        {
          matchType: 'starts',
          answer: 'epilogue',
          aliases: ['epilog', 'epilogues'],
          clue: 'A short concluding section at the very end of a novel or play revealing what happens to the characters afterward.'
        },
        {
          matchType: 'starts',
          answer: 'etymology',
          aliases: ['etymologies'],
          clue: 'The study of where words originally came from and how their spellings and meanings evolved over centuries.'
        },
        {
          matchType: 'starts',
          answer: 'equilateral',
          aliases: [],
          clue: 'A geometric term describing a triangle whose three sides all match in length and whose angles each measure sixty degrees.'
        },
        {
          matchType: 'starts',
          answer: 'embargo',
          aliases: ['embargoes'],
          clue: 'An official government order banning commercial trade or shipments of goods with another nation.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'fossil',
          aliases: ['fossils'],
          clue: 'The hardened bone, shell, or imprint of an ancient plant or animal preserved inside layers of rock.'
        },
        {
          matchType: 'starts',
          answer: 'friction',
          aliases: [],
          clue: 'The resisting force created whenever two surfaces rub against each other, slowing motion and generating warmth.'
        },
        {
          matchType: 'starts',
          answer: 'fjord',
          aliases: ['fjords', 'fiord', 'fiords'],
          clue: 'A long, narrow, deep sea inlet bordered by steep cliffs carved by ancient glaciers, famous along Norway\'s coast.'
        },
        {
          matchType: 'starts',
          answer: 'fraction',
          aliases: ['fractions'],
          clue: 'A mathematical number expressing equal parts of a whole, written with one number stacked above a line and another below.'
        },
        {
          matchType: 'starts',
          answer: 'fable',
          aliases: ['fables'],
          clue: 'A brief traditional tale, often starring talking animals, crafted to teach a memorable moral lesson.'
        },
        {
          matchType: 'starts',
          answer: 'fulcrum',
          aliases: ['fulcrums', 'fulcra'],
          clue: 'The fixed pivot point on which a rigid lever bar rests and balances to lift a heavy load.'
        },
        {
          matchType: 'starts',
          answer: 'fermentation',
          aliases: [],
          clue: 'The natural breakdown of sugars by yeast or microbes used to produce yogurt, cheese, and risen bread.'
        },
        {
          matchType: 'starts',
          answer: 'fencing',
          aliases: [],
          clue: 'An Olympic combat sport in which two masked opponents duel using slim blades called foils, epees, or sabers.'
        },
        {
          matchType: 'starts',
          answer: 'feudalism',
          aliases: [],
          clue: 'The medieval European social system where kings granted land to noble lords in return for loyalty and military service.'
        },
        {
          matchType: 'starts',
          answer: 'fibonacci',
          aliases: ['fibonacci sequence'],
          clue: 'The famous mathematical number sequence in which each new term equals the sum of the two numbers right before it.'
        },
        {
          matchType: 'starts',
          answer: 'flamingo',
          aliases: ['flamingos', 'flamingoes'],
          clue: 'A tall wading bird with slender legs and bright pink feathers colored by natural pigments in its shrimp diet.'
        },
        {
          matchType: 'starts',
          answer: 'fresco',
          aliases: ['frescoes', 'frescos'],
          clue: 'A lasting mural technique in which artists brush water-based pigments straight onto newly spread damp wall plaster.'
        },
        {
          matchType: 'starts',
          answer: 'fault',
          aliases: ['fault line', 'faults'],
          clue: 'A deep fracture in Earth\'s rocky crust where massive tectonic blocks grind and slide past one another.'
        },
        {
          matchType: 'starts',
          answer: 'fungus',
          aliases: ['fungi', 'funguses'],
          clue: 'A living kingdom including mushrooms, molds, and truffles that absorbs nutrients from its surroundings instead of using sunlight.'
        },
        {
          matchType: 'starts',
          answer: 'fahrenheit',
          aliases: [],
          clue: 'The temperature scale widely used in the United States on which pure water freezes at thirty-two degrees.'
        },
        {
          matchType: 'starts',
          answer: 'flora',
          aliases: [],
          clue: 'The scientific term referring to all the native plant species growing within a particular region or geological era.'
        },
        {
          matchType: 'starts',
          answer: 'fauna',
          aliases: [],
          clue: 'The scientific term referring to all the wild animal species inhabiting a particular region or era.'
        },
        {
          matchType: 'starts',
          answer: 'fiber',
          aliases: ['fibre', 'fibers', 'fibres'],
          clue: 'A thin threadlike strand woven into cloth, or the tough plant material in fruits and grains that helps healthy digestion.'
        },
        {
          matchType: 'starts',
          answer: 'flavor',
          aliases: ['flavour', 'flavors', 'flavours'],
          clue: 'The distinctive taste and aroma sensed by your tongue and nose working together when you sample food or drink.'
        },
        {
          matchType: 'starts',
          answer: 'folklore',
          aliases: [],
          clue: 'Traditional tales, proverbs, songs, and customs passed down by word of mouth across generations of a culture.'
        },
        {
          matchType: 'starts',
          answer: 'filament',
          aliases: ['filaments'],
          clue: 'The ultra-thin coiled wire inside an incandescent light bulb that glows white-hot when current passes through it.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gravity',
          aliases: [],
          clue: 'The invisible pulling force that keeps planets orbiting the Sun and holds our feet firmly on the ground.'
        },
        {
          matchType: 'starts',
          answer: 'glacier',
          aliases: ['glaciers'],
          clue: 'A slow-moving river of densely compressed snow and ice that carves wide U-shaped valleys down mountain slopes.'
        },
        {
          matchType: 'starts',
          answer: 'geyser',
          aliases: ['geysers'],
          clue: 'A natural geothermal spring that periodically blasts a towering column of scalding water and steam into the sky.'
        },
        {
          matchType: 'starts',
          answer: 'gladiator',
          aliases: ['gladiators'],
          clue: 'A trained fighter in ancient Rome who battled rivals or wild beasts inside public arenas for cheering crowds.'
        },
        {
          matchType: 'starts',
          answer: 'geometry',
          aliases: [],
          clue: 'The branch of mathematics devoted to points, lines, angles, flat shapes, and three-dimensional solids.'
        },
        {
          matchType: 'starts',
          answer: 'germination',
          aliases: [],
          clue: 'The moment when a dormant seed absorbs moisture, splits open, and begins sprouting its first root and shoot.'
        },
        {
          matchType: 'starts',
          answer: 'greenhouse',
          aliases: ['greenhouses'],
          clue: 'A glass-walled building that traps solar warmth inside so delicate flowers and vegetables can thrive in chilly weather.'
        },
        {
          matchType: 'starts',
          answer: 'gondola',
          aliases: ['gondolas'],
          clue: 'A slender, flat-bottomed wooden boat propelled with a single long oar along the historic canals of Venice.'
        },
        {
          matchType: 'starts',
          answer: 'gargoyle',
          aliases: ['gargoyles'],
          clue: 'A carved stone grotesque perched on medieval cathedral roofs to spout rainwater safely away from the walls.'
        },
        {
          matchType: 'starts',
          answer: 'geology',
          aliases: [],
          clue: 'The Earth science focused on studying rocks, minerals, volcanoes, and how our planet transformed over billions of years.'
        },
        {
          matchType: 'starts',
          answer: 'geography',
          aliases: [],
          clue: 'The study of Earth\'s landscapes, oceans, climates, countries, and how human populations interact with their surroundings.'
        },
        {
          matchType: 'starts',
          answer: 'granite',
          aliases: [],
          clue: 'A hard, speckled igneous rock formed when magma cools slowly underground, prized for statues and kitchen counters.'
        },
        {
          matchType: 'starts',
          answer: 'graphite',
          aliases: [],
          clue: 'A soft, slippery gray form of carbon mixed with clay to create the dark writing core inside ordinary pencils.'
        },
        {
          matchType: 'starts',
          answer: 'guild',
          aliases: ['guilds'],
          clue: 'A medieval association of skilled craftspeople or merchants that set quality standards and trained young apprentices.'
        },
        {
          matchType: 'starts',
          answer: 'gymnastics',
          aliases: [],
          clue: 'An Olympic sport displaying strength, balance, flips, and graceful routines on bars, beams, vaults, and floor mats.'
        },
        {
          matchType: 'starts',
          answer: 'genome',
          aliases: ['genomes'],
          clue: 'The complete library of genetic instructions encoded inside an organism\'s DNA that guides how it grows and functions.'
        },
        {
          matchType: 'starts',
          answer: 'griffin',
          aliases: ['griffins', 'gryphon', 'gryphons'],
          clue: 'A legendary winged beast of ancient myth bearing the head and talons of an eagle and the muscular body of a lion.'
        },
        {
          matchType: 'starts',
          answer: 'galleon',
          aliases: ['galleons'],
          clue: 'A grand, multi-decked wooden sailing vessel used by European empires for ocean treasure voyages and sea battles.'
        },
        {
          matchType: 'starts',
          answer: 'gorge',
          aliases: ['gorges'],
          clue: 'A narrow, rocky valley with steep sheer cliffs cut deeply into the land by a rushing river.'
        },
        {
          matchType: 'starts',
          answer: 'gills',
          aliases: ['gill'],
          clue: 'The feathery breathing organs on the sides of fish and tadpoles that pull dissolved oxygen straight from water.'
        },
        {
          matchType: 'starts',
          answer: 'genre',
          aliases: ['genres'],
          clue: 'A category of books, movies, or music grouped by shared style, such as science fiction, mystery, or jazz.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'habitat',
          aliases: ['habitats'],
          clue: 'The natural home or environment that supplies a species with food, water, shelter, and space to raise young.'
        },
        {
          matchType: 'starts',
          answer: 'herbivore',
          aliases: ['herbivores'],
          clue: 'A plant-eating animal such as a giraffe, deer, or koala that obtains all of its nourishment from vegetation.'
        },
        {
          matchType: 'starts',
          answer: 'hibernation',
          aliases: [],
          clue: 'A deep winter sleep during which certain mammals dramatically slow their heartbeat and breathing to conserve energy.'
        },
        {
          matchType: 'starts',
          answer: 'hieroglyph',
          aliases: ['hieroglyphs', 'hieroglyphic', 'hieroglyphics'],
          clue: 'An ancient Egyptian picture symbol carved on stone temples or inked onto reed scrolls to stand for sounds and words.'
        },
        {
          matchType: 'starts',
          answer: 'hemisphere',
          aliases: ['hemispheres'],
          clue: 'Exactly one half of the Earth, divided either north and south at the equator or east and west by meridians.'
        },
        {
          matchType: 'starts',
          answer: 'hypothesis',
          aliases: ['hypotheses'],
          clue: 'A testable scientific prediction or educated guess proposed by a researcher before running an experiment.'
        },
        {
          matchType: 'starts',
          answer: 'hurricane',
          aliases: ['hurricanes'],
          clue: 'A colossal rotating tropical storm forming over warm Atlantic or eastern Pacific waters with fierce swirling winds.'
        },
        {
          matchType: 'starts',
          answer: 'hydrogen',
          aliases: [],
          clue: 'The lightest and most abundant chemical element in the universe, fueling the blazing nuclear core of our Sun.'
        },
        {
          matchType: 'starts',
          answer: 'helium',
          aliases: [],
          clue: 'An ultra-light, nonflammable noble gas used to lift party balloons and massive airships skyward.'
        },
        {
          matchType: 'starts',
          answer: 'haiku',
          aliases: ['haikus'],
          clue: 'A traditional Japanese three-line nature poem following a strict syllable count of five, seven, and five.'
        },
        {
          matchType: 'starts',
          answer: 'harmony',
          aliases: ['harmonies'],
          clue: 'The pleasing musical blend created when two or more different pitches are played or sung together at the same time.'
        },
        {
          matchType: 'starts',
          answer: 'humidity',
          aliases: [],
          clue: 'A weather measurement showing how much invisible water vapor is currently suspended in the surrounding air.'
        },
        {
          matchType: 'starts',
          answer: 'hydra',
          aliases: ['hydras'],
          clue: 'The multi-headed water serpent of Greek legend that grew two fresh heads whenever a hero sliced one off.'
        },
        {
          matchType: 'starts',
          answer: 'hypotenuse',
          aliases: ['hypotenuses'],
          clue: 'The longest side of a right triangle, always located directly across from the ninety-degree corner.'
        },
        {
          matchType: 'starts',
          answer: 'harbor',
          aliases: ['harbour', 'harbors', 'harbours'],
          clue: 'A sheltered stretch of coastal water where cargo ships and fishing boats can safely anchor away from rough waves.'
        },
        {
          matchType: 'starts',
          answer: 'homophone',
          aliases: ['homophones'],
          clue: 'A word that sounds identical to another word when spoken aloud yet differs in spelling and meaning, like pear and pair.'
        },
        {
          matchType: 'starts',
          answer: 'hologram',
          aliases: ['holograms'],
          clue: 'A three-dimensional photographic image recorded with laser light that appears to float realistically in midair.'
        },
        {
          matchType: 'starts',
          answer: 'hydroelectricity',
          aliases: ['hydropower', 'hydroelectric power'],
          clue: 'Renewable power generated when rushing river water spins giant turbines built inside a concrete dam.'
        },
        {
          matchType: 'starts',
          answer: 'hyperbole',
          aliases: ['hyperboles'],
          clue: 'A bold, playful exaggeration used in speech or writing for emphasis, like claiming a backpack weighs a million pounds.'
        },
        {
          matchType: 'starts',
          answer: 'hemoglobin',
          aliases: ['haemoglobin'],
          clue: 'The iron-rich protein inside red blood cells that picks up oxygen in the lungs and carries it across the body.'
        },
        {
          matchType: 'starts',
          answer: 'heraldry',
          aliases: [],
          clue: 'The medieval art of designing colorful coats of arms and shield emblems to identify noble families and knights.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'invertebrate',
          aliases: ['invertebrates'],
          clue: 'An animal lacking a backbone, an enormous group encompassing insects, jellyfish, octopuses, and earthworms.'
        },
        {
          matchType: 'starts',
          answer: 'inertia',
          aliases: [],
          clue: 'The physical tendency of any object to resist changes in motion, staying still or continuing to move until pushed.'
        },
        {
          matchType: 'starts',
          answer: 'igneous',
          aliases: ['igneous rock'],
          clue: 'One of the three major rock categories, formed when molten underground magma or erupting lava cools into solid stone.'
        },
        {
          matchType: 'starts',
          answer: 'isthmus',
          aliases: ['isthmuses', 'isthmi'],
          clue: 'A narrow strip of land with water on both sides linking two larger landmasses, such as the one in Panama.'
        },
        {
          matchType: 'starts',
          answer: 'insulator',
          aliases: ['insulators'],
          clue: 'A material like rubber, glass, or dry wood that slows or blocks the flow of heat or electric current.'
        },
        {
          matchType: 'starts',
          answer: 'irrigation',
          aliases: [],
          clue: 'An agricultural network of canals, ditches, or sprinklers built to supply fresh water to dry croplands.'
        },
        {
          matchType: 'starts',
          answer: 'idiom',
          aliases: ['idioms'],
          clue: 'A figurative everyday expression whose meaning cannot be guessed literally from its individual words, such as break a leg.'
        },
        {
          matchType: 'starts',
          answer: 'isosceles',
          aliases: ['isosceles triangle'],
          clue: 'A geometric term describing a triangle that has at least two equal-length sides and two matching base angles.'
        },
        {
          matchType: 'starts',
          answer: 'integer',
          aliases: ['integers'],
          clue: 'Any positive or negative whole number, or zero, written without any fractional or decimal part.'
        },
        {
          matchType: 'starts',
          answer: 'inca',
          aliases: ['incas', 'incan'],
          clue: 'The vast ancient South American empire of the Andes mountains celebrated for stone highways and Machu Picchu.'
        },
        {
          matchType: 'starts',
          answer: 'iceberg',
          aliases: ['icebergs'],
          clue: 'A colossal floating mass of frozen freshwater broken off from a coastal glacier, mostly hidden beneath ocean waves.'
        },
        {
          matchType: 'starts',
          answer: 'immunity',
          aliases: [],
          clue: 'The body\'s natural biological defense allowing it to recognize and defeat specific germs before they cause illness.'
        },
        {
          matchType: 'starts',
          answer: 'impressionism',
          aliases: [],
          clue: 'The nineteenth-century French art movement led by Claude Monet that captured shifting daylight with lively brushstrokes.'
        },
        {
          matchType: 'starts',
          answer: 'illustration',
          aliases: ['illustrations'],
          clue: 'A drawing, painting, or visual diagram created to clarify a concept or bring a book\'s story to life.'
        },
        {
          matchType: 'starts',
          answer: 'infrared',
          aliases: ['infrared light', 'infrared radiation'],
          clue: 'An invisible type of light wave felt as radiant warmth and utilized in television remotes and thermal cameras.'
        },
        {
          matchType: 'starts',
          answer: 'iguana',
          aliases: ['iguanas'],
          clue: 'A large, scaly herbivorous lizard native to tropical Americas with a comb of spines running along its back.'
        },
        {
          matchType: 'starts',
          answer: 'ivory',
          aliases: [],
          clue: 'The hard, creamy-white substance forming elephant and walrus tusks, now protected by strict international conservation laws.'
        },
        {
          matchType: 'starts',
          answer: 'improvisation',
          aliases: ['improv'],
          clue: 'The creative art of inventing music, comedy, or theatrical dialogue on the spot without any rehearsed script.'
        },
        {
          matchType: 'starts',
          answer: 'irony',
          aliases: ['ironies'],
          clue: 'A clever literary twist in which events turn out to be the surprising or humorous opposite of what everyone expected.'
        },
        {
          matchType: 'starts',
          answer: 'index',
          aliases: ['indexes', 'indices'],
          clue: 'The alphabetical reference list at the very back of a nonfiction book pointing readers to exact page numbers for each topic.'
        },
        {
          matchType: 'starts',
          answer: 'invention',
          aliases: ['inventions'],
          clue: 'A brand-new device, machine, or method dreamed up and engineered for the very first time, such as the printing press.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jupiter',
          aliases: [],
          clue: 'The largest planet in our solar system, a swirling gas giant famous for its centuries-old Great Red Spot.'
        },
        {
          matchType: 'starts',
          answer: 'jurassic',
          aliases: ['jurassic period'],
          clue: 'The prehistoric geological age when colossal dinosaurs such as Stegosaurus and Brachiosaurus roamed the Earth.'
        },
        {
          matchType: 'starts',
          answer: 'jade',
          aliases: [],
          clue: 'A tough, luminous green gemstone treasured for thousands of years in ancient Chinese carvings and ornaments.'
        },
        {
          matchType: 'starts',
          answer: 'javelin',
          aliases: ['javelins'],
          clue: 'A lightweight spear hurled for maximum distance in a classic Olympic track-and-field throwing event.'
        },
        {
          matchType: 'starts',
          answer: 'jazz',
          aliases: [],
          clue: 'A lively American musical style born in New Orleans, celebrated for swing rhythms, brass horns, and solo improvisation.'
        },
        {
          matchType: 'starts',
          answer: 'joule',
          aliases: ['joules'],
          clue: 'The standard metric unit scientists use to measure energy and physical work.'
        },
        {
          matchType: 'starts',
          answer: 'jousting',
          aliases: ['joust'],
          clue: 'A medieval tournament contest in which two armored knights charge on horseback trying to unseat each other with long lances.'
        },
        {
          matchType: 'starts',
          answer: 'judo',
          aliases: [],
          clue: 'A modern Japanese martial art and Olympic sport focused on balance, grips, and throwing an opponent cleanly onto a mat.'
        },
        {
          matchType: 'starts',
          answer: 'jaguar',
          aliases: ['jaguars'],
          clue: 'The spotted big cat with the strongest bite of any feline in the Americas, prowling tropical jungles and rivers.'
        },
        {
          matchType: 'starts',
          answer: 'jellyfish',
          aliases: ['jellies'],
          clue: 'A translucent, umbrella-shaped ocean creature with trailing stinging tentacles that drifts on currents without bones or a brain.'
        },
        {
          matchType: 'starts',
          answer: 'journalism',
          aliases: [],
          clue: 'The profession of investigating, fact-checking, and reporting true news stories for newspapers, broadcasts, or websites.'
        },
        {
          matchType: 'starts',
          answer: 'jury',
          aliases: ['juries'],
          clue: 'A panel of ordinary citizens sworn to weigh courtroom evidence fairly and decide a legal verdict.'
        },
        {
          matchType: 'starts',
          answer: 'junction',
          aliases: ['junctions'],
          clue: 'The meeting point where two or more roads, railway tracks, rivers, or electrical wires connect.'
        },
        {
          matchType: 'starts',
          answer: 'jackal',
          aliases: ['jackals'],
          clue: 'A slender, clever wild dog of Africa and Asia whose silhouette inspired the head of the ancient Egyptian god Anubis.'
        },
        {
          matchType: 'starts',
          answer: 'juniper',
          aliases: ['junipers'],
          clue: 'A fragrant evergreen shrub or tree that produces dusty blue berry-like cones prized by birds and cooks.'
        },
        {
          matchType: 'starts',
          answer: 'jewelry',
          aliases: ['jewellery'],
          clue: 'Decorative personal ornaments such as rings, necklaces, and bracelets crafted from precious metals and gemstones.'
        },
        {
          matchType: 'starts',
          answer: 'jester',
          aliases: ['jesters'],
          clue: 'A quick-witted medieval royal entertainer wearing a colorful pointed cap with bells who amused kings with jokes and tricks.'
        },
        {
          matchType: 'starts',
          answer: 'jerboa',
          aliases: ['jerboas'],
          clue: 'A tiny nocturnal desert rodent with huge ears and long kangaroo-like hind legs built for giant leaps.'
        },
        {
          matchType: 'starts',
          answer: 'jigsaw',
          aliases: ['jigsaw puzzle', 'jigsaw puzzles'],
          clue: 'A tabletop picture puzzle made of hundreds of interlocking notched pieces that lock together into one complete scene.'
        },
        {
          matchType: 'starts',
          answer: 'jordan',
          aliases: [],
          clue: 'A Middle Eastern kingdom famed for the ancient rose-red rock-carved city of Petra and the salty Dead Sea.'
        },
        {
          matchType: 'starts',
          answer: 'juggling',
          aliases: ['juggle'],
          clue: 'The rhythmic circus skill of continuously tossing and catching three or more balls, rings, or clubs in midair.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kilometer',
          aliases: ['kilometre', 'kilometers', 'kilometres'],
          clue: 'The metric unit used on highway signs around most of the world to measure long distances between towns, equal to about six-tenths of a mile.'
        },
        {
          matchType: 'starts',
          answer: 'kilogram',
          aliases: ['kilograms'],
          clue: 'The standard metric unit used on scales to measure mass, roughly equal to the weight of one liter of fresh water.'
        },
        {
          matchType: 'starts',
          answer: 'kinetic',
          aliases: ['kinetic energy'],
          clue: 'The type of physical energy that any moving object possesses simply because it is in motion.'
        },
        {
          matchType: 'starts',
          answer: 'kaleidoscope',
          aliases: ['kaleidoscopes'],
          clue: 'A handheld optical tube lined with mirrors and colorful beads that creates shifting symmetrical patterns whenever you twist it.'
        },
        {
          matchType: 'starts',
          answer: 'kayak',
          aliases: ['kayaks'],
          clue: 'A sleek, narrow boat originally crafted by Arctic Inuit peoples and propelled with a double-bladed paddle.'
        },
        {
          matchType: 'starts',
          answer: 'kelp',
          aliases: ['kelp forest'],
          clue: 'Giant brown marine seaweed that grows rapidly into dense underwater forests along cool, rocky ocean coastlines.'
        },
        {
          matchType: 'starts',
          answer: 'kingdom',
          aliases: ['kingdoms'],
          clue: 'A realm ruled by a monarch, or one of the broadest major scientific groups used to classify all living things.'
        },
        {
          matchType: 'starts',
          answer: 'knight',
          aliases: ['knights'],
          clue: 'A mounted medieval warrior who followed the code of chivalry, and also the chess piece that leaps in an L shape.'
        },
        {
          matchType: 'starts',
          answer: 'karate',
          aliases: [],
          clue: 'A traditional martial art developed on the island of Okinawa in Japan whose name literally means empty hand.'
        },
        {
          matchType: 'starts',
          answer: 'kimono',
          aliases: ['kimonos'],
          clue: 'A traditional Japanese robe with wide flowing sleeves wrapped around the body and fastened with a broad sash called an obi.'
        },
        {
          matchType: 'starts',
          answer: 'koala',
          aliases: ['koalas'],
          clue: 'A fluffy gray Australian tree-dwelling marsupial that sleeps most of the day and feeds almost exclusively on eucalyptus leaves.'
        },
        {
          matchType: 'starts',
          answer: 'kiwi',
          aliases: ['kiwis'],
          clue: 'A flightless, nocturnal New Zealand bird with a long slender bill that shares its name with a fuzzy green fruit.'
        },
        {
          matchType: 'starts',
          answer: 'krill',
          aliases: [],
          clue: 'Tiny shrimp-like crustaceans drifting in vast polar swarms that serve as the primary meal for giant blue whales.'
        },
        {
          matchType: 'starts',
          answer: 'kiln',
          aliases: ['kilns'],
          clue: 'A super-hot specialized oven used by potters to bake wet clay into hard ceramic bowls, bricks, and tiles.'
        },
        {
          matchType: 'starts',
          answer: 'kraken',
          aliases: ['krakens'],
          clue: 'A colossal tentacled sea monster of Norse folklore said to drag entire sailing vessels beneath icy northern waves.'
        },
        {
          matchType: 'starts',
          answer: 'kilimanjaro',
          aliases: ['mount kilimanjaro'],
          clue: 'The snow-capped dormant volcano rising in Tanzania that stands as the highest mountain peak on the African continent.'
        },
        {
          matchType: 'starts',
          answer: 'kingfisher',
          aliases: ['kingfishers'],
          clue: 'A brightly plumed riverside bird with a sharp, dagger-like bill that plunges headfirst into streams to snatch minnows.'
        },
        {
          matchType: 'starts',
          answer: 'keratin',
          aliases: [],
          clue: 'The tough, fibrous natural protein that builds human hair and fingernails as well as bird feathers and rhinoceros horns.'
        },
        {
          matchType: 'starts',
          answer: 'katana',
          aliases: ['katanas'],
          clue: 'A gracefully curved, single-edged steel blade traditionally forged and worn by Japanese samurai warriors.'
        },
        {
          matchType: 'starts',
          answer: 'krypton',
          aliases: [],
          clue: 'A colorless noble gas on the periodic table used in bright camera flashes, also famous as Superman\'s fictional home world.'
        },
        {
          matchType: 'starts',
          answer: 'kookaburra',
          aliases: ['kookaburras'],
          clue: 'A sturdy Australian woodland bird celebrated for its booming territorial call that sounds just like human laughter.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'latitude',
          aliases: ['latitudes'],
          clue: 'Imaginary horizontal circles drawn around a globe measuring how far north or south a location lies from the equator.'
        },
        {
          matchType: 'starts',
          answer: 'longitude',
          aliases: ['longitudes'],
          clue: 'Imaginary vertical lines curving from pole to pole on a globe measuring position east or west of Greenwich.'
        },
        {
          matchType: 'starts',
          answer: 'labyrinth',
          aliases: ['labyrinths'],
          clue: 'An intricate ancient maze of twisting stone passages built on Crete in Greek legend to imprison the Minotaur.'
        },
        {
          matchType: 'starts',
          answer: 'larva',
          aliases: ['larvae', 'larvas'],
          clue: 'The active, wingless juvenile stage of an insect, such as a caterpillar or grub, before it transforms into an adult.'
        },
        {
          matchType: 'starts',
          answer: 'limestone',
          aliases: [],
          clue: 'A common pale sedimentary rock built from ancient seashells and coral skeletons that rainwater gradually carves into caves.'
        },
        {
          matchType: 'starts',
          answer: 'lichen',
          aliases: ['lichens'],
          clue: 'A crusty, colorful living partnership of fungus and algae clinging to bare rocks and tree bark even in Arctic tundra.'
        },
        {
          matchType: 'starts',
          answer: 'lever',
          aliases: ['levers'],
          clue: 'A simple machine made of a stiff bar resting on a pivot support to multiply lifting force, just like a playground seesaw.'
        },
        {
          matchType: 'starts',
          answer: 'lunar',
          aliases: [],
          clue: 'A scientific adjective meaning connected to Earth\'s Moon, commonly paired with eclipses, craters, and ocean tides.'
        },
        {
          matchType: 'starts',
          answer: 'litmus',
          aliases: ['litmus paper'],
          clue: 'A dye-treated testing strip used in chemistry labs that turns red when dipped into acids and blue in bases.'
        },
        {
          matchType: 'starts',
          answer: 'ligament',
          aliases: ['ligaments'],
          clue: 'A tough, flexible band of connective tissue inside a joint that links one bone securely to another bone.'
        },
        {
          matchType: 'starts',
          answer: 'limerick',
          aliases: ['limericks'],
          clue: 'A witty five-line rhyming poem with a bouncy rhythm whose first, second, and fifth lines rhyme together.'
        },
        {
          matchType: 'starts',
          answer: 'llama',
          aliases: ['llamas'],
          clue: 'A long-necked domesticated camel relative of the South American Andes valued for carrying heavy packs and yielding soft fleece.'
        },
        {
          matchType: 'starts',
          answer: 'lynx',
          aliases: ['lynxes'],
          clue: 'A stealthy wild northern cat easily spotted by its short bobbed tail, wide snowshoe paws, and pointed black ear tufts.'
        },
        {
          matchType: 'starts',
          answer: 'lagoon',
          aliases: ['lagoons'],
          clue: 'A shallow, calm body of coastal saltwater partially separated from the open ocean by a coral reef or sandy barrier.'
        },
        {
          matchType: 'starts',
          answer: 'lava',
          aliases: [],
          clue: 'Glowing molten rock that erupts out onto Earth\'s surface from a volcano and hardens into solid stone as it cools.'
        },
        {
          matchType: 'starts',
          answer: 'lute',
          aliases: ['lutes'],
          clue: 'A pear-shaped plucked string instrument with a bent pegbox widely played across medieval and Renaissance Europe.'
        },
        {
          matchType: 'starts',
          answer: 'laser',
          aliases: ['lasers'],
          clue: 'An optical device that emits an intensely focused, narrow beam of single-color light used in barcode scanners and surgery.'
        },
        {
          matchType: 'starts',
          answer: 'liter',
          aliases: ['litre', 'liters', 'litres'],
          clue: 'The standard metric unit for measuring liquid volume, slightly larger than one United States quart.'
        },
        {
          matchType: 'starts',
          answer: 'lemur',
          aliases: ['lemurs'],
          clue: 'A bright-eyed primate found naturally only on the island of Madagascar, often sporting a long black-and-white striped tail.'
        },
        {
          matchType: 'starts',
          answer: 'lacrosse',
          aliases: [],
          clue: 'A fast-paced team field sport originated by Indigenous North Americans using long sticks topped with netted pockets.'
        },
        {
          matchType: 'starts',
          answer: 'legend',
          aliases: ['legends'],
          clue: 'A traditional heroic tale handed down from the past, or the reference box on a map explaining its symbols and colors.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'metamorphosis',
          aliases: ['metamorphoses'],
          clue: 'The dramatic biological change in body form as a caterpillar turns into a butterfly or a tadpole develops into a frog.'
        },
        {
          matchType: 'starts',
          answer: 'metaphor',
          aliases: ['metaphors'],
          clue: 'A figure of speech comparing two different things directly by declaring one is the other, without using like or as.'
        },
        {
          matchType: 'starts',
          answer: 'migration',
          aliases: ['migrations'],
          clue: 'The regular seasonal journey undertaken by flocks of birds, gray whales, or monarch butterflies traveling to new climates.'
        },
        {
          matchType: 'starts',
          answer: 'molecule',
          aliases: ['molecules'],
          clue: 'A tiny chemical group formed when two or more atoms bond tightly together, such as water or carbon dioxide.'
        },
        {
          matchType: 'starts',
          answer: 'magnetism',
          aliases: [],
          clue: 'The invisible physical force through which iron, nickel, and cobalt objects attract or repel one another across space.'
        },
        {
          matchType: 'starts',
          answer: 'marsupial',
          aliases: ['marsupials'],
          clue: 'A mammal such as a kangaroo, wombat, or opossum that shelters and nurses its tiny newborn inside a belly pouch.'
        },
        {
          matchType: 'starts',
          answer: 'monsoon',
          aliases: ['monsoons'],
          clue: 'A mighty seasonal wind pattern in South Asia that reverses direction and brings months of heavy, life-giving rain.'
        },
        {
          matchType: 'starts',
          answer: 'mosaic',
          aliases: ['mosaics'],
          clue: 'A colorful artwork or floor pattern assembled from thousands of tiny cut tiles, pebbles, or colored glass squares.'
        },
        {
          matchType: 'starts',
          answer: 'microscope',
          aliases: ['microscopes'],
          clue: 'A laboratory instrument fitted with magnifying lenses that reveals tiny cells and bacteria invisible to the unaided eye.'
        },
        {
          matchType: 'starts',
          answer: 'meteorite',
          aliases: ['meteorites'],
          clue: 'A chunk of space rock or iron that survives its fiery plunge through Earth\'s atmosphere and lands on the surface.'
        },
        {
          matchType: 'starts',
          answer: 'minotaur',
          aliases: [],
          clue: 'The fearsome creature of Greek legend with the head of a bull and the body of a man, outsmarted by Theseus.'
        },
        {
          matchType: 'starts',
          answer: 'magma',
          aliases: [],
          clue: 'Superheated molten rock churning deep beneath Earth\'s solid outer crust before any volcanic eruption.'
        },
        {
          matchType: 'starts',
          answer: 'mollusk',
          aliases: ['mollusc', 'mollusks', 'molluscs'],
          clue: 'A soft-bodied invertebrate group, often protected by a hard shell, that includes snails, clams, squid, and octopuses.'
        },
        {
          matchType: 'starts',
          answer: 'mesopotamia',
          aliases: [],
          clue: 'The fertile ancient region lying between the Tigris and Euphrates rivers, widely called the cradle of civilization.'
        },
        {
          matchType: 'starts',
          answer: 'monarchy',
          aliases: ['monarchies'],
          clue: 'A form of government headed by a hereditary king, queen, or emperor who typically reigns for life.'
        },
        {
          matchType: 'starts',
          answer: 'meridian',
          aliases: ['meridians'],
          clue: 'An imaginary half-circle running from the North Pole to the South Pole used to track east-west coordinates and time zones.'
        },
        {
          matchType: 'starts',
          answer: 'marathon',
          aliases: ['marathons'],
          clue: 'A grueling long-distance footrace spanning just over forty-two kilometers, inspired by an ancient Greek messenger\'s run.'
        },
        {
          matchType: 'starts',
          answer: 'momentum',
          aliases: [],
          clue: 'The physical quantity of motion carried by a moving body, calculated by multiplying its mass by its speed and direction.'
        },
        {
          matchType: 'starts',
          answer: 'mammal',
          aliases: ['mammals'],
          clue: 'A warm-blooded vertebrate covered in hair or fur that nourishes its newborn offspring with milk.'
        },
        {
          matchType: 'starts',
          answer: 'meter',
          aliases: ['metre', 'meters', 'metres'],
          clue: 'The standard base metric unit of length roughly equal to thirty-nine inches, or the rhythmic beat pattern of a poem.'
        },
        {
          matchType: 'starts',
          answer: 'monolith',
          aliases: ['monoliths'],
          clue: 'A colossal upright pillar or monument carved from a single gigantic block of solid stone.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nebula',
          aliases: ['nebulae', 'nebulas'],
          clue: 'A gigantic glowing cloud of interstellar gas and cosmic dust where brand-new stars begin to form.'
        },
        {
          matchType: 'starts',
          answer: 'nucleus',
          aliases: ['nuclei'],
          clue: 'The dense control center inside a living cell storing genetic instructions, or the central core of an atom.'
        },
        {
          matchType: 'starts',
          answer: 'nomad',
          aliases: ['nomads'],
          clue: 'A member of a group that travels seasonally with herds or harvests instead of settling permanently in one town.'
        },
        {
          matchType: 'starts',
          answer: 'nocturnal',
          aliases: [],
          clue: 'An adjective describing animals like owls, bats, and fireflies that rest by day and stay active throughout the night.'
        },
        {
          matchType: 'starts',
          answer: 'nitrogen',
          aliases: [],
          clue: 'The colorless, odorless gas that makes up roughly seventy-eight percent of the air in Earth\'s atmosphere.'
        },
        {
          matchType: 'starts',
          answer: 'narrator',
          aliases: ['narrators'],
          clue: 'The storytelling voice or character who recounts the events of a novel, fable, or documentary to the audience.'
        },
        {
          matchType: 'starts',
          answer: 'neutron',
          aliases: ['neutrons'],
          clue: 'A subatomic particle carrying no electric charge, packed tightly inside the center of almost every atom.'
        },
        {
          matchType: 'starts',
          answer: 'numerator',
          aliases: ['numerators'],
          clue: 'The top number written above the line in a fraction, telling how many equal parts are being counted.'
        },
        {
          matchType: 'starts',
          answer: 'nectar',
          aliases: [],
          clue: 'The sweet, sugary liquid produced deep inside flower blossoms to lure pollinating bees, butterflies, and hummingbirds.'
        },
        {
          matchType: 'starts',
          answer: 'narwhal',
          aliases: ['narwhals'],
          clue: 'An Arctic whale famous for the long, spiraled ivory tusk projecting from its head, nicknamed the unicorn of the sea.'
        },
        {
          matchType: 'starts',
          answer: 'nile',
          aliases: ['nile river'],
          clue: 'The historic northward-flowing African river whose fertile annual floods sustained ancient Egyptian civilization.'
        },
        {
          matchType: 'starts',
          answer: 'nova',
          aliases: ['novae', 'novas'],
          clue: 'A sudden dramatic brightening of a star that shines thousands of times more intensely for weeks before fading back.'
        },
        {
          matchType: 'starts',
          answer: 'neolithic',
          aliases: ['new stone age'],
          clue: 'The late prehistoric era when humans shifted from hunting and gathering to farming crops and building permanent villages.'
        },
        {
          matchType: 'starts',
          answer: 'neuron',
          aliases: ['neurons', 'nerve cell', 'nerve cells'],
          clue: 'A specialized messenger cell in the brain and spinal cord that fires tiny electrical signals throughout the body.'
        },
        {
          matchType: 'starts',
          answer: 'nautilus',
          aliases: ['nautiluses', 'nautili'],
          clue: 'An ancient ocean cephalopod living inside a smooth, chambered spiral shell that adjusts buoyancy using gas pockets.'
        },
        {
          matchType: 'starts',
          answer: 'norse',
          aliases: [],
          clue: 'An adjective referring to medieval Scandinavian peoples, their language, and the legends of Odin, Thor, and Loki.'
        },
        {
          matchType: 'starts',
          answer: 'novel',
          aliases: ['novels'],
          clue: 'A long fictional book written in prose with richly developed characters and a plot unfolding across many chapters.'
        },
        {
          matchType: 'starts',
          answer: 'nutrient',
          aliases: ['nutrients'],
          clue: 'An essential substance such as a mineral, protein, or vitamin that living beings absorb from food to grow and stay healthy.'
        },
        {
          matchType: 'starts',
          answer: 'neptune',
          aliases: [],
          clue: 'The eighth and farthest known major planet from the Sun, an icy deep-blue giant lashed by supersonic winds.'
        },
        {
          matchType: 'starts',
          answer: 'navigation',
          aliases: [],
          clue: 'The skill and science of figuring out your exact position and steering a safe course across oceans, skies, or land.'
        },
        {
          matchType: 'starts',
          answer: 'nickel',
          aliases: ['nickels'],
          clue: 'A silvery magnetic metallic element mixed into stainless steel and used to mint a five-cent North American coin.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'orbit',
          aliases: ['orbits'],
          clue: 'The curved gravitational track that a planet, moon, or spacecraft continually travels around a larger space body.'
        },
        {
          matchType: 'starts',
          answer: 'omnivore',
          aliases: ['omnivores'],
          clue: 'An animal such as a grizzly bear, raccoon, or human that regularly eats both plants and other animals.'
        },
        {
          matchType: 'starts',
          answer: 'oasis',
          aliases: ['oases'],
          clue: 'A lush green haven of palm trees and fresh spring water surrounded by dry desert sand.'
        },
        {
          matchType: 'starts',
          answer: 'origami',
          aliases: [],
          clue: 'The traditional Japanese art of folding a single flat square sheet of paper into cranes or animals without cuts or glue.'
        },
        {
          matchType: 'starts',
          answer: 'orchestra',
          aliases: ['orchestras'],
          clue: 'A large ensemble of musicians playing strings, woodwinds, brass, and percussion guided by a conductor\'s baton.'
        },
        {
          matchType: 'starts',
          answer: 'onomatopoeia',
          aliases: [],
          clue: 'A lively literary word that imitates the actual natural sound it describes, such as buzz, sizzle, crunch, or splash.'
        },
        {
          matchType: 'starts',
          answer: 'octagon',
          aliases: ['octagons'],
          clue: 'A flat eight-sided polygon instantly recognized around the world as the classic shape of a red stop sign.'
        },
        {
          matchType: 'starts',
          answer: 'octopus',
          aliases: ['octopuses', 'octopi'],
          clue: 'A clever eight-armed ocean creature equipped with three hearts, blue blood, and ink clouds to escape hunters.'
        },
        {
          matchType: 'starts',
          answer: 'obsidian',
          aliases: [],
          clue: 'Jet-black, razor-sharp natural volcanic glass formed when lava cools so swiftly that mineral crystals cannot grow.'
        },
        {
          matchType: 'starts',
          answer: 'olympus',
          aliases: ['mount olympus'],
          clue: 'The tallest mountain peak in Greece, celebrated in ancient mythology as the cloud-ringed throne of the twelve major gods.'
        },
        {
          matchType: 'starts',
          answer: 'osmosis',
          aliases: [],
          clue: 'The natural flow of water molecules across a thin cell membrane from a watery solution toward a saltier side.'
        },
        {
          matchType: 'starts',
          answer: 'obtuse',
          aliases: ['obtuse angle'],
          clue: 'A geometric word describing any wide angle measuring more than ninety degrees and less than one hundred eighty degrees.'
        },
        {
          matchType: 'starts',
          answer: 'obelisk',
          aliases: ['obelisks'],
          clue: 'A tall, slender four-sided stone spire tapering to a small pyramid cap, first carved by ancient Egyptian builders.'
        },
        {
          matchType: 'starts',
          answer: 'odyssey',
          aliases: ['odysseys'],
          clue: 'A long, wandering, adventure-filled voyage, named after Homer\'s ancient Greek epic poem about a hero sailing home.'
        },
        {
          matchType: 'starts',
          answer: 'optics',
          aliases: [],
          clue: 'The branch of physics exploring how light beams travel, reflect off mirrors, and bend through glass lenses.'
        },
        {
          matchType: 'starts',
          answer: 'orangutan',
          aliases: ['orangutans'],
          clue: 'A long-armed, reddish-haired great ape of Borneo and Sumatra whose Malay name translates as person of the forest.'
        },
        {
          matchType: 'starts',
          answer: 'ore',
          aliases: ['ores'],
          clue: 'Naturally occurring rock or mineral earth containing enough valuable metal like iron, copper, or gold to be mined.'
        },
        {
          matchType: 'starts',
          answer: 'opera',
          aliases: ['operas'],
          clue: 'A grand theatrical drama in which performers sing every line of the story with live orchestral music and elaborate costumes.'
        },
        {
          matchType: 'starts',
          answer: 'observatory',
          aliases: ['observatories'],
          clue: 'A domed mountaintop building housing giant telescopes where astronomers gaze at distant galaxies and planets.'
        },
        {
          matchType: 'starts',
          answer: 'organism',
          aliases: ['organisms'],
          clue: 'Any individual living creature or plant, ranging from a microscopic single cell to a towering sequoia or blue whale.'
        },
        {
          matchType: 'starts',
          answer: 'oxbow',
          aliases: ['oxbow lake', 'oxbow lakes'],
          clue: 'A curved crescent lake left behind when a wide looping bend of a meandering river gets cut off from the main channel.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'photosynthesis',
          aliases: [],
          clue: 'The vital chemical process by which green plants combine sunlight, water, and carbon dioxide to make sugar and release oxygen.'
        },
        {
          matchType: 'starts',
          answer: 'peninsula',
          aliases: ['peninsulas'],
          clue: 'A landform jutting out into a sea or lake so that water borders it on three sides, like Italy or Florida.'
        },
        {
          matchType: 'starts',
          answer: 'perimeter',
          aliases: ['perimeters'],
          clue: 'The total outer boundary length found by adding together every side of a flat geometric shape.'
        },
        {
          matchType: 'starts',
          answer: 'pharaoh',
          aliases: ['pharaohs'],
          clue: 'The royal title of ancient Egyptian rulers honored as living gods and buried in lavishly decorated tombs.'
        },
        {
          matchType: 'starts',
          answer: 'pendulum',
          aliases: ['pendulums'],
          clue: 'A suspended weight swinging rhythmically back and forth under gravity, used to regulate the steady ticking of grandfather clocks.'
        },
        {
          matchType: 'starts',
          answer: 'plateau',
          aliases: ['plateaus', 'plateaux'],
          clue: 'A broad, raised tableland of relatively flat high ground climbing steeply above the surrounding valleys.'
        },
        {
          matchType: 'starts',
          answer: 'predator',
          aliases: ['predators'],
          clue: 'A wild animal that actively stalks, captures, and eats other creatures to survive in a food web.'
        },
        {
          matchType: 'starts',
          answer: 'pollen',
          aliases: [],
          clue: 'Fine powdery dust created inside flower anthers and carried by bees or breezes to help plants form seeds.'
        },
        {
          matchType: 'starts',
          answer: 'prism',
          aliases: ['prisms'],
          clue: 'A clear triangular glass block that bends white sunlight and fans it out into a vivid rainbow band of colors.'
        },
        {
          matchType: 'starts',
          answer: 'protagonist',
          aliases: ['protagonists'],
          clue: 'The leading hero or central character around whose choices, goals, and struggles a story revolves.'
        },
        {
          matchType: 'starts',
          answer: 'pangaea',
          aliases: ['pangea'],
          clue: 'The ancient supercontinent that fused nearly all of Earth\'s land together about two hundred fifty million years ago.'
        },
        {
          matchType: 'starts',
          answer: 'papyrus',
          aliases: [],
          clue: 'A tall Nile river reed whose flattened strips were woven into the earliest paper-like writing sheets in ancient Egypt.'
        },
        {
          matchType: 'starts',
          answer: 'pegasus',
          aliases: [],
          clue: 'The gleaming white winged horse of Greek mythology that soared through the clouds above Mount Olympus.'
        },
        {
          matchType: 'starts',
          answer: 'palindrome',
          aliases: ['palindromes'],
          clue: 'A word, number, or phrase that spells the exact same sequence forward and backward, such as level, radar, or racecar.'
        },
        {
          matchType: 'starts',
          answer: 'paleontology',
          aliases: ['palaeontology'],
          clue: 'The branch of science dedicated to uncovering ancient prehistoric life by studying petrified bones, footprints, and shells.'
        },
        {
          matchType: 'starts',
          answer: 'platypus',
          aliases: ['platypuses'],
          clue: 'An extraordinary egg-laying Australian mammal boasting a flat duck-like bill, webbed feet, and a paddle tail.'
        },
        {
          matchType: 'starts',
          answer: 'plankton',
          aliases: [],
          clue: 'Drifting clouds of microscopic ocean algae and tiny creatures forming the very bottom foundation of marine food webs.'
        },
        {
          matchType: 'starts',
          answer: 'pulsar',
          aliases: ['pulsars'],
          clue: 'A rapidly spinning, ultra-dense remnant of an exploded star sweeping rhythmic radio beams through space like a cosmic lighthouse.'
        },
        {
          matchType: 'starts',
          answer: 'parallel',
          aliases: ['parallel lines'],
          clue: 'A geometric word for two straight lines on the same flat surface that stay the exact same distance apart and never cross.'
        },
        {
          matchType: 'starts',
          answer: 'percussion',
          aliases: ['percussion instruments'],
          clue: 'The musical instrument family including drums, cymbals, marimbas, and tambourines played by striking, tapping, or shaking.'
        },
        {
          matchType: 'starts',
          answer: 'prologue',
          aliases: ['prolog', 'prologues'],
          clue: 'An opening introductory scene or short chapter placed before chapter one to set the stage for a story.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quadrilateral',
          aliases: ['quadrilaterals'],
          clue: 'Any flat closed geometric shape with exactly four straight sides, including squares, rectangles, and rhombuses.'
        },
        {
          matchType: 'starts',
          answer: 'quartz',
          aliases: [],
          clue: 'A hard, glassy mineral abundant in beach sand and granite whose steady vibrations keep precise time inside watches.'
        },
        {
          matchType: 'starts',
          answer: 'quotient',
          aliases: ['quotients'],
          clue: 'The mathematical answer you obtain when you divide one number by another number.'
        },
        {
          matchType: 'starts',
          answer: 'quasar',
          aliases: ['quasars'],
          clue: 'An extraordinarily bright beacon at the core of a distant young galaxy powered by a giant supermassive black hole.'
        },
        {
          matchType: 'starts',
          answer: 'quarantine',
          aliases: ['quarantines'],
          clue: 'A period of protective isolation used to prevent a contagious illness from spreading to healthy people.'
        },
        {
          matchType: 'starts',
          answer: 'quarry',
          aliases: ['quarries'],
          clue: 'A vast open-air pit dug into rocky ground to cut and extract marble, granite, limestone, or building slate.'
        },
        {
          matchType: 'starts',
          answer: 'quicksand',
          aliases: [],
          clue: 'A waterlogged patch of loose riverbank or marsh grains that behaves like thick soup and pulls heavy objects downward.'
        },
        {
          matchType: 'starts',
          answer: 'quiver',
          aliases: ['quivers'],
          clue: 'A sturdy leather or wooden case worn on the back or hip by an archer to hold arrows ready for shooting.'
        },
        {
          matchType: 'starts',
          answer: 'quill',
          aliases: ['quills'],
          clue: 'The hollow shaft of a large bird feather once sharpened into an ink pen, or a sharp defensive spine on a porcupine.'
        },
        {
          matchType: 'starts',
          answer: 'quintet',
          aliases: ['quintets'],
          clue: 'A musical group composed of exactly five singers or instrumentalists performing together.'
        },
        {
          matchType: 'starts',
          answer: 'quest',
          aliases: ['quests'],
          clue: 'A long, perilous journey undertaken by a hero in fantasy tales to discover a hidden treasure or complete a noble mission.'
        },
        {
          matchType: 'starts',
          answer: 'quokka',
          aliases: ['quokkas'],
          clue: 'A small, friendly-looking Australian marsupial whose upward-curving mouth earned it the nickname happiest animal on Earth.'
        },
        {
          matchType: 'starts',
          answer: 'quetzal',
          aliases: ['quetzals'],
          clue: 'A shimmering emerald-green and crimson rainforest bird of Central America revered as sacred by the ancient Maya.'
        },
        {
          matchType: 'starts',
          answer: 'quinoa',
          aliases: [],
          clue: 'A protein-packed edible seed cultivated for thousands of years high in the Andes mountains and cooked like grain.'
        },
        {
          matchType: 'starts',
          answer: 'quorum',
          aliases: ['quorums'],
          clue: 'The minimum number of council or committee members who must attend a meeting for an official vote to count.'
        },
        {
          matchType: 'starts',
          answer: 'quarterback',
          aliases: ['quarterbacks'],
          clue: 'The offensive playmaker in American football who leads the huddle and throws forward passes downfield.'
        },
        {
          matchType: 'starts',
          answer: 'quadrant',
          aliases: ['quadrants'],
          clue: 'One of the four equal sections created when two perpendicular axes cross on a coordinate graph.'
        },
        {
          matchType: 'contains',
          answer: 'equator',
          aliases: [],
          clue: 'The imaginary circle wrapping around Earth\'s widest middle, lying halfway between the North and South Poles.'
        },
        {
          matchType: 'contains',
          answer: 'aqueduct',
          aliases: ['aqueducts'],
          clue: 'An arched stone bridge or channel engineered by ancient Romans to carry fresh mountain water across valleys into cities.'
        },
        {
          matchType: 'contains',
          answer: 'aquifer',
          aliases: ['aquifers'],
          clue: 'An underground layer of porous rock, sand, or gravel that holds and supplies fresh groundwater to wells and springs.'
        },
        {
          matchType: 'contains',
          answer: 'earthquake',
          aliases: ['earthquakes'],
          clue: 'A sudden, violent shaking of the ground caused when giant slabs of underground rock snap and shift along a fault.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'refraction',
          aliases: [],
          clue: 'The bending of light rays as they cross from air into water or glass, making a drinking straw appear bent inside a glass.'
        },
        {
          matchType: 'starts',
          answer: 'reptile',
          aliases: ['reptiles'],
          clue: 'A cold-blooded, air-breathing vertebrate armored in dry scales or bony plates, including snakes, turtles, and crocodiles.'
        },
        {
          matchType: 'starts',
          answer: 'radius',
          aliases: ['radii', 'radiuses'],
          clue: 'The straight line distance measured from the exact middle of a circle outward to any point on its curved rim.'
        },
        {
          matchType: 'starts',
          answer: 'renaissance',
          aliases: [],
          clue: 'The great European rebirth of art, science, and architecture from the fourteenth to seventeenth centuries featuring Leonardo da Vinci.'
        },
        {
          matchType: 'starts',
          answer: 'rhombus',
          aliases: ['rhombuses', 'rhombi'],
          clue: 'A flat four-sided diamond-like polygon whose four sides are all equal in length, with opposite sides running parallel.'
        },
        {
          matchType: 'starts',
          answer: 'rainforest',
          aliases: ['rainforests', 'rain forest'],
          clue: 'A lush, dense tropical woodland drenched by heavy year-round downpours, sheltering more than half of Earth\'s land species.'
        },
        {
          matchType: 'starts',
          answer: 'reservoir',
          aliases: ['reservoirs'],
          clue: 'A large artificial or natural lake stored behind a dam to supply fresh drinking water, irrigation, and clean energy.'
        },
        {
          matchType: 'starts',
          answer: 'richter',
          aliases: ['richter scale'],
          clue: 'The famous numerical magnitude scale created by a seismologist to rank the energy released by shaking rock plates.'
        },
        {
          matchType: 'starts',
          answer: 'renewable',
          aliases: ['renewable energy'],
          clue: 'An adjective for natural energy sources like sunshine, wind, and ocean tides that constantly replenish themselves.'
        },
        {
          matchType: 'starts',
          answer: 'respiration',
          aliases: [],
          clue: 'The vital cellular process combining oxygen with sugar to release usable energy, or the steady act of breathing.'
        },
        {
          matchType: 'starts',
          answer: 'rhythm',
          aliases: ['rhythms'],
          clue: 'The repeating pulse of strong and weak beats that gives music, drumming, dance, and poetry its flow.'
        },
        {
          matchType: 'starts',
          answer: 'reef',
          aliases: ['reefs', 'coral reef'],
          clue: 'A shallow underwater ridge of rock or living coral skeletons teeming with colorful tropical fish and sea turtles.'
        },
        {
          matchType: 'starts',
          answer: 'republic',
          aliases: ['republics'],
          clue: 'A form of government without a king or queen in which political power rests with citizens and their elected representatives.'
        },
        {
          matchType: 'starts',
          answer: 'raptor',
          aliases: ['raptors'],
          clue: 'A sharp-eyed bird of prey such as a hawk, eagle, falcon, or owl armed with curved talons for hunting.'
        },
        {
          matchType: 'starts',
          answer: 'radar',
          aliases: [],
          clue: 'An electronic tracking system that bounces radio waves off airplanes, ships, or storm clouds to measure their location.'
        },
        {
          matchType: 'starts',
          answer: 'robotics',
          aliases: [],
          clue: 'The field of engineering and computer science dedicated to designing, building, and programming automated machines.'
        },
        {
          matchType: 'starts',
          answer: 'redwood',
          aliases: ['redwoods'],
          clue: 'A colossal evergreen tree thriving along California\'s misty coast that ranks among the tallest living things on Earth.'
        },
        {
          matchType: 'starts',
          answer: 'rune',
          aliases: ['runes'],
          clue: 'An angular ancient letter carved into stone monuments, wood, or blades by Viking and Germanic peoples.'
        },
        {
          matchType: 'starts',
          answer: 'riddle',
          aliases: ['riddles'],
          clue: 'A clever word puzzle framed as a playful question or verse that challenges listeners to deduce a hidden answer.'
        },
        {
          matchType: 'starts',
          answer: 'relay',
          aliases: ['relay race'],
          clue: 'A team track or swimming race in which athletes sprint sequential legs of a course while passing a baton.'
        },
        {
          matchType: 'starts',
          answer: 'rust',
          aliases: [],
          clue: 'The flaky reddish-orange coating of iron oxide that forms when unprotected iron reacts slowly with water and air.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'satellite',
          aliases: ['satellites'],
          clue: 'A natural moon or human-built spacecraft that orbits continuously around a planet in space.'
        },
        {
          matchType: 'starts',
          answer: 'savanna',
          aliases: ['savannah', 'savannas', 'savannahs'],
          clue: 'A vast tropical grassland dotted with scattered acacia trees, home to lions, giraffes, elephants, and wildebeest.'
        },
        {
          matchType: 'starts',
          answer: 'sedimentary',
          aliases: ['sedimentary rock'],
          clue: 'The rock category formed over ages as compacted layers of sand, mud, and tiny shells cement into solid stone.'
        },
        {
          matchType: 'starts',
          answer: 'solstice',
          aliases: ['solstices'],
          clue: 'Either of the two astronomical days each year when the Sun reaches its highest or lowest arc, marking the longest or shortest day.'
        },
        {
          matchType: 'starts',
          answer: 'strait',
          aliases: ['straits'],
          clue: 'A narrow natural sea passage connecting two larger bodies of water, such as Gibraltar between Europe and Africa.'
        },
        {
          matchType: 'starts',
          answer: 'synonym',
          aliases: ['synonyms'],
          clue: 'A word that shares the exact same or nearly the same meaning as another word, like swift and rapid.'
        },
        {
          matchType: 'starts',
          answer: 'simile',
          aliases: ['similes'],
          clue: 'A figure of speech comparing two unlike things using the connecting words like or as, such as brave as a lion.'
        },
        {
          matchType: 'starts',
          answer: 'sonnet',
          aliases: ['sonnets'],
          clue: 'A classic fourteen-line rhyming poem popularized in English literature by William Shakespeare.'
        },
        {
          matchType: 'starts',
          answer: 'symmetry',
          aliases: ['symmetries'],
          clue: 'Balanced geometric harmony in which one half of a shape or butterfly wing mirrors the other half exactly.'
        },
        {
          matchType: 'starts',
          answer: 'samurai',
          aliases: [],
          clue: 'A disciplined medieval Japanese warrior sworn to serve a feudal lord under a strict code of honor called bushido.'
        },
        {
          matchType: 'starts',
          answer: 'stalactite',
          aliases: ['stalactites'],
          clue: 'An icicle-shaped mineral spike hanging downward from the ceiling of a limestone cave, formed drop by drop.'
        },
        {
          matchType: 'starts',
          answer: 'stalagmite',
          aliases: ['stalagmites'],
          clue: 'A cone-shaped mineral mound rising steadily upward from the floor of a cave beneath dripping mineral water.'
        },
        {
          matchType: 'starts',
          answer: 'stratosphere',
          aliases: [],
          clue: 'The second major layer of Earth\'s atmosphere above the weather clouds, where commercial jets cruise and protective ozone rests.'
        },
        {
          matchType: 'starts',
          answer: 'symbiosis',
          aliases: [],
          clue: 'A close, long-term biological partnership between two different species living together, like clownfish and sea anemones.'
        },
        {
          matchType: 'starts',
          answer: 'seismograph',
          aliases: ['seismographs', 'seismometer'],
          clue: 'A sensitive scientific instrument that detects and traces underground shock waves whenever Earth\'s crust shakes.'
        },
        {
          matchType: 'starts',
          answer: 'sulfur',
          aliases: ['sulphur'],
          clue: 'A bright yellow chemical element deposited near volcanic vents and famous for its strong rotten-egg smell.'
        },
        {
          matchType: 'starts',
          answer: 'skeleton',
          aliases: ['skeletons'],
          clue: 'The internal framework of bones and cartilage that supports a vertebrate\'s body and protects vital organs.'
        },
        {
          matchType: 'starts',
          answer: 'spectrum',
          aliases: ['spectra', 'spectrums'],
          clue: 'The continuous rainbow band of colors revealed whenever white light spreads out through raindrops or glass.'
        },
        {
          matchType: 'starts',
          answer: 'submersible',
          aliases: ['submersibles', 'submarine'],
          clue: 'A reinforced deep-sea craft engineered to withstand crushing ocean pressure so scientists can explore dark abyssal trenches.'
        },
        {
          matchType: 'starts',
          answer: 'sculptor',
          aliases: ['sculptors'],
          clue: 'A visual artist who carves marble, models clay, or casts bronze to create three-dimensional statues.'
        },
        {
          matchType: 'starts',
          answer: 'stamina',
          aliases: [],
          clue: 'The physical and mental endurance allowing an athlete or explorer to sustain intense effort over a long stretch of time.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'tundra',
          aliases: [],
          clue: 'A frigid, treeless polar biome where the ground beneath stays frozen year-round and hardy mosses and caribou survive.'
        },
        {
          matchType: 'starts',
          answer: 'tsunami',
          aliases: ['tsunamis'],
          clue: 'A towering series of fast-moving ocean waves triggered by an undersea tremor, landslide, or volcanic blast.'
        },
        {
          matchType: 'starts',
          answer: 'telescope',
          aliases: ['telescopes'],
          clue: 'An optical instrument using glass lenses or curved mirrors to gather faint light and bring distant stars and planets into view.'
        },
        {
          matchType: 'starts',
          answer: 'tectonics',
          aliases: ['plate tectonics'],
          clue: 'The geological theory explaining how enormous rigid slabs of Earth\'s outer shell slowly drift, collide, and push up mountains.'
        },
        {
          matchType: 'starts',
          answer: 'thermometer',
          aliases: ['thermometers'],
          clue: 'A slender glass or digital instrument used by doctors and weather stations to measure exact temperature.'
        },
        {
          matchType: 'starts',
          answer: 'tributary',
          aliases: ['tributaries'],
          clue: 'A smaller stream or river that flows into and feeds a larger main river rather than emptying directly into the sea.'
        },
        {
          matchType: 'starts',
          answer: 'triathlon',
          aliases: ['triathlons'],
          clue: 'A demanding multi-stage athletic race combining swimming, cycling, and running back-to-back without stopping.'
        },
        {
          matchType: 'starts',
          answer: 'turbine',
          aliases: ['turbines'],
          clue: 'A spinning wheel of angled blades pushed by wind, steam, or rushing water to drive an electrical generator.'
        },
        {
          matchType: 'starts',
          answer: 'tendon',
          aliases: ['tendons'],
          clue: 'A strong, springy fibrous cord inside the body that anchors a skeletal muscle firmly onto a bone.'
        },
        {
          matchType: 'starts',
          answer: 'thesaurus',
          aliases: ['thesauruses', 'thesauri'],
          clue: 'A handy writer\'s reference book or digital tool listing synonyms and antonyms grouped by closely related meanings.'
        },
        {
          matchType: 'starts',
          answer: 'tragedy',
          aliases: ['tragedies'],
          clue: 'A serious theatrical drama tracing a noble hero\'s sorrowful downfall, perfected by playwrights in ancient Greece.'
        },
        {
          matchType: 'starts',
          answer: 'telegraph',
          aliases: ['telegraphs'],
          clue: 'A groundbreaking nineteenth-century communication device that transmitted coded electrical pulses across wires using Morse code.'
        },
        {
          matchType: 'starts',
          answer: 'tornado',
          aliases: ['tornadoes', 'tornados'],
          clue: 'A violently whirling funnel column of air stretching down from a severe thunderstorm cloud to sweep across the ground.'
        },
        {
          matchType: 'starts',
          answer: 'terracotta',
          aliases: ['terra cotta'],
          clue: 'Baked brownish-red earthenware clay used for flowerpots and famous for the thousands of ancient Chinese buried clay warriors.'
        },
        {
          matchType: 'starts',
          answer: 'troposphere',
          aliases: [],
          clue: 'The lowest layer of Earth\'s atmosphere hugging the surface, where we breathe and nearly all clouds and rainstorms occur.'
        },
        {
          matchType: 'starts',
          answer: 'tapestry',
          aliases: ['tapestries'],
          clue: 'A heavy handwoven wall hanging depicting colorful scenes of legends or battles that also insulated drafty medieval castles.'
        },
        {
          matchType: 'starts',
          answer: 'tempo',
          aliases: ['tempos', 'tempi'],
          clue: 'The Italian musical term describing the speed or pace, fast or slow, at which a piece should be performed.'
        },
        {
          matchType: 'starts',
          answer: 'theater',
          aliases: ['theatre', 'theaters', 'theatres'],
          clue: 'A performance hall equipped with a stage and rows of seats where live plays, musicals, or operas are presented.'
        },
        {
          matchType: 'starts',
          answer: 'typhoon',
          aliases: ['typhoons'],
          clue: 'A fierce rotating tropical cyclone that gathers strength over the warm waters of the northwestern Pacific Ocean near Asia.'
        },
        {
          matchType: 'starts',
          answer: 'tangent',
          aliases: ['tangents'],
          clue: 'A straight geometric line that just touches the outside of a circle or curve at one single point without cutting across it.'
        },
        {
          matchType: 'starts',
          answer: 'titanium',
          aliases: [],
          clue: 'An extraordinarily strong, lightweight, rustproof silver metal prized for building spacecraft, jet engines, and medical implants.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'ultraviolet',
          aliases: ['uv', 'uv light', 'ultraviolet light'],
          clue: 'Invisible high-energy rays from the Sun that can cause sunburn and are largely absorbed by Earth\'s upper atmosphere.'
        },
        {
          matchType: 'starts',
          answer: 'uranus',
          aliases: [],
          clue: 'The seventh planet from the Sun, a pale blue-green ice giant famous for rolling through space tilted onto its side.'
        },
        {
          matchType: 'starts',
          answer: 'umbra',
          aliases: ['umbras', 'umbrae'],
          clue: 'The darkest central inner region of a shadow where all direct light is completely blocked during a total eclipse.'
        },
        {
          matchType: 'starts',
          answer: 'universe',
          aliases: [],
          clue: 'The boundless totality of all space, time, matter, energy, stars, and planets that exist everywhere.'
        },
        {
          matchType: 'starts',
          answer: 'uranium',
          aliases: [],
          clue: 'A heavy, weakly radioactive metallic element mined from rock and used as energy fuel inside nuclear power plants.'
        },
        {
          matchType: 'starts',
          answer: 'ukulele',
          aliases: ['ukuleles'],
          clue: 'A small, bright-sounding four-stringed guitar-like instrument popularized in Hawaii and played by strumming or plucking.'
        },
        {
          matchType: 'starts',
          answer: 'understory',
          aliases: ['understorey'],
          clue: 'The shady middle layer of a tropical forest beneath the leafy treetop canopy, packed with ferns, vines, and tree frogs.'
        },
        {
          matchType: 'starts',
          answer: 'urbanization',
          aliases: ['urbanisation'],
          clue: 'The historical population shift in which growing numbers of people relocate from rural farms and villages into expanding cities.'
        },
        {
          matchType: 'starts',
          answer: 'unanimous',
          aliases: [],
          clue: 'An adjective describing a vote or group decision in which every single member agrees completely without one objection.'
        },
        {
          matchType: 'starts',
          answer: 'utopia',
          aliases: ['utopias'],
          clue: 'An imagined flawless society or ideal community where peace, justice, and harmony flourish without hardship.'
        },
        {
          matchType: 'starts',
          answer: 'umpire',
          aliases: ['umpires'],
          clue: 'The official judge in sports like baseball, cricket, or tennis who enforces the rules and calls plays fair or foul.'
        },
        {
          matchType: 'starts',
          answer: 'ultrasound',
          aliases: ['ultrasounds'],
          clue: 'High-frequency acoustic waves far above human hearing used by doctors to create safe medical pictures inside the body.'
        },
        {
          matchType: 'starts',
          answer: 'uruguay',
          aliases: [],
          clue: 'The coastal South American country tucked between Brazil and Argentina that hosted and won the very first football World Cup.'
        },
        {
          matchType: 'starts',
          answer: 'unicorn',
          aliases: ['unicorns'],
          clue: 'A mythical snow-white horse-like creature of medieval folklore sporting a single spiraled magical horn on its forehead.'
        },
        {
          matchType: 'starts',
          answer: 'urchin',
          aliases: ['sea urchin', 'sea urchins', 'urchins'],
          clue: 'A round, spiny marine invertebrate related to starfish that crawls slowly across rocky seabeds grazing on algae.'
        },
        {
          matchType: 'starts',
          answer: 'unison',
          aliases: [],
          clue: 'A musical performance in which every singer or instrument plays the exact same pitch together at the same instant.'
        },
        {
          matchType: 'starts',
          answer: 'updraft',
          aliases: ['updrafts', 'updraught', 'updraughts'],
          clue: 'A strong rising current of warm air that lifts soaring eagles, gliders, and towering storm clouds high into the sky.'
        },
        {
          matchType: 'starts',
          answer: 'ulna',
          aliases: ['ulnas'],
          clue: 'The longer of the two parallel forearm bones, running along the pinky-finger side from the elbow down to the wrist.'
        },
        {
          matchType: 'starts',
          answer: 'unicycle',
          aliases: ['unicycles'],
          clue: 'A one-wheeled pedal-powered vehicle ridden without handlebars by circus performers and balance athletes.'
        },
        {
          matchType: 'starts',
          answer: 'ultimatum',
          aliases: ['ultimatums'],
          clue: 'A stern final demand warning of serious consequences if its conditions are not accepted before a strict deadline.'
        },
        {
          matchType: 'starts',
          answer: 'urals',
          aliases: ['ural mountains', 'ural'],
          clue: 'The ancient mountain range running north to south across Russia that forms the natural geographic border between Europe and Asia.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'volcano',
          aliases: ['volcanoes', 'volcanos'],
          clue: 'An opening or conical mountain in Earth\'s crust through which molten rock, ash, and hot gases erupt from underground.'
        },
        {
          matchType: 'starts',
          answer: 'vertebrate',
          aliases: ['vertebrates'],
          clue: 'Any animal possessing an internal backbone or spinal column, spanning fish, amphibians, reptiles, birds, and mammals.'
        },
        {
          matchType: 'starts',
          answer: 'velocity',
          aliases: ['velocities'],
          clue: 'A scientific measurement describing both how fast an object travels and the exact direction in which it is moving.'
        },
        {
          matchType: 'starts',
          answer: 'vacuum',
          aliases: ['vacuums', 'vacua'],
          clue: 'A completely empty space containing virtually no air or matter at all, much like outer space between distant worlds.'
        },
        {
          matchType: 'starts',
          answer: 'viking',
          aliases: ['vikings'],
          clue: 'A seafaring Scandinavian explorer, trader, and raider who navigated sleek wooden longships across the North Atlantic.'
        },
        {
          matchType: 'starts',
          answer: 'venus',
          aliases: [],
          clue: 'The second planet from the Sun, wrapped in thick acidic clouds that trap intense heat and make it our hottest neighbor.'
        },
        {
          matchType: 'starts',
          answer: 'vein',
          aliases: ['veins'],
          clue: 'A blood vessel returning blood toward the heart, or a thin branching transport rib running across a green leaf.'
        },
        {
          matchType: 'starts',
          answer: 'vaccine',
          aliases: ['vaccines'],
          clue: 'A medical preparation that safely trains your immune system to spot and defeat a dangerous germ before it makes you ill.'
        },
        {
          matchType: 'starts',
          answer: 'vertex',
          aliases: ['vertices', 'vertexes'],
          clue: 'A sharp corner point in geometry where two sides of an angle or three edges of a solid figure meet.'
        },
        {
          matchType: 'starts',
          answer: 'valley',
          aliases: ['valleys'],
          clue: 'A low stretch of land nestled between hills or tall mountains, typically carved over ages by a river or ice sheet.'
        },
        {
          matchType: 'starts',
          answer: 'vapor',
          aliases: ['vapour', 'vapors', 'vapours'],
          clue: 'The invisible gaseous state of a substance that is normally liquid at room temperature, such as steam escaping a kettle.'
        },
        {
          matchType: 'starts',
          answer: 'valkyrie',
          aliases: ['valkyries'],
          clue: 'An armored warrior maiden of Norse myth who rode across battlefields choosing brave fallen heroes for Valhalla.'
        },
        {
          matchType: 'starts',
          answer: 'venom',
          aliases: ['venoms'],
          clue: 'A toxic chemical fluid injected through fangs, spines, or stingers by snakes, scorpions, or jellyfish to subdue prey.'
        },
        {
          matchType: 'starts',
          answer: 'volume',
          aliases: ['volumes'],
          clue: 'The total amount of three-dimensional space held inside a container or solid shape, or the loudness setting of a speaker.'
        },
        {
          matchType: 'starts',
          answer: 'violin',
          aliases: ['violins'],
          clue: 'The smallest and highest-pitched wooden string instrument in the orchestra, played tucked beneath the chin with a bow.'
        },
        {
          matchType: 'starts',
          answer: 'vibration',
          aliases: ['vibrations'],
          clue: 'A rapid back-and-forth quivering motion of guitar strings, vocal cords, or air particles that generates every sound we hear.'
        },
        {
          matchType: 'starts',
          answer: 'voltage',
          aliases: ['voltages'],
          clue: 'The electrical pressure pushing electric current forward through batteries, household wires, and electronic circuits.'
        },
        {
          matchType: 'starts',
          answer: 'vulture',
          aliases: ['vultures'],
          clue: 'A wide-winged, soaring scavenging bird with a featherless head that keeps ecosystems clean by feeding on carrion.'
        },
        {
          matchType: 'starts',
          answer: 'variable',
          aliases: ['variables'],
          clue: 'A letter symbol representing an unknown number in algebra, or a factor intentionally changed during a science experiment.'
        },
        {
          matchType: 'starts',
          answer: 'verdict',
          aliases: ['verdicts'],
          clue: 'The formal final judgment reached and announced by a jury or judge at the conclusion of a courtroom trial.'
        },
        {
          matchType: 'starts',
          answer: 'vitamin',
          aliases: ['vitamins'],
          clue: 'An essential organic micronutrient labeled with letters like A, C, and D that helps the human body grow and heal.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'watershed',
          aliases: ['watersheds'],
          clue: 'An entire region of hills and ridges where all falling rain and melting snow drain down into one shared river basin.'
        },
        {
          matchType: 'starts',
          answer: 'weathering',
          aliases: [],
          clue: 'The slow natural breakdown of solid rock right where it sits caused by frost, wind, rain, and creeping plant roots.'
        },
        {
          matchType: 'starts',
          answer: 'wetland',
          aliases: ['wetlands'],
          clue: 'A marshy, waterlogged habitat such as a swamp or bog that filters polluted runoff and shelters frogs, beavers, and herons.'
        },
        {
          matchType: 'starts',
          answer: 'wombat',
          aliases: ['wombats'],
          clue: 'A sturdy, burrowing Australian marsupial famous for digging deep tunnels and producing cube-shaped droppings.'
        },
        {
          matchType: 'starts',
          answer: 'wolverine',
          aliases: ['wolverines'],
          clue: 'A fierce, muscular northern forest cousin of the weasel renowned for astonishing strength despite its compact size.'
        },
        {
          matchType: 'starts',
          answer: 'walrus',
          aliases: ['walruses'],
          clue: 'A bulky, whiskered Arctic marine mammal armed with two long ivory tusks used to haul its body onto drifting sea ice.'
        },
        {
          matchType: 'starts',
          answer: 'watt',
          aliases: ['watts'],
          clue: 'The standard metric unit measuring electrical power, honoring the Scottish engineer who improved the steam engine.'
        },
        {
          matchType: 'starts',
          answer: 'woodwind',
          aliases: ['woodwinds'],
          clue: 'The orchestral instrument family including flutes, clarinets, oboes, and bassoons played by blowing air across an edge or reed.'
        },
        {
          matchType: 'starts',
          answer: 'watercolor',
          aliases: ['watercolour', 'watercolors', 'watercolours'],
          clue: 'A translucent painting medium using fine pigment cakes dissolved in clear liquid to brush luminous washes onto paper.'
        },
        {
          matchType: 'starts',
          answer: 'wedge',
          aliases: ['wedges'],
          clue: 'A simple machine shaped like two inclined planes joined back-to-back, used in axes, knives, and chisels to split material apart.'
        },
        {
          matchType: 'starts',
          answer: 'whirlpool',
          aliases: ['whirlpools'],
          clue: 'A rapidly spinning circular eddy of water that pulls floating objects inward toward a sunken center.'
        },
        {
          matchType: 'starts',
          answer: 'wilderness',
          aliases: ['wildernesses'],
          clue: 'An untouched natural landscape far from cities and paved roads where untamed ecosystems thrive free from development.'
        },
        {
          matchType: 'starts',
          answer: 'wingspan',
          aliases: ['wingspans'],
          clue: 'The full tip-to-tip horizontal measurement across the outstretched feathers of a soaring bird or the sides of an aircraft.'
        },
        {
          matchType: 'starts',
          answer: 'wool',
          aliases: [],
          clue: 'The warm, curly natural textile fiber sheared from sheep, alpacas, or goats and spun into cozy winter sweaters.'
        },
        {
          matchType: 'starts',
          answer: 'wrestling',
          aliases: [],
          clue: 'An ancient grappling combat sport from the original Greek Olympics where rivals strive to pin each other\'s shoulders to the mat.'
        },
        {
          matchType: 'starts',
          answer: 'wallaby',
          aliases: ['wallabies'],
          clue: 'An agile Australian marsupial closely resembling a smaller, more compact cousin of the red kangaroo.'
        },
        {
          matchType: 'starts',
          answer: 'waterfall',
          aliases: ['waterfalls'],
          clue: 'A dramatic cascade where a rushing river plunges steeply over a sheer rocky cliff into a misty pool below.'
        },
        {
          matchType: 'starts',
          answer: 'windmill',
          aliases: ['mills', 'windmills'],
          clue: 'A tall historic tower topped with rotating lattice sails turned by steady breezes to grind grain or pump groundwater.'
        },
        {
          matchType: 'starts',
          answer: 'weevil',
          aliases: ['weevils'],
          clue: 'A small plant-eating beetle easily recognized by its long, slender curved snout used for boring into acorns and grain.'
        },
        {
          matchType: 'starts',
          answer: 'willow',
          aliases: ['willows'],
          clue: 'A graceful riverside tree with long drooping branches and slender leaves whose bark originally inspired aspirin.'
        },
        {
          matchType: 'starts',
          answer: 'waltz',
          aliases: ['waltzes'],
          clue: 'A graceful swirling ballroom dance and classical musical piece moving to a flowing three-beat rhythm.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'xylophone',
          aliases: ['xylophones'],
          clue: 'A tuned percussion instrument made of graduated wooden bars struck with mallets to play bright melodies.'
        },
        {
          matchType: 'starts',
          answer: 'xylem',
          aliases: [],
          clue: 'The woody vascular plant tissue that transports water and dissolved minerals upward from the roots to the leaves.'
        },
        {
          matchType: 'contains',
          answer: 'exoskeleton',
          aliases: ['exoskeletons'],
          clue: 'The rigid, protective outer armor covering and supporting the bodies of insects, spiders, crabs, and lobsters.'
        },
        {
          matchType: 'contains',
          answer: 'equinox',
          aliases: ['equinoxes'],
          clue: 'Either of the two astronomical days in March and September when daylight and nighttime are nearly equal around the globe.'
        },
        {
          matchType: 'contains',
          answer: 'vortex',
          aliases: ['vortexes', 'vortices'],
          clue: 'A powerful spiraling mass of swirling air or liquid, such as a draining whirlpool or a tornado funnel.'
        },
        {
          matchType: 'contains',
          answer: 'galaxy',
          aliases: ['galaxies'],
          clue: 'A vast rotating cosmic island of billions of stars, nebulae, and dark matter bound together by gravity, like our Milky Way.'
        },
        {
          matchType: 'contains',
          answer: 'oxygen',
          aliases: [],
          clue: 'The vital invisible gas making up about one-fifth of Earth\'s air that humans and animals must breathe to survive.'
        },
        {
          matchType: 'contains',
          answer: 'convex',
          aliases: [],
          clue: 'An optical and geometric adjective describing a surface that bulges outward like the outside of a sphere or magnifying lens.'
        },
        {
          matchType: 'contains',
          answer: 'expedition',
          aliases: ['expeditions'],
          clue: 'A carefully organized journey undertaken by scientists or explorers to study remote mountains, polar ice, or uncharted seas.'
        },
        {
          matchType: 'contains',
          answer: 'excavation',
          aliases: ['excavations'],
          clue: 'The methodical digging and sifting of earth layers at an archaeological site to uncover buried ruins, pottery, or fossils.'
        },
        {
          matchType: 'contains',
          answer: 'reflex',
          aliases: ['reflexes'],
          clue: 'An automatic, split-second body reaction performed without conscious thought, like blinking or pulling a hand from a hot stove.'
        },
        {
          matchType: 'contains',
          answer: 'syntax',
          aliases: [],
          clue: 'The strict set of structural rules in grammar or computer coding that determines how words and commands must be ordered.'
        },
        {
          matchType: 'contains',
          answer: 'prefix',
          aliases: ['prefixes'],
          clue: 'A short group of letters added to the beginning of a root word to alter its meaning, like re in replay.'
        },
        {
          matchType: 'contains',
          answer: 'suffix',
          aliases: ['suffixes'],
          clue: 'A short group of letters attached to the end of a base word to change its meaning or form, like ful in joyful.'
        },
        {
          matchType: 'contains',
          answer: 'apex',
          aliases: ['apexes', 'apices'],
          clue: 'The very highest pointed peak of a triangle, a mountain summit, or the top hunter of an entire food chain.'
        },
        {
          matchType: 'contains',
          answer: 'paradox',
          aliases: ['paradoxes'],
          clue: 'A mind-bending statement or situation that appears to contradict itself yet reveals a surprising deeper truth.'
        },
        {
          matchType: 'contains',
          answer: 'phoenix',
          aliases: ['phoenixes'],
          clue: 'The legendary scarlet-and-gold firebird of ancient mythology that bursts into flames and rises reborn from its own ashes.'
        },
        {
          matchType: 'contains',
          answer: 'sphinx',
          aliases: ['sphinxes'],
          clue: 'A mythical stone guardian with the body of a crouching lion and the head of a human, famous in Egypt and Greek riddles.'
        },
        {
          matchType: 'contains',
          answer: 'hexagon',
          aliases: ['hexagons'],
          clue: 'A flat six-sided polygon naturally engineered by honeybees for honeycomb cells and seen in symmetrical snowflakes.'
        },
        {
          matchType: 'contains',
          answer: 'pixel',
          aliases: ['pixels'],
          clue: 'The tiniest individual square dot of light combining with millions of neighbors to display pictures on a digital screen.'
        },
        {
          matchType: 'contains',
          answer: 'saxophone',
          aliases: ['sax', 'saxophones'],
          clue: 'A gleaming curved brass woodwind instrument fitted with a single reed, beloved in jazz bands and marching ensembles.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yak',
          aliases: ['yaks'],
          clue: 'A shaggy, long-haired wild ox adapted to the thin, freezing mountain air of Tibet and the Himalayas.'
        },
        {
          matchType: 'starts',
          answer: 'yarn',
          aliases: ['yarns'],
          clue: 'A continuous spun strand of wool, cotton, or acrylic fiber used for knitting sweaters or weaving fabric.'
        },
        {
          matchType: 'starts',
          answer: 'yeast',
          aliases: ['yeasts'],
          clue: 'A microscopic single-celled fungus that feeds on sugars and releases gas bubbles, making bread dough puff up and rise.'
        },
        {
          matchType: 'starts',
          answer: 'yellowstone',
          aliases: ['yellowstone national park'],
          clue: 'The world\'s first national park, spanning Wyoming and neighboring states, famous for Old Faithful and colorful hot springs.'
        },
        {
          matchType: 'starts',
          answer: 'yew',
          aliases: ['yews'],
          clue: 'A slow-growing evergreen tree with bright red berry-like cups whose springy timber was prized for medieval English longbows.'
        },
        {
          matchType: 'starts',
          answer: 'yield',
          aliases: [],
          clue: 'The downward-pointing triangular road sign instructing drivers to slow down and let oncoming traffic pass first.'
        },
        {
          matchType: 'starts',
          answer: 'yodel',
          aliases: ['yodeling', 'yodelling'],
          clue: 'A traditional Alpine singing technique that leaps rapidly back and forth between low chest notes and high falsetto notes.'
        },
        {
          matchType: 'starts',
          answer: 'yoga',
          aliases: [],
          clue: 'An ancient physical and mental discipline from India blending balance postures, deep stretching, and steady breathing.'
        },
        {
          matchType: 'starts',
          answer: 'yolk',
          aliases: ['yolks'],
          clue: 'The rich golden sphere inside a bird\'s egg packed with nutrients to nourish a developing embryo.'
        },
        {
          matchType: 'starts',
          answer: 'yosemite',
          aliases: ['yosemite national park'],
          clue: 'A majestic glacier-carved granite valley in California celebrated for towering Half Dome, waterfalls, and giant sequoias.'
        },
        {
          matchType: 'starts',
          answer: 'yucca',
          aliases: ['yuccas'],
          clue: 'A tough desert plant with stiff, sword-shaped spiky leaves and tall stalks of creamy white bell-shaped blossoms.'
        },
        {
          matchType: 'starts',
          answer: 'yukon',
          aliases: ['yukon territory', 'yukon river'],
          clue: 'The rugged northwestern territory of Canada and its mighty river, world-famous for the Klondike Gold Rush.'
        },
        {
          matchType: 'starts',
          answer: 'yurt',
          aliases: ['yurts'],
          clue: 'A sturdy round portable dwelling built of collapsible wooden lattice and thick felt used by Central Asian nomads.'
        },
        {
          matchType: 'starts',
          answer: 'yacht',
          aliases: ['yachts'],
          clue: 'A sleek sailing or motor-powered pleasure vessel engineered for ocean racing or long coastal voyages.'
        },
        {
          matchType: 'starts',
          answer: 'yangtze',
          aliases: ['yangtze river'],
          clue: 'The longest river in all of Asia, winding across China from the Tibetan Plateau out to the East China Sea.'
        },
        {
          matchType: 'starts',
          answer: 'yucatan',
          aliases: ['yucatan peninsula'],
          clue: 'The jungle-covered Mexican peninsula dotted with natural limestone sinkholes and towering ancient Mayan pyramids.'
        },
        {
          matchType: 'contains',
          answer: 'canyon',
          aliases: ['canyons'],
          clue: 'A vast, deep steep-walled chasm carved through layered rock over millions of years by a rushing river.'
        },
        {
          matchType: 'contains',
          answer: 'pyramid',
          aliases: ['pyramids'],
          clue: 'A monumental ancient stone tomb with four triangular limestone faces sloping upward to meet at a single point.'
        },
        {
          matchType: 'contains',
          answer: 'symphony',
          aliases: ['symphonies'],
          clue: 'A grand, multi-movement musical composition written to be performed by a full concert orchestra.'
        },
        {
          matchType: 'contains',
          answer: 'mythology',
          aliases: ['mythologies'],
          clue: 'The rich treasury of traditional stories explaining the gods, monsters, heroes, and origins of an ancient culture.'
        },
        {
          matchType: 'contains',
          answer: 'polygon',
          aliases: ['polygons'],
          clue: 'Any closed flat geometric figure formed exclusively by three or more straight line segments connected end to end.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zeus',
          aliases: [],
          clue: 'The supreme king of the ancient Greek gods who ruled from Mount Olympus and commanded thunderbolts.'
        },
        {
          matchType: 'starts',
          answer: 'zenith',
          aliases: ['zeniths'],
          clue: 'The imaginary point on the celestial dome located directly straight overhead above an observer\'s head.'
        },
        {
          matchType: 'starts',
          answer: 'ziggurat',
          aliases: ['ziggurats'],
          clue: 'A towering, stepped mud-brick temple platform built in ancient Mesopotamian cities such as Ur and Babylon.'
        },
        {
          matchType: 'starts',
          answer: 'zoology',
          aliases: [],
          clue: 'The branch of biology devoted to studying animal species, their anatomy, habitats, and wild behavior.'
        },
        {
          matchType: 'starts',
          answer: 'zinc',
          aliases: [],
          clue: 'A bluish-white metallic element used to coat steel against rust, build batteries, and mix with copper to form brass.'
        },
        {
          matchType: 'starts',
          answer: 'zephyr',
          aliases: ['zephyrs'],
          clue: 'A poetic word for a soft, gentle, pleasant breeze blowing mildly from the west.'
        },
        {
          matchType: 'starts',
          answer: 'zodiac',
          aliases: [],
          clue: 'The belt of twelve famous star constellations tracing the Sun\'s apparent yearly path across the night sky.'
        },
        {
          matchType: 'starts',
          answer: 'zero',
          aliases: ['zeros', 'zeroes'],
          clue: 'The integer symbolizing nothingness, whose invention as a mathematical placeholder transformed arithmetic and computing.'
        },
        {
          matchType: 'starts',
          answer: 'zebra',
          aliases: ['zebras'],
          clue: 'A wild African cousin of the horse wearing bold black-and-white stripes unique to every single individual.'
        },
        {
          matchType: 'starts',
          answer: 'zeppelin',
          aliases: ['zeppelins'],
          clue: 'A giant cigar-shaped rigid airship built with an aluminum skeleton and filled with lighter-than-air lifting gas.'
        },
        {
          matchType: 'starts',
          answer: 'zither',
          aliases: ['zithers'],
          clue: 'A flat wooden string instrument resting on a table or lap whose dozens of stretched strings are plucked by hand.'
        },
        {
          matchType: 'starts',
          answer: 'zucchini',
          aliases: ['zucchinis', 'courgette', 'courgettes'],
          clue: 'An elongated, tender green summer squash grown widely in backyard gardens and sliced into stir-fries or grated into sweet bread.'
        },
        {
          matchType: 'starts',
          answer: 'zygote',
          aliases: ['zygotes'],
          clue: 'The single fertilized cell formed the instant two reproductive cells unite to begin developing into a new living organism.'
        },
        {
          matchType: 'starts',
          answer: 'zigzag',
          aliases: ['zigzags'],
          clue: 'A sharp jagged pattern alternating briskly left and right in steep angles, much like a forked lightning bolt.'
        },
        {
          matchType: 'starts',
          answer: 'zambia',
          aliases: [],
          clue: 'The landlocked southern African nation renowned for its rich copper mines and for sharing the thundering Victoria Falls along its border.'
        },
        {
          matchType: 'contains',
          answer: 'aztec',
          aliases: ['aztecs'],
          clue: 'The mighty ancient Mexican empire that engineered floating island gardens around its grand lake capital Tenochtitlan.'
        },
        {
          matchType: 'contains',
          answer: 'horizon',
          aliases: ['horizons'],
          clue: 'The distant apparent line encircling your view where Earth\'s surface or the ocean seems to meet the sky.'
        },
        {
          matchType: 'contains',
          answer: 'ozone',
          aliases: ['ozone layer'],
          clue: 'A protective three-atom oxygen gas high in the upper atmosphere that shields living creatures from harsh solar rays.'
        },
        {
          matchType: 'contains',
          answer: 'trapezoid',
          aliases: ['trapezoids', 'trapezium', 'trapeziums'],
          clue: 'A flat four-sided polygon featuring at least one pair of opposite sides that run parallel to each other.'
        },
        {
          matchType: 'contains',
          answer: 'blizzard',
          aliases: ['blizzards'],
          clue: 'A fierce winter snowstorm packing subfreezing temperatures, heavy drifting snow, and blinding gale-force winds.'
        },
        {
          matchType: 'contains',
          answer: 'enzyme',
          aliases: ['enzymes'],
          clue: 'A specialized protein molecule inside living cells that speeds up essential chemical reactions like breaking down food.'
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
