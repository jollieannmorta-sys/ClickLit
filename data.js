/* =========================================================
   CLICKLIT – ONE SITE, 8 LEVELS, 8 SETS IN EACH LEVEL
   Teacher Jollie: this is the only file you need to edit to add or change words.
   The activities (read, flash, picture match, build, spell, sort, fill the blank,
   put in order, sentences, quiz, passage) are MADE AUTOMATICALLY from what you write here.

   HOW TO WRITE A SET
   Levels 1-3, 5   { name:"Short a", w:"cat hat map ...", s:["The [cat] sat.", ...] }
                    w = 10 words separated by spaces
                    s = sentences; put [square brackets] around ONE word to make a fill-the-blank
   Level 4 and 8   words are written with hyphens to show syllables: "pen-cil ba-by"
   Level 6         syn / ant / def = pairs written  word=meaning|word=meaning
   Level 7 and 8   p = passage text, q = ["question|choice|choice|choice|number of the right choice"]
                    (right choice counts 0,1,2 - the site shuffles the choices for the pupils)
   ========================================================= */

const SITE = {
  owner: "Teacher Jollie",
  brand: "ClickLit",
  tagline: "Clicking Toward Literacy",
  title: "ClickLit",
  corner: "ClickLit: Clicking Toward Literacy",
  school: "Froilan E. Lopez Elementary School",
  place: "Tayabas City",
  logo: "logo.png"
};

const RANKS = [
  { at: 0,    emoji: "🐣", name: "Baby Bird" },
  { at: 0.05, emoji: "📘", name: "Page Turner" },
  { at: 0.15, emoji: "🌟", name: "Reading Star" },
  { at: 0.35, emoji: "🧙", name: "Word Wizard" },
  { at: 0.6,  emoji: "👑", name: "Reading Hero" },
  { at: 0.85, emoji: "🏆", name: "Reading Champion" }
];

const LEVEL_INFO = [
  { emoji: "🎪", color: "#e8505b", title: "Phonics Park",       desc: "Short vowel sounds: a, e, i, o, u." },
  { emoji: "🏖️", color: "#f08a00", title: "Blend Beach",        desc: "Blends and digraphs: sh, ch, th, st, bl, fr." },
  { emoji: "🌄", color: "#b7791f", title: "Vowel Valley",       desc: "Long vowels and vowel teams: ai, ee, oa, oo." },
  { emoji: "🚂", color: "#17a398", title: "Syllable Station",   desc: "Clap the beats and read longer words." },
  { emoji: "⚓", color: "#2f7de1", title: "Sight Word Harbor",  desc: "Words we see again and again." },
  { emoji: "🏘️", color: "#7b3fe4", title: "Vocabulary Village", desc: "Synonyms, opposites and word meanings." },
  { emoji: "🏝️", color: "#d6409f", title: "Story Island",       desc: "Read stories and answer questions." },
  { emoji: "🏔️", color: "#3d4a99", title: "Grade 6 Summit",     desc: "Long words, real-life topics and longer passages." }
];

