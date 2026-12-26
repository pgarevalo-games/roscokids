(function (global) {
  'use strict';

  const BANK_DATA = {
    'adult-hard': {
      A: [
        {
          matchType: 'starts',
          answer: 'abjure',
          aliases: [],
          clue: 'To formally and solemnly renounce a belief, cause, or claim, especially under oath.'
        },
        {
          matchType: 'starts',
          answer: 'abulia',
          aliases: ['aboulia'],
          clue: 'In psychiatry and neurology, a pathological absence of willpower or severe inability to initiate purposeful action.'
        },
        {
          matchType: 'starts',
          answer: 'acrimony',
          aliases: [],
          clue: 'Sharp, stinging bitterness or harsh ill feeling in speech, debate, or personal manner.'
        },
        {
          matchType: 'starts',
          answer: 'acromegaly',
          aliases: [],
          clue: 'An endocrine disorder caused by excess growth hormone in adulthood, producing enlarged hands, feet, and facial bones.'
        },
        {
          matchType: 'starts',
          answer: 'aegis',
          aliases: ['egis'],
          clue: 'The protection, backing, or sponsorship of a powerful person or body, named after the mythical shield of Zeus and Athena.'
        },
        {
          matchType: 'starts',
          answer: 'affidavit',
          aliases: [],
          clue: 'In law, a written statement of facts voluntarily sworn before an authorized official for use as formal evidence.'
        },
        {
          matchType: 'starts',
          answer: 'alacrity',
          aliases: [],
          clue: 'Brisk, cheerful readiness and eager willingness to respond or act.'
        },
        {
          matchType: 'starts',
          answer: 'albedo',
          aliases: [],
          clue: 'In astronomy and climatology, the proportion of incoming solar radiation reflected by a planetary surface or body.'
        },
        {
          matchType: 'starts',
          answer: 'anacoluthon',
          aliases: [],
          clue: 'A rhetorical figure in which a sentence abruptly shifts grammatical structure midway, leaving the opening syntax unfinished.'
        },
        {
          matchType: 'starts',
          answer: 'anagnorisis',
          aliases: [],
          clue: 'In classical tragedy, the pivotal moment when a protagonist suddenly discovers a character’s true identity or circumstances.'
        },
        {
          matchType: 'starts',
          answer: 'anathema',
          aliases: [],
          clue: 'A solemn ecclesiastical curse or excommunication, or something vehemently loathed and condemned.'
        },
        {
          matchType: 'starts',
          answer: 'anchorite',
          aliases: [],
          clue: 'A religious recluse who withdraws permanently from secular society into a solitary cell for prayer and asceticism.'
        },
        {
          matchType: 'starts',
          answer: 'anodyne',
          aliases: [],
          clue: 'An adjective describing something deliberately bland and unlikely to provoke offense, or medically capable of easing pain.'
        },
        {
          matchType: 'starts',
          answer: 'antinomy',
          aliases: [],
          clue: 'In philosophy and logic, an apparent contradiction between two equally reasonable laws or principles, famously analyzed by Kant.'
        },
        {
          matchType: 'starts',
          answer: 'aphasia',
          aliases: [],
          clue: 'The partial or complete loss of the capacity to produce or comprehend spoken or written language following brain injury.'
        },
        {
          matchType: 'starts',
          answer: 'apocryphal',
          aliases: [],
          clue: 'Of doubtful authenticity, although widely circulated as factual or historically true.'
        },
        {
          matchType: 'starts',
          answer: 'aporia',
          aliases: [],
          clue: 'In philosophy and rhetoric, an irresolvable logical impasse or an expression of genuine or feigned doubt.'
        },
        {
          matchType: 'starts',
          answer: 'apotheosis',
          aliases: [],
          clue: 'The elevation of a mortal to divine status, or the highest culminating point of glory and perfection.'
        },
        {
          matchType: 'starts',
          answer: 'architrave',
          aliases: [],
          clue: 'In classical temples and colonnades, the lowest horizontal beam of an entablature resting directly atop the capitals of columns.'
        },
        {
          matchType: 'starts',
          answer: 'asyndeton',
          aliases: [],
          clue: 'A rhetorical device that deliberately omits conjunctions between successive words or clauses to quicken rhythm and force.'
        },
        {
          matchType: 'starts',
          answer: 'atavism',
          aliases: [],
          clue: 'The biological or cultural reappearance of an ancestral trait after several generations of absence.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'bacchanal',
          aliases: [],
          clue: 'A riotous, drunken revelry, originally a wild Roman festival honoring the god of wine.'
        },
        {
          matchType: 'starts',
          answer: 'badinage',
          aliases: [],
          clue: 'Lighthearted, witty, and playful banter exchanged in polite conversation.'
        },
        {
          matchType: 'starts',
          answer: 'baldacchino',
          aliases: ['baldachin'],
          clue: 'An ornate freestanding canopy of bronze, stone, or silk erected over a cathedral high altar or throne, famously sculpted by Bernini.'
        },
        {
          matchType: 'starts',
          answer: 'balustrade',
          aliases: [],
          clue: 'In architecture, a row of short molded uprights supporting a handrail along a staircase, terrace, or parapet.'
        },
        {
          matchType: 'starts',
          answer: 'barmecide',
          aliases: [],
          clue: 'An adjective describing an illusory, imaginary, or disappointingly meager offering, derived from a prince in the Arabian Nights.'
        },
        {
          matchType: 'starts',
          answer: 'basilica',
          aliases: [],
          clue: 'Originally an oblong Roman civic hall with colonnaded aisles and an apse, later adopted as a major Christian church plan.'
        },
        {
          matchType: 'starts',
          answer: 'bathos',
          aliases: [],
          clue: 'An abrupt, unintentional descent in literature or speech from the lofty and sublime to the trivial or ludicrous.'
        },
        {
          matchType: 'starts',
          answer: 'bellicose',
          aliases: [],
          clue: 'Demonstrating an aggressive eagerness to quarrel, fight, or wage war.'
        },
        {
          matchType: 'starts',
          answer: 'bellwether',
          aliases: [],
          clue: 'An indicator or predictor of broader trends, originally a leading sheep fitted with a chime around its neck.'
        },
        {
          matchType: 'starts',
          answer: 'benison',
          aliases: [],
          clue: 'An archaic or literary noun meaning a solemn blessing or spoken benediction.'
        },
        {
          matchType: 'starts',
          answer: 'bildungsroman',
          aliases: [],
          clue: 'A literary genre of novel tracing the psychological, moral, and spiritual maturation of a protagonist from youth to adulthood.'
        },
        {
          matchType: 'starts',
          answer: 'bissextile',
          aliases: [],
          clue: 'Relating to a leap year or to the extra intercalary day inserted into the calendar every four years.'
        },
        {
          matchType: 'starts',
          answer: 'blandishment',
          aliases: [],
          clue: 'Flattering, coaxing speech or actions intended to persuade someone gently.'
        },
        {
          matchType: 'starts',
          answer: 'blazon',
          aliases: [],
          clue: 'In heraldry, the formal technical verbal description of a coat of arms set out in prescribed order.'
        },
        {
          matchType: 'starts',
          answer: 'borborygmus',
          aliases: [],
          clue: 'The clinical medical term for the rumbling or gurgling sound produced by gas moving through the intestines.'
        },
        {
          matchType: 'starts',
          answer: 'boustrophedon',
          aliases: [],
          clue: 'An ancient writing system in which alternate lines run in opposite directions, left to right then right to left, like an ox plowing a field.'
        },
        {
          matchType: 'starts',
          answer: 'bowdlerize',
          aliases: ['bowdlerise'],
          clue: 'To censor a literary work by deleting or altering passages deemed indecent, named after a nineteenth-century editor of Shakespeare.'
        },
        {
          matchType: 'starts',
          answer: 'brachycephalic',
          aliases: [],
          clue: 'In anatomy and physical anthropology, characterized by a relatively broad, short skull proportion.'
        },
        {
          matchType: 'starts',
          answer: 'bricolage',
          aliases: [],
          clue: 'The creation of an artwork, theory, or cultural form by improvising with whatever diverse materials happen to be at hand.'
        },
        {
          matchType: 'starts',
          answer: 'brummagem',
          aliases: [],
          clue: 'Cheap, showy, and counterfeit or shoddy, derived from a historic local name for the English city of Birmingham.'
        },
        {
          matchType: 'starts',
          answer: 'bucolic',
          aliases: [],
          clue: 'Relating to the idealized, tranquil aspects of rustic countryside life and pastoral shepherds.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'cacophony',
          aliases: [],
          clue: 'A harsh, jarring, and discordant mixture of clashing sounds.'
        },
        {
          matchType: 'starts',
          answer: 'caduceus',
          aliases: [],
          clue: 'The winged staff entwined by two serpents carried by the Greek messenger god Hermes, often used as a commercial or medical emblem.'
        },
        {
          matchType: 'starts',
          answer: 'caesura',
          aliases: ['cesura'],
          clue: 'In classical and modern prosody, a deliberate rhythmic pause or break occurring near the middle of a line of verse.'
        },
        {
          matchType: 'starts',
          answer: 'calumny',
          aliases: [],
          clue: 'The utterance of false, malicious, and defamatory charges designed to ruin someone’s reputation.'
        },
        {
          matchType: 'starts',
          answer: 'campanile',
          aliases: [],
          clue: 'In Italian architecture, a freestanding bell tower erected beside a church or civic square.'
        },
        {
          matchType: 'starts',
          answer: 'canard',
          aliases: [],
          clue: 'An unfounded, fabricated rumor or deliberately misleading report circulated to deceive the public.'
        },
        {
          matchType: 'starts',
          answer: 'caparison',
          aliases: [],
          clue: 'An ornamental embroidered cloth covering draped over a horse’s saddle or harness in medieval pageantry.'
        },
        {
          matchType: 'starts',
          answer: 'caryatid',
          aliases: [],
          clue: 'In classical architecture, a sculpted draped female figure serving as a supporting column beneath an entablature.'
        },
        {
          matchType: 'starts',
          answer: 'casuistry',
          aliases: [],
          clue: 'Clever yet specious reasoning used to resolve moral dilemmas, often criticized as hair-splitting sophistry.'
        },
        {
          matchType: 'starts',
          answer: 'catafalque',
          aliases: [],
          clue: 'A raised, decorated wooden platform supporting a coffin during a solemn state funeral or lying in state.'
        },
        {
          matchType: 'starts',
          answer: 'catalepsy',
          aliases: [],
          clue: 'A neurological trance or seizure state marked by muscular rigidity, fixed posture, and reduced sensitivity to pain.'
        },
        {
          matchType: 'starts',
          answer: 'catenary',
          aliases: [],
          clue: 'In mathematics and engineering, the idealized curve formed by a uniform flexible chain hanging freely between two points under gravity.'
        },
        {
          matchType: 'starts',
          answer: 'cavil',
          aliases: [],
          clue: 'To raise petty, trivial, or hypercritical objections merely for the sake of faultfinding.'
        },
        {
          matchType: 'starts',
          answer: 'chiaroscuro',
          aliases: [],
          clue: 'In Renaissance and Baroque painting, the dramatic interplay and stark contrast between bright illumination and deep shadow.'
        },
        {
          matchType: 'starts',
          answer: 'chiasmus',
          aliases: [],
          clue: 'A rhetorical figure in which words or grammatical concepts are repeated in inverted order across two balanced clauses.'
        },
        {
          matchType: 'starts',
          answer: 'chimerical',
          aliases: ['chimaerical'],
          clue: 'Wildly fanciful, illusory, or impossible to realize, named after a fire-breathing monster of Greek mythology.'
        },
        {
          matchType: 'starts',
          answer: 'chthonic',
          aliases: [],
          clue: 'Relating to or dwelling within the underworld and the subterranean spirits of ancient Greek religion.'
        },
        {
          matchType: 'starts',
          answer: 'clerestory',
          aliases: [],
          clue: 'In cathedral architecture, an upper wall pierced by windows rising above the adjoining aisle roofs to admit light into the nave.'
        },
        {
          matchType: 'starts',
          answer: 'codicil',
          aliases: [],
          clue: 'In probate law, a formal legal supplement or appendix that amends, clarifies, or revokes part of an existing will.'
        },
        {
          matchType: 'starts',
          answer: 'colophon',
          aliases: [],
          clue: 'An inscription at the end of a manuscript or printed book recording details of its scribe, printer, date, and place of production.'
        },
        {
          matchType: 'starts',
          answer: 'contumacious',
          aliases: [],
          clue: 'In law and formal usage, stubbornly rebellious or willfully disobedient toward lawful authority or a court order.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'daedal',
          aliases: [],
          clue: 'Intricately crafted, ingenious, or labyrinthine, named after the mythical Greek master inventor.'
        },
        {
          matchType: 'starts',
          answer: 'declaim',
          aliases: [],
          clue: 'To deliver a speech or literary passage in an impassioned, oratorical, or rhetorically theatrical manner.'
        },
        {
          matchType: 'starts',
          answer: 'defenestration',
          aliases: [],
          clue: 'The act of throwing a person or object out of a window, famously sparking the Thirty Years’ War in Prague.'
        },
        {
          matchType: 'starts',
          answer: 'deleterious',
          aliases: [],
          clue: 'Causing subtle or serious harm, injury, or physiological damage.'
        },
        {
          matchType: 'starts',
          answer: 'demagogue',
          aliases: [],
          clue: 'A political agitator who gains power by appealing to popular prejudices, fears, and passions rather than rational argument.'
        },
        {
          matchType: 'starts',
          answer: 'demesne',
          aliases: [],
          clue: 'In feudal law, landed estate retained by a lord for personal management rather than leased to tenants, or figuratively a realm of authority.'
        },
        {
          matchType: 'starts',
          answer: 'demiurge',
          aliases: [],
          clue: 'In Platonic and Gnostic philosophy, the artisan deity responsible for fashioning and ordering the material cosmos.'
        },
        {
          matchType: 'starts',
          answer: 'denouement',
          aliases: ['dénouement'],
          clue: 'The final resolution or unraveling of the intricacies of a dramatic or literary plot after the climax.'
        },
        {
          matchType: 'starts',
          answer: 'deontology',
          aliases: [],
          clue: 'An ethical framework, associated with Immanuel Kant, judging the morality of actions by adherence to universal rules and duties rather than outcomes.'
        },
        {
          matchType: 'starts',
          answer: 'depredation',
          aliases: [],
          clue: 'An act of plundering, pillaging, or destructive ravage.'
        },
        {
          matchType: 'starts',
          answer: 'deracinate',
          aliases: [],
          clue: 'To uproot literally or to sever a person or community from their native cultural and geographical environment.'
        },
        {
          matchType: 'starts',
          answer: 'descant',
          aliases: [],
          clue: 'In musicology, an independent higher-pitched ornamental countermelody sung or played above a principal tune.'
        },
        {
          matchType: 'starts',
          answer: 'desuetude',
          aliases: [],
          clue: 'A state of disuse or obsolescence, especially of a custom or statute no longer enforced.'
        },
        {
          matchType: 'starts',
          answer: 'diachronic',
          aliases: [],
          clue: 'In linguistics and history, examining how a language or cultural phenomenon develops across successive periods of time.'
        },
        {
          matchType: 'starts',
          answer: 'diaphanous',
          aliases: [],
          clue: 'Extremely sheer, delicate, and translucent, especially describing fine woven fabric.'
        },
        {
          matchType: 'starts',
          answer: 'diatribe',
          aliases: [],
          clue: 'A forceful, bitter, and sustained verbal or written denunciation directed against a person or doctrine.'
        },
        {
          matchType: 'starts',
          answer: 'dichotomy',
          aliases: [],
          clue: 'A sharp division or conceptual contrast between two mutually exclusive or diametrically opposed categories.'
        },
        {
          matchType: 'starts',
          answer: 'didactic',
          aliases: [],
          clue: 'Intended primarily to instruct or impart a moral lesson, sometimes to an overly preachy degree.'
        },
        {
          matchType: 'starts',
          answer: 'dilettante',
          aliases: [],
          clue: 'A person who cultivates an interest, especially in the fine arts, in a superficial or amateurish manner without deep commitment.'
        },
        {
          matchType: 'starts',
          answer: 'dithyramb',
          aliases: [],
          clue: 'An ancient Greek choral hymn of ecstatic, impassioned character originally sung in honor of Dionysus.'
        },
        {
          matchType: 'starts',
          answer: 'doggerel',
          aliases: [],
          clue: 'Crudely constructed, irregular, or comically trivial verse lacking serious poetic merit.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'ebullient',
          aliases: [],
          clue: 'Overflowing with lively enthusiasm, high spirits, and animated energy.'
        },
        {
          matchType: 'starts',
          answer: 'ecclesiology',
          aliases: [],
          clue: 'The theological study of the nature, structure, and governance of the Christian church, or the study of church architecture.'
        },
        {
          matchType: 'starts',
          answer: 'ecphrasis',
          aliases: ['ekphrasis'],
          clue: 'A vivid literary description of or commentary on a visual work of art, such as Homer’s account of the shield of Achilles.'
        },
        {
          matchType: 'starts',
          answer: 'edifice',
          aliases: [],
          clue: 'A large, imposing architectural structure, or metaphorically a complex system of beliefs or institutions.'
        },
        {
          matchType: 'starts',
          answer: 'effete',
          aliases: [],
          clue: 'Depleted of vitality, vigor, or creative force; overly refined and decadent.'
        },
        {
          matchType: 'starts',
          answer: 'effulgent',
          aliases: [],
          clue: 'Shining forth with dazzling, radiant brilliance.'
        },
        {
          matchType: 'starts',
          answer: 'egregious',
          aliases: [],
          clue: 'Outstandingly bad, flagrant, or shockingly conspicuous in its error or offense.'
        },
        {
          matchType: 'starts',
          answer: 'elegiac',
          aliases: [],
          clue: 'Expressing mournful reflection or poignant lament for what has been lost, originally composed in alternating hexameter and pentameter couplets.'
        },
        {
          matchType: 'starts',
          answer: 'elision',
          aliases: [],
          clue: 'In linguistics and prosody, the deliberate omission of an unstressed vowel or syllable in speech or verse for euphony or meter.'
        },
        {
          matchType: 'starts',
          answer: 'encomium',
          aliases: [],
          clue: 'A formal speech or piece of writing offering glowing, elevated praise of a person or achievement.'
        },
        {
          matchType: 'starts',
          answer: 'endemic',
          aliases: [],
          clue: 'Native to and naturally restricted to a specific geographical region or population, whether in ecology or epidemiology.'
        },
        {
          matchType: 'starts',
          answer: 'enervate',
          aliases: [],
          clue: 'To drain of physical, mental, or moral vigor; to weaken profoundly.'
        },
        {
          matchType: 'starts',
          answer: 'entablature',
          aliases: [],
          clue: 'In classical architecture, the horizontal superstructure resting upon columns, comprising the architrave, frieze, and cornice.'
        },
        {
          matchType: 'starts',
          answer: 'entelechy',
          aliases: [],
          clue: 'In Aristotelian philosophy, the complete realization or actualization of a thing’s inherent potential.'
        },
        {
          matchType: 'starts',
          answer: 'ephemeral',
          aliases: [],
          clue: 'Lasting for only a fleeting, transitory span of time, originally describing organisms living a single day.'
        },
        {
          matchType: 'starts',
          answer: 'epistemology',
          aliases: [],
          clue: 'The branch of philosophy investigating the nature, origin, limits, and validity of human knowledge.'
        },
        {
          matchType: 'starts',
          answer: 'epithalamium',
          aliases: ['epithalamion'],
          clue: 'A lyrical poem or ceremonial song composed specifically to celebrate a wedding and honor the bride and groom.'
        },
        {
          matchType: 'starts',
          answer: 'equivocate',
          aliases: [],
          clue: 'To use deliberately ambiguous or evasive language in order to conceal the truth or avoid committing to a position.'
        },
        {
          matchType: 'starts',
          answer: 'ersatz',
          aliases: [],
          clue: 'Serving as an artificial, inferior substitute or imitation for a genuine article, borrowed from German wartime usage.'
        },
        {
          matchType: 'starts',
          answer: 'eschatology',
          aliases: [],
          clue: 'The branch of theology concerned with the ultimate destiny of humanity, death, final judgment, and the end of the world.'
        },
        {
          matchType: 'starts',
          answer: 'etiology',
          aliases: ['aetiology'],
          clue: 'In medicine and philosophy, the systematic study or assignment of the underlying causes of a disease or phenomenon.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'factitious',
          aliases: [],
          clue: 'Artificially contrived, manufactured, or simulated rather than arising naturally or spontaneously.'
        },
        {
          matchType: 'starts',
          answer: 'falsetto',
          aliases: [],
          clue: 'In vocal music, a method of singing above the normal modal register, chiefly by male vocalists, producing a lighter timbre.'
        },
        {
          matchType: 'starts',
          answer: 'farrago',
          aliases: [],
          clue: 'A confused, disorderly hodgepodge or jumbled medley of disparate elements.'
        },
        {
          matchType: 'starts',
          answer: 'fastidious',
          aliases: [],
          clue: 'Excessively attentive to minute detail, cleanliness, or accuracy, and consequently hard to please.'
        },
        {
          matchType: 'starts',
          answer: 'fatuous',
          aliases: [],
          clue: 'Complacently silly, vacuous, and devoid of intelligence.'
        },
        {
          matchType: 'starts',
          answer: 'fealty',
          aliases: [],
          clue: 'In medieval feudalism, the sworn oath of loyalty and faithful service owed by a vassal to an overlord.'
        },
        {
          matchType: 'starts',
          answer: 'fecund',
          aliases: [],
          clue: 'Capable of producing abundant offspring, lush vegetation, or fertile intellectual ideas.'
        },
        {
          matchType: 'starts',
          answer: 'fescennine',
          aliases: [],
          clue: 'Relating to scurrilous, ribald, or licentious satirical verse, named after an ancient Etruscan town.'
        },
        {
          matchType: 'starts',
          answer: 'festschrift',
          aliases: [],
          clue: 'A scholarly collection of essays published by colleagues and former students to honor a distinguished academic.'
        },
        {
          matchType: 'starts',
          answer: 'fiduciary',
          aliases: [],
          clue: 'In law and finance, a person or institution bound by a strict legal duty to act solely in the best interest of a beneficiary.'
        },
        {
          matchType: 'starts',
          answer: 'filigree',
          aliases: [],
          clue: 'Delicate ornamental metalwork fashioned from fine twisted threads of gold or silver soldered into lacy patterns.'
        },
        {
          matchType: 'starts',
          answer: 'fissiparous',
          aliases: [],
          clue: 'Inclined to split, fracture, or splinter into opposing factions, originally describing cellular reproduction by division.'
        },
        {
          matchType: 'starts',
          answer: 'flaccid',
          aliases: [],
          clue: 'Soft, limp, and lacking firmness, muscular tone, or vigor.'
        },
        {
          matchType: 'starts',
          answer: 'florilegium',
          aliases: [],
          clue: 'A medieval or scholarly anthology of curated literary excerpts, literally meaning a gathering of flowers.'
        },
        {
          matchType: 'starts',
          answer: 'foment',
          aliases: [],
          clue: 'To deliberately instigate, stir up, or provoke rebellion, discord, or violent agitation.'
        },
        {
          matchType: 'starts',
          answer: 'forbearance',
          aliases: [],
          clue: 'Patient self-control, restraint, and tolerance in refraining from enforcing a right or exacting retaliation.'
        },
        {
          matchType: 'starts',
          answer: 'fractious',
          aliases: [],
          clue: 'Irritable, quarrelsome, and difficult to govern or control.'
        },
        {
          matchType: 'starts',
          answer: 'fresco',
          aliases: [],
          clue: 'A mural painting technique in which water-based pigments are applied swiftly onto newly laid wet lime plaster.'
        },
        {
          matchType: 'starts',
          answer: 'frieze',
          aliases: [],
          clue: 'In classical architecture, the broad horizontal band of an entablature, often richly adorned with continuous relief sculpture.'
        },
        {
          matchType: 'starts',
          answer: 'fugue',
          aliases: [],
          clue: 'In contrapuntal music, a polyphonic composition in which a brief thematic subject is introduced by one voice and systematically imitated by others.'
        },
        {
          matchType: 'starts',
          answer: 'fulminate',
          aliases: [],
          clue: 'To express vehement, thunderous protest or issue a fierce verbal denunciation.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'gainsay',
          aliases: [],
          clue: 'A formal verb meaning to deny, contradict, or dispute the truth of a statement.'
        },
        {
          matchType: 'starts',
          answer: 'gambrel',
          aliases: [],
          clue: 'In architecture, a symmetrical two-sided roof having two distinct slopes on each side, the lower steeper than the upper.'
        },
        {
          matchType: 'starts',
          answer: 'garrulous',
          aliases: [],
          clue: 'Excessively talkative, especially about trivial or rambling matters.'
        },
        {
          matchType: 'starts',
          answer: 'gasconade',
          aliases: [],
          clue: 'Extravagant boasting, bravado, or blustering talk, named after the famously proud inhabitants of southwestern France.'
        },
        {
          matchType: 'starts',
          answer: 'gazetteer',
          aliases: [],
          clue: 'A geographical index or dictionary listing place names alongside descriptive or statistical entries.'
        },
        {
          matchType: 'starts',
          answer: 'gesamtkunstwerk',
          aliases: [],
          clue: 'In aesthetics and musicology, a total work of art synthesizing music, drama, poetry, and visual spectacle, associated with Richard Wagner.'
        },
        {
          matchType: 'starts',
          answer: 'gestalt',
          aliases: [],
          clue: 'In psychology, an organized perceptual whole experienced as more than the mere sum of its constituent parts.'
        },
        {
          matchType: 'starts',
          answer: 'gibbous',
          aliases: [],
          clue: 'In astronomy, describing a moon or planet whose illuminated disc is more than half full but not yet completely round.'
        },
        {
          matchType: 'starts',
          answer: 'glissando',
          aliases: [],
          clue: 'In music, a continuous, rapid glide upward or downward across a sequence of adjacent pitches.'
        },
        {
          matchType: 'starts',
          answer: 'gnomic',
          aliases: [],
          clue: 'Expressed in concise, aphoristic, or enigmatic maxims imparting general truths.'
        },
        {
          matchType: 'starts',
          answer: 'gnosticism',
          aliases: [],
          clue: 'An ancient syncretic religious movement holding that salvation is attained through esoteric spiritual knowledge rather than faith alone.'
        },
        {
          matchType: 'starts',
          answer: 'goliard',
          aliases: [],
          clue: 'A wandering medieval European scholar and cleric notorious for composing satirical and irreverent Latin verse.'
        },
        {
          matchType: 'starts',
          answer: 'gonfalon',
          aliases: [],
          clue: 'A ceremonial banner suspended vertically from a horizontal crossbar, historically carried by medieval Italian civic republics and guilds.'
        },
        {
          matchType: 'starts',
          answer: 'gossamer',
          aliases: [],
          clue: 'Delicate, filmy spider silk drifting through calm air, or any fabric of extraordinary lightness and sheerness.'
        },
        {
          matchType: 'starts',
          answer: 'gouache',
          aliases: [],
          clue: 'An opaque watercolor painting medium thickened with gum arabic and white pigment to yield a velvety matte finish.'
        },
        {
          matchType: 'starts',
          answer: 'grandiloquent',
          aliases: [],
          clue: 'Pompous, extravagant, or bombastic in style and diction, aiming to impress rather than clarify.'
        },
        {
          matchType: 'starts',
          answer: 'gregarious',
          aliases: [],
          clue: 'Fond of company and naturally inclined to live in flocks, herds, or sociable communities.'
        },
        {
          matchType: 'starts',
          answer: 'grimalkin',
          aliases: [],
          clue: 'An archaic or literary name for an old female cat, or figuratively a spiteful, ill-tempered old woman.'
        },
        {
          matchType: 'starts',
          answer: 'grisaille',
          aliases: [],
          clue: 'A monochrome painting technique executed entirely in shades of gray, often imitating sculpted stone relief.'
        },
        {
          matchType: 'starts',
          answer: 'guerdon',
          aliases: [],
          clue: 'An archaic or poetic noun denoting a well-earned reward, recompense, or prize.'
        },
        {
          matchType: 'starts',
          answer: 'gyre',
          aliases: [],
          clue: 'A vast circular system of ocean currents, or poetically a whirling spiral or vortex famously invoked by W. B. Yeats.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hagiography',
          aliases: [],
          clue: 'A pious life story of a saint, or any excessively reverential and uncritical portrait of a public figure.'
        },
        {
          matchType: 'starts',
          answer: 'halcyon',
          aliases: [],
          clue: 'Denoting a past period of idyllic peace, serenity, and prosperity, derived from a mythical sea bird said to calm winter waves.'
        },
        {
          matchType: 'starts',
          answer: 'hamartia',
          aliases: [],
          clue: 'In Aristotelian poetics, the fatal flaw or tragic error in judgment that brings about a hero’s downfall.'
        },
        {
          matchType: 'starts',
          answer: 'haruspex',
          aliases: [],
          clue: 'An ancient Etruscan and Roman diviner who interpreted omens by examining the entrails of sacrificed animals.'
        },
        {
          matchType: 'starts',
          answer: 'hegemony',
          aliases: [],
          clue: 'Predominant political, cultural, or ideological dominance exercised by one state or social group over others.'
        },
        {
          matchType: 'starts',
          answer: 'heliocentric',
          aliases: [],
          clue: 'Relating to the astronomical model placing the sun at the center of the planetary system, championed by Copernicus.'
        },
        {
          matchType: 'starts',
          answer: 'helot',
          aliases: [],
          clue: 'A member of the subjugated serf population bound to agricultural labor in ancient Sparta.'
        },
        {
          matchType: 'starts',
          answer: 'hematology',
          aliases: ['haematology'],
          clue: 'The branch of medicine devoted to the study, diagnosis, and treatment of blood disorders and blood-forming organs.'
        },
        {
          matchType: 'starts',
          answer: 'hemistich',
          aliases: [],
          clue: 'In prosody, a half-line of verse separated from the other half by a metrical pause.'
        },
        {
          matchType: 'starts',
          answer: 'hendiadys',
          aliases: [],
          clue: 'A rhetorical figure expressing a single complex idea through two nouns joined by a conjunction instead of a noun and modifier, as in sound and fury.'
        },
        {
          matchType: 'starts',
          answer: 'henotheism',
          aliases: [],
          clue: 'The religious devotion to a single supreme deity without denying the possible existence of other gods.'
        },
        {
          matchType: 'starts',
          answer: 'hermeneutics',
          aliases: [],
          clue: 'The philosophical theory and methodology of textual interpretation, especially of scripture, law, and literature.'
        },
        {
          matchType: 'starts',
          answer: 'heteroclite',
          aliases: [],
          clue: 'In grammar, a noun irregularly declined from more than one stem, or figuratively an eccentric, anomalous person or thing.'
        },
        {
          matchType: 'starts',
          answer: 'heuristic',
          aliases: [],
          clue: 'Enabling discovery or problem-solving through practical trial-and-error methods that are effective without guaranteeing optimality.'
        },
        {
          matchType: 'starts',
          answer: 'hiatus',
          aliases: [],
          clue: 'A pause, interruption, or gap in continuity, or in linguistics the meeting of two adjacent vowels in separate syllables.'
        },
        {
          matchType: 'starts',
          answer: 'hieratic',
          aliases: [],
          clue: 'Pertaining to sacred ritual or priesthood, or denoting the cursive script used by ancient Egyptian scribes.'
        },
        {
          matchType: 'starts',
          answer: 'histrionic',
          aliases: [],
          clue: 'Overly theatrical, melodramatic, and calculated to attract attention.'
        },
        {
          matchType: 'starts',
          answer: 'homunculus',
          aliases: [],
          clue: 'A miniature, fully formed human being envisioned by medieval alchemists, or a cortical map of bodily sensory proportions.'
        },
        {
          matchType: 'starts',
          answer: 'hortatory',
          aliases: [],
          clue: 'Intended to strongly urge, advise, or spur an audience toward a course of action.'
        },
        {
          matchType: 'starts',
          answer: 'hubris',
          aliases: [],
          clue: 'Excessive, overweening pride or arrogance toward the gods that invites retribution in classical Greek tragedy.'
        },
        {
          matchType: 'starts',
          answer: 'hypallage',
          aliases: [],
          clue: 'A figure of speech in which an epithet is transferred from the noun it logically modifies to a neighboring one, as in a sleepless night.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'iamb',
          aliases: [],
          clue: 'A metrical foot in verse consisting of an unstressed syllable followed by a stressed syllable, dominant in English blank verse.'
        },
        {
          matchType: 'starts',
          answer: 'iconoclast',
          aliases: [],
          clue: 'Originally a destroyer of religious images in Byzantium, and figuratively a bold challenger of cherished traditions and institutions.'
        },
        {
          matchType: 'starts',
          answer: 'ideogram',
          aliases: ['ideograph'],
          clue: 'A graphic written symbol representing an idea or concept directly rather than the spoken sounds of a word.'
        },
        {
          matchType: 'starts',
          answer: 'idiopathic',
          aliases: [],
          clue: 'In medicine, describing a disease or clinical condition that arises spontaneously from an unknown or obscure cause.'
        },
        {
          matchType: 'starts',
          answer: 'idyll',
          aliases: [],
          clue: 'A short pastoral poem depicting tranquil rural scenes, or an episode of serene, carefree bliss.'
        },
        {
          matchType: 'starts',
          answer: 'ignominious',
          aliases: [],
          clue: 'Deserving or causing deep public disgrace, shame, and humiliation.'
        },
        {
          matchType: 'starts',
          answer: 'imbroglio',
          aliases: [],
          clue: 'An extremely confused, complicated, and embarrassing political, romantic, or diplomatic entanglement.'
        },
        {
          matchType: 'starts',
          answer: 'immanent',
          aliases: [],
          clue: 'Inherently existing, operating, or remaining within the material world, contrasted in theology with divine transcendence.'
        },
        {
          matchType: 'starts',
          answer: 'immure',
          aliases: [],
          clue: 'To enclose or imprison someone behind walls, or to seclude oneself in strict confinement.'
        },
        {
          matchType: 'starts',
          answer: 'impecunious',
          aliases: [],
          clue: 'Having little or no money; habitually penniless and impoverished.'
        },
        {
          matchType: 'starts',
          answer: 'impugn',
          aliases: [],
          clue: 'To dispute the truth, validity, or integrity of a statement, motive, or character.'
        },
        {
          matchType: 'starts',
          answer: 'inchoate',
          aliases: [],
          clue: 'Only just begun, rudimentary, and not yet fully formed or clearly organized.'
        },
        {
          matchType: 'starts',
          answer: 'incunabulum',
          aliases: ['incunable'],
          clue: 'An early printed book produced in Europe using movable type prior to the year 1501.'
        },
        {
          matchType: 'starts',
          answer: 'indemnity',
          aliases: [],
          clue: 'In law and insurance, contractual security or financial compensation protecting against legal liability or loss.'
        },
        {
          matchType: 'starts',
          answer: 'ineffable',
          aliases: [],
          clue: 'Too profound, sacred, or overwhelming to be captured or uttered in human words.'
        },
        {
          matchType: 'starts',
          answer: 'insouciant',
          aliases: [],
          clue: 'Marked by a breezy, unconcerned, and carefree indifference.'
        },
        {
          matchType: 'starts',
          answer: 'intaglio',
          aliases: [],
          clue: 'A printmaking and gem-carving technique in which the design is incised below the surface so the grooves hold the ink.'
        },
        {
          matchType: 'starts',
          answer: 'interregnum',
          aliases: [],
          clue: 'A period of suspended continuity between two successive reigns, regimes, or governments.'
        },
        {
          matchType: 'starts',
          answer: 'intransigent',
          aliases: [],
          clue: 'Refusing stubbornly to compromise, moderate, or abandon an extreme position.'
        },
        {
          matchType: 'starts',
          answer: 'inveigh',
          aliases: [],
          clue: 'To speak or write with bitter, vehement hostility against a person, policy, or institution.'
        },
        {
          matchType: 'starts',
          answer: 'irenic',
          aliases: [],
          clue: 'Aiming at peace, reconciliation, and harmony, especially in theological or philosophical debate.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jacquard',
          aliases: [],
          clue: 'An intricately patterned woven fabric, or the nineteenth-century punched-card loom whose mechanism inspired early computing.'
        },
        {
          matchType: 'starts',
          answer: 'jacquerie',
          aliases: [],
          clue: 'A violent popular uprising of peasants, named after the fourteenth-century French rural revolt.'
        },
        {
          matchType: 'starts',
          answer: 'jamb',
          aliases: [],
          clue: 'In architecture, either of the upright vertical side posts forming the frame of a doorway or window.'
        },
        {
          matchType: 'starts',
          answer: 'janiform',
          aliases: [],
          clue: 'Having two faces looking in opposite directions, or figuratively two-sided and ambivalent.'
        },
        {
          matchType: 'starts',
          answer: 'janissary',
          aliases: [],
          clue: 'A member of the elite infantry corps that served as the Ottoman sultan’s standing household guard.'
        },
        {
          matchType: 'starts',
          answer: 'jansenism',
          aliases: [],
          clue: 'A strict seventeenth-century French Catholic theological movement emphasizing predestination and irresistible divine grace.'
        },
        {
          matchType: 'starts',
          answer: 'jardiniere',
          aliases: ['jardinière'],
          clue: 'An ornate ceramic, metal, or wooden ornamental stand or vessel crafted to display indoor plants.'
        },
        {
          matchType: 'starts',
          answer: 'jaundiced',
          aliases: [],
          clue: 'Affected by envy, cynicism, or bitter resentment, alluding to the yellowing condition of the eyes and skin.'
        },
        {
          matchType: 'starts',
          answer: 'jejune',
          aliases: [],
          clue: 'Dry, dull, and intellectually barren, or naively simplistic and immature.'
        },
        {
          matchType: 'starts',
          answer: 'jeremiad',
          aliases: [],
          clue: 'A prolonged, mournful lamentation or prophetic tirade denouncing the moral decline of society, named after a biblical prophet.'
        },
        {
          matchType: 'starts',
          answer: 'jetsam',
          aliases: [],
          clue: 'In maritime law, cargo deliberately thrown overboard from a vessel in distress to lighten the ship, contrasted with flotsam.'
        },
        {
          matchType: 'starts',
          answer: 'jingoism',
          aliases: [],
          clue: 'Aggressive, chauvinistic nationalism advocating a belligerent foreign policy.'
        },
        {
          matchType: 'starts',
          answer: 'jocose',
          aliases: [],
          clue: 'Playful, humorous, and given to joking or lighthearted jest.'
        },
        {
          matchType: 'starts',
          answer: 'joist',
          aliases: [],
          clue: 'In architecture and carpentry, a horizontal structural beam spanning an open space to support a floor or ceiling.'
        },
        {
          matchType: 'starts',
          answer: 'jongleur',
          aliases: [],
          clue: 'An itinerant medieval French minstrel, juggler, and entertainer who performed troubadour ballads.'
        },
        {
          matchType: 'starts',
          answer: 'juggernaut',
          aliases: [],
          clue: 'An unstoppable, overwhelming force that crushes all opposition, derived from a colossal ceremonial Hindu temple chariot.'
        },
        {
          matchType: 'starts',
          answer: 'junta',
          aliases: [],
          clue: 'A military or political faction that seizes and governs a country by force after a coup.'
        },
        {
          matchType: 'starts',
          answer: 'jurisprudence',
          aliases: [],
          clue: 'The philosophy, theoretical science, and systematic body of human law.'
        },
        {
          matchType: 'starts',
          answer: 'jussive',
          aliases: [],
          clue: 'In linguistics, a grammatical mood or verb form expressing a command, exhortation, or permission.'
        },
        {
          matchType: 'starts',
          answer: 'juvenilia',
          aliases: [],
          clue: 'Literary, musical, or artistic works produced by an author or composer during youth.'
        },
        {
          matchType: 'starts',
          answer: 'juxtapose',
          aliases: [],
          clue: 'To place two contrasting ideas, images, or objects side by side for comparison or artistic effect.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kairos',
          aliases: [],
          clue: 'In ancient Greek rhetoric, the opportune, decisive moment for delivering an argument or taking action.'
        },
        {
          matchType: 'starts',
          answer: 'kakistocracy',
          aliases: [],
          clue: 'A form of government controlled by the worst, least qualified, or most unscrupulous citizens.'
        },
        {
          matchType: 'starts',
          answer: 'karst',
          aliases: [],
          clue: 'A geological landscape shaped by the dissolution of soluble limestone or dolomite, marked by sinkholes, fissures, and underground caverns.'
        },
        {
          matchType: 'starts',
          answer: 'katabasis',
          aliases: ['catabasis'],
          clue: 'In classical literature and mythology, a descent into the underworld, or a military retreat from the interior toward the coast.'
        },
        {
          matchType: 'starts',
          answer: 'keelhaul',
          aliases: [],
          clue: 'To inflict a brutal historic naval punishment by dragging a bound sailor underwater from one side of a ship’s hull to the other.'
        },
        {
          matchType: 'starts',
          answer: 'kenning',
          aliases: [],
          clue: 'In Old Norse and Old English poetry, a figurative compound metaphor used in place of a simple noun, such as whale-road for the sea.'
        },
        {
          matchType: 'starts',
          answer: 'kerygma',
          aliases: [],
          clue: 'In Christian theology, the foundational apostolic proclamation of the gospel message in the early church.'
        },
        {
          matchType: 'starts',
          answer: 'kinesthesia',
          aliases: ['kinaesthesia'],
          clue: 'The sensory awareness of the position, tension, and movement of one’s own limbs and muscles.'
        },
        {
          matchType: 'starts',
          answer: 'kinetoscope',
          aliases: [],
          clue: 'An early peephole motion-picture viewing device developed in Thomas Edison’s laboratory in the late nineteenth century.'
        },
        {
          matchType: 'starts',
          answer: 'kismet',
          aliases: [],
          clue: 'Predetermined fate or inescapable destiny, borrowed into English via Turkish from Arabic.'
        },
        {
          matchType: 'starts',
          answer: 'kitsch',
          aliases: [],
          clue: 'Garish, overly sentimental art or decorative objects regarded as pretentious or tasteless yet enjoying ironic or popular appeal.'
        },
        {
          matchType: 'starts',
          answer: 'kleptocracy',
          aliases: [],
          clue: 'A corrupt political regime in which rulers systematically loot public funds and national resources for personal enrichment.'
        },
        {
          matchType: 'starts',
          answer: 'knell',
          aliases: [],
          clue: 'The solemn, slow tolling of a bell announcing a death or funeral, or figuratively an omen of imminent demise.'
        },
        {
          matchType: 'starts',
          answer: 'koan',
          aliases: [],
          clue: 'In Zen Buddhism, a paradoxical riddle or dialogue pondered during meditation to transcend conventional logical thought.'
        },
        {
          matchType: 'starts',
          answer: 'koto',
          aliases: [],
          clue: 'A traditional Japanese plucked stringed instrument resembling a long horizontal zither, typically fitted with thirteen strings.'
        },
        {
          matchType: 'starts',
          answer: 'kouros',
          aliases: [],
          clue: 'In archaic Greek sculpture, a freestanding marble statue depicting a nude standing youth with one foot advanced.'
        },
        {
          matchType: 'starts',
          answer: 'krater',
          aliases: [],
          clue: 'A large, wide-mouthed two-handled vessel used in ancient Greek symposia for diluting wine with water.'
        },
        {
          matchType: 'starts',
          answer: 'kshatriya',
          aliases: [],
          clue: 'The hereditary warrior, military, and ruling order in the classical fourfold social system of ancient India.'
        },
        {
          matchType: 'starts',
          answer: 'kulak',
          aliases: [],
          clue: 'A relatively prosperous peasant farmer in late imperial Russia and the early Soviet Union targeted during forced collectivization.'
        },
        {
          matchType: 'starts',
          answer: 'kunstlerroman',
          aliases: ['künstlerroman'],
          clue: 'A German literary term for a novel chronicling an artist’s intellectual, creative, and aesthetic coming of age.'
        },
        {
          matchType: 'starts',
          answer: 'kyrie',
          aliases: [],
          clue: 'In Catholic liturgy and classical music, the opening movement of the sung Mass, derived from the Greek plea for mercy.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'lachrymose',
          aliases: ['lacrimose'],
          clue: 'Easily moved to weeping, or dolefully mournful and tearful in tone.'
        },
        {
          matchType: 'starts',
          answer: 'laconic',
          aliases: [],
          clue: 'Expressing much in remarkably few, terse words, named after the Spartan region of ancient Greece.'
        },
        {
          matchType: 'starts',
          answer: 'lacuna',
          aliases: [],
          clue: 'An unfilled gap, a missing passage in an ancient manuscript, or a blank interval in an argument.'
        },
        {
          matchType: 'starts',
          answer: 'laity',
          aliases: [],
          clue: 'The body of ordinary religious believers distinct from the ordained clergy, or non-specialists outside a profession.'
        },
        {
          matchType: 'starts',
          answer: 'lambent',
          aliases: [],
          clue: 'Glowing, flickering, or playing lightly and softly over a surface, like gentle flame or quiet wit.'
        },
        {
          matchType: 'starts',
          answer: 'lampoon',
          aliases: [],
          clue: 'To publicly ridicule or satirize a person or institution using biting, grotesque mockery.'
        },
        {
          matchType: 'starts',
          answer: 'langue',
          aliases: [],
          clue: 'In Ferdinand de Saussure’s structural linguistics, the abstract, shared system of signs and rules contrasted with individual spoken utterance.'
        },
        {
          matchType: 'starts',
          answer: 'lapidary',
          aliases: [],
          clue: 'Relating to the cutting and engraving of precious stones, or describing prose marked by concise, monumental elegance as if carved in stone.'
        },
        {
          matchType: 'starts',
          answer: 'largesse',
          aliases: ['largess'],
          clue: 'Generous, lavish bestowal of gifts, patronage, or money, often by a ruler or wealthy benefactor.'
        },
        {
          matchType: 'starts',
          answer: 'lassitude',
          aliases: [],
          clue: 'A state of physical weariness, mental listlessness, and lack of vital energy.'
        },
        {
          matchType: 'starts',
          answer: 'latitudinarian',
          aliases: [],
          clue: 'Tolerant of broad freedom in religious doctrine and personal opinion, originally denoting seventeenth-century English churchmen.'
        },
        {
          matchType: 'starts',
          answer: 'leitmotif',
          aliases: ['leitmotiv'],
          clue: 'In opera and musicology, a recurring melodic phrase associated throughout a work with a specific character, object, or idea.'
        },
        {
          matchType: 'starts',
          answer: 'lemma',
          aliases: [],
          clue: 'In mathematics, a subsidiary proven proposition used to establish a larger theorem, or in lexicography a dictionary headword.'
        },
        {
          matchType: 'starts',
          answer: 'lemniscate',
          aliases: [],
          clue: 'In geometry, a plane algebraic curve shaped like a horizontal figure eight, resembling the symbol for infinity.'
        },
        {
          matchType: 'starts',
          answer: 'lenity',
          aliases: [],
          clue: 'Formal mercy, gentleness, or clemency shown in judging or punishing an offender.'
        },
        {
          matchType: 'starts',
          answer: 'liminal',
          aliases: [],
          clue: 'Occupying a transitional threshold or intermediate boundary stage between two distinct states or rituals.'
        },
        {
          matchType: 'starts',
          answer: 'litotes',
          aliases: [],
          clue: 'A rhetorical figure of ironic understatement that affirms a point by negating its opposite, such as calling a masterpiece not bad.'
        },
        {
          matchType: 'starts',
          answer: 'littoral',
          aliases: [],
          clue: 'Relating to or situated along the coastal zone and shoreline of a sea, lake, or river.'
        },
        {
          matchType: 'starts',
          answer: 'loggia',
          aliases: [],
          clue: 'In Italian Renaissance architecture, a roofed gallery or corridor having at least one open side framed by columns or arches.'
        },
        {
          matchType: 'starts',
          answer: 'logorrhea',
          aliases: ['logorrhoea'],
          clue: 'An excessive, uncontrollable, and often incoherent flow of spoken words.'
        },
        {
          matchType: 'starts',
          answer: 'lugubrious',
          aliases: [],
          clue: 'Looking or sounding excessively mournful, gloomy, and dismal, often to a comical degree.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'macaronic',
          aliases: [],
          clue: 'Relating to humorous or medieval verse that deliberately mixes languages, especially vernacular terms given Latin endings.'
        },
        {
          matchType: 'starts',
          answer: 'machiavellian',
          aliases: [],
          clue: 'Marked by cunning, duplicitous statecraft and unscrupulous expediency in political affairs, named after a Florentine theorist.'
        },
        {
          matchType: 'starts',
          answer: 'maelstrom',
          aliases: [],
          clue: 'A powerful, destructive whirlpool in the sea, or figuratively a turbulent state of chaotic upheaval.'
        },
        {
          matchType: 'starts',
          answer: 'maieutic',
          aliases: [],
          clue: 'Relating to the Socratic method of drawing out latent truths through probing questions, comparing philosophy to midwifery.'
        },
        {
          matchType: 'starts',
          answer: 'malapropism',
          aliases: [],
          clue: 'The humorous misuse of a word through confusion with a similar-sounding word, named after a character in Sheridan’s comedy The Rivals.'
        },
        {
          matchType: 'starts',
          answer: 'malfeasance',
          aliases: [],
          clue: 'In law, unlawful, wrongful, or corrupt misconduct committed by a public official in office.'
        },
        {
          matchType: 'starts',
          answer: 'mandamus',
          aliases: [],
          clue: 'In common law, a judicial writ issued by a superior court commanding a lower court or public official to perform an official legal duty.'
        },
        {
          matchType: 'starts',
          answer: 'manichean',
          aliases: ['manichaean'],
          clue: 'Relating to a dualistic worldview dividing reality starkly into absolute forces of light and darkness, derived from a third-century Persian religion.'
        },
        {
          matchType: 'starts',
          answer: 'manumission',
          aliases: [],
          clue: 'The formal legal act by which an owner liberates an enslaved person from bondage.'
        },
        {
          matchType: 'starts',
          answer: 'marquetry',
          aliases: [],
          clue: 'Decorative inlay craftsmanship in which cut veneers of wood, shell, or ivory are fitted into a surface to form intricate patterns.'
        },
        {
          matchType: 'starts',
          answer: 'martinet',
          aliases: [],
          clue: 'A rigid, uncompromising disciplinarian who demands strict obedience to minute rules, named after a French drillmaster.'
        },
        {
          matchType: 'starts',
          answer: 'maudlin',
          aliases: [],
          clue: 'Weakly, tearfully, and overly sentimental, especially under the influence of alcohol.'
        },
        {
          matchType: 'starts',
          answer: 'melisma',
          aliases: [],
          clue: 'In vocal music and Gregorian chant, the singing of a single syllable of text across a flowing succession of many different notes.'
        },
        {
          matchType: 'starts',
          answer: 'mendacious',
          aliases: [],
          clue: 'Habitually untruthful, deceitful, and given to lying.'
        },
        {
          matchType: 'starts',
          answer: 'mendicant',
          aliases: [],
          clue: 'Practicing begging as a livelihood, or belonging to a Catholic religious order such as the Franciscans bound by corporate poverty.'
        },
        {
          matchType: 'starts',
          answer: 'meretricious',
          aliases: [],
          clue: 'Superficially attractive and flashy yet actually hollow, tawdry, and devoid of genuine value.'
        },
        {
          matchType: 'starts',
          answer: 'metempsychosis',
          aliases: [],
          clue: 'The philosophical and religious doctrine of the transmigration of the soul into a new body after death.'
        },
        {
          matchType: 'starts',
          answer: 'metonymy',
          aliases: [],
          clue: 'A figure of speech substituting the name of a closely associated attribute for the thing itself, such as the crown for the monarchy.'
        },
        {
          matchType: 'starts',
          answer: 'mezzotint',
          aliases: [],
          clue: 'An intaglio printmaking method that roughens a copperplate uniformly and burnishes smooth areas to achieve velvety tonal gradations.'
        },
        {
          matchType: 'starts',
          answer: 'miasma',
          aliases: [],
          clue: 'A noxious, foul-smelling vapor formerly believed in pre-modern medicine to transmit epidemic diseases through the air.'
        },
        {
          matchType: 'starts',
          answer: 'monad',
          aliases: [],
          clue: 'In Leibniz’s philosophy, an indivisible, immaterial, elementary unit of reality reflecting the entire universe.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nadir',
          aliases: [],
          clue: 'The point on the celestial sphere directly beneath an observer, or figuratively the lowest point in someone’s fortunes.'
        },
        {
          matchType: 'starts',
          answer: 'nascent',
          aliases: [],
          clue: 'Just coming into existence and beginning to display signs of future growth or potential.'
        },
        {
          matchType: 'starts',
          answer: 'natatorium',
          aliases: [],
          clue: 'An architectural term for an indoor swimming pool or building housing aquatic facilities.'
        },
        {
          matchType: 'starts',
          answer: 'nebulous',
          aliases: [],
          clue: 'Vague, hazy, and ill-defined in concept or form.'
        },
        {
          matchType: 'starts',
          answer: 'necromancy',
          aliases: [],
          clue: 'The alleged occult practice of communicating with the spirits of the dead to divine the future.'
        },
        {
          matchType: 'starts',
          answer: 'nefarious',
          aliases: [],
          clue: 'Wicked, flagrantly criminal, and morally abominable.'
        },
        {
          matchType: 'starts',
          answer: 'nemesis',
          aliases: [],
          clue: 'An inescapable agent of retribution or an implacable rival, named after the Greek goddess of divine vengeance.'
        },
        {
          matchType: 'starts',
          answer: 'neologism',
          aliases: [],
          clue: 'A newly coined word, phrase, or expression entering a language.'
        },
        {
          matchType: 'starts',
          answer: 'neophyte',
          aliases: [],
          clue: 'A recent convert to a faith or a novice newly initiated into an art, discipline, or organization.'
        },
        {
          matchType: 'starts',
          answer: 'nescience',
          aliases: [],
          clue: 'A formal philosophical noun denoting complete absence of knowledge or awareness.'
        },
        {
          matchType: 'starts',
          answer: 'niello',
          aliases: [],
          clue: 'A decorative metalwork technique filling engraved lines on silver or gold with a black alloy of metallic sulfides.'
        },
        {
          matchType: 'starts',
          answer: 'nihilism',
          aliases: [],
          clue: 'The philosophical stance rejecting all established moral principles, religious beliefs, and claims to objective meaning.'
        },
        {
          matchType: 'starts',
          answer: 'nocturne',
          aliases: [],
          clue: 'In musicology, a lyrical, pensive composition inspired by the night, notably perfected for solo piano by Chopin.'
        },
        {
          matchType: 'starts',
          answer: 'noisome',
          aliases: [],
          clue: 'Foul-smelling, offensive, and unwholesome, rather than loud as its spelling often misleads people to assume.'
        },
        {
          matchType: 'starts',
          answer: 'nominalism',
          aliases: [],
          clue: 'The medieval scholastic doctrine holding that universal concepts are merely convenient labels rather than independently existing realities.'
        },
        {
          matchType: 'starts',
          answer: 'nonpareil',
          aliases: [],
          clue: 'Having no match or equal; peerless and unrivaled.'
        },
        {
          matchType: 'starts',
          answer: 'nosology',
          aliases: [],
          clue: 'The branch of medical science concerned with the systematic classification of diseases.'
        },
        {
          matchType: 'starts',
          answer: 'nostrum',
          aliases: [],
          clue: 'A dubious quack medicine or an untested, overly simplistic cure-all proposed for complex social or political ills.'
        },
        {
          matchType: 'starts',
          answer: 'noumenon',
          aliases: [],
          clue: 'In Kantian philosophy, a thing as it exists in itself independent of human sensory perception and outward appearance.'
        },
        {
          matchType: 'starts',
          answer: 'nugatory',
          aliases: [],
          clue: 'Of no real value, trivial, or legally invalid and inoperative.'
        },
        {
          matchType: 'starts',
          answer: 'numinous',
          aliases: [],
          clue: 'Evoking a profound sense of awe, mystery, and sacred spiritual presence.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'obdurate',
          aliases: [],
          clue: 'Stubbornly unyielding and hardened against moral persuasion or appeals to pity.'
        },
        {
          matchType: 'starts',
          answer: 'obelisk',
          aliases: [],
          clue: 'A tall, four-sided tapering stone monolith topped by a small pyramid, originating in ancient Egyptian solar temples.'
        },
        {
          matchType: 'starts',
          answer: 'obfuscate',
          aliases: [],
          clue: 'To deliberately obscure, cloud, or render an issue confusing and unintelligible.'
        },
        {
          matchType: 'starts',
          answer: 'oblation',
          aliases: [],
          clue: 'A solemn religious offering presented to a deity, especially the bread and wine consecrated in the Eucharist.'
        },
        {
          matchType: 'starts',
          answer: 'obsequious',
          aliases: [],
          clue: 'Excessively eager to flatter, obey, or defer to authority in a servile manner.'
        },
        {
          matchType: 'starts',
          answer: 'obstreperous',
          aliases: [],
          clue: 'Noisy, unruly, and defiantly resistant to discipline or restraint.'
        },
        {
          matchType: 'starts',
          answer: 'occidental',
          aliases: [],
          clue: 'Relating to the countries, cultures, and civilization of Europe and the Western world, contrasted with the East.'
        },
        {
          matchType: 'starts',
          answer: 'ochlocracy',
          aliases: [],
          clue: 'Political rule by an unruly mob or the intimidation of legitimate authorities by violent crowds.'
        },
        {
          matchType: 'starts',
          answer: 'oculus',
          aliases: [],
          clue: 'In classical and Renaissance architecture, a circular opening at the crown of a dome or in a wall, famously crowning the Roman Pantheon.'
        },
        {
          matchType: 'starts',
          answer: 'odium',
          aliases: [],
          clue: 'Intense, widespread hatred, loathing, or severe moral disgust directed toward someone.'
        },
        {
          matchType: 'starts',
          answer: 'oleaginous',
          aliases: [],
          clue: 'Oily or greasy in texture, or figuratively smarmy, slick, and insincerely flattering.'
        },
        {
          matchType: 'starts',
          answer: 'oneiric',
          aliases: [],
          clue: 'Relating to dreams or possessing a surreal, dreamlike atmosphere.'
        },
        {
          matchType: 'starts',
          answer: 'ontology',
          aliases: [],
          clue: 'The branch of metaphysics investigating the fundamental nature of being, existence, and the categories of reality.'
        },
        {
          matchType: 'starts',
          answer: 'opprobrium',
          aliases: [],
          clue: 'Harsh scorn, fierce public reproach, and infamy arising from disgraceful conduct.'
        },
        {
          matchType: 'starts',
          answer: 'oratorio',
          aliases: [],
          clue: 'A large-scale dramatic musical work for orchestra, chorus, and soloists on a sacred theme, performed in concert without staging or costumes.'
        },
        {
          matchType: 'starts',
          answer: 'oriel',
          aliases: [],
          clue: 'In medieval and Tudor architecture, a projecting bay window cantilevered out from an upper story and supported by brackets or corbels.'
        },
        {
          matchType: 'starts',
          answer: 'orthography',
          aliases: [],
          clue: 'The conventional spelling system of a language and the scholarly study of correct letter usage and punctuation.'
        },
        {
          matchType: 'starts',
          answer: 'ossify',
          aliases: [],
          clue: 'To turn into bone, or figuratively to become rigidly fixed, stagnant, and resistant to change.'
        },
        {
          matchType: 'starts',
          answer: 'ostinato',
          aliases: [],
          clue: 'In musicology, a short rhythmic or melodic motif persistently repeated in the same voice throughout a passage or piece.'
        },
        {
          matchType: 'starts',
          answer: 'ostracize',
          aliases: ['ostracise'],
          clue: 'To exclude someone from a community or social group, derived from the ancient Athenian vote of exile inscribed on pottery shards.'
        },
        {
          matchType: 'starts',
          answer: 'otiose',
          aliases: [],
          clue: 'Serving no practical purpose, futile, or lazily indolent.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'paean',
          aliases: ['pean'],
          clue: 'A fervent song or formal literary tribute of praise, triumph, or thanksgiving, originally addressed to Apollo.'
        },
        {
          matchType: 'starts',
          answer: 'paleography',
          aliases: ['palaeography'],
          clue: 'The scholarly study of ancient and medieval handwriting systems and the dating of historical manuscripts.'
        },
        {
          matchType: 'starts',
          answer: 'palimpsest',
          aliases: [],
          clue: 'A parchment manuscript whose earlier text was scraped away for reuse while leaving faint traces beneath, or anything bearing layers of its past.'
        },
        {
          matchType: 'starts',
          answer: 'palliate',
          aliases: [],
          clue: 'To alleviate the severity of a disease’s symptoms or mitigate an offense without curing or removing the underlying cause.'
        },
        {
          matchType: 'starts',
          answer: 'panoply',
          aliases: [],
          clue: 'A complete, splendid array or impressive display, originally the full suit of armor worn by an ancient Greek hoplite.'
        },
        {
          matchType: 'starts',
          answer: 'pantheism',
          aliases: [],
          clue: 'The philosophical and religious doctrine identifying God with the entire material universe and nature itself.'
        },
        {
          matchType: 'starts',
          answer: 'paradigm',
          aliases: [],
          clue: 'A foundational conceptual framework or exemplary pattern governing a scientific discipline, popularized by Thomas Kuhn.'
        },
        {
          matchType: 'starts',
          answer: 'parapet',
          aliases: [],
          clue: 'In architecture and fortification, a low protective wall along the edge of a roof, bridge, balcony, or rampart.'
        },
        {
          matchType: 'starts',
          answer: 'parsimonious',
          aliases: [],
          clue: 'Excessively frugal and unwilling to spend resources, or in science favoring the simplest explanatory model.'
        },
        {
          matchType: 'starts',
          answer: 'pastiche',
          aliases: [],
          clue: 'An artistic, literary, or musical work compiled from borrowed motifs or overtly imitating the style of earlier masters.'
        },
        {
          matchType: 'starts',
          answer: 'patina',
          aliases: [],
          clue: 'A greenish film formed naturally on bronze or copper through oxidation, or the soft surface sheen acquired by aged wood and leather.'
        },
        {
          matchType: 'starts',
          answer: 'peccadillo',
          aliases: [],
          clue: 'A minor, relatively trivial sin, fault, or indiscretion.'
        },
        {
          matchType: 'starts',
          answer: 'peculate',
          aliases: [],
          clue: 'To steal or fraudulently embezzle public funds entrusted to one’s care.'
        },
        {
          matchType: 'starts',
          answer: 'pediment',
          aliases: [],
          clue: 'In classical architecture, the triangular gable crowning the portico of a Greek or Roman temple above the entablature.'
        },
        {
          matchType: 'starts',
          answer: 'pejorative',
          aliases: [],
          clue: 'Expressing contempt, disapproval, or belittlement, especially describing a word with disparaging connotations.'
        },
        {
          matchType: 'starts',
          answer: 'pellucid',
          aliases: [],
          clue: 'Translucently clear in physical appearance, or effortlessly crisp and crystal-clear in prose style.'
        },
        {
          matchType: 'starts',
          answer: 'penumbra',
          aliases: [],
          clue: 'The partially shaded outer region of a shadow cast during an eclipse, or figuratively a shadowy borderland of uncertainty.'
        },
        {
          matchType: 'starts',
          answer: 'peregrination',
          aliases: [],
          clue: 'A long, meandering journey or wandering travel, especially on foot across foreign lands.'
        },
        {
          matchType: 'starts',
          answer: 'peripeteia',
          aliases: ['peripety'],
          clue: 'In Aristotelian tragedy, a sudden, dramatic reversal of fortune or unexpected turn of circumstances.'
        },
        {
          matchType: 'starts',
          answer: 'perspicacious',
          aliases: [],
          clue: 'Possessing keen mental penetration, sharp discernment, and swift intellectual insight.'
        },
        {
          matchType: 'starts',
          answer: 'phlegmatic',
          aliases: [],
          clue: 'Calm, unemotional, and stolidly impassive in temperament, originally linked to one of the four medieval bodily humors.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'quadriga',
          aliases: [],
          clue: 'In classical antiquity, a two-wheeled chariot drawn by four horses harnessed abreast, frequently sculpted atop triumphal arches.'
        },
        {
          matchType: 'starts',
          answer: 'quadrivium',
          aliases: [],
          clue: 'In medieval universities, the upper division of the seven liberal arts comprising arithmetic, geometry, music, and astronomy.'
        },
        {
          matchType: 'starts',
          answer: 'quaestor',
          aliases: [],
          clue: 'An elected public magistrate in ancient Rome charged with administering the state treasury and financial records.'
        },
        {
          matchType: 'starts',
          answer: 'quaternary',
          aliases: [],
          clue: 'The current geological period of the Cenozoic era, characterized by cyclical ice ages and the rise of modern humans.'
        },
        {
          matchType: 'starts',
          answer: 'quattrocento',
          aliases: [],
          clue: 'The fifteenth century viewed specifically as a flourishing period of early Italian Renaissance art and literature.'
        },
        {
          matchType: 'starts',
          answer: 'quern',
          aliases: [],
          clue: 'An ancient hand-operated mill consisting of two circular stones turned against each other to grind grain.'
        },
        {
          matchType: 'starts',
          answer: 'querulous',
          aliases: [],
          clue: 'Habitually complaining in a petulant, fretful, or whining tone.'
        },
        {
          matchType: 'starts',
          answer: 'quiddity',
          aliases: [],
          clue: 'In scholastic philosophy, the inherent essential nature or defining whatness of a thing.'
        },
        {
          matchType: 'starts',
          answer: 'quiescent',
          aliases: [],
          clue: 'Existing in a temporary state of stillness, inactivity, or biological dormancy.'
        },
        {
          matchType: 'starts',
          answer: 'quietism',
          aliases: [],
          clue: 'A seventeenth-century Christian mystical doctrine advocating passive contemplation and complete surrender of personal will to God.'
        },
        {
          matchType: 'starts',
          answer: 'quincunx',
          aliases: [],
          clue: 'A geometric arrangement of five points with four at the corners of a square or rectangle and the fifth at its center.'
        },
        {
          matchType: 'starts',
          answer: 'quinine',
          aliases: [],
          clue: 'A bitter alkaloid extracted from South American cinchona bark, historically the primary medical treatment for malaria.'
        },
        {
          matchType: 'starts',
          answer: 'quinquereme',
          aliases: [],
          clue: 'A heavy ancient Mediterranean warship propelled by oarsmen arranged in repeating vertical units of five per side.'
        },
        {
          matchType: 'starts',
          answer: 'quintain',
          aliases: [],
          clue: 'A medieval jousting practice target consisting of a swiveling arm with a shield on one end and a counterweight sandbag on the other.'
        },
        {
          matchType: 'starts',
          answer: 'quintessence',
          aliases: [],
          clue: 'In ancient and medieval philosophy, the ethereal fifth element composing the heavens, or the purest concentrated embodiment of a quality.'
        },
        {
          matchType: 'starts',
          answer: 'quipu',
          aliases: ['khipu'],
          clue: 'An Incan accounting and record-keeping device made of dyed, knotted cotton or camelid-fiber cords.'
        },
        {
          matchType: 'starts',
          answer: 'quisling',
          aliases: [],
          clue: 'A traitor who collaborates with an occupying enemy power, named after a Norwegian fascist leader during World War Two.'
        },
        {
          matchType: 'starts',
          answer: 'quixotic',
          aliases: [],
          clue: 'Exceedingly idealistic, romantic, and impractical, named after the chivalrous Spanish knight created by Cervantes.'
        },
        {
          matchType: 'starts',
          answer: 'quodlibet',
          aliases: [],
          clue: 'A playful musical medley intertwining several familiar tunes simultaneously, or a medieval scholastic debate on any proposed topic.'
        },
        {
          matchType: 'starts',
          answer: 'quoin',
          aliases: [],
          clue: 'In masonry and architecture, the dressed cornerstones or external projecting angle strengthening the junction of two walls.'
        },
        {
          matchType: 'starts',
          answer: 'quotidian',
          aliases: [],
          clue: 'Occurring every day; belonging to the ordinary, commonplace routine of daily existence.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'rancor',
          aliases: ['rancour'],
          clue: 'Deep-seated, bitter resentment and long-standing spiteful ill will.'
        },
        {
          matchType: 'starts',
          answer: 'rapacious',
          aliases: [],
          clue: 'Aggressively greedy, predatory, and grasping, especially for wealth or plunder.'
        },
        {
          matchType: 'starts',
          answer: 'ratiocination',
          aliases: [],
          clue: 'The process of exact, methodical, and logical reasoning.'
        },
        {
          matchType: 'starts',
          answer: 'recalcitrant',
          aliases: [],
          clue: 'Stubbornly uncooperative, defiant, and resistant to authority or discipline.'
        },
        {
          matchType: 'starts',
          answer: 'recidivism',
          aliases: [],
          clue: 'In criminology, the tendency of a convicted offender to relapse into criminal behavior after punishment or rehabilitation.'
        },
        {
          matchType: 'starts',
          answer: 'recondite',
          aliases: [],
          clue: 'Dealing with abstruse, little-known subject matter that is obscure and difficult for the uninitiated to grasp.'
        },
        {
          matchType: 'starts',
          answer: 'recrudescence',
          aliases: [],
          clue: 'The renewed outbreak or fresh resurgence of something undesirable, such as a disease or conflict, after a dormant interval.'
        },
        {
          matchType: 'starts',
          answer: 'rectitude',
          aliases: [],
          clue: 'Morally upright conduct, strict honesty, and adherence to ethical principles.'
        },
        {
          matchType: 'starts',
          answer: 'redolent',
          aliases: [],
          clue: 'Strongly reminiscent or suggestive of something, or richly fragrant with a distinct scent.'
        },
        {
          matchType: 'starts',
          answer: 'redoubt',
          aliases: [],
          clue: 'A temporary or supplementary enclosed fortification built outside a larger stronghold to defend a strategic point.'
        },
        {
          matchType: 'starts',
          answer: 'refractory',
          aliases: [],
          clue: 'Stubbornly unmanageable, resistant to medical treatment, or capable of withstanding extreme heat without melting.'
        },
        {
          matchType: 'starts',
          answer: 'reify',
          aliases: [],
          clue: 'In philosophy and sociology, to treat an abstract concept, belief, or social relation as if it were a concrete material object.'
        },
        {
          matchType: 'starts',
          answer: 'repartee',
          aliases: [],
          clue: 'Swift, witty, and sparkling conversational banter consisting of clever replies.'
        },
        {
          matchType: 'starts',
          answer: 'repousse',
          aliases: ['repoussé'],
          clue: 'A metalworking technique in which a malleable sheet is hammered from the reverse side to create a raised design in low relief.'
        },
        {
          matchType: 'starts',
          answer: 'resplendent',
          aliases: [],
          clue: 'Attractive and impressive through richly colorful, dazzling brilliance.'
        },
        {
          matchType: 'starts',
          answer: 'reticent',
          aliases: [],
          clue: 'Inclined to keep one’s thoughts and feelings private; reserved and reluctant to speak freely.'
        },
        {
          matchType: 'starts',
          answer: 'reticulated',
          aliases: [],
          clue: 'Arranged or marked in a net-like pattern of intersecting lines or veins.'
        },
        {
          matchType: 'starts',
          answer: 'ribald',
          aliases: [],
          clue: 'Coarsely, irreverently, or bawdily humorous in speech or literature.'
        },
        {
          matchType: 'starts',
          answer: 'risorgimento',
          aliases: [],
          clue: 'The nineteenth-century political and cultural movement that achieved the unification of Italy as a single nation-state.'
        },
        {
          matchType: 'starts',
          answer: 'rococo',
          aliases: [],
          clue: 'An ornate, playful eighteenth-century European artistic and architectural style characterized by asymmetrical scrolls, pastel hues, and gilded curves.'
        },
        {
          matchType: 'starts',
          answer: 'rodomontade',
          aliases: [],
          clue: 'Extravagant, boastful, and pretentious bluster, named after a proud Saracen warrior in Renaissance Italian epic poetry.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'sacerdotal',
          aliases: [],
          clue: 'Relating to priests, priestly functions, or the sacred authority of the priesthood.'
        },
        {
          matchType: 'starts',
          answer: 'sacrosanct',
          aliases: [],
          clue: 'Regarded as utterly inviolable, hallowed, and beyond criticism or interference.'
        },
        {
          matchType: 'starts',
          answer: 'sagacious',
          aliases: [],
          clue: 'Possessing keen practical judgment, farsighted discernment, and sound wisdom.'
        },
        {
          matchType: 'starts',
          answer: 'salubrious',
          aliases: [],
          clue: 'Conducive to physical health, vitality, and general well-being.'
        },
        {
          matchType: 'starts',
          answer: 'sangfroid',
          aliases: [],
          clue: 'Cool composure, steadiness, and self-possession maintained under extreme danger or strain, literally meaning cold blood in French.'
        },
        {
          matchType: 'starts',
          answer: 'sanguine',
          aliases: [],
          clue: 'Optimistically cheerful and confident even in adversity, or historically ruddy and linked to the bodily humor of blood.'
        },
        {
          matchType: 'starts',
          answer: 'sartorial',
          aliases: [],
          clue: 'Relating to tailoring, bespoke clothing, or a person’s style of dress.'
        },
        {
          matchType: 'starts',
          answer: 'satrap',
          aliases: [],
          clue: 'A provincial governor in the ancient Persian Empire, or figuratively a despotic subordinate ruler.'
        },
        {
          matchType: 'starts',
          answer: 'saturnine',
          aliases: [],
          clue: 'Gloomy, sluggish, and darkly morose in temperament, traditionally linked in alchemy and astrology with lead and the ringed outer planet.'
        },
        {
          matchType: 'starts',
          answer: 'scansion',
          aliases: [],
          clue: 'In prosody, the systematic analysis of a line of verse to determine its metrical feet and rhythmic pattern.'
        },
        {
          matchType: 'starts',
          answer: 'scurrilous',
          aliases: [],
          clue: 'Making scandalous, coarse, or abusively defamatory claims to damage someone’s reputation.'
        },
        {
          matchType: 'starts',
          answer: 'semiotics',
          aliases: [],
          clue: 'The scholarly study of signs, symbols, and how meaning is constructed and communicated across language and culture.'
        },
        {
          matchType: 'starts',
          answer: 'senescent',
          aliases: [],
          clue: 'Growing old and exhibiting the progressive biological deterioration associated with aging.'
        },
        {
          matchType: 'starts',
          answer: 'sepulcher',
          aliases: ['sepulchre'],
          clue: 'A vaulted stone burial chamber or monumental tomb cut into rock or built of masonry.'
        },
        {
          matchType: 'starts',
          answer: 'sesquipedalian',
          aliases: [],
          clue: 'Given to using extraordinarily long words, or describing a polysyllabic word literally a foot and a half long.'
        },
        {
          matchType: 'starts',
          answer: 'sfumato',
          aliases: [],
          clue: 'In Renaissance painting, a technique perfected by Leonardo da Vinci of blending tones imperceptibly without harsh outlines to create smoky softness.'
        },
        {
          matchType: 'starts',
          answer: 'shibboleth',
          aliases: [],
          clue: 'A custom, pronunciation, or slogan serving as a test to distinguish members of an in-group from outsiders, derived from the Book of Judges.'
        },
        {
          matchType: 'starts',
          answer: 'simony',
          aliases: [],
          clue: 'The ecclesiastical offense of buying or selling sacred church offices, relics, or spiritual privileges for money.'
        },
        {
          matchType: 'starts',
          answer: 'sinecure',
          aliases: [],
          clue: 'A salaried office or honorary position requiring little or no actual work or responsibility.'
        },
        {
          matchType: 'starts',
          answer: 'solipsism',
          aliases: [],
          clue: 'The extreme philosophical theory holding that only one’s own mind is certain to exist.'
        },
        {
          matchType: 'starts',
          answer: 'synecdoche',
          aliases: [],
          clue: 'A figure of speech in which a part stands for the whole, or the whole for a part, such as all hands on deck for sailors.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'taciturn',
          aliases: [],
          clue: 'Habitually reserved, uncommunicative, and inclined to say very little.'
        },
        {
          matchType: 'starts',
          answer: 'tautology',
          aliases: [],
          clue: 'In logic, a compound statement true under every interpretation, or in rhetoric the needless repetition of an idea in different words.'
        },
        {
          matchType: 'starts',
          answer: 'teleology',
          aliases: [],
          clue: 'The philosophical explanation of phenomena in terms of the ultimate purpose, end, or design they serve rather than prior causes.'
        },
        {
          matchType: 'starts',
          answer: 'temerity',
          aliases: [],
          clue: 'Excessive, reckless boldness or foolhardy audacity.'
        },
        {
          matchType: 'starts',
          answer: 'tempera',
          aliases: [],
          clue: 'A traditional fast-drying painting medium combining ground pigments with a water-soluble binder, historically egg yolk.'
        },
        {
          matchType: 'starts',
          answer: 'temporize',
          aliases: ['temporise'],
          clue: 'To stall, delay making a firm decision, or act evasively in order to gain time.'
        },
        {
          matchType: 'starts',
          answer: 'tendentious',
          aliases: [],
          clue: 'Promoting a biased, partisan, or controversial point of view rather than maintaining neutrality.'
        },
        {
          matchType: 'starts',
          answer: 'tenebrism',
          aliases: [],
          clue: 'A Baroque painting style pioneered by Caravaggio using stark, theatrical darkness punctuated by concentrated shafts of spotlight illumination.'
        },
        {
          matchType: 'starts',
          answer: 'terpsichorean',
          aliases: [],
          clue: 'Relating to dance or dancing, named after the Greek Muse of lyrical song and movement.'
        },
        {
          matchType: 'starts',
          answer: 'tessera',
          aliases: [],
          clue: 'One of the small cubic pieces of colored glass, marble, or stone fitted together to compose a mosaic.'
        },
        {
          matchType: 'starts',
          answer: 'thalassocracy',
          aliases: [],
          clue: 'A maritime empire or state whose geopolitical power rests primarily on naval supremacy and control of sea trade routes.'
        },
        {
          matchType: 'starts',
          answer: 'thaumaturgy',
          aliases: [],
          clue: 'The purported art or capability of working miracles, wonders, or ritual magic.'
        },
        {
          matchType: 'starts',
          answer: 'theodicy',
          aliases: [],
          clue: 'The philosophical and religious discipline attempting to reconcile the existence of evil and suffering with an all-powerful, benevolent God.'
        },
        {
          matchType: 'starts',
          answer: 'theogony',
          aliases: [],
          clue: 'An account or poetic genealogy detailing the origin and lineage of the gods, notably composed by the ancient Greek poet Hesiod.'
        },
        {
          matchType: 'starts',
          answer: 'threnody',
          aliases: [],
          clue: 'A solemn song, poem, or musical composition of mourning and lamentation for the dead.'
        },
        {
          matchType: 'starts',
          answer: 'timocracy',
          aliases: [],
          clue: 'In classical political philosophy, a form of government in which civic honor or property ownership qualifies citizens to rule.'
        },
        {
          matchType: 'starts',
          answer: 'tmesis',
          aliases: [],
          clue: 'A linguistic figure in which a word or compound is split apart by inserting another word between its parts.'
        },
        {
          matchType: 'starts',
          answer: 'tocsin',
          aliases: [],
          clue: 'An alarm bell rung to warn a town of danger, fire, or impending insurrection.'
        },
        {
          matchType: 'starts',
          answer: 'toponymy',
          aliases: [],
          clue: 'The linguistic and historical study of place names, their origins, and their evolution.'
        },
        {
          matchType: 'starts',
          answer: 'truculent',
          aliases: [],
          clue: 'Eager to argue or fight; fiercely defiant, aggressive, and belligerent.'
        },
        {
          matchType: 'starts',
          answer: 'tympanum',
          aliases: [],
          clue: 'In classical and medieval architecture, the recessed triangular or semicircular wall surface enclosed within a pediment or above a cathedral portal.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'ubiquitous',
          aliases: [],
          clue: 'Seeming to be present, appearing, or encountered everywhere at the same time.'
        },
        {
          matchType: 'starts',
          answer: 'ukase',
          aliases: [],
          clue: 'An arbitrary, absolute decree or proclamation, originally an imperial edict issued by a Russian tsar.'
        },
        {
          matchType: 'starts',
          answer: 'ultramontane',
          aliases: [],
          clue: 'Favoring supreme papal authority centered in Rome over national churches, literally meaning beyond the Alps.'
        },
        {
          matchType: 'starts',
          answer: 'ululate',
          aliases: [],
          clue: 'To howl, wail, or produce a high-pitched wavering vocal cry as an expression of grief or ceremonial celebration.'
        },
        {
          matchType: 'starts',
          answer: 'umbel',
          aliases: [],
          clue: 'In botany, a flat-topped or rounded flower cluster in which numerous stalks of nearly equal length radiate from one central point, as in carrots and hemlock.'
        },
        {
          matchType: 'starts',
          answer: 'umbrage',
          aliases: [],
          clue: 'Deep resentment, offense, or annoyance taken at a real or perceived slight.'
        },
        {
          matchType: 'starts',
          answer: 'umwelt',
          aliases: [],
          clue: 'In ethology and biosemiotics, the unique perceptual and experiential world inhabited by a given biological organism.'
        },
        {
          matchType: 'starts',
          answer: 'unconscionable',
          aliases: [],
          clue: 'Shockingly unjust, excessive, or contrary to reason, equity, and basic moral fairness.'
        },
        {
          matchType: 'starts',
          answer: 'unctuous',
          aliases: [],
          clue: 'Excessively flattering, oily, and insincerely earnest in manner.'
        },
        {
          matchType: 'starts',
          answer: 'unimpeachable',
          aliases: [],
          clue: 'Completely beyond doubt, reproach, or suspicion; thoroughly trustworthy and blameless.'
        },
        {
          matchType: 'starts',
          answer: 'univocal',
          aliases: [],
          clue: 'In philosophy and linguistics, having only one unmistakable meaning and admitting no ambiguity.'
        },
        {
          matchType: 'starts',
          answer: 'untoward',
          aliases: [],
          clue: 'Unexpected, inconvenient, and unfortunate or improper in nature.'
        },
        {
          matchType: 'starts',
          answer: 'unwonted',
          aliases: [],
          clue: 'Unusual, unaccustomed, and departing from one’s ordinary habit or expectation.'
        },
        {
          matchType: 'starts',
          answer: 'upbraid',
          aliases: [],
          clue: 'To scold, reproach, or criticize someone sharply and severely for a fault.'
        },
        {
          matchType: 'starts',
          answer: 'uranography',
          aliases: [],
          clue: 'The descriptive branch of astronomy devoted to mapping and charting the positions of the stars and constellations.'
        },
        {
          matchType: 'starts',
          answer: 'urbane',
          aliases: [],
          clue: 'Marked by polished elegance, courteous suavity, and refined cosmopolitan manners.'
        },
        {
          matchType: 'starts',
          answer: 'ursine',
          aliases: [],
          clue: 'Relating to or resembling a bear in appearance or lumbering manner.'
        },
        {
          matchType: 'starts',
          answer: 'urtext',
          aliases: [],
          clue: 'In musicology and editorial scholarship, an original, authoritative version of a score or literary work stripped of later alterations.'
        },
        {
          matchType: 'starts',
          answer: 'usufruct',
          aliases: [],
          clue: 'In Roman and civil law, the legal right to use and derive profit from another’s property without altering or destroying its substance.'
        },
        {
          matchType: 'starts',
          answer: 'usury',
          aliases: [],
          clue: 'The unethical or illegal practice of lending money at exorbitant, exploitative rates of interest.'
        },
        {
          matchType: 'starts',
          answer: 'utilitarianism',
          aliases: [],
          clue: 'The ethical doctrine formulated by Bentham and Mill holding that actions are right insofar as they maximize overall happiness for the greatest number.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'vacillate',
          aliases: [],
          clue: 'To waver indecisively back and forth between opposing opinions, choices, or courses of action.'
        },
        {
          matchType: 'starts',
          answer: 'vacuous',
          aliases: [],
          clue: 'Showing an absence of thought, intelligence, or meaningful substance; empty-headed.'
        },
        {
          matchType: 'starts',
          answer: 'vainglorious',
          aliases: [],
          clue: 'Excessively proud, boastful, and puffed up over one’s own achievements or appearance.'
        },
        {
          matchType: 'starts',
          answer: 'valediction',
          aliases: [],
          clue: 'A formal farewell speech or act of bidding goodbye.'
        },
        {
          matchType: 'starts',
          answer: 'variegated',
          aliases: [],
          clue: 'Marked with contrasting patches, streaks, or zones of different colors, especially describing foliage.'
        },
        {
          matchType: 'starts',
          answer: 'vassal',
          aliases: [],
          clue: 'In feudal society, a holder of land by grant who swore homage and military allegiance to an overlord.'
        },
        {
          matchType: 'starts',
          answer: 'vatic',
          aliases: [],
          clue: 'Prophetic, inspired, or oracular, originally describing the pronouncements of an ancient Roman seer.'
        },
        {
          matchType: 'starts',
          answer: 'vellum',
          aliases: [],
          clue: 'Fine-grained calfskin parchment specially prepared for luxury medieval manuscripts, charters, and bookbinding.'
        },
        {
          matchType: 'starts',
          answer: 'venal',
          aliases: [],
          clue: 'Susceptible to bribery and willing to sell influence or principles for corrupt financial gain.'
        },
        {
          matchType: 'starts',
          answer: 'venial',
          aliases: [],
          clue: 'In theology and law, denoting a minor, pardonable fault or sin that does not sever grace, contrasted with a mortal offense.'
        },
        {
          matchType: 'starts',
          answer: 'verdigris',
          aliases: [],
          clue: 'A bright bluish-green pigment or patina formed by the chemical action of acetic acid or weathering on copper and brass.'
        },
        {
          matchType: 'starts',
          answer: 'verisimilitude',
          aliases: [],
          clue: 'The convincing appearance or lifelike illusion of truth and realism in a work of fiction or drama.'
        },
        {
          matchType: 'starts',
          answer: 'vernal',
          aliases: [],
          clue: 'Relating to, occurring in, or characteristic of the season of spring.'
        },
        {
          matchType: 'starts',
          answer: 'vertiginous',
          aliases: [],
          clue: 'Causing a sensation of whirling dizziness, or characterized by dizzying height and rapid change.'
        },
        {
          matchType: 'starts',
          answer: 'vespers',
          aliases: [],
          clue: 'In Christian liturgy, the canonical service of evening prayer sung around sunset.'
        },
        {
          matchType: 'starts',
          answer: 'vestigial',
          aliases: [],
          clue: 'In evolutionary biology, describing an anatomical structure that has diminished and lost most of its ancestral function.'
        },
        {
          matchType: 'starts',
          answer: 'vicissitude',
          aliases: [],
          clue: 'An unwelcome, unpredictable change of fortune or fluctuating shift in circumstances.'
        },
        {
          matchType: 'starts',
          answer: 'virago',
          aliases: [],
          clue: 'A fiercely domineering, ill-tempered woman, or in classical antiquity a woman of heroic strength and martial spirit.'
        },
        {
          matchType: 'starts',
          answer: 'vituperate',
          aliases: [],
          clue: 'To denounce, revile, or rail against someone in harsh, abusive language.'
        },
        {
          matchType: 'starts',
          answer: 'voluble',
          aliases: [],
          clue: 'Speaking fluently, incessantly, and with effortless rapidity.'
        },
        {
          matchType: 'starts',
          answer: 'voussoir',
          aliases: [],
          clue: 'In architecture, one of the wedge-shaped stones or bricks assembled radially to form a structural arch or vault.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'wainscot',
          aliases: [],
          clue: 'Decorative wooden paneling lining the lower portion of an interior wall.'
        },
        {
          matchType: 'starts',
          answer: 'wampum',
          aliases: [],
          clue: 'Cylindrical beads fashioned from shells and woven into belts by northeastern Native American peoples for treaties, ceremony, and trade.'
        },
        {
          matchType: 'starts',
          answer: 'wanton',
          aliases: [],
          clue: 'Deliberate, unprovoked, and recklessly cruel, or lacking moral restraint.'
        },
        {
          matchType: 'starts',
          answer: 'wassail',
          aliases: [],
          clue: 'Spiced mulled ale traditionally drunk in medieval English midwinter toasts and Yuletide festivities.'
        },
        {
          matchType: 'starts',
          answer: 'weal',
          aliases: [],
          clue: 'An archaic or literary noun denoting prosperity, welfare, or the collective good of a community.'
        },
        {
          matchType: 'starts',
          answer: 'weir',
          aliases: [],
          clue: 'A low barrier or overflow dam constructed across a river to regulate water levels, measure flow, or divert a channel.'
        },
        {
          matchType: 'starts',
          answer: 'welkin',
          aliases: [],
          clue: 'A poetic and archaic noun referring to the upper sky or vault of heaven.'
        },
        {
          matchType: 'starts',
          answer: 'weltanschauung',
          aliases: [],
          clue: 'A German philosophical term denoting a comprehensive worldview or overarching conception of human existence.'
        },
        {
          matchType: 'starts',
          answer: 'weltschmerz',
          aliases: [],
          clue: 'A Romantic sense of melancholy and world-weariness stemming from the gulf between ideal aspirations and harsh reality.'
        },
        {
          matchType: 'starts',
          answer: 'wergild',
          aliases: ['wergeld'],
          clue: 'In early medieval Germanic law, the assessed monetary compensation paid to a slain victim’s family to prevent a blood feud.'
        },
        {
          matchType: 'starts',
          answer: 'wheedle',
          aliases: [],
          clue: 'To coax, influence, or persuade someone through artful flattery and cajoling.'
        },
        {
          matchType: 'starts',
          answer: 'whilom',
          aliases: [],
          clue: 'An archaic literary adjective meaning former or erstwhile, applied to a past status or companion.'
        },
        {
          matchType: 'starts',
          answer: 'wight',
          aliases: [],
          clue: 'An archaic or poetic noun meaning a living person, creature, or human being.'
        },
        {
          matchType: 'starts',
          answer: 'winnow',
          aliases: [],
          clue: 'To blow currents of air through threshed grain to separate chaff, or figuratively to sift out the finest elements from a larger group.'
        },
        {
          matchType: 'starts',
          answer: 'winsome',
          aliases: [],
          clue: 'Engagingly charming, sweet, and appealing in an innocent, unaffected way.'
        },
        {
          matchType: 'starts',
          answer: 'witenagemot',
          aliases: [],
          clue: 'The supreme advisory council of nobles and high clergy summoned by the kings of Anglo-Saxon England.'
        },
        {
          matchType: 'starts',
          answer: 'withers',
          aliases: [],
          clue: 'The elevated ridge between the shoulder blades of a horse or other quadruped, where an animal’s standing height is measured.'
        },
        {
          matchType: 'starts',
          answer: 'wizened',
          aliases: [],
          clue: 'Shriveled, withered, and deeply wrinkled through age or drying.'
        },
        {
          matchType: 'starts',
          answer: 'woad',
          aliases: [],
          clue: 'A European plant of the mustard family historically cultivated for the deep blue textile dye extracted from its fermented leaves.'
        },
        {
          matchType: 'starts',
          answer: 'wunderkammer',
          aliases: [],
          clue: 'A Renaissance and Baroque cabinet of curiosities assembling rare natural specimens, antiquities, and artworks in a single chamber.'
        },
        {
          matchType: 'starts',
          answer: 'wyvern',
          aliases: [],
          clue: 'In European heraldry, a mythical winged dragon depicted with only two legs and a barbed, serpentine tail.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'xanthic',
          aliases: [],
          clue: 'An adjective describing a yellowish tint or hue, derived from the Greek word for yellow.'
        },
        {
          matchType: 'starts',
          answer: 'xanthophyll',
          aliases: [],
          clue: 'A yellow oxygenated carotenoid pigment present in plant leaves that becomes prominent in autumn foliage.'
        },
        {
          matchType: 'starts',
          answer: 'xenolith',
          aliases: [],
          clue: 'In geology, a fragment of foreign rock enveloped within an igneous rock body during magma solidification.'
        },
        {
          matchType: 'starts',
          answer: 'xenophile',
          aliases: [],
          clue: 'A person strongly drawn to and admiring of foreign peoples, languages, and cultures.'
        },
        {
          matchType: 'starts',
          answer: 'xerophyte',
          aliases: [],
          clue: 'A plant structurally and physiologically adapted to thrive in arid habitats with scarce liquid water.'
        },
        {
          matchType: 'starts',
          answer: 'xiphoid',
          aliases: [],
          clue: 'Shaped like a sword, specifically denoting the small cartilaginous tip at the lowest end of the human sternum.'
        },
        {
          matchType: 'starts',
          answer: 'xylography',
          aliases: [],
          clue: 'The fine art of engraving reliefs onto wooden blocks and printing impressions from them.'
        },
        {
          matchType: 'contains',
          answer: 'alexithymia',
          aliases: [],
          clue: 'A psychological trait characterized by marked difficulty in recognizing, differentiating, and verbally expressing one’s own emotions.'
        },
        {
          matchType: 'contains',
          answer: 'apoplexy',
          aliases: [],
          clue: 'Historically, sudden unconsciousness and paralysis caused by a cerebral hemorrhage, or figuratively a fit of speechless fury.'
        },
        {
          matchType: 'contains',
          answer: 'cathexis',
          aliases: [],
          clue: 'In Freudian psychoanalysis, the investment or concentration of psychic and emotional energy upon a person, object, or idea.'
        },
        {
          matchType: 'contains',
          answer: 'doxology',
          aliases: [],
          clue: 'A brief liturgical hymn or formula of praise ascribed to God in Christian worship.'
        },
        {
          matchType: 'contains',
          answer: 'epistaxis',
          aliases: [],
          clue: 'The clinical medical term for bleeding originating inside the nasal cavity, commonly called a nosebleed.'
        },
        {
          matchType: 'contains',
          answer: 'excoriate',
          aliases: [],
          clue: 'To criticize or denounce with blistering severity, or medically to strip away the outer layer of skin.'
        },
        {
          matchType: 'contains',
          answer: 'excursus',
          aliases: [],
          clue: 'A lengthy scholarly digression or supplementary essay appended to a work to examine a specialized point in detail.'
        },
        {
          matchType: 'contains',
          answer: 'exegesis',
          aliases: [],
          clue: 'Critical exposition and scholarly interpretation of a text, especially sacred scripture.'
        },
        {
          matchType: 'contains',
          answer: 'exiguous',
          aliases: [],
          clue: 'Exceedingly scanty, meager, or diminutive in size, supply, or scale.'
        },
        {
          matchType: 'contains',
          answer: 'expurgate',
          aliases: [],
          clue: 'To censor a written work by excising passages judged obscene, seditious, or offensive prior to publication.'
        },
        {
          matchType: 'contains',
          answer: 'heterodox',
          aliases: [],
          clue: 'Departing from accepted doctrines, prevailing dogmas, or established beliefs in religion or philosophy.'
        },
        {
          matchType: 'contains',
          answer: 'narthex',
          aliases: [],
          clue: 'In Byzantine and medieval church architecture, a transverse entrance vestibule positioned immediately west of the main nave.'
        },
        {
          matchType: 'contains',
          answer: 'paroxysm',
          aliases: [],
          clue: 'A sudden, violent recurrence of a medical symptom, or an uncontrollable convulsive outburst of emotion.'
        },
        {
          matchType: 'contains',
          answer: 'uxorious',
          aliases: [],
          clue: 'Excessively fond of, doting on, and submissively deferential toward one’s wife.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yaffle',
          aliases: [],
          clue: 'A traditional English dialect name for the European green woodpecker, inspired by its echoing laughing call.'
        },
        {
          matchType: 'starts',
          answer: 'yamabushi',
          aliases: [],
          clue: 'A Japanese mountain ascetic practitioner of the syncretic Shugendo spiritual tradition.'
        },
        {
          matchType: 'starts',
          answer: 'yantra',
          aliases: [],
          clue: 'In Tantric Hinduism and Buddhism, a sacred geometric diagram employed as a focal instrument for meditation and ritual worship.'
        },
        {
          matchType: 'starts',
          answer: 'yarborough',
          aliases: [],
          clue: 'In contract bridge and whist, a thirteen-card hand containing no card higher in rank than a nine.'
        },
        {
          matchType: 'starts',
          answer: 'yarrow',
          aliases: [],
          clue: 'A feathery-leaved medicinal herb of the genus Achillea, named after the Greek hero reputed to have treated battle wounds with it.'
        },
        {
          matchType: 'starts',
          answer: 'yashmak',
          aliases: [],
          clue: 'A traditional veil concealing the face below the eyes, historically worn in public by women in Ottoman Turkey and parts of the Middle East.'
        },
        {
          matchType: 'starts',
          answer: 'yataghan',
          aliases: ['yatagan'],
          clue: 'An Ottoman curved short sword characterized by a doubly curved blade sharpened on the inner edge and lacking a crossguard.'
        },
        {
          matchType: 'starts',
          answer: 'yaw',
          aliases: [],
          clue: 'In aeronautics and naval architecture, the rotational oscillation of an aircraft or vessel around its vertical axis.'
        },
        {
          matchType: 'starts',
          answer: 'yaws',
          aliases: [],
          clue: 'A chronic tropical infectious disease of the skin and bones caused by a spiral bacterium closely related to the agent of syphilis.'
        },
        {
          matchType: 'starts',
          answer: 'yclept',
          aliases: [],
          clue: 'An archaic or facetious literary participle meaning called or known by the name of.'
        },
        {
          matchType: 'starts',
          answer: 'yeomanry',
          aliases: [],
          clue: 'Historically in Britain, the social class of independent landowning small farmers, or a volunteer cavalry force recruited from them.'
        },
        {
          matchType: 'starts',
          answer: 'yesteryear',
          aliases: [],
          clue: 'A poetic noun coined in the nineteenth century to denote bygone times viewed with nostalgia, translating François Villon’s lament for snows of the past.'
        },
        {
          matchType: 'starts',
          answer: 'ylem',
          aliases: [],
          clue: 'In Big Bang cosmology, the hypothetical primordial matter from which all atomic nuclei and chemical elements originated.'
        },
        {
          matchType: 'starts',
          answer: 'ylide',
          aliases: [],
          clue: 'In organic chemistry, a neutral dipolar compound having a negatively charged carbon atom directly bonded to a positively charged heteroatom.'
        },
        {
          matchType: 'starts',
          answer: 'yogacara',
          aliases: ['yogachara'],
          clue: 'A major classical school of Mahayana Buddhist philosophy teaching that all experienced phenomena arise solely within consciousness.'
        },
        {
          matchType: 'starts',
          answer: 'yohimbine',
          aliases: [],
          clue: 'A bitter indole alkaloid isolated from the bark of an African tree, used in pharmacology as an adrenergic receptor antagonist.'
        },
        {
          matchType: 'starts',
          answer: 'yojana',
          aliases: [],
          clue: 'An ancient Indian unit of linear distance cited in Sanskrit astronomy and epic poetry, roughly equivalent to twelve to fifteen kilometers.'
        },
        {
          matchType: 'starts',
          answer: 'yoni',
          aliases: [],
          clue: 'In Hindu iconography and philosophy, the stylized emblem of the feminine creative principle and Shakti, traditionally paired with the lingam.'
        },
        {
          matchType: 'starts',
          answer: 'yore',
          aliases: [],
          clue: 'A literary noun signifying a distant former era or times long past.'
        },
        {
          matchType: 'starts',
          answer: 'yttrium',
          aliases: [],
          clue: 'A silvery-metallic transition element with atomic number 39, discovered in Swedish ore and widely used in laser crystals and phosphors.'
        },
        {
          matchType: 'starts',
          answer: 'yuga',
          aliases: [],
          clue: 'In Hindu cosmology, one of the four vast recurring epochs of world history, culminating in the age of strife.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zaibatsu',
          aliases: [],
          clue: 'A powerful pre-war Japanese family-controlled industrial and banking conglomerate that dominated the imperial economy.'
        },
        {
          matchType: 'starts',
          answer: 'zany',
          aliases: [],
          clue: 'A stock comic servant and buffoon in traditional Italian commedia dell’arte, from which the modern word for eccentric comedy derives.'
        },
        {
          matchType: 'starts',
          answer: 'zarzuela',
          aliases: [],
          clue: 'A traditional Spanish lyric-dramatic theatrical genre alternating spoken dialogue with operatic singing and folk dance.'
        },
        {
          matchType: 'starts',
          answer: 'zealot',
          aliases: [],
          clue: 'A member of a militant first-century Jewish sect opposing Roman rule in Judea, or any uncompromising fanatic.'
        },
        {
          matchType: 'starts',
          answer: 'zeitgeist',
          aliases: [],
          clue: 'The defining intellectual, moral, and cultural climate characteristic of a particular historical era.'
        },
        {
          matchType: 'starts',
          answer: 'zellige',
          aliases: ['zellij'],
          clue: 'Intricate Moroccan geometric mosaic tilework assembled from hand-chiseled pieces of glazed terracotta.'
        },
        {
          matchType: 'starts',
          answer: 'zemstvo',
          aliases: [],
          clue: 'An elected provincial assembly of local self-government established in imperial Russia under Tsar Alexander the Second in 1864.'
        },
        {
          matchType: 'starts',
          answer: 'zenana',
          aliases: [],
          clue: 'In traditional South Asian domestic architecture, the secluded inner apartments of a household reserved exclusively for women.'
        },
        {
          matchType: 'starts',
          answer: 'zephyr',
          aliases: [],
          clue: 'A soft, gentle breeze from the west, named after the ancient Greek personification of the west wind.'
        },
        {
          matchType: 'starts',
          answer: 'zeugma',
          aliases: [],
          clue: 'A rhetorical figure in which a single verb or adjective governs two nouns simultaneously in different literal and figurative senses.'
        },
        {
          matchType: 'starts',
          answer: 'ziggurat',
          aliases: [],
          clue: 'A monumental terraced temple tower built of sun-dried mudbrick in ancient Mesopotamia, rising in receding rectangular tiers.'
        },
        {
          matchType: 'starts',
          answer: 'zirconium',
          aliases: [],
          clue: 'A lustrous, corrosion-resistant transition metal with atomic number 40, valued in nuclear reactor fuel cladding and ceramics.'
        },
        {
          matchType: 'starts',
          answer: 'zither',
          aliases: [],
          clue: 'A flat-bodied stringed musical instrument plucked with fingers or a plectrum while resting horizontally across a table or lap.'
        },
        {
          matchType: 'starts',
          answer: 'zoetrope',
          aliases: [],
          clue: 'A nineteenth-century optical toy consisting of a slotted spinning drum that produces the illusion of continuous motion from sequential drawings.'
        },
        {
          matchType: 'starts',
          answer: 'zoolatry',
          aliases: [],
          clue: 'In anthropology and comparative religion, the ritual worship or veneration of animals as sacred beings.'
        },
        {
          matchType: 'starts',
          answer: 'zoonosis',
          aliases: [],
          clue: 'An infectious disease naturally transmitted from vertebrate animals to human beings, such as rabies or anthrax.'
        },
        {
          matchType: 'starts',
          answer: 'zoophyte',
          aliases: [],
          clue: 'An older biological term for a marine invertebrate animal that outwardly resembles a plant, such as a coral polyp or sea anemone.'
        },
        {
          matchType: 'starts',
          answer: 'zoroastrianism',
          aliases: [],
          clue: 'An ancient Persian dualistic religion founded by the prophet Zarathustra, centered on the cosmic struggle between truth and falsehood.'
        },
        {
          matchType: 'starts',
          answer: 'zugzwang',
          aliases: [],
          clue: 'In chess and game theory, a German term for a predicament in which a player is compelled to move although every legal option worsens their position.'
        },
        {
          matchType: 'starts',
          answer: 'zwitterion',
          aliases: [],
          clue: 'In chemistry, an electrically neutral molecule carrying both a positive and a negative formal charge on different constituent atoms.'
        },
        {
          matchType: 'starts',
          answer: 'zymurgy',
          aliases: [],
          clue: 'The branch of applied chemistry devoted to the study and practical processes of fermentation, as in brewing and winemaking.'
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
