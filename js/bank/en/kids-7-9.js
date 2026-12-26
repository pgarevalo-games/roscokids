(function (global) {
  'use strict';

  const BANK_DATA = {
    '7-9': {
      A: [
        {
          matchType: 'starts',
          answer: 'astronaut',
          aliases: ['cosmonaut'],
          clue: 'A trained person who travels into outer space aboard a rocket or spacecraft.'
        },
        {
          matchType: 'starts',
          answer: 'anchor',
          aliases: [],
          clue: 'A heavy iron hook dropped from a ship to the seabed to keep the vessel from drifting away.'
        },
        {
          matchType: 'starts',
          answer: 'asteroid',
          aliases: [],
          clue: 'A giant chunk of space rock orbiting the Sun, much smaller than a planet.'
        },
        {
          matchType: 'starts',
          answer: 'avalanche',
          aliases: [],
          clue: 'A massive wall of snow and ice roaring suddenly down the side of a mountain.'
        },
        {
          matchType: 'starts',
          answer: 'armor',
          aliases: ['armour'],
          clue: 'A protective suit of shiny metal plates worn by medieval knights in battle.'
        },
        {
          matchType: 'starts',
          answer: 'archery',
          aliases: [],
          clue: 'The sport and skill of shooting arrows from a curved bow at a round target.'
        },
        {
          matchType: 'starts',
          answer: 'alligator',
          aliases: ['gator'],
          clue: 'A large scaly reptile with a broad rounded snout that lives in warm swamps and rivers.'
        },
        {
          matchType: 'starts',
          answer: 'atlas',
          aliases: [],
          clue: 'A bound book packed with maps showing countries, oceans, and mountains around the world.'
        },
        {
          matchType: 'starts',
          answer: 'autumn',
          aliases: ['fall'],
          clue: 'The crisp season between summer and winter when tree leaves turn orange, red, and gold.'
        },
        {
          matchType: 'starts',
          answer: 'accordion',
          aliases: [],
          clue: 'A portable musical instrument played by squeezing pleated bellows while pressing keys and buttons.'
        },
        {
          matchType: 'starts',
          answer: 'antenna',
          aliases: ['antennae'],
          clue: 'One of the slender feelers on an insect\'s head used to smell and sense its surroundings.'
        },
        {
          matchType: 'starts',
          answer: 'amphibian',
          aliases: [],
          clue: 'A cold-blooded creature like a frog or salamander that begins life in water and later lives on land.'
        },
        {
          matchType: 'starts',
          answer: 'archaeologist',
          aliases: ['archeologist'],
          clue: 'A scientist who carefully digs up ancient ruins, pottery, and tools to learn about people of the past.'
        },
        {
          matchType: 'starts',
          answer: 'acorn',
          aliases: [],
          clue: 'The smooth oval nut wearing a bumpy little cap that drops from an oak tree.'
        },
        {
          matchType: 'starts',
          answer: 'airplane',
          aliases: ['aeroplane', 'plane'],
          clue: 'A powered flying vehicle with fixed wings that carries travelers high across the sky.'
        },
        {
          matchType: 'starts',
          answer: 'albatross',
          aliases: [],
          clue: 'A huge white ocean bird with the widest wingspan of any living flyer.'
        },
        {
          matchType: 'starts',
          answer: 'alphabet',
          aliases: [],
          clue: 'The complete ordered set of twenty-six letters used to write words in English.'
        },
        {
          matchType: 'starts',
          answer: 'antarctica',
          aliases: [],
          clue: 'The freezing, ice-covered continent at the bottom of the globe where penguins live.'
        },
        {
          matchType: 'starts',
          answer: 'apron',
          aliases: [],
          clue: 'A protective cloth tied around your waist to keep flour and paint off your clothes.'
        },
        {
          matchType: 'starts',
          answer: 'arithmetic',
          aliases: [],
          clue: 'The branch of math that deals with adding, subtracting, multiplying, and dividing numbers.'
        },
        {
          matchType: 'starts',
          answer: 'atmosphere',
          aliases: [],
          clue: 'The blanket of air and gases wrapping around Earth that protects us and creates weather.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'binoculars',
          aliases: [],
          clue: 'Two joined magnifying lenses held up to your eyes to spot distant birds or ships.'
        },
        {
          matchType: 'starts',
          answer: 'boomerang',
          aliases: [],
          clue: 'A curved wooden throwing tool from Australia designed to spin through the air and curve back.'
        },
        {
          matchType: 'starts',
          answer: 'battery',
          aliases: [],
          clue: 'A compact power pack that stores chemical energy to run toys, remotes, and flashlights.'
        },
        {
          matchType: 'starts',
          answer: 'badminton',
          aliases: [],
          clue: 'A fast court sport where players use lightweight rackets to hit a feathered shuttlecock over a net.'
        },
        {
          matchType: 'starts',
          answer: 'banjo',
          aliases: [],
          clue: 'A lively stringed folk instrument with a long neck and a round drum-like body.'
        },
        {
          matchType: 'starts',
          answer: 'beaver',
          aliases: [],
          clue: 'A busy furry rodent with a flat paddle tail and sharp teeth that builds wooden dams across streams.'
        },
        {
          matchType: 'starts',
          answer: 'blueprint',
          aliases: [],
          clue: 'A detailed architectural plan showing builders the exact layout and measurements of a new building.'
        },
        {
          matchType: 'starts',
          answer: 'broccoli',
          aliases: [],
          clue: 'A crunchy green vegetable shaped like a tiny tree with tightly packed flower buds on top.'
        },
        {
          matchType: 'starts',
          answer: 'biography',
          aliases: [],
          clue: 'A true book written by an author telling the life story of another real person.'
        },
        {
          matchType: 'starts',
          answer: 'bicycle',
          aliases: ['bike'],
          clue: 'A two-wheeled ride powered by pushing pedals with your feet and steering with handlebars.'
        },
        {
          matchType: 'starts',
          answer: 'basketball',
          aliases: [],
          clue: 'A court sport where two teams dribble and shoot an orange sphere through a high netted hoop.'
        },
        {
          matchType: 'starts',
          answer: 'butterfly',
          aliases: [],
          clue: 'A colorful winged insect that begins its life as a crawling caterpillar inside a chrysalis.'
        },
        {
          matchType: 'starts',
          answer: 'bridge',
          aliases: [],
          clue: 'A sturdy structure built across a river, road, or canyon so people and cars can cross safely.'
        },
        {
          matchType: 'starts',
          answer: 'burrow',
          aliases: [],
          clue: 'An underground tunnel dug by a rabbit, fox, or badger to use as a cozy shelter.'
        },
        {
          matchType: 'starts',
          answer: 'bagpipes',
          aliases: ['bagpipe'],
          clue: 'A traditional Scottish wind instrument with an inflated tartan pouch and wooden tubes that drone loudly.'
        },
        {
          matchType: 'starts',
          answer: 'bamboo',
          aliases: [],
          clue: 'A tall, fast-growing hollow grass that giant pandas love to munch all day.'
        },
        {
          matchType: 'starts',
          answer: 'bison',
          aliases: ['buffalo'],
          clue: 'A massive shaggy wild ox with short curved horns that roams the North American plains.'
        },
        {
          matchType: 'starts',
          answer: 'ballet',
          aliases: [],
          clue: 'A graceful style of theatrical dancing performed on tiptoes to classical orchestral music.'
        },
        {
          matchType: 'starts',
          answer: 'beetle',
          aliases: [],
          clue: 'An insect protected by a shiny hard shell covering its delicate folded wings.'
        },
        {
          matchType: 'starts',
          answer: 'boulder',
          aliases: [],
          clue: 'A huge, heavy, rounded rock far too big for a person to lift.'
        },
        {
          matchType: 'starts',
          answer: 'barometer',
          aliases: [],
          clue: 'A weather instrument that measures air pressure to help predict coming storms or sunny skies.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'compass',
          aliases: [],
          clue: 'A navigation gadget with a magnetized needle that always points toward magnetic north.'
        },
        {
          matchType: 'starts',
          answer: 'castle',
          aliases: [],
          clue: 'A grand stone fortress with tall towers and thick walls where medieval kings and queens lived.'
        },
        {
          matchType: 'starts',
          answer: 'comet',
          aliases: [],
          clue: 'An icy space traveler that grows a glowing tail of gas and dust as it nears the Sun.'
        },
        {
          matchType: 'starts',
          answer: 'chameleon',
          aliases: [],
          clue: 'A slow-moving tree lizard famous for changing skin color and swiveling its eyes independently.'
        },
        {
          matchType: 'starts',
          answer: 'canyon',
          aliases: [],
          clue: 'A deep, narrow gorge with steep rocky cliffs carved over millions of years by a rushing river.'
        },
        {
          matchType: 'starts',
          answer: 'constellation',
          aliases: [],
          clue: 'A group of stars in the night sky that forms an imaginary pattern like Orion or the Big Dipper.'
        },
        {
          matchType: 'starts',
          answer: 'caterpillar',
          aliases: [],
          clue: 'A wiggly, many-legged larva that munches leaves before transforming into a moth or butterfly.'
        },
        {
          matchType: 'starts',
          answer: 'cello',
          aliases: [],
          clue: 'A large wooden stringed instrument rested upright between the knees and played with a bow.'
        },
        {
          matchType: 'starts',
          answer: 'catapult',
          aliases: [],
          clue: 'An ancient wooden siege machine that used a giant springing arm to hurl heavy stones at walls.'
        },
        {
          matchType: 'starts',
          answer: 'continent',
          aliases: [],
          clue: 'One of Earth\'s seven giant landmasses, such as Africa, Asia, or South America.'
        },
        {
          matchType: 'starts',
          answer: 'camouflage',
          aliases: [],
          clue: 'Colors and patterns that help an animal blend into its surroundings to hide from predators.'
        },
        {
          matchType: 'starts',
          answer: 'calculator',
          aliases: [],
          clue: 'A pocket electronic device with number keys that quickly solves math problems.'
        },
        {
          matchType: 'starts',
          answer: 'carnivore',
          aliases: [],
          clue: 'A meat-eating animal, such as a lion, shark, or wolf, that hunts other creatures for food.'
        },
        {
          matchType: 'starts',
          answer: 'crocodile',
          aliases: ['croc'],
          clue: 'A fierce long-snouted reptile with visible lower teeth when its mouth is shut that lurks in tropical rivers.'
        },
        {
          matchType: 'starts',
          answer: 'cactus',
          aliases: [],
          clue: 'A prickly desert plant with sharp spines that stores rainwater inside its thick green stem.'
        },
        {
          matchType: 'starts',
          answer: 'cricket',
          aliases: [],
          clue: 'A small hopping insect that makes musical chirping sounds at night by rubbing its wings together.'
        },
        {
          matchType: 'starts',
          answer: 'crystal',
          aliases: [],
          clue: 'A sparkling solid mineral whose atoms naturally form neat flat faces and sharp geometric points.'
        },
        {
          matchType: 'starts',
          answer: 'color',
          aliases: ['colour'],
          clue: 'A bright visual shade like red, blue, or emerald that we see when light bounces off an object.'
        },
        {
          matchType: 'starts',
          answer: 'calendar',
          aliases: [],
          clue: 'A chart or booklet showing all twelve months, weeks, and special days of the year.'
        },
        {
          matchType: 'starts',
          answer: 'cheetah',
          aliases: [],
          clue: 'A slender spotted wild cat from Africa that is the fastest land sprinter on Earth.'
        },
        {
          matchType: 'starts',
          answer: 'coral',
          aliases: [],
          clue: 'Colorful rock-like underwater reefs built by millions of tiny marine creatures in warm seas.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'dinosaur',
          aliases: ['dino'],
          clue: 'A prehistoric reptile that roamed Earth millions of years ago, ranging from tiny hunters to towering giants.'
        },
        {
          matchType: 'starts',
          answer: 'dolphin',
          aliases: [],
          clue: 'A smart, playful ocean mammal that leaps above the waves and communicates with clicks and whistles.'
        },
        {
          matchType: 'starts',
          answer: 'desert',
          aliases: [],
          clue: 'A vast, sun-baked region of sand or rock that receives very little rainfall all year.'
        },
        {
          matchType: 'starts',
          answer: 'dragon',
          aliases: [],
          clue: 'A legendary winged fire-breathing reptile that guards glittering treasure in fairy tales.'
        },
        {
          matchType: 'starts',
          answer: 'diamond',
          aliases: [],
          clue: 'A clear sparkling gemstone that is the hardest natural mineral on Earth.'
        },
        {
          matchType: 'starts',
          answer: 'drawbridge',
          aliases: [],
          clue: 'A heavy hinged wooden castle gate lowered over a moat and raised with chains to block intruders.'
        },
        {
          matchType: 'starts',
          answer: 'drought',
          aliases: [],
          clue: 'A long dry spell with no rain that makes rivers shrink and farmland crack.'
        },
        {
          matchType: 'starts',
          answer: 'drum',
          aliases: ['drums'],
          clue: 'A round percussion instrument with a stretched head beaten with wooden sticks or hands to keep rhythm.'
        },
        {
          matchType: 'starts',
          answer: 'dictionary',
          aliases: [],
          clue: 'A thick reference book listing words in alphabetical order along with their meanings and spellings.'
        },
        {
          matchType: 'starts',
          answer: 'detective',
          aliases: [],
          clue: 'A clever investigator who follows clues and interviews witnesses to solve tricky mysteries.'
        },
        {
          matchType: 'starts',
          answer: 'dragonfly',
          aliases: [],
          clue: 'A swift pond insect with a long shimmering body and two pairs of transparent wings.'
        },
        {
          matchType: 'starts',
          answer: 'dungeon',
          aliases: [],
          clue: 'A dark underground stone prison cell hidden deep beneath an old castle.'
        },
        {
          matchType: 'starts',
          answer: 'domino',
          aliases: ['dominoes'],
          clue: 'A flat rectangular game tile marked with white dots that can be matched or lined up to topple in a chain.'
        },
        {
          matchType: 'starts',
          answer: 'daffodil',
          aliases: [],
          clue: 'A cheerful spring flower with bright yellow petals surrounding a trumpet-shaped center.'
        },
        {
          matchType: 'starts',
          answer: 'dune',
          aliases: ['sand dune'],
          clue: 'A smooth hill of loose sand piled up and sculpted by blowing wind in a desert or on a beach.'
        },
        {
          matchType: 'starts',
          answer: 'diary',
          aliases: [],
          clue: 'A private notebook, sometimes with a tiny lock, where you write down daily thoughts and secrets.'
        },
        {
          matchType: 'starts',
          answer: 'dandelion',
          aliases: [],
          clue: 'A bright yellow lawn weed that turns into a fluffy white ball of floating seeds when you blow on it.'
        },
        {
          matchType: 'starts',
          answer: 'donut',
          aliases: ['doughnut'],
          clue: 'A sweet fried ring of dough often topped with colorful glaze and sprinkles.'
        },
        {
          matchType: 'starts',
          answer: 'dwarf',
          aliases: [],
          clue: 'A short bearded character in fairy tales famous for mining glittering gems underground.'
        },
        {
          matchType: 'starts',
          answer: 'dew',
          aliases: ['dewdrop', 'dewdrops'],
          clue: 'Tiny sparkling droplets of moisture that form on cool blades of grass early in the morning.'
        },
        {
          matchType: 'starts',
          answer: 'dam',
          aliases: [],
          clue: 'A thick barrier built across a river to hold back flowing water and create a lake or electric power.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'eclipse',
          aliases: [],
          clue: 'A dramatic sky event when the Moon moves right in front of the Sun or passes into Earth\'s shadow.'
        },
        {
          matchType: 'starts',
          answer: 'elephant',
          aliases: [],
          clue: 'The largest land mammal on Earth, famous for its long grabbing trunk and ivory tusks.'
        },
        {
          matchType: 'starts',
          answer: 'electricity',
          aliases: [],
          clue: 'A form of energy flowing through wires that powers lights, computers, and refrigerators.'
        },
        {
          matchType: 'starts',
          answer: 'elevator',
          aliases: ['lift'],
          clue: 'A moving cabin inside a tall building that carries people smoothly up and down between floors.'
        },
        {
          matchType: 'starts',
          answer: 'emerald',
          aliases: [],
          clue: 'A precious sparkling gemstone prized for its deep, rich green shade.'
        },
        {
          matchType: 'starts',
          answer: 'eagle',
          aliases: [],
          clue: 'A powerful bird of prey with sharp vision and hooked talons that soars high above mountains.'
        },
        {
          matchType: 'starts',
          answer: 'echo',
          aliases: [],
          clue: 'A repeated sound that bounces back to your ears off a cave wall or distant canyon cliff.'
        },
        {
          matchType: 'starts',
          answer: 'encyclopedia',
          aliases: ['encyclopaedia'],
          clue: 'A huge reference work filled with articles and facts covering almost every topic of human knowledge.'
        },
        {
          matchType: 'starts',
          answer: 'ecosystem',
          aliases: [],
          clue: 'A community of living plants, animals, and their environment all depending on one another.'
        },
        {
          matchType: 'starts',
          answer: 'envelope',
          aliases: [],
          clue: 'A folded paper sleeve sealed with a flap used to hold a letter before mailing it.'
        },
        {
          matchType: 'starts',
          answer: 'engine',
          aliases: ['motor'],
          clue: 'The mechanical heart of a car, train, or jet that burns fuel or uses power to make it move.'
        },
        {
          matchType: 'starts',
          answer: 'eraser',
          aliases: ['rubber'],
          clue: 'A small soft school tool rubbed across paper to wipe away pencil mistakes.'
        },
        {
          matchType: 'starts',
          answer: 'elf',
          aliases: [],
          clue: 'A small magical creature with pointed ears from fairy tales and winter holiday stories.'
        },
        {
          matchType: 'starts',
          answer: 'evaporation',
          aliases: [],
          clue: 'The science process in which warm sunshine turns liquid puddles into invisible gas rising into the air.'
        },
        {
          matchType: 'starts',
          answer: 'emperor',
          aliases: [],
          clue: 'A supreme royal ruler who governs a vast group of conquered territories or nations.'
        },
        {
          matchType: 'starts',
          answer: 'escalator',
          aliases: [],
          clue: 'A continuously moving staircase in a mall or airport that carries riders up or down automatically.'
        },
        {
          matchType: 'starts',
          answer: 'earthworm',
          aliases: ['worm'],
          clue: 'A soft, wiggly pink creature that tunnels through damp garden soil and keeps dirt healthy.'
        },
        {
          matchType: 'starts',
          answer: 'eyebrow',
          aliases: [],
          clue: 'The curved strip of short hair across your forehead just above your eyelashes.'
        },
        {
          matchType: 'starts',
          answer: 'eel',
          aliases: [],
          clue: 'A long, slippery, snake-shaped fish that hides among ocean rocks and coral reefs.'
        },
        {
          matchType: 'starts',
          answer: 'evergreen',
          aliases: [],
          clue: 'A tree such as a pine or fir that keeps its leafy needles fresh all year long.'
        },
        {
          matchType: 'starts',
          answer: 'emu',
          aliases: [],
          clue: 'A tall, fast-running flightless bird from Australia with shaggy brown feathers.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'fossil',
          aliases: [],
          clue: 'The hardened remains or footprint of an ancient plant or dinosaur preserved inside stone.'
        },
        {
          matchType: 'starts',
          answer: 'flashlight',
          aliases: ['torch'],
          clue: 'A handheld battery-powered lamp you click on to shine a bright beam in the dark.'
        },
        {
          matchType: 'starts',
          answer: 'flamingo',
          aliases: [],
          clue: 'A tall pink wading bird famous for balancing calmly on one skinny leg in shallow lagoons.'
        },
        {
          matchType: 'starts',
          answer: 'flute',
          aliases: [],
          clue: 'A slender silver wind instrument held sideways and played by blowing across a small hole.'
        },
        {
          matchType: 'starts',
          answer: 'fraction',
          aliases: [],
          clue: 'A math number written with a top and bottom figure to show equal parts of a whole, like half a pizza.'
        },
        {
          matchType: 'starts',
          answer: 'forest',
          aliases: ['woods'],
          clue: 'A vast stretch of land thickly covered with towering trees, leafy bushes, and wild animals.'
        },
        {
          matchType: 'starts',
          answer: 'firefly',
          aliases: ['lightning bug'],
          clue: 'A summer beetle whose tail blinks with a warm yellow glow as it drifts through evening meadows.'
        },
        {
          matchType: 'starts',
          answer: 'fountain',
          aliases: [],
          clue: 'A decorative stone basin in a park or plaza that shoots sparkling streams of water into the air.'
        },
        {
          matchType: 'starts',
          answer: 'frost',
          aliases: [],
          clue: 'A thin sparkling layer of white ice crystals covering windows and grass on a freezing morning.'
        },
        {
          matchType: 'starts',
          answer: 'fortress',
          aliases: [],
          clue: 'A heavily guarded stronghold with thick stone walls built to protect soldiers and townspeople.'
        },
        {
          matchType: 'starts',
          answer: 'fireworks',
          aliases: ['firework'],
          clue: 'Colorful explosive rockets launched into the night sky to burst into glittering showers during celebrations.'
        },
        {
          matchType: 'starts',
          answer: 'feather',
          aliases: [],
          clue: 'One of the light, soft plumes growing on a bird\'s skin that keeps it warm and helps it fly.'
        },
        {
          matchType: 'starts',
          answer: 'falcon',
          aliases: [],
          clue: 'A sleek hunting bird with pointed wings that can dive through the sky faster than any other animal.'
        },
        {
          matchType: 'starts',
          answer: 'fairy',
          aliases: [],
          clue: 'A tiny magical winged being in folklore who grants wishes and sprinkles sparkling dust.'
        },
        {
          matchType: 'starts',
          answer: 'friction',
          aliases: [],
          clue: 'The invisible rubbing force between two touching surfaces that slows down a sliding sled or heats up your palms.'
        },
        {
          matchType: 'starts',
          answer: 'fencing',
          aliases: [],
          clue: 'An Olympic sport where two masked athletes duel using thin blunted swords to score touches.'
        },
        {
          matchType: 'starts',
          answer: 'ferry',
          aliases: [],
          clue: 'A wide flat-decked boat that carries passengers, bikes, and cars back and forth across a river or bay.'
        },
        {
          matchType: 'starts',
          answer: 'fern',
          aliases: [],
          clue: 'A leafy green woodland plant with delicate feathery fronds that grows without flowers or seeds.'
        },
        {
          matchType: 'starts',
          answer: 'fog',
          aliases: [],
          clue: 'A thick gray cloud hanging right down near the ground that makes roads and harbors hard to see.'
        },
        {
          matchType: 'starts',
          answer: 'fingerprint',
          aliases: [],
          clue: 'The unique swirling ridge pattern on the tip of your thumb or digit used by detectives to identify people.'
        },
        {
          matchType: 'starts',
          answer: 'flavor',
          aliases: ['flavour'],
          clue: 'The distinct taste of a food or scoop of ice cream, such as strawberry, chocolate, or mint.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gravity',
          aliases: [],
          clue: 'The invisible pulling force that keeps our feet on the ground and holds planets in orbit around the Sun.'
        },
        {
          matchType: 'starts',
          answer: 'glacier',
          aliases: [],
          clue: 'A colossal, slow-moving river of packed snow and solid ice sliding down cold mountain valleys.'
        },
        {
          matchType: 'starts',
          answer: 'guitar',
          aliases: [],
          clue: 'A popular six-stringed wooden musical instrument played by strumming or plucking across its body.'
        },
        {
          matchType: 'starts',
          answer: 'giraffe',
          aliases: [],
          clue: 'The tallest animal on land, using its extraordinarily long spotted neck to nibble high acacia leaves.'
        },
        {
          matchType: 'starts',
          answer: 'globe',
          aliases: [],
          clue: 'A round spinning model of planet Earth showing every continent and ocean in miniature.'
        },
        {
          matchType: 'starts',
          answer: 'geyser',
          aliases: [],
          clue: 'A natural hot spring that erupts periodically, blasting a tall column of boiling water and steam skyward.'
        },
        {
          matchType: 'starts',
          answer: 'gorilla',
          aliases: [],
          clue: 'The largest great ape in the world, living in gentle family groups deep inside African mountain forests.'
        },
        {
          matchType: 'starts',
          answer: 'goblin',
          aliases: [],
          clue: 'A mischievous little green fantasy monster with pointed ears known for playing tricks and hoarding gold.'
        },
        {
          matchType: 'starts',
          answer: 'gymnastics',
          aliases: [],
          clue: 'An athletic sport showcasing flips, handstands, and balance routines on mats, beams, and bars.'
        },
        {
          matchType: 'starts',
          answer: 'gecko',
          aliases: [],
          clue: 'A small tropical lizard with sticky toe pads that let it scamper right up smooth walls and ceilings.'
        },
        {
          matchType: 'starts',
          answer: 'greenhouse',
          aliases: [],
          clue: 'A warm, sunny building made mostly of clear glass panels where gardeners raise flowers and vegetables.'
        },
        {
          matchType: 'starts',
          answer: 'gladiator',
          aliases: [],
          clue: 'A trained ancient Roman fighter who competed with sword and shield inside a huge stone arena.'
        },
        {
          matchType: 'starts',
          answer: 'goggles',
          aliases: [],
          clue: 'Snug protective eyewear worn by swimmers underwater or by young scientists during lab tests.'
        },
        {
          matchType: 'starts',
          answer: 'giant',
          aliases: [],
          clue: 'An enormous storybook creature towering taller than trees, like the one at the top of the beanstalk.'
        },
        {
          matchType: 'starts',
          answer: 'goldfish',
          aliases: [],
          clue: 'A shimmering bright orange pet swimmer often kept in a clear home tank or garden pond.'
        },
        {
          matchType: 'starts',
          answer: 'geometry',
          aliases: [],
          clue: 'The school math subject all about measuring shapes, lines, angles, and solid figures.'
        },
        {
          matchType: 'starts',
          answer: 'goalkeeper',
          aliases: ['goalie'],
          clue: 'The gloved defender who stands in front of the net trying to stop opposing shots from scoring.'
        },
        {
          matchType: 'starts',
          answer: 'grasshopper',
          aliases: [],
          clue: 'A leafy green meadow insect with strong folded hind legs built for giant springy leaps.'
        },
        {
          matchType: 'starts',
          answer: 'granite',
          aliases: [],
          clue: 'A tough, speckled volcanic rock widely used to build monuments, bridges, and kitchen counters.'
        },
        {
          matchType: 'starts',
          answer: 'gray',
          aliases: ['grey'],
          clue: 'The neutral shade made by mixing black and white, seen on rainy storm clouds and elephant skin.'
        },
        {
          matchType: 'starts',
          answer: 'gong',
          aliases: [],
          clue: 'A large flat hanging metal disc from Asia that booms loudly when struck with a soft mallet.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hurricane',
          aliases: [],
          clue: 'A huge swirling tropical storm born over warm ocean waters with fierce winds and heavy rain.'
        },
        {
          matchType: 'starts',
          answer: 'hibernation',
          aliases: ['hibernate'],
          clue: 'The deep winter sleep that helps bears, bats, and groundhogs save energy until spring.'
        },
        {
          matchType: 'starts',
          answer: 'harp',
          aliases: [],
          clue: 'A tall triangular orchestral instrument with dozens of vertical strings plucked gently with both hands.'
        },
        {
          matchType: 'starts',
          answer: 'habitat',
          aliases: [],
          clue: 'The natural home environment, like a reef or woodland, that gives an animal food and shelter.'
        },
        {
          matchType: 'starts',
          answer: 'hedgehog',
          aliases: [],
          clue: 'A tiny nocturnal mammal covered in prickly spines that rolls into a spiky ball when frightened.'
        },
        {
          matchType: 'starts',
          answer: 'helicopter',
          aliases: ['chopper'],
          clue: 'An aircraft with large spinning blades on top that can lift straight up and hover in midair.'
        },
        {
          matchType: 'starts',
          answer: 'helmet',
          aliases: [],
          clue: 'A tough padded shell strapped onto your head to keep it safe while biking, skating, or playing football.'
        },
        {
          matchType: 'starts',
          answer: 'history',
          aliases: [],
          clue: 'The school subject that studies past civilizations, famous leaders, and events from long ago.'
        },
        {
          matchType: 'starts',
          answer: 'herbivore',
          aliases: [],
          clue: 'An animal such as a deer, panda, or stegosaurus that eats only leaves, grasses, and plants.'
        },
        {
          matchType: 'starts',
          answer: 'hummingbird',
          aliases: [],
          clue: 'A tiny glittering flyer that flaps its wings so fast it can hover backward while sipping nectar.'
        },
        {
          matchType: 'starts',
          answer: 'hockey',
          aliases: [],
          clue: 'A speedy team sport played on ice or turf using curved sticks to shoot a puck or ball into a net.'
        },
        {
          matchType: 'starts',
          answer: 'harmonica',
          aliases: [],
          clue: 'A pocket-sized rectangular music instrument played by blowing and drawing air through tiny metal slots.'
        },
        {
          matchType: 'starts',
          answer: 'hippopotamus',
          aliases: ['hippo'],
          clue: 'A huge barrel-shaped African river mammal with enormous jaws that spends hot days floating in mud.'
        },
        {
          matchType: 'starts',
          answer: 'hail',
          aliases: ['hailstone', 'hailstones'],
          clue: 'Hard little balls of solid ice that plummet from towering thunderclouds during severe storms.'
        },
        {
          matchType: 'starts',
          answer: 'harbor',
          aliases: ['harbour'],
          clue: 'A sheltered stretch of deep coastal water where boats and cargo ships dock safely out of rough waves.'
        },
        {
          matchType: 'starts',
          answer: 'honeycomb',
          aliases: [],
          clue: 'A neat golden wax grid of six-sided cells built inside a hive by bees to store sweet nectar.'
        },
        {
          matchType: 'starts',
          answer: 'hieroglyphics',
          aliases: ['hieroglyphs'],
          clue: 'The ancient Egyptian picture-writing carved on temple walls and pyramid tombs.'
        },
        {
          matchType: 'starts',
          answer: 'hammock',
          aliases: [],
          clue: 'A swinging woven sling tied between two shady trees for resting or reading outdoors.'
        },
        {
          matchType: 'starts',
          answer: 'hyena',
          aliases: [],
          clue: 'A spotted African grassland predator famous for its wild cackling calls that sound like laughter.'
        },
        {
          matchType: 'starts',
          answer: 'hourglass',
          aliases: [],
          clue: 'An old-fashioned timer made of two clear bulbs where fine sand trickles down through a narrow neck.'
        },
        {
          matchType: 'starts',
          answer: 'hemisphere',
          aliases: [],
          clue: 'One half of planet Earth, divided either north and south or east and west.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'island',
          aliases: [],
          clue: 'A piece of dry terrain completely surrounded on every side by ocean, sea, or lake water.'
        },
        {
          matchType: 'starts',
          answer: 'iceberg',
          aliases: [],
          clue: 'A colossal mountain of frozen fresh water floating in frigid polar seas, mostly hidden beneath the waves.'
        },
        {
          matchType: 'starts',
          answer: 'igloo',
          aliases: [],
          clue: 'A traditional dome-shaped Arctic shelter carefully built from interlocking blocks of packed snow.'
        },
        {
          matchType: 'starts',
          answer: 'iguana',
          aliases: [],
          clue: 'A large tropical green lizard with a spiny crest running down its back and a long whipping tail.'
        },
        {
          matchType: 'starts',
          answer: 'insect',
          aliases: ['bug'],
          clue: 'A tiny six-legged creature with three body parts, like an ant, bee, or ladybug.'
        },
        {
          matchType: 'starts',
          answer: 'inventor',
          aliases: [],
          clue: 'A creative thinker who dreams up and builds brand-new machines or useful gadgets for the first time.'
        },
        {
          matchType: 'starts',
          answer: 'icicle',
          aliases: [],
          clue: 'A sharp hanging spike of frozen water dangling from a roof edge in freezing winter weather.'
        },
        {
          matchType: 'starts',
          answer: 'instrument',
          aliases: [],
          clue: 'An object such as a trumpet, violin, or marimba built to produce musical notes and melodies.'
        },
        {
          matchType: 'starts',
          answer: 'invisible',
          aliases: [],
          clue: 'Impossible for anyone to see with their eyes, like clear air or a magical cloak in fantasy tales.'
        },
        {
          matchType: 'starts',
          answer: 'ivory',
          aliases: [],
          clue: 'The hard, creamy-white material that forms the long tusks of elephants and walruses.'
        },
        {
          matchType: 'starts',
          answer: 'iron',
          aliases: [],
          clue: 'A strong gray metal attracted to magnets and used to make steel bridges, tools, and skillets.'
        },
        {
          matchType: 'starts',
          answer: 'ink',
          aliases: [],
          clue: 'Dark liquid dye found inside pens and printers, and squirted by octopuses to escape danger.'
        },
        {
          matchType: 'starts',
          answer: 'ivy',
          aliases: [],
          clue: 'A leafy green climbing vine that clings tightly to old brick walls and shady tree trunks.'
        },
        {
          matchType: 'starts',
          answer: 'indigo',
          aliases: [],
          clue: 'The deep purplish-blue color nestled between blue and violet in a bright rainbow.'
        },
        {
          matchType: 'starts',
          answer: 'iris',
          aliases: [],
          clue: 'The colorful ring inside your eye that surrounds the black pupil, or a graceful purple garden flower.'
        },
        {
          matchType: 'starts',
          answer: 'illustration',
          aliases: [],
          clue: 'A hand-drawn or painted picture created by an artist to bring a story book to life.'
        },
        {
          matchType: 'starts',
          answer: 'inchworm',
          aliases: [],
          clue: 'A little hairless caterpillar that travels by arching its back into a loop and stretching forward.'
        },
        {
          matchType: 'starts',
          answer: 'imagination',
          aliases: [],
          clue: 'The creative power inside your mind that lets you picture magical worlds and brand-new ideas.'
        },
        {
          matchType: 'starts',
          answer: 'ingredient',
          aliases: [],
          clue: 'One of the separate food items, like flour or cinnamon, mixed together when following a baking recipe.'
        },
        {
          matchType: 'starts',
          answer: 'index',
          aliases: [],
          clue: 'The alphabetical guide at the very back of a nonfiction book listing which page each topic appears on.'
        },
        {
          matchType: 'starts',
          answer: 'invertebrate',
          aliases: [],
          clue: 'Any creature without a backbone, including spiders, worms, crabs, and jellyfish.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jupiter',
          aliases: [],
          clue: 'The largest planet in our solar system, famous for its swirling clouds and Giant Red Spot.'
        },
        {
          matchType: 'starts',
          answer: 'jellyfish',
          aliases: [],
          clue: 'A soft, see-through sea animal with a floating bell body and trailing stinging tentacles.'
        },
        {
          matchType: 'starts',
          answer: 'jaguar',
          aliases: [],
          clue: 'A powerful spotted wild cat from Central and South American rainforests that loves to swim.'
        },
        {
          matchType: 'starts',
          answer: 'jungle',
          aliases: [],
          clue: 'A hot, tangled tropical forest packed with hanging vines, towering trees, monkeys, and parrots.'
        },
        {
          matchType: 'starts',
          answer: 'jigsaw',
          aliases: [],
          clue: 'A picture game cut into dozens or hundreds of interlocking cardboard pieces for you to assemble.'
        },
        {
          matchType: 'starts',
          answer: 'juggler',
          aliases: [],
          clue: 'A skilled circus performer who keeps several balls, rings, or bowling pins flying in the air at once.'
        },
        {
          matchType: 'starts',
          answer: 'journal',
          aliases: [],
          clue: 'A notebook carried by explorers or students to record observations, sketches, and daily adventures.'
        },
        {
          matchType: 'starts',
          answer: 'jester',
          aliases: [],
          clue: 'A playful medieval court entertainer wearing a jingling bell cap who told jokes to amuse the king.'
        },
        {
          matchType: 'starts',
          answer: 'joust',
          aliases: ['jousting'],
          clue: 'A medieval tournament contest where two armored knights on horseback charge toward each other with long lances.'
        },
        {
          matchType: 'starts',
          answer: 'jewelry',
          aliases: ['jewellery'],
          clue: 'Decorative treasures like necklaces, bracelets, and rings crafted from gold, silver, and sparkling gems.'
        },
        {
          matchType: 'starts',
          answer: 'judo',
          aliases: [],
          clue: 'A Japanese martial art where competitors wear white robes and use balance to throw opponents onto mats.'
        },
        {
          matchType: 'starts',
          answer: 'journey',
          aliases: ['trip'],
          clue: 'A long adventure or travel from one faraway place to another.'
        },
        {
          matchType: 'starts',
          answer: 'jet',
          aliases: [],
          clue: 'A super-fast modern aircraft pushed through the clouds by roaring turbine engines.'
        },
        {
          matchType: 'starts',
          answer: 'jacket',
          aliases: [],
          clue: 'A warm outer garment with sleeves worn over your shirt when stepping out into chilly weather.'
        },
        {
          matchType: 'starts',
          answer: 'judge',
          aliases: [],
          clue: 'The official wearing a robe in a courtroom, or the scorer deciding the winner of a contest.'
        },
        {
          matchType: 'starts',
          answer: 'jersey',
          aliases: [],
          clue: 'The matching numbered team shirt worn by athletes during a sports match.'
        },
        {
          matchType: 'starts',
          answer: 'javelin',
          aliases: [],
          clue: 'A long, lightweight pointed spear hurled as far as possible in an Olympic track and field event.'
        },
        {
          matchType: 'starts',
          answer: 'jukebox',
          aliases: [],
          clue: 'A glowing vintage music machine that plays your favorite song after you drop in a coin.'
        },
        {
          matchType: 'starts',
          answer: 'jaw',
          aliases: ['jawbone'],
          clue: 'The hinged bony frame around your mouth that holds your teeth and moves when you chew or talk.'
        },
        {
          matchType: 'starts',
          answer: 'jockey',
          aliases: [],
          clue: 'A light, skilled rider wearing colorful silks who guides a racehorse around the track.'
        },
        {
          matchType: 'starts',
          answer: 'jackal',
          aliases: [],
          clue: 'A clever wild dog-like hunter from Africa and Asia closely related to wolves and coyotes.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kangaroo',
          aliases: [],
          clue: 'A hopping Australian marsupial with huge hind feet and a cozy front pouch for its joey.'
        },
        {
          matchType: 'starts',
          answer: 'knight',
          aliases: [],
          clue: 'A brave armored warrior of the Middle Ages who rode a warhorse and served a royal court.'
        },
        {
          matchType: 'starts',
          answer: 'kingdom',
          aliases: [],
          clue: 'A country or fantasy realm ruled over by a crowned monarch.'
        },
        {
          matchType: 'starts',
          answer: 'koala',
          aliases: [],
          clue: 'A cuddly gray tree-dwelling marsupial from Australia that naps most of the day and eats eucalyptus leaves.'
        },
        {
          matchType: 'starts',
          answer: 'kayak',
          aliases: [],
          clue: 'A narrow pointed canoe paddled across lakes or rapids using a double-bladed oar.'
        },
        {
          matchType: 'starts',
          answer: 'kaleidoscope',
          aliases: [],
          clue: 'A mirrored cardboard tube you twist while peeking inside to see dazzling changing symmetrical patterns.'
        },
        {
          matchType: 'starts',
          answer: 'keyboard',
          aliases: [],
          clue: 'The row of letter buttons for typing on a computer, or the black-and-white musical keys of an electric piano.'
        },
        {
          matchType: 'starts',
          answer: 'karate',
          aliases: [],
          clue: 'A traditional martial art from Okinawa where students earn colored belts practicing blocks and kicks.'
        },
        {
          matchType: 'starts',
          answer: 'kiwi',
          aliases: [],
          clue: 'A small fuzzy brown fruit with tangy bright green flesh and tiny black seeds inside.'
        },
        {
          matchType: 'starts',
          answer: 'kite',
          aliases: [],
          clue: 'A lightweight diamond or wing frame flown high on a long string during breezy afternoons.'
        },
        {
          matchType: 'starts',
          answer: 'kettle',
          aliases: [],
          clue: 'A metal kitchen pot with a spout and handle that whistles when water inside comes to a boil.'
        },
        {
          matchType: 'starts',
          answer: 'kilometer',
          aliases: ['kilometre'],
          clue: 'A metric unit of long distance equal to one thousand meters, used on road signs around the world.'
        },
        {
          matchType: 'starts',
          answer: 'kingfisher',
          aliases: [],
          clue: 'A vivid blue-and-orange river bird that plunges headfirst into streams to snatch tiny minnows.'
        },
        {
          matchType: 'starts',
          answer: 'kelp',
          aliases: [],
          clue: 'A giant leafy brown seaweed that grows in towering underwater forests where sea otters play.'
        },
        {
          matchType: 'starts',
          answer: 'kilt',
          aliases: [],
          clue: 'A pleated tartan wraparound garment traditionally worn by men and boys in Scotland.'
        },
        {
          matchType: 'starts',
          answer: 'kazoo',
          aliases: [],
          clue: 'A playful little buzzing wind instrument that turns your humming voice into a comical sound.'
        },
        {
          matchType: 'starts',
          answer: 'kernel',
          aliases: [],
          clue: 'A single hard golden seed from a corncob that puffs up into fluffy white popcorn when heated.'
        },
        {
          matchType: 'starts',
          answer: 'kennel',
          aliases: [],
          clue: 'A cozy small shelter or boarding lodge designed especially for dogs.'
        },
        {
          matchType: 'starts',
          answer: 'knuckle',
          aliases: [],
          clue: 'One of the bony bending joints where your fingers meet the back of your hand.'
        },
        {
          matchType: 'starts',
          answer: 'kitchen',
          aliases: [],
          clue: 'The room in a home equipped with a stove, sink, and oven for cooking family meals.'
        },
        {
          matchType: 'starts',
          answer: 'ketchup',
          aliases: ['catsup'],
          clue: 'A tangy thick red sauce made from ripe tomatoes, poured onto burgers and french fries.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'lightning',
          aliases: [],
          clue: 'A dazzling jagged bolt of natural electricity flashing across the sky during a storm.'
        },
        {
          matchType: 'starts',
          answer: 'lighthouse',
          aliases: [],
          clue: 'A tall coastal tower with a rotating bright beacon that warns sailors away from hidden rocks.'
        },
        {
          matchType: 'starts',
          answer: 'lava',
          aliases: [],
          clue: 'Glowing red-hot molten rock that pours out of an erupting volcano and cools into solid stone.'
        },
        {
          matchType: 'starts',
          answer: 'leopard',
          aliases: [],
          clue: 'An agile spotted big cat strong enough to haul its meal high up into the branches of a tree.'
        },
        {
          matchType: 'starts',
          answer: 'library',
          aliases: [],
          clue: 'A quiet community or school building filled with shelves of books you can read and borrow for free.'
        },
        {
          matchType: 'starts',
          answer: 'ladybug',
          aliases: ['ladybird'],
          clue: 'A tiny round red beetle dotted with black spots that helps gardeners by eating plant pests.'
        },
        {
          matchType: 'starts',
          answer: 'lantern',
          aliases: [],
          clue: 'A portable lamp with a handle and protective glass sides carried by campers and night explorers.'
        },
        {
          matchType: 'starts',
          answer: 'llama',
          aliases: [],
          clue: 'A woolly long-necked mountain animal from the Andes used to carry heavy packs along steep trails.'
        },
        {
          matchType: 'starts',
          answer: 'lobster',
          aliases: [],
          clue: 'A hard-shelled ocean crustacean with two large pinching claws that walks along the rocky seafloor.'
        },
        {
          matchType: 'starts',
          answer: 'legend',
          aliases: [],
          clue: 'A famous traditional tale passed down through generations about brave heroes or mysterious places.'
        },
        {
          matchType: 'starts',
          answer: 'lunar',
          aliases: [],
          clue: 'The scientific adjective describing anything connected to the Moon, such as its phases or craters.'
        },
        {
          matchType: 'starts',
          answer: 'laboratory',
          aliases: ['lab'],
          clue: 'A special workspace outfitted with microscopes, beakers, and tools for scientific discovery.'
        },
        {
          matchType: 'starts',
          answer: 'landslide',
          aliases: [],
          clue: 'A sudden dangerous rush of heavy mud, boulders, and soil tumbling down a steep slope.'
        },
        {
          matchType: 'starts',
          answer: 'leprechaun',
          aliases: [],
          clue: 'A tiny green-coated shoemaker from Irish folklore said to guard a hidden pot of gold.'
        },
        {
          matchType: 'starts',
          answer: 'lungs',
          aliases: ['lung'],
          clue: 'The pair of spongy breathing organs inside your chest that fill with fresh air every time you inhale.'
        },
        {
          matchType: 'starts',
          answer: 'lute',
          aliases: [],
          clue: 'A pear-shaped medieval stringed instrument played by minstrels in castle halls long ago.'
        },
        {
          matchType: 'starts',
          answer: 'locomotive',
          aliases: [],
          clue: 'The powerful front engine car that pulls a long line of rail carriages along iron tracks.'
        },
        {
          matchType: 'starts',
          answer: 'lever',
          aliases: [],
          clue: 'A simple machine made of a stiff bar resting on a balance point, like a seesaw or a crowbar.'
        },
        {
          matchType: 'starts',
          answer: 'lynx',
          aliases: [],
          clue: 'A shy wild mountain cat with thick paws for walking on snow and pointy tufted ears.'
        },
        {
          matchType: 'starts',
          answer: 'lacrosse',
          aliases: [],
          clue: 'A fast team sport played with long sticks topped with small mesh nets to catch and fling a ball.'
        },
        {
          matchType: 'starts',
          answer: 'lagoon',
          aliases: [],
          clue: 'A calm shallow stretch of salty coastal water separated from the open ocean by a reef or sandbar.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'magnet',
          aliases: [],
          clue: 'A metal bar or horseshoe with an invisible force field that attracts paper clips, nails, and iron.'
        },
        {
          matchType: 'starts',
          answer: 'microscope',
          aliases: [],
          clue: 'A scientific instrument with strong lenses that makes tiny cells and germs look huge.'
        },
        {
          matchType: 'starts',
          answer: 'meteor',
          aliases: ['shooting star'],
          clue: 'A bright streak of light zipping across the night sky as a tiny space rock burns up in the air.'
        },
        {
          matchType: 'starts',
          answer: 'moat',
          aliases: [],
          clue: 'A wide, deep ditch filled with water surrounding a medieval castle to stop attackers.'
        },
        {
          matchType: 'starts',
          answer: 'mammal',
          aliases: [],
          clue: 'A warm-blooded animal with fur or hair that feeds its newborn babies milk.'
        },
        {
          matchType: 'starts',
          answer: 'mountain',
          aliases: [],
          clue: 'A towering natural landform rising sharply high above the surrounding plains, often capped with snow.'
        },
        {
          matchType: 'starts',
          answer: 'mermaid',
          aliases: [],
          clue: 'A mythical sea creature from fairy tales with the upper body of a person and the glittering tail of a fish.'
        },
        {
          matchType: 'starts',
          answer: 'mummy',
          aliases: [],
          clue: 'An ancient Egyptian royal body carefully preserved and wrapped in strips of linen cloth.'
        },
        {
          matchType: 'starts',
          answer: 'mercury',
          aliases: [],
          clue: 'The smallest and closest planet to the Sun, covered with rocky impact craters.'
        },
        {
          matchType: 'starts',
          answer: 'mars',
          aliases: [],
          clue: 'The dusty fourth planet from the Sun, nicknamed the Red Planet and explored by robotic rovers.'
        },
        {
          matchType: 'starts',
          answer: 'marathon',
          aliases: [],
          clue: 'A grueling long-distance footrace stretching over twenty-six miles, inspired by an ancient Greek runner.'
        },
        {
          matchType: 'starts',
          answer: 'meadow',
          aliases: [],
          clue: 'A peaceful open field carpeted with tall green grass and colorful blooming wildflowers.'
        },
        {
          matchType: 'starts',
          answer: 'migration',
          aliases: ['migrate'],
          clue: 'The seasonal long-distance journey made by flocks of birds, whales, or monarchs to warmer lands.'
        },
        {
          matchType: 'starts',
          answer: 'museum',
          aliases: [],
          clue: 'A grand public building where dinosaur skeletons, ancient artifacts, and famous paintings are displayed.'
        },
        {
          matchType: 'starts',
          answer: 'meerkat',
          aliases: [],
          clue: 'A curious desert mongoose from southern Africa that stands upright on its hind legs to keep watch.'
        },
        {
          matchType: 'starts',
          answer: 'monsoon',
          aliases: [],
          clue: 'A strong seasonal wind across southern Asia that brings months of drenching tropical downpours.'
        },
        {
          matchType: 'starts',
          answer: 'mushroom',
          aliases: [],
          clue: 'An umbrella-shaped fungus that sprouts in damp shady woods after a rain shower.'
        },
        {
          matchType: 'starts',
          answer: 'map',
          aliases: [],
          clue: 'A flat drawn diagram showing roads, rivers, cities, or hidden pirate treasure.'
        },
        {
          matchType: 'starts',
          answer: 'mustache',
          aliases: ['moustache'],
          clue: 'A neat strip of facial hair growing right above a person\'s upper lip.'
        },
        {
          matchType: 'starts',
          answer: 'magma',
          aliases: [],
          clue: 'Scorching melted rock churning deep underground beneath Earth\'s crust before it erupts.'
        },
        {
          matchType: 'starts',
          answer: 'marimba',
          aliases: [],
          clue: 'A huge wooden musical percussion instrument with tuned bars and hollow pipes that make warm mellow notes.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'neptune',
          aliases: [],
          clue: 'The stormy, deep-blue eighth planet from the Sun, swept by the fiercest winds in our solar system.'
        },
        {
          matchType: 'starts',
          answer: 'nectar',
          aliases: [],
          clue: 'The sweet sugary liquid inside flowers that bees gather to make honey.'
        },
        {
          matchType: 'starts',
          answer: 'narwhal',
          aliases: [],
          clue: 'A rare Arctic whale famous for the long unicorn-like spiral tusk growing from its head.'
        },
        {
          matchType: 'starts',
          answer: 'nocturnal',
          aliases: [],
          clue: 'A science word describing creatures like owls, raccoons, and bats that are active at night.'
        },
        {
          matchType: 'starts',
          answer: 'neighbor',
          aliases: ['neighbour'],
          clue: 'A person or family living in the house or apartment right next door to yours.'
        },
        {
          matchType: 'starts',
          answer: 'nebula',
          aliases: [],
          clue: 'A gigantic glowing cloud of cosmic dust and gas in outer space where brand-new stars are born.'
        },
        {
          matchType: 'starts',
          answer: 'notebook',
          aliases: [],
          clue: 'A spiral or stitched pad of lined paper pages used by students for writing lessons and stories.'
        },
        {
          matchType: 'starts',
          answer: 'nightingale',
          aliases: [],
          clue: 'A small brown songbird celebrated in poems for singing sweet melodies after sunset.'
        },
        {
          matchType: 'starts',
          answer: 'nomad',
          aliases: [],
          clue: 'A traveler belonging to a group that moves from place to place with tents and herds instead of settling in one town.'
        },
        {
          matchType: 'starts',
          answer: 'nest',
          aliases: [],
          clue: 'A snug woven cup of twigs, moss, and feathers built by birds to hold their eggs safely.'
        },
        {
          matchType: 'starts',
          answer: 'newt',
          aliases: [],
          clue: 'A small, bright-bellied pond salamander that swims gracefully with its flat tail.'
        },
        {
          matchType: 'starts',
          answer: 'north',
          aliases: [],
          clue: 'The compass direction pointing straight toward the top of most maps and the Arctic pole.'
        },
        {
          matchType: 'starts',
          answer: 'noodle',
          aliases: ['noodles'],
          clue: 'A long thin strip of cooked dough slurped happily from warm soup bowls or covered in sauce.'
        },
        {
          matchType: 'starts',
          answer: 'necklace',
          aliases: [],
          clue: 'A shiny chain or string of beads worn as jewelry hanging around your throat and chest.'
        },
        {
          matchType: 'starts',
          answer: 'navigator',
          aliases: [],
          clue: 'The skilled crew member on a ship or aircraft who charts the exact route using maps and stars.'
        },
        {
          matchType: 'starts',
          answer: 'novel',
          aliases: [],
          clue: 'A full-length chapter book telling an invented story with rich characters and exciting plot twists.'
        },
        {
          matchType: 'starts',
          answer: 'needle',
          aliases: [],
          clue: 'A slender steel sewing pin with a tiny eye for thread, or the sharp leaf growing on a pine tree.'
        },
        {
          matchType: 'starts',
          answer: 'nickname',
          aliases: [],
          clue: 'A friendly shortened or playful title friends call someone instead of their official first one.'
        },
        {
          matchType: 'starts',
          answer: 'ninja',
          aliases: [],
          clue: 'A stealthy dark-clad warrior from old Japanese legends famed for silent climbing and disguises.'
        },
        {
          matchType: 'starts',
          answer: 'nugget',
          aliases: [],
          clue: 'A chunky natural lump of shiny gold discovered by prospectors panning in a mountain stream.'
        },
        {
          matchType: 'starts',
          answer: 'nutmeg',
          aliases: [],
          clue: 'A warm fragrant brown spice grated from a tropical seed and sprinkled on autumn pies and hot cocoa.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'octopus',
          aliases: [],
          clue: 'A super-smart sea creature with a soft round head, three hearts, and eight sucker-covered arms.'
        },
        {
          matchType: 'starts',
          answer: 'orbit',
          aliases: [],
          clue: 'The curved looping path a planet follows around the Sun or a moon follows around a planet.'
        },
        {
          matchType: 'starts',
          answer: 'orchestra',
          aliases: [],
          clue: 'A large ensemble of musicians playing strings, brass, woodwinds, and percussion led by a conductor.'
        },
        {
          matchType: 'starts',
          answer: 'ocean',
          aliases: [],
          clue: 'One of the giant interconnected bodies of salty water covering most of our blue planet.'
        },
        {
          matchType: 'starts',
          answer: 'ostrich',
          aliases: [],
          clue: 'The world\'s largest bird, unable to fly but able to sprint faster than a horse and lay giant eggs.'
        },
        {
          matchType: 'starts',
          answer: 'oasis',
          aliases: [],
          clue: 'A shady green spot with palm trees and fresh spring water right in the middle of a dry desert.'
        },
        {
          matchType: 'starts',
          answer: 'observatory',
          aliases: [],
          clue: 'A dome-roofed science building on a mountain where astronomers aim huge telescopes at the stars.'
        },
        {
          matchType: 'starts',
          answer: 'olympics',
          aliases: ['olympic games'],
          clue: 'The famous global sports festival held every four years where athletes compete for gold, silver, and bronze medals.'
        },
        {
          matchType: 'starts',
          answer: 'owl',
          aliases: [],
          clue: 'A silent nighttime bird of prey with huge forward-facing eyes and a soft hooting call.'
        },
        {
          matchType: 'starts',
          answer: 'origami',
          aliases: [],
          clue: 'The traditional Japanese art of folding flat squares of paper into cranes, frogs, and stars without cutting.'
        },
        {
          matchType: 'starts',
          answer: 'otter',
          aliases: [],
          clue: 'A sleek playful water mammal that slides down muddy riverbanks and cracks shellfish on its belly.'
        },
        {
          matchType: 'starts',
          answer: 'ogre',
          aliases: [],
          clue: 'A huge, grumpy storybook monster who lives in a dark swamp or castle and scares fairy-tale travelers.'
        },
        {
          matchType: 'starts',
          answer: 'octagon',
          aliases: [],
          clue: 'A flat eight-sided geometric polygon shaped just like a red street stop sign.'
        },
        {
          matchType: 'starts',
          answer: 'oboe',
          aliases: [],
          clue: 'A slender black orchestral woodwind instrument with a double reed and a clear, singing tone.'
        },
        {
          matchType: 'starts',
          answer: 'omnivore',
          aliases: [],
          clue: 'An animal such as a bear, raccoon, or human that eats both plants and meat.'
        },
        {
          matchType: 'starts',
          answer: 'orchid',
          aliases: [],
          clue: 'An exotic, delicately shaped tropical flower prized for its stunning patterns and bright colors.'
        },
        {
          matchType: 'starts',
          answer: 'orchard',
          aliases: [],
          clue: 'A farm planted with neat rows of fruit trees such as apples, peaches, or cherries.'
        },
        {
          matchType: 'starts',
          answer: 'orangutan',
          aliases: [],
          clue: 'A long-armed, shaggy ginger great ape that swings high through the rainforest canopies of Southeast Asia.'
        },
        {
          matchType: 'starts',
          answer: 'oar',
          aliases: [],
          clue: 'A long wooden pole with a flat blade pulled through water to row a boat forward.'
        },
        {
          matchType: 'starts',
          answer: 'opal',
          aliases: [],
          clue: 'A milky rainbow-flashing gemstone that shimmers with changing specks of fire in the light.'
        },
        {
          matchType: 'starts',
          answer: 'ozone',
          aliases: [],
          clue: 'The protective high-altitude gas shield in Earth\'s upper sky that blocks harmful burning rays from the Sun.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'planet',
          aliases: [],
          clue: 'A large round world, like Earth or Saturn, that travels steadily around a star.'
        },
        {
          matchType: 'starts',
          answer: 'pyramid',
          aliases: [],
          clue: 'A monumental ancient Egyptian stone tomb with four sloping triangular sides meeting at a point.'
        },
        {
          matchType: 'starts',
          answer: 'penguin',
          aliases: [],
          clue: 'A tuxedo-colored flightless seabird from the icy south that zooms gracefully underwater.'
        },
        {
          matchType: 'starts',
          answer: 'parachute',
          aliases: [],
          clue: 'A giant lightweight fabric canopy that opens in midair to float skydivers and capsules gently down.'
        },
        {
          matchType: 'starts',
          answer: 'piano',
          aliases: [],
          clue: 'A grand musical instrument with eighty-eight black and white keys connected to tiny felt hammers.'
        },
        {
          matchType: 'starts',
          answer: 'pirate',
          aliases: [],
          clue: 'An adventurous sea bandit of old sailing ships who flew a skull-and-crossbones flag and hunted gold.'
        },
        {
          matchType: 'starts',
          answer: 'peninsula',
          aliases: [],
          clue: 'A long piece of land jutting into the sea with water surrounding three of its sides.'
        },
        {
          matchType: 'starts',
          answer: 'platypus',
          aliases: [],
          clue: 'A quirky Australian mammal with a duck-like bill, webbed feet, and the amazing habit of laying eggs.'
        },
        {
          matchType: 'starts',
          answer: 'prism',
          aliases: [],
          clue: 'A clear triangular piece of glass that splits a beam of white sunlight into all the colors of a rainbow.'
        },
        {
          matchType: 'starts',
          answer: 'pollen',
          aliases: [],
          clue: 'The fine yellow flower dust carried from blossom to blossom by buzzing bees to help plants make seeds.'
        },
        {
          matchType: 'starts',
          answer: 'pajamas',
          aliases: ['pyjamas', 'pjs'],
          clue: 'A soft matching set of sleepwear put on right before climbing into bed at night.'
        },
        {
          matchType: 'starts',
          answer: 'porcupine',
          aliases: [],
          clue: 'A slow woodland rodent armored with thousands of sharp quills to warn away hungry predators.'
        },
        {
          matchType: 'starts',
          answer: 'pharaoh',
          aliases: [],
          clue: 'The title given to the powerful kings and queens who ruled ancient Egypt.'
        },
        {
          matchType: 'starts',
          answer: 'peacock',
          aliases: [],
          clue: 'A dazzling blue bird that fans out an enormous tail covered in iridescent eye-shaped feathers.'
        },
        {
          matchType: 'starts',
          answer: 'pulley',
          aliases: [],
          clue: 'A simple machine made of a grooved wheel and rope used to hoist heavy flags or buckets upward.'
        },
        {
          matchType: 'starts',
          answer: 'predator',
          aliases: [],
          clue: 'A wild hunter, like a hawk, shark, or tiger, that stalks and catches other animals for its dinner.'
        },
        {
          matchType: 'starts',
          answer: 'pendulum',
          aliases: [],
          clue: 'A hanging weight that swings steadily back and forth to keep time inside a grandfather clock.'
        },
        {
          matchType: 'starts',
          answer: 'pelican',
          aliases: [],
          clue: 'A big coastal seabird with a stretchy pouch hanging beneath its long bill for scooping up fish.'
        },
        {
          matchType: 'starts',
          answer: 'puppet',
          aliases: [],
          clue: 'A toy character moved by strings or slipped over your hand to act out stories on a tiny stage.'
        },
        {
          matchType: 'starts',
          answer: 'prairie',
          aliases: [],
          clue: 'A wide, mostly flat North American grassland filled with swaying grasses and wildflowers.'
        },
        {
          matchType: 'starts',
          answer: 'perimeter',
          aliases: [],
          clue: 'The math measurement of the total distance all the way around the outside edge of a flat shape.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'queen',
          aliases: [],
          clue: 'A female royal ruler wearing a crown, or the strongest moving piece on a chessboard.'
        },
        {
          matchType: 'starts',
          answer: 'quilt',
          aliases: [],
          clue: 'A cozy padded blanket stitched together from many colorful patchwork squares of cloth.'
        },
        {
          matchType: 'starts',
          answer: 'question',
          aliases: [],
          clue: 'A curious sentence you ask when seeking an answer, ending with a curved punctuation mark.'
        },
        {
          matchType: 'starts',
          answer: 'quarter',
          aliases: [],
          clue: 'One of four equal parts of a whole, or a silver coin worth twenty-five cents.'
        },
        {
          matchType: 'starts',
          answer: 'quicksand',
          aliases: [],
          clue: 'A deep soggy trap of wet grains that pulls heavy objects downward if you step into it.'
        },
        {
          matchType: 'starts',
          answer: 'quiver',
          aliases: [],
          clue: 'A tall leather case slung across an archer\'s back to hold a bundle of arrows.'
        },
        {
          matchType: 'starts',
          answer: 'quiz',
          aliases: [],
          clue: 'A short fun classroom test or trivia game checking how many facts you remember.'
        },
        {
          matchType: 'starts',
          answer: 'quail',
          aliases: [],
          clue: 'A small plump ground bird sporting a cute bouncing feather plume right on top of its head.'
        },
        {
          matchType: 'starts',
          answer: 'quartz',
          aliases: [],
          clue: 'A gleaming hard crystal mineral found in rocks and used inside accurate wristwatches.'
        },
        {
          matchType: 'starts',
          answer: 'quill',
          aliases: [],
          clue: 'A sturdy bird feather sharpened and dipped in ink for writing long before ballpoint pens existed.'
        },
        {
          matchType: 'starts',
          answer: 'quartet',
          aliases: [],
          clue: 'A musical group of exactly four singers or players performing together in harmony.'
        },
        {
          matchType: 'starts',
          answer: 'quokka',
          aliases: [],
          clue: 'A friendly little furry Australian marsupial famous for always looking like it has a big smile.'
        },
        {
          matchType: 'starts',
          answer: 'quiet',
          aliases: ['silent'],
          clue: 'Making barely a whisper of noise, the way everyone stays inside a reading library.'
        },
        {
          matchType: 'starts',
          answer: 'quarry',
          aliases: [],
          clue: 'A giant stepped pit carved into the earth where workers mine blocks of stone or marble.'
        },
        {
          matchType: 'contains',
          answer: 'aquarium',
          aliases: [],
          clue: 'A glass tank or giant public marine park filled with water where sharks, rays, and colorful fish swim.'
        },
        {
          matchType: 'contains',
          answer: 'earthquake',
          aliases: ['quake'],
          clue: 'A sudden violent shaking of the ground triggered when massive underground slabs of rock shift.'
        },
        {
          matchType: 'contains',
          answer: 'equator',
          aliases: [],
          clue: 'The imaginary belt line circling the exact middle of our planet halfway between both icy poles.'
        },
        {
          matchType: 'contains',
          answer: 'squirrel',
          aliases: [],
          clue: 'A nimble furry rodent with a big bushy tail that races up oak trunks and buries acorns for winter.'
        },
        {
          matchType: 'contains',
          answer: 'mosquito',
          aliases: [],
          clue: 'A tiny whining flying insect that drinks blood on warm evenings and leaves an itchy red bump.'
        },
        {
          matchType: 'contains',
          answer: 'liquid',
          aliases: [],
          clue: 'The state of matter, like juice or ocean water, that pours smoothly and matches its container shape.'
        },
        {
          matchType: 'contains',
          answer: 'square',
          aliases: [],
          clue: 'A neat flat polygon with four identical straight sides and four crisp right-angle corners.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'rainbow',
          aliases: [],
          clue: 'A bright colorful arch painted across the sky when sunshine shines through falling shower droplets.'
        },
        {
          matchType: 'starts',
          answer: 'rocket',
          aliases: [],
          clue: 'A tall fire-blasting spacecraft launched straight upward to carry astronauts and satellites into orbit.'
        },
        {
          matchType: 'starts',
          answer: 'rainforest',
          aliases: [],
          clue: 'A lush, misty tropical jungle drenched by frequent showers and teeming with monkeys, frogs, and rare plants.'
        },
        {
          matchType: 'starts',
          answer: 'rhinoceros',
          aliases: ['rhino'],
          clue: 'A massive, thick-skinned African or Asian grazer armed with one or two tough horns on its nose.'
        },
        {
          matchType: 'starts',
          answer: 'robot',
          aliases: [],
          clue: 'A programmable smart machine built to perform tasks, explore planets, or assemble cars.'
        },
        {
          matchType: 'starts',
          answer: 'reptile',
          aliases: [],
          clue: 'A cold-blooded animal covered in dry scales, such as a turtle, snake, or crocodile.'
        },
        {
          matchType: 'starts',
          answer: 'radar',
          aliases: [],
          clue: 'An invention that bounces invisible radio waves off airplanes, ships, or storm clouds to track them.'
        },
        {
          matchType: 'starts',
          answer: 'reef',
          aliases: ['coral reef'],
          clue: 'A vibrant ridge of underwater rock or living coral near the sea surface teeming with tropical fish.'
        },
        {
          matchType: 'starts',
          answer: 'raccoon',
          aliases: [],
          clue: 'A clever nocturnal woodland mammal with black eye markings like a bandit mask and a ringed tail.'
        },
        {
          matchType: 'starts',
          answer: 'riddle',
          aliases: [],
          clue: 'A playful word puzzle or tricky question you have to think hard to guess the clever answer to.'
        },
        {
          matchType: 'starts',
          answer: 'river',
          aliases: [],
          clue: 'A wide flowing ribbon of fresh water winding across valleys and mountains on its way to the sea.'
        },
        {
          matchType: 'starts',
          answer: 'ruler',
          aliases: [],
          clue: 'A straight flat school tool marked with inches and centimeters for measuring lines or drawing neat edges.'
        },
        {
          matchType: 'starts',
          answer: 'ruby',
          aliases: [],
          clue: 'A sparkling rare gemstone celebrated for its rich, fiery red brilliance.'
        },
        {
          matchType: 'starts',
          answer: 'recorder',
          aliases: [],
          clue: 'A simple flute-like wooden or plastic wind instrument with finger holes often learned in elementary music class.'
        },
        {
          matchType: 'starts',
          answer: 'referee',
          aliases: ['ref'],
          clue: 'The official with a whistle who watches a sports match closely and makes sure both teams follow the rules.'
        },
        {
          matchType: 'starts',
          answer: 'reflection',
          aliases: [],
          clue: 'The clear image you see gazing back at you from a calm pond or a shiny bathroom mirror.'
        },
        {
          matchType: 'starts',
          answer: 'reindeer',
          aliases: ['caribou'],
          clue: 'A sturdy Arctic mammal with branching antlers that thrives in snowy tundra and pulls Santa\'s sleigh in stories.'
        },
        {
          matchType: 'starts',
          answer: 'rattlesnake',
          aliases: [],
          clue: 'A venomous desert serpent that vibrates hollow buzzing rings on its tail tip to warn passersby.'
        },
        {
          matchType: 'starts',
          answer: 'relay',
          aliases: [],
          clue: 'An exciting team track race where each runner sprints one lap and passes a baton to the next teammate.'
        },
        {
          matchType: 'starts',
          answer: 'raft',
          aliases: [],
          clue: 'A flat floating boat built by tying sturdy logs together or inflating tough rubber tubes for river rapids.'
        },
        {
          matchType: 'starts',
          answer: 'recycle',
          aliases: ['recycling'],
          clue: 'To sort used cans, bottles, and paper so factories can turn them into brand-new items instead of trash.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'saturn',
          aliases: [],
          clue: 'The sixth planet from the Sun, instantly recognizable by its spectacular shining rings of ice and rock.'
        },
        {
          matchType: 'starts',
          answer: 'submarine',
          aliases: ['sub'],
          clue: 'A watertight underwater vessel that dives deep beneath ocean waves to explore dark deep-sea trenches.'
        },
        {
          matchType: 'starts',
          answer: 'skeleton',
          aliases: [],
          clue: 'The sturdy internal frame of connected bones that supports and protects your whole body.'
        },
        {
          matchType: 'starts',
          answer: 'soccer',
          aliases: ['football'],
          clue: 'The world\'s most popular team sport, where players kick a round ball across a grassy field without using their hands.'
        },
        {
          matchType: 'starts',
          answer: 'saxophone',
          aliases: ['sax'],
          clue: 'A gleaming curved golden wind instrument with a reed mouthpiece heard in jazz bands and orchestras.'
        },
        {
          matchType: 'starts',
          answer: 'seahorse',
          aliases: [],
          clue: 'A tiny upright ocean fish with a curled gripping tail and a head shaped just like a miniature pony.'
        },
        {
          matchType: 'starts',
          answer: 'shadow',
          aliases: [],
          clue: 'The dark silhouette cast onto the ground or a wall whenever your body blocks sunlight or a lamp.'
        },
        {
          matchType: 'starts',
          answer: 'sculpture',
          aliases: ['statue'],
          clue: 'A three-dimensional artwork shaped by carving marble, molding clay, or casting metal.'
        },
        {
          matchType: 'starts',
          answer: 'sword',
          aliases: [],
          clue: 'A long gleaming steel blade with a handle wielded by medieval knights and fairy-tale heroes.'
        },
        {
          matchType: 'starts',
          answer: 'satellite',
          aliases: [],
          clue: 'A man-made spacecraft or natural moon circling steadily around a planet high above the atmosphere.'
        },
        {
          matchType: 'starts',
          answer: 'scorpion',
          aliases: [],
          clue: 'A desert arachnid with two front pincers and a curved tail tipped with a venomous stinger.'
        },
        {
          matchType: 'starts',
          answer: 'shield',
          aliases: [],
          clue: 'A broad flat piece of metal or wood held on a knight\'s arm to block arrows and blows in battle.'
        },
        {
          matchType: 'starts',
          answer: 'sloth',
          aliases: [],
          clue: 'A wonderfully unhurried rainforest mammal that hangs upside down from tree branches most of its life.'
        },
        {
          matchType: 'starts',
          answer: 'stethoscope',
          aliases: [],
          clue: 'The medical listening tool a doctor puts in their ears to hear your heartbeat and breathing clearly.'
        },
        {
          matchType: 'starts',
          answer: 'sweater',
          aliases: ['jumper'],
          clue: 'A cozy knitted long-sleeved top pulled over your shirt to stay warm on brisk winter days.'
        },
        {
          matchType: 'starts',
          answer: 'sidewalk',
          aliases: ['pavement', 'footpath'],
          clue: 'The smooth concrete walkway running beside a street so pedestrians stay safe from passing traffic.'
        },
        {
          matchType: 'starts',
          answer: 'sundial',
          aliases: [],
          clue: 'An ancient garden timepiece that shows the hour by tracking a dark shadow across marked numbers.'
        },
        {
          matchType: 'starts',
          answer: 'snowflake',
          aliases: [],
          clue: 'A delicate six-pointed frozen winter crystal drifting softly down from chilly gray clouds.'
        },
        {
          matchType: 'starts',
          answer: 'stalactite',
          aliases: [],
          clue: 'An icicle-shaped mineral formation hanging down from the rocky ceiling of an underground cave.'
        },
        {
          matchType: 'starts',
          answer: 'snorkel',
          aliases: [],
          clue: 'A curved breathing tube paired with a swim mask so you can float face-down watching reef fish.'
        },
        {
          matchType: 'starts',
          answer: 'savanna',
          aliases: ['savannah'],
          clue: 'A warm sunny tropical grassland dotted with scattered acacia trees where zebras and lions roam.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'telescope',
          aliases: [],
          clue: 'A long tube packed with curved lenses or mirrors used to bring distant planets and craters into sharp view.'
        },
        {
          matchType: 'starts',
          answer: 'tornado',
          aliases: ['twister'],
          clue: 'A violently spinning funnel cloud reaching down from a thunderstorm to tear across the plains.'
        },
        {
          matchType: 'starts',
          answer: 'thermometer',
          aliases: [],
          clue: 'A measuring instrument that tells how hot or cold the air, water, or your body is.'
        },
        {
          matchType: 'starts',
          answer: 'trumpet',
          aliases: [],
          clue: 'A bright shiny brass musical instrument with three valves played in fanfares and marching bands.'
        },
        {
          matchType: 'starts',
          answer: 'treasure',
          aliases: [],
          clue: 'A chest overflowing with gleaming gold coins, pearls, and rubies buried by storybook pirates.'
        },
        {
          matchType: 'starts',
          answer: 'thunder',
          aliases: [],
          clue: 'The deep booming rumble that rolls across the sky moments after a flash of lightning.'
        },
        {
          matchType: 'starts',
          answer: 'theater',
          aliases: ['theatre'],
          clue: 'A building with rows of seats facing a stage or giant screen where audiences watch plays or movies.'
        },
        {
          matchType: 'starts',
          answer: 'tortoise',
          aliases: [],
          clue: 'A slow, dome-shelled land reptile with sturdy legs that can live for more than a hundred years.'
        },
        {
          matchType: 'starts',
          answer: 'toucan',
          aliases: [],
          clue: 'A vibrant rainforest bird unmistakable for its giant, lightweight, rainbow-colored beak.'
        },
        {
          matchType: 'starts',
          answer: 'triangle',
          aliases: [],
          clue: 'A flat shape with three straight sides, or a shiny bent metal bar struck with a wand in an orchestra.'
        },
        {
          matchType: 'starts',
          answer: 'trampoline',
          aliases: [],
          clue: 'A stretchy fabric mat hooked to metal springs inside a frame for bouncing high into the air.'
        },
        {
          matchType: 'starts',
          answer: 'tsunami',
          aliases: [],
          clue: 'A giant, fast-traveling ocean wave triggered by an underwater volcanic eruption or seabed quake.'
        },
        {
          matchType: 'starts',
          answer: 'tundra',
          aliases: [],
          clue: 'A frigid, treeless northern landscape where the soil stays frozen deep underground most of the year.'
        },
        {
          matchType: 'starts',
          answer: 'tambourine',
          aliases: [],
          clue: 'A handheld round percussion hoop lined with tiny jingling metal discs shaken or tapped to the beat.'
        },
        {
          matchType: 'starts',
          answer: 'tarantula',
          aliases: [],
          clue: 'A large, fuzzy, eight-legged spider that burrows underground and hunts insects at night.'
        },
        {
          matchType: 'starts',
          answer: 'troll',
          aliases: [],
          clue: 'A gruff magical creature from Scandinavian fairy tales often hiding beneath a wooden bridge.'
        },
        {
          matchType: 'starts',
          answer: 'trophy',
          aliases: [],
          clue: 'A gleaming gold or silver cup awarded to the champion team or winner of a big tournament.'
        },
        {
          matchType: 'starts',
          answer: 'tadpole',
          aliases: [],
          clue: 'A tiny swimming baby frog with a round head and a wiggly tail before its legs sprout.'
        },
        {
          matchType: 'starts',
          answer: 'tennis',
          aliases: [],
          clue: 'A court sport where players swing stringed rackets to bounce a fuzzy yellow ball across a low net.'
        },
        {
          matchType: 'starts',
          answer: 'triceratops',
          aliases: [],
          clue: 'A famous plant-eating dinosaur protected by a huge bony neck frill and three sharp facial horns.'
        },
        {
          matchType: 'starts',
          answer: 'tunnel',
          aliases: [],
          clue: 'A long hollow passage bored straight through a mountain or beneath a river for trains and cars.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'umbrella',
          aliases: [],
          clue: 'A folding fabric dome held over your head on a handle to stay dry during a downpour.'
        },
        {
          matchType: 'starts',
          answer: 'unicorn',
          aliases: [],
          clue: 'A magical white horse from legends with a single gleaming spiral horn growing from its forehead.'
        },
        {
          matchType: 'starts',
          answer: 'universe',
          aliases: [],
          clue: 'Everything that exists everywhere, including all stars, planets, galaxies, and empty space.'
        },
        {
          matchType: 'starts',
          answer: 'ukulele',
          aliases: [],
          clue: 'A cheerful small four-stringed Hawaiian instrument that looks like a miniature acoustic guitar.'
        },
        {
          matchType: 'starts',
          answer: 'uniform',
          aliases: [],
          clue: 'A matching outfit worn by firefighters, team players, or students so everyone looks part of the same group.'
        },
        {
          matchType: 'starts',
          answer: 'umpire',
          aliases: [],
          clue: 'The sharp-eyed official standing behind home plate who calls balls, strikes, and outs in baseball.'
        },
        {
          matchType: 'starts',
          answer: 'uranus',
          aliases: [],
          clue: 'The pale blue-green seventh planet from the Sun, famous for spinning completely sideways like a rolling ball.'
        },
        {
          matchType: 'starts',
          answer: 'unicycle',
          aliases: [],
          clue: 'A tricky circus pedal ride balanced on just a single wheel with no handlebars at all.'
        },
        {
          matchType: 'starts',
          answer: 'urchin',
          aliases: ['sea urchin'],
          clue: 'A round, spiky marine animal resembling a tiny pincushion clinging to tide pool rocks.'
        },
        {
          matchType: 'starts',
          answer: 'underground',
          aliases: [],
          clue: 'Hidden deep beneath the soil and rock, where subways rattle, moles dig, and tree roots spread.'
        },
        {
          matchType: 'starts',
          answer: 'underwater',
          aliases: [],
          clue: 'Submerged completely beneath the surface of a pool, lake, or ocean where divers swim.'
        },
        {
          matchType: 'starts',
          answer: 'utensil',
          aliases: [],
          clue: 'A handy kitchen or dining tool, such as a fork, spoon, whisk, or spatula.'
        },
        {
          matchType: 'starts',
          answer: 'ultraviolet',
          aliases: [],
          clue: 'The invisible kind of high-energy sunlight that gives you a sunburn if you forget sunscreen.'
        },
        {
          matchType: 'starts',
          answer: 'upstream',
          aliases: [],
          clue: 'Heading toward the source of a river, pushing right against the flowing current like leaping salmon.'
        },
        {
          matchType: 'starts',
          answer: 'upstairs',
          aliases: [],
          clue: 'On an upper floor of a house or school, reached by climbing a flight of steps.'
        },
        {
          matchType: 'starts',
          answer: 'uncle',
          aliases: [],
          clue: 'The family member who is the brother of your mother or your father.'
        },
        {
          matchType: 'starts',
          answer: 'unusual',
          aliases: [],
          clue: 'A describing word for something rare, surprising, or wonderfully different from the ordinary.'
        },
        {
          matchType: 'starts',
          answer: 'urgent',
          aliases: [],
          clue: 'A word for an emergency or message so important that it must be taken care of immediately.'
        },
        {
          matchType: 'starts',
          answer: 'unfold',
          aliases: [],
          clue: 'To flatten and spread open something creased up, like a giant paper treasure map.'
        },
        {
          matchType: 'starts',
          answer: 'upgrade',
          aliases: [],
          clue: 'To improve a gadget, game character, or bike by switching to newer, stronger parts.'
        },
        {
          matchType: 'starts',
          answer: 'uproar',
          aliases: [],
          clue: 'A loud, wild burst of cheering, shouting, and noisy excitement in a crowded room.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'volcano',
          aliases: [],
          clue: 'A towering cone-shaped mountain with a crater at the top that erupts hot ash and glowing lava.'
        },
        {
          matchType: 'starts',
          answer: 'violin',
          aliases: [],
          clue: 'A compact four-stringed wooden instrument tucked under the chin and played smoothly with a horsehair bow.'
        },
        {
          matchType: 'starts',
          answer: 'venus',
          aliases: [],
          clue: 'The scorching cloud-wrapped second planet from the Sun, shining as the brightest planet in our sky.'
        },
        {
          matchType: 'starts',
          answer: 'viking',
          aliases: [],
          clue: 'A daring medieval Norse sailor and explorer who crossed northern seas in carved wooden longships.'
        },
        {
          matchType: 'starts',
          answer: 'valley',
          aliases: [],
          clue: 'A low stretch of green land nestled peacefully between two tall hills or mountain ridges.'
        },
        {
          matchType: 'starts',
          answer: 'vulture',
          aliases: [],
          clue: 'A large soaring scavenger bird with a featherless head that helps keep nature clean.'
        },
        {
          matchType: 'starts',
          answer: 'vampire',
          aliases: [],
          clue: 'A spooky cape-wearing folklore creature who sleeps in a dark castle all day and dislikes garlic.'
        },
        {
          matchType: 'starts',
          answer: 'voyage',
          aliases: [],
          clue: 'A grand sea expedition or daring journey across the ocean or through deep space.'
        },
        {
          matchType: 'starts',
          answer: 'veterinarian',
          aliases: ['vet'],
          clue: 'A trained animal doctor who checks up on pets, farm creatures, and zoo wildlife to keep them healthy.'
        },
        {
          matchType: 'starts',
          answer: 'vegetable',
          aliases: ['veggie'],
          clue: 'A nutritious edible part of a plant, such as a carrot, spinach leaf, or crisp green pea.'
        },
        {
          matchType: 'starts',
          answer: 'vacuum',
          aliases: ['vacuum cleaner'],
          clue: 'A humming household machine with strong suction that pulls crumbs and dust right out of carpets.'
        },
        {
          matchType: 'starts',
          answer: 'venom',
          aliases: [],
          clue: 'The natural poisonous fluid injected through fangs or stingers by cobras, spiders, and scorpions.'
        },
        {
          matchType: 'starts',
          answer: 'velvet',
          aliases: [],
          clue: 'A luxuriously soft, plush fabric often used to line royal capes and fancy jewelry boxes.'
        },
        {
          matchType: 'starts',
          answer: 'victory',
          aliases: [],
          clue: 'The thrilling triumph of winning a tough game, race, or historic battle.'
        },
        {
          matchType: 'starts',
          answer: 'village',
          aliases: [],
          clue: 'A small cozy countryside community with a handful of cottages, smaller than a town or city.'
        },
        {
          matchType: 'starts',
          answer: 'volleyball',
          aliases: [],
          clue: 'A lively court or beach sport where teams bump and spike a light sphere back and forth over a high net.'
        },
        {
          matchType: 'starts',
          answer: 'vanilla',
          aliases: [],
          clue: 'A sweet fragrant flavoring made from tropical orchid pods, famous in classic creamy white ice cream.'
        },
        {
          matchType: 'starts',
          answer: 'vault',
          aliases: [],
          clue: 'A super-strong steel room with a giant combination lock inside a bank where cash and valuables are stored.'
        },
        {
          matchType: 'starts',
          answer: 'vortex',
          aliases: [],
          clue: 'A spinning funnel of swirling air or water pulling everything swiftly toward its center.'
        },
        {
          matchType: 'starts',
          answer: 'vineyard',
          aliases: [],
          clue: 'A sunny hillside farm planted with neat rows of leafy climbing stems grown to harvest grapes.'
        },
        {
          matchType: 'starts',
          answer: 'viper',
          aliases: [],
          clue: 'A venomous snake equipped with long hinged fangs that fold neatly back inside its mouth.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'waterfall',
          aliases: [],
          clue: 'A roaring cascade where a rushing river plunges dramatically over the edge of a rocky cliff.'
        },
        {
          matchType: 'starts',
          answer: 'whale',
          aliases: [],
          clue: 'The largest mammal ever to live on Earth, gliding through deep oceans and spouting mist from a blowhole.'
        },
        {
          matchType: 'starts',
          answer: 'weather',
          aliases: [],
          clue: 'The daily outdoor conditions of sunshine, wind, temperature, rain, or snow.'
        },
        {
          matchType: 'starts',
          answer: 'walrus',
          aliases: [],
          clue: 'A hefty whiskered Arctic marine mammal with two long white tusks used to haul itself onto sea ice.'
        },
        {
          matchType: 'starts',
          answer: 'windmill',
          aliases: [],
          clue: 'A tall countryside tower with giant spinning blades pushed by breezes to grind grain or make electricity.'
        },
        {
          matchType: 'starts',
          answer: 'woodpecker',
          aliases: [],
          clue: 'A striped forest bird with a tough chisel-like beak that drums rapidly on tree trunks hunting bugs.'
        },
        {
          matchType: 'starts',
          answer: 'whistle',
          aliases: [],
          clue: 'A shrill blowing tool used by sports referees, or a cheerful tune made by puckering your lips.'
        },
        {
          matchType: 'starts',
          answer: 'wilderness',
          aliases: [],
          clue: 'A vast untamed natural area of mountains, rivers, and forests untouched by cities or roads.'
        },
        {
          matchType: 'starts',
          answer: 'wolverine',
          aliases: [],
          clue: 'A fierce, stocky, furry northern predator belonging to the weasel family, famous for its strength.'
        },
        {
          matchType: 'starts',
          answer: 'wagon',
          aliases: [],
          clue: 'A sturdy four-wheeled wooden cart pulled by horses across pioneer trails or by kids along sidewalks.'
        },
        {
          matchType: 'starts',
          answer: 'wasp',
          aliases: [],
          clue: 'A slender stinging flying insect with a narrow waist that builds papery gray nests.'
        },
        {
          matchType: 'starts',
          answer: 'walnut',
          aliases: [],
          clue: 'A crunchy tree nut inside a hard round shell whose wrinkled halves look just like a tiny brain.'
        },
        {
          matchType: 'starts',
          answer: 'watercolor',
          aliases: ['watercolour'],
          clue: 'A translucent art paint brushed lightly onto paper with a damp bristle to blend soft pastel hues.'
        },
        {
          matchType: 'starts',
          answer: 'whisper',
          aliases: [],
          clue: 'To speak in a hushed, breathy voice so only the friend right next to you can hear.'
        },
        {
          matchType: 'starts',
          answer: 'wreath',
          aliases: [],
          clue: 'A circular ring woven from fragrant leaves, flowers, or evergreen boughs hung on doors or worn by Greek victors.'
        },
        {
          matchType: 'starts',
          answer: 'warrior',
          aliases: [],
          clue: 'A skilled and courageous fighter celebrated in ancient history and heroic legends.'
        },
        {
          matchType: 'starts',
          answer: 'waffle',
          aliases: [],
          clue: 'A crispy golden breakfast cake baked in a grid-patterned iron so little squares hold sweet syrup.'
        },
        {
          matchType: 'starts',
          answer: 'whirlpool',
          aliases: [],
          clue: 'A powerful spiraling circle of rushing sea or river water pulling floating leaves toward its hollow middle.'
        },
        {
          matchType: 'starts',
          answer: 'workshop',
          aliases: [],
          clue: 'A busy room filled with benches, hammers, and saws where craftspeople invent, carve, and repair things.'
        },
        {
          matchType: 'starts',
          answer: 'witch',
          aliases: [],
          clue: 'A fairy-tale spellcaster wearing a pointed hat who brews bubbling potions and flies on a broomstick.'
        },
        {
          matchType: 'starts',
          answer: 'wand',
          aliases: [],
          clue: 'A slender enchanted wooden stick waved by fairies and sorcerers to spark magical spells.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'xylophone',
          aliases: [],
          clue: 'A cheerful musical percussion instrument made of graduated wooden bars tapped with small mallets.'
        },
        {
          matchType: 'starts',
          answer: 'x-ray',
          aliases: ['xray', 'x-rays', 'xrays'],
          clue: 'A special hospital picture that lets doctors see right through skin to check your bones.'
        },
        {
          matchType: 'contains',
          answer: 'galaxy',
          aliases: [],
          clue: 'A gigantic swirling city of billions of stars, planets, and cosmic dust in space, like our Milky Way.'
        },
        {
          matchType: 'contains',
          answer: 'oxygen',
          aliases: [],
          clue: 'The invisible life-giving gas in Earth\'s air that people and animals breathe in with every breath.'
        },
        {
          matchType: 'contains',
          answer: 'hexagon',
          aliases: [],
          clue: 'A flat six-sided geometric polygon shaped exactly like the wax cells inside a beehive.'
        },
        {
          matchType: 'contains',
          answer: 'explorer',
          aliases: [],
          clue: 'A bold adventurer who journeys into uncharted continents, deep seas, or outer space to make discoveries.'
        },
        {
          matchType: 'contains',
          answer: 'experiment',
          aliases: [],
          clue: 'A careful scientific test performed in a classroom or lab to find out whether an idea is true.'
        },
        {
          matchType: 'contains',
          answer: 'exhibit',
          aliases: ['exhibition'],
          clue: 'A curated public display of dinosaur fossils, artwork, or ancient treasures set up inside a museum.'
        },
        {
          matchType: 'contains',
          answer: 'flexible',
          aliases: [],
          clue: 'Able to bend, stretch, and twist smoothly without snapping, like a gymnast or a garden hose.'
        },
        {
          matchType: 'contains',
          answer: 'textbook',
          aliases: [],
          clue: 'A sturdy school volume packed with chapters, diagrams, and lessons for studying a subject.'
        },
        {
          matchType: 'contains',
          answer: 'sphinx',
          aliases: [],
          clue: 'A monumental ancient Egyptian statue guarding the desert with a lion\'s body and a royal human head.'
        },
        {
          matchType: 'contains',
          answer: 'phoenix',
          aliases: [],
          clue: 'A fiery mythical bird from ancient legends that rises reborn from its own glowing ashes.'
        },
        {
          matchType: 'contains',
          answer: 'tuxedo',
          aliases: ['tux'],
          clue: 'A sharp black formal suit paired with a crisp bow tie, worn by symphony conductors or at fancy parties.'
        },
        {
          matchType: 'contains',
          answer: 'pixel',
          aliases: [],
          clue: 'A single tiny glowing dot of color that combines with millions of others to display pictures on a screen.'
        },
        {
          matchType: 'contains',
          answer: 'example',
          aliases: [],
          clue: 'A clear sample problem worked out on the board by a teacher to show the class how a method works.'
        },
        {
          matchType: 'contains',
          answer: 'explode',
          aliases: ['burst'],
          clue: 'To blow apart suddenly with a booming flash, the way fireworks light up a holiday sky.'
        },
        {
          matchType: 'contains',
          answer: 'extreme',
          aliases: [],
          clue: 'Reaching the very highest or most intense limit, like freezing polar weather or daring stunt sports.'
        },
        {
          matchType: 'contains',
          answer: 'exercise',
          aliases: ['workout'],
          clue: 'Active physical movement like running, swimming, or jumping rope that builds a strong healthy body.'
        },
        {
          matchType: 'contains',
          answer: 'boxer',
          aliases: [],
          clue: 'A gloved athlete competing inside a roped ring, or a playful muscular breed of short-haired dog.'
        },
        {
          matchType: 'contains',
          answer: 'mailbox',
          aliases: ['postbox', 'letterbox'],
          clue: 'A roadside or porch container with a little flag where letters and postcards are delivered.'
        },
        {
          matchType: 'contains',
          answer: 'extinct',
          aliases: [],
          clue: 'A science word for an entire species of creature, such as the dodo or woolly mammoth, that is gone forever.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yacht',
          aliases: [],
          clue: 'A sleek, luxurious sailboat or motorboat used for ocean racing and holiday cruises.'
        },
        {
          matchType: 'starts',
          answer: 'yak',
          aliases: [],
          clue: 'A shaggy, long-haired wild ox with curving horns that thrives high in the freezing Himalayan mountains.'
        },
        {
          matchType: 'starts',
          answer: 'yam',
          aliases: [],
          clue: 'A sweet, starchy orange root vegetable roasted in ovens and popular at autumn holiday feasts.'
        },
        {
          matchType: 'starts',
          answer: 'yardstick',
          aliases: [],
          clue: 'A long flat wooden measuring ruler stretching exactly thirty-six inches from end to end.'
        },
        {
          matchType: 'starts',
          answer: 'yarn',
          aliases: [],
          clue: 'Spun, colorful soft wool or cotton thread knitted with needles into mittens and scarves.'
        },
        {
          matchType: 'starts',
          answer: 'yawn',
          aliases: [],
          clue: 'To open your mouth wide and take a slow deep breath when you feel sleepy at bedtime.'
        },
        {
          matchType: 'starts',
          answer: 'year',
          aliases: [],
          clue: 'The span of three hundred sixty-five days it takes planet Earth to travel once around the Sun.'
        },
        {
          matchType: 'starts',
          answer: 'yearbook',
          aliases: [],
          clue: 'A hardcover school keepsake album filled with class portraits and memories from a whole grade.'
        },
        {
          matchType: 'starts',
          answer: 'yeast',
          aliases: [],
          clue: 'A tiny living fungus bakers stir into warm bread dough to make tiny gas bubbles so loaves puff up.'
        },
        {
          matchType: 'starts',
          answer: 'yell',
          aliases: [],
          clue: 'To call out loudly at the top of your lungs across a windy playground or sports field.'
        },
        {
          matchType: 'starts',
          answer: 'yellow',
          aliases: [],
          clue: 'The bright primary color of ripe lemons, blooming sunflowers, and school buses.'
        },
        {
          matchType: 'starts',
          answer: 'yelp',
          aliases: [],
          clue: 'A quick, high-pitched bark or squeak let out by a surprised puppy.'
        },
        {
          matchType: 'starts',
          answer: 'yesterday',
          aliases: [],
          clue: 'The name for the calendar day that happened right before today.'
        },
        {
          matchType: 'starts',
          answer: 'yeti',
          aliases: ['abominable snowman'],
          clue: 'A mysterious giant furry ape-like legend said to leave huge footprints in Himalayan snow.'
        },
        {
          matchType: 'starts',
          answer: 'yield',
          aliases: [],
          clue: 'The word on a triangular road sign telling drivers to slow down and let oncoming cars go first.'
        },
        {
          matchType: 'starts',
          answer: 'yodel',
          aliases: [],
          clue: 'A playful Alpine style of singing that leaps rapidly back and forth between low and high notes.'
        },
        {
          matchType: 'starts',
          answer: 'yoga',
          aliases: [],
          clue: 'A calming ancient practice of mindful breathing and balance poses like tree, cobra, and downward dog.'
        },
        {
          matchType: 'starts',
          answer: 'yogurt',
          aliases: ['yoghurt'],
          clue: 'A thick, creamy tangy snack made from cultured milk and often topped with fresh berries and granola.'
        },
        {
          matchType: 'starts',
          answer: 'yolk',
          aliases: [],
          clue: 'The round bright golden-orange center sitting inside a cracked chicken egg.'
        },
        {
          matchType: 'starts',
          answer: 'young',
          aliases: [],
          clue: 'Being in the early part of life, like a playful puppy, sapling, or elementary school student.'
        },
        {
          matchType: 'starts',
          answer: 'yoyo',
          aliases: ['yo-yo'],
          clue: 'A classic spinning spool toy looped on a string that zips down and climbs smoothly back to your hand.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zebra',
          aliases: [],
          clue: 'A wild African equine covered from nose to hoof in dazzling black-and-white stripes.'
        },
        {
          matchType: 'starts',
          answer: 'zero',
          aliases: ['naught', 'nought'],
          clue: 'The oval math digit representing none at all, sitting right before one on a number line.'
        },
        {
          matchType: 'starts',
          answer: 'zipper',
          aliases: ['zip'],
          clue: 'A sliding row of interlocking metal or plastic teeth that fastens jackets, boots, and backpacks.'
        },
        {
          matchType: 'starts',
          answer: 'zoo',
          aliases: ['zoological park'],
          clue: 'A wildlife park where families can stroll along pathways visiting animals from every continent.'
        },
        {
          matchType: 'starts',
          answer: 'zombie',
          aliases: [],
          clue: 'A shuffling, spooky storybook monster that rises from the grave in Halloween movies.'
        },
        {
          matchType: 'starts',
          answer: 'zigzag',
          aliases: [],
          clue: 'A jagged pattern or winding trail that darts sharply back and forth at pointed angles.'
        },
        {
          matchType: 'starts',
          answer: 'zucchini',
          aliases: ['courgette'],
          clue: 'A smooth dark-green garden squash shaped like a cucumber and baked or grilled in warm dishes.'
        },
        {
          matchType: 'starts',
          answer: 'zeppelin',
          aliases: ['blimp', 'airship'],
          clue: 'A colossal cigar-shaped floating aircraft filled with lighter-than-air gas that drifts slowly across the sky.'
        },
        {
          matchType: 'starts',
          answer: 'zoologist',
          aliases: [],
          clue: 'A scientist who dedicates their career to studying wild animals, their habits, and how to protect them.'
        },
        {
          matchType: 'starts',
          answer: 'zone',
          aliases: [],
          clue: 'A specially marked region or belt, like a quiet school safety area or one of Earth\'s time regions.'
        },
        {
          matchType: 'contains',
          answer: 'blizzard',
          aliases: [],
          clue: 'A fierce winter storm with howling winds and blinding swirling snowdrifts.'
        },
        {
          matchType: 'contains',
          answer: 'puzzle',
          aliases: [],
          clue: 'A clever brain teaser or game where you piece clues together to solve a mystery or finish a picture.'
        },
        {
          matchType: 'contains',
          answer: 'lizard',
          aliases: [],
          clue: 'A scaly four-legged reptile with a slender tail that loves basking on sun-warmed rocks.'
        },
        {
          matchType: 'contains',
          answer: 'wizard',
          aliases: ['sorcerer'],
          clue: 'A wise robed magic-maker in fantasy adventures who casts spells using a staff and ancient spellbooks.'
        },
        {
          matchType: 'contains',
          answer: 'gazelle',
          aliases: [],
          clue: 'A swift, graceful antelope with slender curved horns that bounds across open African plains.'
        },
        {
          matchType: 'contains',
          answer: 'chimpanzee',
          aliases: ['chimp'],
          clue: 'An intelligent great ape of African forests that climbs high canopies and uses twigs as tools.'
        },
        {
          matchType: 'contains',
          answer: 'horizon',
          aliases: [],
          clue: 'The faraway line where the bright sky appears to touch the flat ocean or distant land.'
        },
        {
          matchType: 'contains',
          answer: 'bronze',
          aliases: [],
          clue: 'A gleaming reddish-brown metal alloy forged for ancient statues and third-place Olympic medals.'
        },
        {
          matchType: 'contains',
          answer: 'maze',
          aliases: ['labyrinth'],
          clue: 'A tricky network of twisting hedges or corridors packed with dead ends where you hunt for the exit.'
        },
        {
          matchType: 'contains',
          answer: 'jazz',
          aliases: [],
          clue: 'An energetic style of music featuring trumpets and saxophones where players invent melodies on the spot.'
        },
        {
          matchType: 'contains',
          answer: 'breeze',
          aliases: [],
          clue: 'A light, gentle gust of fresh air that rustles tree leaves and cools you on a sunny afternoon.'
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