const CONTENT = [

/* ===================== LEVEL 1 · SHORT VOWELS ===================== */
[
  { name: "Short a", w: "cat hat map bag can dad fan jam nap van",
    s: ["A [cat] has soft fur and a long tail.", "Dad put the jam in a [bag].", "I use a [map] to find the way.", "The [fan] spins to keep us cool."] },
  { name: "Short e", w: "bed pen hen net red ten web wet leg jet",
    s: ["The [hen] sat on her eggs.", "A spider spins a [web].", "I sleep in my [bed] at night.", "The fish got caught in the [net]."] },
  { name: "Short i", w: "pig sit pin big dig fin kid lip mix win",
    s: ["The [pig] rolls in the mud.", "A fish swims with a [fin].", "Please [sit] on the chair.", "The [kid] ran to the playground."] },
  { name: "Short o", w: "dog top pot hop box fox log mop nod cot",
    s: ["The [dog] barks at the stranger.", "Mom cooks rice in a [pot].", "A frog can [hop] far.", "Use a [mop] to clean the floor."] },
  { name: "Short u", w: "sun cup bus mud nut rug tub hug bug gum",
    s: ["The [sun] is hot and bright.", "I ride the [bus] to school.", "Give Mama a big [hug].", "A [bug] crawled on the leaf."] },
  { name: "a and e", w: "bat men ham rat vet gap pet tag beg set", sort: ["a", "e"],
    s: ["The [vet] helps sick animals.", "A [bat] flies at night.", "I eat [ham] for lunch.", "My [pet] is a small cat."] },
  { name: "i and o", w: "lid hot zip job sip pop kit rib dot lot", sort: ["i", "o"],
    s: ["Put the [lid] on the pot.", "Tea is too [hot] to drink.", "Please [zip] your bag.", "Mom has a [job] at the clinic."] },
  { name: "u and mix", w: "pup run fun jug cut bun rub yam yes zap",
    s: ["The [pup] wags its tail.", "I [run] fast at recess.", "Pour water from the [jug].", "Eat a [yam] with your rice."] }
],

/* ===================== LEVEL 2 · BLENDS & DIGRAPHS ===================== */
[
  { name: "sh", w: "ship shop shed shell fish dish wish rush cash push",
    s: ["The [ship] sails on the sea.", "Mom buys fruit at the [shop].", "A [shell] lies on the sand.", "We cook rice and eat it from a [dish]."] },
  { name: "ch", w: "chip chin chop chat chest much such rich lunch bench",
    s: ["I [chop] onions for soup.", "Your [chin] is part of your face.", "We sit on a [bench] in the park.", "The treasure is in the [chest]."] },
  { name: "th", w: "thin thick thing bath math moth path thank think thumb",
    s: ["A [moth] flew to the light.", "Take a [bath] before bed.", "I [thank] my friend for the gift.", "We walk on the [path] to school."] },
  { name: "wh ck ng", w: "wheel whale duck sock clock rock ring king song long", sort: ["ck", "ng"],
    s: ["A [whale] is a big sea animal.", "The [clock] tells the time.", "I sing a [song] with my class.", "The [duck] swims in the pond."] },
  { name: "l-blends", w: "black blue clap flag flip glad glass plan slip sled",
    s: ["The [flag] waves on the pole.", "Water is in the [glass].", "The sky is [blue].", "I ride my [sled] down the snowy hill."] },
  { name: "r-blends", w: "crab drum frog grab green tree trip brush brick drop",
    s: ["The [frog] lives near the pond.", "A [crab] has two big claws.", "Beat the [drum] with a stick.", "A bird sits in the [tree]."] },
  { name: "s-blends", w: "skip snap spot star stop swim spin snow stem smell",
    s: ["I can [swim] in the pool.", "A [star] twinkles at night.", "[Snow] is cold and white.", "Please [stop] at the red light."] },
  { name: "end blends", w: "hand lamp tent nest milk desk gift jump pond belt",
    s: ["Birds sleep in a [nest].", "We camp in a [tent].", "A cow gives us [milk].", "A frog can [jump] high."] }
],

/* ===================== LEVEL 3 · LONG VOWELS & VOWEL TEAMS ===================== */
[
  { name: "a_e", w: "cake lake game name make gate plate snake wave shape",
    s: ["I bake a [cake] for Lola's birthday.", "A [snake] slides on the ground.", "We swim in the [lake].", "Open the [gate] to come in."] },
  { name: "i_e o_e igh", w: "kite bike five nose home bone rope night light high",
    s: ["I fly a [kite] on a windy day.", "The stars shine at [night].", "Turn on the [light] to read.", "A dog chews a [bone]."] },
  { name: "ai and ay", w: "rain mail tail train snail day play stay tray gray", sort: ["ai", "ay"],
    s: ["A [snail] moves very slowly.", "We ride a [train] to the city.", "I [play] with my friends.", "The [mail] carrier brings letters."] },
  { name: "ee and ea", w: "tree feet seed green sheep eat leaf beach team seat", sort: ["ee", "ea"],
    s: ["A [sheep] has thick wool.", "Plant a [seed] in the soil.", "We [eat] lunch at noon.", "A [leaf] falls from the tree."] },
  { name: "oa ow ie oe", w: "boat coat road soap snow grow slow pie tie toe",
    s: ["We sail in a [boat].", "Wear a [coat] when it is cold.", "Wash your hands with [soap].", "Seeds [grow] into plants."] },
  { name: "oo and ou", w: "moon food pool room cloud house mouse out cow town", sort: ["oo", "ou"],
    s: ["The [moon] shines at night.", "A [mouse] likes cheese.", "A [cloud] floats in the sky.", "We swim in the [pool]."] },
  { name: "oi oy aw", w: "coin oil boil soil boy toy joy paw saw draw", sort: ["oi", "oy"],
    s: ["I put a [coin] in my bank.", "A cat has a soft [paw].", "The [boy] kicks the ball.", "Use a [saw] to cut wood."] },
  { name: "ar or er ir ur", w: "car star farm barn corn fork bird girl turn nurse",
    s: ["A [barn] is on the farm.", "Use a [fork] to eat.", "A [bird] has two wings.", "The [nurse] helps sick people."] }
],

/* ===================== LEVEL 4 · SYLLABLES (hyphens = beats) ===================== */
[
  { name: "Two beats", w: "pen-cil ba-by pa-per ta-ble rab-bit sis-ter win-dow bas-ket pock-et mon-key",
    s: ["I write with a [pencil].", "The [baby] is sleeping.", "A [rabbit] hops in the garden.", "She puts fruit in a [basket]."] },
  { name: "Two or three", w: "ti-ger ba-na-na to-ma-to ca-me-ra el-e-phant hos-pi-tal but-ter-fly pic-ture can-dle mu-sic",
    s: ["A [tiger] has black stripes.", "A [banana] is a yellow fruit.", "A [butterfly] has colorful wings.", "A [camera] takes photos."] },
  { name: "Animals", w: "li-on ze-bra pan-da par-rot dol-phin tur-tle chick-en kan-ga-roo ca-ra-bao croc-o-dile",
    s: ["A [carabao] helps the farmer.", "A [parrot] can copy words.", "A [dolphin] swims in the sea.", "A [turtle] carries a shell."] },
  { name: "School", w: "ru-ler teach-er les-son book-bag note-book cray-on play-ground can-teen re-cess li-brar-y",
    s: ["The [teacher] reads a story.", "I eat snacks in the [canteen].", "We play at the [playground].", "Write in your [notebook]."] },
  { name: "Food", w: "man-go choc-o-late spa-ghet-ti sand-wich cook-ie pop-corn wa-ter-mel-on pine-ap-ple cu-cum-ber veg-e-ta-ble",
    s: ["A [mango] is sweet and yellow.", "Eat your [vegetable] to grow strong.", "We cook [spaghetti] for the party.", "I like [popcorn] at the movies."] },
  { name: "People at work", w: "far-mer doc-tor fish-er-man driv-er bak-er sing-er den-tist en-gi-neer fire-fight-er pi-lot",
    s: ["A [doctor] helps sick people.", "The [baker] makes bread.", "A [fisherman] catches fish.", "The [pilot] flies the plane."] },
  { name: "Nature", w: "riv-er moun-tain wa-ter-fall rain-bow vol-ca-no for-est flow-er thun-der sun-shine o-cean",
    s: ["A [rainbow] has many colors.", "Water flows in the [river].", "A [volcano] can erupt.", "The [flower] smells sweet."] },
  { name: "Action words", w: "run-ning jump-ing danc-ing hap-py beau-ti-ful won-der-ful qui-et-ly care-ful-ly fun-ny ex-cit-ed",
    s: ["We are [excited] for the field trip.", "The [beautiful] flower has bright petals.", "Walk [carefully] on the wet floor.", "The clown is very [funny]."] }
],

/* ===================== LEVEL 5 · SIGHT WORDS ===================== */
[
  { name: "Sight words 1", w: "said was they have from what were there when your",
    s: ["She said that it was fun.", "They have a big dog.", "What were you doing there?", "Tell me when you are ready."] },
  { name: "Sight words 2", w: "could would should their these those other which where after",
    s: ["We could go after school.", "Where are their books?", "Which of these is yours?", "You should help the other children."] },
  { name: "Sight words 3", w: "because friend people thought through enough another between children world",
    s: ["My friend helps other people.", "I thought it was easy.", "We walked through the park.", "There is enough food for the children."] },
  { name: "Sight words 4", w: "about above been again every never often under while along",
    s: ["I have been here again.", "The bird flew above the trees.", "We often walk along the river.", "Every child reads about animals."] },
  { name: "Sight words 5", w: "always before around together almost already also during family second",
    s: ["We always eat together.", "Wash your hands before you eat.", "My family is almost ready.", "Sit around the table and listen."] },
  { name: "Sight words 6", w: "ready surprise whole write great first answer remember change country",
    s: ["Write the answer first.", "The whole class got a surprise.", "Remember to change your shirt.", "The Philippines is a great country."] },
  { name: "Sight words 7", w: "school mother father brother sister water number animal picture morning",
    s: ["My mother wakes up in the morning.", "My brother and sister go to school.", "Draw a picture of an animal.", "Drink water and write the number."] },
  { name: "Sight words 8", w: "really usually sometimes different beautiful important favorite finally suddenly believe",
    s: ["I usually read in the morning.", "It is really important to practice.", "Sometimes my favorite song is different.", "Finally the beautiful bird flew away."] }
],

/* ===================== LEVEL 6 · VOCABULARY ===================== */
[
  { name: "Feelings",
    syn: "glad=happy|angry=mad|scared=afraid|sad=unhappy|tired=sleepy|calm=peaceful",
    ant: "love=hate|proud=ashamed|excited=bored|relaxed=nervous|joyful=gloomy|hopeful=hopeless",
    def: "lonely=feeling alone|grateful=thankful for kindness|nervous=worried and a little afraid|curious=wanting to know more|embarrassed=feeling shy after a mistake|cheerful=full of joy",
    s: ["I felt [grateful] when my friend helped me.", "The [curious] cat peeked into the box.", "He was [lonely] because he had no one to play with.", "She was [nervous] before the big test."] },
  { name: "Size and amount",
    syn: "big=large|tiny=little|huge=giant|many=numerous|enough=sufficient|whole=entire",
    ant: "tall=short|wide=narrow|heavy=light|thick=thin|full=empty|more=less",
    def: "enormous=very, very big|slender=thin in a graceful way|several=more than two but not many|plenty=more than enough|average=usual or in the middle|scarce=hard to find, very little",
    s: ["An elephant is [enormous].", "There is [plenty] of food for everyone.", "Gold is [scarce] because it is hard to find.", "I have [several] pencils: one, two, three, four."] },
  { name: "Speed and time",
    syn: "fast=quick|soon=shortly|begin=start|finish=end|often=frequently|rest=relax",
    ant: "early=late|before=after|always=never|day=night|young=old|past=future",
    def: "sudden=happening quickly without warning|gradually=little by little|frequently=happening many times|immediately=right now, without waiting|temporary=lasting only a short time|ancient=very, very old",
    s: ["A [sudden] noise made me jump.", "The plant grew [gradually], a little each day.", "Please come [immediately]; it is urgent.", "The [ancient] temple is thousands of years old."] },
  { name: "Describing people",
    syn: "smart=clever|brave=courageous|honest=truthful|funny=amusing|polite=respectful|strong=mighty",
    ant: "kind=cruel|generous=selfish|lazy=hardworking|shy=outgoing|noisy=quiet|tidy=messy",
    def: "patient=able to wait calmly|responsible=can be trusted to do duties|creative=good at making new ideas|stubborn=refusing to change one's mind|humble=not proud of oneself|cooperative=willing to work with others",
    s: ["A [patient] person waits calmly in line.", "Jun is [responsible]; he always does his chores.", "The [creative] girl made a robot from boxes.", "The [stubborn] donkey would not move."] },
  { name: "Action words",
    syn: "walk=stroll|shout=yell|throw=toss|grab=snatch|speak=talk|fix=repair",
    ant: "push=pull|open=close|buy=sell|give=take|laugh=cry|lift=drop",
    def: "whisper=speak very softly|sprint=run very fast for a short distance|gather=bring together|investigate=look into carefully to find facts|collapse=fall down suddenly|hesitate=pause before acting",
    s: ["I [whisper] so I do not wake the baby.", "The runner will [sprint] to the finish line.", "We [gather] shells on the beach.", "The detective will [investigate] the case."] },
  { name: "Nature words",
    syn: "shore=coast|stream=brook|jungle=rainforest|hill=mound|storm=tempest|rock=stone",
    ant: "wet=dry|hot=cold|sunny=cloudy|calm=stormy|high=low|north=south",
    def: "habitat=the natural home of an animal|erosion=wearing away of soil or rock|drought=a long time without rain|fertile=good for growing plants|nocturnal=active at night|migrate=move to another place for the season",
    s: ["Bats are [nocturnal]; they hunt at night.", "Birds [migrate] to warmer places in winter.", "Crops died during the [drought].", "The soil is [fertile], so rice grows well."] },
  { name: "School words",
    syn: "test=exam|job=task|error=mistake|pupil=student|correct=right|hint=clue",
    ant: "question=answer|easy=difficult|include=exclude|win=lose|teach=learn|ask=reply",
    def: "textbook=a book used to study a subject|schedule=a list of times for activities|assignment=work given by a teacher|dictionary=a book that gives word meanings|attendance=being present in class|discussion=talking about a topic together",
    s: ["Check the [schedule] to see when recess starts.", "Use a [dictionary] to find the meaning of a word.", "Our [assignment] is due on Monday.", "Open your [textbook] to page ten."] },
  { name: "Thinking words",
    syn: "think=ponder|understand=comprehend|decide=choose|remember=recall|imagine=envision|explain=describe",
    ant: "agree=disagree|certain=doubtful|true=false|wise=foolish|accept=refuse|simple=complex",
    def: "predict=say what will happen|compare=find how things are alike|conclude=decide after thinking|evidence=facts that show something is true|opinion=what a person thinks or feels|summarize=tell the main ideas briefly",
    s: ["I [predict] it will rain because the sky is dark.", "Let us [compare] the two stories.", "Your answer needs [evidence] from the text.", "In my [opinion], the movie was great."] }
],

/* ===================== LEVEL 7 · STORIES & COMPREHENSION ===================== */
[
  { name: "The Missing Slipper", art: "🩴🐶🛏️🏠",
    p: "Ana woke up early on Saturday. She looked under her bed for her pink slipper, but it was gone. She checked the kitchen and the sala. Then she heard a soft chewing sound near the door. Her puppy, Bongbong, was lying on the mat with the slipper between his paws. Ana laughed and took it back. “Next time, I will keep you in the yard,” she said. Bongbong wagged his tail and licked her hand.",
    q: ["When did Ana wake up?|Early on Saturday|Late on Sunday|At night|0", "What was Ana looking for?|Her bag|Her pink slipper|Her puppy|1", "Where did Ana find it?|Under her bed|In the kitchen|Near the door with Bongbong|2", "What is Bongbong?|A cat|A puppy|A bird|1", "What did Ana do when she found the slipper?|She cried|She laughed and took it back|She ran away|1"] },
  { name: "Life of a Butterfly", art: "🥚🐛🌿🦋",
    p: "A butterfly begins life as a tiny egg on a leaf. Soon a caterpillar hatches and eats leaves all day. It grows bigger and bigger. Then the caterpillar hangs from a twig and forms a chrysalis. Inside, its body slowly changes. After about two weeks, a butterfly comes out. It rests while its wet wings dry. Then it flies away to find flowers.",
    q: ["Where does a butterfly begin life?|In a flower|As an egg on a leaf|In a river|1", "What does the caterpillar eat?|Leaves|Honey|Seeds|0", "What forms after the caterpillar hangs from a twig?|A nest|A chrysalis|A web|1", "About how long does it stay in the chrysalis?|Two days|Two weeks|Two years|1", "What does the butterfly do while its wings dry?|Flies|Eats|Rests|2"] },
  { name: "Nico's First Day", art: "🏫🎒🌳🤝",
    p: "Nico was nervous on his first day in a new school. He did not know anyone. At recess he sat alone under the acacia tree. A boy named Paolo came over and asked, “Do you want to play tumbang preso?” Nico smiled and said yes. They played until the bell rang. When Nico went home, he told his mother, “I made a friend today!”",
    q: ["How did Nico feel at first?|Nervous|Angry|Sleepy|0", "Where did Nico sit at recess?|Under the acacia tree|In the library|On the stage|0", "What game did Paolo invite him to play?|Tumbang preso|Chess|Hide and seek|0", "How long did they play?|Until the bell rang|All night|For one minute|0", "What did Nico tell his mother?|He was lost|He made a friend|He lost his bag|1"] },
  { name: "The Water Cycle", art: "☀️🌊☁️🌧️",
    p: "Water on Earth keeps moving in a cycle. The sun heats water in seas and rivers, and it rises into the air as vapor. This is called evaporation. High in the sky, the vapor cools and turns into tiny drops that form clouds. This is condensation. When the drops get heavy, they fall as rain. This is precipitation. The rain flows back into rivers and seas, and the cycle begins again.",
    q: ["What heats the water in seas and rivers?|The moon|The sun|The wind|1", "What is it called when water rises as vapor?|Evaporation|Condensation|Precipitation|0", "What forms when vapor cools?|Clouds|Rocks|Lava|0", "What is precipitation?|Water falling from clouds|Water rising up|Water freezing|0", "Why is it called a cycle?|It happens only once|It repeats again and again|It only happens in rivers|1"] },
  { name: "The Lost Purse", art: "👛🚌🪪🙏",
    p: "Marites found a small purse on the jeepney seat. Inside were some coins and an ID card. She could have kept the coins, but she knew the purse belonged to someone. She read the name on the ID and told the driver. The driver called the owner, Aling Cora. Aling Cora was very thankful. She said, “Honest children like you make our town a better place.”",
    q: ["Where did Marites find the purse?|On a jeepney seat|In school|At the market|0", "What was inside the purse?|Coins and an ID card|Candy|A phone|0", "What did Marites do?|Kept the coins|Told the driver|Threw it away|1", "Which word best describes Marites?|Honest|Lazy|Greedy|0", "Why was Aling Cora thankful?|She got her purse back|She won a prize|She met a friend|0"] },
  { name: "Why We Need Sleep", art: "😴🌙🛏️🧠",
    p: "Sleep gives your body time to rest and grow. While you sleep, your brain sorts out what you learned during the day. Children aged six to twelve need about nine to twelve hours of sleep each night. Without enough sleep, you may feel grumpy and find it hard to focus in class. To sleep well, go to bed at the same time every night and turn off screens an hour before bedtime.",
    q: ["What does the brain do while you sleep?|It stops working|It sorts what you learned|It plays games|1", "How many hours do children aged six to twelve need?|Four to five|Nine to twelve|Fifteen|1", "What may happen without enough sleep?|You grow taller|You feel grumpy and cannot focus|You run faster|1", "Which is a tip for sleeping well?|Watch TV in bed|Go to bed at the same time|Drink coffee|1", "What is the passage mainly about?|Why sleep is important|How to cook rice|How to play games|0"] },
  { name: "Bayanihan", art: "🏠🤝🍉🇵🇭",
    p: "In the old days, when a family moved to a new home, the whole neighborhood helped. Strong men lifted the bamboo house and carried it on their shoulders. Women and children brought food and cold drinks. Everyone worked together and shared the joy. This practice is called bayanihan. Today, Filipinos still show bayanihan when they help neighbors after a typhoon or share food during hard times.",
    q: ["What did neighbors carry in bayanihan?|A bamboo house|A boat|A tree|0", "What did women and children bring?|Tools|Food and cold drinks|Bamboo|1", "What does bayanihan show?|Working together|Winning a game|Being alone|0", "When do Filipinos show bayanihan today?|After a typhoon|Only on holidays|Never|0", "Which is an example of bayanihan today?|Sharing food with neighbors in need|Keeping toys to yourself|Staying inside|0"] },
  { name: "Why Volcanoes Erupt", art: "🌋🔥🪨💨",
    p: "Deep under the ground, rock is so hot that it melts. This melted rock is called magma. Because magma is lighter than the rock around it, it slowly rises. Gas inside the magma builds pressure, like a shaken bottle of soda. When the pressure is too strong, the magma bursts out through an opening called a crater. Once outside, magma is called lava. The Philippines has many volcanoes, including Mayon and Taal.",
    q: ["What is melted rock under the ground called?|Lava|Magma|Ash|1", "Why does magma rise?|It is lighter than the rock around it|It is cold|It is blue|0", "What builds pressure inside magma?|Gas|Water|Wind|0", "What is magma called after it comes out?|Crater|Lava|Gas|1", "Which volcanoes are named in the passage?|Mayon and Taal|Pinatubo and Apo|Kanlaon and Bulusan|0"] }
],

/* ===================== LEVEL 8 · GRADE 6 SUMMIT ===================== */
[
  { name: "Environment", art: "🌍♻️🐢🌳",
    w: "en-vi-ron-ment pol-lu-tion re-new-a-ble con-ser-va-tion e-co-sys-tem de-for-es-ta-tion cli-mate bi-o-di-ver-si-ty",
    s: ["[Pollution] makes our rivers dirty.", "Solar power is a [renewable] source of energy.", "[Deforestation] destroys the homes of many animals.", "Each [ecosystem] has plants, animals and weather working together."],
    p: "Plastic waste is a growing problem in the Philippines. Many bottles and bags end up in rivers and finally reach the sea, where fish and turtles may mistake them for food. Communities can help by following the three Rs: reduce, reuse and recycle. Bringing a cloth bag to the market and using a refillable bottle are simple habits that protect the environment. Small actions, when done by many people, can make a big difference.",
    q: ["Where does plastic waste often end up?|In the sea|In the sky|In the forest|0", "What may sea animals mistake plastic for?|Food|Toys|Rocks|0", "What are the three Rs?|Read, write, run|Reduce, reuse, recycle|Rain, river, rock|1", "What is the main idea?|Small actions can protect the environment|Plastic is useful|Fish are big|0"] },
  { name: "Technology", art: "💻🔒🌐📱",
    w: "dig-i-tal in-ter-net in-for-ma-tion tech-nol-o-gy pass-word cy-ber-bul-ly-ing re-search pri-va-cy",
    s: ["Never share your [password] with anyone.", "[Technology] helps us learn and communicate.", "We [research] a topic before we write a report.", "Keep your [privacy] by not posting your address online."],
    p: "The internet lets us find information in seconds, but not everything online is true. Before sharing a post, good digital citizens check the source and ask, “Who wrote this?” They also protect their privacy by keeping passwords secret and never sharing their home address. If someone is unkind online, they do not reply. Instead, they tell a trusted adult. Using technology wisely keeps everyone safe.",
    q: ["What should you check before sharing a post?|The source|The color|The length|0", "What should you keep secret?|Passwords|Your favorite game|Your name|0", "What should you do if someone is unkind online?|Reply angrily|Tell a trusted adult|Ignore your parents|1", "What does “wisely” mean?|With good sense|Very fast|Loudly|0"] },
  { name: "Health", art: "🥗🏃💧🧼",
    w: "nu-tri-tion ex-er-cise bal-anced vi-ta-min hy-giene in-fec-tion med-i-cine ex-haust-ed",
    s: ["[Exercise] makes the heart and muscles strong.", "[Vitamin] C in oranges helps fight colds.", "Washing hands is good [hygiene].", "A [balanced] meal includes rice, fish and vegetables."],
    p: "A healthy body needs three things: good food, exercise and rest. A balanced meal has rice for energy, fish or egg for protein, and vegetables for vitamins. Children should be active for at least one hour a day by playing, biking or dancing. Drinking clean water and washing hands before eating also keep germs away. Healthy habits are easier to build when the whole family practices them together.",
    q: ["What does rice give the body?|Energy|Vitamins|Protein|0", "How long should children be active each day?|At least one hour|Five minutes|Ten hours|0", "What keeps germs away?|Washing hands|Sleeping late|Eating candy|0", "Which is NOT mentioned as a healthy habit?|Watching TV all day|Drinking clean water|Exercise|0"] },
  { name: "Community", art: "🏘️🗳️🤝🧹",
    w: "cit-i-zen gov-ern-ment re-spon-si-bil-i-ty vol-un-teer com-mu-ni-ty de-moc-ra-cy tra-di-tion lead-er-ship",
    s: ["A good [citizen] obeys the law and helps others.", "Every [volunteer] gives time without being paid.", "The barangay is a small [community].", "Voting is part of [democracy]."],
    p: "Every barangay has leaders who work for the people. The barangay captain and councilors make plans for clean streets, safe roads and community programs. But a community is not built by leaders alone. Citizens also have responsibilities. They follow rules, join clean-up drives and help neighbors in need. When leaders and citizens cooperate, the community becomes peaceful and progressive.",
    q: ["Who works for the people in a barangay?|Leaders like the captain and councilors|Only teachers|Only visitors|0", "Which is a responsibility of citizens?|Joining clean-up drives|Throwing garbage|Breaking rules|0", "What happens when leaders and citizens cooperate?|The community becomes peaceful and progressive|Nothing changes|There is more trouble|0", "Which word means “working together”?|Cooperate|Argue|Wander|0"] },
  { name: "Money", art: "🪙🐖🛒🐟",
    w: "bud-get sav-ings in-come ex-pense en-tre-pre-neur e-con-o-my prof-it nec-es-sary",
    s: ["A [budget] shows how we plan to spend money.", "Put some of your allowance in [savings].", "A [necessary] item is something we need, like food.", "The seller made a [profit] of fifty pesos."],
    p: "Mang Ben sells fish at the market. Each day he counts his income and subtracts his expenses, like ice and fare. What is left is his profit. He saves a small amount every day in a coin bank. After six months, he had enough to buy a bigger cooler. Mang Ben says, “Saving is like planting a seed. It takes time, but it grows.”",
    q: ["What does Mang Ben sell?|Fish|Rice|Shoes|0", "What is profit?|What is left after expenses|The cost of ice|The market name|0", "What did Mang Ben buy after six months?|A bigger cooler|A house|A bicycle|0", "What does he compare saving to?|Planting a seed|Catching a fish|Running a race|0"] },
  { name: "Science", art: "🔬🌱🧪🍎",
    w: "ex-per-i-ment hy-poth-e-sis ob-ser-va-tion mi-cro-scope tem-per-a-ture grav-i-ty pho-to-syn-the-sis con-clu-sion",
    s: ["A scientist writes a [hypothesis] before an experiment.", "We use a [microscope] to see tiny cells.", "[Gravity] pulls objects toward the Earth.", "Plants make food through [photosynthesis]."],
    p: "Rina wanted to know if plants need light to grow. She placed two bean seedlings in separate boxes. One box had a window and the other was closed. After one week, she measured both plants. The plant near the window was tall and green, while the plant in the dark was pale and short. Rina concluded that plants need light to grow well.",
    q: ["What did Rina want to find out?|If plants need light to grow|If plants need music|If plants need toys|0", "How many seedlings did she use?|Two|Five|One|0", "How did the plant in the dark look?|Pale and short|Tall and green|Purple|0", "What was her conclusion?|Plants need light to grow well|Plants grow best in the dark|Beans are tasty|0"] },
  { name: "Culture", art: "🎉🌾🇵🇭🎭",
    w: "fes-ti-val tra-di-tion-al her-i-tage cel-e-bra-tion na-tion-al in-de-pen-dence lan-guage cos-tume",
    s: ["The [festival] has colorful costumes and dancing.", "Our [language] connects us to our culture.", "The town [celebration] ends with fireworks.", "[Heritage] is what we receive from our ancestors."],
    p: "Every May, the town of Lucban in Quezon celebrates the Pahiyas festival to thank San Isidro Labrador for a good harvest. Houses are decorated with colorful rice wafers called kiping, along with fruits and vegetables. Visitors walk along the streets to admire the decorations. For many Filipinos, a festival is not only fun. It shows gratitude, faith and pride in our heritage.",
    q: ["Where is the Pahiyas festival held?|Lucban, Quezon|Manila|Cebu|0", "What are the colorful rice wafers called?|Kiping|Puto|Bibingka|0", "Why is the festival celebrated?|To thank San Isidro Labrador for a good harvest|To start school|To welcome summer|0", "What does a festival show?|Gratitude, faith and pride|Anger|Fear|0"] },
  { name: "Reading skills", art: "📚🧐✍️💡",
    w: "char-ac-ter set-ting con-flict res-o-lu-tion nar-ra-tor sum-ma-ry in-fer-ence au-thor",
    s: ["The [setting] tells where and when a story happens.", "A [character] is a person or animal in a story.", "The problem in a story is called the [conflict].", "A [summary] tells the main points in a few sentences."],
    p: "When we read, we do more than say the words. Good readers ask, “Who is the character? Where is the setting? What is the problem?” They also make inferences, which means they use clues in the text and what they already know to figure out ideas the author did not say directly. After reading, they write a short summary to show that they understood. Reading is thinking.",
    q: ["What do good readers ask while reading?|Who, where and what is the problem?|How fast can I read?|Which page is longest?|0", "What is an inference?|A guess using clues and what you know|A copy of the text|A picture|0", "What do readers write after reading?|A short summary|A song|A map|0", "What does “Reading is thinking” mean?|Readers must think about the text|Readers must not talk|Reading is easy|0"] }
]

];

