(function (global) {
  'use strict';

  const BANK_DATA = {
    'adult-medium': {
      A: [
        {
          matchType: 'starts',
          answer: 'amnesty',
          aliases: [],
          clue: 'An official pardon granted by a government to a group of people for past political offenses.'
        },
        {
          matchType: 'starts',
          answer: 'allegory',
          aliases: [],
          clue: 'A narrative, poem, or artwork whose characters and events symbolize deeper moral, political, or philosophical meanings.'
        },
        {
          matchType: 'starts',
          answer: 'armistice',
          aliases: [],
          clue: 'A formal agreement between warring sides to suspend active fighting while negotiating a lasting peace.'
        },
        {
          matchType: 'starts',
          answer: 'archipelago',
          aliases: [],
          clue: 'A chain or extensive cluster of islands scattered across a sea or ocean, such as Indonesia or Japan.'
        },
        {
          matchType: 'starts',
          answer: 'altruism',
          aliases: [],
          clue: 'Selfless concern for the well-being of others, acting to help them without expecting personal reward.'
        },
        {
          matchType: 'starts',
          answer: 'anachronism',
          aliases: [],
          clue: 'A person, custom, or object placed outside its proper historical period, like a wristwatch in a play about ancient Rome.'
        },
        {
          matchType: 'starts',
          answer: 'artifact',
          aliases: ['artefact'],
          clue: 'A human-made object of historical or cultural interest, typically unearthed during an archaeological excavation.'
        },
        {
          matchType: 'starts',
          answer: 'anemia',
          aliases: ['anaemia'],
          clue: 'A medical condition marked by a shortage of healthy red blood cells or iron-rich oxygen carriers, causing fatigue and pallor.'
        },
        {
          matchType: 'starts',
          answer: 'acropolis',
          aliases: [],
          clue: 'The elevated, fortified citadel of an ancient Greek city, most famously the hilltop in Athens crowned by the Parthenon.'
        },
        {
          matchType: 'starts',
          answer: 'aria',
          aliases: [],
          clue: 'An expressive solo vocal piece with orchestral accompaniment, serving as a dramatic highlight in an opera or oratorio.'
        },
        {
          matchType: 'starts',
          answer: 'archetype',
          aliases: [],
          clue: 'A recurring original model, character pattern, or universal symbol found across mythology, literature, and Jungian psychology.'
        },
        {
          matchType: 'starts',
          answer: 'amphitheater',
          aliases: ['amphitheatre'],
          clue: 'A freestanding classical arena with tiered seating encircling a central performance floor, such as the Roman Colosseum.'
        },
        {
          matchType: 'starts',
          answer: 'anthology',
          aliases: [],
          clue: 'A published collection of selected poems, short stories, or essays gathered around a shared theme or era.'
        },
        {
          matchType: 'starts',
          answer: 'arbitration',
          aliases: [],
          clue: 'A method of settling legal, commercial, or labor disputes outside court by submitting the case to an impartial decision-maker.'
        },
        {
          matchType: 'starts',
          answer: 'astrolabe',
          aliases: [],
          clue: 'A historic brass celestial instrument used by medieval navigators and scholars to measure the altitude of the Sun and stars.'
        },
        {
          matchType: 'starts',
          answer: 'autocracy',
          aliases: [],
          clue: 'A system of government in which absolute political power is concentrated in the hands of a single ruler.'
        },
        {
          matchType: 'starts',
          answer: 'apotheosis',
          aliases: [],
          clue: 'The elevation of a person to divine status, or the highest point of glory and perfection reached by an ideal.'
        },
        {
          matchType: 'starts',
          answer: 'aesthetic',
          aliases: ['esthetic'],
          clue: 'Concerned with beauty, artistic taste, and the philosophical principles governing visual and sensory appreciation.'
        },
        {
          matchType: 'starts',
          answer: 'anesthesia',
          aliases: ['anaesthesia'],
          clue: 'Medically induced temporary loss of sensation or consciousness used to prevent pain during surgical procedures.'
        },
        {
          matchType: 'starts',
          answer: 'antibody',
          aliases: ['antibodies'],
          clue: 'A Y-shaped protein produced by the immune system to recognize and neutralize invading bacteria or viruses.'
        },
        {
          matchType: 'starts',
          answer: 'autonomy',
          aliases: [],
          clue: 'The right or condition of self-government, allowing a state, institution, or individual to act independently.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'baroque',
          aliases: [],
          clue: 'An ornate seventeenth-century European style of art, architecture, and music known for grandeur, drama, and rich detail.'
        },
        {
          matchType: 'starts',
          answer: 'bureaucracy',
          aliases: [],
          clue: 'A large administrative system organized around strict hierarchies, specialized departments, and written procedures.'
        },
        {
          matchType: 'starts',
          answer: 'boycott',
          aliases: [],
          clue: 'A coordinated refusal to buy from, trade with, or participate in an organization or nation as a form of protest.'
        },
        {
          matchType: 'starts',
          answer: 'ballad',
          aliases: [],
          clue: 'A narrative poem or song, often passed down orally in quatrains, that recounts a dramatic folk story or romance.'
        },
        {
          matchType: 'starts',
          answer: 'basalt',
          aliases: [],
          clue: 'A dark, fine-grained volcanic igneous rock that forms much of the ocean floor and structures like the Giant\'s Causeway.'
        },
        {
          matchType: 'starts',
          answer: 'biography',
          aliases: [],
          clue: 'A detailed written account of a real person\'s life composed by another author.'
        },
        {
          matchType: 'starts',
          answer: 'bastion',
          aliases: [],
          clue: 'A projecting fortified part of a castle wall, or an institution that staunchly upholds a principle or tradition.'
        },
        {
          matchType: 'starts',
          answer: 'benevolent',
          aliases: [],
          clue: 'Characterized by genuine goodwill, kindness, and a desire to promote the welfare of others.'
        },
        {
          matchType: 'starts',
          answer: 'belligerent',
          aliases: [],
          clue: 'Hostile and aggressively eager to fight, or a nation actively engaged in warfare.'
        },
        {
          matchType: 'starts',
          answer: 'bicameral',
          aliases: [],
          clue: 'Describing a legislature divided into two separate chambers, such as a senate and a house of representatives.'
        },
        {
          matchType: 'starts',
          answer: 'biodiversity',
          aliases: [],
          clue: 'The variety of living species, genetic differences, and ecosystems present within a habitat or across the planet.'
        },
        {
          matchType: 'starts',
          answer: 'bourgeoisie',
          aliases: [],
          clue: 'The property-owning middle class that rose to economic prominence with urban commerce and industrial capitalism.'
        },
        {
          matchType: 'starts',
          answer: 'brevity',
          aliases: [],
          clue: 'Concise and exact use of words in speech or writing, famously called the soul of wit in Hamlet.'
        },
        {
          matchType: 'starts',
          answer: 'buttress',
          aliases: [],
          clue: 'A masonry structure built against or projecting from a wall to reinforce it and absorb the outward thrust of an arch or vault.'
        },
        {
          matchType: 'starts',
          answer: 'byzantium',
          aliases: [],
          clue: 'The ancient Greek city later renamed Constantinople that gave its name to the Eastern Roman Empire and its golden mosaic art.'
        },
        {
          matchType: 'starts',
          answer: 'barometer',
          aliases: [],
          clue: 'A scientific instrument that measures atmospheric pressure to help forecast weather changes and determine altitude.'
        },
        {
          matchType: 'starts',
          answer: 'blasphemy',
          aliases: [],
          clue: 'Speech or action showing irreverence or contempt toward sacred religious beliefs, figures, or deities.'
        },
        {
          matchType: 'starts',
          answer: 'botany',
          aliases: [],
          clue: 'The branch of biology devoted to the scientific study of plants, including their structure, growth, and classification.'
        },
        {
          matchType: 'starts',
          answer: 'bucolic',
          aliases: [],
          clue: 'Relating to the peaceful, idealized charm of rural countryside and pastoral shepherd life.'
        },
        {
          matchType: 'starts',
          answer: 'beethoven',
          aliases: ['ludwig van beethoven'],
          clue: 'Surname of the German composer who bridged the Classical and Romantic eras and wrote the Ninth Symphony after losing his hearing.'
        },
        {
          matchType: 'starts',
          answer: 'bazaar',
          aliases: [],
          clue: 'A bustling traditional marketplace, especially in the Middle East or South Asia, lined with stalls and small shops.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'catalyst',
          aliases: [],
          clue: 'A substance that speeds up a chemical reaction without being consumed, or a person or event that triggers major change.'
        },
        {
          matchType: 'starts',
          answer: 'catharsis',
          aliases: [],
          clue: 'The emotional release and purification experienced by an audience watching a tragedy, a term coined by Aristotle.'
        },
        {
          matchType: 'starts',
          answer: 'cartography',
          aliases: [],
          clue: 'The art and science of designing, surveying, and drawing geographical maps and nautical charts.'
        },
        {
          matchType: 'starts',
          answer: 'charisma',
          aliases: [],
          clue: 'Compelling personal appeal and magnetism that inspires devotion and enthusiastic loyalty in others.'
        },
        {
          matchType: 'starts',
          answer: 'chronology',
          aliases: [],
          clue: 'The arrangement of historical events in the exact order of their occurrence in time.'
        },
        {
          matchType: 'starts',
          answer: 'crescendo',
          aliases: [],
          clue: 'A musical direction indicating a gradual increase in loudness, or a steady buildup toward a climax.'
        },
        {
          matchType: 'starts',
          answer: 'clandestine',
          aliases: [],
          clue: 'Kept strictly secret or carried out covertly, especially to conceal an illicit or politically sensitive purpose.'
        },
        {
          matchType: 'starts',
          answer: 'candor',
          aliases: ['candour'],
          clue: 'The quality of being open, frank, and unreservedly honest in expression.'
        },
        {
          matchType: 'starts',
          answer: 'coalition',
          aliases: [],
          clue: 'A temporary alliance of distinct political parties, factions, or nations formed to pursue a shared goal or govern together.'
        },
        {
          matchType: 'starts',
          answer: 'cognition',
          aliases: [],
          clue: 'The mental processes involved in acquiring knowledge and understanding through thought, perception, memory, and reasoning.'
        },
        {
          matchType: 'starts',
          answer: 'colonnade',
          aliases: [],
          clue: 'A long row of evenly spaced columns supporting an entablature or roof, common in classical temples and civic plazas.'
        },
        {
          matchType: 'starts',
          answer: 'conundrum',
          aliases: [],
          clue: 'A confusing and difficult problem, riddle, or question with no obvious solution.'
        },
        {
          matchType: 'starts',
          answer: 'corroborate',
          aliases: [],
          clue: 'To confirm or strengthen a statement, theory, or testimony by providing independent supporting evidence.'
        },
        {
          matchType: 'starts',
          answer: 'cosmopolitan',
          aliases: [],
          clue: 'Familiar with and at ease across many cultures, or a city populated by people from around the globe.'
        },
        {
          matchType: 'starts',
          answer: 'coup',
          aliases: ['coup detat', 'coup d etat'],
          clue: 'A sudden, decisive, and typically unlawful seizure of political power from an existing government.'
        },
        {
          matchType: 'starts',
          answer: 'calligraphy',
          aliases: [],
          clue: 'The decorative art of producing elegant, stylized handwritten lettering using a broad-tipped pen or brush.'
        },
        {
          matchType: 'starts',
          answer: 'capillary',
          aliases: ['capillaries'],
          clue: 'One of the body\'s tiniest, thinnest blood vessels, where oxygen and nutrients pass between blood and surrounding tissues.'
        },
        {
          matchType: 'starts',
          answer: 'celibacy',
          aliases: [],
          clue: 'The state of voluntarily abstaining from marriage and sexual relations, often because of religious vows.'
        },
        {
          matchType: 'starts',
          answer: 'censorship',
          aliases: [],
          clue: 'The official suppression or prohibition of books, films, news, or speech deemed objectionable or politically sensitive.'
        },
        {
          matchType: 'starts',
          answer: 'chivalry',
          aliases: [],
          clue: 'The medieval knightly code of conduct emphasizing courage, honor, courtesy, and protection of the vulnerable.'
        },
        {
          matchType: 'starts',
          answer: 'catalog',
          aliases: ['catalogue'],
          clue: 'A complete, systematically arranged list of items, books, artworks, or goods, often with descriptions.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'demagogue',
          aliases: [],
          clue: 'A political leader who wins support by appealing to popular desires, fears, and prejudices rather than rational argument.'
        },
        {
          matchType: 'starts',
          answer: 'diaspora',
          aliases: [],
          clue: 'The dispersion of a people or ethnic group beyond their ancestral homeland across different regions of the world.'
        },
        {
          matchType: 'starts',
          answer: 'dichotomy',
          aliases: [],
          clue: 'A sharp division or contrast between two things presented as wholly opposed or mutually exclusive.'
        },
        {
          matchType: 'starts',
          answer: 'diplomacy',
          aliases: [],
          clue: 'The profession and skill of managing international relations and negotiating agreements between sovereign states.'
        },
        {
          matchType: 'starts',
          answer: 'dogma',
          aliases: [],
          clue: 'A principle or set of official beliefs laid down by an authority as incontrovertibly true and beyond question.'
        },
        {
          matchType: 'starts',
          answer: 'dystopia',
          aliases: [],
          clue: 'An imagined society marked by extreme oppression, surveillance, or decay, as depicted in George Orwell\'s Nineteen Eighty-Four.'
        },
        {
          matchType: 'starts',
          answer: 'deciduous',
          aliases: [],
          clue: 'Describing trees and shrubs that shed all their leaves seasonally each autumn before winter dormancy.'
        },
        {
          matchType: 'starts',
          answer: 'deforestation',
          aliases: [],
          clue: 'The large-scale clearing and permanent removal of woodland to make way for farming, logging, or urban expansion.'
        },
        {
          matchType: 'starts',
          answer: 'demography',
          aliases: [],
          clue: 'The statistical study of human populations, analyzing births, deaths, migration, age distribution, and density.'
        },
        {
          matchType: 'starts',
          answer: 'denouement',
          aliases: ['dénouement'],
          clue: 'The final resolution of a play, book, or story in which plot strands are untangled and outcomes revealed.'
        },
        {
          matchType: 'starts',
          answer: 'despot',
          aliases: [],
          clue: 'A ruler who exercises absolute authority in a cruel, arbitrary, and oppressive manner.'
        },
        {
          matchType: 'starts',
          answer: 'dialectic',
          aliases: [],
          clue: 'A method of philosophical inquiry and debate that investigates truth through reasoned argument between opposing viewpoints.'
        },
        {
          matchType: 'starts',
          answer: 'dialogue',
          aliases: ['dialog'],
          clue: 'A spoken or written conversation between two or more characters in a book, play, film, or diplomatic negotiation.'
        },
        {
          matchType: 'starts',
          answer: 'dilemma',
          aliases: [],
          clue: 'A difficult situation requiring a choice between two equally undesirable or competing alternatives.'
        },
        {
          matchType: 'starts',
          answer: 'disparity',
          aliases: [],
          clue: 'A noticeable and often unfair difference or gap in wealth, quality, status, or opportunity.'
        },
        {
          matchType: 'starts',
          answer: 'disseminate',
          aliases: [],
          clue: 'To spread or circulate information, ideas, or knowledge widely across a population.'
        },
        {
          matchType: 'starts',
          answer: 'dormant',
          aliases: [],
          clue: 'Temporarily inactive or suspended in growth or activity, used of seeds, hibernating organisms, and quiet volcanoes.'
        },
        {
          matchType: 'starts',
          answer: 'draconian',
          aliases: [],
          clue: 'Excessively harsh, rigid, and severe, especially describing laws or punishments, named after an ancient Athenian lawgiver.'
        },
        {
          matchType: 'starts',
          answer: 'drought',
          aliases: [],
          clue: 'A prolonged period of abnormally low rainfall leading to acute water shortages and crop failure.'
        },
        {
          matchType: 'starts',
          answer: 'dynasty',
          aliases: [],
          clue: 'A succession of rulers belonging to the same family who govern a country across several generations.'
        },
        {
          matchType: 'starts',
          answer: 'darwin',
          aliases: ['charles darwin'],
          clue: 'Surname of the English naturalist whose voyage aboard HMS Beagle led to the theory of evolution by natural selection.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'ephemeral',
          aliases: [],
          clue: 'Lasting for only a very brief time, fleeting like morning dew or spring cherry blossoms.'
        },
        {
          matchType: 'starts',
          answer: 'embargo',
          aliases: [],
          clue: 'An official government ban halting commercial trade or shipping with a particular country.'
        },
        {
          matchType: 'starts',
          answer: 'empathy',
          aliases: [],
          clue: 'The psychological ability to understand and share the feelings and perspective of another person.'
        },
        {
          matchType: 'starts',
          answer: 'enigma',
          aliases: [],
          clue: 'A person, mystery, or riddle that is puzzling and extraordinarily difficult to interpret or understand.'
        },
        {
          matchType: 'starts',
          answer: 'entropy',
          aliases: [],
          clue: 'A thermodynamic measure of disorder or randomness within a physical system, which tends to increase over time.'
        },
        {
          matchType: 'starts',
          answer: 'epilogue',
          aliases: ['epilog'],
          clue: 'A concluding section or speech added at the end of a book or play to provide commentary or reveal the characters\' later fates.'
        },
        {
          matchType: 'starts',
          answer: 'epiphany',
          aliases: [],
          clue: 'A sudden, vivid moment of insight or realization that reveals the essential meaning of something.'
        },
        {
          matchType: 'starts',
          answer: 'equanimity',
          aliases: [],
          clue: 'Calmness, composure, and evenness of temper maintained during a crisis or stressful situation.'
        },
        {
          matchType: 'starts',
          answer: 'erosion',
          aliases: [],
          clue: 'The gradual geological process by which wind, water, or ice wears away rock and soil and transports it elsewhere.'
        },
        {
          matchType: 'starts',
          answer: 'esoteric',
          aliases: [],
          clue: 'Intended for or understood by only a small circle of people with specialized knowledge or arcane training.'
        },
        {
          matchType: 'starts',
          answer: 'euphemism',
          aliases: [],
          clue: 'A mild or indirect expression substituted for one considered too harsh, blunt, or unpleasant, such as passing away for dying.'
        },
        {
          matchType: 'starts',
          answer: 'euphoria',
          aliases: [],
          clue: 'An intense feeling of elation, excitement, and overwhelming well-being.'
        },
        {
          matchType: 'starts',
          answer: 'eclectic',
          aliases: [],
          clue: 'Deriving ideas, artistic styles, or tastes from a broad and diverse range of sources rather than a single tradition.'
        },
        {
          matchType: 'starts',
          answer: 'ecosystem',
          aliases: [],
          clue: 'A biological community of interacting living organisms together with their physical environment of soil, water, and climate.'
        },
        {
          matchType: 'starts',
          answer: 'egalitarian',
          aliases: [],
          clue: 'Favoring or affirming the principle that all people are equal and deserve the same rights and opportunities.'
        },
        {
          matchType: 'starts',
          answer: 'elegy',
          aliases: [],
          clue: 'A solemn, reflective poem or musical lament composed in mourning for someone who has died.'
        },
        {
          matchType: 'starts',
          answer: 'eloquence',
          aliases: [],
          clue: 'Fluent, persuasive, and graceful expression in speech or writing.'
        },
        {
          matchType: 'starts',
          answer: 'emancipation',
          aliases: [],
          clue: 'The act of freeing people from legal, social, or political restrictions, especially liberation from slavery.'
        },
        {
          matchType: 'starts',
          answer: 'empirical',
          aliases: [],
          clue: 'Based on direct observation, measurement, and experiment rather than pure theory or logic alone.'
        },
        {
          matchType: 'starts',
          answer: 'encyclopedia',
          aliases: ['encyclopaedia'],
          clue: 'A comprehensive reference work containing systematically arranged articles covering many branches of knowledge.'
        },
        {
          matchType: 'starts',
          answer: 'endeavor',
          aliases: ['endeavour'],
          clue: 'A serious, sustained attempt or ambitious enterprise aimed at achieving a challenging goal.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'facade',
          aliases: ['façade'],
          clue: 'The principal front exterior face of a building, or a deceptive outward appearance meant to conceal reality.'
        },
        {
          matchType: 'starts',
          answer: 'fallacy',
          aliases: [],
          clue: 'A mistaken belief or flaw in logical reasoning that renders an argument invalid or misleading.'
        },
        {
          matchType: 'starts',
          answer: 'famine',
          aliases: [],
          clue: 'An extreme and widespread scarcity of food across a region, resulting in severe hunger and malnutrition.'
        },
        {
          matchType: 'starts',
          answer: 'feudalism',
          aliases: [],
          clue: 'The medieval European social and economic order in which lords granted land to vassals in exchange for loyalty and military service.'
        },
        {
          matchType: 'starts',
          answer: 'filibuster',
          aliases: [],
          clue: 'A parliamentary tactic in which a legislator prolongs debate endlessly to delay or block a vote on a proposed bill.'
        },
        {
          matchType: 'starts',
          answer: 'fresco',
          aliases: [],
          clue: 'A mural painting technique in which water-based pigments are applied directly onto newly laid wet lime plaster.'
        },
        {
          matchType: 'starts',
          answer: 'frugal',
          aliases: [],
          clue: 'Sparing and economical with money, food, or resources, avoiding waste without being miserly.'
        },
        {
          matchType: 'starts',
          answer: 'fugue',
          aliases: [],
          clue: 'A contrapuntal musical composition, mastered by Bach, in which a short main theme is introduced by one voice and echoed by others.'
        },
        {
          matchType: 'starts',
          answer: 'fervor',
          aliases: ['fervour'],
          clue: 'Intense, passionate enthusiasm, zeal, or emotional warmth toward a cause or belief.'
        },
        {
          matchType: 'starts',
          answer: 'fjord',
          aliases: ['fiord'],
          clue: 'A long, deep, narrow sea inlet flanked by steep cliffs, carved out by ancient glaciers, notably along the coast of Norway.'
        },
        {
          matchType: 'starts',
          answer: 'flamboyant',
          aliases: [],
          clue: 'Boldly showy, colorful, and extravagant in style or behavior, attracting immediate attention.'
        },
        {
          matchType: 'starts',
          answer: 'fission',
          aliases: [],
          clue: 'The nuclear reaction in which a heavy atomic nucleus splits into lighter nuclei, releasing enormous energy.'
        },
        {
          matchType: 'starts',
          answer: 'folklore',
          aliases: [],
          clue: 'The traditional beliefs, customs, legends, and stories passed orally through generations within a community.'
        },
        {
          matchType: 'starts',
          answer: 'forage',
          aliases: [],
          clue: 'To search widely across an area for wild food or provisions, as animals or troops in the field do.'
        },
        {
          matchType: 'starts',
          answer: 'fortitude',
          aliases: [],
          clue: 'Courage, endurance, and quiet strength of mind shown when facing prolonged pain, danger, or adversity.'
        },
        {
          matchType: 'starts',
          answer: 'franchise',
          aliases: [],
          clue: 'The constitutional right to vote in public elections, or a commercial license granting permission to operate under a brand\'s business model.'
        },
        {
          matchType: 'starts',
          answer: 'frieze',
          aliases: [],
          clue: 'A horizontal sculpted or painted band running along the upper wall of a classical building or room.'
        },
        {
          matchType: 'starts',
          answer: 'fetus',
          aliases: ['foetus'],
          clue: 'An unborn mammal in the later stages of prenatal development after the embryonic period has formed its major organs.'
        },
        {
          matchType: 'starts',
          answer: 'fibonacci',
          aliases: ['leonardo fibonacci', 'leonardo of pisa'],
          clue: 'Name of the medieval Italian mathematician famous for the number sequence in which each term equals the sum of the previous two.'
        },
        {
          matchType: 'starts',
          answer: 'fauna',
          aliases: [],
          clue: 'The collective animal life native to a particular geographic region or geological era.'
        },
        {
          matchType: 'starts',
          answer: 'flora',
          aliases: [],
          clue: 'The collective plant life native to a particular geographic region or geological era.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gargoyle',
          aliases: [],
          clue: 'A grotesque carved stone figure projecting from a Gothic roof gutter to channel rainwater away from the masonry walls.'
        },
        {
          matchType: 'starts',
          answer: 'gastronomy',
          aliases: [],
          clue: 'The art, science, and cultural study of preparing, pairing, and appreciating fine food and culinary traditions.'
        },
        {
          matchType: 'starts',
          answer: 'genealogy',
          aliases: [],
          clue: 'The historical tracing and study of family lineages, ancestry, and hereditary descent.'
        },
        {
          matchType: 'starts',
          answer: 'genre',
          aliases: [],
          clue: 'A recognized category of artistic, literary, or musical work defined by shared style, form, or subject matter.'
        },
        {
          matchType: 'starts',
          answer: 'geopolitics',
          aliases: [],
          clue: 'The study of how territory, borders, natural resources, and physical location shape international relations and state power.'
        },
        {
          matchType: 'starts',
          answer: 'gerrymander',
          aliases: [],
          clue: 'To redraw electoral district boundaries deliberately to give one political party an unfair advantage in elections.'
        },
        {
          matchType: 'starts',
          answer: 'glacier',
          aliases: [],
          clue: 'A vast, slow-moving mass of compacted snow and ice that flows downhill over land and carves deep valleys.'
        },
        {
          matchType: 'starts',
          answer: 'gregarious',
          aliases: [],
          clue: 'Naturally sociable, fond of company, and thriving in groups or herds rather than in solitude.'
        },
        {
          matchType: 'starts',
          answer: 'guerrilla',
          aliases: ['guerilla'],
          clue: 'A member of an irregular armed group that uses ambushes, sabotage, and hit-and-run tactics against a larger army.'
        },
        {
          matchType: 'starts',
          answer: 'guild',
          aliases: [],
          clue: 'A medieval association of skilled artisans or merchants formed to regulate standards, train apprentices, and protect mutual interests.'
        },
        {
          matchType: 'starts',
          answer: 'galvanize',
          aliases: ['galvanise'],
          clue: 'To shock or inspire people into sudden action, or to coat iron or steel with protective zinc to prevent rust.'
        },
        {
          matchType: 'starts',
          answer: 'gambit',
          aliases: [],
          clue: 'A calculated opening move or stratagem, especially in chess, that sacrifices a minor piece to gain a strategic advantage.'
        },
        {
          matchType: 'starts',
          answer: 'genome',
          aliases: [],
          clue: 'The complete set of hereditary instructions encoded in the DNA of an organism.'
        },
        {
          matchType: 'starts',
          answer: 'gestalt',
          aliases: [],
          clue: 'A German psychological principle holding that the mind perceives a unified whole as greater than the sum of its parts.'
        },
        {
          matchType: 'starts',
          answer: 'geyser',
          aliases: [],
          clue: 'A geothermal hot spring that periodically erupts, shooting a tall column of boiling water and steam into the air.'
        },
        {
          matchType: 'starts',
          answer: 'gilded',
          aliases: [],
          clue: 'Covered thinly with gold leaf or gold paint, or describing the lavish late-nineteenth-century era of rapid American industrial wealth.'
        },
        {
          matchType: 'starts',
          answer: 'gluttony',
          aliases: [],
          clue: 'Habitual greed or excessive overindulgence in eating and drinking, counted among the seven deadly sins.'
        },
        {
          matchType: 'starts',
          answer: 'gondola',
          aliases: [],
          clue: 'A long, narrow, flat-bottomed wooden boat traditionally propelled by a single oar along the canals of Venice.'
        },
        {
          matchType: 'starts',
          answer: 'gothic',
          aliases: [],
          clue: 'A medieval European architectural style marked by pointed arches, ribbed vaults, and stained glass, or a genre of gloomy horror fiction.'
        },
        {
          matchType: 'starts',
          answer: 'gullible',
          aliases: [],
          clue: 'Easily persuaded to believe something untrue or deceived by flattery and tricks.'
        },
        {
          matchType: 'starts',
          answer: 'galileo',
          aliases: ['galileo galilei'],
          clue: 'First name of the Italian astronomer who improved the telescope, discovered Jupiter\'s four largest moons, and championed heliocentrism.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hegemony',
          aliases: [],
          clue: 'Predominant political, economic, or cultural dominance exercised by one state or social group over others.'
        },
        {
          matchType: 'starts',
          answer: 'heresy',
          aliases: [],
          clue: 'A belief or opinion deeply at odds with the official doctrine of a church or established orthodoxy.'
        },
        {
          matchType: 'starts',
          answer: 'hierarchy',
          aliases: [],
          clue: 'A system in which people, ranks, or concepts are ordered into successive levels of authority or importance.'
        },
        {
          matchType: 'starts',
          answer: 'hieroglyph',
          aliases: ['hieroglyphic', 'hieroglyphs'],
          clue: 'A stylized pictorial symbol used in the ancient Egyptian writing system on temple walls and papyrus.'
        },
        {
          matchType: 'starts',
          answer: 'hubris',
          aliases: [],
          clue: 'Excessive pride or reckless arrogance that often leads a tragic hero to downfall.'
        },
        {
          matchType: 'starts',
          answer: 'hyperbole',
          aliases: [],
          clue: 'Deliberate and extravagant exaggeration used for rhetorical emphasis or comedic effect, not meant literally.'
        },
        {
          matchType: 'starts',
          answer: 'hypothesis',
          aliases: [],
          clue: 'A testable proposed explanation formulated as a starting point for scientific investigation and experimentation.'
        },
        {
          matchType: 'starts',
          answer: 'haiku',
          aliases: [],
          clue: 'A traditional Japanese poetic form consisting of three unrhymed lines arranged in five, seven, and five syllables.'
        },
        {
          matchType: 'starts',
          answer: 'harbinger',
          aliases: [],
          clue: 'A person, sign, or event that announces or foreshadows the arrival of something to come.'
        },
        {
          matchType: 'starts',
          answer: 'hedonism',
          aliases: [],
          clue: 'The ethical philosophy or lifestyle devoted primarily to the pursuit of sensual pleasure and personal enjoyment.'
        },
        {
          matchType: 'starts',
          answer: 'hemisphere',
          aliases: [],
          clue: 'One half of the Earth, divided horizontally by the equator or vertically by a meridian, or half of the cerebrum.'
        },
        {
          matchType: 'starts',
          answer: 'hemoglobin',
          aliases: ['haemoglobin'],
          clue: 'The iron-rich protein inside red blood cells that binds oxygen in the lungs and carries it throughout the body.'
        },
        {
          matchType: 'starts',
          answer: 'heraldry',
          aliases: [],
          clue: 'The medieval system and study of designing, granting, and blazoning coats of arms and noble emblems.'
        },
        {
          matchType: 'starts',
          answer: 'hibernation',
          aliases: [],
          clue: 'A prolonged winter state of deep metabolic slowdown and dormancy used by mammals like groundhogs and bats to conserve energy.'
        },
        {
          matchType: 'starts',
          answer: 'histology',
          aliases: [],
          clue: 'The branch of biology and medicine concerned with examining the microscopic structure of animal and plant tissues.'
        },
        {
          matchType: 'starts',
          answer: 'homage',
          aliases: [],
          clue: 'Public respect, honor, or creative tribute paid to a person, artistic master, or enduring tradition.'
        },
        {
          matchType: 'starts',
          answer: 'homonym',
          aliases: [],
          clue: 'One of two or more words that share the same spelling or pronunciation while carrying completely different meanings.'
        },
        {
          matchType: 'starts',
          answer: 'horticulture',
          aliases: [],
          clue: 'The art, science, and practice of cultivating gardens, orchards, flowers, fruits, and ornamental plants.'
        },
        {
          matchType: 'starts',
          answer: 'humanism',
          aliases: [],
          clue: 'A Renaissance intellectual movement celebrating classical Greek and Roman learning, individual dignity, and secular reason.'
        },
        {
          matchType: 'starts',
          answer: 'hybrid',
          aliases: [],
          clue: 'An offspring produced by crossbreeding two distinct species or varieties, or a vehicle powered by two different energy sources.'
        },
        {
          matchType: 'starts',
          answer: 'homer',
          aliases: [],
          clue: 'Legendary ancient Greek poet traditionally credited with composing the epic poems the Iliad and the Odyssey.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'iconoclast',
          aliases: [],
          clue: 'A person who challenges or attacks cherished traditions, established institutions, or revered religious images.'
        },
        {
          matchType: 'starts',
          answer: 'ideology',
          aliases: [],
          clue: 'A structured system of political, economic, or moral principles guiding a party, government, or social movement.'
        },
        {
          matchType: 'starts',
          answer: 'idiosyncrasy',
          aliases: [],
          clue: 'A distinctive, quirky habit or peculiar trait unique to a particular individual.'
        },
        {
          matchType: 'starts',
          answer: 'imperative',
          aliases: [],
          clue: 'Of vital importance and urgent necessity, or the grammatical verb mood used for issuing commands.'
        },
        {
          matchType: 'starts',
          answer: 'impressionism',
          aliases: [],
          clue: 'A nineteenth-century French painting movement led by Monet and Renoir that captured fleeting natural light with loose brushstrokes.'
        },
        {
          matchType: 'starts',
          answer: 'impunity',
          aliases: [],
          clue: 'Exemption from punishment, legal accountability, or the harmful consequences of wrongdoing.'
        },
        {
          matchType: 'starts',
          answer: 'incumbent',
          aliases: [],
          clue: 'Currently holding a specific political office or official post, especially during an election campaign.'
        },
        {
          matchType: 'starts',
          answer: 'indigenous',
          aliases: [],
          clue: 'Originating and occurring naturally in a particular region, used of native peoples, languages, plants, or wildlife.'
        },
        {
          matchType: 'starts',
          answer: 'inertia',
          aliases: [],
          clue: 'The physical property of matter to remain at rest or keep moving in a straight line unless acted upon by an outside force.'
        },
        {
          matchType: 'starts',
          answer: 'inflation',
          aliases: [],
          clue: 'A sustained, broad rise in the general price level of goods and services that erodes a currency\'s purchasing power.'
        },
        {
          matchType: 'starts',
          answer: 'infrastructure',
          aliases: [],
          clue: 'The basic physical facilities and networks needed to run a society, including roads, bridges, power grids, and water supply.'
        },
        {
          matchType: 'starts',
          answer: 'inquisition',
          aliases: [],
          clue: 'A medieval and early modern ecclesiastical tribunal established by the Catholic Church to investigate and prosecute religious dissent.'
        },
        {
          matchType: 'starts',
          answer: 'insomnia',
          aliases: [],
          clue: 'A persistent sleep disorder characterized by chronic difficulty falling asleep or staying asleep through the night.'
        },
        {
          matchType: 'starts',
          answer: 'insurgency',
          aliases: [],
          clue: 'An organized, often armed uprising or rebellion launched against an established government or occupying authority.'
        },
        {
          matchType: 'starts',
          answer: 'interlude',
          aliases: [],
          clue: 'A brief musical piece, dramatic scene, or pause occurring between two acts or sections of a larger performance.'
        },
        {
          matchType: 'starts',
          answer: 'intrepid',
          aliases: [],
          clue: 'Fearless, resolute, and adventurous when confronting danger or unexplored territory.'
        },
        {
          matchType: 'starts',
          answer: 'irony',
          aliases: [],
          clue: 'A literary device or situation in which words express the opposite of their literal meaning, or outcomes sharply defy expectations.'
        },
        {
          matchType: 'starts',
          answer: 'isthmus',
          aliases: [],
          clue: 'A narrow strip of land flanked by two bodies of water that connects two larger landmasses, such as Panama or Suez.'
        },
        {
          matchType: 'starts',
          answer: 'isotope',
          aliases: [],
          clue: 'One of two or more variants of the same chemical element having the same number of protons but different numbers of neutrons.'
        },
        {
          matchType: 'starts',
          answer: 'itinerary',
          aliases: [],
          clue: 'A planned route or detailed schedule listing destinations, dates, and stops for a journey.'
        },
        {
          matchType: 'starts',
          answer: 'incandescent',
          aliases: [],
          clue: 'Glowing brightly with visible light as a result of being heated to a very high temperature, as in a filament bulb.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jargon',
          aliases: [],
          clue: 'Specialized technical terminology used by a particular profession or group that is often opaque to outsiders.'
        },
        {
          matchType: 'starts',
          answer: 'jaundice',
          aliases: [],
          clue: 'A medical condition causing yellowing of the skin and eyes due to excess bilirubin in the bloodstream.'
        },
        {
          matchType: 'starts',
          answer: 'jeopardy',
          aliases: [],
          clue: 'Exposure to serious danger, loss, or failure, or a legal doctrine protecting defendants from being tried twice for the same crime.'
        },
        {
          matchType: 'starts',
          answer: 'jettison',
          aliases: [],
          clue: 'To throw cargo or fuel overboard from a ship or aircraft to lighten the load, or to discard an unwanted plan.'
        },
        {
          matchType: 'starts',
          answer: 'jingoism',
          aliases: [],
          clue: 'Extreme, bellicose patriotism advocating aggressive or warlike foreign policy.'
        },
        {
          matchType: 'starts',
          answer: 'jocular',
          aliases: [],
          clue: 'Fond of joking, playful, and characterized by lighthearted humor.'
        },
        {
          matchType: 'starts',
          answer: 'journalism',
          aliases: [],
          clue: 'The profession of gathering, verifying, writing, and reporting news and public affairs through print or broadcast media.'
        },
        {
          matchType: 'starts',
          answer: 'jovial',
          aliases: [],
          clue: 'Cheerful, hearty, and full of friendly good humor, originally linked to the astrological influence of Jupiter.'
        },
        {
          matchType: 'starts',
          answer: 'jubilee',
          aliases: [],
          clue: 'A special anniversary celebration, especially marking twenty-five, fifty, or seventy years of a monarch\'s reign or an institution.'
        },
        {
          matchType: 'starts',
          answer: 'judicial',
          aliases: [],
          clue: 'Relating to courts of law, magistrates, and the official administration of justice.'
        },
        {
          matchType: 'starts',
          answer: 'juggernaut',
          aliases: [],
          clue: 'A massive, relentless force, movement, or organization that crushes everything in its path.'
        },
        {
          matchType: 'starts',
          answer: 'juncture',
          aliases: [],
          clue: 'A particular point in time or critical turning point at which a major decision must be made.'
        },
        {
          matchType: 'starts',
          answer: 'junta',
          aliases: [],
          clue: 'A military or political committee that seizes and rules a country by force, typically following a coup.'
        },
        {
          matchType: 'starts',
          answer: 'jurisdiction',
          aliases: [],
          clue: 'The official legal authority of a court or government agency to make decisions and enforce laws within a defined territory or scope.'
        },
        {
          matchType: 'starts',
          answer: 'janus',
          aliases: [],
          clue: 'The two-faced Roman god of doorways, beginnings, and transitions, from whom the first month of the calendar takes its name.'
        },
        {
          matchType: 'starts',
          answer: 'joyce',
          aliases: ['james joyce'],
          clue: 'Surname of the Irish modernist novelist renowned for Dubliners and the stream-of-consciousness masterpiece Ulysses.'
        },
        {
          matchType: 'starts',
          answer: 'justification',
          aliases: [],
          clue: 'A valid reason, logical defense, or sound explanation showing why an action or belief is right or reasonable.'
        },
        {
          matchType: 'starts',
          answer: 'juvenile',
          aliases: [],
          clue: 'Relating to young people who have not yet reached legal adulthood, or describing immature behavior.'
        },
        {
          matchType: 'starts',
          answer: 'jade',
          aliases: [],
          clue: 'A tough, lustrous ornamental gemstone, typically green or white, prized for millennia in Chinese and Mesoamerican carving.'
        },
        {
          matchType: 'starts',
          answer: 'judgment',
          aliases: ['judgement'],
          clue: 'The capacity to make sensible decisions, or the formal ruling pronounced by a court at the close of a legal case.'
        },
        {
          matchType: 'starts',
          answer: 'joust',
          aliases: [],
          clue: 'A medieval tournament contest in which two armored knights charge on horseback trying to unseat each other with lances.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kaleidoscope',
          aliases: [],
          clue: 'An optical tube containing mirrors and colored glass fragments that displays shifting symmetrical patterns when rotated, or a constantly changing medley.'
        },
        {
          matchType: 'starts',
          answer: 'karma',
          aliases: [],
          clue: 'The Hindu and Buddhist principle that a person\'s ethical actions determine their future fate or rebirth.'
        },
        {
          matchType: 'starts',
          answer: 'kelvin',
          aliases: [],
          clue: 'The international scientific temperature scale whose zero point represents absolute zero, where molecular motion ceases.'
        },
        {
          matchType: 'starts',
          answer: 'keratin',
          aliases: [],
          clue: 'A tough fibrous structural protein that forms human hair and fingernails, as well as animal horns, hooves, and feathers.'
        },
        {
          matchType: 'starts',
          answer: 'keystone',
          aliases: [],
          clue: 'The central wedge-shaped block at the summit of a masonry arch that locks all the other pieces into place.'
        },
        {
          matchType: 'starts',
          answer: 'kibbutz',
          aliases: [],
          clue: 'A collective agricultural or industrial community in Israel traditionally organized around shared property and labor.'
        },
        {
          matchType: 'starts',
          answer: 'kiln',
          aliases: [],
          clue: 'A high-temperature furnace or oven used for firing pottery, baking bricks, or drying timber.'
        },
        {
          matchType: 'starts',
          answer: 'kimono',
          aliases: [],
          clue: 'A traditional full-length Japanese robe with wide sleeves, wrapped across the front and secured with a broad sash called an obi.'
        },
        {
          matchType: 'starts',
          answer: 'kinetic',
          aliases: [],
          clue: 'Relating to or resulting from physical motion, as in the energy possessed by a moving object.'
        },
        {
          matchType: 'starts',
          answer: 'kinship',
          aliases: [],
          clue: 'Blood relationship, family ties, or a deep feeling of shared affinity and connection between people.'
        },
        {
          matchType: 'starts',
          answer: 'kiosk',
          aliases: [],
          clue: 'A small freestanding pavilion or booth used for selling newspapers and refreshments or housing an interactive digital terminal.'
        },
        {
          matchType: 'starts',
          answer: 'kismet',
          aliases: [],
          clue: 'Fate or inescapable destiny, a word borrowed into English from Turkish and Arabic.'
        },
        {
          matchType: 'starts',
          answer: 'kitsch',
          aliases: [],
          clue: 'Art, decor, or objects considered garish, overly sentimental, or in poor taste, though sometimes appreciated ironically.'
        },
        {
          matchType: 'starts',
          answer: 'kleptocracy',
          aliases: [],
          clue: 'A corrupt system of government in which rulers exploit their authority to steal public funds and enrich themselves.'
        },
        {
          matchType: 'starts',
          answer: 'knack',
          aliases: [],
          clue: 'An acquired natural skill, clever trick, or effortless talent for performing a tricky task.'
        },
        {
          matchType: 'starts',
          answer: 'knell',
          aliases: [],
          clue: 'The slow, solemn ringing of a bell, especially for a funeral, or an omen signaling the end of an institution.'
        },
        {
          matchType: 'starts',
          answer: 'kowtow',
          aliases: [],
          clue: 'To bow deeply in traditional Chinese deference, or figuratively to behave in an overly submissive, obsequious way.'
        },
        {
          matchType: 'starts',
          answer: 'kremlin',
          aliases: [],
          clue: 'A historic Russian fortified citadel, especially the Moscow complex housing the official residence of the country\'s president.'
        },
        {
          matchType: 'starts',
          answer: 'kudos',
          aliases: [],
          clue: 'Praise, acclaim, and well-earned prestige received for a notable achievement.'
        },
        {
          matchType: 'starts',
          answer: 'kaiser',
          aliases: [],
          clue: 'The historic title borne by the emperors of Germany from 1871 until the end of the First World War.'
        },
        {
          matchType: 'starts',
          answer: 'kafka',
          aliases: ['franz kafka'],
          clue: 'Surname of the Prague-born German-language author of The Metamorphosis and The Trial, whose name inspired an adjective for nightmarish bureaucracy.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'labyrinth',
          aliases: [],
          clue: 'An intricate network of winding passages designed to confuse anyone trying to find the exit, famously built on Crete for the Minotaur.'
        },
        {
          matchType: 'starts',
          answer: 'laconic',
          aliases: [],
          clue: 'Using remarkably few words; brief and pithy in speech, named after the famously terse inhabitants of ancient Sparta\'s region.'
        },
        {
          matchType: 'starts',
          answer: 'lament',
          aliases: [],
          clue: 'A passionate expression of grief, sorrow, or mourning, often set as a poem or mournful piece of music.'
        },
        {
          matchType: 'starts',
          answer: 'latitude',
          aliases: [],
          clue: 'The geographic angular distance of a location north or south of the Earth\'s equator, measured in degrees.'
        },
        {
          matchType: 'starts',
          answer: 'laureate',
          aliases: [],
          clue: 'A person honored with a distinguished prize or official title for outstanding achievement in poetry, literature, or the sciences.'
        },
        {
          matchType: 'starts',
          answer: 'legacy',
          aliases: [],
          clue: 'Money or property bequeathed in a will, or the lasting impact handed down from an earlier era or historical figure.'
        },
        {
          matchType: 'starts',
          answer: 'legitimacy',
          aliases: [],
          clue: 'Conformity to recognized laws, constitutional rules, or the accepted right of a government to exercise authority.'
        },
        {
          matchType: 'starts',
          answer: 'lethargy',
          aliases: [],
          clue: 'A state of sluggishness, apathy, and persistent lack of physical or mental energy.'
        },
        {
          matchType: 'starts',
          answer: 'leukemia',
          aliases: ['leukaemia'],
          clue: 'A cancer of the blood-forming tissues characterized by the rapid overproduction of abnormal white blood cells.'
        },
        {
          matchType: 'starts',
          answer: 'levy',
          aliases: [],
          clue: 'To impose and collect a tax, fee, or fine by official legal authority, or to conscript troops.'
        },
        {
          matchType: 'starts',
          answer: 'liaison',
          aliases: [],
          clue: 'A close working link or designated go-between facilitating communication between two organizations or military units.'
        },
        {
          matchType: 'starts',
          answer: 'libel',
          aliases: [],
          clue: 'A false published written or broadcast statement that unjustly damages a person\'s reputation.'
        },
        {
          matchType: 'starts',
          answer: 'libretto',
          aliases: [],
          clue: 'The complete sung and spoken text written for an opera, operetta, or other extended vocal dramatic work.'
        },
        {
          matchType: 'starts',
          answer: 'limerick',
          aliases: [],
          clue: 'A humorous five-line poem with an AABBA rhyme scheme and bouncy rhythm, popularized by Edward Lear.'
        },
        {
          matchType: 'starts',
          answer: 'linguistics',
          aliases: [],
          clue: 'The scientific study of human language, examining its sounds, grammar, historical evolution, and meaning.'
        },
        {
          matchType: 'starts',
          answer: 'litigation',
          aliases: [],
          clue: 'The formal legal process of bringing, contesting, and resolving a lawsuit through a court of law.'
        },
        {
          matchType: 'starts',
          answer: 'liturgy',
          aliases: [],
          clue: 'The prescribed form and sequence of prayers, readings, and rituals performed during public religious worship.'
        },
        {
          matchType: 'starts',
          answer: 'longitude',
          aliases: [],
          clue: 'The geographic angular distance measured east or west of the prime meridian passing through Greenwich.'
        },
        {
          matchType: 'starts',
          answer: 'lucid',
          aliases: [],
          clue: 'Expressed clearly and easily understood, or showing rational, coherent mental awareness.'
        },
        {
          matchType: 'starts',
          answer: 'luster',
          aliases: ['lustre'],
          clue: 'A gentle sheen or soft glow reflected from a polished surface, pearl, or mineral, or radiant distinction.'
        },
        {
          matchType: 'starts',
          answer: 'lyricism',
          aliases: [],
          clue: 'An expressive, melodic, and deeply emotional quality in poetry, prose, painting, or music.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'magnanimous',
          aliases: [],
          clue: 'Generous and noble in spirit, especially when forgiving a rival or showing grace toward someone less powerful.'
        },
        {
          matchType: 'starts',
          answer: 'malaise',
          aliases: [],
          clue: 'A general feeling of discomfort, unease, or quiet decline whose exact cause is difficult to pinpoint.'
        },
        {
          matchType: 'starts',
          answer: 'mandate',
          aliases: [],
          clue: 'An official order or formal authorization granted by voters or a governing body to carry out a specific policy.'
        },
        {
          matchType: 'starts',
          answer: 'maneuver',
          aliases: ['manoeuvre'],
          clue: 'A skillful, carefully planned movement by troops or vehicles, or a clever tactical step in politics or negotiation.'
        },
        {
          matchType: 'starts',
          answer: 'manifesto',
          aliases: [],
          clue: 'A public written declaration setting forth the political principles, aims, and agenda of a party, artist group, or movement.'
        },
        {
          matchType: 'starts',
          answer: 'maritime',
          aliases: [],
          clue: 'Connected with the sea, ocean navigation, coastal trade, or naval shipping law.'
        },
        {
          matchType: 'starts',
          answer: 'martyr',
          aliases: [],
          clue: 'A person who suffers persecution or death rather than renounce deeply held religious beliefs or a moral cause.'
        },
        {
          matchType: 'starts',
          answer: 'mausoleum',
          aliases: [],
          clue: 'A stately, monumental above-ground tomb built to house the remains of a ruler or prominent figure, such as the Taj Mahal.'
        },
        {
          matchType: 'starts',
          answer: 'maverick',
          aliases: [],
          clue: 'An independent-minded individual who refuses to conform to party orthodoxy or conventional expectations.'
        },
        {
          matchType: 'starts',
          answer: 'medieval',
          aliases: ['mediaeval'],
          clue: 'Relating to the European Middle Ages, spanning roughly from the fall of the Western Roman Empire to the Renaissance.'
        },
        {
          matchType: 'starts',
          answer: 'melancholy',
          aliases: [],
          clue: 'A pensive, lingering sadness or wistful gloom, once linked in classical medicine to an excess of black bile.'
        },
        {
          matchType: 'starts',
          answer: 'mercantilism',
          aliases: [],
          clue: 'An early modern economic doctrine holding that national wealth depends on maximizing exports, accumulating bullion, and protecting domestic trade.'
        },
        {
          matchType: 'starts',
          answer: 'metamorphosis',
          aliases: [],
          clue: 'A profound physical transformation, such as a caterpillar turning into a butterfly, or a dramatic change in character.'
        },
        {
          matchType: 'starts',
          answer: 'metaphor',
          aliases: [],
          clue: 'A figure of speech that describes one thing by directly equating it with another unrelated thing without using like or as.'
        },
        {
          matchType: 'starts',
          answer: 'metropolis',
          aliases: [],
          clue: 'A vast, bustling capital or major urban center serving as the economic and cultural hub of a region.'
        },
        {
          matchType: 'starts',
          answer: 'millennium',
          aliases: [],
          clue: 'A span of one thousand years, or the ceremonial transition marking the start of a new thousand-year era.'
        },
        {
          matchType: 'starts',
          answer: 'mitosis',
          aliases: [],
          clue: 'The process of cell division in which a single parent cell duplicates its chromosomes to form two genetically identical daughter cells.'
        },
        {
          matchType: 'starts',
          answer: 'monarchy',
          aliases: [],
          clue: 'A form of government in which supreme authority or ceremonial headship of state is vested in a hereditary king or queen.'
        },
        {
          matchType: 'starts',
          answer: 'monologue',
          aliases: ['monolog'],
          clue: 'A long uninterrupted speech delivered by a single actor on stage, in a film, or during a stand-up comedy routine.'
        },
        {
          matchType: 'starts',
          answer: 'monopoly',
          aliases: [],
          clue: 'Exclusive market control held by a single company or state entity over the supply of a commodity or service, eliminating competition.'
        },
        {
          matchType: 'starts',
          answer: 'mosaic',
          aliases: [],
          clue: 'A decorative picture or geometric pattern assembled from thousands of tiny colored tiles of glass, stone, or ceramic.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'narcissism',
          aliases: [],
          clue: 'Excessive self-admiration and preoccupation with one\'s own image or importance, named after a Greek youth who fell in love with his reflection.'
        },
        {
          matchType: 'starts',
          answer: 'narrative',
          aliases: [],
          clue: 'A spoken or written account of connected events forming a structured story or historical interpretation.'
        },
        {
          matchType: 'starts',
          answer: 'nebula',
          aliases: [],
          clue: 'A vast interstellar cloud of gas and dust in space, often serving as a nursery where new stars are born.'
        },
        {
          matchType: 'starts',
          answer: 'neoclassical',
          aliases: [],
          clue: 'An eighteenth- and early-nineteenth-century artistic and architectural revival inspired by the symmetry, restraint, and grandeur of ancient Greece and Rome.'
        },
        {
          matchType: 'starts',
          answer: 'nepotism',
          aliases: [],
          clue: 'The unfair practice of using political or professional power to grant jobs, favors, or promotions to relatives.'
        },
        {
          matchType: 'starts',
          answer: 'neuron',
          aliases: ['neurone'],
          clue: 'A specialized nerve cell that transmits electrical and chemical signals throughout the brain and spinal cord.'
        },
        {
          matchType: 'starts',
          answer: 'nihilism',
          aliases: [],
          clue: 'The philosophical stance asserting that life has no inherent objective meaning, purpose, or intrinsic moral value.'
        },
        {
          matchType: 'starts',
          answer: 'nirvana',
          aliases: [],
          clue: 'In Buddhism, the ultimate transcendent state of liberation from suffering, desire, and the cycle of rebirth.'
        },
        {
          matchType: 'starts',
          answer: 'nocturne',
          aliases: [],
          clue: 'A dreamy, lyrical musical composition inspired by the night, famously perfected for solo piano by Frederic Chopin.'
        },
        {
          matchType: 'starts',
          answer: 'nomad',
          aliases: [],
          clue: 'A member of a community with no permanent settlement who moves seasonally from place to place in search of pasture or resources.'
        },
        {
          matchType: 'starts',
          answer: 'nomenclature',
          aliases: [],
          clue: 'A standardized system of naming rules used to classify items in a scientific field, such as biological species or chemical compounds.'
        },
        {
          matchType: 'starts',
          answer: 'nonchalant',
          aliases: [],
          clue: 'Appearing casually calm, relaxed, and unconcerned even in tense or demanding circumstances.'
        },
        {
          matchType: 'starts',
          answer: 'nostalgia',
          aliases: [],
          clue: 'A bittersweet sentimental longing for an earlier time, place, or cherished chapter of the past.'
        },
        {
          matchType: 'starts',
          answer: 'notary',
          aliases: [],
          clue: 'A publicly authorized official empowered to witness signatures, administer oaths, and certify legal documents.'
        },
        {
          matchType: 'starts',
          answer: 'novella',
          aliases: [],
          clue: 'A work of prose fiction longer than a short story yet briefer than a full-length book, such as Steinbeck\'s Of Mice and Men.'
        },
        {
          matchType: 'starts',
          answer: 'nuance',
          aliases: [],
          clue: 'A subtle distinction or delicate shade of variation in meaning, tone, color, or expression.'
        },
        {
          matchType: 'starts',
          answer: 'nullify',
          aliases: [],
          clue: 'To declare a law, contract, or legal decision officially void and without binding force.'
        },
        {
          matchType: 'starts',
          answer: 'numismatics',
          aliases: [],
          clue: 'The scholarly study and collection of coins, paper currency, tokens, and commemorative medals.'
        },
        {
          matchType: 'starts',
          answer: 'nuremberg',
          aliases: [],
          clue: 'The Bavarian city famous for the post-World War Two international tribunals that prosecuted major Nazi leaders for war crimes.'
        },
        {
          matchType: 'starts',
          answer: 'nadir',
          aliases: [],
          clue: 'The lowest point in the fortunes of a person, empire, or career, or the celestial point directly beneath an observer.'
        },
        {
          matchType: 'starts',
          answer: 'nemesis',
          aliases: [],
          clue: 'A formidable, seemingly inescapable rival or agent of downfall, named after the Greek goddess of retribution.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'oasis',
          aliases: [],
          clue: 'A fertile patch of greenery supplied by a natural spring or underground aquifer amid an arid desert.'
        },
        {
          matchType: 'starts',
          answer: 'obelisk',
          aliases: [],
          clue: 'A tall, four-sided stone pillar tapering toward a pyramidal apex, originally erected in pairs before ancient Egyptian temples.'
        },
        {
          matchType: 'starts',
          answer: 'oblivion',
          aliases: [],
          clue: 'The state of being completely forgotten by history, or total unawareness of one\'s surroundings.'
        },
        {
          matchType: 'starts',
          answer: 'obscure',
          aliases: [],
          clue: 'Little known, uncertain, or difficult to see and understand clearly.'
        },
        {
          matchType: 'starts',
          answer: 'obsolete',
          aliases: [],
          clue: 'Outdated and no longer produced or used because a newer technology or method has superseded it.'
        },
        {
          matchType: 'starts',
          answer: 'obsidian',
          aliases: [],
          clue: 'A shiny, jet-black volcanic glass formed when lava cools so rapidly that mineral crystals have no time to grow.'
        },
        {
          matchType: 'starts',
          answer: 'obstinate',
          aliases: [],
          clue: 'Stubbornly refusing to change one\'s opinion, course of action, or habits despite persuasion.'
        },
        {
          matchType: 'starts',
          answer: 'odyssey',
          aliases: [],
          clue: 'A long, eventful, and perilous journey filled with trials, named after Homer\'s epic tale of a returning Greek hero.'
        },
        {
          matchType: 'starts',
          answer: 'oligarchy',
          aliases: [],
          clue: 'A form of government in which political power rests exclusively in the hands of a small, privileged elite.'
        },
        {
          matchType: 'starts',
          answer: 'ombudsman',
          aliases: [],
          clue: 'An independent official appointed to investigate citizens\' complaints against government agencies or public institutions.'
        },
        {
          matchType: 'starts',
          answer: 'omnipotent',
          aliases: [],
          clue: 'Possessing unlimited, supreme power and the ability to do anything.'
        },
        {
          matchType: 'starts',
          answer: 'omnivore',
          aliases: [],
          clue: 'An animal whose natural diet includes both plant matter and meat from other animals, such as bears and humans.'
        },
        {
          matchType: 'starts',
          answer: 'onomatopoeia',
          aliases: [],
          clue: 'The formation or use of a word whose sound imitates the noise it describes, such as buzz, hiss, or sizzle.'
        },
        {
          matchType: 'starts',
          answer: 'opaque',
          aliases: [],
          clue: 'Blocking light completely so nothing can be seen through it, or describing prose that is hard to fathom.'
        },
        {
          matchType: 'starts',
          answer: 'opulence',
          aliases: [],
          clue: 'Lavish, visible wealth, luxury, and extravagant splendor.'
        },
        {
          matchType: 'starts',
          answer: 'oratorio',
          aliases: [],
          clue: 'A grand musical composition for solo voices, chorus, and orchestra on a sacred theme, performed in concert without staging, such as Handel\'s Messiah.'
        },
        {
          matchType: 'starts',
          answer: 'origami',
          aliases: [],
          clue: 'The traditional Japanese art of folding a single flat sheet of paper into intricate geometric or animal sculptures without cutting.'
        },
        {
          matchType: 'starts',
          answer: 'ornithology',
          aliases: [],
          clue: 'The branch of zoology devoted specifically to the scientific study of birds, their behavior, and migration.'
        },
        {
          matchType: 'starts',
          answer: 'osmosis',
          aliases: [],
          clue: 'The spontaneous movement of water molecules across a semipermeable membrane from a dilute solution toward a more concentrated one.'
        },
        {
          matchType: 'starts',
          answer: 'ostracize',
          aliases: ['ostracise'],
          clue: 'To deliberately exclude someone from a community or social group, originally an ancient Athenian vote to banish a citizen for ten years.'
        },
        {
          matchType: 'starts',
          answer: 'overture',
          aliases: [],
          clue: 'An orchestral introduction played before the curtain rises on an opera, ballet, or musical, often previewing its main melodies.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'pacifism',
          aliases: [],
          clue: 'The principled belief that war and violence are morally unjustifiable and that all disputes should be settled peacefully.'
        },
        {
          matchType: 'starts',
          answer: 'palindrome',
          aliases: [],
          clue: 'A word, phrase, or number that reads identically forward and backward, such as madam, radar, or level.'
        },
        {
          matchType: 'starts',
          answer: 'panacea',
          aliases: [],
          clue: 'A mythical universal cure-all believed capable of healing every disease or solving every social ill.'
        },
        {
          matchType: 'starts',
          answer: 'pandemic',
          aliases: [],
          clue: 'An outbreak of an infectious disease that spreads across multiple continents and affects a large share of the global population.'
        },
        {
          matchType: 'starts',
          answer: 'pantheon',
          aliases: [],
          clue: 'All the gods of a particular mythology collectively, or the domed Roman temple originally dedicated to them.'
        },
        {
          matchType: 'starts',
          answer: 'paradigm',
          aliases: [],
          clue: 'A typical example, foundational model, or prevailing conceptual framework guiding scientific thinking in an era.'
        },
        {
          matchType: 'starts',
          answer: 'parchment',
          aliases: [],
          clue: 'A durable writing material prepared from scraped, stretched animal skin, widely used for manuscripts before paper spread across Europe.'
        },
        {
          matchType: 'starts',
          answer: 'parody',
          aliases: [],
          clue: 'A humorous imitation of a writer\'s, artist\'s, or genre\'s characteristic style created for satirical or comic effect.'
        },
        {
          matchType: 'starts',
          answer: 'partisan',
          aliases: [],
          clue: 'A fervent, often biased supporter of a political faction or cause, or an armed resistance fighter behind enemy lines.'
        },
        {
          matchType: 'starts',
          answer: 'pastoral',
          aliases: [],
          clue: 'Depicting idealized rural shepherd life in literature, painting, or music, or relating to a minister\'s spiritual care of a congregation.'
        },
        {
          matchType: 'starts',
          answer: 'patent',
          aliases: [],
          clue: 'An exclusive legal grant issued by a government giving an inventor sole rights to make, use, or sell a novel invention for a set term.'
        },
        {
          matchType: 'starts',
          answer: 'patriarchy',
          aliases: [],
          clue: 'A social or family structure in which men hold primary authority, leadership, and hereditary lineage.'
        },
        {
          matchType: 'starts',
          answer: 'patronage',
          aliases: [],
          clue: 'Financial backing and sponsorship given to artists or scholars, or the power to award political offices and favors.'
        },
        {
          matchType: 'starts',
          answer: 'pediatric',
          aliases: ['paediatric'],
          clue: 'Relating to the branch of medicine focused on the health, growth, and medical care of infants, children, and adolescents.'
        },
        {
          matchType: 'starts',
          answer: 'peninsula',
          aliases: [],
          clue: 'A landmass bordered by water on three sides while remaining connected to a mainland, such as Italy or Iberia.'
        },
        {
          matchType: 'starts',
          answer: 'perjury',
          aliases: [],
          clue: 'The criminal offense of willfully telling a lie after swearing an oath to tell the truth in a court of law.'
        },
        {
          matchType: 'starts',
          answer: 'photosynthesis',
          aliases: [],
          clue: 'The biochemical process by which green plants, algae, and some bacteria convert sunlight, water, and carbon dioxide into glucose and oxygen.'
        },
        {
          matchType: 'starts',
          answer: 'plagiarism',
          aliases: [],
          clue: 'The dishonest practice of presenting another author\'s words, research, or creative ideas as one\'s own original work.'
        },
        {
          matchType: 'starts',
          answer: 'plebiscite',
          aliases: [],
          clue: 'A direct vote in which all eligible citizens of a region or nation decide a major constitutional or territorial question.'
        },
        {
          matchType: 'starts',
          answer: 'pragmatic',
          aliases: [],
          clue: 'Dealing with problems sensibly and realistically based on practical outcomes rather than abstract theory.'
        },
        {
          matchType: 'starts',
          answer: 'prologue',
          aliases: ['prolog'],
          clue: 'An introductory scene, speech, or chapter preceding the main action of a play or book to establish background context.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quagmire',
          aliases: [],
          clue: 'A soft, boggy tract of marshy land that gives way underfoot, or an awkward, entangled predicament hard to escape.'
        },
        {
          matchType: 'starts',
          answer: 'qualm',
          aliases: [],
          clue: 'An uneasy pang of doubt, scruple, or moral misgiving about the rightness of an action.'
        },
        {
          matchType: 'starts',
          answer: 'quandary',
          aliases: [],
          clue: 'A state of perplexity and uncertainty over what decision to make in a difficult situation.'
        },
        {
          matchType: 'starts',
          answer: 'quantum',
          aliases: [],
          clue: 'The smallest discrete packet of energy or physical property in subatomic physics, giving its name to modern atomic mechanics.'
        },
        {
          matchType: 'starts',
          answer: 'quarantine',
          aliases: [],
          clue: 'A period of strict isolation imposed on travelers, ships, or patients to prevent the spread of contagious disease, named from the Italian for forty days.'
        },
        {
          matchType: 'starts',
          answer: 'quartet',
          aliases: [],
          clue: 'A musical ensemble of four performers or a composition written for four voices or instruments, especially strings.'
        },
        {
          matchType: 'starts',
          answer: 'quartz',
          aliases: [],
          clue: 'A hard, abundant crystalline mineral composed of silicon dioxide, prized for gemstones like amethyst and precision timepiece oscillators.'
        },
        {
          matchType: 'starts',
          answer: 'quasar',
          aliases: [],
          clue: 'An extraordinarily luminous active galactic core powered by a supermassive black hole billions of light-years away.'
        },
        {
          matchType: 'starts',
          answer: 'quay',
          aliases: [],
          clue: 'A solid stone or concrete platform built alongside a harbor or river for loading and unloading ships.'
        },
        {
          matchType: 'starts',
          answer: 'quell',
          aliases: [],
          clue: 'To suppress a rebellion, riot, or uprising by force, or to calm intense fear and anxiety.'
        },
        {
          matchType: 'starts',
          answer: 'querulous',
          aliases: [],
          clue: 'Habitually complaining, petulant, and whining in tone.'
        },
        {
          matchType: 'starts',
          answer: 'query',
          aliases: [],
          clue: 'A formal question raised to clarify a doubt, or a structured request retrieving specific data from a database.'
        },
        {
          matchType: 'starts',
          answer: 'queue',
          aliases: [],
          clue: 'A line of people or vehicles awaiting their turn, or an ordered computing data structure processed first-in, first-out.'
        },
        {
          matchType: 'starts',
          answer: 'quietude',
          aliases: [],
          clue: 'A state of deep stillness, calm, and serene peace.'
        },
        {
          matchType: 'starts',
          answer: 'quintessential',
          aliases: [],
          clue: 'Representing the purest, most perfect, and most characteristic example of a particular quality or class.'
        },
        {
          matchType: 'starts',
          answer: 'quintet',
          aliases: [],
          clue: 'A group of five musicians or singers, or a musical work scored for five distinct parts.'
        },
        {
          matchType: 'starts',
          answer: 'quip',
          aliases: [],
          clue: 'A clever, spontaneous, and witty remark tossed off in conversation.'
        },
        {
          matchType: 'starts',
          answer: 'quixotic',
          aliases: [],
          clue: 'Exceedingly idealistic, romantic, and impractical, derived from Cervantes\'s famous Spanish knight-errant.'
        },
        {
          matchType: 'starts',
          answer: 'quorum',
          aliases: [],
          clue: 'The minimum number of members who must be present at a parliamentary or board meeting to conduct valid business and vote.'
        },
        {
          matchType: 'starts',
          answer: 'quota',
          aliases: [],
          clue: 'A fixed numerical limit or proportional share imposed on imports, immigration, production, or representation.'
        },
        {
          matchType: 'starts',
          answer: 'quotient',
          aliases: [],
          clue: 'The mathematical result obtained by dividing one number by another, or a measured degree of a trait like intelligence.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'ramification',
          aliases: [],
          clue: 'A complex, often unwelcome consequence or side effect branching out from an earlier action or decision.'
        },
        {
          matchType: 'starts',
          answer: 'rancor',
          aliases: ['rancour'],
          clue: 'Deep-seated bitterness, spitefulness, and lingering resentment.'
        },
        {
          matchType: 'starts',
          answer: 'ratify',
          aliases: [],
          clue: 'To give formal legislative or executive approval to a treaty, constitutional amendment, or official agreement so it takes legal effect.'
        },
        {
          matchType: 'starts',
          answer: 'recession',
          aliases: [],
          clue: 'A period of broad economic decline marked by falling trade, reduced industrial output, and shrinking gross domestic product.'
        },
        {
          matchType: 'starts',
          answer: 'reciprocity',
          aliases: [],
          clue: 'The practice of exchanging privileges, favors, or trade concessions mutually between people or nations.'
        },
        {
          matchType: 'starts',
          answer: 'referendum',
          aliases: [],
          clue: 'A general ballot in which the electorate votes directly to accept or reject a specific law or policy proposal.'
        },
        {
          matchType: 'starts',
          answer: 'reformation',
          aliases: [],
          clue: 'The sixteenth-century European religious movement sparked by Martin Luther that challenged papal authority and birthed Protestantism.'
        },
        {
          matchType: 'starts',
          answer: 'refraction',
          aliases: [],
          clue: 'The bending of a light ray or wave as it passes obliquely from one transparent medium, such as air, into another of different density, such as water.'
        },
        {
          matchType: 'starts',
          answer: 'regency',
          aliases: [],
          clue: 'A period during which an appointed substitute governs a monarchy because the sovereign is underage, absent, or incapacitated.'
        },
        {
          matchType: 'starts',
          answer: 'rejuvenate',
          aliases: [],
          clue: 'To restore youthful vigor, freshness, or vitality to a person, place, or aging institution.'
        },
        {
          matchType: 'starts',
          answer: 'relic',
          aliases: [],
          clue: 'A surviving artifact from an earlier age, or an object venerated in religion for its connection to a saint or martyr.'
        },
        {
          matchType: 'starts',
          answer: 'renaissance',
          aliases: [],
          clue: 'The vibrant European cultural rebirth of the fourteenth through sixteenth centuries celebrating classical antiquity, art, and scientific inquiry.'
        },
        {
          matchType: 'starts',
          answer: 'reparation',
          aliases: ['reparations'],
          clue: 'Compensation, typically financial, paid by a defeated nation or wrongdoer to make amends for war damages or historical injustice.'
        },
        {
          matchType: 'starts',
          answer: 'repertoire',
          aliases: [],
          clue: 'The complete stock of plays, musical pieces, roles, or skills that a performer or company is prepared to present.'
        },
        {
          matchType: 'starts',
          answer: 'requiem',
          aliases: [],
          clue: 'A solemn Catholic Mass for the repose of the dead, or a grand choral musical setting composed for it by masters like Mozart and Verdi.'
        },
        {
          matchType: 'starts',
          answer: 'resilience',
          aliases: [],
          clue: 'The capacity to withstand shocks and recover swiftly from hardship, trauma, or environmental disruption.'
        },
        {
          matchType: 'starts',
          answer: 'reticent',
          aliases: [],
          clue: 'Reserved, restrained, and reluctant to reveal one\'s thoughts or feelings openly.'
        },
        {
          matchType: 'starts',
          answer: 'rhetoric',
          aliases: [],
          clue: 'The classical art of effective, persuasive speaking or writing, or impressive language lacking genuine substance.'
        },
        {
          matchType: 'starts',
          answer: 'rigor',
          aliases: ['rigour'],
          clue: 'Strict precision, thoroughness, and uncompromising intellectual or disciplinary exactness.'
        },
        {
          matchType: 'starts',
          answer: 'rococo',
          aliases: [],
          clue: 'An eighteenth-century French decorative and architectural style known for delicate pastel colors, playful curves, and elaborate shell-like motifs.'
        },
        {
          matchType: 'starts',
          answer: 'rembrandt',
          aliases: ['rembrandt van rijn'],
          clue: 'First name of the Dutch Golden Age master famed for dramatic light and shadow in The Night Watch and dozens of self-portraits.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'sabotage',
          aliases: [],
          clue: 'Deliberate secret destruction or obstruction of machinery, supply lines, or plans for political, military, or industrial reasons.'
        },
        {
          matchType: 'starts',
          answer: 'sanction',
          aliases: ['sanctions'],
          clue: 'An economic or diplomatic penalty imposed on a nation to enforce international law, or official permission approving an action.'
        },
        {
          matchType: 'starts',
          answer: 'sarcophagus',
          aliases: [],
          clue: 'An ornate carved stone coffin, often adorned with reliefs and inscriptions, used in ancient Egypt, Greece, and Rome.'
        },
        {
          matchType: 'starts',
          answer: 'satire',
          aliases: [],
          clue: 'A literary or dramatic work that uses irony, wit, and ridicule to expose human folly, hypocrisy, or political corruption.'
        },
        {
          matchType: 'starts',
          answer: 'savanna',
          aliases: ['savannah'],
          clue: 'A vast tropical or subtropical grassland plain dotted with scattered trees, characteristic of East Africa.'
        },
        {
          matchType: 'starts',
          answer: 'scepter',
          aliases: ['sceptre'],
          clue: 'An ornamental staff or wand carried by a reigning monarch as a ceremonial emblem of royal authority.'
        },
        {
          matchType: 'starts',
          answer: 'schism',
          aliases: [],
          clue: 'A formal split or deep ideological division within a religious body, political party, or organized movement.'
        },
        {
          matchType: 'starts',
          answer: 'scrutinize',
          aliases: ['scrutinise'],
          clue: 'To examine or inspect something closely, thoroughly, and critically in search of flaws or hidden details.'
        },
        {
          matchType: 'starts',
          answer: 'secular',
          aliases: [],
          clue: 'Separate from religious doctrine or ecclesiastical control, relating to worldly civil and civic affairs.'
        },
        {
          matchType: 'starts',
          answer: 'sedition',
          aliases: [],
          clue: 'Conduct or speech inciting rebellion, subversion, or unlawful resistance against the authority of the state.'
        },
        {
          matchType: 'starts',
          answer: 'seismic',
          aliases: [],
          clue: 'Relating to earthquakes or elastic vibrations traveling through the Earth\'s crust, or describing an upheaval of enormous impact.'
        },
        {
          matchType: 'starts',
          answer: 'semantics',
          aliases: [],
          clue: 'The branch of linguistics and logic concerned with the meaning of words, phrases, and symbols.'
        },
        {
          matchType: 'starts',
          answer: 'serendipity',
          aliases: [],
          clue: 'The happy phenomenon of making fortunate, unexpected discoveries purely by chance.'
        },
        {
          matchType: 'starts',
          answer: 'skeptic',
          aliases: ['sceptic'],
          clue: 'A person inclined to question or doubt accepted claims, conventional wisdom, or unproven beliefs.'
        },
        {
          matchType: 'starts',
          answer: 'soliloquy',
          aliases: [],
          clue: 'A dramatic speech in a play delivered by a lone character speaking their innermost thoughts aloud to the audience.'
        },
        {
          matchType: 'starts',
          answer: 'solstice',
          aliases: [],
          clue: 'Either of the two dates each year when the Sun reaches its highest or lowest point in the sky, producing the longest or shortest day.'
        },
        {
          matchType: 'starts',
          answer: 'sovereignty',
          aliases: [],
          clue: 'Supreme, independent political authority exercised by a self-governing state over its own territory and laws.'
        },
        {
          matchType: 'starts',
          answer: 'stoicism',
          aliases: [],
          clue: 'An ancient Greek school of philosophy founded by Zeno that teaches virtue, reason, and calm endurance of hardship without complaint.'
        },
        {
          matchType: 'starts',
          answer: 'stratosphere',
          aliases: [],
          clue: 'The second major layer of Earth\'s atmosphere above the troposphere, home to the protective ozone layer.'
        },
        {
          matchType: 'starts',
          answer: 'subsidy',
          aliases: [],
          clue: 'Direct financial assistance or a tax break granted by a government to support an industry, farm sector, or public service.'
        },
        {
          matchType: 'starts',
          answer: 'symbiosis',
          aliases: [],
          clue: 'A close, long-term biological interaction between two different living species, often benefiting one or both partners.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'taboo',
          aliases: [],
          clue: 'A strict social, cultural, or religious prohibition against a particular practice, topic, or word, borrowed from Polynesian languages.'
        },
        {
          matchType: 'starts',
          answer: 'tacit',
          aliases: [],
          clue: 'Understood, implied, or agreed upon silently without ever being stated aloud.'
        },
        {
          matchType: 'starts',
          answer: 'tactile',
          aliases: [],
          clue: 'Connected with the sense of touch, or tangible and perceptible through physical contact.'
        },
        {
          matchType: 'starts',
          answer: 'talisman',
          aliases: [],
          clue: 'An inscribed ring, stone, or amulet believed to possess magical power to bring good fortune or ward off evil.'
        },
        {
          matchType: 'starts',
          answer: 'tariff',
          aliases: [],
          clue: 'A government tax or customs duty levied on imported or exported goods to raise revenue or shield domestic industries.'
        },
        {
          matchType: 'starts',
          answer: 'taxonomy',
          aliases: [],
          clue: 'The scientific discipline of naming, defining, and classifying living organisms into hierarchical groups, pioneered by Linnaeus.'
        },
        {
          matchType: 'starts',
          answer: 'tectonic',
          aliases: [],
          clue: 'Relating to the large-scale movement and deformation of the rigid plates forming the Earth\'s crust.'
        },
        {
          matchType: 'starts',
          answer: 'temperance',
          aliases: [],
          clue: 'Moderation and self-restraint in behavior or appetite, or the historic movement advocating abstinence from alcohol.'
        },
        {
          matchType: 'starts',
          answer: 'tenacious',
          aliases: [],
          clue: 'Holding firmly to a goal, principle, or grip with persistent determination despite setbacks.'
        },
        {
          matchType: 'starts',
          answer: 'tenet',
          aliases: [],
          clue: 'A core principle, doctrine, or foundational belief held by a philosophy, religion, or movement.'
        },
        {
          matchType: 'starts',
          answer: 'theocracy',
          aliases: [],
          clue: 'A system of government in which religious leaders rule in the name of divine law and clergy hold supreme state power.'
        },
        {
          matchType: 'starts',
          answer: 'thesaurus',
          aliases: [],
          clue: 'A reference book or digital tool that groups words together by shared meaning as synonyms and related concepts.'
        },
        {
          matchType: 'starts',
          answer: 'threshold',
          aliases: [],
          clue: 'A doorway sill crossed to enter a room, or the minimum intensity or limit required to trigger a physical or psychological response.'
        },
        {
          matchType: 'starts',
          answer: 'timbre',
          aliases: [],
          clue: 'The distinctive tonal color or quality of a musical voice or instrument that sets a violin apart from a flute playing the same pitch.'
        },
        {
          matchType: 'starts',
          answer: 'totalitarian',
          aliases: [],
          clue: 'Describing a centralized dictatorship that demands complete subservience and regulates every facet of public and private life.'
        },
        {
          matchType: 'starts',
          answer: 'trajectory',
          aliases: [],
          clue: 'The curved path followed by a projectile, spacecraft, or planet moving under the influence of gravity and thrust.'
        },
        {
          matchType: 'starts',
          answer: 'transcend',
          aliases: [],
          clue: 'To rise above or go beyond ordinary physical limits, expectations, or boundaries of experience.'
        },
        {
          matchType: 'starts',
          answer: 'treatise',
          aliases: [],
          clue: 'A formal, systematic, and comprehensive written work examining the principles and evidence of a specific subject.'
        },
        {
          matchType: 'starts',
          answer: 'tributary',
          aliases: [],
          clue: 'A smaller river or stream that flows into and feeds a larger main river or lake.'
        },
        {
          matchType: 'starts',
          answer: 'troubadour',
          aliases: [],
          clue: 'A medieval lyric poet-musician from southern France who composed and sang songs of courtly love and chivalry.'
        },
        {
          matchType: 'starts',
          answer: 'tyranny',
          aliases: [],
          clue: 'Cruel, oppressive, and arbitrary rule exercised by an absolute leader unchecked by law.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'ubiquitous',
          aliases: [],
          clue: 'Seeming to be present, appearing, or found everywhere at the same time.'
        },
        {
          matchType: 'starts',
          answer: 'ultimatum',
          aliases: [],
          clue: 'A final, uncompromising demand backed by the threat of severe consequences or war if rejected by a deadline.'
        },
        {
          matchType: 'starts',
          answer: 'ultraviolet',
          aliases: [],
          clue: 'Electromagnetic radiation with wavelengths just shorter than the visible spectrum, responsible for sunburns and largely absorbed by the ozone layer.'
        },
        {
          matchType: 'starts',
          answer: 'unanimous',
          aliases: [],
          clue: 'Supported in complete agreement by every single voter, juror, or participant without a single dissent.'
        },
        {
          matchType: 'starts',
          answer: 'understatement',
          aliases: [],
          clue: 'The deliberate presentation of something as smaller, calmer, or less severe than it actually is, often for dry ironic effect.'
        },
        {
          matchType: 'starts',
          answer: 'unilateral',
          aliases: [],
          clue: 'Undertaken or decided by only one nation, party, or side without the consent or participation of others.'
        },
        {
          matchType: 'starts',
          answer: 'upheaval',
          aliases: [],
          clue: 'A sudden, violent, or sweeping disruption that overturns an existing social, political, or geological order.'
        },
        {
          matchType: 'starts',
          answer: 'urbanization',
          aliases: ['urbanisation'],
          clue: 'The demographic shift and growth of cities as populations migrate from rural areas into metropolitan centers.'
        },
        {
          matchType: 'starts',
          answer: 'usurp',
          aliases: [],
          clue: 'To seize a throne, political office, or legal authority unlawfully and by force.'
        },
        {
          matchType: 'starts',
          answer: 'usury',
          aliases: [],
          clue: 'The unethical or illegal practice of lending money at unreasonably high, exploitative rates of interest.'
        },
        {
          matchType: 'starts',
          answer: 'utilitarian',
          aliases: [],
          clue: 'Designed for practical usefulness rather than ornament, or belonging to the ethical philosophy seeking the greatest happiness for the greatest number.'
        },
        {
          matchType: 'starts',
          answer: 'utopia',
          aliases: [],
          clue: 'An imagined ideal commonwealth of social harmony and perfection, coined by Sir Thomas More in 1516.'
        },
        {
          matchType: 'starts',
          answer: 'umbra',
          aliases: [],
          clue: 'The darkest, innermost cone of a shadow cast during a solar or lunar eclipse, where light from the source is completely blocked.'
        },
        {
          matchType: 'starts',
          answer: 'unbridled',
          aliases: [],
          clue: 'Uncontrolled, unrestrained, and left wholly free of limits or discipline, like wild enthusiasm or ambition.'
        },
        {
          matchType: 'starts',
          answer: 'uncanny',
          aliases: [],
          clue: 'Strangely eerie, mysterious, and unsettlingly familiar yet impossible to explain rationally.'
        },
        {
          matchType: 'starts',
          answer: 'undermine',
          aliases: [],
          clue: 'To gradually weaken the foundation, credibility, or effectiveness of a person, institution, or plan from beneath.'
        },
        {
          matchType: 'starts',
          answer: 'unequivocal',
          aliases: [],
          clue: 'Leaving no room whatsoever for doubt, hesitation, or double meaning; unmistakably clear.'
        },
        {
          matchType: 'starts',
          answer: 'unscrupulous',
          aliases: [],
          clue: 'Having or showing no moral principles; willing to act dishonestly or ruthlessly to achieve an aim.'
        },
        {
          matchType: 'starts',
          answer: 'untenable',
          aliases: [],
          clue: 'Incapable of being logically defended, sustained, or occupied against attack or criticism.'
        },
        {
          matchType: 'starts',
          answer: 'urbane',
          aliases: [],
          clue: 'Suave, polished, courteous, and refined in manners and conversation.'
        },
        {
          matchType: 'starts',
          answer: 'uranium',
          aliases: [],
          clue: 'A dense, silvery radioactive metallic element with atomic number 92, widely used as fuel in nuclear reactors.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'vacillate',
          aliases: [],
          clue: 'To waver indecisively back and forth between two competing opinions, choices, or courses of action.'
        },
        {
          matchType: 'starts',
          answer: 'vaccine',
          aliases: [],
          clue: 'A biological preparation that stimulates the immune system to build protective defenses against a specific infectious disease.'
        },
        {
          matchType: 'starts',
          answer: 'vagrant',
          aliases: [],
          clue: 'A homeless wanderer who moves from place to place without settled residence or regular employment.'
        },
        {
          matchType: 'starts',
          answer: 'valor',
          aliases: ['valour'],
          clue: 'Great personal courage, bravery, and steadfastness in the face of mortal danger, especially in battle.'
        },
        {
          matchType: 'starts',
          answer: 'vanguard',
          aliases: [],
          clue: 'The foremost division advancing at the head of an army, or the pioneering leaders of a new artistic or political movement.'
        },
        {
          matchType: 'starts',
          answer: 'vanity',
          aliases: [],
          clue: 'Excessive pride in one\'s physical appearance, status, or achievements, or the futile emptiness of worldly ambition.'
        },
        {
          matchType: 'starts',
          answer: 'vassal',
          aliases: [],
          clue: 'A medieval noble or landholder who swore feudal loyalty and military service to a superior lord in return for an estate.'
        },
        {
          matchType: 'starts',
          answer: 'vaudeville',
          aliases: [],
          clue: 'A lively variety entertainment popular in late-nineteenth- and early-twentieth-century North America featuring comedy sketches, song, dance, and acrobatics.'
        },
        {
          matchType: 'starts',
          answer: 'vehement',
          aliases: [],
          clue: 'Showing intense passion, forceful conviction, or fiery emotion in speech or opposition.'
        },
        {
          matchType: 'starts',
          answer: 'velocity',
          aliases: [],
          clue: 'The physical speed of an object combined with the specific direction in which it is traveling.'
        },
        {
          matchType: 'starts',
          answer: 'vendetta',
          aliases: [],
          clue: 'A prolonged, bitter feud between rival families or individuals marked by cycles of vengeance and retaliation.'
        },
        {
          matchType: 'starts',
          answer: 'venerable',
          aliases: [],
          clue: 'Commanding deep respect and reverence on account of great age, wisdom, or historic dignity.'
        },
        {
          matchType: 'starts',
          answer: 'veracity',
          aliases: [],
          clue: 'Habitual devotion to truthfulness, factual accuracy, and reliability.'
        },
        {
          matchType: 'starts',
          answer: 'verbatim',
          aliases: [],
          clue: 'Word for word, reproducing an original speech or text with exact precision.'
        },
        {
          matchType: 'starts',
          answer: 'verdict',
          aliases: [],
          clue: 'The formal decision reached by a jury or judge at the conclusion of a courtroom trial.'
        },
        {
          matchType: 'starts',
          answer: 'vernacular',
          aliases: [],
          clue: 'The everyday native language or local dialect spoken by ordinary people of a region, as opposed to formal Latin or scholarly tongues.'
        },
        {
          matchType: 'starts',
          answer: 'versatile',
          aliases: [],
          clue: 'Capable of adapting smoothly to many different functions, roles, or disciplines.'
        },
        {
          matchType: 'starts',
          answer: 'veto',
          aliases: [],
          clue: 'The constitutional power of a president, monarch, or Security Council member to reject and block a proposed law or resolution.'
        },
        {
          matchType: 'starts',
          answer: 'vicarious',
          aliases: [],
          clue: 'Experienced imaginatively through the feelings, triumphs, or adventures of another person rather than directly.'
        },
        {
          matchType: 'starts',
          answer: 'vigilant',
          aliases: [],
          clue: 'Keeping careful, alert watch to detect possible danger, threats, or hidden difficulties.'
        },
        {
          matchType: 'starts',
          answer: 'virtuoso',
          aliases: [],
          clue: 'A performer, especially a classical musician, possessing extraordinary technical mastery and expressive brilliance.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'watershed',
          aliases: [],
          clue: 'A geographic ridge dividing neighboring river drainage basins, or a historic turning point marking a decisive shift in events.'
        },
        {
          matchType: 'starts',
          answer: 'whimsical',
          aliases: [],
          clue: 'Playfully quaint, fanciful, and unpredictably imaginative in tone or design.'
        },
        {
          matchType: 'starts',
          answer: 'wistful',
          aliases: [],
          clue: 'Filled with quiet, pensive yearning or gentle melancholy for something lost or out of reach.'
        },
        {
          matchType: 'starts',
          answer: 'wraith',
          aliases: [],
          clue: 'A pale, ghostly apparition or shadowy phantom believed to appear shortly before or after someone\'s death.'
        },
        {
          matchType: 'starts',
          answer: 'wrought',
          aliases: [],
          clue: 'Shaped, hammered, or beaten into decorative form, especially describing malleable ornamental ironwork.'
        },
        {
          matchType: 'starts',
          answer: 'wanderlust',
          aliases: [],
          clue: 'A strong, restless impulse and passionate longing to travel and explore distant parts of the globe.'
        },
        {
          matchType: 'starts',
          answer: 'warlord',
          aliases: [],
          clue: 'A regional military commander who wields autonomous political power over territory through personal armed force.'
        },
        {
          matchType: 'starts',
          answer: 'warranty',
          aliases: [],
          clue: 'A written guarantee issued by a manufacturer promising to repair or replace a defective product within a specified period.'
        },
        {
          matchType: 'starts',
          answer: 'wayfarer',
          aliases: [],
          clue: 'A traveler journeying across long distances, especially on foot along open roads.'
        },
        {
          matchType: 'starts',
          answer: 'weimar',
          aliases: [],
          clue: 'The German city that gave its name to the fragile democratic republic governing Germany between 1919 and 1933.'
        },
        {
          matchType: 'starts',
          answer: 'welfare',
          aliases: [],
          clue: 'The general health, prosperity, and well-being of a community, or government financial programs aiding citizens in need.'
        },
        {
          matchType: 'starts',
          answer: 'westphalia',
          aliases: [],
          clue: 'The German region where the landmark 1648 peace treaties ended the Thirty Years\' War and shaped modern state sovereignty.'
        },
        {
          matchType: 'starts',
          answer: 'wharf',
          aliases: [],
          clue: 'A sturdy timber or stone landing structure built along a shoreline where vessels moor to load and discharge cargo.'
        },
        {
          matchType: 'starts',
          answer: 'whet',
          aliases: [],
          clue: 'To sharpen the cutting edge of a blade on a stone, or figuratively to stimulate someone\'s appetite or curiosity.'
        },
        {
          matchType: 'starts',
          answer: 'whistleblower',
          aliases: [],
          clue: 'An insider who exposes illegal, corrupt, or unsafe practices occurring within a government agency or private corporation.'
        },
        {
          matchType: 'starts',
          answer: 'wilderness',
          aliases: [],
          clue: 'An uncultivated, uninhabited expanse of natural terrain left largely untouched by human settlement.'
        },
        {
          matchType: 'starts',
          answer: 'wily',
          aliases: [],
          clue: 'Skilled at gaining an advantage through clever stratagems, craftiness, and cunning deceit.'
        },
        {
          matchType: 'starts',
          answer: 'windfall',
          aliases: [],
          clue: 'An unexpected stroke of financial good fortune, or ripe fruit blown down from orchard trees by a strong gust.'
        },
        {
          matchType: 'starts',
          answer: 'winnow',
          aliases: [],
          clue: 'To blow away chaff from harvested grain using air currents, or to sift through candidates to keep only the finest.'
        },
        {
          matchType: 'starts',
          answer: 'wisteria',
          aliases: [],
          clue: 'A woody climbing vine prized in gardens for its cascading, fragrant clusters of violet-blue or white springtime blossoms.'
        },
        {
          matchType: 'starts',
          answer: 'witticism',
          aliases: [],
          clue: 'A brief, clever, and sharply amusing observation or turn of phrase.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'xenophobia',
          aliases: [],
          clue: 'Intense fear, distrust, or prejudice against people from foreign countries or unfamiliar cultures.'
        },
        {
          matchType: 'starts',
          answer: 'xylem',
          aliases: [],
          clue: 'Vascular plant tissue that conducts water and dissolved minerals upward from the roots to the leaves.'
        },
        {
          matchType: 'starts',
          answer: 'xerophyte',
          aliases: [],
          clue: 'A plant adapted to survive in arid environments with very little water, such as a cactus or agave.'
        },
        {
          matchType: 'starts',
          answer: 'xenon',
          aliases: [],
          clue: 'A colorless, heavy noble gas with atomic number 54, used in high-intensity flash lamps and ion thrusters.'
        },
        {
          matchType: 'contains',
          answer: 'paradox',
          aliases: [],
          clue: 'A seemingly self-contradictory statement or situation that upon closer examination may prove to be true.'
        },
        {
          matchType: 'contains',
          answer: 'axiom',
          aliases: [],
          clue: 'A self-evident statement or foundational principle accepted as true without proof in mathematics or logic.'
        },
        {
          matchType: 'contains',
          answer: 'lexicon',
          aliases: [],
          clue: 'The complete vocabulary of a language, a branch of knowledge, or an individual author.'
        },
        {
          matchType: 'contains',
          answer: 'syntax',
          aliases: [],
          clue: 'The set of grammatical rules governing how words are arranged to form phrases and sentences.'
        },
        {
          matchType: 'contains',
          answer: 'juxtapose',
          aliases: [],
          clue: 'To place two contrasting ideas, images, or objects side by side to highlight their differences.'
        },
        {
          matchType: 'contains',
          answer: 'orthodox',
          aliases: [],
          clue: 'Conforming strictly to established doctrine, traditional beliefs, or conventionally accepted practices.'
        },
        {
          matchType: 'contains',
          answer: 'exodus',
          aliases: [],
          clue: 'A mass departure of people from a place, or the biblical book recounting the Israelites leaving Egypt.'
        },
        {
          matchType: 'contains',
          answer: 'exonerate',
          aliases: [],
          clue: 'To officially clear someone from blame, suspicion, or a criminal charge after reviewing evidence.'
        },
        {
          matchType: 'contains',
          answer: 'elixir',
          aliases: [],
          clue: 'A magical or medicinal potion sought by medieval alchemists to cure disease or prolong life indefinitely.'
        },
        {
          matchType: 'contains',
          answer: 'vortex',
          aliases: [],
          clue: 'A whirling mass of fluid or air, such as a whirlpool or tornado, that draws objects toward its center.'
        },
        {
          matchType: 'contains',
          answer: 'equinox',
          aliases: [],
          clue: 'One of the two annual dates when the Sun crosses the celestial equator, making day and night nearly equal in length.'
        },
        {
          matchType: 'contains',
          answer: 'calyx',
          aliases: [],
          clue: 'The outermost whorl of leaf-like sepals that protects a flower bud before it opens.'
        },
        {
          matchType: 'contains',
          answer: 'crux',
          aliases: [],
          clue: 'The decisive, central, or most difficult point at the heart of a problem or argument.'
        },
        {
          matchType: 'contains',
          answer: 'cortex',
          aliases: [],
          clue: 'The outer layer of an organ, especially the folded gray matter of the brain responsible for higher thought.'
        },
        {
          matchType: 'contains',
          answer: 'oxymoron',
          aliases: [],
          clue: 'A figure of speech that pairs two contradictory terms together, such as deafening silence or bittersweet.'
        },
        {
          matchType: 'contains',
          answer: 'phalanx',
          aliases: [],
          clue: 'A tight rectangular battle formation of ancient Greek infantry armed with long spears and overlapping shields.'
        },
        {
          matchType: 'contains',
          answer: 'exhume',
          aliases: [],
          clue: 'To dig up a buried body or ancient object from the ground, often for forensic investigation.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yeoman',
          aliases: [],
          clue: 'A historic English freeholder who cultivated his own modest farm, or a naval petty officer performing clerical duties.'
        },
        {
          matchType: 'starts',
          answer: 'yurt',
          aliases: [],
          clue: 'A circular, portable felt-covered tent mounted on a collapsible wooden lattice frame, traditionally used by Central Asian nomads.'
        },
        {
          matchType: 'starts',
          answer: 'yoke',
          aliases: [],
          clue: 'A carved wooden crosspiece fastened over the necks of two oxen pulling a plow, or a symbol of oppressive bondage.'
        },
        {
          matchType: 'starts',
          answer: 'yield',
          aliases: [],
          clue: 'The agricultural harvest produced per acre, the annual financial return on an investment, or to surrender under pressure.'
        },
        {
          matchType: 'starts',
          answer: 'yearn',
          aliases: [],
          clue: 'To feel an intense, aching longing or deep emotional desire for someone or something far away.'
        },
        {
          matchType: 'starts',
          answer: 'yuletide',
          aliases: [],
          clue: 'The traditional festive winter season surrounding Christmas, rooted in ancient Germanic midwinter celebrations.'
        },
        {
          matchType: 'starts',
          answer: 'yiddish',
          aliases: [],
          clue: 'The historic High German-derived language written in Hebrew script, spoken for centuries by Ashkenazi Jewish communities across Europe.'
        },
        {
          matchType: 'starts',
          answer: 'yangtze',
          aliases: [],
          clue: 'Asia\'s longest river, flowing more than six thousand kilometers across China from the Tibetan Plateau to the East China Sea near Shanghai.'
        },
        {
          matchType: 'starts',
          answer: 'yalta',
          aliases: [],
          clue: 'The Crimean resort city where Churchill, Roosevelt, and Stalin met in February 1945 to plan the postwar reorganization of Europe.'
        },
        {
          matchType: 'starts',
          answer: 'yorktown',
          aliases: [],
          clue: 'The historic Virginia site where the 1781 siege forced Lord Cornwallis to surrender, effectively deciding the American Revolutionary War.'
        },
        {
          matchType: 'starts',
          answer: 'yucatan',
          aliases: ['yucatán'],
          clue: 'The broad limestone peninsula in southeastern Mexico famed for Mayan ruins such as Chichen Itza and the Chicxulub asteroid crater.'
        },
        {
          matchType: 'starts',
          answer: 'yukon',
          aliases: [],
          clue: 'The rugged northwestern Canadian territory and major river that drew tens of thousands of prospectors during the 1890s Klondike Gold Rush.'
        },
        {
          matchType: 'starts',
          answer: 'yosemite',
          aliases: [],
          clue: 'The iconic California national park in the Sierra Nevada celebrated for granite monoliths like Half Dome and towering waterfalls.'
        },
        {
          matchType: 'starts',
          answer: 'yoruba',
          aliases: [],
          clue: 'One of the largest West African ethnic groups and languages, centered in southwestern Nigeria and celebrated for bronze sculpture and rich mythology.'
        },
        {
          matchType: 'starts',
          answer: 'yeats',
          aliases: ['william butler yeats', 'w b yeats'],
          clue: 'Surname of the Nobel Prize-winning Irish poet and playwright who co-founded Dublin\'s Abbey Theatre and wrote The Second Coming.'
        },
        {
          matchType: 'starts',
          answer: 'yttrium',
          aliases: [],
          clue: 'A silvery rare-earth transition metal with atomic number 39, named after a Swedish quarry village and used in lasers and superconductors.'
        },
        {
          matchType: 'starts',
          answer: 'yarrow',
          aliases: [],
          clue: 'A feathery-leaved perennial wildflower long valued in European herbal medicine for staunching wounds, botanically named after Achilles.'
        },
        {
          matchType: 'starts',
          answer: 'yew',
          aliases: [],
          clue: 'A slow-growing, long-lived evergreen conifer with toxic red-ariled seeds whose springy wood was prized for medieval English longbows.'
        },
        {
          matchType: 'starts',
          answer: 'yesteryear',
          aliases: [],
          clue: 'A nostalgic literary term referring to bygone decades or times long past.'
        },
        {
          matchType: 'starts',
          answer: 'yen',
          aliases: [],
          clue: 'The official monetary currency of Japan, or a persistent, intense craving or desire for something.'
        },
        {
          matchType: 'starts',
          answer: 'yugoslavia',
          aliases: [],
          clue: 'The former Balkan federation united after World War One and led for decades by Josip Broz Tito before breaking apart in the 1990s.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zealot',
          aliases: [],
          clue: 'A fanatical and uncompromising partisan devoted passionately to a religious, political, or ideological cause.'
        },
        {
          matchType: 'starts',
          answer: 'zeitgeist',
          aliases: [],
          clue: 'A German loanword denoting the defining intellectual, moral, and cultural spirit of a particular historical era.'
        },
        {
          matchType: 'starts',
          answer: 'zenith',
          aliases: [],
          clue: 'The celestial point directly overhead in the sky, or the peak moment of power, glory, and success.'
        },
        {
          matchType: 'starts',
          answer: 'zephyr',
          aliases: [],
          clue: 'A soft, mild, refreshing breeze, especially from the west, named after a Greek wind deity.'
        },
        {
          matchType: 'starts',
          answer: 'zeppelin',
          aliases: [],
          clue: 'A huge, rigid, cigar-shaped German airship constructed around a metal framework, widely flown in the early twentieth century.'
        },
        {
          matchType: 'starts',
          answer: 'ziggurat',
          aliases: [],
          clue: 'A massive terraced rectangular step-pyramid built of mud brick in ancient Mesopotamia, crowned with a temple shrine.'
        },
        {
          matchType: 'starts',
          answer: 'zinc',
          aliases: [],
          clue: 'A bluish-white metallic element with atomic number 30, essential for human immunity and used to coat steel against rust.'
        },
        {
          matchType: 'starts',
          answer: 'zircon',
          aliases: [],
          clue: 'A durable silicate gemstone mineral prized in geology because its ancient crystals contain trace uranium that dates the oldest rocks on Earth.'
        },
        {
          matchType: 'starts',
          answer: 'zither',
          aliases: [],
          clue: 'A traditional flat stringed musical instrument, popular in Alpine folk music, plucked across a wooden soundbox without a neck.'
        },
        {
          matchType: 'starts',
          answer: 'zodiac',
          aliases: [],
          clue: 'A belt of twelve celestial constellations straddling the Sun\'s apparent annual path, used in ancient astronomy and astrology.'
        },
        {
          matchType: 'starts',
          answer: 'zoology',
          aliases: [],
          clue: 'The comprehensive branch of biology devoted to the scientific study of animal life, anatomy, behavior, and evolution.'
        },
        {
          matchType: 'starts',
          answer: 'zoonosis',
          aliases: [],
          clue: 'An infectious disease naturally transmitted from vertebrate animals to humans, such as rabies or Lyme disease.'
        },
        {
          matchType: 'starts',
          answer: 'zoroastrianism',
          aliases: [],
          clue: 'One of the world\'s oldest monotheistic religions, founded in ancient Persia around the teachings of the prophet Zarathustra and the struggle of light against darkness.'
        },
        {
          matchType: 'starts',
          answer: 'zygote',
          aliases: [],
          clue: 'The single diploid cell formed immediately when a sperm fertilizes an egg, marking the first stage of a new organism.'
        },
        {
          matchType: 'starts',
          answer: 'zen',
          aliases: [],
          clue: 'A school of Mahayana Buddhism that flourished in Japan, emphasizing seated meditation, simplicity, and sudden intuitive enlightenment.'
        },
        {
          matchType: 'starts',
          answer: 'zambezi',
          aliases: [],
          clue: 'Africa\'s fourth-longest river, famous for plunging over Victoria Falls in southern Africa before emptying into the Indian Ocean.'
        },
        {
          matchType: 'starts',
          answer: 'zanzibar',
          aliases: [],
          clue: 'A historic spice-producing archipelago off the coast of Tanzania, long famed for cloves and the coral-stone alleys of Stone Town.'
        },
        {
          matchType: 'starts',
          answer: 'zurich',
          aliases: ['zürich'],
          clue: 'Switzerland\'s largest city and foremost global financial center, situated at the northern tip of its namesake alpine lake.'
        },
        {
          matchType: 'starts',
          answer: 'zola',
          aliases: ['émile zola', 'emile zola'],
          clue: 'Surname of the French naturalist novelist who authored Germinal and shook France with his open letter J\'Accuse defending Alfred Dreyfus.'
        },
        {
          matchType: 'starts',
          answer: 'zeus',
          aliases: [],
          clue: 'The king of the Olympian gods in ancient Greek mythology, ruler of the sky and wielder of the thunderbolt.'
        },
        {
          matchType: 'starts',
          answer: 'zulu',
          aliases: [],
          clue: 'The largest ethnic group and Bantu language of South Africa, forged into a formidable nineteenth-century kingdom under Shaka.'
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
