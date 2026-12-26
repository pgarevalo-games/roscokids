(function (global) {
  'use strict';

  const BANK_DATA = {
    '13+': {
      A: [
        {
          matchType: 'starts',
          answer: 'algorithm',
          aliases: ['algorithms'],
          clue: 'A step-by-step set of rules or instructions a computer follows to solve a problem.'
        },
        {
          matchType: 'starts',
          answer: 'acceleration',
          aliases: [],
          clue: 'The rate at which an object\'s velocity changes over time, whether speeding up, slowing down, or changing direction.'
        },
        {
          matchType: 'starts',
          answer: 'allele',
          aliases: ['alleles'],
          clue: 'One of two or more alternative versions of a gene that occupy the same position on a chromosome.'
        },
        {
          matchType: 'starts',
          answer: 'alliteration',
          aliases: [],
          clue: 'A literary device in which closely connected words begin with the same consonant sound.'
        },
        {
          matchType: 'starts',
          answer: 'allegory',
          aliases: [],
          clue: 'A story, poem, or artwork whose characters and events symbolize deeper moral, political, or philosophical meanings.'
        },
        {
          matchType: 'starts',
          answer: 'antibody',
          aliases: ['antibodies'],
          clue: 'A Y-shaped protein produced by the immune system to recognize and neutralize foreign invaders like bacteria or viruses.'
        },
        {
          matchType: 'starts',
          answer: 'archipelago',
          aliases: [],
          clue: 'A chain or cluster of islands grouped together in a sea or ocean.'
        },
        {
          matchType: 'starts',
          answer: 'atmosphere',
          aliases: [],
          clue: 'The protective envelope of gases surrounding a planet, held in place by gravity.'
        },
        {
          matchType: 'starts',
          answer: 'anarchy',
          aliases: [],
          clue: 'A state of society without government, formal authority, or binding political hierarchy.'
        },
        {
          matchType: 'starts',
          answer: 'anthropology',
          aliases: [],
          clue: 'The scientific study of human societies, cultures, origins, and biological development across time.'
        },
        {
          matchType: 'starts',
          answer: 'amplitude',
          aliases: [],
          clue: 'The maximum displacement of a wave from its rest position to its crest or trough.'
        },
        {
          matchType: 'starts',
          answer: 'acropolis',
          aliases: [],
          clue: 'The fortified hilltop citadel of an ancient Greek city-state, most famously crowned by the Parthenon in Athens.'
        },
        {
          matchType: 'starts',
          answer: 'algebra',
          aliases: [],
          clue: 'The branch of mathematics that uses letters and symbols to represent unknown quantities and solve equations.'
        },
        {
          matchType: 'starts',
          answer: 'anemia',
          aliases: ['anaemia'],
          clue: 'A medical condition caused by a shortage of healthy red blood cells or oxygen-carrying protein in the blood.'
        },
        {
          matchType: 'starts',
          answer: 'amendment',
          aliases: ['amendments'],
          clue: 'A formal change or addition made to a constitution, law, or official legal document.'
        },
        {
          matchType: 'starts',
          answer: 'armistice',
          aliases: [],
          clue: 'A formal agreement between warring sides to stop fighting, often as a step toward a peace treaty.'
        },
        {
          matchType: 'starts',
          answer: 'artifact',
          aliases: ['artefact', 'artifacts', 'artefacts'],
          clue: 'An object made or shaped by humans in the past, studied by researchers for clues about earlier civilizations.'
        },
        {
          matchType: 'starts',
          answer: 'autotroph',
          aliases: ['autotrophs'],
          clue: 'An organism, such as a green plant or alga, that produces its own food from sunlight or inorganic chemicals.'
        },
        {
          matchType: 'starts',
          answer: 'altruism',
          aliases: [],
          clue: 'Unselfish concern for the well-being of others, acting to help them without expecting personal reward.'
        },
        {
          matchType: 'starts',
          answer: 'aesthetics',
          aliases: ['esthetics'],
          clue: 'The branch of philosophy concerned with beauty, artistic taste, and how we judge works of art.'
        },
        {
          matchType: 'starts',
          answer: 'ambivalent',
          aliases: [],
          clue: 'Having mixed, conflicting, or contradictory feelings about the same person, idea, or decision.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'barometer',
          aliases: [],
          clue: 'A scientific instrument used to measure atmospheric pressure and help forecast changes in the weather.'
        },
        {
          matchType: 'starts',
          answer: 'biodiversity',
          aliases: [],
          clue: 'The variety of living species, genetic differences, and ecosystems found within a habitat or across the planet.'
        },
        {
          matchType: 'starts',
          answer: 'bioluminescence',
          aliases: [],
          clue: 'The natural production and emission of visible light by living organisms such as fireflies and deep-sea anglerfish.'
        },
        {
          matchType: 'starts',
          answer: 'bureaucracy',
          aliases: [],
          clue: 'A system of administration organized into specialized departments and governed by fixed rules, records, and official procedures.'
        },
        {
          matchType: 'starts',
          answer: 'baroque',
          aliases: [],
          clue: 'An ornate seventeenth-century European style of art, architecture, and music known for drama, grandeur, and intricate detail.'
        },
        {
          matchType: 'starts',
          answer: 'ballad',
          aliases: [],
          clue: 'A narrative poem or song, often written in short stanzas, that tells a dramatic folk tale or tragic story.'
        },
        {
          matchType: 'starts',
          answer: 'binary',
          aliases: [],
          clue: 'The base-two number system using only zeroes and ones that underpins digital computing.'
        },
        {
          matchType: 'starts',
          answer: 'biome',
          aliases: ['biomes'],
          clue: 'A large ecological region of Earth, such as tundra, savanna, or rainforest, defined by its climate and native life.'
        },
        {
          matchType: 'starts',
          answer: 'boycott',
          aliases: [],
          clue: 'An organized refusal to buy goods from or do business with a company or country as a form of protest.'
        },
        {
          matchType: 'starts',
          answer: 'bourgeoisie',
          aliases: [],
          clue: 'In European history and sociology, the property-owning middle class that rose to prominence with commerce and industry.'
        },
        {
          matchType: 'starts',
          answer: 'bandwidth',
          aliases: [],
          clue: 'The maximum rate at which data can be transmitted over an internet connection or communication channel.'
        },
        {
          matchType: 'starts',
          answer: 'buoyancy',
          aliases: [],
          clue: 'The upward force exerted by a fluid that opposes an object\'s weight and allows ships to float.'
        },
        {
          matchType: 'starts',
          answer: 'biosphere',
          aliases: [],
          clue: 'The global zone of Earth\'s crust, waters, and lower air where all known life exists.'
        },
        {
          matchType: 'starts',
          answer: 'bicameral',
          aliases: [],
          clue: 'Describing a legislature divided into two separate chambers or houses, such as a Senate and a House of Representatives.'
        },
        {
          matchType: 'starts',
          answer: 'biography',
          aliases: [],
          clue: 'A detailed nonfiction account of a person\'s life written by someone else.'
        },
        {
          matchType: 'starts',
          answer: 'binomial',
          aliases: [],
          clue: 'An algebraic expression containing exactly two terms, or the two-part Latin system used to name species.'
        },
        {
          matchType: 'starts',
          answer: 'budget',
          aliases: [],
          clue: 'A financial plan estimating expected income and expenses over a set period of time.'
        },
        {
          matchType: 'starts',
          answer: 'benevolent',
          aliases: [],
          clue: 'Well-meaning, kind, and motivated by a desire to do good for others.'
        },
        {
          matchType: 'starts',
          answer: 'ballistics',
          aliases: [],
          clue: 'The branch of physics that studies the flight, trajectory, and impact of launched projectiles and rockets.'
        },
        {
          matchType: 'starts',
          answer: 'botany',
          aliases: [],
          clue: 'The branch of biological science devoted to the study of plants, their structure, and their life cycles.'
        },
        {
          matchType: 'starts',
          answer: 'blueprint',
          aliases: ['blueprints'],
          clue: 'A detailed technical drawing or architectural plan used as a guide for constructing a structure or executing a project.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'catalyst',
          aliases: ['catalysts'],
          clue: 'A substance that speeds up a chemical reaction without being permanently consumed in the process.'
        },
        {
          matchType: 'starts',
          answer: 'chromosome',
          aliases: ['chromosomes'],
          clue: 'A thread-like structure of coiled genetic material and protein found inside a cell\'s nucleus.'
        },
        {
          matchType: 'starts',
          answer: 'capitalism',
          aliases: [],
          clue: 'An economic system in which trade, industry, and production are largely owned by private individuals competing for profit.'
        },
        {
          matchType: 'starts',
          answer: 'constitution',
          aliases: [],
          clue: 'The supreme written or unwritten set of fundamental principles and laws that establishes how a nation is governed.'
        },
        {
          matchType: 'starts',
          answer: 'chlorophyll',
          aliases: [],
          clue: 'The green pigment in plant cells that absorbs sunlight to power food production.'
        },
        {
          matchType: 'starts',
          answer: 'cinematography',
          aliases: [],
          clue: 'The art and craft of capturing motion pictures on camera, including framing, lens choice, lighting, and movement.'
        },
        {
          matchType: 'starts',
          answer: 'compiler',
          aliases: ['compilers'],
          clue: 'A software program that translates human-readable source code into machine code a processor can run directly.'
        },
        {
          matchType: 'starts',
          answer: 'conduction',
          aliases: [],
          clue: 'The transfer of heat or electricity directly through a material via particle collisions, without the bulk material moving.'
        },
        {
          matchType: 'starts',
          answer: 'covalent',
          aliases: [],
          clue: 'Describing a strong chemical bond formed when two atoms share one or more pairs of electrons.'
        },
        {
          matchType: 'starts',
          answer: 'cartography',
          aliases: [],
          clue: 'The science and craft of designing, drawing, and producing maps.'
        },
        {
          matchType: 'starts',
          answer: 'catharsis',
          aliases: [],
          clue: 'The intense emotional release and renewal an audience feels at the climax of a tragedy.'
        },
        {
          matchType: 'starts',
          answer: 'colonialism',
          aliases: [],
          clue: 'The practice of a country acquiring political control over distant lands, settling them, and exploiting their resources.'
        },
        {
          matchType: 'starts',
          answer: 'cytoplasm',
          aliases: [],
          clue: 'The gel-like fluid filling the inside of a cell that surrounds and supports its organelles.'
        },
        {
          matchType: 'starts',
          answer: 'caliphate',
          aliases: [],
          clue: 'A historic Islamic state or empire ruled by a political and religious successor to Muhammad.'
        },
        {
          matchType: 'starts',
          answer: 'censorship',
          aliases: [],
          clue: 'The official suppression or removal of books, films, news, or speech judged unacceptable by authorities.'
        },
        {
          matchType: 'starts',
          answer: 'centripetal',
          aliases: [],
          clue: 'Describing the inward force that keeps a moving object following a curved or circular path.'
        },
        {
          matchType: 'starts',
          answer: 'chronology',
          aliases: [],
          clue: 'The arrangement of historical events in the exact order in which they occurred over time.'
        },
        {
          matchType: 'starts',
          answer: 'climax',
          aliases: [],
          clue: 'The turning point of highest tension and drama in the plot of a story, play, or film.'
        },
        {
          matchType: 'starts',
          answer: 'cryptography',
          aliases: [],
          clue: 'The practice of securing messages and data by encoding them so only authorized readers can decipher them.'
        },
        {
          matchType: 'starts',
          answer: 'combustion',
          aliases: [],
          clue: 'A rapid chemical reaction between a fuel and oxygen that releases heat and usually light.'
        },
        {
          matchType: 'starts',
          answer: 'consensus',
          aliases: [],
          clue: 'General agreement reached by the members of a group after discussion and compromise.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'democracy',
          aliases: [],
          clue: 'A system of government in which supreme power rests with the citizens, exercised directly or through elected representatives.'
        },
        {
          matchType: 'starts',
          answer: 'diffusion',
          aliases: [],
          clue: 'The passive movement of particles from a region of higher concentration to a region of lower concentration.'
        },
        {
          matchType: 'starts',
          answer: 'dystopia',
          aliases: [],
          clue: 'An imagined future society characterized by oppression, surveillance, environmental collapse, or severe injustice.'
        },
        {
          matchType: 'starts',
          answer: 'diffraction',
          aliases: [],
          clue: 'The bending and spreading of light, sound, or water waves as they pass around an obstacle or through a narrow gap.'
        },
        {
          matchType: 'starts',
          answer: 'diplomacy',
          aliases: [],
          clue: 'The art of conducting negotiations and maintaining peaceful relations between nations.'
        },
        {
          matchType: 'starts',
          answer: 'density',
          aliases: [],
          clue: 'The measure of how much mass is packed into a given unit of volume.'
        },
        {
          matchType: 'starts',
          answer: 'dialect',
          aliases: ['dialects'],
          clue: 'A regional or social variety of a language with its own distinctive vocabulary, grammar, and pronunciation.'
        },
        {
          matchType: 'starts',
          answer: 'dynasty',
          aliases: [],
          clue: 'A sequence of rulers from the same royal family who hold power over multiple generations.'
        },
        {
          matchType: 'starts',
          answer: 'deforestation',
          aliases: [],
          clue: 'The large-scale clearing or destruction of woodland areas for farming, logging, or urban expansion.'
        },
        {
          matchType: 'starts',
          answer: 'debugging',
          aliases: ['debug'],
          clue: 'The process of locating, diagnosing, and fixing errors or faults in computer software.'
        },
        {
          matchType: 'starts',
          answer: 'dopamine',
          aliases: [],
          clue: 'A brain neurotransmitter closely linked to motivation, movement, pleasure, and the reward system.'
        },
        {
          matchType: 'starts',
          answer: 'delta',
          aliases: [],
          clue: 'A fan-shaped landform of deposited sediment formed where a river slows down and empties into a sea or lake.'
        },
        {
          matchType: 'starts',
          answer: 'dialogue',
          aliases: ['dialog'],
          clue: 'Spoken conversation exchanged between two or more characters in a book, play, or film.'
        },
        {
          matchType: 'starts',
          answer: 'deflation',
          aliases: [],
          clue: 'A sustained drop in the general price level of goods and services across an economy.'
        },
        {
          matchType: 'starts',
          answer: 'diaspora',
          aliases: [],
          clue: 'The scattering or migration of a people away from their ancestral homeland to communities across the world.'
        },
        {
          matchType: 'starts',
          answer: 'decibel',
          aliases: ['decibels'],
          clue: 'The logarithmic unit used to measure the intensity or loudness of sound.'
        },
        {
          matchType: 'starts',
          answer: 'derivative',
          aliases: [],
          clue: 'In calculus, a measure of the instantaneous rate of change of a mathematical function at a given point.'
        },
        {
          matchType: 'starts',
          answer: 'dormant',
          aliases: [],
          clue: 'Temporarily inactive or in a state of suspended growth, used of seeds, hibernating animals, or quiet volcanoes.'
        },
        {
          matchType: 'starts',
          answer: 'dogma',
          aliases: [],
          clue: 'A principle or set of beliefs laid down by an authority as undeniably true and not open to question.'
        },
        {
          matchType: 'starts',
          answer: 'dichotomy',
          aliases: [],
          clue: 'A sharp division or contrast between two things represented as completely opposed or distinct.'
        },
        {
          matchType: 'starts',
          answer: 'deciduous',
          aliases: [],
          clue: 'Describing trees and shrubs that shed their leaves each autumn before the winter season.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'ecosystem',
          aliases: ['ecosystems'],
          clue: 'A biological community of interacting organisms together with their physical nonliving environment.'
        },
        {
          matchType: 'starts',
          answer: 'entropy',
          aliases: [],
          clue: 'A thermodynamic measure of the disorder or randomness within a physical system.'
        },
        {
          matchType: 'starts',
          answer: 'enzyme',
          aliases: ['enzymes'],
          clue: 'A biological protein that speeds up specific chemical reactions inside living cells.'
        },
        {
          matchType: 'starts',
          answer: 'eukaryote',
          aliases: ['eukaryotes'],
          clue: 'Any organism whose cells contain a membrane-bound nucleus and specialized organelles.'
        },
        {
          matchType: 'starts',
          answer: 'epicenter',
          aliases: ['epicentre'],
          clue: 'The point on Earth\'s surface directly above the underground origin of an earthquake.'
        },
        {
          matchType: 'starts',
          answer: 'embargo',
          aliases: [],
          clue: 'An official government ban restricting trade or commercial activity with a particular foreign country.'
        },
        {
          matchType: 'starts',
          answer: 'encryption',
          aliases: [],
          clue: 'The process of scrambling readable information into secret code to protect it from unauthorized access.'
        },
        {
          matchType: 'starts',
          answer: 'erosion',
          aliases: [],
          clue: 'The gradual wearing away and transport of rock and soil by wind, water, ice, or gravity.'
        },
        {
          matchType: 'starts',
          answer: 'empathy',
          aliases: [],
          clue: 'The ability to understand and share the feelings and perspective of another person.'
        },
        {
          matchType: 'starts',
          answer: 'euphemism',
          aliases: [],
          clue: 'A mild or indirect expression substituted for a harsh, blunt, or unpleasant term.'
        },
        {
          matchType: 'starts',
          answer: 'elegy',
          aliases: [],
          clue: 'A mournful, reflective poem written to grieve or honor someone who has died.'
        },
        {
          matchType: 'starts',
          answer: 'electrolysis',
          aliases: [],
          clue: 'The process of passing voltage from a power source through a liquid to split a chemical compound into its elements.'
        },
        {
          matchType: 'starts',
          answer: 'entrepreneur',
          aliases: ['entrepreneurs'],
          clue: 'A person who organizes, launches, and takes on the financial risk of starting a new business venture.'
        },
        {
          matchType: 'starts',
          answer: 'epilogue',
          aliases: ['epilog'],
          clue: 'A short concluding section at the end of a book or play that reveals what happens after the main story finishes.'
        },
        {
          matchType: 'starts',
          answer: 'equilibrium',
          aliases: [],
          clue: 'A balanced state in which opposing forces, chemical rates, or market supply and demand cancel each other out.'
        },
        {
          matchType: 'starts',
          answer: 'enlightenment',
          aliases: [],
          clue: 'The eighteenth-century European intellectual movement that championed reason, science, individual liberty, and questioning absolute authority.'
        },
        {
          matchType: 'starts',
          answer: 'electron',
          aliases: ['electrons'],
          clue: 'A negatively charged subatomic particle that moves in a cloud around an atomic nucleus.'
        },
        {
          matchType: 'starts',
          answer: 'esophagus',
          aliases: ['oesophagus'],
          clue: 'The muscular tube that carries swallowed food and liquids from the throat down to the stomach.'
        },
        {
          matchType: 'starts',
          answer: 'empirical',
          aliases: [],
          clue: 'Based on direct observation, measurement, and experimentation rather than pure theory or guesswork.'
        },
        {
          matchType: 'starts',
          answer: 'ephemeral',
          aliases: [],
          clue: 'Lasting for only a very brief period of time; short-lived and fleeting.'
        },
        {
          matchType: 'starts',
          answer: 'estuary',
          aliases: [],
          clue: 'The tidal mouth of a large river where fresh water meets and mixes with salty ocean water.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'feudalism',
          aliases: [],
          clue: 'The medieval European social and political system in which lords granted land to vassals in exchange for loyalty and military service.'
        },
        {
          matchType: 'starts',
          answer: 'fission',
          aliases: [],
          clue: 'The nuclear reaction in which a heavy atomic nucleus splits into lighter nuclei, releasing huge amounts of energy.'
        },
        {
          matchType: 'starts',
          answer: 'foreshadowing',
          aliases: [],
          clue: 'A storytelling technique in which an author drops early hints or clues about events that will unfold later in the plot.'
        },
        {
          matchType: 'starts',
          answer: 'friction',
          aliases: [],
          clue: 'The resistive force that opposes motion when two surfaces slide or try to slide against each other.'
        },
        {
          matchType: 'starts',
          answer: 'firewall',
          aliases: [],
          clue: 'A network security system that monitors and filters incoming and outgoing digital traffic to block unauthorized access.'
        },
        {
          matchType: 'starts',
          answer: 'frequency',
          aliases: [],
          clue: 'The number of complete wave cycles that pass a fixed point in one second, measured in hertz.'
        },
        {
          matchType: 'starts',
          answer: 'fermentation',
          aliases: [],
          clue: 'An anaerobic metabolic process by which yeast or bacteria break down sugars into alcohol, gases, or organic acids.'
        },
        {
          matchType: 'starts',
          answer: 'fascism',
          aliases: [],
          clue: 'A far-right authoritarian political ideology marked by dictatorial leadership, extreme nationalism, and forcible suppression of opposition.'
        },
        {
          matchType: 'starts',
          answer: 'fossil',
          aliases: ['fossils'],
          clue: 'The preserved remains, impression, or trace of an ancient organism embedded in sedimentary rock.'
        },
        {
          matchType: 'starts',
          answer: 'fresco',
          aliases: [],
          clue: 'A mural painting technique in which pigments are applied rapidly onto newly laid wet plaster.'
        },
        {
          matchType: 'starts',
          answer: 'franchise',
          aliases: [],
          clue: 'Either the legal right to vote in public elections or a license to operate a business under an established company\'s brand.'
        },
        {
          matchType: 'starts',
          answer: 'fjord',
          aliases: ['fjords'],
          clue: 'A long, deep, narrow coastal inlet carved by ancient glaciers and bordered by steep rocky cliffs.'
        },
        {
          matchType: 'starts',
          answer: 'fusion',
          aliases: [],
          clue: 'The nuclear process powering stars, in which light atomic nuclei combine under extreme heat and pressure to form a heavier nucleus.'
        },
        {
          matchType: 'starts',
          answer: 'fallacy',
          aliases: [],
          clue: 'A flaw or error in reasoning that makes an argument logically invalid, even if it sounds persuasive.'
        },
        {
          matchType: 'starts',
          answer: 'federalism',
          aliases: [],
          clue: 'A system of governance that divides constitutional power between a central national authority and regional states or provinces.'
        },
        {
          matchType: 'starts',
          answer: 'fluorescence',
          aliases: [],
          clue: 'The rapid emission of visible light by a substance after absorbing ultraviolet or other short-wavelength radiation.'
        },
        {
          matchType: 'starts',
          answer: 'famine',
          aliases: [],
          clue: 'An extreme, widespread scarcity of food causing severe hunger and starvation across a region.'
        },
        {
          matchType: 'starts',
          answer: 'fetus',
          aliases: ['foetus'],
          clue: 'An unborn vertebrate mammal in the later stages of development inside the womb, following the embryonic stage.'
        },
        {
          matchType: 'starts',
          answer: 'filibuster',
          aliases: [],
          clue: 'A legislative tactic of prolonging debate with lengthy speeches to delay or block a vote on a bill.'
        },
        {
          matchType: 'starts',
          answer: 'fortissimo',
          aliases: [],
          clue: 'An Italian musical direction instructing performers to play or sing a passage very loudly.'
        },
        {
          matchType: 'starts',
          answer: 'fiscal',
          aliases: [],
          clue: 'Relating to government revenue, taxation, public borrowing, and national spending policy.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'genome',
          aliases: [],
          clue: 'The complete set of genetic instructions contained in an organism\'s DNA.'
        },
        {
          matchType: 'starts',
          answer: 'glacier',
          aliases: ['glaciers'],
          clue: 'A massive, slow-moving river of compacted snow and ice that carves valleys across polar or mountainous terrain.'
        },
        {
          matchType: 'starts',
          answer: 'globalization',
          aliases: ['globalisation'],
          clue: 'The growing interconnectedness of the world\'s economies, cultures, and populations through trade, travel, and digital communication.'
        },
        {
          matchType: 'starts',
          answer: 'gravity',
          aliases: [],
          clue: 'The universal attractive force that pulls masses toward one another and holds planets in orbit around stars.'
        },
        {
          matchType: 'starts',
          answer: 'guild',
          aliases: ['guilds'],
          clue: 'A medieval association of merchants or skilled artisans formed to regulate trade standards and protect mutual interests.'
        },
        {
          matchType: 'starts',
          answer: 'genre',
          aliases: [],
          clue: 'A distinct category of artistic, literary, or musical work defined by shared style, form, or subject matter.'
        },
        {
          matchType: 'starts',
          answer: 'gerrymandering',
          aliases: ['gerrymander'],
          clue: 'The manipulation of electoral district boundaries to give one political party an unfair advantage.'
        },
        {
          matchType: 'starts',
          answer: 'glucose',
          aliases: [],
          clue: 'A simple six-carbon sugar that serves as the primary energy source for cellular respiration in living organisms.'
        },
        {
          matchType: 'starts',
          answer: 'geothermal',
          aliases: [],
          clue: 'Describing renewable heat energy generated and stored beneath Earth\'s crust, tapped through hot springs or deep wells.'
        },
        {
          matchType: 'starts',
          answer: 'guillotine',
          aliases: [],
          clue: 'A tall mechanical device with a heavy falling blade used for executions during the French Revolution.'
        },
        {
          matchType: 'starts',
          answer: 'gothic',
          aliases: [],
          clue: 'Both a medieval architectural style featuring pointed arches and flying buttresses, and a literary tradition of dark suspense and eerie settings.'
        },
        {
          matchType: 'starts',
          answer: 'galaxy',
          aliases: [],
          clue: 'A vast gravitationally bound system containing billions of stars, planets, gas clouds, and dark matter.'
        },
        {
          matchType: 'starts',
          answer: 'gamete',
          aliases: ['gametes'],
          clue: 'A mature reproductive cell, such as a sperm or egg, carrying half the normal number of chromosomes.'
        },
        {
          matchType: 'starts',
          answer: 'gradient',
          aliases: [],
          clue: 'The rate at which a quantity such as elevation, temperature, or chemical concentration changes over distance.'
        },
        {
          matchType: 'starts',
          answer: 'guerrilla',
          aliases: [],
          clue: 'Describing irregular warfare in which small mobile bands use ambushes and raids against a larger traditional army.'
        },
        {
          matchType: 'starts',
          answer: 'gyroscope',
          aliases: [],
          clue: 'A rapidly spinning wheel or rotor mounted so its axis stays steady in space, used for navigation in aircraft and smartphones.'
        },
        {
          matchType: 'starts',
          answer: 'gastronomy',
          aliases: [],
          clue: 'The study and art of cooking, culinary traditions, and the relationship between food and culture.'
        },
        {
          matchType: 'starts',
          answer: 'gregarious',
          aliases: [],
          clue: 'Fond of company and naturally inclined to live in social groups, flocks, or herds.'
        },
        {
          matchType: 'starts',
          answer: 'genotype',
          aliases: [],
          clue: 'The specific genetic makeup of an organism, as opposed to its outward observable traits.'
        },
        {
          matchType: 'starts',
          answer: 'geology',
          aliases: [],
          clue: 'The scientific study of Earth\'s solid rocks, internal structure, and the physical processes that shape it over billions of years.'
        },
        {
          matchType: 'starts',
          answer: 'granite',
          aliases: [],
          clue: 'A hard, coarse-grained igneous rock formed when magma cools slowly deep underground.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'homeostasis',
          aliases: [],
          clue: 'The process by which a living organism keeps its internal conditions, such as body temperature and blood sugar, stable.'
        },
        {
          matchType: 'starts',
          answer: 'hypothesis',
          aliases: [],
          clue: 'A testable, educated prediction proposed to explain an observation and investigated through experiments.'
        },
        {
          matchType: 'starts',
          answer: 'hyperbole',
          aliases: [],
          clue: 'Deliberate, extreme exaggeration used for rhetorical emphasis or comedic effect rather than literal truth.'
        },
        {
          matchType: 'starts',
          answer: 'hemoglobin',
          aliases: ['haemoglobin'],
          clue: 'The iron-rich protein inside red blood cells that binds oxygen in the lungs and carries it throughout the body.'
        },
        {
          matchType: 'starts',
          answer: 'hypotenuse',
          aliases: [],
          clue: 'The longest side of a right-angled triangle, located directly opposite the ninety-degree angle.'
        },
        {
          matchType: 'starts',
          answer: 'hieroglyphics',
          aliases: ['hieroglyphs', 'hieroglyph'],
          clue: 'An ancient Egyptian writing system that combined pictorial symbols and phonetic signs, often carved on temples and monuments.'
        },
        {
          matchType: 'starts',
          answer: 'hegemony',
          aliases: [],
          clue: 'Political, economic, or cultural dominance exercised by one powerful state or group over others.'
        },
        {
          matchType: 'starts',
          answer: 'herbivore',
          aliases: ['herbivores'],
          clue: 'An animal anatomically adapted to feed primarily on plants rather than meat.'
        },
        {
          matchType: 'starts',
          answer: 'hardware',
          aliases: [],
          clue: 'The physical electronic and mechanical components of a computer system, such as the processor, memory, and motherboard.'
        },
        {
          matchType: 'starts',
          answer: 'humanism',
          aliases: [],
          clue: 'A Renaissance intellectual movement focused on individual potential, classical scholarship, and earthly achievement rather than purely medieval theology.'
        },
        {
          matchType: 'starts',
          answer: 'hydrolysis',
          aliases: [],
          clue: 'A chemical reaction in which a water molecule breaks a larger compound apart into smaller pieces.'
        },
        {
          matchType: 'starts',
          answer: 'hormone',
          aliases: ['hormones'],
          clue: 'A chemical messenger secreted by glands into the bloodstream to regulate growth, mood, or metabolism in distant organs.'
        },
        {
          matchType: 'starts',
          answer: 'halogen',
          aliases: ['halogens'],
          clue: 'Any of the highly reactive nonmetallic elements in group seventeen of the periodic table, including fluorine, chlorine, and iodine.'
        },
        {
          matchType: 'starts',
          answer: 'hemisphere',
          aliases: [],
          clue: 'One half of a spherical body, such as Earth\'s northern and southern halves or the left and right halves of the brain.'
        },
        {
          matchType: 'starts',
          answer: 'heresy',
          aliases: [],
          clue: 'A religious belief or teaching that contradicts the official doctrine of an established church.'
        },
        {
          matchType: 'starts',
          answer: 'heuristic',
          aliases: ['heuristics'],
          clue: 'A practical mental shortcut or rule-of-thumb method used to solve a complex problem quickly when a perfect answer is impractical.'
        },
        {
          matchType: 'starts',
          answer: 'hubris',
          aliases: [],
          clue: 'Excessive pride or reckless arrogance that often leads to the downfall of a tragic hero.'
        },
        {
          matchType: 'starts',
          answer: 'heliocentric',
          aliases: [],
          clue: 'Describing the astronomical model proposed by Copernicus in which Earth and the other planets orbit the Sun.'
        },
        {
          matchType: 'starts',
          answer: 'hologram',
          aliases: [],
          clue: 'A three-dimensional image recorded and projected using interfering laser light beams.'
        },
        {
          matchType: 'starts',
          answer: 'histogram',
          aliases: [],
          clue: 'A bar-style statistical graph showing how continuous numerical data are distributed across adjacent intervals.'
        },
        {
          matchType: 'starts',
          answer: 'hyperinflation',
          aliases: [],
          clue: 'Out-of-control, rapid price increases in an economy that quickly destroy the purchasing power of a currency.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'isotope',
          aliases: ['isotopes'],
          clue: 'One of two or more forms of the same chemical element whose atoms have equal protons but different numbers of neutrons.'
        },
        {
          matchType: 'starts',
          answer: 'inertia',
          aliases: [],
          clue: 'The tendency of an object to remain at rest or keep moving at constant velocity unless acted upon by an external force.'
        },
        {
          matchType: 'starts',
          answer: 'inflation',
          aliases: [],
          clue: 'A sustained rise in the average price level of goods and services, reducing what each unit of currency can buy.'
        },
        {
          matchType: 'starts',
          answer: 'imperialism',
          aliases: [],
          clue: 'A policy in which a powerful nation extends its rule or influence over foreign territories through diplomacy, trade, or military force.'
        },
        {
          matchType: 'starts',
          answer: 'irony',
          aliases: [],
          clue: 'A contrast between appearance and reality, such as saying the opposite of what one means or an outcome contrary to expectations.'
        },
        {
          matchType: 'starts',
          answer: 'insulator',
          aliases: ['insulators'],
          clue: 'A material, such as rubber or glass, that strongly resists the flow of heat or electric current.'
        },
        {
          matchType: 'starts',
          answer: 'igneous',
          aliases: [],
          clue: 'Describing rocks formed when molten magma or lava cools and solidifies.'
        },
        {
          matchType: 'starts',
          answer: 'immunity',
          aliases: [],
          clue: 'The body\'s inherited or acquired ability to resist infection by a specific disease-causing organism.'
        },
        {
          matchType: 'starts',
          answer: 'impressionism',
          aliases: [],
          clue: 'A nineteenth-century French painting movement capturing fleeting light, color, and outdoor scenes with loose, visible brushstrokes.'
        },
        {
          matchType: 'starts',
          answer: 'ideology',
          aliases: [],
          clue: 'A coherent system of political, social, or economic ideas and ideals that guides a movement or government.'
        },
        {
          matchType: 'starts',
          answer: 'industrialization',
          aliases: ['industrialisation'],
          clue: 'The historical shift of an economy from manual agriculture and crafts to mechanized factory manufacturing.'
        },
        {
          matchType: 'starts',
          answer: 'infrastructure',
          aliases: [],
          clue: 'The basic physical systems and facilities, such as roads, bridges, power grids, and water networks, that keep a society running.'
        },
        {
          matchType: 'starts',
          answer: 'ion',
          aliases: ['ions'],
          clue: 'An atom or molecule carrying a net positive or negative electric charge after losing or gaining electrons.'
        },
        {
          matchType: 'starts',
          answer: 'integer',
          aliases: ['integers'],
          clue: 'Any whole number, whether positive, negative, or zero, with no fractional or decimal part.'
        },
        {
          matchType: 'starts',
          answer: 'indigenous',
          aliases: [],
          clue: 'Originating naturally in a particular region, referring to native peoples, plants, or wildlife present before outside settlement.'
        },
        {
          matchType: 'starts',
          answer: 'isthmus',
          aliases: [],
          clue: 'A narrow strip of land bordered by water on two sides that links two larger landmasses, as in Panama.'
        },
        {
          matchType: 'starts',
          answer: 'inquisition',
          aliases: [],
          clue: 'A powerful Catholic judicial institution established in medieval and early modern Europe to investigate and suppress religious dissent.'
        },
        {
          matchType: 'starts',
          answer: 'insulin',
          aliases: [],
          clue: 'A pancreatic hormone that signals body cells to absorb sugar from the bloodstream and lower blood glucose levels.'
        },
        {
          matchType: 'starts',
          answer: 'iteration',
          aliases: [],
          clue: 'The repeated execution of a block of instructions or a process, often refining a result with each pass.'
        },
        {
          matchType: 'starts',
          answer: 'incandescent',
          aliases: [],
          clue: 'Emitting bright light as a result of being heated to a very high temperature, as in traditional filament bulbs.'
        },
        {
          matchType: 'starts',
          answer: 'impeachment',
          aliases: [],
          clue: 'A formal constitutional procedure by which a legislature charges a high public official with serious misconduct.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'joule',
          aliases: ['joules'],
          clue: 'The standard metric unit of energy and work, equal to one newton of force moving an object one meter.'
        },
        {
          matchType: 'starts',
          answer: 'jurisdiction',
          aliases: [],
          clue: 'The official legal authority of a court or government to make judgments and enforce laws within a defined area.'
        },
        {
          matchType: 'starts',
          answer: 'juxtaposition',
          aliases: [],
          clue: 'Placing two contrasting ideas, images, or characters side by side to highlight their differences.'
        },
        {
          matchType: 'starts',
          answer: 'judiciary',
          aliases: [],
          clue: 'The branch of government consisting of courts and judges responsible for interpreting laws and administering justice.'
        },
        {
          matchType: 'starts',
          answer: 'jargon',
          aliases: [],
          clue: 'Specialized vocabulary and technical expressions used within a particular profession or field that outsiders may find hard to understand.'
        },
        {
          matchType: 'starts',
          answer: 'janissary',
          aliases: ['janissaries'],
          clue: 'A member of the elite standing infantry corps that served the sultans of the Ottoman Empire.'
        },
        {
          matchType: 'starts',
          answer: 'junta',
          aliases: [],
          clue: 'A small military or political committee that rules a country after seizing power by force.'
        },
        {
          matchType: 'starts',
          answer: 'juvenile',
          aliases: [],
          clue: 'Relating to young people or immature organisms; in law, designating courts and rules for offenders under adulthood.'
        },
        {
          matchType: 'starts',
          answer: 'journalism',
          aliases: [],
          clue: 'The profession of investigating, verifying, and reporting news and current events to the public.'
        },
        {
          matchType: 'starts',
          answer: 'jousting',
          aliases: ['joust'],
          clue: 'A medieval martial contest in which two armored knights charged each other on horseback with long lances.'
        },
        {
          matchType: 'starts',
          answer: 'jurisprudence',
          aliases: [],
          clue: 'The philosophical study and theory of law, legal systems, and principles of justice.'
        },
        {
          matchType: 'starts',
          answer: 'jeopardy',
          aliases: [],
          clue: 'Danger of loss, harm, or failure; in criminal law, the risk of conviction that prevents someone from being tried twice for the same crime.'
        },
        {
          matchType: 'starts',
          answer: 'jubilant',
          aliases: [],
          clue: 'Feeling or expressing intense joy, celebration, and triumph after a great victory or success.'
        },
        {
          matchType: 'starts',
          answer: 'jingoism',
          aliases: [],
          clue: 'Extreme, aggressive patriotism that favors warlike foreign policies toward other nations.'
        },
        {
          matchType: 'starts',
          answer: 'junction',
          aliases: [],
          clue: 'A point where two or more roads, railways, electrical circuits, or biological membranes meet and connect.'
        },
        {
          matchType: 'starts',
          answer: 'juggernaut',
          aliases: [],
          clue: 'A massive, seemingly unstoppable force or institution that crushes everything in its path.'
        },
        {
          matchType: 'starts',
          answer: 'judicious',
          aliases: [],
          clue: 'Showing sound judgment, careful thought, and wisdom when making decisions.'
        },
        {
          matchType: 'starts',
          answer: 'jaundice',
          aliases: [],
          clue: 'A medical condition in which excess bile pigment turns the skin and the whites of the eyes yellow, often signaling liver trouble.'
        },
        {
          matchType: 'starts',
          answer: 'jetty',
          aliases: [],
          clue: 'A stone or concrete pier built out into a body of water to protect a harbor or redirect coastal currents.'
        },
        {
          matchType: 'starts',
          answer: 'jovial',
          aliases: [],
          clue: 'Cheerful, warm-hearted, and full of good-humored sociability.'
        },
        {
          matchType: 'starts',
          answer: 'jury',
          aliases: [],
          clue: 'A sworn panel of ordinary citizens summoned to listen to evidence in a trial and deliver a verdict.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kinetic',
          aliases: [],
          clue: 'Describing the energy an object possesses purely because of its motion.'
        },
        {
          matchType: 'starts',
          answer: 'kelvin',
          aliases: [],
          clue: 'The absolute temperature scale used in science, starting at absolute zero where thermal motion ceases.'
        },
        {
          matchType: 'starts',
          answer: 'karyotype',
          aliases: [],
          clue: 'A visual display of an organism\'s complete set of chromosomes arranged in matched pairs by size and shape.'
        },
        {
          matchType: 'starts',
          answer: 'keratin',
          aliases: [],
          clue: 'The tough, fibrous structural protein that forms hair, fingernails, bird feathers, and animal horns.'
        },
        {
          matchType: 'starts',
          answer: 'krypton',
          aliases: [],
          clue: 'A colorless noble gas of atomic number thirty-six used in high-speed flash photography and specialized lasers.'
        },
        {
          matchType: 'starts',
          answer: 'kiln',
          aliases: [],
          clue: 'A thermally insulated oven heated to extreme temperatures to harden pottery, bricks, or ceramics.'
        },
        {
          matchType: 'starts',
          answer: 'kaleidoscope',
          aliases: [],
          clue: 'An optical tube lined with angled mirrors that reflects colored fragments into shifting symmetrical patterns.'
        },
        {
          matchType: 'starts',
          answer: 'kleptocracy',
          aliases: [],
          clue: 'A corrupt government whose leaders systematically steal public funds and national wealth for personal enrichment.'
        },
        {
          matchType: 'starts',
          answer: 'keystone',
          aliases: [],
          clue: 'Either the central wedge-shaped block locking an arch in place, or a species whose presence holds an entire ecosystem together.'
        },
        {
          matchType: 'starts',
          answer: 'karst',
          aliases: [],
          clue: 'A distinctive limestone landscape shaped by dissolving water into sinkholes, caves, and underground rivers.'
        },
        {
          matchType: 'starts',
          answer: 'kaiser',
          aliases: [],
          clue: 'The official imperial title held by the monarchs of the German Empire from eighteen seventy-one until nineteen eighteen.'
        },
        {
          matchType: 'starts',
          answer: 'kerosene',
          aliases: [],
          clue: 'A refined flammable hydrocarbon oil distilled from petroleum, widely used in jet fuel and lamps.'
        },
        {
          matchType: 'starts',
          answer: 'kingdom',
          aliases: [],
          clue: 'Both a realm ruled by a monarch and one of the highest taxonomic ranks used to group living organisms.'
        },
        {
          matchType: 'starts',
          answer: 'knighthood',
          aliases: [],
          clue: 'An honor or medieval rank conferred on a mounted warrior sworn to serve a lord under a code of chivalry.'
        },
        {
          matchType: 'starts',
          answer: 'kudos',
          aliases: [],
          clue: 'Public praise, admiration, and honor earned for an impressive achievement.'
        },
        {
          matchType: 'starts',
          answer: 'knell',
          aliases: [],
          clue: 'The slow, solemn tolling of a bell, traditionally sounded to announce a death or signal the end of something.'
        },
        {
          matchType: 'starts',
          answer: 'kimono',
          aliases: [],
          clue: 'A traditional Japanese full-length T-shaped robe secured around the waist with a wide sash called an obi.'
        },
        {
          matchType: 'starts',
          answer: 'kinematics',
          aliases: [],
          clue: 'The branch of mechanics that describes the motion of objects using position, velocity, and acceleration without considering the forces causing it.'
        },
        {
          matchType: 'starts',
          answer: 'kernel',
          aliases: [],
          clue: 'Either the central core software of an operating system that manages hardware, or the inner edible seed inside a nut or grain.'
        },
        {
          matchType: 'starts',
          answer: 'kinship',
          aliases: [],
          clue: 'The network of blood ties, marriage bonds, and social relationships that link members of a family or clan.'
        },
        {
          matchType: 'starts',
          answer: 'kiosk',
          aliases: [],
          clue: 'A small standalone booth or interactive touchscreen terminal in a public place offering goods, tickets, or information.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'logarithm',
          aliases: ['log', 'logarithms'],
          clue: 'The mathematical exponent to which a fixed base must be raised to produce a given number.'
        },
        {
          matchType: 'starts',
          answer: 'lithosphere',
          aliases: [],
          clue: 'Earth\'s rigid outer shell, composed of the crust and uppermost solid mantle, broken into tectonic plates.'
        },
        {
          matchType: 'starts',
          answer: 'latitude',
          aliases: [],
          clue: 'The angular distance measured in degrees north or south of Earth\'s equator.'
        },
        {
          matchType: 'starts',
          answer: 'longitude',
          aliases: [],
          clue: 'The angular distance measured in degrees east or west of the prime meridian in Greenwich.'
        },
        {
          matchType: 'starts',
          answer: 'lymphocyte',
          aliases: ['lymphocytes'],
          clue: 'A specialized type of white blood cell, including B cells and T cells, central to targeted immune defense.'
        },
        {
          matchType: 'starts',
          answer: 'legislature',
          aliases: [],
          clue: 'The elected deliberative assembly empowered to debate, draft, amend, and pass laws for a nation or state.'
        },
        {
          matchType: 'starts',
          answer: 'lipid',
          aliases: ['lipids'],
          clue: 'A water-insoluble organic biomolecule, such as a fat, oil, or wax, used for energy storage and building cell membranes.'
        },
        {
          matchType: 'starts',
          answer: 'larynx',
          aliases: [],
          clue: 'The hollow muscular organ at the top of the windpipe that houses the vocal cords.'
        },
        {
          matchType: 'starts',
          answer: 'liturgy',
          aliases: [],
          clue: 'A prescribed form or public ritual of worship conducted in a religious tradition.'
        },
        {
          matchType: 'starts',
          answer: 'liability',
          aliases: [],
          clue: 'Legal responsibility for an action, or a financial debt that a person or business owes to others.'
        },
        {
          matchType: 'starts',
          answer: 'leukemia',
          aliases: ['leukaemia'],
          clue: 'A cancer of blood-forming tissues, especially bone marrow, that produces abnormal white blood cells.'
        },
        {
          matchType: 'starts',
          answer: 'laser',
          aliases: [],
          clue: 'A device that emits a tightly focused, coherent beam of single-wavelength light via stimulated emission.'
        },
        {
          matchType: 'starts',
          answer: 'lexicon',
          aliases: [],
          clue: 'The complete vocabulary of a language, a branch of knowledge, or an individual author.'
        },
        {
          matchType: 'starts',
          answer: 'liquidity',
          aliases: [],
          clue: 'The ease and speed with which an asset can be converted into ready cash without losing significant value.'
        },
        {
          matchType: 'starts',
          answer: 'labyrinth',
          aliases: [],
          clue: 'An intricate, confusing network of winding passages, famously built in Greek myth to house the Minotaur.'
        },
        {
          matchType: 'starts',
          answer: 'lysosome',
          aliases: ['lysosomes'],
          clue: 'A membrane-bound cell organelle packed with digestive enzymes that break down waste and worn-out parts.'
        },
        {
          matchType: 'starts',
          answer: 'lyric',
          aliases: [],
          clue: 'Describing short, expressive poetry focused on personal emotion and imagery rather than telling a long narrative story.'
        },
        {
          matchType: 'starts',
          answer: 'libel',
          aliases: [],
          clue: 'A false, published statement in print or online that unjustly damages a person\'s reputation.'
        },
        {
          matchType: 'starts',
          answer: 'laconic',
          aliases: [],
          clue: 'Using very few words; concise to the point of seeming curt or mysterious, named after ancient Sparta\'s region.'
        },
        {
          matchType: 'starts',
          answer: 'ligament',
          aliases: ['ligaments'],
          clue: 'A tough band of fibrous connective tissue that joins one bone to another across a joint.'
        },
        {
          matchType: 'starts',
          answer: 'luminosity',
          aliases: [],
          clue: 'The total amount of electromagnetic energy a star or celestial body radiates per second.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'mitosis',
          aliases: [],
          clue: 'The process of cell division that produces two genetically identical daughter cells for growth and tissue repair.'
        },
        {
          matchType: 'starts',
          answer: 'meiosis',
          aliases: [],
          clue: 'The specialized two-stage cell division that halves chromosome numbers to create reproductive cells.'
        },
        {
          matchType: 'starts',
          answer: 'metaphor',
          aliases: [],
          clue: 'A figure of speech that describes one thing directly as another unrelated thing to reveal a hidden likeness, without using like or as.'
        },
        {
          matchType: 'starts',
          answer: 'monopoly',
          aliases: [],
          clue: 'A market structure in which a single company or seller has exclusive control over a product or service, eliminating competition.'
        },
        {
          matchType: 'starts',
          answer: 'momentum',
          aliases: [],
          clue: 'The physical quantity equal to an object\'s mass multiplied by its velocity, measuring how hard it is to stop.'
        },
        {
          matchType: 'starts',
          answer: 'mitochondria',
          aliases: ['mitochondrion'],
          clue: 'Rod-shaped cell organelles that convert nutrients into chemical energy, often nicknamed the powerhouses of the cell.'
        },
        {
          matchType: 'starts',
          answer: 'monarchy',
          aliases: [],
          clue: 'A form of government headed by a king, queen, or emperor whose position is usually inherited for life.'
        },
        {
          matchType: 'starts',
          answer: 'metabolism',
          aliases: [],
          clue: 'The complete set of life-sustaining chemical reactions in an organism that build molecules and release energy from food.'
        },
        {
          matchType: 'starts',
          answer: 'mercantilism',
          aliases: [],
          clue: 'An early modern European economic policy aiming to maximize national wealth by boosting exports, restricting imports, and hoarding gold.'
        },
        {
          matchType: 'starts',
          answer: 'mutation',
          aliases: ['mutations'],
          clue: 'A permanent change in the DNA sequence of a gene or chromosome, serving as a raw source of evolutionary variation.'
        },
        {
          matchType: 'starts',
          answer: 'magma',
          aliases: [],
          clue: 'Molten or semi-molten rock located beneath Earth\'s surface before erupting as lava.'
        },
        {
          matchType: 'starts',
          answer: 'monologue',
          aliases: ['monolog'],
          clue: 'A long uninterrupted speech delivered by a single character in a play, film, or story.'
        },
        {
          matchType: 'starts',
          answer: 'magnetism',
          aliases: [],
          clue: 'A physical force produced by moving electric charges that attracts or repels iron and aligns compass needles.'
        },
        {
          matchType: 'starts',
          answer: 'molecule',
          aliases: ['molecules'],
          clue: 'Two or more atoms chemically bonded together, forming the smallest unit of a compound that retains its properties.'
        },
        {
          matchType: 'starts',
          answer: 'medieval',
          aliases: ['mediaeval'],
          clue: 'Relating to the European Middle Ages, roughly spanning from the fall of Rome to the Renaissance.'
        },
        {
          matchType: 'starts',
          answer: 'mosaic',
          aliases: [],
          clue: 'A decorative picture or pattern created by arranging thousands of tiny colored pieces of glass, stone, or tile.'
        },
        {
          matchType: 'starts',
          answer: 'moratorium',
          aliases: [],
          clue: 'A temporary, officially authorized suspension or pause of an activity, law, or debt repayment.'
        },
        {
          matchType: 'starts',
          answer: 'malware',
          aliases: [],
          clue: 'Software deliberately designed to disrupt, damage, spy on, or gain unauthorized access to a computer system.'
        },
        {
          matchType: 'starts',
          answer: 'monsoon',
          aliases: [],
          clue: 'A seasonal reversal of prevailing winds in South and Southeast Asia that brings months of heavy rainfall.'
        },
        {
          matchType: 'starts',
          answer: 'martyr',
          aliases: [],
          clue: 'A person who chooses to suffer persecution or death rather than renounce their deeply held beliefs or cause.'
        },
        {
          matchType: 'starts',
          answer: 'myopia',
          aliases: [],
          clue: 'The technical term for nearsightedness, a vision condition in which distant objects appear blurry.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'neuron',
          aliases: ['neurons'],
          clue: 'An electrically excitable nerve cell that transmits information through electrical impulses and chemical signals.'
        },
        {
          matchType: 'starts',
          answer: 'neutron',
          aliases: ['neutrons'],
          clue: 'A subatomic particle carrying no electric charge, found alongside protons inside an atomic nucleus.'
        },
        {
          matchType: 'starts',
          answer: 'nationalism',
          aliases: [],
          clue: 'A political ideology centered on strong loyalty to one\'s country and the belief that a people should govern themselves independently.'
        },
        {
          matchType: 'starts',
          answer: 'nucleus',
          aliases: [],
          clue: 'Either the dense, positively charged core of an atom or the central control organelle housing DNA in eukaryotic cells.'
        },
        {
          matchType: 'starts',
          answer: 'nebula',
          aliases: [],
          clue: 'A vast interstellar cloud of dust and glowing gas where new stars are born or left behind when stars die.'
        },
        {
          matchType: 'starts',
          answer: 'niche',
          aliases: [],
          clue: 'The specific ecological role and resource use of a species within its habitat, or a specialized segment of a commercial market.'
        },
        {
          matchType: 'starts',
          answer: 'narrative',
          aliases: [],
          clue: 'A structured spoken or written account of connected events; a story and the way it is told.'
        },
        {
          matchType: 'starts',
          answer: 'narcissism',
          aliases: [],
          clue: 'Excessive self-admiration and obsession with one\'s own image, named after a Greek youth who fell in love with his reflection.'
        },
        {
          matchType: 'starts',
          answer: 'nomad',
          aliases: ['nomads'],
          clue: 'A member of a community with no permanent settlement who moves seasonally in search of pasture, water, or food.'
        },
        {
          matchType: 'starts',
          answer: 'neurotransmitter',
          aliases: ['neurotransmitters'],
          clue: 'A chemical released across a microscopic gap between nerve cells to carry a signal to the next cell.'
        },
        {
          matchType: 'starts',
          answer: 'neutralization',
          aliases: ['neutralisation'],
          clue: 'A chemical reaction in which an acid and a base combine to cancel each other\'s properties, typically forming water and a salt.'
        },
        {
          matchType: 'starts',
          answer: 'nepotism',
          aliases: [],
          clue: 'The unfair practice of using political or workplace power to grant jobs or favors to relatives and close friends.'
        },
        {
          matchType: 'starts',
          answer: 'nostalgia',
          aliases: [],
          clue: 'A bittersweet, affectionate longing for past times, places, or memories.'
        },
        {
          matchType: 'starts',
          answer: 'nucleotide',
          aliases: ['nucleotides'],
          clue: 'The basic molecular building block of DNA and RNA, made of a sugar, a phosphate group, and a nitrogenous base.'
        },
        {
          matchType: 'starts',
          answer: 'newton',
          aliases: ['newtons'],
          clue: 'The standard metric unit of force, equal to the push needed to accelerate one kilogram by one meter per second squared.'
        },
        {
          matchType: 'starts',
          answer: 'nomenclature',
          aliases: [],
          clue: 'A systematic set of rules for naming things within a discipline, such as Latin two-part species names or chemical compounds.'
        },
        {
          matchType: 'starts',
          answer: 'nocturnal',
          aliases: [],
          clue: 'Describing animals that sleep by day and become active primarily during the night.'
        },
        {
          matchType: 'starts',
          answer: 'neoclassical',
          aliases: [],
          clue: 'An eighteenth-century revival style in art, literature, and architecture inspired by the order and symmetry of ancient Greece and Rome.'
        },
        {
          matchType: 'starts',
          answer: 'nanotechnology',
          aliases: [],
          clue: 'The engineering and manipulation of matter at the atomic and molecular scale, measured in billionths of a meter.'
        },
        {
          matchType: 'starts',
          answer: 'nihilism',
          aliases: [],
          clue: 'A philosophical viewpoint arguing that life has no inherent objective meaning, moral truth, or ultimate purpose.'
        },
        {
          matchType: 'starts',
          answer: 'nonfiction',
          aliases: [],
          clue: 'Prose writing grounded in real facts, historical events, and true people rather than imagined stories.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'osmosis',
          aliases: [],
          clue: 'The movement of water molecules across a selectively permeable membrane from a dilute solution to a more concentrated one.'
        },
        {
          matchType: 'starts',
          answer: 'oligarchy',
          aliases: [],
          clue: 'A form of government in which political power is concentrated in the hands of a small, wealthy, or privileged elite.'
        },
        {
          matchType: 'starts',
          answer: 'onomatopoeia',
          aliases: [],
          clue: 'A word whose pronunciation imitates the actual natural sound it describes, such as buzz, hiss, or murmur.'
        },
        {
          matchType: 'starts',
          answer: 'ozone',
          aliases: [],
          clue: 'A pale blue gas made of three oxygen atoms per molecule that forms a high atmospheric layer shielding Earth from ultraviolet rays.'
        },
        {
          matchType: 'starts',
          answer: 'organelle',
          aliases: ['organelles'],
          clue: 'A specialized subunit inside a living cell, such as a ribosome or vacuole, that performs a distinct task.'
        },
        {
          matchType: 'starts',
          answer: 'omnivore',
          aliases: ['omnivores'],
          clue: 'An organism that naturally consumes and digests both plant matter and animal tissue.'
        },
        {
          matchType: 'starts',
          answer: 'optics',
          aliases: [],
          clue: 'The branch of physics that studies the behavior, reflection, refraction, and properties of light.'
        },
        {
          matchType: 'starts',
          answer: 'opera',
          aliases: [],
          clue: 'A dramatic stage art form combining orchestral music, theatrical staging, and entirely sung dialogue.'
        },
        {
          matchType: 'starts',
          answer: 'oratory',
          aliases: [],
          clue: 'The art or practice of delivering formal, persuasive speeches in public.'
        },
        {
          matchType: 'starts',
          answer: 'oracle',
          aliases: [],
          clue: 'In ancient Greece, a sacred shrine or priestess believed to deliver prophetic messages from the gods, most famously at Delphi.'
        },
        {
          matchType: 'starts',
          answer: 'orbit',
          aliases: [],
          clue: 'The curved gravitational path traced by a planet, moon, or satellite as it revolves around another body.'
        },
        {
          matchType: 'starts',
          answer: 'oscillation',
          aliases: [],
          clue: 'A regular back-and-forth movement or rhythmic swing around a central equilibrium point, like a pendulum.'
        },
        {
          matchType: 'starts',
          answer: 'ostracism',
          aliases: [],
          clue: 'Deliberate social exclusion from a group, originating in an ancient Athenian vote to banish a citizen for ten years.'
        },
        {
          matchType: 'starts',
          answer: 'overture',
          aliases: [],
          clue: 'An introductory orchestral piece played before the curtain rises on an opera, ballet, or musical.'
        },
        {
          matchType: 'starts',
          answer: 'omniscient',
          aliases: [],
          clue: 'Knowing everything; in literature, a third-person narrator who can see into the thoughts and feelings of every character.'
        },
        {
          matchType: 'starts',
          answer: 'obelisk',
          aliases: [],
          clue: 'A tall, four-sided stone pillar tapering to a small pyramid at the top, first erected in ancient Egypt.'
        },
        {
          matchType: 'starts',
          answer: 'oligopoly',
          aliases: [],
          clue: 'A market dominated by a small handful of large firms whose pricing and production decisions strongly affect one another.'
        },
        {
          matchType: 'starts',
          answer: 'odyssey',
          aliases: [],
          clue: 'A long, eventful journey filled with trials and discoveries, named after Homer\'s ancient Greek epic poem.'
        },
        {
          matchType: 'starts',
          answer: 'obsidian',
          aliases: [],
          clue: 'A glossy, jet-black volcanic glass formed when silica-rich lava cools too fast for crystals to grow.'
        },
        {
          matchType: 'starts',
          answer: 'opaque',
          aliases: [],
          clue: 'Describing a material that completely blocks light from passing through, or writing that is difficult to understand.'
        },
        {
          matchType: 'starts',
          answer: 'olfactory',
          aliases: [],
          clue: 'Relating to the sense of smell and the sensory receptors inside the nose.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'photosynthesis',
          aliases: [],
          clue: 'The process by which green plants, algae, and some bacteria use sunlight to turn water and carbon dioxide into sugar and oxygen.'
        },
        {
          matchType: 'starts',
          answer: 'propaganda',
          aliases: [],
          clue: 'Biased or misleading information spread systematically to promote a political cause or shape public opinion.'
        },
        {
          matchType: 'starts',
          answer: 'protagonist',
          aliases: [],
          clue: 'The central main character of a story, play, or film whose goals drive the plot forward.'
        },
        {
          matchType: 'starts',
          answer: 'photon',
          aliases: ['photons'],
          clue: 'A massless elementary packet or quantum of electromagnetic energy that makes up light.'
        },
        {
          matchType: 'starts',
          answer: 'prokaryote',
          aliases: ['prokaryotes'],
          clue: 'A microscopic single-celled organism, such as a bacterium, whose genetic material floats freely without a true nucleus.'
        },
        {
          matchType: 'starts',
          answer: 'polymer',
          aliases: ['polymers'],
          clue: 'A very large molecule built from long repeating chains of smaller linked subunits, found in both plastics and DNA.'
        },
        {
          matchType: 'starts',
          answer: 'personification',
          aliases: [],
          clue: 'A figure of speech that attributes human thoughts, emotions, or actions to nonhuman animals, objects, or abstract ideas.'
        },
        {
          matchType: 'starts',
          answer: 'pandemic',
          aliases: [],
          clue: 'An outbreak of an infectious disease that spreads rapidly across multiple continents or worldwide.'
        },
        {
          matchType: 'starts',
          answer: 'paleontology',
          aliases: ['palaeontology'],
          clue: 'The scientific study of ancient life on Earth through the examination of preserved remains and trace evidence in rock.'
        },
        {
          matchType: 'starts',
          answer: 'peninsula',
          aliases: [],
          clue: 'A large piece of land projecting into a body of water so that it is surrounded by water on three sides.'
        },
        {
          matchType: 'starts',
          answer: 'parliament',
          aliases: [],
          clue: 'The supreme lawmaking assembly in many nations, such as the United Kingdom or Canada, from which the prime minister\'s cabinet is drawn.'
        },
        {
          matchType: 'starts',
          answer: 'pathogen',
          aliases: ['pathogens'],
          clue: 'Any microscopic agent, such as a virus, bacterium, fungus, or parasite, capable of causing disease in a host.'
        },
        {
          matchType: 'starts',
          answer: 'perspective',
          aliases: [],
          clue: 'Both the artistic technique of creating an illusion of depth on a flat surface and the point of view from which a story is told.'
        },
        {
          matchType: 'starts',
          answer: 'pendulum',
          aliases: [],
          clue: 'A suspended weight that swings rhythmically back and forth under gravity, once essential for keeping accurate clock time.'
        },
        {
          matchType: 'starts',
          answer: 'plagiarism',
          aliases: [],
          clue: 'The unethical act of passing off someone else\'s words, research, or creative work as your own without proper credit.'
        },
        {
          matchType: 'starts',
          answer: 'proton',
          aliases: ['protons'],
          clue: 'A positively charged subatomic particle in an atom\'s nucleus whose count defines which chemical element the atom is.'
        },
        {
          matchType: 'starts',
          answer: 'polytheism',
          aliases: [],
          clue: 'The religious belief in and worship of multiple gods and goddesses, common in ancient Greece, Egypt, and Rome.'
        },
        {
          matchType: 'starts',
          answer: 'pragmatic',
          aliases: [],
          clue: 'Dealing with problems sensibly and realistically based on practical outcomes rather than abstract theory.'
        },
        {
          matchType: 'starts',
          answer: 'plateau',
          aliases: [],
          clue: 'A wide, elevated area of relatively flat high land rising sharply above surrounding terrain on at least one side.'
        },
        {
          matchType: 'starts',
          answer: 'precedent',
          aliases: [],
          clue: 'An earlier court ruling or decision that serves as an authoritative guide for deciding similar legal cases in the future.'
        },
        {
          matchType: 'starts',
          answer: 'prologue',
          aliases: ['prolog'],
          clue: 'An introductory scene or section placed before the main body of a book or play to establish background context.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quantum',
          aliases: [],
          clue: 'The smallest discrete unit of energy or physical property possible, lending its name to the physics of atoms and subatomic particles.'
        },
        {
          matchType: 'starts',
          answer: 'quasar',
          aliases: ['quasars'],
          clue: 'An extraordinarily bright, distant galactic core powered by matter spiraling into a supermassive black hole.'
        },
        {
          matchType: 'starts',
          answer: 'quadrilateral',
          aliases: [],
          clue: 'Any flat, closed geometric polygon that has exactly four straight sides and four angles.'
        },
        {
          matchType: 'starts',
          answer: 'quarantine',
          aliases: [],
          clue: 'A period of enforced isolation imposed on people, animals, or ships exposed to a contagious illness to stop its spread.'
        },
        {
          matchType: 'starts',
          answer: 'quorum',
          aliases: [],
          clue: 'The minimum number of members who must be present at a legislative or committee meeting before official votes are valid.'
        },
        {
          matchType: 'starts',
          answer: 'quotient',
          aliases: [],
          clue: 'The numerical result obtained when one number is divided by another.'
        },
        {
          matchType: 'starts',
          answer: 'quartz',
          aliases: [],
          clue: 'One of the most abundant hard crystalline minerals in Earth\'s crust, made of silicon dioxide and used to keep watches accurate.'
        },
        {
          matchType: 'starts',
          answer: 'quartet',
          aliases: [],
          clue: 'A musical group of four performers, or a composition written specifically for four instruments or voices.'
        },
        {
          matchType: 'starts',
          answer: 'qualitative',
          aliases: [],
          clue: 'Describing research data based on descriptive traits, interviews, and observations rather than exact counts or measurements.'
        },
        {
          matchType: 'starts',
          answer: 'quantitative',
          aliases: [],
          clue: 'Describing scientific data that can be counted, measured numerically, and analyzed with mathematical statistics.'
        },
        {
          matchType: 'starts',
          answer: 'queue',
          aliases: [],
          clue: 'A line of people waiting their turn, or in computer science a first-in, first-out data structure for ordered tasks.'
        },
        {
          matchType: 'starts',
          answer: 'quarry',
          aliases: [],
          clue: 'An open-pit excavation site from which building stone, slate, or limestone is cut and extracted from the ground.'
        },
        {
          matchType: 'starts',
          answer: 'quadruped',
          aliases: ['quadrupeds'],
          clue: 'Any vertebrate animal that habitually walks and runs on all four limbs.'
        },
        {
          matchType: 'starts',
          answer: 'quicksilver',
          aliases: [],
          clue: 'The traditional alchemical name for liquid mercury, prized for its bright metallic sheen and fast-flowing droplets.'
        },
        {
          matchType: 'starts',
          answer: 'quintessential',
          aliases: [],
          clue: 'Representing the purest, most perfect, or most typical example of a quality or category.'
        },
        {
          matchType: 'starts',
          answer: 'quixotic',
          aliases: [],
          clue: 'Unrealistically idealistic and impractical in pursuing noble goals, inspired by Cervantes\'s famous Spanish knight.'
        },
        {
          matchType: 'starts',
          answer: 'quell',
          aliases: [],
          clue: 'To forcefully suppress, put down, or calm a rebellion, riot, or wave of fear.'
        },
        {
          matchType: 'starts',
          answer: 'quibble',
          aliases: [],
          clue: 'A minor, petty objection or trivial argument over an insignificant detail.'
        },
        {
          matchType: 'starts',
          answer: 'quip',
          aliases: [],
          clue: 'A short, clever, witty remark delivered smoothly in conversation or dialogue.'
        },
        {
          matchType: 'starts',
          answer: 'questionnaire',
          aliases: [],
          clue: 'A structured written form of survey prompts distributed to gather responses and research data from a group of people.'
        },
        {
          matchType: 'starts',
          answer: 'qubit',
          aliases: ['qubits'],
          clue: 'The basic unit of information in a quantum computer, able to exist in a superposition of zero and one at the same time.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'renaissance',
          aliases: [],
          clue: 'The vibrant European cultural rebirth from the fourteenth to seventeenth centuries that revived classical art, literature, and science.'
        },
        {
          matchType: 'starts',
          answer: 'refraction',
          aliases: [],
          clue: 'The bending of a light ray or wave as it changes speed while passing from one transparent medium into another, such as air into water.'
        },
        {
          matchType: 'starts',
          answer: 'respiration',
          aliases: [],
          clue: 'The biochemical process by which living cells break down sugars to release usable energy, or the physical act of breathing.'
        },
        {
          matchType: 'starts',
          answer: 'recession',
          aliases: [],
          clue: 'A significant, widespread decline in economic activity, output, and employment lasting across consecutive quarters.'
        },
        {
          matchType: 'starts',
          answer: 'ribosome',
          aliases: ['ribosomes'],
          clue: 'A tiny molecular complex inside every living cell that reads genetic code to assemble amino acids into proteins.'
        },
        {
          matchType: 'starts',
          answer: 'rhetoric',
          aliases: [],
          clue: 'The art of effective, persuasive speaking or writing, using appeals to logic, emotion, and credibility.'
        },
        {
          matchType: 'starts',
          answer: 'republic',
          aliases: [],
          clue: 'A form of state in which supreme power is held by citizens and elected leaders rather than a hereditary monarch.'
        },
        {
          matchType: 'starts',
          answer: 'reformation',
          aliases: [],
          clue: 'The sixteenth-century religious upheaval initiated by Martin Luther that challenged Catholic authority and gave rise to Protestantism.'
        },
        {
          matchType: 'starts',
          answer: 'radiation',
          aliases: [],
          clue: 'Energy traveling outward as electromagnetic waves or high-speed subatomic particles, able to cross empty space.'
        },
        {
          matchType: 'starts',
          answer: 'recursion',
          aliases: [],
          clue: 'A programming and mathematical technique in which a function solves a problem by calling itself on smaller versions of the same task.'
        },
        {
          matchType: 'starts',
          answer: 'referendum',
          aliases: [],
          clue: 'A direct vote in which the entire electorate is asked to accept or reject a specific political proposal or constitutional change.'
        },
        {
          matchType: 'starts',
          answer: 'recessive',
          aliases: [],
          clue: 'Describing a genetic trait or allele that only shows up physically when inherited from both parents.'
        },
        {
          matchType: 'starts',
          answer: 'revolution',
          aliases: [],
          clue: 'Either a forcible overthrow of a political order, or one complete orbital trip of a planet around a star.'
        },
        {
          matchType: 'starts',
          answer: 'rhythm',
          aliases: [],
          clue: 'A regular, recurring pattern of strong and weak beats in music or stressed syllables in poetry.'
        },
        {
          matchType: 'starts',
          answer: 'ratio',
          aliases: [],
          clue: 'A quantitative comparison showing the relative size of two quantities, often written with a colon or as a fraction.'
        },
        {
          matchType: 'starts',
          answer: 'ratification',
          aliases: [],
          clue: 'The formal approval and confirmation of a treaty or constitutional amendment that gives it legal force.'
        },
        {
          matchType: 'starts',
          answer: 'resilience',
          aliases: [],
          clue: 'The capacity of a person, ecosystem, or material to recover quickly from hardship, shock, or disruption.'
        },
        {
          matchType: 'starts',
          answer: 'reparations',
          aliases: ['reparation'],
          clue: 'Compensation, usually financial, paid by a defeated nation or wrongdoer to make amends for damages inflicted on victims.'
        },
        {
          matchType: 'starts',
          answer: 'relativity',
          aliases: [],
          clue: 'Einstein\'s groundbreaking theory demonstrating that space, time, and gravity are interwoven and depend on the observer\'s motion.'
        },
        {
          matchType: 'starts',
          answer: 'reservoir',
          aliases: [],
          clue: 'A large natural or artificial lake constructed to store fresh water for drinking, irrigation, or hydroelectric power.'
        },
        {
          matchType: 'starts',
          answer: 'realism',
          aliases: [],
          clue: 'A nineteenth-century artistic and literary movement dedicated to depicting everyday life honestly, without romantic idealization.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'symbiosis',
          aliases: [],
          clue: 'A close, long-term biological interaction between two different species living together, whether mutually helpful or parasitic.'
        },
        {
          matchType: 'starts',
          answer: 'synapse',
          aliases: ['synapses'],
          clue: 'The microscopic junction across which one nerve cell passes an electrical or chemical signal to another cell.'
        },
        {
          matchType: 'starts',
          answer: 'satire',
          aliases: [],
          clue: 'A literary or comedic genre that uses humor, irony, and exaggeration to expose and criticize human folly or social corruption.'
        },
        {
          matchType: 'starts',
          answer: 'sovereignty',
          aliases: [],
          clue: 'The supreme, independent authority of a state to govern its own territory and laws without outside interference.'
        },
        {
          matchType: 'starts',
          answer: 'solstice',
          aliases: [],
          clue: 'Either of the two times each year when the Sun reaches its highest or lowest noon position in the sky, marking the longest or shortest day.'
        },
        {
          matchType: 'starts',
          answer: 'spectrum',
          aliases: [],
          clue: 'The continuous band of colors or wavelengths produced when light or electromagnetic radiation is separated by frequency.'
        },
        {
          matchType: 'starts',
          answer: 'stoicism',
          aliases: [],
          clue: 'An ancient Greek and Roman philosophy teaching self-control, inner virtue, and calm endurance in the face of fate.'
        },
        {
          matchType: 'starts',
          answer: 'sublimation',
          aliases: [],
          clue: 'The phase transition in which a solid, such as dry ice, turns directly into a gas without melting into a liquid first.'
        },
        {
          matchType: 'starts',
          answer: 'suffrage',
          aliases: [],
          clue: 'The legal right of citizens to vote in public political elections.'
        },
        {
          matchType: 'starts',
          answer: 'sonnet',
          aliases: [],
          clue: 'A classic fourteen-line lyric poem with a strict rhyme scheme, famously perfected by Petrarch and Shakespeare.'
        },
        {
          matchType: 'starts',
          answer: 'sedimentary',
          aliases: [],
          clue: 'Describing rocks formed over ages from compressed and cemented layers of sand, mud, or ancient organic debris.'
        },
        {
          matchType: 'starts',
          answer: 'subsidy',
          aliases: ['subsidies'],
          clue: 'A direct grant of money or tax break paid by a government to support a domestic industry or lower consumer prices.'
        },
        {
          matchType: 'starts',
          answer: 'skepticism',
          aliases: ['scepticism'],
          clue: 'A questioning attitude that withholds belief until claims are supported by solid evidence and careful reasoning.'
        },
        {
          matchType: 'starts',
          answer: 'simile',
          aliases: [],
          clue: 'A figure of speech that explicitly compares two different things using the connecting words like or as.'
        },
        {
          matchType: 'starts',
          answer: 'supernova',
          aliases: [],
          clue: 'The colossal, brilliant explosion marking the violent death of a massive star.'
        },
        {
          matchType: 'starts',
          answer: 'stratosphere',
          aliases: [],
          clue: 'The atmospheric layer directly above the troposphere that contains the protective ozone layer and where commercial jets often cruise.'
        },
        {
          matchType: 'starts',
          answer: 'soliloquy',
          aliases: [],
          clue: 'A dramatic speech in which a character alone on stage speaks their innermost thoughts aloud to the audience.'
        },
        {
          matchType: 'starts',
          answer: 'semiconductor',
          aliases: ['semiconductors'],
          clue: 'A crystalline material like silicon whose ability to carry electric current lies between a metal and an insulator, essential for microchips.'
        },
        {
          matchType: 'starts',
          answer: 'surrealism',
          aliases: [],
          clue: 'A twentieth-century art and literary movement inspired by dreams and the unconscious mind, combining bizarre, illogical imagery.'
        },
        {
          matchType: 'starts',
          answer: 'stagnation',
          aliases: [],
          clue: 'A prolonged period of little or no growth, progress, or circulation in an economy or body of water.'
        },
        {
          matchType: 'starts',
          answer: 'sulfur',
          aliases: ['sulphur'],
          clue: 'A bright yellow nonmetallic chemical element abundant near volcanoes and essential to certain amino acids and gunpowder.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'tectonics',
          aliases: [],
          clue: 'The geological science and large-scale motion of the giant rigid plates that make up Earth\'s outer shell.'
        },
        {
          matchType: 'starts',
          answer: 'thermodynamics',
          aliases: [],
          clue: 'The branch of physics dealing with heat, work, temperature, and the laws governing energy transformations.'
        },
        {
          matchType: 'starts',
          answer: 'tariff',
          aliases: ['tariffs'],
          clue: 'A government tax or duty imposed on imported or exported goods to raise revenue or protect domestic industries.'
        },
        {
          matchType: 'starts',
          answer: 'totalitarianism',
          aliases: [],
          clue: 'An extreme authoritarian system in which the state seeks absolute control over every aspect of public and private life.'
        },
        {
          matchType: 'starts',
          answer: 'tragedy',
          aliases: [],
          clue: 'A serious dramatic work in which a noble or flawed main character suffers a devastating downfall.'
        },
        {
          matchType: 'starts',
          answer: 'troposphere',
          aliases: [],
          clue: 'The lowest layer of Earth\'s atmosphere, where nearly all weather, clouds, and breathable air are found.'
        },
        {
          matchType: 'starts',
          answer: 'theorem',
          aliases: ['theorems'],
          clue: 'A mathematical statement that has been rigorously proved true using logic and previously established principles.'
        },
        {
          matchType: 'starts',
          answer: 'tundra',
          aliases: [],
          clue: 'A cold, treeless polar biome characterized by permanently frozen subsoil and low-growing mosses and lichens.'
        },
        {
          matchType: 'starts',
          answer: 'transistor',
          aliases: ['transistors'],
          clue: 'A tiny semiconductor switch or amplifier that serves as the fundamental building block of modern computer chips.'
        },
        {
          matchType: 'starts',
          answer: 'treaty',
          aliases: [],
          clue: 'A formal, legally binding written agreement negotiated and ratified between sovereign nations.'
        },
        {
          matchType: 'starts',
          answer: 'tyranny',
          aliases: [],
          clue: 'Cruel, oppressive, and arbitrary rule exercised by a single absolute leader unchecked by law.'
        },
        {
          matchType: 'starts',
          answer: 'transcription',
          aliases: [],
          clue: 'The cellular process of copying a segment of DNA into a complementary strand of messenger RNA.'
        },
        {
          matchType: 'starts',
          answer: 'trigonometry',
          aliases: [],
          clue: 'The branch of mathematics studying the relationships between the angles and side lengths of triangles.'
        },
        {
          matchType: 'starts',
          answer: 'tsunami',
          aliases: [],
          clue: 'A series of towering, destructive ocean waves triggered by an undersea earthquake, landslide, or volcanic eruption.'
        },
        {
          matchType: 'starts',
          answer: 'theocracy',
          aliases: [],
          clue: 'A system of government in which religious leaders rule directly in the name of a deity and sacred law is supreme.'
        },
        {
          matchType: 'starts',
          answer: 'tributary',
          aliases: ['tributaries'],
          clue: 'A smaller stream or river that flows into and feeds a larger main river or lake.'
        },
        {
          matchType: 'starts',
          answer: 'tempo',
          aliases: [],
          clue: 'The speed or pace at which a piece of music is performed, often measured in beats per minute.'
        },
        {
          matchType: 'starts',
          answer: 'titration',
          aliases: [],
          clue: 'A laboratory technique of slowly adding a solution of known concentration to another until a reaction reaches completion, revealing the unknown strength.'
        },
        {
          matchType: 'starts',
          answer: 'tenacious',
          aliases: [],
          clue: 'Holding firmly to a goal, principle, or grip and refusing to give up despite obstacles.'
        },
        {
          matchType: 'starts',
          answer: 'triage',
          aliases: [],
          clue: 'The rapid sorting of injured or ill patients according to urgency so limited medical care saves the most lives.'
        },
        {
          matchType: 'starts',
          answer: 'topography',
          aliases: [],
          clue: 'The detailed physical arrangement and mapping of natural and artificial elevation features across a landscape.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'utopia',
          aliases: [],
          clue: 'An imagined ideal society enjoying perfect justice, harmony, and well-being, coined by Thomas More.'
        },
        {
          matchType: 'starts',
          answer: 'urbanization',
          aliases: ['urbanisation'],
          clue: 'The population shift from rural countryside into growing towns and cities.'
        },
        {
          matchType: 'starts',
          answer: 'ultraviolet',
          aliases: [],
          clue: 'Electromagnetic radiation with wavelengths shorter than visible purple light, responsible for sunburn and largely blocked by the ozone layer.'
        },
        {
          matchType: 'starts',
          answer: 'ultimatum',
          aliases: [],
          clue: 'A final, non-negotiable demand warning that serious consequences or war will follow if it is rejected.'
        },
        {
          matchType: 'starts',
          answer: 'uranium',
          aliases: [],
          clue: 'A heavy, silvery radioactive metal widely used as fuel in nuclear reactors.'
        },
        {
          matchType: 'starts',
          answer: 'unanimous',
          aliases: [],
          clue: 'Fully agreed upon by every single member of a group or jury, with zero dissent.'
        },
        {
          matchType: 'starts',
          answer: 'understatement',
          aliases: [],
          clue: 'A rhetorical device that deliberately presents a serious or dramatic situation as far smaller or milder than it truly is.'
        },
        {
          matchType: 'starts',
          answer: 'utilitarianism',
          aliases: [],
          clue: 'An ethical philosophy arguing that the morally right action is the one that produces the greatest overall happiness for the greatest number.'
        },
        {
          matchType: 'starts',
          answer: 'ubiquitous',
          aliases: [],
          clue: 'Seeming to be present everywhere at once, like smartphones in modern daily life.'
        },
        {
          matchType: 'starts',
          answer: 'usury',
          aliases: [],
          clue: 'The illegal or unethical practice of lending money at unreasonably high, exploitative interest rates.'
        },
        {
          matchType: 'starts',
          answer: 'upwelling',
          aliases: [],
          clue: 'An oceanographic process in which cold, nutrient-rich deep water rises to the surface, supporting abundant marine life.'
        },
        {
          matchType: 'starts',
          answer: 'ungulate',
          aliases: ['ungulates'],
          clue: 'A hoofed mammal, such as a deer, horse, antelope, or giraffe.'
        },
        {
          matchType: 'starts',
          answer: 'union',
          aliases: [],
          clue: 'An organized association of workers formed to negotiate collectively for fair wages, safer conditions, and workplace rights.'
        },
        {
          matchType: 'starts',
          answer: 'urea',
          aliases: [],
          clue: 'A nitrogen-rich organic compound produced in the liver to safely carry metabolic waste out of the body in urine.'
        },
        {
          matchType: 'starts',
          answer: 'unconstitutional',
          aliases: [],
          clue: 'Violating the fundamental rules and protections set out in a nation\'s supreme governing charter.'
        },
        {
          matchType: 'starts',
          answer: 'usurper',
          aliases: [],
          clue: 'Someone who seizes a throne, title, or position of power illegally or by force.'
        },
        {
          matchType: 'starts',
          answer: 'ultrasound',
          aliases: [],
          clue: 'High-frequency acoustic vibrations above the range of human hearing, used in medical imaging to view internal organs or unborn babies.'
        },
        {
          matchType: 'starts',
          answer: 'umbra',
          aliases: [],
          clue: 'The darkest, central inner region of a shadow cast during an eclipse, where the light source is completely blocked.'
        },
        {
          matchType: 'starts',
          answer: 'unilateral',
          aliases: [],
          clue: 'Undertaken or decided by only one nation or party without consulting or obtaining agreement from others.'
        },
        {
          matchType: 'starts',
          answer: 'upheaval',
          aliases: [],
          clue: 'A sudden, violent, or sweeping disruption that overturns an established political order or geological layer.'
        },
        {
          matchType: 'starts',
          answer: 'unsustainable',
          aliases: [],
          clue: 'Describing a practice or rate of resource consumption that cannot continue long-term without exhausting or damaging the system.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'velocity',
          aliases: [],
          clue: 'A vector quantity describing both the speed of a moving object and the specific direction in which it travels.'
        },
        {
          matchType: 'starts',
          answer: 'vaccine',
          aliases: ['vaccines'],
          clue: 'A biological preparation that trains the immune system to recognize and fight a specific infectious germ before real exposure.'
        },
        {
          matchType: 'starts',
          answer: 'voltage',
          aliases: [],
          clue: 'The electrical potential difference between two points in a circuit that pushes electric charge to flow.'
        },
        {
          matchType: 'starts',
          answer: 'vacuole',
          aliases: ['vacuoles'],
          clue: 'A fluid-filled storage sac inside a cell, especially large in plants, holding water, nutrients, or waste.'
        },
        {
          matchType: 'starts',
          answer: 'veto',
          aliases: [],
          clue: 'The constitutional power of a president, monarch, or security council member to reject and block a proposed law or resolution.'
        },
        {
          matchType: 'starts',
          answer: 'vector',
          aliases: ['vectors'],
          clue: 'Either a quantity having both magnitude and direction, or an organism like a mosquito that transmits disease.'
        },
        {
          matchType: 'starts',
          answer: 'vassal',
          aliases: ['vassals'],
          clue: 'In medieval feudal society, a noble who swore loyalty and military service to a higher lord in exchange for land.'
        },
        {
          matchType: 'starts',
          answer: 'viscosity',
          aliases: [],
          clue: 'A measure of a fluid\'s internal resistance to flowing, making honey much thicker than water.'
        },
        {
          matchType: 'starts',
          answer: 'vertebrate',
          aliases: ['vertebrates'],
          clue: 'Any animal belonging to the subphylum possessing a backbone or spinal column.'
        },
        {
          matchType: 'starts',
          answer: 'vernacular',
          aliases: [],
          clue: 'The everyday spoken language of ordinary local people, as opposed to formal scholarly Latin or literary speech.'
        },
        {
          matchType: 'starts',
          answer: 'valence',
          aliases: [],
          clue: 'Referring to the outermost electrons of an atom that determine how readily it bonds with other elements.'
        },
        {
          matchType: 'starts',
          answer: 'verdict',
          aliases: [],
          clue: 'The formal decision reached by a jury or judge at the end of a courtroom trial.'
        },
        {
          matchType: 'starts',
          answer: 'vacuum',
          aliases: [],
          clue: 'A space completely devoid of air and matter, through which light can travel but sound cannot.'
        },
        {
          matchType: 'starts',
          answer: 'vanguard',
          aliases: [],
          clue: 'The foremost leading position of an army, or the pioneering group pushing new ideas in art, science, or politics.'
        },
        {
          matchType: 'starts',
          answer: 'vascular',
          aliases: [],
          clue: 'Relating to the network of conducting tubes and channels, such as arteries in animals or woody pipes in plants, that transport fluids.'
        },
        {
          matchType: 'starts',
          answer: 'volatility',
          aliases: [],
          clue: 'Either the tendency of a liquid to evaporate rapidly into vapor, or how sharply financial market prices swing up and down.'
        },
        {
          matchType: 'starts',
          answer: 'vignette',
          aliases: [],
          clue: 'A brief, vivid literary sketch or short film scene capturing a single telling moment rather than a full plot.'
        },
        {
          matchType: 'starts',
          answer: 'virtuoso',
          aliases: [],
          clue: 'A musician or artist possessing extraordinary, dazzling technical mastery of their craft.'
        },
        {
          matchType: 'starts',
          answer: 'vestigial',
          aliases: [],
          clue: 'Describing an anatomical organ or structure, like a whale\'s pelvic bone, that has lost most of its ancestral function through evolution.'
        },
        {
          matchType: 'starts',
          answer: 'verisimilitude',
          aliases: [],
          clue: 'The quality in fiction or drama of appearing lifelike, believable, and true to reality.'
        },
        {
          matchType: 'starts',
          answer: 'vandalism',
          aliases: [],
          clue: 'Deliberate, senseless destruction or defacement of public or private property, named after a Germanic tribe that sacked Rome.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'wavelength',
          aliases: [],
          clue: 'The spatial distance between two successive crests or troughs of an oscillating ripple of light, sound, or water.'
        },
        {
          matchType: 'starts',
          answer: 'watershed',
          aliases: [],
          clue: 'Both a ridge of land separating two river drainage basins and a decisive turning point in history.'
        },
        {
          matchType: 'starts',
          answer: 'weathering',
          aliases: [],
          clue: 'The physical or chemical breakdown of solid rock into smaller fragments at Earth\'s surface before transport occurs.'
        },
        {
          matchType: 'starts',
          answer: 'watt',
          aliases: ['watts'],
          clue: 'The standard metric unit of power, measuring one joule of energy transferred or used per second.'
        },
        {
          matchType: 'starts',
          answer: 'whistleblower',
          aliases: ['whistleblowers'],
          clue: 'An insider who publicly exposes illegal, corrupt, or dangerous practices happening inside an organization or government.'
        },
        {
          matchType: 'starts',
          answer: 'welfare',
          aliases: [],
          clue: 'Government programs providing financial aid, healthcare, or social support to citizens in need.'
        },
        {
          matchType: 'starts',
          answer: 'windward',
          aliases: [],
          clue: 'Facing directly into the oncoming breeze or air current, typically forming the wetter, rainier side of a mountain range.'
        },
        {
          matchType: 'starts',
          answer: 'wireframe',
          aliases: [],
          clue: 'A bare-bones visual skeleton or blueprint mapping out the layout and structure of a website or app before styling.'
        },
        {
          matchType: 'starts',
          answer: 'writ',
          aliases: [],
          clue: 'A formal signed legal order issued by a court commanding someone to perform or stop a specific act, as in habeas corpus.'
        },
        {
          matchType: 'starts',
          answer: 'waltz',
          aliases: [],
          clue: 'A graceful ballroom dance and musical form written in triple time, famously popularized in nineteenth-century Vienna.'
        },
        {
          matchType: 'starts',
          answer: 'wetland',
          aliases: ['wetlands'],
          clue: 'A vital water-saturated ecosystem, such as a marsh, bog, or swamp, that filters runoff and shelters diverse wildlife.'
        },
        {
          matchType: 'starts',
          answer: 'workforce',
          aliases: [],
          clue: 'The total population of people employed or actively available for employment within a country or industry.'
        },
        {
          matchType: 'starts',
          answer: 'woodcut',
          aliases: [],
          clue: 'An early printmaking technique in which an artist carves a design in relief into a block of timber, inks it, and presses it onto paper.'
        },
        {
          matchType: 'starts',
          answer: 'warrant',
          aliases: [],
          clue: 'A formal judicial document authorizing police officers to conduct a search, seize evidence, or make an arrest.'
        },
        {
          matchType: 'starts',
          answer: 'wraith',
          aliases: [],
          clue: 'A ghostly, shadowy apparition, often portrayed in folklore as an omen of someone\'s impending death.'
        },
        {
          matchType: 'starts',
          answer: 'wanderlust',
          aliases: [],
          clue: 'A strong, restless desire to travel widely and explore unfamiliar parts of the world.'
        },
        {
          matchType: 'starts',
          answer: 'warlord',
          aliases: [],
          clue: 'A regional military commander who exercises personal rule over a territory by force, especially when central government collapses.'
        },
        {
          matchType: 'starts',
          answer: 'whimsical',
          aliases: [],
          clue: 'Playfully quaint, fanciful, or unpredictably imaginative in a charming way.'
        },
        {
          matchType: 'starts',
          answer: 'wistful',
          aliases: [],
          clue: 'Feeling a quiet, gentle sadness mixed with yearning for something distant or lost.'
        },
        {
          matchType: 'starts',
          answer: 'weir',
          aliases: [],
          clue: 'A low barrier built across a river to raise upstream water levels, regulate flow, or measure discharge.'
        },
        {
          matchType: 'starts',
          answer: 'wireless',
          aliases: [],
          clue: 'Describing communication technology that transmits digital signals through radio waves or infrared light without physical cables.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'xylem',
          aliases: [],
          clue: 'The woody vascular tissue in plants that conducts water and dissolved minerals upward from the roots to the leaves.'
        },
        {
          matchType: 'starts',
          answer: 'xenophobia',
          aliases: [],
          clue: 'Intense fear, prejudice, or hostility directed toward foreigners or people from other cultures.'
        },
        {
          matchType: 'starts',
          answer: 'xenon',
          aliases: [],
          clue: 'A heavy, colorless noble gas used in bright camera flashes, cinema projectors, and spacecraft ion thrusters.'
        },
        {
          matchType: 'starts',
          answer: 'xerophyte',
          aliases: ['xerophytes'],
          clue: 'A hardy plant, such as a cactus or agave, specially adapted to survive in dry desert environments with very little water.'
        },
        {
          matchType: 'contains',
          answer: 'axiom',
          aliases: ['axioms'],
          clue: 'A foundational statement accepted as self-evidently true without proof, serving as a starting point for logical deduction.'
        },
        {
          matchType: 'contains',
          answer: 'oxymoron',
          aliases: [],
          clue: 'A concise figure of speech that pairs two directly contradictory words together, such as deafening silence or bittersweet.'
        },
        {
          matchType: 'contains',
          answer: 'paradox',
          aliases: [],
          clue: 'A seemingly self-contradictory statement or situation that upon closer reflection reveals a surprising truth.'
        },
        {
          matchType: 'contains',
          answer: 'syntax',
          aliases: [],
          clue: 'The exact set of grammatical rules governing how words in a language or commands in computer code must be arranged.'
        },
        {
          matchType: 'contains',
          answer: 'exothermic',
          aliases: [],
          clue: 'Describing a chemical reaction that releases heat energy into its surroundings, making the environment warmer.'
        },
        {
          matchType: 'contains',
          answer: 'taxonomy',
          aliases: [],
          clue: 'The scientific discipline of classifying, naming, and grouping living organisms into nested ranks based on shared ancestry.'
        },
        {
          matchType: 'contains',
          answer: 'cortex',
          aliases: [],
          clue: 'The folded outer layer of an organ, most notably the gray-matter surface of the brain responsible for thought and perception.'
        },
        {
          matchType: 'contains',
          answer: 'vortex',
          aliases: [],
          clue: 'A rapidly whirling mass of fluid or air, such as a whirlpool or tornado, drawn inward around a central axis.'
        },
        {
          matchType: 'contains',
          answer: 'equinox',
          aliases: [],
          clue: 'Either of the two dates each year when the Sun crosses the celestial equator, making day and night nearly equal in length worldwide.'
        },
        {
          matchType: 'contains',
          answer: 'vertex',
          aliases: [],
          clue: 'A corner point where two or more lines, edges, or rays meet in a geometric polygon or three-dimensional solid.'
        },
        {
          matchType: 'contains',
          answer: 'helix',
          aliases: [],
          clue: 'A smooth three-dimensional spiral curve wrapping around a cylinder, famous as the double-stranded twisted shape of DNA.'
        },
        {
          matchType: 'contains',
          answer: 'matrix',
          aliases: [],
          clue: 'A rectangular grid of numbers, symbols, or expressions arranged in rows and columns, vital in linear algebra and computer graphics.'
        },
        {
          matchType: 'contains',
          answer: 'convex',
          aliases: [],
          clue: 'Curving outward like the exterior of a sphere, describing lenses that focus parallel light rays to a single point.'
        },
        {
          matchType: 'contains',
          answer: 'exodus',
          aliases: [],
          clue: 'A mass departure or large-scale migration of people leaving a place at the same time.'
        },
        {
          matchType: 'contains',
          answer: 'orthodox',
          aliases: [],
          clue: 'Strictly following traditional, established doctrines, customs, or accepted practices.'
        },
        {
          matchType: 'contains',
          answer: 'oxidize',
          aliases: ['oxidise'],
          clue: 'To lose electrons in a chemical reaction, often by reacting with the gas we breathe, as when exposed iron rusts.'
        },
        {
          matchType: 'contains',
          answer: 'asphyxia',
          aliases: [],
          clue: 'A life-threatening condition caused by severe deprivation of oxygen to the body, leading to suffocation or loss of consciousness.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yield',
          aliases: [],
          clue: 'Either the amount of product actually produced in a chemical reaction or the financial return earned on an investment or bond.'
        },
        {
          matchType: 'starts',
          answer: 'yeast',
          aliases: [],
          clue: 'A single-celled microscopic fungus that ferments sugars into carbon dioxide and alcohol, making bread rise.'
        },
        {
          matchType: 'starts',
          answer: 'yeoman',
          aliases: [],
          clue: 'In medieval and early modern England, a free farmer who owned and cultivated a modest tract of his own land.'
        },
        {
          matchType: 'starts',
          answer: 'yoke',
          aliases: [],
          clue: 'A wooden crosspiece linking two draft animals, used metaphorically to describe oppressive rule or servitude.'
        },
        {
          matchType: 'starts',
          answer: 'yen',
          aliases: [],
          clue: 'The official national currency of Japan, one of the most heavily traded currencies on global markets.'
        },
        {
          matchType: 'starts',
          answer: 'yaw',
          aliases: [],
          clue: 'The left-or-right turning rotation of an aircraft, spacecraft, or ship around its vertical axis.'
        },
        {
          matchType: 'starts',
          answer: 'yolk',
          aliases: [],
          clue: 'The nutrient-rich central part of an egg that nourishes a developing animal embryo.'
        },
        {
          matchType: 'starts',
          answer: 'yearn',
          aliases: [],
          clue: 'To feel an intense, persistent longing or heartfelt desire for something hard to attain.'
        },
        {
          matchType: 'starts',
          answer: 'yttrium',
          aliases: [],
          clue: 'A silvery transition metal element used in LEDs, camera lenses, and high-temperature superconductors, named after a Swedish village.'
        },
        {
          matchType: 'contains',
          answer: 'symmetry',
          aliases: [],
          clue: 'Exact balanced correspondence in shape, size, and arrangement on opposite sides of a dividing line or plane.'
        },
        {
          matchType: 'contains',
          answer: 'synthesis',
          aliases: [],
          clue: 'The combination of separate elements, molecules, or ideas to form a new, unified whole.'
        },
        {
          matchType: 'contains',
          answer: 'analysis',
          aliases: [],
          clue: 'The detailed examination of a complex topic, text, or substance by breaking it down into smaller parts.'
        },
        {
          matchType: 'contains',
          answer: 'asymptote',
          aliases: ['asymptotes'],
          clue: 'A straight line that a mathematical curve approaches ever more closely without ever touching it at a finite distance.'
        },
        {
          matchType: 'contains',
          answer: 'polygon',
          aliases: ['polygons'],
          clue: 'A flat, closed two-dimensional geometric figure bounded by three or more straight line segments.'
        },
        {
          matchType: 'contains',
          answer: 'abyss',
          aliases: [],
          clue: 'A deep, seemingly bottomless chasm, or the pitch-black ocean zone lying thousands of meters below the surface.'
        },
        {
          matchType: 'contains',
          answer: 'mythology',
          aliases: [],
          clue: 'A traditional collection of sacred stories explaining a culture\'s origins, gods, heroes, and natural phenomena.'
        },
        {
          matchType: 'contains',
          answer: 'cybernetics',
          aliases: [],
          clue: 'The interdisciplinary study of control systems, automated feedback loops, and communication in machines and living organisms.'
        },
        {
          matchType: 'contains',
          answer: 'hygiene',
          aliases: [],
          clue: 'Practices and habits aimed at preserving health and preventing the spread of disease through cleanliness.'
        },
        {
          matchType: 'contains',
          answer: 'alloy',
          aliases: ['alloys'],
          clue: 'A metallic material created by combining a metal with one or more other elements to boost strength or prevent rust, such as bronze or steel.'
        },
        {
          matchType: 'contains',
          answer: 'cryptic',
          aliases: [],
          clue: 'Deliberately mysterious, obscure, or hidden in meaning, requiring clever interpretation to decode.'
        },
        {
          matchType: 'contains',
          answer: 'cynicism',
          aliases: [],
          clue: 'A distrustful attitude assuming people act purely out of selfish motives, rooted in an ancient Greek philosophical school.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zenith',
          aliases: [],
          clue: 'The point in the sky directly overhead an observer, or the highest peak of success and power.'
        },
        {
          matchType: 'starts',
          answer: 'zygote',
          aliases: [],
          clue: 'The single diploid cell formed immediately when a sperm fertilizes an egg, beginning a new organism\'s development.'
        },
        {
          matchType: 'starts',
          answer: 'ziggurat',
          aliases: [],
          clue: 'A massive stepped pyramid temple built of mudbrick by ancient Mesopotamian civilizations such as Sumer and Babylon.'
        },
        {
          matchType: 'starts',
          answer: 'zeitgeist',
          aliases: [],
          clue: 'A German loanword referring to the defining spirit, mood, and intellectual climate of a particular historical era.'
        },
        {
          matchType: 'starts',
          answer: 'zoology',
          aliases: [],
          clue: 'The branch of biological science devoted to the study of animals, their anatomy, behavior, and classification.'
        },
        {
          matchType: 'starts',
          answer: 'zinc',
          aliases: [],
          clue: 'A bluish-white metallic element used to coat iron against rust, form brass with copper, and support immune health.'
        },
        {
          matchType: 'starts',
          answer: 'zealot',
          aliases: [],
          clue: 'A person driven by intense, uncompromising fanaticism in pursuit of a religious, political, or ideological cause.'
        },
        {
          matchType: 'starts',
          answer: 'zephyr',
          aliases: [],
          clue: 'A soft, gentle breeze blowing from the west, named after the ancient Greek god of the west wind.'
        },
        {
          matchType: 'starts',
          answer: 'zooplankton',
          aliases: [],
          clue: 'Microscopic drifting aquatic animals that feed on algae and form a vital link in ocean food webs.'
        },
        {
          matchType: 'starts',
          answer: 'zodiac',
          aliases: [],
          clue: 'The belt of twelve traditional constellations along the Sun\'s apparent yearly path across the sky.'
        },
        {
          matchType: 'starts',
          answer: 'zirconium',
          aliases: [],
          clue: 'A strong, corrosion-resistant metallic element used in nuclear reactor cladding and synthetic diamond-like gemstones.'
        },
        {
          matchType: 'starts',
          answer: 'zeal',
          aliases: [],
          clue: 'Great passion, eager devotion, and tireless enthusiasm for a cause or objective.'
        },
        {
          matchType: 'starts',
          answer: 'zone',
          aliases: [],
          clue: 'A distinct geographical or climatic belt, such as a temperate, tropical, or time-keeping region of Earth.'
        },
        {
          matchType: 'contains',
          answer: 'trapezoid',
          aliases: ['trapezium'],
          clue: 'A four-sided geometric figure that has at least one pair of parallel opposite sides.'
        },
        {
          matchType: 'contains',
          answer: 'hertz',
          aliases: [],
          clue: 'The standard metric unit of wave frequency, equal to one complete cycle per second.'
        },
        {
          matchType: 'contains',
          answer: 'horizon',
          aliases: [],
          clue: 'The apparent line where Earth\'s surface and the sky seem to meet, or the boundary beyond which light cannot escape a black hole.'
        },
        {
          matchType: 'contains',
          answer: 'civilization',
          aliases: ['civilisation'],
          clue: 'A complex human society characterized by cities, organized government, specialized labor, writing, and shared culture.'
        },
        {
          matchType: 'contains',
          answer: 'rhizome',
          aliases: ['rhizomes'],
          clue: 'A horizontal underground plant stem, as in ginger or bamboo, that sends out roots and new shoots from its nodes.'
        },
        {
          matchType: 'contains',
          answer: 'protozoa',
          aliases: ['protozoan', 'protozoans'],
          clue: 'Diverse single-celled eukaryotic microorganisms, such as amoebas and paramecia, that behave like tiny animals and feed on organic matter.'
        },
        {
          matchType: 'contains',
          answer: 'mezzanine',
          aliases: [],
          clue: 'A low intermediate story built between two main floors of a building, or the lowest balcony seating section in a theater.'
        },
        {
          matchType: 'contains',
          answer: 'embezzlement',
          aliases: ['embezzle'],
          clue: 'The white-collar crime of secretly stealing or misusing money or assets entrusted to one\'s care by an employer or organization.'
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