/* Pictures shown with words (add more any time: word:"emoji") */
const PICS = {
  cat:"🐱",hat:"🎩",map:"🗺️",bag:"👜",can:"🥫",van:"🚐",bed:"🛏️",pen:"🖊️",hen:"🐔",net:"🥅",web:"🕸️",leg:"🦵",jet:"✈️",
  pig:"🐷",pin:"📌",kid:"🧒",lip:"👄",win:"🏆",dog:"🐶",pot:"🍲",box:"📦",fox:"🦊",log:"🪵",cot:"🛏️",
  sun:"☀️",cup:"☕",bus:"🚌",nut:"🥜",tub:"🛁",hug:"🤗",bug:"🐛",bat:"🦇",ham:"🍖",rat:"🐀",pup:"🐕",run:"🏃",yam:"🍠",
  ship:"🚢",shop:"🏪",shell:"🐚",fish:"🐟",dish:"🍽️",chest:"🧰",lunch:"🍱",bath:"🛀",thumb:"👍",whale:"🐋",wheel:"🛞",duck:"🦆",
  sock:"🧦",clock:"🕐",rock:"🪨",ring:"💍",king:"🤴",song:"🎵",flag:"🚩",glass:"🥛",blue:"🔵",sled:"🛷",frog:"🐸",crab:"🦀",
  drum:"🥁",tree:"🌳",brick:"🧱",green:"🟢",star:"⭐",swim:"🏊",snow:"❄️",stop:"🛑",tent:"⛺",nest:"🪺",milk:"🥛",hand:"✋",
  lamp:"💡",gift:"🎁",jump:"🤸",
  cake:"🎂",lake:"🏞️",game:"🎮",snake:"🐍",wave:"🌊",kite:"🪁",bike:"🚲",nose:"👃",home:"🏠",bone:"🦴",night:"🌙",light:"🔆",
  rain:"🌧️",mail:"📬",train:"🚆",snail:"🐌",sheep:"🐑",feet:"🦶",seed:"🌱",leaf:"🍃",beach:"🏖️",boat:"⛵",coat:"🧥",road:"🛣️",
  soap:"🧼",pie:"🥧",moon:"🌙",cloud:"☁️",house:"🏠",mouse:"🐭",cow:"🐄",town:"🏘️",coin:"🪙",oil:"🛢️",boy:"👦",toy:"🧸",
  paw:"🐾",saw:"🪚",car:"🚗",farm:"🚜",corn:"🌽",fork:"🍴",bird:"🐦",girl:"👧",
  pencil:"✏️",baby:"👶",paper:"📄",rabbit:"🐰",window:"🪟",basket:"🧺",monkey:"🐒",tiger:"🐯",banana:"🍌",tomato:"🍅",camera:"📷",
  elephant:"🐘",hospital:"🏥",butterfly:"🦋",picture:"🖼️",candle:"🕯️",music:"🎵",lion:"🦁",zebra:"🦓",panda:"🐼",parrot:"🦜",
  dolphin:"🐬",turtle:"🐢",chicken:"🐔",kangaroo:"🦘",carabao:"🐃",crocodile:"🐊",ruler:"📏",teacher:"🧑‍🏫",crayon:"🖍️",
  playground:"🛝",notebook:"📓",library:"📚",mango:"🥭",chocolate:"🍫",spaghetti:"🍝",sandwich:"🥪",cookie:"🍪",popcorn:"🍿",
  watermelon:"🍉",pineapple:"🍍",cucumber:"🥒",vegetable:"🥦",farmer:"🧑‍🌾",doctor:"🧑‍⚕️",fisherman:"🎣",singer:"🎤",dentist:"🦷",
  engineer:"👷",firefighter:"🧑‍🚒",pilot:"🧑‍✈️",river:"🏞️",mountain:"⛰️",rainbow:"🌈",volcano:"🌋",forest:"🌲",flower:"🌸",
  thunder:"⛈️",sunshine:"🌞",ocean:"🌊",dancing:"💃",running:"🏃"
};

/* Small picture banners above passages (only used where listed) */
const ART = {};
