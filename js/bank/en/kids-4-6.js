(function (global) {
  'use strict';

  const BANK_DATA = {
    '4-6': {
      A: [
        {
          matchType: 'starts',
          answer: 'apple',
          aliases: ['apples'],
          clue: 'A crisp round fruit that can be red, green, or yellow and grows on trees.'
        },
        {
          matchType: 'starts',
          answer: 'ant',
          aliases: ['ants'],
          clue: 'A tiny busy insect that marches in a long line carrying crumbs back to its hill.'
        },
        {
          matchType: 'starts',
          answer: 'airplane',
          aliases: ['aeroplane', 'plane', 'airplanes', 'aeroplanes'],
          clue: 'A big flying machine with wings that carries travelers high above the clouds.'
        },
        {
          matchType: 'starts',
          answer: 'alligator',
          aliases: ['alligators', 'gator'],
          clue: 'A big green scaly swamp reptile with a wide snout and lots of sharp teeth.'
        },
        {
          matchType: 'starts',
          answer: 'arm',
          aliases: ['arms'],
          clue: 'The long body part between your shoulder and your hand that helps you wave and hug.'
        },
        {
          matchType: 'starts',
          answer: 'acorn',
          aliases: ['acorns'],
          clue: 'A little brown nut wearing a bumpy cap that drops from oak trees for squirrels to eat.'
        },
        {
          matchType: 'starts',
          answer: 'astronaut',
          aliases: ['astronauts'],
          clue: 'A brave space explorer who wears a white suit and helmet and rides in a rocket ship.'
        },
        {
          matchType: 'starts',
          answer: 'ambulance',
          aliases: ['ambulances'],
          clue: 'A flashing emergency van with a loud siren that rushes sick or hurt people to the hospital.'
        },
        {
          matchType: 'starts',
          answer: 'apron',
          aliases: ['aprons'],
          clue: 'A cloth cover you tie over your clothes to keep flour or paint off your shirt.'
        },
        {
          matchType: 'starts',
          answer: 'avocado',
          aliases: ['avocados'],
          clue: 'A smooth creamy green fruit with one big round pit right in the middle.'
        },
        {
          matchType: 'starts',
          answer: 'anchor',
          aliases: ['anchors'],
          clue: 'A heavy metal hook dropped on a chain into the sea to keep a ship from drifting away.'
        },
        {
          matchType: 'starts',
          answer: 'angel',
          aliases: ['angels'],
          clue: 'A gentle storybook figure with fluffy white wings and a glowing golden halo.'
        },
        {
          matchType: 'starts',
          answer: 'ankle',
          aliases: ['ankles'],
          clue: 'The bendy joint right between your lower leg and your foot.'
        },
        {
          matchType: 'starts',
          answer: 'arrow',
          aliases: ['arrows'],
          clue: 'A pointy sign that shows which way to go, or a wooden stick shot from a bow.'
        },
        {
          matchType: 'starts',
          answer: 'alphabet',
          aliases: ['abcs', 'abc'],
          clue: 'The whole set of twenty-six letters from A to Z that we use to read and write.'
        },
        {
          matchType: 'starts',
          answer: 'ape',
          aliases: ['apes'],
          clue: 'A big smart furry jungle animal like a gorilla or chimpanzee that has no tail.'
        },
        {
          matchType: 'starts',
          answer: 'art',
          aliases: ['artwork'],
          clue: 'Fun creative work you make by drawing, painting, or shaping clay.'
        },
        {
          matchType: 'starts',
          answer: 'aunt',
          aliases: ['aunts', 'auntie', 'aunty'],
          clue: 'Your mom or dad\'s sister who is part of your loving family.'
        },
        {
          matchType: 'starts',
          answer: 'autumn',
          aliases: ['fall'],
          clue: 'The cool crisp season after summer when tree leaves turn orange and drift to the ground.'
        },
        {
          matchType: 'starts',
          answer: 'almond',
          aliases: ['almonds'],
          clue: 'A crunchy oval tan nut that grows inside a shell and is yummy in snacks.'
        },
        {
          matchType: 'starts',
          answer: 'alarm',
          aliases: ['alarm clock', 'alarms'],
          clue: 'A ringing bell or loud beeper that wakes you up in the morning or warns you of danger.'
        }
      ],
      B: [
        {
          matchType: 'starts',
          answer: 'ball',
          aliases: ['balls'],
          clue: 'A round bouncy toy you can throw, catch, kick, or roll across the floor.'
        },
        {
          matchType: 'starts',
          answer: 'banana',
          aliases: ['bananas'],
          clue: 'A curved sweet fruit with a bright yellow peel that monkeys love to eat.'
        },
        {
          matchType: 'starts',
          answer: 'bear',
          aliases: ['bears'],
          clue: 'A big furry forest animal that loves sweet berries, honey, and long winter naps.'
        },
        {
          matchType: 'starts',
          answer: 'bed',
          aliases: ['beds'],
          clue: 'The cozy piece of furniture with a soft mattress and pillows where you sleep at night.'
        },
        {
          matchType: 'starts',
          answer: 'bee',
          aliases: ['bees', 'honeybee'],
          clue: 'A small yellow-and-black striped insect that visits flowers and makes sweet honey.'
        },
        {
          matchType: 'starts',
          answer: 'bird',
          aliases: ['birds', 'birdie'],
          clue: 'A feathered animal with wings and a beak that chirps and builds nests in trees.'
        },
        {
          matchType: 'starts',
          answer: 'boat',
          aliases: ['boats'],
          clue: 'A floating ride that glides over lakes, rivers, or the ocean to carry people across water.'
        },
        {
          matchType: 'starts',
          answer: 'book',
          aliases: ['books'],
          clue: 'A stack of printed pages inside a cover full of wonderful stories and pictures to read.'
        },
        {
          matchType: 'starts',
          answer: 'bus',
          aliases: ['buses', 'school bus'],
          clue: 'A huge vehicle with rows of seats that picks up children and drives them to school.'
        },
        {
          matchType: 'starts',
          answer: 'butterfly',
          aliases: ['butterflies'],
          clue: 'A gentle flying insect with big colorful wings that starts its life as a caterpillar.'
        },
        {
          matchType: 'starts',
          answer: 'baby',
          aliases: ['babies'],
          clue: 'A tiny brand-new child who sleeps in a crib and drinks warm milk from a bottle.'
        },
        {
          matchType: 'starts',
          answer: 'balloon',
          aliases: ['balloons'],
          clue: 'A stretchy colorful party toy you blow full of air so it floats and bounces.'
        },
        {
          matchType: 'starts',
          answer: 'bread',
          aliases: ['loaf'],
          clue: 'A soft baked food sliced up to make warm toast and yummy sandwiches.'
        },
        {
          matchType: 'starts',
          answer: 'bike',
          aliases: ['bicycle', 'bikes', 'bicycles'],
          clue: 'A two-wheeled ride with pedals and handlebars that you steer down the sidewalk.'
        },
        {
          matchType: 'starts',
          answer: 'boots',
          aliases: ['boot', 'rain boots', 'wellies'],
          clue: 'Tall sturdy shoes that keep your feet dry in rain puddles or warm in deep snow.'
        },
        {
          matchType: 'starts',
          answer: 'blanket',
          aliases: ['blankets', 'blankie'],
          clue: 'A warm soft cloth cover you pull up over yourself in bed or on the couch.'
        },
        {
          matchType: 'starts',
          answer: 'brush',
          aliases: ['brushes', 'hairbrush', 'paintbrush'],
          clue: 'A handy tool with soft bristles used to smooth tangled hair or spread colorful paint.'
        },
        {
          matchType: 'starts',
          answer: 'bucket',
          aliases: ['buckets', 'pail'],
          clue: 'A round container with a handle used to carry water or build big sand castles.'
        },
        {
          matchType: 'starts',
          answer: 'bubble',
          aliases: ['bubbles'],
          clue: 'A shiny floating soap sphere you blow through a plastic wand that pops when touched.'
        },
        {
          matchType: 'starts',
          answer: 'bridge',
          aliases: ['bridges'],
          clue: 'A sturdy path or road built high across a river so cars and people can cross safely.'
        },
        {
          matchType: 'starts',
          answer: 'bell',
          aliases: ['bells'],
          clue: 'A hollow metal cup with a tiny clapper inside that rings out loud when you shake it.'
        }
      ],
      C: [
        {
          matchType: 'starts',
          answer: 'cat',
          aliases: ['cats', 'kitty'],
          clue: 'A soft furry house pet with whiskers that purrs happily and says meow.'
        },
        {
          matchType: 'starts',
          answer: 'car',
          aliases: ['cars'],
          clue: 'A family vehicle with four wheels and a steering wheel that drives along roads.'
        },
        {
          matchType: 'starts',
          answer: 'cake',
          aliases: ['cakes', 'birthday cake'],
          clue: 'A sweet frosted dessert topped with glowing candles to blow out on your birthday.'
        },
        {
          matchType: 'starts',
          answer: 'cow',
          aliases: ['cows'],
          clue: 'A big spotted farm animal that munches grass, says moo, and gives us fresh milk.'
        },
        {
          matchType: 'starts',
          answer: 'cup',
          aliases: ['cups', 'mug'],
          clue: 'A small round container you hold in your hands to drink water, juice, or milk.'
        },
        {
          matchType: 'starts',
          answer: 'cloud',
          aliases: ['clouds'],
          clue: 'A big fluffy white puff floating high up in the blue sky that can bring rain.'
        },
        {
          matchType: 'starts',
          answer: 'chair',
          aliases: ['chairs'],
          clue: 'A piece of furniture with legs and a back that you sit on at the kitchen table.'
        },
        {
          matchType: 'starts',
          answer: 'cookie',
          aliases: ['cookies', 'biscuit', 'biscuits'],
          clue: 'A sweet round baked treat often dotted with yummy chocolate chips.'
        },
        {
          matchType: 'starts',
          answer: 'crayon',
          aliases: ['crayons'],
          clue: 'A colorful stick of drawing wax wrapped in paper that kids use in coloring books.'
        },
        {
          matchType: 'starts',
          answer: 'clock',
          aliases: ['clocks'],
          clue: 'A round wall or table machine with numbers and moving hands that tells the time.'
        },
        {
          matchType: 'starts',
          answer: 'carrot',
          aliases: ['carrots'],
          clue: 'A crunchy long orange vegetable that grows underground and bunnies love to nibble.'
        },
        {
          matchType: 'starts',
          answer: 'crown',
          aliases: ['crowns'],
          clue: 'A shiny golden headpiece studded with sparkly jewels worn by kings and queens.'
        },
        {
          matchType: 'starts',
          answer: 'cheese',
          aliases: [],
          clue: 'A yummy yellow or white food made from milk that melts on sandwiches and macaroni.'
        },
        {
          matchType: 'starts',
          answer: 'chicken',
          aliases: ['chickens', 'hen'],
          clue: 'A feathery farm bird that clucks around the barnyard and lays eggs in a nest.'
        },
        {
          matchType: 'starts',
          answer: 'castle',
          aliases: ['castles'],
          clue: 'A giant stone palace with tall towers where storybook princes and princesses live.'
        },
        {
          matchType: 'starts',
          answer: 'clown',
          aliases: ['clowns'],
          clue: 'A funny circus performer with a bright red nose and big floppy shoes who makes kids laugh.'
        },
        {
          matchType: 'starts',
          answer: 'candle',
          aliases: ['candles'],
          clue: 'A stick of wax with a string wick on top that glows with a warm little flame.'
        },
        {
          matchType: 'starts',
          answer: 'corn',
          aliases: ['sweet corn', 'corn on the cob'],
          clue: 'Sweet yellow kernels growing in tidy rows on a cob that taste delicious with butter.'
        },
        {
          matchType: 'starts',
          answer: 'caterpillar',
          aliases: ['caterpillars'],
          clue: 'A tiny wiggly bug with lots of little legs that munches leaves and turns into a butterfly.'
        },
        {
          matchType: 'starts',
          answer: 'crab',
          aliases: ['crabs'],
          clue: 'A red seaside creature with a hard shell and two pinching claws that walks sideways on sand.'
        },
        {
          matchType: 'starts',
          answer: 'camel',
          aliases: ['camels'],
          clue: 'A tall desert animal with one or two big humps on its back that can walk far without drinking.'
        }
      ],
      D: [
        {
          matchType: 'starts',
          answer: 'dog',
          aliases: ['dogs', 'doggy', 'doggie'],
          clue: 'A friendly furry pet that wags its tail, loves belly rubs, and barks woof.'
        },
        {
          matchType: 'starts',
          answer: 'duck',
          aliases: ['ducks', 'ducky'],
          clue: 'A webbed-foot pond bird with a flat orange bill that paddles in water and quacks.'
        },
        {
          matchType: 'starts',
          answer: 'door',
          aliases: ['doors'],
          clue: 'A big flat panel with a knob or handle that swings open so you can enter a room.'
        },
        {
          matchType: 'starts',
          answer: 'drum',
          aliases: ['drums'],
          clue: 'A round musical instrument you tap with sticks or hands to make a loud booming beat.'
        },
        {
          matchType: 'starts',
          answer: 'dinosaur',
          aliases: ['dinosaurs', 'dino'],
          clue: 'A giant reptile that roamed the planet long, long ago before people lived here.'
        },
        {
          matchType: 'starts',
          answer: 'doll',
          aliases: ['dolls', 'dolly'],
          clue: 'A toy shaped like a little person or baby that children dress up and rock to sleep.'
        },
        {
          matchType: 'starts',
          answer: 'dolphin',
          aliases: ['dolphins'],
          clue: 'A smart playful gray sea animal that leaps out of ocean waves and clicks happily.'
        },
        {
          matchType: 'starts',
          answer: 'dad',
          aliases: ['daddy', 'papa'],
          clue: 'The loving grown-up man in your family who is your parent alongside your mom.'
        },
        {
          matchType: 'starts',
          answer: 'donut',
          aliases: ['doughnut', 'donuts', 'doughnuts'],
          clue: 'A sweet ring-shaped bakery treat with a hole in the middle and colorful sprinkles on top.'
        },
        {
          matchType: 'starts',
          answer: 'dragon',
          aliases: ['dragons'],
          clue: 'A big magical storybook lizard with huge wings that breathes fiery sparks.'
        },
        {
          matchType: 'starts',
          answer: 'dress',
          aliases: ['dresses'],
          clue: 'A pretty one-piece outfit with a top and a twirly skirt.'
        },
        {
          matchType: 'starts',
          answer: 'deer',
          aliases: ['fawn'],
          clue: 'A gentle brown forest animal with skinny legs and big branching antlers.'
        },
        {
          matchType: 'starts',
          answer: 'desk',
          aliases: ['desks'],
          clue: 'A sturdy table with drawers where you sit to draw, color, or do schoolwork.'
        },
        {
          matchType: 'starts',
          answer: 'doctor',
          aliases: ['doctors', 'doc'],
          clue: 'A kind medical helper with a stethoscope who listens to your heartbeat and helps you feel well.'
        },
        {
          matchType: 'starts',
          answer: 'dirt',
          aliases: ['soil'],
          clue: 'The brown powdery ground outdoors where worms wriggle and flowers grow roots.'
        },
        {
          matchType: 'starts',
          answer: 'daisy',
          aliases: ['daisies'],
          clue: 'A cheerful little flower with crisp white petals all around a sunny yellow center.'
        },
        {
          matchType: 'starts',
          answer: 'dance',
          aliases: ['dancing', 'dances'],
          clue: 'Moving, twirling, and hopping happily to your favorite music.'
        },
        {
          matchType: 'starts',
          answer: 'diaper',
          aliases: ['diapers', 'nappy', 'nappies'],
          clue: 'A soft folded pad that tiny babies wear before they learn to use the potty.'
        },
        {
          matchType: 'starts',
          answer: 'donkey',
          aliases: ['donkeys'],
          clue: 'A sturdy gray farm animal with very long ears that looks like a small horse and says hee-haw.'
        },
        {
          matchType: 'starts',
          answer: 'dice',
          aliases: ['die'],
          clue: 'Little cubes dotted with numbers one through six that you shake and roll in board games.'
        },
        {
          matchType: 'starts',
          answer: 'diamond',
          aliases: ['diamonds'],
          clue: 'A sparkling jewel, or a four-sided shape standing on its pointy tip like a kite.'
        }
      ],
      E: [
        {
          matchType: 'starts',
          answer: 'elephant',
          aliases: ['elephants'],
          clue: 'A huge gray animal with giant floppy ears and a long trunk it uses like a hand.'
        },
        {
          matchType: 'starts',
          answer: 'egg',
          aliases: ['eggs'],
          clue: 'A smooth oval shell laid by a hen that you crack open to cook breakfast.'
        },
        {
          matchType: 'starts',
          answer: 'ear',
          aliases: ['ears'],
          clue: 'The body part on each side of your head that lets you listen to music and voices.'
        },
        {
          matchType: 'starts',
          answer: 'eye',
          aliases: ['eyes'],
          clue: 'The round part on your face that blinks and lets you see colors and shapes.'
        },
        {
          matchType: 'starts',
          answer: 'elbow',
          aliases: ['elbows'],
          clue: 'The pointy bend right in the middle of your arm.'
        },
        {
          matchType: 'starts',
          answer: 'eagle',
          aliases: ['eagles'],
          clue: 'A big strong wild bird with sharp sight and wide wings that soars high above mountains.'
        },
        {
          matchType: 'starts',
          answer: 'earth',
          aliases: ['planet earth'],
          clue: 'The big blue-and-green round planet covered in oceans and land where we all live.'
        },
        {
          matchType: 'starts',
          answer: 'elevator',
          aliases: ['elevators', 'lift'],
          clue: 'A little room with buttons inside tall buildings that carries people up and down between floors.'
        },
        {
          matchType: 'starts',
          answer: 'eraser',
          aliases: ['erasers', 'rubber'],
          clue: 'The soft pink or white tip on the end of a pencil that rubs away drawing mistakes.'
        },
        {
          matchType: 'starts',
          answer: 'envelope',
          aliases: ['envelopes'],
          clue: 'A folded paper pocket you seal shut to mail a letter or birthday card.'
        },
        {
          matchType: 'starts',
          answer: 'elf',
          aliases: ['elves'],
          clue: 'A tiny cheerful storybook helper with pointy ears who builds toys in Santa\'s workshop.'
        },
        {
          matchType: 'starts',
          answer: 'engine',
          aliases: ['engines'],
          clue: 'The powerful machine inside a car or train that roars and makes the wheels turn.'
        },
        {
          matchType: 'starts',
          answer: 'empty',
          aliases: [],
          clue: 'Having nothing left inside at all, like a cookie jar after every treat is gone.'
        },
        {
          matchType: 'starts',
          answer: 'eight',
          aliases: ['8'],
          clue: 'The number that comes right after seven, and how many legs a spider or octopus has.'
        },
        {
          matchType: 'starts',
          answer: 'eat',
          aliases: ['eating', 'eats'],
          clue: 'Chewing and swallowing yummy food when your tummy feels hungry.'
        },
        {
          matchType: 'starts',
          answer: 'eggplant',
          aliases: ['eggplants', 'aubergine'],
          clue: 'A shiny dark-purple smooth vegetable shaped a bit like a big pear.'
        },
        {
          matchType: 'starts',
          answer: 'escalator',
          aliases: ['escalators'],
          clue: 'A moving staircase at the mall or airport that glides you smoothly up or down.'
        },
        {
          matchType: 'starts',
          answer: 'eel',
          aliases: ['eels'],
          clue: 'A long slippery ocean fish that looks a lot like an underwater snake.'
        },
        {
          matchType: 'starts',
          answer: 'emu',
          aliases: ['emus'],
          clue: 'A very tall feathery bird from Australia that cannot fly, though it runs super fast.'
        },
        {
          matchType: 'starts',
          answer: 'evening',
          aliases: [],
          clue: 'The calm part of the day after dinner when the sun sets and bedtime gets close.'
        },
        {
          matchType: 'starts',
          answer: 'eleven',
          aliases: ['11'],
          clue: 'The counting number that comes right after ten.'
        }
      ],
      F: [
        {
          matchType: 'starts',
          answer: 'fish',
          aliases: ['fishes'],
          clue: 'A scaly animal with fins and a tail that breathes and swims underwater.'
        },
        {
          matchType: 'starts',
          answer: 'frog',
          aliases: ['frogs'],
          clue: 'A bouncy green pond animal with long back legs that hops on lily pads and says ribbit.'
        },
        {
          matchType: 'starts',
          answer: 'flower',
          aliases: ['flowers'],
          clue: 'A colorful sweet-smelling blossom with petals that grows in gardens and meadows.'
        },
        {
          matchType: 'starts',
          answer: 'fire',
          aliases: ['flames', 'campfire'],
          clue: 'The bright hot orange glow you roast marshmallows over at a campsite.'
        },
        {
          matchType: 'starts',
          answer: 'foot',
          aliases: ['feet'],
          clue: 'The bottom part of your leg with five toes that slips inside your sock and shoe.'
        },
        {
          matchType: 'starts',
          answer: 'fork',
          aliases: ['forks'],
          clue: 'A table tool with pointy prongs you use to pick up pasta, veggies, or fruit.'
        },
        {
          matchType: 'starts',
          answer: 'feather',
          aliases: ['feathers'],
          clue: 'A super soft light plume that covers a bird\'s wings and body.'
        },
        {
          matchType: 'starts',
          answer: 'flag',
          aliases: ['flags'],
          clue: 'A colorful piece of cloth flying from a tall pole to show a country, team, or pirate ship.'
        },
        {
          matchType: 'starts',
          answer: 'fan',
          aliases: ['fans'],
          clue: 'A spinning machine with blades that blows a cool breeze on a hot summer day.'
        },
        {
          matchType: 'starts',
          answer: 'farm',
          aliases: ['farms'],
          clue: 'A big sunny place in the country with a red barn, tractors, cows, and crops.'
        },
        {
          matchType: 'starts',
          answer: 'finger',
          aliases: ['fingers'],
          clue: 'One of the five bendy parts on your hand that help you point, count, and grab.'
        },
        {
          matchType: 'starts',
          answer: 'family',
          aliases: ['families'],
          clue: 'The loving group of people who live together and care for one another, like parents and kids.'
        },
        {
          matchType: 'starts',
          answer: 'friend',
          aliases: ['friends', 'buddy', 'pal'],
          clue: 'Someone you love playing with, sharing toys with, and laughing alongside.'
        },
        {
          matchType: 'starts',
          answer: 'flamingo',
          aliases: ['flamingos', 'flamingoes'],
          clue: 'A tall bright pink water bird that loves balancing on one skinny leg.'
        },
        {
          matchType: 'starts',
          answer: 'five',
          aliases: ['5'],
          clue: 'The number of fingers on one hand, sitting right between four and six.'
        },
        {
          matchType: 'starts',
          answer: 'four',
          aliases: ['4'],
          clue: 'The number of wheels on a regular car and legs on a puppy, right after three.'
        },
        {
          matchType: 'starts',
          answer: 'fairy',
          aliases: ['fairies'],
          clue: 'A tiny magical storybook girl with shiny wings who sprinkles sparkly dust.'
        },
        {
          matchType: 'starts',
          answer: 'fence',
          aliases: ['fences'],
          clue: 'A wooden or metal wall built around a yard or pasture to keep pets safe inside.'
        },
        {
          matchType: 'starts',
          answer: 'flashlight',
          aliases: ['flashlights', 'torch'],
          clue: 'A small handheld tube with a button that shines a bright beam in the dark.'
        },
        {
          matchType: 'starts',
          answer: 'forest',
          aliases: ['woods', 'forests'],
          clue: 'A huge wild area packed with tall leafy trees where deer, owls, and squirrels live.'
        },
        {
          matchType: 'starts',
          answer: 'fries',
          aliases: ['french fries', 'chips'],
          clue: 'Crispy golden potato strips that kids love dipping into red ketchup.'
        }
      ],
      G: [
        {
          matchType: 'starts',
          answer: 'giraffe',
          aliases: ['giraffes'],
          clue: 'A super tall spotted African animal with the longest neck in the world to nibble treetops.'
        },
        {
          matchType: 'starts',
          answer: 'grape',
          aliases: ['grapes'],
          clue: 'A tiny sweet purple or green fruit that grows together in a big bunch on a vine.'
        },
        {
          matchType: 'starts',
          answer: 'grass',
          aliases: [],
          clue: 'The soft green carpet of tiny blades growing all over parks, lawns, and soccer fields.'
        },
        {
          matchType: 'starts',
          answer: 'goat',
          aliases: ['goats'],
          clue: 'A playful farm animal with a little chin beard and horns that loves climbing rocks.'
        },
        {
          matchType: 'starts',
          answer: 'guitar',
          aliases: ['guitars'],
          clue: 'A wooden musical instrument with six strings that you strum with your fingers.'
        },
        {
          matchType: 'starts',
          answer: 'glasses',
          aliases: ['eyeglasses', 'spectacles'],
          clue: 'Two clear lenses in a frame that rest on your nose to help you see clearly.'
        },
        {
          matchType: 'starts',
          answer: 'glove',
          aliases: ['gloves'],
          clue: 'A cozy hand covering with a separate little pocket for every single finger.'
        },
        {
          matchType: 'starts',
          answer: 'green',
          aliases: [],
          clue: 'The bright nature color of fresh tree leaves, frogs, and crisp peas.'
        },
        {
          matchType: 'starts',
          answer: 'ghost',
          aliases: ['ghosts'],
          clue: 'A silly floaty white Halloween spook that loves to shout boo.'
        },
        {
          matchType: 'starts',
          answer: 'garden',
          aliases: ['gardens'],
          clue: 'A sunny outdoor patch where people plant seeds to grow bright blooms and crunchy veggies.'
        },
        {
          matchType: 'starts',
          answer: 'gorilla',
          aliases: ['gorillas'],
          clue: 'A giant strong black ape that lives in the rainforest and thumps its chest.'
        },
        {
          matchType: 'starts',
          answer: 'glue',
          aliases: ['glue stick'],
          clue: 'Sticky white liquid or a twist-up tube you use to attach paper shapes during craft time.'
        },
        {
          matchType: 'starts',
          answer: 'gift',
          aliases: ['gifts', 'present', 'presents'],
          clue: 'A special surprise wrapped in colorful paper and a bow for someone\'s birthday.'
        },
        {
          matchType: 'starts',
          answer: 'goose',
          aliases: ['geese'],
          clue: 'A big long-necked water bird that honks loudly and flies in a V shape across the sky.'
        },
        {
          matchType: 'starts',
          answer: 'goldfish',
          aliases: ['goldfishes'],
          clue: 'A tiny bright orange pet swimmer that glides happily around inside a clear glass bowl.'
        },
        {
          matchType: 'starts',
          answer: 'grandma',
          aliases: ['grandmother', 'granny', 'nana', 'grammy'],
          clue: 'The loving older woman in your family who is your mom\'s or dad\'s mother.'
        },
        {
          matchType: 'starts',
          answer: 'grandpa',
          aliases: ['grandfather', 'gramps', 'pop'],
          clue: 'The loving older man in your family who is your mom\'s or dad\'s father.'
        },
        {
          matchType: 'starts',
          answer: 'gate',
          aliases: ['gates'],
          clue: 'A swinging little door in a fence that opens so you can walk into a yard.'
        },
        {
          matchType: 'starts',
          answer: 'gum',
          aliases: ['bubblegum', 'chewing gum'],
          clue: 'A chewy sweet minty or fruity treat you can blow bubbles with, without swallowing it.'
        },
        {
          matchType: 'starts',
          answer: 'giant',
          aliases: ['giants'],
          clue: 'An enormous storybook person as tall as a house who takes booming footsteps.'
        },
        {
          matchType: 'starts',
          answer: 'game',
          aliases: ['games'],
          clue: 'A fun activity with rules, cards, or a board that you play with family and friends.'
        }
      ],
      H: [
        {
          matchType: 'starts',
          answer: 'hat',
          aliases: ['hats', 'cap'],
          clue: 'A comfy piece of clothing you put on top of your head to block the sun or stay warm.'
        },
        {
          matchType: 'starts',
          answer: 'horse',
          aliases: ['horses', 'pony'],
          clue: 'A big graceful four-legged animal with a flowing mane that gallops across fields.'
        },
        {
          matchType: 'starts',
          answer: 'house',
          aliases: ['houses', 'home'],
          clue: 'A cozy building with walls, windows, and a roof where a family lives together.'
        },
        {
          matchType: 'starts',
          answer: 'hand',
          aliases: ['hands'],
          clue: 'The end of your arm with four fingers and a thumb that helps you wave, draw, and clap.'
        },
        {
          matchType: 'starts',
          answer: 'heart',
          aliases: ['hearts'],
          clue: 'A curvy red love shape, and also the busy organ beating thump-thump inside your chest.'
        },
        {
          matchType: 'starts',
          answer: 'hippo',
          aliases: ['hippopotamus', 'hippos'],
          clue: 'A huge round gray river animal from Africa with a giant wide yawning mouth.'
        },
        {
          matchType: 'starts',
          answer: 'honey',
          aliases: [],
          clue: 'Golden sticky sweet syrup made by busy bees that tastes yummy drizzled on toast.'
        },
        {
          matchType: 'starts',
          answer: 'hammer',
          aliases: ['hammers'],
          clue: 'A heavy building tool with a handle used to pound nails into wooden boards.'
        },
        {
          matchType: 'starts',
          answer: 'hair',
          aliases: [],
          clue: 'The soft strands growing on top of your head that you wash, brush, and sometimes braid.'
        },
        {
          matchType: 'starts',
          answer: 'happy',
          aliases: ['glad', 'cheerful'],
          clue: 'The bright smiling feeling inside when you laugh, play, or get a big warm hug.'
        },
        {
          matchType: 'starts',
          answer: 'helicopter',
          aliases: ['helicopters', 'chopper'],
          clue: 'A flying machine with big spinning blades right on top that can hover in midair.'
        },
        {
          matchType: 'starts',
          answer: 'hamburger',
          aliases: ['burger', 'hamburgers', 'burgers'],
          clue: 'A juicy grilled patty tucked inside a soft round bun with lettuce and melted cheese.'
        },
        {
          matchType: 'starts',
          answer: 'hedgehog',
          aliases: ['hedgehogs'],
          clue: 'An adorable tiny animal covered in spiky quills that curls into a prickly ball.'
        },
        {
          matchType: 'starts',
          answer: 'hug',
          aliases: ['hugs', 'cuddle'],
          clue: 'Wrapping both arms tightly around someone you love to make them feel safe and warm.'
        },
        {
          matchType: 'starts',
          answer: 'hill',
          aliases: ['hills'],
          clue: 'A big grassy bump of land smaller than a mountain that is super fun to roll or sled down.'
        },
        {
          matchType: 'starts',
          answer: 'hose',
          aliases: ['hoses', 'garden hose'],
          clue: 'A long bendy rubber tube that sprays water on flowers or fills up a kiddie pool.'
        },
        {
          matchType: 'starts',
          answer: 'horn',
          aliases: ['horns'],
          clue: 'The loud honker on a car steering wheel, or the pointy curve growing on a bull.'
        },
        {
          matchType: 'starts',
          answer: 'hamster',
          aliases: ['hamsters'],
          clue: 'A tiny chubby furry pet that stuffs seeds in its cheeks and runs on a spinning wheel.'
        },
        {
          matchType: 'starts',
          answer: 'hot dog',
          aliases: ['hotdog', 'hot dogs', 'hotdogs'],
          clue: 'A warm long sausage tucked inside a soft split bun with mustard or ketchup.'
        },
        {
          matchType: 'starts',
          answer: 'hospital',
          aliases: ['hospitals'],
          clue: 'A big caring building full of doctors and nurses where people go to get healthy.'
        },
        {
          matchType: 'starts',
          answer: 'helmet',
          aliases: ['helmets'],
          clue: 'A hard protective shell strapped on your head to keep it safe while riding a bike.'
        }
      ],
      I: [
        {
          matchType: 'starts',
          answer: 'ice cream',
          aliases: ['icecream'],
          clue: 'A cold sweet frozen scoop served in a waffle cone or bowl that melts in the warm sun.'
        },
        {
          matchType: 'starts',
          answer: 'igloo',
          aliases: ['igloos'],
          clue: 'A round dome-shaped snow house built out of sturdy frozen blocks.'
        },
        {
          matchType: 'starts',
          answer: 'island',
          aliases: ['islands'],
          clue: 'A piece of sandy or green land completely surrounded by water on every single side.'
        },
        {
          matchType: 'starts',
          answer: 'insect',
          aliases: ['insects', 'bug', 'bugs'],
          clue: 'A tiny six-legged creature like an ant, beetle, or ladybug.'
        },
        {
          matchType: 'starts',
          answer: 'iguana',
          aliases: ['iguanas'],
          clue: 'A big bright green tropical lizard with tiny spikes running along its back.'
        },
        {
          matchType: 'starts',
          answer: 'icicle',
          aliases: ['icicles'],
          clue: 'A pointy sparkling spike of frozen water hanging down from a roof in winter.'
        },
        {
          matchType: 'starts',
          answer: 'iron',
          aliases: ['irons'],
          clue: 'A warm flat household tool grown-ups glide over shirts to smooth out wrinkles.'
        },
        {
          matchType: 'starts',
          answer: 'ink',
          aliases: [],
          clue: 'The colorful dark liquid inside pens and stamps that leaves marks on paper.'
        },
        {
          matchType: 'starts',
          answer: 'itch',
          aliases: ['itchy', 'itches'],
          clue: 'A tickly prickly feeling on your skin that makes you want to scratch it.'
        },
        {
          matchType: 'starts',
          answer: 'inside',
          aliases: ['indoors'],
          clue: 'Staying within the walls of a house or room, the opposite of being out in the yard.'
        },
        {
          matchType: 'starts',
          answer: 'idea',
          aliases: ['ideas'],
          clue: 'A bright new thought or clever plan that pops right into your mind.'
        },
        {
          matchType: 'starts',
          answer: 'inchworm',
          aliases: ['inch worm', 'inchworms'],
          clue: 'A tiny green wriggly caterpillar that humps its back up and stretches forward step by step.'
        },
        {
          matchType: 'starts',
          answer: 'invitation',
          aliases: ['invitations', 'invite'],
          clue: 'A cheerful card you send to friends asking them to come celebrate your birthday party.'
        },
        {
          matchType: 'starts',
          answer: 'ivy',
          aliases: [],
          clue: 'A glossy dark-green climbing vine that spreads across garden walls and tree trunks.'
        },
        {
          matchType: 'starts',
          answer: 'instrument',
          aliases: ['instruments', 'musical instrument'],
          clue: 'A fun music maker like a drum, piano, or flute that you play to create songs.'
        },
        {
          matchType: 'starts',
          answer: 'iceberg',
          aliases: ['icebergs'],
          clue: 'A giant floating mountain of frozen snow drifting through the freezing Arctic sea.'
        },
        {
          matchType: 'starts',
          answer: 'imagine',
          aliases: ['imagining'],
          clue: 'Making up magical stories, friendly monsters, and adventures right inside your own mind.'
        },
        {
          matchType: 'starts',
          answer: 'icing',
          aliases: ['frosting'],
          clue: 'The sweet fluffy sugary topping spread all over cupcakes and birthday cakes.'
        },
        {
          matchType: 'starts',
          answer: 'invisible',
          aliases: [],
          clue: 'So magical that something is right there in the room, yet nobody can see it at all.'
        },
        {
          matchType: 'starts',
          answer: 'inch',
          aliases: ['inches'],
          clue: 'A tiny measuring unit on a ruler about as wide as a grown-up\'s thumb.'
        },
        {
          matchType: 'starts',
          answer: 'ill',
          aliases: ['sick'],
          clue: 'Feeling poorly with a fever or tummy ache so you rest in bed until you get better.'
        }
      ],
      J: [
        {
          matchType: 'starts',
          answer: 'jump',
          aliases: ['jumps', 'jumping', 'leap'],
          clue: 'Pushing off the ground with both feet to spring high up into the air.'
        },
        {
          matchType: 'starts',
          answer: 'jacket',
          aliases: ['jackets', 'coat'],
          clue: 'A zip-up or button-up sleeved garment you wear over your shirt when it feels chilly.'
        },
        {
          matchType: 'starts',
          answer: 'jellyfish',
          aliases: ['jellyfishes'],
          clue: 'A squishy see-through ocean creature shaped like an umbrella with long wiggly tentacles.'
        },
        {
          matchType: 'starts',
          answer: 'juice',
          aliases: ['juices'],
          clue: 'A sweet refreshing drink squeezed from oranges, apples, or grapes.'
        },
        {
          matchType: 'starts',
          answer: 'jar',
          aliases: ['jars'],
          clue: 'A clear glass container with a twist-on lid that holds pickles, honey, or fireflies.'
        },
        {
          matchType: 'starts',
          answer: 'jam',
          aliases: ['jelly'],
          clue: 'A sweet fruity spread you put on warm toast alongside peanut butter.'
        },
        {
          matchType: 'starts',
          answer: 'jeans',
          aliases: ['blue jeans', 'denim'],
          clue: 'Sturdy blue pants with pockets that people wear almost every single day.'
        },
        {
          matchType: 'starts',
          answer: 'jet',
          aliases: ['jets', 'jet plane'],
          clue: 'A super-fast flying plane with roaring engines that leaves white trails across the sky.'
        },
        {
          matchType: 'starts',
          answer: 'jeep',
          aliases: ['jeeps'],
          clue: 'A bumpy-road car with big sturdy tires that loves driving over dirt trails and hills.'
        },
        {
          matchType: 'starts',
          answer: 'juggle',
          aliases: ['juggles', 'juggling'],
          clue: 'Tossing three colorful balls into the air and catching them over and over like a circus clown.'
        },
        {
          matchType: 'starts',
          answer: 'joke',
          aliases: ['jokes'],
          clue: 'A silly little story or riddle you tell to make everybody giggle.'
        },
        {
          matchType: 'starts',
          answer: 'jungle',
          aliases: ['jungles', 'rainforest'],
          clue: 'A thick warm forest full of tall trees, hanging vines, monkeys, and bright parrots.'
        },
        {
          matchType: 'starts',
          answer: 'jewel',
          aliases: ['jewels', 'gem'],
          clue: 'A shiny sparkling stone set into a royal crown or hidden inside a pirate chest.'
        },
        {
          matchType: 'starts',
          answer: 'jog',
          aliases: ['jogging', 'jogs'],
          clue: 'Running at a gentle, steady pace around the park for fun exercise.'
        },
        {
          matchType: 'starts',
          answer: 'jaguar',
          aliases: ['jaguars'],
          clue: 'A fast spotted wild cat from the rainforest that looks a lot like a leopard.'
        },
        {
          matchType: 'starts',
          answer: 'jellybean',
          aliases: ['jelly bean', 'jellybeans', 'jelly beans'],
          clue: 'A tiny colorful chewy candy shaped like a little seed, popular in springtime baskets.'
        },
        {
          matchType: 'starts',
          answer: 'jingle',
          aliases: ['jingles'],
          clue: 'The bright cheerful ringing sound little holiday bells make when you shake them.'
        },
        {
          matchType: 'starts',
          answer: 'joy',
          aliases: [],
          clue: 'A big warm glowing feeling of pure happiness right inside your heart.'
        },
        {
          matchType: 'starts',
          answer: 'jaw',
          aliases: ['jaws'],
          clue: 'The lower bony part of your face that moves up and down whenever you chew.'
        },
        {
          matchType: 'starts',
          answer: 'jolly',
          aliases: [],
          clue: 'Super cheerful, merry, and laughing a lot, just like Santa Claus.'
        },
        {
          matchType: 'starts',
          answer: 'january',
          aliases: [],
          clue: 'The very first cold winter month of a brand-new year.'
        }
      ],
      K: [
        {
          matchType: 'starts',
          answer: 'kangaroo',
          aliases: ['kangaroos'],
          clue: 'A hopping animal from Australia that carries its cozy baby inside a tummy pouch.'
        },
        {
          matchType: 'starts',
          answer: 'key',
          aliases: ['keys'],
          clue: 'A small metal piece you turn inside a lock to swing a door open.'
        },
        {
          matchType: 'starts',
          answer: 'kite',
          aliases: ['kites'],
          clue: 'A colorful diamond-shaped toy on a long string that flies high in the breeze.'
        },
        {
          matchType: 'starts',
          answer: 'king',
          aliases: ['kings'],
          clue: 'A royal ruler who wears a golden crown and sits on a throne in a castle.'
        },
        {
          matchType: 'starts',
          answer: 'kitten',
          aliases: ['kittens', 'kitty cat'],
          clue: 'A tiny baby cat with super soft fur that loves chasing balls of string.'
        },
        {
          matchType: 'starts',
          answer: 'koala',
          aliases: ['koalas', 'koala bear'],
          clue: 'A fuzzy gray animal from Australia that hugs tall trees and munches leaves.'
        },
        {
          matchType: 'starts',
          answer: 'kitchen',
          aliases: ['kitchens'],
          clue: 'The room in a house with a stove, sink, and fridge where meals are cooked.'
        },
        {
          matchType: 'starts',
          answer: 'knee',
          aliases: ['knees'],
          clue: 'The bendy middle part of your leg right between your upper leg and your shin.'
        },
        {
          matchType: 'starts',
          answer: 'kiss',
          aliases: ['kisses'],
          clue: 'A loving little smooch you press gently on someone\'s cheek or forehead.'
        },
        {
          matchType: 'starts',
          answer: 'kick',
          aliases: ['kicks', 'kicking'],
          clue: 'What you do with your foot to send a soccer ball flying across the grass.'
        },
        {
          matchType: 'starts',
          answer: 'ketchup',
          aliases: ['catsup', 'tomato sauce'],
          clue: 'A thick sweet bright red dipping sauce made from tomatoes that kids love with crispy potato strips.'
        },
        {
          matchType: 'starts',
          answer: 'kiwi',
          aliases: ['kiwis'],
          clue: 'A small fuzzy brown fruit that is bright green inside with tiny black seeds.'
        },
        {
          matchType: 'starts',
          answer: 'kid',
          aliases: ['kids'],
          clue: 'Another playful word for a young child, and also the name of a baby goat.'
        },
        {
          matchType: 'starts',
          answer: 'knock',
          aliases: ['knocks', 'knocking'],
          clue: 'Tapping your knuckles on a front door to let people know you are standing outside.'
        },
        {
          matchType: 'starts',
          answer: 'knot',
          aliases: ['knots'],
          clue: 'A tight twist you tie when fastening your shoelaces or a gift ribbon.'
        },
        {
          matchType: 'starts',
          answer: 'knife',
          aliases: ['knives', 'butter knife'],
          clue: 'A flat table tool with a handle used for spreading butter or slicing soft fruit.'
        },
        {
          matchType: 'starts',
          answer: 'kind',
          aliases: ['kindly'],
          clue: 'Being gentle, helpful, and caring toward your family, friends, and pets.'
        },
        {
          matchType: 'starts',
          answer: 'kettle',
          aliases: ['kettles', 'tea kettle'],
          clue: 'A pot with a spout and handle that whistles when water boils for hot cocoa or tea.'
        },
        {
          matchType: 'starts',
          answer: 'keyboard',
          aliases: ['keyboards'],
          clue: 'A row of letter buttons used for typing, or an electric piano you plug in to play tunes.'
        },
        {
          matchType: 'starts',
          answer: 'knight',
          aliases: ['knights'],
          clue: 'A brave storybook hero who wears shiny metal armor and rides a trusty horse.'
        },
        {
          matchType: 'starts',
          answer: 'kindergarten',
          aliases: [],
          clue: 'The fun school class five-year-old children go to right before first grade.'
        }
      ],
      L: [
        {
          matchType: 'starts',
          answer: 'lion',
          aliases: ['lions'],
          clue: 'A big golden wild cat with a fluffy mane around its head that lets out a mighty roar.'
        },
        {
          matchType: 'starts',
          answer: 'leaf',
          aliases: ['leaves'],
          clue: 'A flat green part growing on tree branches that turns orange and gold in autumn.'
        },
        {
          matchType: 'starts',
          answer: 'lemon',
          aliases: ['lemons'],
          clue: 'A bright yellow oval fruit that tastes super sour and makes refreshing summer drinks.'
        },
        {
          matchType: 'starts',
          answer: 'lamp',
          aliases: ['lamps'],
          clue: 'A bedside light with a shade that you switch on so you can see in the dark.'
        },
        {
          matchType: 'starts',
          answer: 'ladder',
          aliases: ['ladders'],
          clue: 'A tall frame with steps you climb carefully to reach high shelves or a treehouse.'
        },
        {
          matchType: 'starts',
          answer: 'ladybug',
          aliases: ['ladybugs', 'ladybird'],
          clue: 'A cute tiny shiny red beetle with little black polka dots on its back.'
        },
        {
          matchType: 'starts',
          answer: 'leg',
          aliases: ['legs'],
          clue: 'The long body part between your hip and your foot that helps you walk, run, and hop.'
        },
        {
          matchType: 'starts',
          answer: 'lollipop',
          aliases: ['lollipops', 'lolly', 'sucker'],
          clue: 'A sweet colorful round candy stuck on the end of a little white paper stick.'
        },
        {
          matchType: 'starts',
          answer: 'lake',
          aliases: ['lakes'],
          clue: 'A big calm pool of fresh water surrounded by land where ducks swim and boats paddle.'
        },
        {
          matchType: 'starts',
          answer: 'lamb',
          aliases: ['lambs'],
          clue: 'An adorable little baby sheep with soft curly white wool that says baa.'
        },
        {
          matchType: 'starts',
          answer: 'lock',
          aliases: ['locks', 'padlock'],
          clue: 'A sturdy metal fastener on a door or treasure chest that opens with a key.'
        },
        {
          matchType: 'starts',
          answer: 'log',
          aliases: ['logs'],
          clue: 'A thick round piece of a fallen tree trunk that burns in a campfire or floats on a river.'
        },
        {
          matchType: 'starts',
          answer: 'lunch',
          aliases: [],
          clue: 'The yummy midday meal you eat around noon at school or at home.'
        },
        {
          matchType: 'starts',
          answer: 'laugh',
          aliases: ['laughs', 'laughing', 'giggle'],
          clue: 'The happy cheerful sound you make when somebody tickles you or tells a silly joke.'
        },
        {
          matchType: 'starts',
          answer: 'lips',
          aliases: ['lip'],
          clue: 'The soft pink edges of your mouth that pucker up to blow kisses or whistle.'
        },
        {
          matchType: 'starts',
          answer: 'library',
          aliases: ['libraries'],
          clue: 'A quiet welcoming building filled with shelves of books you can borrow and read.'
        },
        {
          matchType: 'starts',
          answer: 'lighthouse',
          aliases: ['lighthouses'],
          clue: 'A tall striped tower by the rocky shore that shines a bright spinning beam to guide ships.'
        },
        {
          matchType: 'starts',
          answer: 'lightning',
          aliases: [],
          clue: 'A bright jagged flash of glowing electricity across stormy clouds right before thunder booms.'
        },
        {
          matchType: 'starts',
          answer: 'lobster',
          aliases: ['lobsters'],
          clue: 'A big sea creature with a hard shell and two huge claws that turns bright red when cooked.'
        },
        {
          matchType: 'starts',
          answer: 'leopard',
          aliases: ['leopards'],
          clue: 'A fast spotted wild cat that climbs tall trees easily in Africa and Asia.'
        },
        {
          matchType: 'starts',
          answer: 'lettuce',
          aliases: [],
          clue: 'A crisp leafy green vegetable used to make crunchy salads and layer on sandwiches.'
        }
      ],
      M: [
        {
          matchType: 'starts',
          answer: 'moon',
          aliases: [],
          clue: 'The glowing round ball in the night sky that changes from a thin crescent to a bright circle.'
        },
        {
          matchType: 'starts',
          answer: 'monkey',
          aliases: ['monkeys'],
          clue: 'A playful furry jungle animal with a long curling tail that loves swinging through trees.'
        },
        {
          matchType: 'starts',
          answer: 'milk',
          aliases: [],
          clue: 'A cool white creamy drink from cows that you pour over crunchy morning cereal.'
        },
        {
          matchType: 'starts',
          answer: 'mouse',
          aliases: ['mice'],
          clue: 'A tiny squeaky gray creature with big round ears and a long skinny tail.'
        },
        {
          matchType: 'starts',
          answer: 'mom',
          aliases: ['mommy', 'mum', 'mummy', 'mother'],
          clue: 'The loving grown-up woman in your family who is your parent alongside your dad.'
        },
        {
          matchType: 'starts',
          answer: 'mouth',
          aliases: ['mouths'],
          clue: 'The part of your face with teeth and a tongue that you use to smile, talk, and eat.'
        },
        {
          matchType: 'starts',
          answer: 'mitten',
          aliases: ['mittens'],
          clue: 'A cozy winter hand warmer that holds your thumb on one side and four fingers snug together.'
        },
        {
          matchType: 'starts',
          answer: 'mirror',
          aliases: ['mirrors'],
          clue: 'A shiny piece of glass on the wall where you can look right back at your own smiling face.'
        },
        {
          matchType: 'starts',
          answer: 'map',
          aliases: ['maps'],
          clue: 'A flat drawing of roads, oceans, or treasure islands that shows you where to go.'
        },
        {
          matchType: 'starts',
          answer: 'mountain',
          aliases: ['mountains'],
          clue: 'A giant towering peak of rock and dirt reaching way up into the clouds.'
        },
        {
          matchType: 'starts',
          answer: 'music',
          aliases: [],
          clue: 'A cheerful tune of singing and instruments that makes you want to clap and dance.'
        },
        {
          matchType: 'starts',
          answer: 'magnet',
          aliases: ['magnets'],
          clue: 'A magic-feeling piece of metal that sticks to the fridge and pulls paper clips toward it.'
        },
        {
          matchType: 'starts',
          answer: 'muffin',
          aliases: ['muffins'],
          clue: 'A warm fluffy little baked breakfast treat often packed with sweet blueberries or banana.'
        },
        {
          matchType: 'starts',
          answer: 'mushroom',
          aliases: ['mushrooms'],
          clue: 'A cute umbrella-shaped woodland fungus that pops up on damp forest floors.'
        },
        {
          matchType: 'starts',
          answer: 'mask',
          aliases: ['masks'],
          clue: 'A cover you wear over your face for a superhero costume or at the doctor\'s office.'
        },
        {
          matchType: 'starts',
          answer: 'mud',
          aliases: ['muddy'],
          clue: 'A squishy brown mixture of dirt and rain that makes messy puddles to splash in.'
        },
        {
          matchType: 'starts',
          answer: 'mop',
          aliases: ['mops'],
          clue: 'A long handle with wet strings or a sponge at the bottom used to wash kitchen floors.'
        },
        {
          matchType: 'starts',
          answer: 'mango',
          aliases: ['mangoes', 'mangos'],
          clue: 'A sweet juicy tropical orange fruit with a big flat pit right in the middle.'
        },
        {
          matchType: 'starts',
          answer: 'marshmallow',
          aliases: ['marshmallows'],
          clue: 'A super soft puffy white sugar pillow that gets gooey when toasted over a campfire.'
        },
        {
          matchType: 'starts',
          answer: 'mermaid',
          aliases: ['mermaids'],
          clue: 'A magical underwater storybook girl who has a shiny scaly fish tail instead of legs.'
        },
        {
          matchType: 'starts',
          answer: 'monster',
          aliases: ['monsters'],
          clue: 'A silly imaginary furry creature with horns or extra eyes found in bedtime storybooks.'
        }
      ],
      N: [
        {
          matchType: 'starts',
          answer: 'nose',
          aliases: ['noses'],
          clue: 'The bump right in the middle of your face that helps you smell yummy cookies and flowers.'
        },
        {
          matchType: 'starts',
          answer: 'nest',
          aliases: ['nests'],
          clue: 'A cozy little bowl woven from twigs and grass where mama birds lay their eggs.'
        },
        {
          matchType: 'starts',
          answer: 'night',
          aliases: ['nighttime'],
          clue: 'The dark peaceful time when the sun goes down, stars twinkle, and everyone sleeps.'
        },
        {
          matchType: 'starts',
          answer: 'nut',
          aliases: ['nuts'],
          clue: 'A crunchy snack hidden inside a hard shell that squirrels love burying in autumn.'
        },
        {
          matchType: 'starts',
          answer: 'net',
          aliases: ['nets'],
          clue: 'A woven mesh bag on a pole for catching butterflies, or stretched behind a soccer goal.'
        },
        {
          matchType: 'starts',
          answer: 'neck',
          aliases: ['necks'],
          clue: 'The body part connecting your head to your shoulders where you wrap a warm scarf.'
        },
        {
          matchType: 'starts',
          answer: 'nap',
          aliases: ['naps'],
          clue: 'A short cozy daytime rest you take in the afternoon to recharge your energy.'
        },
        {
          matchType: 'starts',
          answer: 'nurse',
          aliases: ['nurses'],
          clue: 'A kind helper at the clinic or school who puts bandages on scrapes and checks on you.'
        },
        {
          matchType: 'starts',
          answer: 'nail',
          aliases: ['nails', 'fingernail'],
          clue: 'A tiny sharp metal pin pounded into wood with a hammer, or the hard tip on each finger.'
        },
        {
          matchType: 'starts',
          answer: 'nine',
          aliases: ['9'],
          clue: 'The counting number that comes right after eight and just before ten.'
        },
        {
          matchType: 'starts',
          answer: 'noodle',
          aliases: ['noodles', 'pasta'],
          clue: 'A long wiggly strip of cooked dough that you slurp up in warm soup or with tomato sauce.'
        },
        {
          matchType: 'starts',
          answer: 'necklace',
          aliases: ['necklaces'],
          clue: 'A pretty chain or string of colorful beads worn as jewelry around the top of your shirt.'
        },
        {
          matchType: 'starts',
          answer: 'napkin',
          aliases: ['napkins', 'serviette'],
          clue: 'A folded square of paper or cloth you lay in your lap to wipe sticky fingers and chins.'
        },
        {
          matchType: 'starts',
          answer: 'notebook',
          aliases: ['notebooks'],
          clue: 'A pad of blank or lined paper sheets bound together for drawing and practicing letters.'
        },
        {
          matchType: 'starts',
          answer: 'needle',
          aliases: ['needles'],
          clue: 'A tiny thin shiny metal sewing pin with a little hole at the top for thread.'
        },
        {
          matchType: 'starts',
          answer: 'new',
          aliases: ['brand new'],
          clue: 'Fresh and never used before, like shiny clean sneakers right out of the store.'
        },
        {
          matchType: 'starts',
          answer: 'neighbor',
          aliases: ['neighbour', 'neighbors', 'neighbours'],
          clue: 'A friendly person who lives in the house or apartment right next door to yours.'
        },
        {
          matchType: 'starts',
          answer: 'narwhal',
          aliases: ['narwhals'],
          clue: 'A cool icy Arctic whale with one long spiraled tusk that makes it look like a sea unicorn.'
        },
        {
          matchType: 'starts',
          answer: 'nickel',
          aliases: ['nickels'],
          clue: 'A smooth shiny silver American coin worth five cents.'
        },
        {
          matchType: 'starts',
          answer: 'noisy',
          aliases: ['loud'],
          clue: 'Making lots of booming, clanging, or shouting sounds, the opposite of quiet.'
        },
        {
          matchType: 'starts',
          answer: 'number',
          aliases: ['numbers'],
          clue: 'A counting symbol like one, two, or three that tells you how many toys you have.'
        }
      ],
      O: [
        {
          matchType: 'starts',
          answer: 'orange',
          aliases: ['oranges'],
          clue: 'A juicy round fruit that shares its name with the bright color made from red and yellow.'
        },
        {
          matchType: 'starts',
          answer: 'owl',
          aliases: ['owls'],
          clue: 'A wise feathered bird with giant round eyes that stays awake at night and hoots in trees.'
        },
        {
          matchType: 'starts',
          answer: 'octopus',
          aliases: ['octopuses'],
          clue: 'A clever squishy ocean animal with a big round head and eight wiggly arms.'
        },
        {
          matchType: 'starts',
          answer: 'ocean',
          aliases: ['oceans', 'sea'],
          clue: 'The giant deep body of salty blue water where whales, dolphins, and sharks swim.'
        },
        {
          matchType: 'starts',
          answer: 'onion',
          aliases: ['onions'],
          clue: 'A round kitchen vegetable with papery layers that sometimes makes eyes water when sliced.'
        },
        {
          matchType: 'starts',
          answer: 'otter',
          aliases: ['otters'],
          clue: 'A playful furry water animal that floats happily on its back and holds hands while napping.'
        },
        {
          matchType: 'starts',
          answer: 'ostrich',
          aliases: ['ostriches'],
          clue: 'The world\'s biggest bird with super long legs that lays giant eggs and zooms across land.'
        },
        {
          matchType: 'starts',
          answer: 'oven',
          aliases: ['ovens'],
          clue: 'A hot boxy kitchen appliance with a door where cookies, pizzas, and pies bake.'
        },
        {
          matchType: 'starts',
          answer: 'one',
          aliases: ['1'],
          clue: 'The very first counting number you say when you hold up a single finger.'
        },
        {
          matchType: 'starts',
          answer: 'open',
          aliases: ['opening'],
          clue: 'Swinging a door wide or lifting a lid so you can peek inside, the opposite of closed.'
        },
        {
          matchType: 'starts',
          answer: 'oatmeal',
          aliases: ['porridge', 'oats'],
          clue: 'A warm cozy breakfast bowl of soft cooked grains topped with fruit, honey, or cinnamon.'
        },
        {
          matchType: 'starts',
          answer: 'oval',
          aliases: ['ovals'],
          clue: 'A smooth stretched-out curved shape that looks just like an egg or a watermelon.'
        },
        {
          matchType: 'starts',
          answer: 'olive',
          aliases: ['olives'],
          clue: 'A little salty green or black oval fruit that grows on trees and sits on salads.'
        },
        {
          matchType: 'starts',
          answer: 'orca',
          aliases: ['orcas', 'killer whale'],
          clue: 'A sleek black-and-white ocean whale that leaps gracefully out of the waves.'
        },
        {
          matchType: 'starts',
          answer: 'outside',
          aliases: ['outdoors'],
          clue: 'Out in the fresh open air under the sky where parks and playgrounds are.'
        },
        {
          matchType: 'starts',
          answer: 'ornament',
          aliases: ['ornaments'],
          clue: 'A sparkly shiny glass ball or little figure hung on tree branches during winter holidays.'
        },
        {
          matchType: 'starts',
          answer: 'oar',
          aliases: ['oars', 'paddle'],
          clue: 'A long wooden stick with a flat blade used to row a little boat across a lake.'
        },
        {
          matchType: 'starts',
          answer: 'oak',
          aliases: ['oak tree'],
          clue: 'A huge sturdy shade tree with wavy leaves that drops little brown acorns in autumn.'
        },
        {
          matchType: 'starts',
          answer: 'overalls',
          aliases: ['dungarees'],
          clue: 'Cute sturdy denim pants with shoulder straps and a big pocket across the chest.'
        },
        {
          matchType: 'starts',
          answer: 'old',
          aliases: [],
          clue: 'Having been around for many, many years, like a giant ancient tree or antique toy.'
        },
        {
          matchType: 'starts',
          answer: 'october',
          aliases: [],
          clue: 'The chilly autumn month when leaves fall and kids dress up in costumes for Halloween.'
        }
      ],
      P: [
        {
          matchType: 'starts',
          answer: 'pig',
          aliases: ['pigs', 'piggy'],
          clue: 'A chubby pink farm animal with a flat snout and curly tail that loves mud and says oink.'
        },
        {
          matchType: 'starts',
          answer: 'penguin',
          aliases: ['penguins'],
          clue: 'An adorable black-and-white icy bird that waddles on snow and swims fast like a torpedo.'
        },
        {
          matchType: 'starts',
          answer: 'panda',
          aliases: ['pandas', 'panda bear'],
          clue: 'A cuddly black-and-white bear from China that sits and munches crunchy bamboo sticks.'
        },
        {
          matchType: 'starts',
          answer: 'pencil',
          aliases: ['pencils'],
          clue: 'A long thin wooden writing stick with gray lead inside and a little pink rubber on top.'
        },
        {
          matchType: 'starts',
          answer: 'pillow',
          aliases: ['pillows'],
          clue: 'A fluffy soft cushion on your bed where you rest your head every night.'
        },
        {
          matchType: 'starts',
          answer: 'pumpkin',
          aliases: ['pumpkins'],
          clue: 'A big heavy round orange autumn gourd carved into silly faces or baked into sweet pie.'
        },
        {
          matchType: 'starts',
          answer: 'puppy',
          aliases: ['puppies', 'pup'],
          clue: 'A tiny playful baby dog with soft floppy ears that loves chewing toys and licking faces.'
        },
        {
          matchType: 'starts',
          answer: 'pink',
          aliases: [],
          clue: 'The cheerful light rosy color you get when you mix red and white together.'
        },
        {
          matchType: 'starts',
          answer: 'purple',
          aliases: [],
          clue: 'The royal bright color you get when you mix red and blue together, just like grapes.'
        },
        {
          matchType: 'starts',
          answer: 'pear',
          aliases: ['pears'],
          clue: 'A sweet juicy green or yellow fruit that is skinny near the stem and round at the bottom.'
        },
        {
          matchType: 'starts',
          answer: 'peach',
          aliases: ['peaches'],
          clue: 'A juicy sweet summer fruit with soft pinkish-orange skin and a bumpy pit inside.'
        },
        {
          matchType: 'starts',
          answer: 'pancake',
          aliases: ['pancakes', 'flapjack'],
          clue: 'A flat warm golden breakfast treat stacked high on a plate with butter and maple syrup.'
        },
        {
          matchType: 'starts',
          answer: 'popcorn',
          aliases: [],
          clue: 'A puffy crunchy white movie-night snack made by heating hard yellow kernels until they burst.'
        },
        {
          matchType: 'starts',
          answer: 'pajamas',
          aliases: ['pyjamas', 'pjs', 'jammies'],
          clue: 'The super comfy soft shirt and pants you put on right before climbing into bed.'
        },
        {
          matchType: 'starts',
          answer: 'pants',
          aliases: ['trousers'],
          clue: 'Everyday clothing with two long sleeves for your legs that you wear below your shirt.'
        },
        {
          matchType: 'starts',
          answer: 'park',
          aliases: ['parks', 'playground'],
          clue: 'A big sunny outdoor place with grass, trees, swings, and slides for children to play.'
        },
        {
          matchType: 'starts',
          answer: 'parrot',
          aliases: ['parrots'],
          clue: 'A bright colorful tropical bird with a curved beak that can learn to repeat human words.'
        },
        {
          matchType: 'starts',
          answer: 'pirate',
          aliases: ['pirates'],
          clue: 'A storybook sea adventurer with an eye patch and sailing ship searching for buried treasure.'
        },
        {
          matchType: 'starts',
          answer: 'princess',
          aliases: ['princesses'],
          clue: 'A storybook royal daughter of a king and queen who wears a sparkly tiara in a castle.'
        },
        {
          matchType: 'starts',
          answer: 'plate',
          aliases: ['plates'],
          clue: 'A flat round kitchen dish you put your dinner on before sitting down to eat.'
        },
        {
          matchType: 'starts',
          answer: 'peanut',
          aliases: ['peanuts'],
          clue: 'A crunchy little snack inside a bumpy tan shell that gets mashed into creamy sandwich butter.'
        }
      ],
      Q: [
        {
          matchType: 'starts',
          answer: 'queen',
          aliases: ['queens'],
          clue: 'A royal woman who wears a sparkling crown and lives in a castle.'
        },
        {
          matchType: 'starts',
          answer: 'quilt',
          aliases: ['quilts'],
          clue: 'A cozy stitched blanket made of colorful fabric squares sewn together.'
        },
        {
          matchType: 'starts',
          answer: 'quack',
          aliases: ['quacks'],
          clue: 'The funny loud sound a duck makes while paddling in a pond.'
        },
        {
          matchType: 'starts',
          answer: 'quiet',
          aliases: ['silent'],
          clue: 'Making no noise at all, like inside a library or during nap time.'
        },
        {
          matchType: 'starts',
          answer: 'quick',
          aliases: ['quickly'],
          clue: 'Moving super fast, like a bunny hopping away in a hurry.'
        },
        {
          matchType: 'starts',
          answer: 'quarter',
          aliases: ['quarters'],
          clue: 'A shiny silver coin worth twenty-five cents, or one of four equal slices of a pie.'
        },
        {
          matchType: 'starts',
          answer: 'question',
          aliases: ['questions'],
          clue: 'Something curious you ask someone when you want to hear an answer.'
        },
        {
          matchType: 'starts',
          answer: 'quiz',
          aliases: ['quizzes'],
          clue: 'A short fun game of riddles and clues to see what you know.'
        },
        {
          matchType: 'contains',
          answer: 'square',
          aliases: ['squares'],
          clue: 'A flat shape with four pointy corners and four equal straight sides.'
        },
        {
          matchType: 'contains',
          answer: 'squirrel',
          aliases: ['squirrels'],
          clue: 'A small furry tree animal with a fluffy tail that loves collecting acorns.'
        },
        {
          matchType: 'contains',
          answer: 'squid',
          aliases: ['squids'],
          clue: 'A slippery ocean animal with long arms and big eyes that can spray dark ink.'
        },
        {
          matchType: 'contains',
          answer: 'aquarium',
          aliases: ['aquariums', 'fish tank'],
          clue: 'A big glass tank or building full of water where you can watch colorful fish and sharks swim.'
        },
        {
          matchType: 'contains',
          answer: 'mosquito',
          aliases: ['mosquitoes', 'mosquitos'],
          clue: 'A tiny buzzing summer bug that flies at night and leaves itchy red bites.'
        },
        {
          matchType: 'contains',
          answer: 'squeak',
          aliases: ['squeaks'],
          clue: 'The tiny high-pitched sound made by a mouse or a rubber ducky.'
        },
        {
          matchType: 'contains',
          answer: 'squeeze',
          aliases: ['squeezes', 'squeezing'],
          clue: 'To press something tightly, like an orange for juice or a big teddy-bear hug.'
        },
        {
          matchType: 'contains',
          answer: 'squirt',
          aliases: ['squirts', 'squirting'],
          clue: 'To shoot a thin stream of water out of a bath toy or an elephant trunk.'
        },
        {
          matchType: 'contains',
          answer: 'squishy',
          aliases: ['squish'],
          clue: 'Super soft and bouncy when you press it, like play dough or a wet sponge.'
        },
        {
          matchType: 'contains',
          answer: 'earthquake',
          aliases: ['earthquakes'],
          clue: 'When the ground suddenly shakes and rumbles underneath our feet.'
        },
        {
          matchType: 'contains',
          answer: 'squawk',
          aliases: ['squawks'],
          clue: 'The loud silly screech that a bright colorful parrot makes.'
        },
        {
          matchType: 'contains',
          answer: 'bouquet',
          aliases: ['bouquets'],
          clue: 'A pretty bunch of cut flowers tied together with a ribbon as a sweet gift.'
        },
        {
          matchType: 'contains',
          answer: 'liquid',
          aliases: ['liquids'],
          clue: 'Something wet like water, milk, or juice that pours smoothly into a cup.'
        }
      ],
      R: [
        {
          matchType: 'starts',
          answer: 'rabbit',
          aliases: ['rabbits', 'bunny'],
          clue: 'A cute furry hopper with long ears and a puffy cotton-ball tail that loves nibbling carrots.'
        },
        {
          matchType: 'starts',
          answer: 'rainbow',
          aliases: ['rainbows'],
          clue: 'A bright curved arch of seven colors stretching across the sky when sunshine meets falling droplets.'
        },
        {
          matchType: 'starts',
          answer: 'rain',
          aliases: ['raining', 'raindrops'],
          clue: 'Cool wet drops of water falling down from gray clouds to help flowers grow.'
        },
        {
          matchType: 'starts',
          answer: 'robot',
          aliases: ['robots'],
          clue: 'A shiny metal machine helper with blinking lights that can beep, roll, and follow commands.'
        },
        {
          matchType: 'starts',
          answer: 'rocket',
          aliases: ['rockets', 'spaceship'],
          clue: 'A tall pointy space vehicle that blasts off with roaring flames to carry astronauts to the moon.'
        },
        {
          matchType: 'starts',
          answer: 'ring',
          aliases: ['rings'],
          clue: 'A tiny shiny circle of gold or silver worn as jewelry around a finger.'
        },
        {
          matchType: 'starts',
          answer: 'rock',
          aliases: ['rocks'],
          clue: 'A hard gray or brown lump of stone you find on the ground, at the beach, or on mountains.'
        },
        {
          matchType: 'starts',
          answer: 'red',
          aliases: [],
          clue: 'The bright bold color of ripe strawberries, ladybugs, and stop signs.'
        },
        {
          matchType: 'starts',
          answer: 'rose',
          aliases: ['roses'],
          clue: 'A fragrant garden flower with soft velvety petals and tiny prickly thorns on its stem.'
        },
        {
          matchType: 'starts',
          answer: 'river',
          aliases: ['rivers'],
          clue: 'A long wide flowing ribbon of fresh water that winds through valleys toward the sea.'
        },
        {
          matchType: 'starts',
          answer: 'rope',
          aliases: ['ropes'],
          clue: 'A thick strong twisted cord used for tying boats, climbing, or playing tug-of-war.'
        },
        {
          matchType: 'starts',
          answer: 'rug',
          aliases: ['rugs', 'carpet'],
          clue: 'A soft woven cloth mat laid on the floor so your feet stay warm while playing.'
        },
        {
          matchType: 'starts',
          answer: 'rice',
          aliases: [],
          clue: 'Tiny soft white grains steamed in a pot and eaten with spoons, forks, or chopsticks.'
        },
        {
          matchType: 'starts',
          answer: 'ruler',
          aliases: ['rulers'],
          clue: 'A flat straight strip marked with numbers used to draw straight lines and measure things.'
        },
        {
          matchType: 'starts',
          answer: 'raccoon',
          aliases: ['raccoons'],
          clue: 'A clever woodland animal with a ringed fluffy tail and black fur looking like a bandit mask.'
        },
        {
          matchType: 'starts',
          answer: 'rhino',
          aliases: ['rhinoceros', 'rhinos'],
          clue: 'A huge heavy gray African animal with thick skin and big curved horns right on its nose.'
        },
        {
          matchType: 'starts',
          answer: 'rooster',
          aliases: ['roosters'],
          clue: 'A proud feathery farm bird that hops onto the fence and crows cock-a-doodle-doo at sunrise.'
        },
        {
          matchType: 'starts',
          answer: 'road',
          aliases: ['roads', 'street'],
          clue: 'A smooth paved path with painted lines where cars, buses, and trucks drive along.'
        },
        {
          matchType: 'starts',
          answer: 'roof',
          aliases: ['roofs'],
          clue: 'The sturdy slanted top cover of a house that keeps rain and snow out of your bedroom.'
        },
        {
          matchType: 'starts',
          answer: 'raisin',
          aliases: ['raisins'],
          clue: 'A tiny sweet wrinkly chewy dried grape tucked inside trail mix and cookies.'
        },
        {
          matchType: 'starts',
          answer: 'run',
          aliases: ['running', 'runs'],
          clue: 'Moving your legs super fast to race across the yard or chase after a ball.'
        }
      ],
      S: [
        {
          matchType: 'starts',
          answer: 'sun',
          aliases: [],
          clue: 'The giant bright glowing star in the daytime sky that warms our planet and lights the morning.'
        },
        {
          matchType: 'starts',
          answer: 'star',
          aliases: ['stars'],
          clue: 'A tiny twinkling speck of light in the dark night sky, or a pointy five-sided shape.'
        },
        {
          matchType: 'starts',
          answer: 'snake',
          aliases: ['snakes'],
          clue: 'A long scaly slithering reptile with no legs at all that flicks its tongue and says hiss.'
        },
        {
          matchType: 'starts',
          answer: 'shoe',
          aliases: ['shoes', 'sneaker', 'sneakers', 'trainers'],
          clue: 'Sturdy footwear you slip over your socks to protect your feet when walking outside.'
        },
        {
          matchType: 'starts',
          answer: 'sock',
          aliases: ['socks'],
          clue: 'A soft stretchy cloth tube you pull onto your foot before putting on your sneakers.'
        },
        {
          matchType: 'starts',
          answer: 'spoon',
          aliases: ['spoons'],
          clue: 'A curved scoop on a handle you use to eat warm soup, cereal, and ice cream.'
        },
        {
          matchType: 'starts',
          answer: 'sheep',
          aliases: [],
          clue: 'A gentle woolly farm animal with fluffy white fleece that grazes in fields and says baa.'
        },
        {
          matchType: 'starts',
          answer: 'shark',
          aliases: ['sharks'],
          clue: 'A big sleek ocean fish with a tall fin on its back and rows of sharp triangles for teeth.'
        },
        {
          matchType: 'starts',
          answer: 'snail',
          aliases: ['snails'],
          clue: 'A super slow slimy little garden creature that carries a swirly round shell on its back.'
        },
        {
          matchType: 'starts',
          answer: 'spider',
          aliases: ['spiders'],
          clue: 'A tiny eight-legged crawler that spins delicate silky webs to catch bugs.'
        },
        {
          matchType: 'starts',
          answer: 'snow',
          aliases: ['snowflakes'],
          clue: 'Soft chilly white flakes drifting down from winter clouds that you pack into frosty figures.'
        },
        {
          matchType: 'starts',
          answer: 'soap',
          aliases: [],
          clue: 'A slippery bubbly bar or liquid you rub with water to wash dirt and germs off your hands.'
        },
        {
          matchType: 'starts',
          answer: 'smile',
          aliases: ['smiles', 'smiling'],
          clue: 'The big happy curve your lips make when you feel joyful or pose for a photo.'
        },
        {
          matchType: 'starts',
          answer: 'slide',
          aliases: ['slides'],
          clue: 'A smooth tall playground chute you climb up and zoom right down to the bottom.'
        },
        {
          matchType: 'starts',
          answer: 'swing',
          aliases: ['swings'],
          clue: 'A hanging playground seat on chains where you pump your legs to soar back and forth.'
        },
        {
          matchType: 'starts',
          answer: 'strawberry',
          aliases: ['strawberries'],
          clue: 'A sweet juicy bright red heart-shaped fruit speckled with tiny yellow seeds on the outside.'
        },
        {
          matchType: 'starts',
          answer: 'sandwich',
          aliases: ['sandwiches'],
          clue: 'A tasty lunchtime meal of cheese, veggies, or peanut butter tucked between two slices of bread.'
        },
        {
          matchType: 'starts',
          answer: 'school',
          aliases: ['schools'],
          clue: 'A fun building where teachers help children learn letters, numbers, songs, and games.'
        },
        {
          matchType: 'starts',
          answer: 'shirt',
          aliases: ['shirts', 't-shirt', 'tshirt'],
          clue: 'An everyday piece of clothing with sleeves that covers the upper half of your body.'
        },
        {
          matchType: 'starts',
          answer: 'sleep',
          aliases: ['sleeping', 'sleeps'],
          clue: 'Closing your eyes in bed at night to rest your body and have sweet dreams.'
        },
        {
          matchType: 'starts',
          answer: 'soccer',
          aliases: ['football', 'soccer ball'],
          clue: 'An exciting team sport where players kick a black-and-white ball across the grass into a net.'
        }
      ],
      T: [
        {
          matchType: 'starts',
          answer: 'tree',
          aliases: ['trees'],
          clue: 'A tall wooden plant with a thick trunk, spreading branches, and lots of green leaves.'
        },
        {
          matchType: 'starts',
          answer: 'tiger',
          aliases: ['tigers'],
          clue: 'A giant fierce orange wild cat covered in bold black stripes that prowls through the jungle.'
        },
        {
          matchType: 'starts',
          answer: 'train',
          aliases: ['trains', 'choo choo'],
          clue: 'A long line of rail cars pulled by a locomotive that zooms along metal tracks.'
        },
        {
          matchType: 'starts',
          answer: 'turtle',
          aliases: ['turtles', 'tortoise'],
          clue: 'A slow gentle reptile that can tuck its head and legs safely inside its hard round shell.'
        },
        {
          matchType: 'starts',
          answer: 'table',
          aliases: ['tables'],
          clue: 'A flat sturdy piece of furniture standing on legs where families gather to eat dinner.'
        },
        {
          matchType: 'starts',
          answer: 'truck',
          aliases: ['trucks', 'lorry'],
          clue: 'A big powerful vehicle with a wide back bed built to haul heavy loads down the road.'
        },
        {
          matchType: 'starts',
          answer: 'toy',
          aliases: ['toys'],
          clue: 'A fun plaything like a wooden block, doll, or stuffed animal that kids love playing with.'
        },
        {
          matchType: 'starts',
          answer: 'tooth',
          aliases: ['teeth'],
          clue: 'A hard shiny white part inside your mouth that chews crunchy food and falls out for a fairy.'
        },
        {
          matchType: 'starts',
          answer: 'toe',
          aliases: ['toes'],
          clue: 'One of the five little wiggling digits lined up at the front of each foot.'
        },
        {
          matchType: 'starts',
          answer: 'tomato',
          aliases: ['tomatoes'],
          clue: 'A juicy round red garden fruit used to make tangy pasta sauce and ketchup.'
        },
        {
          matchType: 'starts',
          answer: 'tractor',
          aliases: ['tractors'],
          clue: 'A noisy farm vehicle with giant bumpy back wheels that pulls plows across muddy fields.'
        },
        {
          matchType: 'starts',
          answer: 'tent',
          aliases: ['tents'],
          clue: 'A portable cloth shelter held up with poles that families sleep inside on camping trips.'
        },
        {
          matchType: 'starts',
          answer: 'towel',
          aliases: ['towels'],
          clue: 'A thick fluffy soft cloth you wrap around yourself to dry off after a bath or swim.'
        },
        {
          matchType: 'starts',
          answer: 'teddy bear',
          aliases: ['teddy', 'teddy bears'],
          clue: 'A cuddly plush stuffed animal shaped like a fuzzy woodland cub that kids hug at bedtime.'
        },
        {
          matchType: 'starts',
          answer: 'tongue',
          aliases: ['tongues'],
          clue: 'The soft wiggly pink muscle inside your mouth that helps you talk and taste yummy flavors.'
        },
        {
          matchType: 'starts',
          answer: 'tail',
          aliases: ['tails'],
          clue: 'The furry, scaly, or feathery back part that wags happily on a dog or balances a monkey.'
        },
        {
          matchType: 'starts',
          answer: 'telephone',
          aliases: ['phone', 'phones', 'telephones'],
          clue: 'A ringing device you hold to your ear to chat with family and friends far away.'
        },
        {
          matchType: 'starts',
          answer: 'toothbrush',
          aliases: ['toothbrushes'],
          clue: 'A long thin handle with tiny bristles you put minty paste on every morning and night to clean your smile.'
        },
        {
          matchType: 'starts',
          answer: 'triangle',
          aliases: ['triangles'],
          clue: 'A flat shape with three straight sides and three pointy corners, just like a slice of pie.'
        },
        {
          matchType: 'starts',
          answer: 'ten',
          aliases: ['10'],
          clue: 'The counting number equal to all the fingers on both of your hands put together.'
        },
        {
          matchType: 'starts',
          answer: 'treasure',
          aliases: ['treasures', 'treasure chest'],
          clue: 'A shiny hidden pile of gold coins and sparkling jewels locked inside a pirate chest.'
        }
      ],
      U: [
        {
          matchType: 'starts',
          answer: 'umbrella',
          aliases: ['umbrellas'],
          clue: 'A round folding cover on a handle that you hold over your head to stay dry in the rain.'
        },
        {
          matchType: 'starts',
          answer: 'unicorn',
          aliases: ['unicorns'],
          clue: 'A magical storybook horse with one sparkly spiraled horn on its forehead.'
        },
        {
          matchType: 'starts',
          answer: 'uncle',
          aliases: ['uncles'],
          clue: 'Your mom or dad\'s brother who is part of your loving family.'
        },
        {
          matchType: 'starts',
          answer: 'up',
          aliases: [],
          clue: 'The direction pointing toward the ceiling and the sky, the opposite of down.'
        },
        {
          matchType: 'starts',
          answer: 'under',
          aliases: ['underneath'],
          clue: 'Right beneath something, like hiding below a table or cozy blanket.'
        },
        {
          matchType: 'starts',
          answer: 'underwear',
          aliases: ['underpants', 'undies', 'knickers'],
          clue: 'Soft everyday garments you put on first right beneath your pants or skirt.'
        },
        {
          matchType: 'starts',
          answer: 'uniform',
          aliases: ['uniforms'],
          clue: 'A matching special outfit worn by firefighters, police officers, or a sports team.'
        },
        {
          matchType: 'starts',
          answer: 'ukulele',
          aliases: ['ukuleles'],
          clue: 'A tiny four-stringed guitar from Hawaii that makes cheerful island music.'
        },
        {
          matchType: 'starts',
          answer: 'unicycle',
          aliases: ['unicycles'],
          clue: 'A funny circus bike that has only one single wheel and no handlebars.'
        },
        {
          matchType: 'starts',
          answer: 'upset',
          aliases: ['unhappy'],
          clue: 'Feeling sad, frustrated, or worried when something goes wrong.'
        },
        {
          matchType: 'starts',
          answer: 'upstairs',
          aliases: [],
          clue: 'The higher floor of a house that you reach by climbing steps.'
        },
        {
          matchType: 'starts',
          answer: 'unwrap',
          aliases: ['unwrapping'],
          clue: 'Tearing off colorful paper and ribbons to see what birthday present is hidden inside.'
        },
        {
          matchType: 'starts',
          answer: 'unzip',
          aliases: ['unzipping'],
          clue: 'Pulling the sliding track open so you can take off your coat or look in your backpack.'
        },
        {
          matchType: 'starts',
          answer: 'untie',
          aliases: ['untying'],
          clue: 'Loosening the bow on your shoelaces so you can slip your shoes off.'
        },
        {
          matchType: 'starts',
          answer: 'ugly',
          aliases: [],
          clue: 'Looking messy or not pretty at all, like the famous storybook duckling before becoming a swan.'
        },
        {
          matchType: 'starts',
          answer: 'umpire',
          aliases: ['umpires', 'referee'],
          clue: 'The person in a baseball game who watches closely and calls strikes and outs.'
        },
        {
          matchType: 'starts',
          answer: 'unbuckle',
          aliases: ['unbuckling'],
          clue: 'Clicking open the strap on your car seat or belt when the drive is finished.'
        },
        {
          matchType: 'starts',
          answer: 'unlock',
          aliases: ['unlocking'],
          clue: 'Turning a key in a front door so it can swing wide open.'
        },
        {
          matchType: 'starts',
          answer: 'upside down',
          aliases: ['upside-down'],
          clue: 'Flipped all the way over so the bottom faces the sky, like a bat hanging on a branch.'
        },
        {
          matchType: 'starts',
          answer: 'universe',
          aliases: [],
          clue: 'All of outer space, including every single star, moon, and planet everywhere.'
        },
        {
          matchType: 'starts',
          answer: 'underwater',
          aliases: [],
          clue: 'Down deep beneath the ocean waves where fish, whales, and colorful coral live.'
        }
      ],
      V: [
        {
          matchType: 'starts',
          answer: 'van',
          aliases: ['vans', 'minivan'],
          clue: 'A roomy family vehicle bigger than a regular car with handy sliding side doors.'
        },
        {
          matchType: 'starts',
          answer: 'violin',
          aliases: ['violins', 'fiddle'],
          clue: 'A wooden musical instrument you rest on your shoulder and play with a bow.'
        },
        {
          matchType: 'starts',
          answer: 'volcano',
          aliases: ['volcanoes', 'volcanos'],
          clue: 'A giant mountain with a hole at the top that can burst with glowing hot lava.'
        },
        {
          matchType: 'starts',
          answer: 'vet',
          aliases: ['veterinarian', 'vets'],
          clue: 'A caring animal doctor who checks on dogs, cats, and pets when they feel poorly.'
        },
        {
          matchType: 'starts',
          answer: 'vest',
          aliases: ['vests', 'waistcoat'],
          clue: 'A warm jacket or sweater that has no sleeves at all.'
        },
        {
          matchType: 'starts',
          answer: 'vase',
          aliases: ['vases'],
          clue: 'A pretty glass or clay jar filled with water to hold fresh flowers on a table.'
        },
        {
          matchType: 'starts',
          answer: 'vacuum',
          aliases: ['vacuum cleaner', 'hoover'],
          clue: 'A noisy household machine that sucks up dust and crumbs from the carpet.'
        },
        {
          matchType: 'starts',
          answer: 'vegetable',
          aliases: ['vegetables', 'veggie', 'veggies'],
          clue: 'A healthy plant food like carrots, broccoli, and peas that helps you grow strong.'
        },
        {
          matchType: 'starts',
          answer: 'vanilla',
          aliases: [],
          clue: 'The sweet creamy white flavor of ice cream and cupcakes made from a special bean.'
        },
        {
          matchType: 'starts',
          answer: 'vine',
          aliases: ['vines'],
          clue: 'A long twisty green plant stem that climbs up trees and swings through the jungle.'
        },
        {
          matchType: 'starts',
          answer: 'voice',
          aliases: ['voices'],
          clue: 'The sound that comes out of your throat when you talk, whisper, or sing a song.'
        },
        {
          matchType: 'starts',
          answer: 'valentine',
          aliases: ['valentines'],
          clue: 'A sweet heart-shaped card you give to family and friends on February fourteenth.'
        },
        {
          matchType: 'starts',
          answer: 'village',
          aliases: ['villages'],
          clue: 'A cozy little town with just a few cottages and quiet lanes.'
        },
        {
          matchType: 'starts',
          answer: 'vampire',
          aliases: ['vampires'],
          clue: 'A pretend Halloween monster with a black cape and pointy teeth who turns into a bat.'
        },
        {
          matchType: 'starts',
          answer: 'vacation',
          aliases: ['holiday', 'vacations'],
          clue: 'A fun trip away from home when the whole family travels to the beach or mountains.'
        },
        {
          matchType: 'starts',
          answer: 'violet',
          aliases: [],
          clue: 'A pretty pinkish-purple shade, and also the name of a dainty spring flower.'
        },
        {
          matchType: 'starts',
          answer: 'vulture',
          aliases: ['vultures'],
          clue: 'A huge dark soaring bird with a bald head that glides high in the sky.'
        },
        {
          matchType: 'starts',
          answer: 'volleyball',
          aliases: ['volley ball'],
          clue: 'A team sport where players hit a light sphere back and forth over a tall net with their hands.'
        },
        {
          matchType: 'starts',
          answer: 'velvet',
          aliases: [],
          clue: 'Super smooth, shiny, fuzzy fabric that feels wonderfully soft when you pet it.'
        },
        {
          matchType: 'starts',
          answer: 'visit',
          aliases: ['visiting', 'visits'],
          clue: 'Going over to see Grandma, Grandpa, or a friend at their house for a while.'
        },
        {
          matchType: 'starts',
          answer: 'velcro',
          aliases: [],
          clue: 'Fuzzy sticky straps on kids\' sneakers that pull apart with a fun ripping sound.'
        }
      ],
      W: [
        {
          matchType: 'starts',
          answer: 'water',
          aliases: [],
          clue: 'The clear cool drink that falls as rain and fills oceans, lakes, and cups.'
        },
        {
          matchType: 'starts',
          answer: 'whale',
          aliases: ['whales'],
          clue: 'A giant ocean mammal that spouts mist from its back and sings deep underwater.'
        },
        {
          matchType: 'starts',
          answer: 'window',
          aliases: ['windows'],
          clue: 'A clear glass opening in a wall that lets sunshine in so you can look outside.'
        },
        {
          matchType: 'starts',
          answer: 'wheel',
          aliases: ['wheels'],
          clue: 'A round spinning circle that helps cars, bikes, and wagons roll smoothly along.'
        },
        {
          matchType: 'starts',
          answer: 'wagon',
          aliases: ['wagons'],
          clue: 'A little red four-wheeled cart with a long handle you pull behind you.'
        },
        {
          matchType: 'starts',
          answer: 'watermelon',
          aliases: ['watermelons'],
          clue: 'A huge heavy summer fruit with a green striped rind and juicy red inside full of black seeds.'
        },
        {
          matchType: 'starts',
          answer: 'worm',
          aliases: ['worms', 'earthworm'],
          clue: 'A pink wiggly creature with no legs that crawls out of the dirt after it rains.'
        },
        {
          matchType: 'starts',
          answer: 'wolf',
          aliases: ['wolves'],
          clue: 'A wild furry cousin of the dog that lives in the forest and howls at the moon.'
        },
        {
          matchType: 'starts',
          answer: 'wind',
          aliases: ['windy'],
          clue: 'Moving air you cannot see, though you feel it blow your hair and fly kites.'
        },
        {
          matchType: 'starts',
          answer: 'watch',
          aliases: ['watches', 'wristwatch'],
          clue: 'A tiny clock strapped around your wrist to tell you what time it is.'
        },
        {
          matchType: 'starts',
          answer: 'wing',
          aliases: ['wings'],
          clue: 'The feathery or delicate body part that birds, bees, and butterflies flap to fly.'
        },
        {
          matchType: 'starts',
          answer: 'wood',
          aliases: ['lumber'],
          clue: 'Hard brown material from tree trunks used to build houses, tables, and toy blocks.'
        },
        {
          matchType: 'starts',
          answer: 'winter',
          aliases: [],
          clue: 'The coldest season of the year when snow falls and you wear warm mittens and hats.'
        },
        {
          matchType: 'starts',
          answer: 'white',
          aliases: [],
          clue: 'The bright clean color of fresh snow, milk, and fluffy clouds.'
        },
        {
          matchType: 'starts',
          answer: 'web',
          aliases: ['spiderweb', 'spider web', 'webs'],
          clue: 'A delicate sticky net of silky threads that a spider spins to trap bugs.'
        },
        {
          matchType: 'starts',
          answer: 'waffle',
          aliases: ['waffles'],
          clue: 'A warm golden breakfast cake covered in little square pockets for holding sweet syrup.'
        },
        {
          matchType: 'starts',
          answer: 'whisper',
          aliases: ['whispers', 'whispering'],
          clue: 'Talking super softly in someone\'s ear so nobody else can hear.'
        },
        {
          matchType: 'starts',
          answer: 'whistle',
          aliases: ['whistles'],
          clue: 'A little metal or plastic tube you blow into to make a sharp loud tweet sound.'
        },
        {
          matchType: 'starts',
          answer: 'walrus',
          aliases: ['walruses'],
          clue: 'A chubby whiskered Arctic sea animal with two long white ivory tusks.'
        },
        {
          matchType: 'starts',
          answer: 'wand',
          aliases: ['wands', 'magic wand'],
          clue: 'A thin sparkly stick a storybook fairy waves in the air to make wishes come true.'
        },
        {
          matchType: 'starts',
          answer: 'wash',
          aliases: ['washing'],
          clue: 'Scrubbing your hands or face with soap and bubbles to get all the dirt off.'
        }
      ],
      X: [
        {
          matchType: 'starts',
          answer: 'xylophone',
          aliases: ['xylophones'],
          clue: 'A colorful musical toy with rows of bars that ring out when you tap them with sticks.'
        },
        {
          matchType: 'starts',
          answer: 'x-ray',
          aliases: ['xray', 'x rays', 'x-rays'],
          clue: 'A special doctor picture that lets them look right inside to see your bones.'
        },
        {
          matchType: 'contains',
          answer: 'box',
          aliases: ['boxes'],
          clue: 'A square cardboard container used for packing up toys, shoes, or birthday gifts.'
        },
        {
          matchType: 'contains',
          answer: 'fox',
          aliases: ['foxes'],
          clue: 'A clever reddish-orange wild animal with pointy ears and a big bushy tail.'
        },
        {
          matchType: 'contains',
          answer: 'six',
          aliases: ['6'],
          clue: 'The counting number that comes right after five and just before seven.'
        },
        {
          matchType: 'contains',
          answer: 'taxi',
          aliases: ['cab', 'taxicab', 'taxis'],
          clue: 'A bright city car you ride in and pay the driver to take you somewhere.'
        },
        {
          matchType: 'contains',
          answer: 'exit',
          aliases: ['exits'],
          clue: 'A doorway marked with a glowing sign that shows you the way out of a building.'
        },
        {
          matchType: 'contains',
          answer: 'wax',
          aliases: [],
          clue: 'The smooth stuff that melts on a birthday candle and is used to make crayons.'
        },
        {
          matchType: 'contains',
          answer: 'mix',
          aliases: ['mixing', 'stir'],
          clue: 'What you do with a big spoon to blend flour, eggs, and milk into cake batter.'
        },
        {
          matchType: 'contains',
          answer: 'fix',
          aliases: ['fixing', 'repair'],
          clue: 'What you do with tape, glue, or tools to make a broken toy work again.'
        },
        {
          matchType: 'contains',
          answer: 'axe',
          aliases: ['ax', 'axes'],
          clue: 'A heavy tool with a long wooden handle and metal blade used to chop logs.'
        },
        {
          matchType: 'contains',
          answer: 'ox',
          aliases: ['oxen'],
          clue: 'A big strong farm animal with curved horns that looks like a cow and pulls heavy carts.'
        },
        {
          matchType: 'contains',
          answer: 'sandbox',
          aliases: ['sand box', 'sandpit'],
          clue: 'An outdoor wooden play frame filled with soft beach grains where kids dig with buckets and shovels.'
        },
        {
          matchType: 'contains',
          answer: 'mailbox',
          aliases: ['mail box', 'postbox', 'letterbox'],
          clue: 'A little door-fronted container outside a house where letters and postcards are delivered.'
        },
        {
          matchType: 'contains',
          answer: 'lunchbox',
          aliases: ['lunch box', 'lunchbag'],
          clue: 'A small carrying case with a handle that kids bring to school with their midday sandwich inside.'
        },
        {
          matchType: 'contains',
          answer: 'mixer',
          aliases: ['hand mixer', 'stand mixer'],
          clue: 'A kitchen machine with spinning beaters that whips up fluffy frosting and cake batter.'
        },
        {
          matchType: 'contains',
          answer: 't-rex',
          aliases: ['trex', 'tyrannosaurus', 'tyrannosaurus rex'],
          clue: 'A giant fierce meat-eating dinosaur with huge teeth and tiny little arms.'
        },
        {
          matchType: 'contains',
          answer: 'tuxedo',
          aliases: ['tux'],
          clue: 'A fancy black-and-white suit with a bow tie that looks like a penguin outfit.'
        },
        {
          matchType: 'contains',
          answer: 'excited',
          aliases: [],
          clue: 'The happy, bouncy feeling you get right before a birthday party or a fun trip.'
        },
        {
          matchType: 'contains',
          answer: 'explore',
          aliases: ['exploring'],
          clue: 'To walk around a brand-new place and discover fun things like an adventurer.'
        },
        {
          matchType: 'contains',
          answer: 'relax',
          aliases: ['relaxing'],
          clue: 'To rest quietly and let your body feel calm and comfy after a busy day of playing.'
        }
      ],
      Y: [
        {
          matchType: 'starts',
          answer: 'yellow',
          aliases: [],
          clue: 'The bright sunny color of ripe bananas, school buses, and fluffy baby chicks.'
        },
        {
          matchType: 'starts',
          answer: 'yo-yo',
          aliases: ['yoyo', 'yo yo'],
          clue: 'A round toy on a string that spins down and jumps right back up to your hand.'
        },
        {
          matchType: 'starts',
          answer: 'yogurt',
          aliases: ['yoghurt'],
          clue: 'A creamy cold snack made from milk that you eat with a spoon, often with sweet fruit.'
        },
        {
          matchType: 'starts',
          answer: 'yarn',
          aliases: [],
          clue: 'Soft fuzzy string wound in a ball that people knit into warm sweaters and scarves.'
        },
        {
          matchType: 'starts',
          answer: 'yard',
          aliases: ['backyard'],
          clue: 'The grassy outdoor space around a house where kids run, dig, and play.'
        },
        {
          matchType: 'starts',
          answer: 'yawn',
          aliases: ['yawns', 'yawning'],
          clue: 'Opening your mouth really wide to take a big breath when you feel sleepy.'
        },
        {
          matchType: 'starts',
          answer: 'yell',
          aliases: ['yells', 'yelling', 'shout'],
          clue: 'Using a super loud voice to call someone from far across the playground.'
        },
        {
          matchType: 'starts',
          answer: 'yes',
          aliases: ['yeah', 'yep'],
          clue: 'The friendly little word you say when you agree, the opposite of no.'
        },
        {
          matchType: 'starts',
          answer: 'yak',
          aliases: ['yaks'],
          clue: 'A huge shaggy animal with long furry hair and curved horns that lives in snowy mountains.'
        },
        {
          matchType: 'starts',
          answer: 'yam',
          aliases: ['yams', 'sweet potato'],
          clue: 'A sweet orange root vegetable that looks like a potato and tastes yummy roasted.'
        },
        {
          matchType: 'starts',
          answer: 'yolk',
          aliases: ['yolks', 'egg yolk'],
          clue: 'The bright sunny-colored round center inside a cracked egg.'
        },
        {
          matchType: 'starts',
          answer: 'yummy',
          aliases: ['delicious', 'yum'],
          clue: 'A fun word kids say when a cookie, ice cream, or meal tastes really great.'
        },
        {
          matchType: 'starts',
          answer: 'young',
          aliases: [],
          clue: 'Being little or only a few years of age, the opposite of old.'
        },
        {
          matchType: 'starts',
          answer: 'year',
          aliases: ['years'],
          clue: 'All twelve months from one birthday until your very next birthday.'
        },
        {
          matchType: 'starts',
          answer: 'yesterday',
          aliases: [],
          clue: 'The day that just happened right before today.'
        },
        {
          matchType: 'starts',
          answer: 'yacht',
          aliases: ['yachts'],
          clue: 'A big fancy white boat with tall sails or a shiny deck that glides over the ocean.'
        },
        {
          matchType: 'starts',
          answer: 'yoga',
          aliases: [],
          clue: 'Calm stretching exercise where you balance your body in fun poses like a tree or cat.'
        },
        {
          matchType: 'starts',
          answer: 'yucky',
          aliases: ['yuck', 'gross'],
          clue: 'A funny word kids say when something tastes terrible or feels super messy.'
        },
        {
          matchType: 'starts',
          answer: 'yay',
          aliases: ['hooray'],
          clue: 'A cheerful word you shout with your hands in the air when you win a game or hear great news.'
        },
        {
          matchType: 'starts',
          answer: 'yank',
          aliases: ['yanks', 'yanking'],
          clue: 'To give something like a stuck drawer or a heavy rope a quick, strong pull.'
        },
        {
          matchType: 'starts',
          answer: 'yardstick',
          aliases: ['yard stick', 'yardsticks'],
          clue: 'A very long wooden ruler used to measure how wide a table or doorway is.'
        }
      ],
      Z: [
        {
          matchType: 'starts',
          answer: 'zebra',
          aliases: ['zebras'],
          clue: 'A wild horse-like animal from Africa covered in bold black and white stripes.'
        },
        {
          matchType: 'starts',
          answer: 'zoo',
          aliases: ['zoos'],
          clue: 'A big fun park you visit to see lions, giraffes, monkeys, and bears up close.'
        },
        {
          matchType: 'starts',
          answer: 'zipper',
          aliases: ['zip', 'zippers'],
          clue: 'The metal or plastic track you pull up and down to close a jacket or backpack.'
        },
        {
          matchType: 'starts',
          answer: 'zero',
          aliases: ['0'],
          clue: 'The round number that means nothing at all, sitting right before one.'
        },
        {
          matchType: 'starts',
          answer: 'zigzag',
          aliases: ['zig-zag', 'zig zag'],
          clue: 'A bumpy line that turns sharply back and forth like a lightning bolt.'
        },
        {
          matchType: 'starts',
          answer: 'zucchini',
          aliases: ['courgette', 'zucchinis'],
          clue: 'A long dark-green garden vegetable that looks a lot like a cucumber and tastes yummy cooked.'
        },
        {
          matchType: 'starts',
          answer: 'zoom',
          aliases: ['zooms', 'zooming'],
          clue: 'To race past super fast, like a toy race car or a blasting rocket ship.'
        },
        {
          matchType: 'contains',
          answer: 'pizza',
          aliases: ['pizzas'],
          clue: 'A round baked treat topped with tomato sauce and melted cheese, sliced into triangles.'
        },
        {
          matchType: 'contains',
          answer: 'puzzle',
          aliases: ['puzzles', 'jigsaw', 'jigsaw puzzle'],
          clue: 'A fun game with lots of little interlocking pieces you fit together to build a whole picture.'
        },
        {
          matchType: 'contains',
          answer: 'lizard',
          aliases: ['lizards'],
          clue: 'A small scaly reptile with four tiny legs and a long tail that loves basking in the sun.'
        },
        {
          matchType: 'contains',
          answer: 'wizard',
          aliases: ['wizards'],
          clue: 'A storybook magic man with a pointy hat and wand who casts wondrous spells.'
        },
        {
          matchType: 'contains',
          answer: 'fuzzy',
          aliases: [],
          clue: 'Soft and fluffy to touch, like a ripe peach, a caterpillar, or a teddy bear.'
        },
        {
          matchType: 'contains',
          answer: 'dizzy',
          aliases: [],
          clue: 'The funny spinning feeling in your head after you twirl around in circles.'
        },
        {
          matchType: 'contains',
          answer: 'buzz',
          aliases: ['buzzes', 'buzzing'],
          clue: 'The humming sound a honeybee makes as it flies from flower to flower.'
        },
        {
          matchType: 'contains',
          answer: 'sneeze',
          aliases: ['sneezes', 'sneezing'],
          clue: 'A big sudden achoo that bursts out of your nose when it feels ticklish.'
        },
        {
          matchType: 'contains',
          answer: 'freeze',
          aliases: ['freezes', 'freezing'],
          clue: 'To turn water into solid ice, or to stand completely still like a statue in a game.'
        },
        {
          matchType: 'contains',
          answer: 'prize',
          aliases: ['prizes'],
          clue: 'A fun toy, ribbon, or trophy you win when you do great in a game or race.'
        },
        {
          matchType: 'contains',
          answer: 'maze',
          aliases: ['mazes'],
          clue: 'A tricky path full of twists and turns where you hunt for the way from start to finish.'
        },
        {
          matchType: 'contains',
          answer: 'pretzel',
          aliases: ['pretzels'],
          clue: 'A crunchy salty baked snack shaped like a twisted knot.'
        },
        {
          matchType: 'contains',
          answer: 'cozy',
          aliases: ['cosy'],
          clue: 'Super warm, snug, and comfy, like curling up under a soft blanket on a chilly day.'
        },
        {
          matchType: 'contains',
          answer: 'bulldozer',
          aliases: ['bulldozers'],
          clue: 'A big yellow construction truck with a giant metal blade in front that pushes piles of dirt.'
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
