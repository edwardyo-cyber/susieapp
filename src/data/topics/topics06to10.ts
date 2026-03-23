import { Topic, Lesson } from '../../types';

// ============================================================
// TOPIC 6: Asking for Directions (道を聞く)
// ============================================================

const directionsTopic: Topic = {
  id: 'directions',
  title: 'Asking for Directions',
  titleJp: '道を聞く',
  description: 'Find your way around town by asking for and understanding directions',
  icon: '🗺️',
  lessonIds: [
    'directions-01',
    'directions-02',
    'directions-03',
    'directions-04',
    'directions-05',
    'directions-06',
    'directions-07',
    'directions-08',
    'directions-09',
    'directions-10',
  ],
};

const directionsLessons: Lesson[] = [
  // --- Directions Lesson 1: Asking where something is ---
  {
    id: 'directions-01',
    topicId: 'directions',
    title: 'Asking Where Something Is',
    titleJp: '場所を聞く',
    description: 'Learn to ask where places are located',
    order: 1,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、駅はどこですか？',
        romaji: 'Sumimasen, eki wa doko desu ka?',
        english: 'Excuse me, where is the station?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: '駅はあちらですよ。',
        romaji: 'Eki wa achira desu yo.',
        english: 'The station is over there.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'あちらですか？遠いですか？',
        romaji: 'Achira desu ka? Tooi desu ka?',
        english: 'Over there? Is it far?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: 'いいえ、近いです。歩いて五分ぐらいです。',
        romaji: 'Iie, chikai desu. Aruite gofun gurai desu.',
        english: 'No, it\'s close. About five minutes on foot.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。助かります。',
        romaji: 'Arigatou gozaimasu. Tasukarimasu.',
        english: 'Thank you. That\'s a big help.',
      },
    ],
    vocabulary: [
      { japanese: '駅', romaji: 'eki', english: 'Station', partOfSpeech: 'noun' },
      { japanese: 'どこ', romaji: 'doko', english: 'Where', partOfSpeech: 'pronoun' },
      { japanese: 'あちら', romaji: 'achira', english: 'Over there (polite)', partOfSpeech: 'pronoun' },
      { japanese: '近い', romaji: 'chikai', english: 'Close / near', partOfSpeech: 'adjective' },
      { japanese: '助かります', romaji: 'tasukarimasu', english: 'That helps / I appreciate it', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜はどこですか (wa doko desu ka) — Asking Where',
        content: 'Place the topic before は and follow with どこですか to ask where something is located.',
        example: { japanese: '駅はどこですか？', romaji: 'Eki wa doko desu ka?', english: 'Where is the station?' },
      },
      {
        title: '歩いて (aruite) — On Foot',
        content: '歩いて is the te-form of 歩く (aruku, to walk). Combined with a time expression, it indicates travel time by foot.',
        example: { japanese: '歩いて五分です。', romaji: 'Aruite gofun desu.', english: 'It\'s five minutes on foot.' },
      },
    ],
  },

  // --- Directions Lesson 2: Understanding left/right/straight ---
  {
    id: 'directions-02',
    topicId: 'directions',
    title: 'Left, Right, and Straight',
    titleJp: '左・右・まっすぐ',
    description: 'Understand basic directional instructions',
    order: 2,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、郵便局はどう行きますか？',
        romaji: 'Sumimasen, yuubinkyoku wa dou ikimasu ka?',
        english: 'Excuse me, how do I get to the post office?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: 'この道をまっすぐ行ってください。',
        romaji: 'Kono michi wo massugu itte kudasai.',
        english: 'Please go straight on this road.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'まっすぐですね。それから？',
        romaji: 'Massugu desu ne. Sorekara?',
        english: 'Straight, right. And then?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: '二つ目の信号を左に曲がってください。右側にあります。',
        romaji: 'Futatsu-me no shingou wo hidari ni magatte kudasai. Migigawa ni arimasu.',
        english: 'Turn left at the second traffic light. It\'s on the right side.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '左に曲がって、右側ですね。ありがとうございます。',
        romaji: 'Hidari ni magatte, migigawa desu ne. Arigatou gozaimasu.',
        english: 'Turn left, then on the right. Thank you.',
      },
    ],
    vocabulary: [
      { japanese: '左', romaji: 'hidari', english: 'Left', partOfSpeech: 'noun' },
      { japanese: '右', romaji: 'migi', english: 'Right', partOfSpeech: 'noun' },
      { japanese: 'まっすぐ', romaji: 'massugu', english: 'Straight', partOfSpeech: 'adverb' },
      { japanese: '信号', romaji: 'shingou', english: 'Traffic light', partOfSpeech: 'noun' },
      { japanese: '曲がる', romaji: 'magaru', english: 'To turn', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜に曲がってください (ni magatte kudasai) — Please Turn',
        content: 'Use a direction (左/右) + に曲がってください to ask someone to turn left or right.',
        example: { japanese: '左に曲がってください。', romaji: 'Hidari ni magatte kudasai.', english: 'Please turn left.' },
      },
      {
        title: '〜つ目 (tsume) — Ordinal Counter',
        content: 'Add 目 after a counter to make it ordinal. 二つ目 means "the second one."',
        example: { japanese: '二つ目の信号', romaji: 'Futatsu-me no shingou', english: 'The second traffic light' },
      },
    ],
  },

  // --- Directions Lesson 3: How far is it? ---
  {
    id: 'directions-03',
    topicId: 'directions',
    title: 'How Far Is It?',
    titleJp: 'どのくらいかかりますか',
    description: 'Ask about distance and travel time',
    order: 3,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、東京タワーまでどのくらいかかりますか？',
        romaji: 'Sumimasen, Toukyou Tawaa made dono kurai kakarimasu ka?',
        english: 'Excuse me, how long does it take to Tokyo Tower?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: '歩いて二十分ぐらいです。',
        romaji: 'Aruite nijuppun gurai desu.',
        english: 'About twenty minutes on foot.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ちょっと遠いですね。バスで行けますか？',
        romaji: 'Chotto tooi desu ne. Basu de ikemasu ka?',
        english: 'That\'s a bit far. Can I go by bus?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: 'はい、バスで五分ぐらいです。バス停はあそこです。',
        romaji: 'Hai, basu de gofun gurai desu. Basutei wa asoko desu.',
        english: 'Yes, about five minutes by bus. The bus stop is over there.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'バスで行きます。ありがとうございます！',
        romaji: 'Basu de ikimasu. Arigatou gozaimasu!',
        english: 'I\'ll go by bus. Thank you!',
      },
    ],
    vocabulary: [
      { japanese: 'どのくらい', romaji: 'dono kurai', english: 'How long / how much', partOfSpeech: 'phrase' },
      { japanese: 'かかる', romaji: 'kakaru', english: 'To take (time/money)', partOfSpeech: 'verb' },
      { japanese: '遠い', romaji: 'tooi', english: 'Far', partOfSpeech: 'adjective' },
      { japanese: 'バス停', romaji: 'basutei', english: 'Bus stop', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜までどのくらいかかりますか — How Long Does It Take To~',
        content: 'Use [destination] + まで + どのくらいかかりますか to ask how long it takes to reach a place.',
        example: { japanese: '駅までどのくらいかかりますか？', romaji: 'Eki made dono kurai kakarimasu ka?', english: 'How long does it take to the station?' },
      },
      {
        title: '〜で (de) — By Means Of',
        content: 'で after a transportation method indicates "by" that method. バスで means "by bus."',
        example: { japanese: 'バスで行きます。', romaji: 'Basu de ikimasu.', english: 'I\'ll go by bus.' },
      },
    ],
  },

  // --- Directions Lesson 4: Finding a building ---
  {
    id: 'directions-04',
    topicId: 'directions',
    title: 'Finding a Building',
    titleJp: '建物を探す',
    description: 'Ask how to find a specific building nearby',
    order: 4,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、この近くに銀行はありますか？',
        romaji: 'Sumimasen, kono chikaku ni ginkou wa arimasu ka?',
        english: 'Excuse me, is there a bank near here?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: 'はい、あの大きいビルの隣にあります。',
        romaji: 'Hai, ano ookii biru no tonari ni arimasu.',
        english: 'Yes, it\'s next to that big building.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'あの白いビルですか？',
        romaji: 'Ano shiroi biru desu ka?',
        english: 'That white building?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: 'はい、そうです。一階にATMもありますよ。',
        romaji: 'Hai, sou desu. Ikkai ni ATM mo arimasu yo.',
        english: 'Yes, that\'s right. There\'s also an ATM on the first floor.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '分かりました。どうもありがとうございます。',
        romaji: 'Wakarimashita. Doumo arigatou gozaimasu.',
        english: 'I understand. Thank you very much.',
      },
    ],
    vocabulary: [
      { japanese: '銀行', romaji: 'ginkou', english: 'Bank', partOfSpeech: 'noun' },
      { japanese: '隣', romaji: 'tonari', english: 'Next to / beside', partOfSpeech: 'noun' },
      { japanese: '大きい', romaji: 'ookii', english: 'Big / large', partOfSpeech: 'adjective' },
      { japanese: 'ビル', romaji: 'biru', english: 'Building', partOfSpeech: 'noun' },
      { japanese: '一階', romaji: 'ikkai', english: 'First floor', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: 'この近くに〜はありますか — Is There ~ Nearby?',
        content: 'Use この近くに + [thing] + はありますか to ask if something exists nearby.',
        example: { japanese: 'この近くにコンビニはありますか？', romaji: 'Kono chikaku ni konbini wa arimasu ka?', english: 'Is there a convenience store nearby?' },
      },
      {
        title: '〜の隣に (no tonari ni) — Next To',
        content: 'の隣に indicates something is located next to something else.',
        example: { japanese: 'ビルの隣にあります。', romaji: 'Biru no tonari ni arimasu.', english: 'It\'s next to the building.' },
      },
    ],
  },

  // --- Directions Lesson 5: Using landmarks ---
  {
    id: 'directions-05',
    topicId: 'directions',
    title: 'Using Landmarks',
    titleJp: '目印を使う',
    description: 'Navigate using landmarks and reference points',
    order: 5,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、公園への行き方を教えてください。',
        romaji: 'Sumimasen, kouen e no ikikata wo oshiete kudasai.',
        english: 'Excuse me, please tell me how to get to the park.',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: 'まず、あのコンビニが見えますか？',
        romaji: 'Mazu, ano konbini ga miemasu ka?',
        english: 'First, can you see that convenience store?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、見えます。',
        romaji: 'Hai, miemasu.',
        english: 'Yes, I can see it.',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: 'コンビニの角を右に曲がって、橋を渡ってください。公園は橋の先にあります。',
        romaji: 'Konbini no kado wo migi ni magatte, hashi wo watatte kudasai. Kouen wa hashi no saki ni arimasu.',
        english: 'Turn right at the corner of the convenience store, and cross the bridge. The park is past the bridge.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'コンビニの角を右、それから橋ですね。ありがとうございます！',
        romaji: 'Konbini no kado wo migi, sorekara hashi desu ne. Arigatou gozaimasu!',
        english: 'Right at the convenience store corner, then the bridge. Thank you!',
      },
    ],
    vocabulary: [
      { japanese: '公園', romaji: 'kouen', english: 'Park', partOfSpeech: 'noun' },
      { japanese: '行き方', romaji: 'ikikata', english: 'Way to go / how to get there', partOfSpeech: 'noun' },
      { japanese: '角', romaji: 'kado', english: 'Corner', partOfSpeech: 'noun' },
      { japanese: '橋', romaji: 'hashi', english: 'Bridge', partOfSpeech: 'noun' },
      { japanese: '渡る', romaji: 'wataru', english: 'To cross', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜への行き方 (e no ikikata) — How to Get To',
        content: '[Place] + への行き方 means "the way to get to [place]." 教えてください adds "please tell me."',
        example: { japanese: '駅への行き方を教えてください。', romaji: 'Eki e no ikikata wo oshiete kudasai.', english: 'Please tell me how to get to the station.' },
      },
      {
        title: '〜が見えます (ga miemasu) — Can See',
        content: '見えます means "can be seen" or "is visible." It describes something naturally visible, not an intentional act of looking.',
        example: { japanese: 'あのビルが見えますか？', romaji: 'Ano biru ga miemasu ka?', english: 'Can you see that building?' },
      },
    ],
  },

  // --- Directions Lesson 6: Asking a police officer ---
  {
    id: 'directions-06',
    topicId: 'directions',
    title: 'Asking a Police Officer',
    titleJp: '交番で聞く',
    description: 'Get directions at a koban (police box)',
    order: 6,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、道に迷いました。このホテルに行きたいのですが。',
        romaji: 'Sumimasen, michi ni mayoimashita. Kono hoteru ni ikitai no desu ga.',
        english: 'Excuse me, I\'m lost. I\'d like to go to this hotel.',
      },
      {
        speaker: 'Officer',
        speakerJp: 'お巡りさん',
        japanese: 'このホテルですね。ここから少し遠いですよ。',
        romaji: 'Kono hoteru desu ne. Koko kara sukoshi tooi desu yo.',
        english: 'This hotel, right. It\'s a bit far from here.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'どうやって行けばいいですか？',
        romaji: 'Dou yatte ikeba ii desu ka?',
        english: 'How should I get there?',
      },
      {
        speaker: 'Officer',
        speakerJp: 'お巡りさん',
        japanese: 'タクシーがいいと思います。あそこにタクシー乗り場がありますよ。',
        romaji: 'Takushii ga ii to omoimasu. Asoko ni takushii noriba ga arimasu yo.',
        english: 'I think a taxi would be good. There\'s a taxi stand over there.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そうですか。ありがとうございます。助かりました。',
        romaji: 'Sou desu ka. Arigatou gozaimasu. Tasukarimashita.',
        english: 'I see. Thank you. You\'ve been a great help.',
      },
    ],
    vocabulary: [
      { japanese: '迷う', romaji: 'mayou', english: 'To get lost', partOfSpeech: 'verb' },
      { japanese: '交番', romaji: 'kouban', english: 'Police box', partOfSpeech: 'noun' },
      { japanese: 'タクシー乗り場', romaji: 'takushii noriba', english: 'Taxi stand', partOfSpeech: 'noun' },
      { japanese: '少し', romaji: 'sukoshi', english: 'A little', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: '〜たいのですが (tai no desu ga) — I Would Like To (polite)',
        content: 'Verb stem + たいのですが is a polite way to express a desire, often used when asking for help. The が softens the request.',
        example: { japanese: '行きたいのですが。', romaji: 'Ikitai no desu ga.', english: 'I\'d like to go (could you help me?).' },
      },
      {
        title: 'どうやって〜ばいいですか — How Should I~',
        content: 'どうやって + verb (ば conditional) + いいですか asks for advice on how to do something.',
        example: { japanese: 'どうやって行けばいいですか？', romaji: 'Dou yatte ikeba ii desu ka?', english: 'How should I get there?' },
      },
    ],
  },

  // --- Directions Lesson 7: Finding a bathroom ---
  {
    id: 'directions-07',
    topicId: 'directions',
    title: 'Finding a Bathroom',
    titleJp: 'トイレを探す',
    description: 'Ask where the restroom is in various situations',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、トイレはどこですか？',
        romaji: 'Sumimasen, toire wa doko desu ka?',
        english: 'Excuse me, where is the restroom?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員さん',
        japanese: 'トイレは二階にあります。エレベーターの横です。',
        romaji: 'Toire wa nikai ni arimasu. Erebeetaa no yoko desu.',
        english: 'The restroom is on the second floor. It\'s next to the elevator.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '二階ですね。階段はありますか？',
        romaji: 'Nikai desu ne. Kaidan wa arimasu ka?',
        english: 'Second floor, right. Are there stairs?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員さん',
        japanese: 'はい、あちらに階段があります。エレベーターもご利用いただけます。',
        romaji: 'Hai, achira ni kaidan ga arimasu. Erebeetaa mo goriyou itadakemasu.',
        english: 'Yes, there are stairs over there. You can also use the elevator.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '階段で行きます。ありがとうございます。',
        romaji: 'Kaidan de ikimasu. Arigatou gozaimasu.',
        english: 'I\'ll take the stairs. Thank you.',
      },
    ],
    vocabulary: [
      { japanese: 'トイレ', romaji: 'toire', english: 'Restroom / toilet', partOfSpeech: 'noun' },
      { japanese: '二階', romaji: 'nikai', english: 'Second floor', partOfSpeech: 'noun' },
      { japanese: '横', romaji: 'yoko', english: 'Beside / next to', partOfSpeech: 'noun' },
      { japanese: '階段', romaji: 'kaidan', english: 'Stairs', partOfSpeech: 'noun' },
      { japanese: 'エレベーター', romaji: 'erebeetaa', english: 'Elevator', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜の横に (no yoko ni) — Beside / Next To',
        content: 'の横に indicates something is located to the side of something else. Similar to 隣 but more general.',
        example: { japanese: 'エレベーターの横です。', romaji: 'Erebeetaa no yoko desu.', english: 'It\'s next to the elevator.' },
      },
      {
        title: '〜もご利用いただけます — You Can Also Use',
        content: 'ご利用いただけます is an honorific way to say "you can use." It is very polite service language.',
        example: { japanese: 'エレベーターもご利用いただけます。', romaji: 'Erebeetaa mo goriyou itadakemasu.', english: 'You can also use the elevator.' },
      },
    ],
  },

  // --- Directions Lesson 8: At a crossroads ---
  {
    id: 'directions-08',
    topicId: 'directions',
    title: 'At a Crossroads',
    titleJp: '交差点で',
    description: 'Navigate intersections and crossroads',
    order: 8,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、この交差点はどちらに行けばいいですか？美術館に行きたいです。',
        romaji: 'Sumimasen, kono kousaten wa dochira ni ikeba ii desu ka? Bijutsukan ni ikitai desu.',
        english: 'Excuse me, which way should I go at this intersection? I want to go to the art museum.',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: '美術館ですか。この交差点を渡って、まっすぐ行ってください。',
        romaji: 'Bijutsukan desu ka. Kono kousaten wo watatte, massugu itte kudasai.',
        english: 'The art museum? Cross this intersection and go straight.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '横断歩道を渡りますか？',
        romaji: 'Oudanhodou wo watarimasu ka?',
        english: 'Do I cross at the crosswalk?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: 'はい、横断歩道を渡って、二つ目の角を右に曲がってください。',
        romaji: 'Hai, oudanhodou wo watatte, futatsu-me no kado wo migi ni magatte kudasai.',
        english: 'Yes, cross at the crosswalk and turn right at the second corner.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '分かりました。渡って二つ目を右ですね。',
        romaji: 'Wakarimashita. Watatte futatsu-me wo migi desu ne.',
        english: 'I understand. Cross and turn right at the second one.',
      },
    ],
    vocabulary: [
      { japanese: '交差点', romaji: 'kousaten', english: 'Intersection / crossroads', partOfSpeech: 'noun' },
      { japanese: '横断歩道', romaji: 'oudanhodou', english: 'Crosswalk / pedestrian crossing', partOfSpeech: 'noun' },
      { japanese: '美術館', romaji: 'bijutsukan', english: 'Art museum', partOfSpeech: 'noun' },
      { japanese: 'どちら', romaji: 'dochira', english: 'Which way (polite)', partOfSpeech: 'pronoun' },
    ],
    grammarNotes: [
      {
        title: 'どちらに行けばいいですか — Which Way Should I Go?',
        content: 'どちら is the polite form of どっち (which direction). Combined with 行けばいいですか, it asks for directional advice.',
        example: { japanese: 'どちらに行けばいいですか？', romaji: 'Dochira ni ikeba ii desu ka?', english: 'Which way should I go?' },
      },
      {
        title: 'Te-form + Te-form — Chaining Actions',
        content: 'Chain multiple actions using the te-form: 渡って (cross) → まっすぐ行ってください (please go straight).',
        example: { japanese: '渡って、まっすぐ行ってください。', romaji: 'Watatte, massugu itte kudasai.', english: 'Cross and go straight, please.' },
      },
    ],
  },

  // --- Directions Lesson 9: Using a map ---
  {
    id: 'directions-09',
    topicId: 'directions',
    title: 'Using a Map',
    titleJp: '地図を使う',
    description: 'Ask for help reading and using a map',
    order: 9,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、この地図を見てもらえますか？',
        romaji: 'Sumimasen, kono chizu wo mite moraemasu ka?',
        english: 'Excuse me, could you look at this map for me?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: 'はい、いいですよ。どこに行きたいですか？',
        romaji: 'Hai, ii desu yo. Doko ni ikitai desu ka?',
        english: 'Sure. Where do you want to go?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'このお寺に行きたいです。今、私たちはどこにいますか？',
        romaji: 'Kono otera ni ikitai desu. Ima, watashitachi wa doko ni imasu ka?',
        english: 'I want to go to this temple. Where are we now?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '通りすがりの人',
        japanese: '今、ここにいます。お寺はここです。この道を北に行ってください。',
        romaji: 'Ima, koko ni imasu. Otera wa koko desu. Kono michi wo kita ni itte kudasai.',
        english: 'We\'re here now. The temple is here. Go north on this road.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '北ですね。ありがとうございます。よく分かりました。',
        romaji: 'Kita desu ne. Arigatou gozaimasu. Yoku wakarimashita.',
        english: 'North, right. Thank you. I understand well now.',
      },
    ],
    vocabulary: [
      { japanese: '地図', romaji: 'chizu', english: 'Map', partOfSpeech: 'noun' },
      { japanese: 'お寺', romaji: 'otera', english: 'Temple (Buddhist)', partOfSpeech: 'noun' },
      { japanese: '北', romaji: 'kita', english: 'North', partOfSpeech: 'noun' },
      { japanese: '今', romaji: 'ima', english: 'Now', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜てもらえますか (te moraemasu ka) — Could You Do ~ For Me?',
        content: 'Verb te-form + もらえますか is a polite way to ask someone to do something for you.',
        example: { japanese: '地図を見てもらえますか？', romaji: 'Chizu wo mite moraemasu ka?', english: 'Could you look at the map for me?' },
      },
      {
        title: 'どこにいますか — Where Are We?',
        content: 'Use います for the location of people and animals. どこにいますか asks where someone is.',
        example: { japanese: '今、どこにいますか？', romaji: 'Ima, doko ni imasu ka?', english: 'Where are we now?' },
      },
    ],
  },

  // --- Directions Lesson 10: Giving directions to someone ---
  {
    id: 'directions-10',
    topicId: 'directions',
    title: 'Giving Directions to Someone',
    titleJp: '道を教える',
    description: 'Practice giving directions to someone who asks you',
    order: 10,
    dialogue: [
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'すみません、コンビニはどこですか？',
        romaji: 'Sumimasen, konbini wa doko desu ka?',
        english: 'Excuse me, where is a convenience store?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'コンビニですか。この道をまっすぐ行ってください。',
        romaji: 'Konbini desu ka. Kono michi wo massugu itte kudasai.',
        english: 'A convenience store? Please go straight on this road.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'まっすぐですね。どのくらいですか？',
        romaji: 'Massugu desu ne. Dono kurai desu ka?',
        english: 'Straight, right. How far is it?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '三分ぐらいです。左側にセブンイレブンがあります。大きい看板があるので、すぐ分かりますよ。',
        romaji: 'Sanpun gurai desu. Hidarigawa ni Sebun Irebun ga arimasu. Ookii kanban ga aru node, sugu wakarimasu yo.',
        english: 'About three minutes. There\'s a 7-Eleven on the left side. There\'s a big sign, so you\'ll find it right away.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: '左側ですね。ありがとうございます！',
        romaji: 'Hidarigawa desu ne. Arigatou gozaimasu!',
        english: 'Left side, right. Thank you!',
      },
    ],
    vocabulary: [
      { japanese: '左側', romaji: 'hidarigawa', english: 'Left side', partOfSpeech: 'noun' },
      { japanese: '右側', romaji: 'migigawa', english: 'Right side', partOfSpeech: 'noun' },
      { japanese: '看板', romaji: 'kanban', english: 'Sign / signboard', partOfSpeech: 'noun' },
      { japanese: 'すぐ', romaji: 'sugu', english: 'Right away / immediately', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: '〜ので (node) — Because / Since',
        content: 'ので connects a reason to a result. It is polite and commonly used in explanations.',
        example: { japanese: '看板があるので、すぐ分かります。', romaji: 'Kanban ga aru node, sugu wakarimasu.', english: 'Because there\'s a sign, you\'ll find it easily.' },
      },
      {
        title: '〜側 (gawa) — Side',
        content: 'Add 側 to a direction word to indicate a side. 左側 means "left side," 右側 means "right side."',
        example: { japanese: '左側にあります。', romaji: 'Hidarigawa ni arimasu.', english: 'It\'s on the left side.' },
      },
    ],
  },
];

// ============================================================
// TOPIC 7: Public Transportation (公共交通機関)
// ============================================================

const transportationTopic: Topic = {
  id: 'transportation',
  title: 'Public Transportation',
  titleJp: '公共交通機関',
  description: 'Navigate trains, buses, and taxis with confidence',
  icon: '🚃',
  lessonIds: [
    'transportation-01',
    'transportation-02',
    'transportation-03',
    'transportation-04',
    'transportation-05',
    'transportation-06',
    'transportation-07',
    'transportation-08',
    'transportation-09',
    'transportation-10',
  ],
};

const transportationLessons: Lesson[] = [
  // --- Transportation Lesson 1: Buying a train ticket ---
  {
    id: 'transportation-01',
    topicId: 'transportation',
    title: 'Buying a Train Ticket',
    titleJp: '切符を買う',
    description: 'Purchase train tickets at the station',
    order: 1,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、新宿までの切符をください。',
        romaji: 'Sumimasen, Shinjuku made no kippu wo kudasai.',
        english: 'Excuse me, a ticket to Shinjuku, please.',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: '片道ですか？往復ですか？',
        romaji: 'Katamichi desu ka? Oufuku desu ka?',
        english: 'One way? Or round trip?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '片道でお願いします。いくらですか？',
        romaji: 'Katamichi de onegai shimasu. Ikura desu ka?',
        english: 'One way, please. How much is it?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: '二百円です。',
        romaji: 'Nihyaku en desu.',
        english: 'It\'s 200 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、二百円です。ありがとうございます。',
        romaji: 'Hai, nihyaku en desu. Arigatou gozaimasu.',
        english: 'Here\'s 200 yen. Thank you.',
      },
    ],
    vocabulary: [
      { japanese: '切符', romaji: 'kippu', english: 'Ticket', partOfSpeech: 'noun' },
      { japanese: '片道', romaji: 'katamichi', english: 'One way', partOfSpeech: 'noun' },
      { japanese: '往復', romaji: 'oufuku', english: 'Round trip', partOfSpeech: 'noun' },
      { japanese: 'いくら', romaji: 'ikura', english: 'How much', partOfSpeech: 'pronoun' },
    ],
    grammarNotes: [
      {
        title: '〜までの切符 (made no kippu) — A Ticket To~',
        content: '[Destination] + までの + 切符 means "a ticket to [destination]."',
        example: { japanese: '新宿までの切符をください。', romaji: 'Shinjuku made no kippu wo kudasai.', english: 'A ticket to Shinjuku, please.' },
      },
      {
        title: '〜でお願いします (de onegai shimasu) — I\'d Like ~ Please',
        content: 'Used to make a polite selection or request from given options.',
        example: { japanese: '片道でお願いします。', romaji: 'Katamichi de onegai shimasu.', english: 'One way, please.' },
      },
    ],
  },

  // --- Transportation Lesson 2: At the train platform ---
  {
    id: 'transportation-02',
    topicId: 'transportation',
    title: 'At the Train Platform',
    titleJp: 'ホームで',
    description: 'Find the right platform and wait for the train',
    order: 2,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、渋谷行きの電車は何番ホームですか？',
        romaji: 'Sumimasen, Shibuya-yuki no densha wa nanban hoomu desu ka?',
        english: 'Excuse me, which platform is the train to Shibuya?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: '三番ホームです。階段を降りて左に行ってください。',
        romaji: 'Sanban hoomu desu. Kaidan wo orite hidari ni itte kudasai.',
        english: 'Platform 3. Go down the stairs and turn left.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '次の電車は何時ですか？',
        romaji: 'Tsugi no densha wa nanji desu ka?',
        english: 'What time is the next train?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: '次は十時十五分発です。あと五分です。',
        romaji: 'Tsugi wa juuji juugofun hatsu desu. Ato gofun desu.',
        english: 'The next one departs at 10:15. Five more minutes.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '分かりました。急ぎます！',
        romaji: 'Wakarimashita. Isogimasu!',
        english: 'Got it. I\'ll hurry!',
      },
    ],
    vocabulary: [
      { japanese: 'ホーム', romaji: 'hoomu', english: 'Platform', partOfSpeech: 'noun' },
      { japanese: '電車', romaji: 'densha', english: 'Train', partOfSpeech: 'noun' },
      { japanese: '〜行き', romaji: '~yuki', english: 'Bound for ~', partOfSpeech: 'suffix' },
      { japanese: '発', romaji: 'hatsu', english: 'Departure', partOfSpeech: 'suffix' },
      { japanese: '急ぐ', romaji: 'isogu', english: 'To hurry', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜行き (yuki) — Bound For',
        content: '[Destination] + 行き indicates the direction the train is heading.',
        example: { japanese: '渋谷行きの電車', romaji: 'Shibuya-yuki no densha', english: 'The train bound for Shibuya' },
      },
      {
        title: 'あと〜 (ato) — ~ More / ~ Left',
        content: 'あと + a quantity means "~ more" or "~ remaining."',
        example: { japanese: 'あと五分です。', romaji: 'Ato gofun desu.', english: 'Five more minutes.' },
      },
    ],
  },

  // --- Transportation Lesson 3: On the train ---
  {
    id: 'transportation-03',
    topicId: 'transportation',
    title: 'On the Train',
    titleJp: '電車の中で',
    description: 'Handle common situations while riding the train',
    order: 3,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、この席は空いていますか？',
        romaji: 'Sumimasen, kono seki wa aite imasu ka?',
        english: 'Excuse me, is this seat available?',
      },
      {
        speaker: 'Passenger',
        speakerJp: '乗客',
        japanese: 'はい、どうぞ。',
        romaji: 'Hai, douzo.',
        english: 'Yes, please go ahead.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。この電車は新宿に止まりますか？',
        romaji: 'Arigatou gozaimasu. Kono densha wa Shinjuku ni tomarimasu ka?',
        english: 'Thank you. Does this train stop at Shinjuku?',
      },
      {
        speaker: 'Passenger',
        speakerJp: '乗客',
        japanese: 'はい、止まりますよ。次の次の駅です。',
        romaji: 'Hai, tomarimasu yo. Tsugi no tsugi no eki desu.',
        english: 'Yes, it does. It\'s the stop after next.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '次の次ですね。教えてくれてありがとうございます。',
        romaji: 'Tsugi no tsugi desu ne. Oshiete kurete arigatou gozaimasu.',
        english: 'The stop after next, right. Thank you for telling me.',
      },
    ],
    vocabulary: [
      { japanese: '席', romaji: 'seki', english: 'Seat', partOfSpeech: 'noun' },
      { japanese: '空いている', romaji: 'aite iru', english: 'Available / empty', partOfSpeech: 'verb' },
      { japanese: '止まる', romaji: 'tomaru', english: 'To stop', partOfSpeech: 'verb' },
      { japanese: '次', romaji: 'tsugi', english: 'Next', partOfSpeech: 'noun' },
      { japanese: '乗客', romaji: 'joukyaku', english: 'Passenger', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜ていますか (te imasu ka) — Is It ~ing?',
        content: 'The te-form + います describes a current state. 空いていますか asks if something is currently open/available.',
        example: { japanese: 'この席は空いていますか？', romaji: 'Kono seki wa aite imasu ka?', english: 'Is this seat available?' },
      },
      {
        title: '〜てくれてありがとう — Thank You For ~ing',
        content: 'Te-form + くれて + ありがとうございます thanks someone for doing something for you.',
        example: { japanese: '教えてくれてありがとうございます。', romaji: 'Oshiete kurete arigatou gozaimasu.', english: 'Thank you for telling me.' },
      },
    ],
  },

  // --- Transportation Lesson 4: Changing trains ---
  {
    id: 'transportation-04',
    topicId: 'transportation',
    title: 'Changing Trains',
    titleJp: '乗り換え',
    description: 'Transfer between train lines',
    order: 4,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、横浜に行きたいのですが、乗り換えは必要ですか？',
        romaji: 'Sumimasen, Yokohama ni ikitai no desu ga, norikae wa hitsuyou desu ka?',
        english: 'Excuse me, I want to go to Yokohama. Do I need to transfer?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: 'はい、品川駅で東海道線に乗り換えてください。',
        romaji: 'Hai, Shinagawa-eki de Toukaidou-sen ni norikaete kudasai.',
        english: 'Yes, please transfer to the Tokaido Line at Shinagawa Station.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '品川で乗り換えですね。何番ホームですか？',
        romaji: 'Shinagawa de norikae desu ne. Nanban hoomu desu ka?',
        english: 'Transfer at Shinagawa, right. What platform number?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: '五番ホームです。案内の表示に従ってください。',
        romaji: 'Goban hoomu desu. Annai no hyouji ni shitagatte kudasai.',
        english: 'Platform 5. Please follow the information signs.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '五番ホームですね。ありがとうございます。',
        romaji: 'Goban hoomu desu ne. Arigatou gozaimasu.',
        english: 'Platform 5, right. Thank you.',
      },
    ],
    vocabulary: [
      { japanese: '乗り換え', romaji: 'norikae', english: 'Transfer (trains)', partOfSpeech: 'noun' },
      { japanese: '必要', romaji: 'hitsuyou', english: 'Necessary / needed', partOfSpeech: 'adjective' },
      { japanese: '〜線', romaji: '~sen', english: '~ Line (train)', partOfSpeech: 'suffix' },
      { japanese: '案内', romaji: 'annai', english: 'Information / guide', partOfSpeech: 'noun' },
      { japanese: '表示', romaji: 'hyouji', english: 'Display / sign', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜で乗り換えてください — Please Transfer At~',
        content: '[Station] + で + 乗り換えてください tells someone where to change trains.',
        example: { japanese: '品川駅で乗り換えてください。', romaji: 'Shinagawa-eki de norikaete kudasai.', english: 'Please transfer at Shinagawa Station.' },
      },
      {
        title: '〜に従ってください (ni shitagatte kudasai) — Please Follow~',
        content: 'に従って means "following" or "in accordance with." Used with signs, instructions, etc.',
        example: { japanese: '表示に従ってください。', romaji: 'Hyouji ni shitagatte kudasai.', english: 'Please follow the signs.' },
      },
    ],
  },

  // --- Transportation Lesson 5: Taking a bus ---
  {
    id: 'transportation-05',
    topicId: 'transportation',
    title: 'Taking a Bus',
    titleJp: 'バスに乗る',
    description: 'Ride the bus and pay the fare',
    order: 5,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、このバスは東京駅に行きますか？',
        romaji: 'Sumimasen, kono basu wa Toukyou-eki ni ikimasu ka?',
        english: 'Excuse me, does this bus go to Tokyo Station?',
      },
      {
        speaker: 'Driver',
        speakerJp: '運転手さん',
        japanese: 'はい、行きますよ。後ろから乗ってください。',
        romaji: 'Hai, ikimasu yo. Ushiro kara notte kudasai.',
        english: 'Yes, it does. Please board from the back.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '料金はいくらですか？',
        romaji: 'Ryoukin wa ikura desu ka?',
        english: 'How much is the fare?',
      },
      {
        speaker: 'Driver',
        speakerJp: '運転手さん',
        japanese: '二百三十円です。降りるときに前で払ってください。',
        romaji: 'Nihyaku sanjuu en desu. Oriru toki ni mae de haratte kudasai.',
        english: 'It\'s 230 yen. Please pay at the front when you get off.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '分かりました。東京駅に着いたら教えてもらえますか？',
        romaji: 'Wakarimashita. Toukyou-eki ni tsuitara oshiete moraemasu ka?',
        english: 'I understand. Could you let me know when we arrive at Tokyo Station?',
      },
    ],
    vocabulary: [
      { japanese: '料金', romaji: 'ryoukin', english: 'Fare / fee', partOfSpeech: 'noun' },
      { japanese: '後ろ', romaji: 'ushiro', english: 'Back / behind', partOfSpeech: 'noun' },
      { japanese: '降りる', romaji: 'oriru', english: 'To get off', partOfSpeech: 'verb' },
      { japanese: '払う', romaji: 'harau', english: 'To pay', partOfSpeech: 'verb' },
      { japanese: '着く', romaji: 'tsuku', english: 'To arrive', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜とき (toki) — When~',
        content: 'Verb dictionary form + とき means "when [action]." 降りるとき means "when you get off."',
        example: { japanese: '降りるときに払ってください。', romaji: 'Oriru toki ni haratte kudasai.', english: 'Please pay when you get off.' },
      },
      {
        title: '〜たら (tara) — When~/If~',
        content: 'Verb past tense + ら creates a conditional "when" or "if." 着いたら means "when (we) arrive."',
        example: { japanese: '着いたら教えてください。', romaji: 'Tsuitara oshiete kudasai.', english: 'Please tell me when we arrive.' },
      },
    ],
  },

  // --- Transportation Lesson 6: Taking a taxi ---
  {
    id: 'transportation-06',
    topicId: 'transportation',
    title: 'Taking a Taxi',
    titleJp: 'タクシーに乗る',
    description: 'Give directions to a taxi driver',
    order: 6,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'このホテルまでお願いします。',
        romaji: 'Kono hoteru made onegai shimasu.',
        english: 'To this hotel, please.',
      },
      {
        speaker: 'Driver',
        speakerJp: '運転手さん',
        japanese: 'はい、分かりました。二十分ぐらいかかりますよ。',
        romaji: 'Hai, wakarimashita. Nijuppun gurai kakarimasu yo.',
        english: 'Sure, got it. It\'ll take about twenty minutes.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'だいたいいくらぐらいですか？',
        romaji: 'Daitai ikura gurai desu ka?',
        english: 'About how much will it cost?',
      },
      {
        speaker: 'Driver',
        speakerJp: '運転手さん',
        japanese: '千五百円ぐらいだと思います。',
        romaji: 'Sen gohyaku en gurai da to omoimasu.',
        english: 'I think about 1,500 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '分かりました。クレジットカードは使えますか？',
        romaji: 'Wakarimashita. Kurejitto kaado wa tsukaemasu ka?',
        english: 'I see. Can I use a credit card?',
      },
    ],
    vocabulary: [
      { japanese: 'タクシー', romaji: 'takushii', english: 'Taxi', partOfSpeech: 'noun' },
      { japanese: 'だいたい', romaji: 'daitai', english: 'Approximately / roughly', partOfSpeech: 'adverb' },
      { japanese: 'クレジットカード', romaji: 'kurejitto kaado', english: 'Credit card', partOfSpeech: 'noun' },
      { japanese: '使える', romaji: 'tsukaeru', english: 'Can use', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜だと思います (da to omoimasu) — I Think~',
        content: 'だと思います expresses an opinion or estimate. Used for approximate costs or times.',
        example: { japanese: '千円ぐらいだと思います。', romaji: 'Sen en gurai da to omoimasu.', english: 'I think it\'s about 1,000 yen.' },
      },
      {
        title: '〜は使えますか (wa tsukaemasu ka) — Can I Use~?',
        content: '使えます is the potential form of 使う (to use). It asks whether something is usable.',
        example: { japanese: 'カードは使えますか？', romaji: 'Kaado wa tsukaemasu ka?', english: 'Can I use a card?' },
      },
    ],
  },

  // --- Transportation Lesson 7: At the ticket gate ---
  {
    id: 'transportation-07',
    topicId: 'transportation',
    title: 'At the Ticket Gate',
    titleJp: '改札口で',
    description: 'Navigate the ticket gates at the station',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、改札を通れないのですが。',
        romaji: 'Sumimasen, kaisatsu wo toorenai no desu ga.',
        english: 'Excuse me, I can\'t get through the ticket gate.',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: '切符を見せてください。あ、料金が足りませんね。',
        romaji: 'Kippu wo misete kudasai. A, ryoukin ga tarimasen ne.',
        english: 'Please show me your ticket. Ah, the fare is insufficient.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'どうすればいいですか？',
        romaji: 'Dou sureba ii desu ka?',
        english: 'What should I do?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: 'あちらの精算機で精算してください。百五十円足りません。',
        romaji: 'Achira no seisanki de seisan shite kudasai. Hyaku gojuu en tarimasen.',
        english: 'Please use the fare adjustment machine over there. You\'re short 150 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '精算機ですね。ありがとうございます。',
        romaji: 'Seisanki desu ne. Arigatou gozaimasu.',
        english: 'The fare adjustment machine, right. Thank you.',
      },
    ],
    vocabulary: [
      { japanese: '改札', romaji: 'kaisatsu', english: 'Ticket gate', partOfSpeech: 'noun' },
      { japanese: '通れない', romaji: 'toorenai', english: 'Can\'t pass through', partOfSpeech: 'verb' },
      { japanese: '足りない', romaji: 'tarinai', english: 'Not enough / insufficient', partOfSpeech: 'verb' },
      { japanese: '精算機', romaji: 'seisanki', english: 'Fare adjustment machine', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜ないのですが — I Can\'t~ (seeking help)',
        content: 'Negative form + のですが politely states a problem and implicitly asks for help.',
        example: { japanese: '改札を通れないのですが。', romaji: 'Kaisatsu wo toorenai no desu ga.', english: 'I can\'t get through the gate (can you help?).' },
      },
      {
        title: 'どうすればいいですか — What Should I Do?',
        content: 'A very useful phrase for asking advice when you don\'t know what to do.',
        example: { japanese: 'どうすればいいですか？', romaji: 'Dou sureba ii desu ka?', english: 'What should I do?' },
      },
    ],
  },

  // --- Transportation Lesson 8: Using an IC card ---
  {
    id: 'transportation-08',
    topicId: 'transportation',
    title: 'Using an IC Card',
    titleJp: 'ICカードを使う',
    description: 'Learn about using Suica and other IC cards',
    order: 8,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、Suicaカードはどこで買えますか？',
        romaji: 'Sumimasen, Suika kaado wa doko de kaemasu ka?',
        english: 'Excuse me, where can I buy a Suica card?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: 'あちらの券売機で買えます。デポジットは五百円です。',
        romaji: 'Achira no kenbaiki de kaemasu. Depojitto wa gohyaku en desu.',
        english: 'You can buy one at the ticket machine over there. The deposit is 500 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'チャージはどうやってしますか？',
        romaji: 'Chaaji wa dou yatte shimasu ka?',
        english: 'How do I charge it?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: '同じ券売機でチャージできます。千円から入れられます。',
        romaji: 'Onaji kenbaiki de chaaji dekimasu. Sen en kara ireraremasu.',
        english: 'You can charge it at the same ticket machine. You can add from 1,000 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'バスやコンビニでも使えますか？',
        romaji: 'Basu ya konbini de mo tsukaemasu ka?',
        english: 'Can I also use it on buses and at convenience stores?',
      },
    ],
    vocabulary: [
      { japanese: '券売機', romaji: 'kenbaiki', english: 'Ticket vending machine', partOfSpeech: 'noun' },
      { japanese: 'チャージ', romaji: 'chaaji', english: 'To charge / top up', partOfSpeech: 'noun' },
      { japanese: 'デポジット', romaji: 'depojitto', english: 'Deposit', partOfSpeech: 'noun' },
      { japanese: '同じ', romaji: 'onaji', english: 'Same', partOfSpeech: 'adjective' },
    ],
    grammarNotes: [
      {
        title: '〜や (ya) — And (Non-exhaustive List)',
        content: 'や connects items in a non-exhaustive list, implying there are more. バスやコンビニ means "buses and convenience stores (among other things)."',
        example: { japanese: 'バスやコンビニで使えます。', romaji: 'Basu ya konbini de tsukaemasu.', english: 'You can use it on buses, at convenience stores, etc.' },
      },
      {
        title: '〜から (kara) — From',
        content: 'から after an amount means "from" that amount. 千円から means "from 1,000 yen."',
        example: { japanese: '千円からチャージできます。', romaji: 'Sen en kara chaaji dekimasu.', english: 'You can charge from 1,000 yen.' },
      },
    ],
  },

  // --- Transportation Lesson 9: Missing the last train ---
  {
    id: 'transportation-09',
    topicId: 'transportation',
    title: 'Missing the Last Train',
    titleJp: '終電に乗り遅れる',
    description: 'Deal with missing the last train of the night',
    order: 9,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、渋谷行きの終電はもう出ましたか？',
        romaji: 'Sumimasen, Shibuya-yuki no shuuden wa mou demashita ka?',
        english: 'Excuse me, has the last train to Shibuya already left?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: 'はい、残念ですが、終電は十二時に出ました。',
        romaji: 'Hai, zannen desu ga, shuuden wa juuniji ni demashita.',
        english: 'Yes, unfortunately the last train left at midnight.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そうですか。始発は何時ですか？',
        romaji: 'Sou desu ka. Shihatsu wa nanji desu ka?',
        english: 'I see. What time is the first train?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: '始発は朝の五時です。近くにネットカフェがありますよ。',
        romaji: 'Shihatsu wa asa no goji desu. Chikaku ni netto kafe ga arimasu yo.',
        english: 'The first train is at 5 AM. There\'s an internet cafe nearby.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ネットカフェですか。それかタクシーで帰ります。',
        romaji: 'Netto kafe desu ka. Soreka takushii de kaerimasu.',
        english: 'An internet cafe? Or I\'ll take a taxi home.',
      },
    ],
    vocabulary: [
      { japanese: '終電', romaji: 'shuuden', english: 'Last train', partOfSpeech: 'noun' },
      { japanese: '始発', romaji: 'shihatsu', english: 'First train', partOfSpeech: 'noun' },
      { japanese: '残念', romaji: 'zannen', english: 'Unfortunately / too bad', partOfSpeech: 'adjective' },
      { japanese: '帰る', romaji: 'kaeru', english: 'To go home / return', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: 'もう〜ました (mou ~ mashita) — Already Did',
        content: 'もう + past tense indicates an action has already been completed.',
        example: { japanese: '終電はもう出ました。', romaji: 'Shuuden wa mou demashita.', english: 'The last train has already left.' },
      },
      {
        title: '残念ですが (zannen desu ga) — Unfortunately',
        content: 'A polite way to preface bad news. ですが softens the statement.',
        example: { japanese: '残念ですが、終わりました。', romaji: 'Zannen desu ga, owarimashita.', english: 'Unfortunately, it\'s over.' },
      },
    ],
  },

  // --- Transportation Lesson 10: Asking about schedules ---
  {
    id: 'transportation-10',
    topicId: 'transportation',
    title: 'Asking About Schedules',
    titleJp: '時刻表を聞く',
    description: 'Inquire about train and bus schedules',
    order: 10,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、京都行きの新幹線の時刻表はありますか？',
        romaji: 'Sumimasen, Kyouto-yuki no shinkansen no jikokuhyou wa arimasu ka?',
        english: 'Excuse me, is there a schedule for the bullet train to Kyoto?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: 'はい、こちらです。次ののぞみは十一時三十分発です。',
        romaji: 'Hai, kochira desu. Tsugi no Nozomi wa juuichiji sanjuppun hatsu desu.',
        english: 'Yes, here it is. The next Nozomi departs at 11:30.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '京都まで何時間ぐらいかかりますか？',
        romaji: 'Kyouto made nanjikan gurai kakarimasu ka?',
        english: 'About how many hours does it take to Kyoto?',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員さん',
        japanese: '二時間十五分ぐらいです。指定席と自由席がありますが、どちらがいいですか？',
        romaji: 'Nijikan juugofun gurai desu. Shiteiseki to jiyuuseki ga arimasu ga, dochira ga ii desu ka?',
        english: 'About two hours and fifteen minutes. There are reserved and unreserved seats. Which would you prefer?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '指定席でお願いします。',
        romaji: 'Shiteiseki de onegai shimasu.',
        english: 'Reserved seat, please.',
      },
    ],
    vocabulary: [
      { japanese: '時刻表', romaji: 'jikokuhyou', english: 'Timetable / schedule', partOfSpeech: 'noun' },
      { japanese: '新幹線', romaji: 'shinkansen', english: 'Bullet train', partOfSpeech: 'noun' },
      { japanese: '指定席', romaji: 'shiteiseki', english: 'Reserved seat', partOfSpeech: 'noun' },
      { japanese: '自由席', romaji: 'jiyuuseki', english: 'Unreserved seat', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '何時間 (nanjikan) — How Many Hours',
        content: '何 + counter asks "how many." 何時間 = how many hours, 何分 = how many minutes.',
        example: { japanese: '何時間かかりますか？', romaji: 'Nanjikan kakarimasu ka?', english: 'How many hours does it take?' },
      },
      {
        title: '〜と〜がありますが — There Are ~ and ~, but...',
        content: 'Listing options with と and ending with が invites the listener to choose.',
        example: { japanese: '指定席と自由席がありますが。', romaji: 'Shiteiseki to jiyuuseki ga arimasu ga.', english: 'There are reserved and unreserved seats...' },
      },
    ],
  },
];

// ============================================================
// TOPIC 8: At the Hotel (ホテルで)
// ============================================================

const hotelTopic: Topic = {
  id: 'hotel',
  title: 'At the Hotel',
  titleJp: 'ホテルで',
  description: 'Handle all hotel situations from check-in to check-out',
  icon: '🏨',
  lessonIds: [
    'hotel-01',
    'hotel-02',
    'hotel-03',
    'hotel-04',
    'hotel-05',
    'hotel-06',
    'hotel-07',
    'hotel-08',
    'hotel-09',
    'hotel-10',
  ],
};

const hotelLessons: Lesson[] = [
  // --- Hotel Lesson 1: Making a reservation ---
  {
    id: 'hotel-01',
    topicId: 'hotel',
    title: 'Making a Reservation',
    titleJp: '予約をする',
    description: 'Book a hotel room over the phone or in person',
    order: 1,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '予約をしたいのですが。',
        romaji: 'Yoyaku wo shitai no desu ga.',
        english: 'I\'d like to make a reservation.',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'はい、いつからいつまでですか？',
        romaji: 'Hai, itsu kara itsu made desu ka?',
        english: 'Sure, from when to when?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '三月十日から三泊でお願いします。',
        romaji: 'Sangatsu tooka kara sanpaku de onegai shimasu.',
        english: 'Three nights from March 10th, please.',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'シングルとツインがありますが、どちらがよろしいですか？',
        romaji: 'Shinguru to tsuin ga arimasu ga, dochira ga yoroshii desu ka?',
        english: 'We have single and twin rooms. Which would you prefer?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'シングルでお願いします。一泊いくらですか？',
        romaji: 'Shinguru de onegai shimasu. Ippaku ikura desu ka?',
        english: 'A single, please. How much per night?',
      },
    ],
    vocabulary: [
      { japanese: '予約', romaji: 'yoyaku', english: 'Reservation', partOfSpeech: 'noun' },
      { japanese: '一泊', romaji: 'ippaku', english: 'One night (stay)', partOfSpeech: 'noun' },
      { japanese: '三泊', romaji: 'sanpaku', english: 'Three nights (stay)', partOfSpeech: 'noun' },
      { japanese: 'シングル', romaji: 'shinguru', english: 'Single room', partOfSpeech: 'noun' },
      { japanese: 'ツイン', romaji: 'tsuin', english: 'Twin room', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜から〜まで (kara~made) — From~To~',
        content: 'から marks the start and まで marks the end of a time period or distance.',
        example: { japanese: '三月十日から三泊です。', romaji: 'Sangatsu tooka kara sanpaku desu.', english: 'Three nights from March 10th.' },
      },
      {
        title: '〜泊 (haku/paku) — Counter for Nights',
        content: 'The counter 泊 is used for counting nights of lodging. 一泊 (ippaku), 二泊 (nihaku), 三泊 (sanpaku).',
        example: { japanese: '一泊いくらですか？', romaji: 'Ippaku ikura desu ka?', english: 'How much per night?' },
      },
    ],
  },

  // --- Hotel Lesson 2: Checking in ---
  {
    id: 'hotel-02',
    topicId: 'hotel',
    title: 'Checking In',
    titleJp: 'チェックイン',
    description: 'Complete the check-in process at the front desk',
    order: 2,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'チェックインをお願いします。予約した山田です。',
        romaji: 'Chekkuin wo onegai shimasu. Yoyaku shita Yamada desu.',
        english: 'I\'d like to check in, please. I have a reservation under Yamada.',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: '山田様ですね。パスポートを見せていただけますか？',
        romaji: 'Yamada-sama desu ne. Pasupooto wo misete itadakemasu ka?',
        english: 'Mr./Ms. Yamada, right. May I see your passport?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、どうぞ。',
        romaji: 'Hai, douzo.',
        english: 'Yes, here you go.',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'ありがとうございます。お部屋は五階の五〇三号室です。こちらが鍵です。',
        romaji: 'Arigatou gozaimasu. Oheya wa gokai no go-zero-san goushitsu desu. Kochira ga kagi desu.',
        english: 'Thank you. Your room is Room 503 on the fifth floor. Here is your key.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。朝食は何時からですか？',
        romaji: 'Arigatou gozaimasu. Choushoku wa nanji kara desu ka?',
        english: 'Thank you. What time does breakfast start?',
      },
    ],
    vocabulary: [
      { japanese: 'チェックイン', romaji: 'chekkuin', english: 'Check-in', partOfSpeech: 'noun' },
      { japanese: 'パスポート', romaji: 'pasupooto', english: 'Passport', partOfSpeech: 'noun' },
      { japanese: '鍵', romaji: 'kagi', english: 'Key', partOfSpeech: 'noun' },
      { japanese: '号室', romaji: 'goushitsu', english: 'Room number', partOfSpeech: 'suffix' },
      { japanese: '朝食', romaji: 'choushoku', english: 'Breakfast', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜していただけますか (shite itadakemasu ka) — Could You~?',
        content: 'An honorific request form. More polite than もらえますか. Used in formal situations like hotels.',
        example: { japanese: 'パスポートを見せていただけますか？', romaji: 'Pasupooto wo misete itadakemasu ka?', english: 'Could you show me your passport?' },
      },
      {
        title: '〜様 (sama) — Honorific Title',
        content: '様 is a more respectful version of さん, commonly used in hotels, restaurants, and formal business.',
        example: { japanese: '山田様ですね。', romaji: 'Yamada-sama desu ne.', english: 'Mr./Ms. Yamada, correct?' },
      },
    ],
  },

  // --- Hotel Lesson 3: Room problems ---
  {
    id: 'hotel-03',
    topicId: 'hotel',
    title: 'Room Problems',
    titleJp: '部屋のトラブル',
    description: 'Report issues with your hotel room',
    order: 3,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、部屋のエアコンが動きません。',
        romaji: 'Sumimasen, heya no eakon ga ugokimasen.',
        english: 'Excuse me, the air conditioner in my room doesn\'t work.',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: '申し訳ございません。すぐにスタッフを送ります。',
        romaji: 'Moushiwake gozaimasen. Sugu ni sutaffu wo okurimasu.',
        english: 'I\'m very sorry. I\'ll send staff right away.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'それと、シャワーのお湯が出ないのですが。',
        romaji: 'Soreto, shawaa no oyu ga denai no desu ga.',
        english: 'Also, hot water isn\'t coming out of the shower.',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: '大変申し訳ございません。別の部屋に変更してもよろしいですか？',
        romaji: 'Taihen moushiwake gozaimasen. Betsu no heya ni henkou shite mo yoroshii desu ka?',
        english: 'I\'m terribly sorry. Would it be alright to change to a different room?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、お願いします。',
        romaji: 'Hai, onegai shimasu.',
        english: 'Yes, please.',
      },
    ],
    vocabulary: [
      { japanese: 'エアコン', romaji: 'eakon', english: 'Air conditioner', partOfSpeech: 'noun' },
      { japanese: '動く', romaji: 'ugoku', english: 'To work / move', partOfSpeech: 'verb' },
      { japanese: 'お湯', romaji: 'oyu', english: 'Hot water', partOfSpeech: 'noun' },
      { japanese: '別の', romaji: 'betsu no', english: 'Different / another', partOfSpeech: 'adjective' },
      { japanese: '変更', romaji: 'henkou', english: 'Change / modification', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '申し訳ございません (moushiwake gozaimasen) — Sincere Apology',
        content: 'The most formal apology in Japanese. Used by staff in service situations when something goes wrong.',
        example: { japanese: '大変申し訳ございません。', romaji: 'Taihen moushiwake gozaimasen.', english: 'I\'m terribly sorry.' },
      },
      {
        title: '〜てもよろしいですか (temo yoroshii desu ka) — Is It Alright To~?',
        content: 'A very polite way to ask permission. よろしい is the polite form of いい (good/okay).',
        example: { japanese: '変更してもよろしいですか？', romaji: 'Henkou shite mo yoroshii desu ka?', english: 'Is it alright to change?' },
      },
    ],
  },

  // --- Hotel Lesson 4: Asking about amenities ---
  {
    id: 'hotel-04',
    topicId: 'hotel',
    title: 'Asking About Amenities',
    titleJp: '設備について聞く',
    description: 'Ask about hotel facilities and services',
    order: 4,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ホテルにレストランはありますか？',
        romaji: 'Hoteru ni resutoran wa arimasu ka?',
        english: 'Is there a restaurant in the hotel?',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'はい、一階にレストランがあります。朝食は七時から九時までです。',
        romaji: 'Hai, ikkai ni resutoran ga arimasu. Choushoku wa shichiji kara kuji made desu.',
        english: 'Yes, there\'s a restaurant on the first floor. Breakfast is from 7 to 9.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ジムやプールはありますか？',
        romaji: 'Jimu ya puuru wa arimasu ka?',
        english: 'Is there a gym or pool?',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'ジムは地下一階にあります。プールはございませんが、近くにスポーツセンターがあります。',
        romaji: 'Jimu wa chika ikkai ni arimasu. Puuru wa gozaimasen ga, chikaku ni supootsu sentaa ga arimasu.',
        english: 'The gym is on basement level 1. We don\'t have a pool, but there\'s a sports center nearby.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ジムは何時まで使えますか？',
        romaji: 'Jimu wa nanji made tsukaemasu ka?',
        english: 'Until what time can I use the gym?',
      },
    ],
    vocabulary: [
      { japanese: 'レストラン', romaji: 'resutoran', english: 'Restaurant', partOfSpeech: 'noun' },
      { japanese: 'ジム', romaji: 'jimu', english: 'Gym', partOfSpeech: 'noun' },
      { japanese: 'プール', romaji: 'puuru', english: 'Pool', partOfSpeech: 'noun' },
      { japanese: '地下', romaji: 'chika', english: 'Basement / underground', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: 'ございません (gozaimasen) — Polite Negative of ある',
        content: 'ございません is the most polite way to say "there isn\'t" or "we don\'t have." Used in service contexts.',
        example: { japanese: 'プールはございません。', romaji: 'Puuru wa gozaimasen.', english: 'We don\'t have a pool.' },
      },
      {
        title: '何時まで (nanji made) — Until What Time',
        content: '何時 + まで asks until what time something is available or open.',
        example: { japanese: 'ジムは何時まで使えますか？', romaji: 'Jimu wa nanji made tsukaemasu ka?', english: 'Until what time can I use the gym?' },
      },
    ],
  },

  // --- Hotel Lesson 5: Room service ---
  {
    id: 'hotel-05',
    topicId: 'hotel',
    title: 'Room Service',
    titleJp: 'ルームサービス',
    description: 'Order food and drinks to your room',
    order: 5,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'もしもし、ルームサービスをお願いしたいのですが。',
        romaji: 'Moshi moshi, ruumu saabisu wo onegai shitai no desu ga.',
        english: 'Hello, I\'d like to order room service.',
      },
      {
        speaker: 'Staff',
        speakerJp: 'スタッフ',
        japanese: 'はい、ご注文をどうぞ。',
        romaji: 'Hai, gochuumon wo douzo.',
        english: 'Yes, please go ahead with your order.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'サンドイッチとコーヒーをお願いします。',
        romaji: 'Sandoicchi to koohii wo onegai shimasu.',
        english: 'A sandwich and coffee, please.',
      },
      {
        speaker: 'Staff',
        speakerJp: 'スタッフ',
        japanese: 'かしこまりました。お部屋番号をお願いします。',
        romaji: 'Kashikomarimashita. Oheya bangou wo onegai shimasu.',
        english: 'Certainly. May I have your room number?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '五〇三号室です。どのくらいで届きますか？',
        romaji: 'Go-zero-san goushitsu desu. Dono kurai de todokimasu ka?',
        english: 'Room 503. How long will it take to arrive?',
      },
    ],
    vocabulary: [
      { japanese: 'ルームサービス', romaji: 'ruumu saabisu', english: 'Room service', partOfSpeech: 'noun' },
      { japanese: '注文', romaji: 'chuumon', english: 'Order', partOfSpeech: 'noun' },
      { japanese: '届く', romaji: 'todoku', english: 'To arrive / be delivered', partOfSpeech: 'verb' },
      { japanese: 'かしこまりました', romaji: 'kashikomarimashita', english: 'Certainly (very polite)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: 'かしこまりました — Certainly / Understood',
        content: 'An extremely polite acknowledgment used by hotel and restaurant staff. More formal than 分かりました.',
        example: { japanese: 'かしこまりました。', romaji: 'Kashikomarimashita.', english: 'Certainly.' },
      },
      {
        title: 'どのくらいで〜 (dono kurai de) — In About How Long',
        content: 'どのくらいで asks about the time needed for something to happen.',
        example: { japanese: 'どのくらいで届きますか？', romaji: 'Dono kurai de todokimasu ka?', english: 'How long will it take to arrive?' },
      },
    ],
  },

  // --- Hotel Lesson 6: Asking about WiFi ---
  {
    id: 'hotel-06',
    topicId: 'hotel',
    title: 'Asking About WiFi',
    titleJp: 'WiFiについて聞く',
    description: 'Connect to the hotel WiFi',
    order: 6,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、WiFiはありますか？',
        romaji: 'Sumimasen, waifai wa arimasu ka?',
        english: 'Excuse me, is there WiFi?',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'はい、無料WiFiがあります。',
        romaji: 'Hai, muryou waifai ga arimasu.',
        english: 'Yes, we have free WiFi.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'パスワードは何ですか？',
        romaji: 'Pasuwaado wa nan desu ka?',
        english: 'What is the password?',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'パスワードはこちらのカードに書いてあります。ネットワーク名は「Hotel-Guest」です。',
        romaji: 'Pasuwaado wa kochira no kaado ni kaite arimasu. Nettowaaku mei wa "Hotel-Guest" desu.',
        english: 'The password is written on this card. The network name is "Hotel-Guest."',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。部屋でも使えますか？',
        romaji: 'Arigatou gozaimasu. Heya de mo tsukaemasu ka?',
        english: 'Thank you. Can I use it in my room too?',
      },
    ],
    vocabulary: [
      { japanese: '無料', romaji: 'muryou', english: 'Free (no charge)', partOfSpeech: 'noun' },
      { japanese: 'パスワード', romaji: 'pasuwaado', english: 'Password', partOfSpeech: 'noun' },
      { japanese: '書いてある', romaji: 'kaite aru', english: 'Is written', partOfSpeech: 'phrase' },
      { japanese: '部屋', romaji: 'heya', english: 'Room', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜に書いてあります (ni kaite arimasu) — It Is Written On',
        content: 'The te-form + あります indicates a state resulting from a completed action. 書いてあります means "it has been written" (and remains so).',
        example: { japanese: 'カードに書いてあります。', romaji: 'Kaado ni kaite arimasu.', english: 'It\'s written on the card.' },
      },
      {
        title: '〜でも (demo) — Even At / Also At',
        content: 'で (location particle) + も (also) = でも, meaning "even at" or "also in."',
        example: { japanese: '部屋でも使えますか？', romaji: 'Heya de mo tsukaemasu ka?', english: 'Can I use it in my room too?' },
      },
    ],
  },

  // --- Hotel Lesson 7: Requesting extra items ---
  {
    id: 'hotel-07',
    topicId: 'hotel',
    title: 'Requesting Extra Items',
    titleJp: '追加のお願い',
    description: 'Ask for extra towels, pillows, and other items',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、タオルをもう一枚いただけますか？',
        romaji: 'Sumimasen, taoru wo mou ichimai itadakemasu ka?',
        english: 'Excuse me, could I have one more towel?',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'はい、もちろんです。他に何か必要なものはありますか？',
        romaji: 'Hai, mochiron desu. Hoka ni nanika hitsuyou na mono wa arimasu ka?',
        english: 'Yes, of course. Is there anything else you need?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '枕をもう一つお願いできますか？',
        romaji: 'Makura wo mou hitotsu onegai dekimasu ka?',
        english: 'Could I have one more pillow?',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'かしこまりました。タオルと枕をお部屋にお届けします。',
        romaji: 'Kashikomarimashita. Taoru to makura wo oheya ni otodoke shimasu.',
        english: 'Certainly. We\'ll deliver the towel and pillow to your room.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。助かります。',
        romaji: 'Arigatou gozaimasu. Tasukarimasu.',
        english: 'Thank you. That\'s very helpful.',
      },
    ],
    vocabulary: [
      { japanese: 'タオル', romaji: 'taoru', english: 'Towel', partOfSpeech: 'noun' },
      { japanese: '枕', romaji: 'makura', english: 'Pillow', partOfSpeech: 'noun' },
      { japanese: '一枚', romaji: 'ichimai', english: 'One (flat object)', partOfSpeech: 'counter' },
      { japanese: 'もちろん', romaji: 'mochiron', english: 'Of course', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: 'もう一つ / もう一枚 — One More (with counters)',
        content: 'もう + counter means "one more." Use the appropriate counter: 一つ (general), 一枚 (flat things), 一本 (cylindrical).',
        example: { japanese: 'もう一枚ください。', romaji: 'Mou ichimai kudasai.', english: 'One more (flat item), please.' },
      },
      {
        title: '何か〜ものはありますか — Is There Anything~?',
        content: '何か + adjective + ものはありますか asks "is there anything [adjective]?"',
        example: { japanese: '何か必要なものはありますか？', romaji: 'Nanika hitsuyou na mono wa arimasu ka?', english: 'Is there anything you need?' },
      },
    ],
  },

  // --- Hotel Lesson 8: Asking about checkout ---
  {
    id: 'hotel-08',
    topicId: 'hotel',
    title: 'Asking About Checkout',
    titleJp: 'チェックアウトについて',
    description: 'Inquire about checkout time and procedures',
    order: 8,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'チェックアウトは何時ですか？',
        romaji: 'Chekkuauto wa nanji desu ka?',
        english: 'What time is checkout?',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'チェックアウトは十一時です。',
        romaji: 'Chekkuauto wa juuichiji desu.',
        english: 'Checkout is at 11 o\'clock.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'レイトチェックアウトはできますか？',
        romaji: 'Reito chekkuauto wa dekimasu ka?',
        english: 'Is late checkout possible?',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: '十三時まで延長できます。追加料金は千円です。',
        romaji: 'Juusanji made enchou dekimasu. Tsuika ryoukin wa sen en desu.',
        english: 'You can extend until 1 PM. The additional charge is 1,000 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'では、十三時までお願いします。',
        romaji: 'Dewa, juusanji made onegai shimasu.',
        english: 'Then, until 1 PM, please.',
      },
    ],
    vocabulary: [
      { japanese: 'チェックアウト', romaji: 'chekkuauto', english: 'Checkout', partOfSpeech: 'noun' },
      { japanese: '延長', romaji: 'enchou', english: 'Extension', partOfSpeech: 'noun' },
      { japanese: '追加料金', romaji: 'tsuika ryoukin', english: 'Additional charge', partOfSpeech: 'noun' },
      { japanese: 'できる', romaji: 'dekiru', english: 'Can do / possible', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜はできますか (wa dekimasu ka) — Is ~ Possible?',
        content: 'できます means "is possible" or "can do." A simple way to ask if something is available.',
        example: { japanese: 'レイトチェックアウトはできますか？', romaji: 'Reito chekkuauto wa dekimasu ka?', english: 'Is late checkout possible?' },
      },
      {
        title: 'では (dewa) — Then / In That Case',
        content: 'では (or the casual じゃ) introduces a decision or next action based on what was just said.',
        example: { japanese: 'では、お願いします。', romaji: 'Dewa, onegai shimasu.', english: 'Then, please (do that).' },
      },
    ],
  },

  // --- Hotel Lesson 9: Leaving luggage ---
  {
    id: 'hotel-09',
    topicId: 'hotel',
    title: 'Leaving Luggage',
    titleJp: '荷物を預ける',
    description: 'Store luggage at the hotel before or after checkout',
    order: 9,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'チェックアウトの後、荷物を預かっていただけますか？',
        romaji: 'Chekkuauto no ato, nimotsu wo azukatte itadakemasu ka?',
        english: 'After checkout, could you hold my luggage?',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'はい、もちろんです。何時に取りに来られますか？',
        romaji: 'Hai, mochiron desu. Nanji ni tori ni koraremasu ka?',
        english: 'Yes, of course. What time will you come to pick it up?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '夕方の五時ごろに戻ります。大丈夫ですか？',
        romaji: 'Yuugata no goji goro ni modorimasu. Daijoubu desu ka?',
        english: 'I\'ll be back around 5 PM. Is that okay?',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: '大丈夫ですよ。スーツケースは何個ありますか？',
        romaji: 'Daijoubu desu yo. Suutsukeesu wa nanko arimasu ka?',
        english: 'That\'s fine. How many suitcases do you have?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'スーツケース二個とリュック一つです。お願いします。',
        romaji: 'Suutsukeesu niko to ryukku hitotsu desu. Onegai shimasu.',
        english: 'Two suitcases and one backpack. Thank you.',
      },
    ],
    vocabulary: [
      { japanese: '荷物', romaji: 'nimotsu', english: 'Luggage / baggage', partOfSpeech: 'noun' },
      { japanese: '預かる', romaji: 'azukaru', english: 'To hold / keep (for someone)', partOfSpeech: 'verb' },
      { japanese: '夕方', romaji: 'yuugata', english: 'Evening / late afternoon', partOfSpeech: 'noun' },
      { japanese: '戻る', romaji: 'modoru', english: 'To return / come back', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜の後 (no ato) — After~',
        content: 'Noun + の後 means "after [noun]." Used to sequence events in time.',
        example: { japanese: 'チェックアウトの後', romaji: 'Chekkuauto no ato', english: 'After checkout' },
      },
      {
        title: '〜ごろ (goro) — Around (time)',
        content: 'ごろ after a specific time means "around" that time. Similar to ぐらい but used with clock times.',
        example: { japanese: '五時ごろに戻ります。', romaji: 'Goji goro ni modorimasu.', english: 'I\'ll return around 5 o\'clock.' },
      },
    ],
  },

  // --- Hotel Lesson 10: Checking out ---
  {
    id: 'hotel-10',
    topicId: 'hotel',
    title: 'Checking Out',
    titleJp: 'チェックアウトする',
    description: 'Complete the checkout process and pay the bill',
    order: 10,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'チェックアウトをお願いします。五〇三号室です。',
        romaji: 'Chekkuauto wo onegai shimasu. Go-zero-san goushitsu desu.',
        english: 'I\'d like to check out, please. Room 503.',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: 'はい。ミニバーのご利用はありましたか？',
        romaji: 'Hai. Minibaa no goriyou wa arimashita ka?',
        english: 'Yes. Did you use the minibar?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいえ、使っていません。',
        romaji: 'Iie, tsukatte imasen.',
        english: 'No, I didn\'t use it.',
      },
      {
        speaker: 'Staff',
        speakerJp: 'フロント',
        japanese: '合計は三万六千円です。お支払いはどうなさいますか？',
        romaji: 'Goukei wa sanman rokusen en desu. Oshiharai wa dou nasaimasu ka?',
        english: 'The total is 36,000 yen. How would you like to pay?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'カードでお願いします。とても快適でした。ありがとうございました。',
        romaji: 'Kaado de onegai shimasu. Totemo kaiteki deshita. Arigatou gozaimashita.',
        english: 'By card, please. It was very comfortable. Thank you.',
      },
    ],
    vocabulary: [
      { japanese: '合計', romaji: 'goukei', english: 'Total', partOfSpeech: 'noun' },
      { japanese: '支払い', romaji: 'shiharai', english: 'Payment', partOfSpeech: 'noun' },
      { japanese: '快適', romaji: 'kaiteki', english: 'Comfortable', partOfSpeech: 'adjective' },
      { japanese: 'ミニバー', romaji: 'minibaa', english: 'Minibar', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: 'どうなさいますか — How Would You Like To (honorific)',
        content: 'なさいます is the honorific form of します (to do). Used by staff addressing customers.',
        example: { japanese: 'お支払いはどうなさいますか？', romaji: 'Oshiharai wa dou nasaimasu ka?', english: 'How would you like to pay?' },
      },
      {
        title: '〜でした (deshita) — Past Tense of です',
        content: 'でした is the past tense of です. Used to describe how something was.',
        example: { japanese: '快適でした。', romaji: 'Kaiteki deshita.', english: 'It was comfortable.' },
      },
    ],
  },
];

// ============================================================
// TOPIC 9: Weather & Seasons (天気と季節)
// ============================================================

const weatherTopic: Topic = {
  id: 'weather',
  title: 'Weather & Seasons',
  titleJp: '天気と季節',
  description: 'Talk about weather, seasons, and climate in Japanese',
  icon: '🌤️',
  lessonIds: [
    'weather-01',
    'weather-02',
    'weather-03',
    'weather-04',
    'weather-05',
    'weather-06',
    'weather-07',
    'weather-08',
    'weather-09',
    'weather-10',
  ],
};

const weatherLessons: Lesson[] = [
  // --- Weather Lesson 1: Today's weather ---
  {
    id: 'weather-01',
    topicId: 'weather',
    title: 'Today\'s Weather',
    titleJp: '今日の天気',
    description: 'Talk about today\'s weather',
    order: 1,
    dialogue: [
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: '今日はいい天気ですね。',
        romaji: 'Kyou wa ii tenki desu ne.',
        english: 'Nice weather today, isn\'t it?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、とても気持ちいいですね。空が青いです。',
        romaji: 'Hai, totemo kimochi ii desu ne. Sora ga aoi desu.',
        english: 'Yes, it feels really nice. The sky is blue.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: '散歩に行きませんか？',
        romaji: 'Sanpo ni ikimasen ka?',
        english: 'Shall we go for a walk?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいですね。でも少し風が強いですね。',
        romaji: 'Ii desu ne. Demo sukoshi kaze ga tsuyoi desu ne.',
        english: 'Sounds good. But the wind is a bit strong.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: '上着を持っていきましょう。',
        romaji: 'Uwagi wo motte ikimashou.',
        english: 'Let\'s bring a jacket.',
      },
    ],
    vocabulary: [
      { japanese: '天気', romaji: 'tenki', english: 'Weather', partOfSpeech: 'noun' },
      { japanese: '空', romaji: 'sora', english: 'Sky', partOfSpeech: 'noun' },
      { japanese: '風', romaji: 'kaze', english: 'Wind', partOfSpeech: 'noun' },
      { japanese: '強い', romaji: 'tsuyoi', english: 'Strong', partOfSpeech: 'adjective' },
      { japanese: '上着', romaji: 'uwagi', english: 'Jacket / outer garment', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜ませんか (masen ka) — Shall We / Won\'t You',
        content: 'The negative question form is used as a polite invitation. 行きませんか means "Won\'t you go?" or "Shall we go?"',
        example: { japanese: '散歩に行きませんか？', romaji: 'Sanpo ni ikimasen ka?', english: 'Shall we go for a walk?' },
      },
      {
        title: '〜ましょう (mashou) — Let\'s~',
        content: 'The volitional form ましょう expresses a suggestion to do something together.',
        example: { japanese: '持っていきましょう。', romaji: 'Motte ikimashou.', english: 'Let\'s bring (it).' },
      },
    ],
  },

  // --- Weather Lesson 2: Weather forecast ---
  {
    id: 'weather-02',
    topicId: 'weather',
    title: 'Weather Forecast',
    titleJp: '天気予報',
    description: 'Discuss the weather forecast',
    order: 2,
    dialogue: [
      {
        speaker: 'Suzuki',
        speakerJp: '鈴木さん',
        japanese: '明日の天気予報を見ましたか？',
        romaji: 'Ashita no tenki yohou wo mimashita ka?',
        english: 'Did you see tomorrow\'s weather forecast?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいえ、まだ見ていません。明日はどんな天気ですか？',
        romaji: 'Iie, mada mite imasen. Ashita wa donna tenki desu ka?',
        english: 'No, I haven\'t yet. What\'s the weather like tomorrow?',
      },
      {
        speaker: 'Suzuki',
        speakerJp: '鈴木さん',
        japanese: '午前中は晴れですが、午後から雨が降るそうです。',
        romaji: 'Gozenchu wa hare desu ga, gogo kara ame ga furu sou desu.',
        english: 'It\'ll be sunny in the morning, but I heard it\'ll rain from the afternoon.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そうですか。傘を持っていった方がいいですね。',
        romaji: 'Sou desu ka. Kasa wo motte itta hou ga ii desu ne.',
        english: 'I see. I\'d better bring an umbrella.',
      },
      {
        speaker: 'Suzuki',
        speakerJp: '鈴木さん',
        japanese: 'はい、そうですね。気温も下がるみたいですよ。',
        romaji: 'Hai, sou desu ne. Kion mo sagaru mitai desu yo.',
        english: 'Yes, that\'s right. The temperature seems to be dropping too.',
      },
    ],
    vocabulary: [
      { japanese: '天気予報', romaji: 'tenki yohou', english: 'Weather forecast', partOfSpeech: 'noun' },
      { japanese: '晴れ', romaji: 'hare', english: 'Sunny / clear', partOfSpeech: 'noun' },
      { japanese: '雨', romaji: 'ame', english: 'Rain', partOfSpeech: 'noun' },
      { japanese: '傘', romaji: 'kasa', english: 'Umbrella', partOfSpeech: 'noun' },
      { japanese: '気温', romaji: 'kion', english: 'Temperature', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜そうです (sou desu) — I Heard That~ / Reportedly',
        content: 'Plain form + そうです indicates hearsay - information you received from another source.',
        example: { japanese: '雨が降るそうです。', romaji: 'Ame ga furu sou desu.', english: 'I heard it\'s going to rain.' },
      },
      {
        title: '〜た方がいい (ta hou ga ii) — Had Better / Should',
        content: 'Past tense + 方がいい gives advice or suggests a recommended course of action.',
        example: { japanese: '傘を持っていった方がいい。', romaji: 'Kasa wo motte itta hou ga ii.', english: 'You should bring an umbrella.' },
      },
    ],
  },

  // --- Weather Lesson 3: Hot weather ---
  {
    id: 'weather-03',
    topicId: 'weather',
    title: 'Hot Weather',
    titleJp: '暑い日',
    description: 'Talk about hot weather and staying cool',
    order: 3,
    dialogue: [
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '今日はすごく暑いですね！',
        romaji: 'Kyou wa sugoku atsui desu ne!',
        english: 'It\'s so hot today!',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '本当に。三十五度もあるそうですよ。',
        romaji: 'Hontou ni. Sanjuugo do mo aru sou desu yo.',
        english: 'It really is. I heard it\'s as high as 35 degrees.',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '熱中症に気をつけてくださいね。水をたくさん飲んでください。',
        romaji: 'Necchuushou ni ki wo tsukete kudasai ne. Mizu wo takusan nonde kudasai.',
        english: 'Please be careful of heatstroke. Drink lots of water.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、そうします。冷たいものが飲みたいです。',
        romaji: 'Hai, sou shimasu. Tsumetai mono ga nomitai desu.',
        english: 'Yes, I will. I want to drink something cold.',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'あそこの自動販売機で冷たいお茶を買いましょう。',
        romaji: 'Asoko no jidouhanbaiki de tsumetai ocha wo kaimashou.',
        english: 'Let\'s buy cold tea from that vending machine over there.',
      },
    ],
    vocabulary: [
      { japanese: '暑い', romaji: 'atsui', english: 'Hot (weather)', partOfSpeech: 'adjective' },
      { japanese: '度', romaji: 'do', english: 'Degree(s)', partOfSpeech: 'counter' },
      { japanese: '熱中症', romaji: 'necchuushou', english: 'Heatstroke', partOfSpeech: 'noun' },
      { japanese: '冷たい', romaji: 'tsumetai', english: 'Cold (to touch)', partOfSpeech: 'adjective' },
      { japanese: '自動販売機', romaji: 'jidouhanbaiki', english: 'Vending machine', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '気をつけてください (ki wo tsukete kudasai) — Please Be Careful',
        content: 'A set expression meaning "please be careful." Add に + noun to specify what to be careful of.',
        example: { japanese: '熱中症に気をつけてください。', romaji: 'Necchuushou ni ki wo tsukete kudasai.', english: 'Please be careful of heatstroke.' },
      },
      {
        title: '〜もある (mo aru) — As Much As~',
        content: 'も after a number emphasizes that the quantity is surprisingly large.',
        example: { japanese: '三十五度もあります。', romaji: 'Sanjuugo do mo arimasu.', english: 'It\'s as high as 35 degrees.' },
      },
    ],
  },

  // --- Weather Lesson 4: Cold weather ---
  {
    id: 'weather-04',
    topicId: 'weather',
    title: 'Cold Weather',
    titleJp: '寒い日',
    description: 'Talk about cold weather and staying warm',
    order: 4,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '今日は寒いですね。手が冷たくなりました。',
        romaji: 'Kyou wa samui desu ne. Te ga tsumetaku narimashita.',
        english: 'It\'s cold today. My hands got cold.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '本当ですね。マフラーと手袋が必要ですね。',
        romaji: 'Hontou desu ne. Mafuraa to tebukuro ga hitsuyou desu ne.',
        english: 'It really is. We need scarves and gloves.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '今夜は雪が降るかもしれません。',
        romaji: 'Konya wa yuki ga furu kamoshiremasen.',
        english: 'It might snow tonight.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '雪ですか！きれいですが、滑りやすいですね。',
        romaji: 'Yuki desu ka! Kirei desu ga, suberiyasui desu ne.',
        english: 'Snow! It\'s pretty, but slippery.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'どこかで温かいものを飲みましょう。',
        romaji: 'Doko ka de atatakai mono wo nomimashou.',
        english: 'Let\'s drink something warm somewhere.',
      },
    ],
    vocabulary: [
      { japanese: '寒い', romaji: 'samui', english: 'Cold (weather)', partOfSpeech: 'adjective' },
      { japanese: '雪', romaji: 'yuki', english: 'Snow', partOfSpeech: 'noun' },
      { japanese: '手袋', romaji: 'tebukuro', english: 'Gloves', partOfSpeech: 'noun' },
      { japanese: 'マフラー', romaji: 'mafuraa', english: 'Scarf', partOfSpeech: 'noun' },
      { japanese: '温かい', romaji: 'atatakai', english: 'Warm', partOfSpeech: 'adjective' },
    ],
    grammarNotes: [
      {
        title: '〜かもしれません (kamoshiremasen) — Might / Maybe',
        content: 'Plain form + かもしれません expresses possibility or uncertainty.',
        example: { japanese: '雪が降るかもしれません。', romaji: 'Yuki ga furu kamoshiremasen.', english: 'It might snow.' },
      },
      {
        title: '〜くなる (ku naru) — To Become~ (i-adjectives)',
        content: 'Drop い from an i-adjective and add くなる to express "become [adjective]."',
        example: { japanese: '冷たくなりました。', romaji: 'Tsumetaku narimashita.', english: 'It got cold.' },
      },
    ],
  },

  // --- Weather Lesson 5: Rainy days ---
  {
    id: 'weather-05',
    topicId: 'weather',
    title: 'Rainy Days',
    titleJp: '雨の日',
    description: 'Deal with rainy weather',
    order: 5,
    dialogue: [
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: 'あ、雨が降ってきましたね。',
        romaji: 'A, ame ga futte kimashita ne.',
        english: 'Oh, it started raining.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'えっ、傘を持っていません。どうしましょう。',
        romaji: 'E, kasa wo motte imasen. Dou shimashou.',
        english: 'Oh no, I don\'t have an umbrella. What should we do?',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: 'コンビニでビニール傘を買えますよ。',
        romaji: 'Konbini de biniiru gasa wo kaemasu yo.',
        english: 'You can buy a plastic umbrella at the convenience store.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そうですね。この雨はいつまで続きますか？',
        romaji: 'Sou desu ne. Kono ame wa itsu made tsuzukimasu ka?',
        english: 'Right. How long will this rain last?',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: '夕方にはやむと思いますよ。',
        romaji: 'Yuugata ni wa yamu to omoimasu yo.',
        english: 'I think it\'ll stop by evening.',
      },
    ],
    vocabulary: [
      { japanese: '降る', romaji: 'furu', english: 'To fall (rain/snow)', partOfSpeech: 'verb' },
      { japanese: 'ビニール傘', romaji: 'biniiru gasa', english: 'Plastic umbrella', partOfSpeech: 'noun' },
      { japanese: '続く', romaji: 'tsuzuku', english: 'To continue / last', partOfSpeech: 'verb' },
      { japanese: 'やむ', romaji: 'yamu', english: 'To stop (rain)', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜てきました (te kimashita) — Has Started To~ / Has Come To~',
        content: 'Te-form + きました indicates a change that has started occurring or is approaching.',
        example: { japanese: '雨が降ってきました。', romaji: 'Ame ga futte kimashita.', english: 'It has started raining.' },
      },
      {
        title: '〜と思います (to omoimasu) — I Think~',
        content: 'Plain form + と思います expresses a personal opinion or expectation.',
        example: { japanese: 'やむと思います。', romaji: 'Yamu to omoimasu.', english: 'I think it will stop.' },
      },
    ],
  },

  // --- Weather Lesson 6: Spring ---
  {
    id: 'weather-06',
    topicId: 'weather',
    title: 'Seasons - Spring',
    titleJp: '春',
    description: 'Talk about spring and cherry blossoms',
    order: 6,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'もうすぐ春ですね。桜が楽しみです。',
        romaji: 'Mou sugu haru desu ne. Sakura ga tanoshimi desu.',
        english: 'Spring is almost here. I\'m looking forward to the cherry blossoms.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '桜はいつ咲きますか？',
        romaji: 'Sakura wa itsu sakimasu ka?',
        english: 'When do the cherry blossoms bloom?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '東京では三月末から四月上旬に咲きます。',
        romaji: 'Toukyou de wa sangatsu matsu kara shigatsu joujun ni sakimasu.',
        english: 'In Tokyo, they bloom from late March to early April.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'お花見をしたいです。いい場所はありますか？',
        romaji: 'Ohanami wo shitai desu. Ii basho wa arimasu ka?',
        english: 'I want to do cherry blossom viewing. Are there good spots?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '上野公園がおすすめですよ。一緒に行きましょう！',
        romaji: 'Ueno kouen ga osusume desu yo. Issho ni ikimashou!',
        english: 'I recommend Ueno Park. Let\'s go together!',
      },
    ],
    vocabulary: [
      { japanese: '春', romaji: 'haru', english: 'Spring', partOfSpeech: 'noun' },
      { japanese: '桜', romaji: 'sakura', english: 'Cherry blossom', partOfSpeech: 'noun' },
      { japanese: '咲く', romaji: 'saku', english: 'To bloom', partOfSpeech: 'verb' },
      { japanese: 'お花見', romaji: 'ohanami', english: 'Cherry blossom viewing', partOfSpeech: 'noun' },
      { japanese: 'おすすめ', romaji: 'osusume', english: 'Recommendation', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜が楽しみです (ga tanoshimi desu) — Looking Forward To~',
        content: '[Noun] + が楽しみです means "I\'m looking forward to [noun]."',
        example: { japanese: '桜が楽しみです。', romaji: 'Sakura ga tanoshimi desu.', english: 'I\'m looking forward to the cherry blossoms.' },
      },
      {
        title: 'もうすぐ (mou sugu) — Soon / Almost',
        content: 'もうすぐ expresses that something is about to happen.',
        example: { japanese: 'もうすぐ春です。', romaji: 'Mou sugu haru desu.', english: 'Spring is almost here.' },
      },
    ],
  },

  // --- Weather Lesson 7: Summer ---
  {
    id: 'weather-07',
    topicId: 'weather',
    title: 'Seasons - Summer',
    titleJp: '夏',
    description: 'Talk about summer activities and heat',
    order: 7,
    dialogue: [
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '夏休みの予定はありますか？',
        romaji: 'Natsuyasumi no yotei wa arimasu ka?',
        english: 'Do you have plans for summer vacation?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '海に行きたいと思っています。日本の夏は蒸し暑いですね。',
        romaji: 'Umi ni ikitai to omotte imasu. Nihon no natsu wa mushiatsui desu ne.',
        english: 'I\'m thinking of going to the beach. Japanese summers are humid.',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'そうですね。梅雨が終わると本格的に暑くなりますよ。',
        romaji: 'Sou desu ne. Tsuyu ga owaru to honkakuteki ni atsuku narimasu yo.',
        english: 'That\'s right. Once the rainy season ends, it gets really hot.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '花火大会もありますよね？',
        romaji: 'Hanabi taikai mo arimasu yo ne?',
        english: 'There are also fireworks festivals, right?',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'はい！八月にたくさんあります。浴衣を着て行きましょう。',
        romaji: 'Hai! Hachigatsu ni takusan arimasu. Yukata wo kite ikimashou.',
        english: 'Yes! There are many in August. Let\'s wear yukata and go.',
      },
    ],
    vocabulary: [
      { japanese: '夏', romaji: 'natsu', english: 'Summer', partOfSpeech: 'noun' },
      { japanese: '蒸し暑い', romaji: 'mushiatsui', english: 'Humid and hot', partOfSpeech: 'adjective' },
      { japanese: '梅雨', romaji: 'tsuyu', english: 'Rainy season', partOfSpeech: 'noun' },
      { japanese: '花火大会', romaji: 'hanabi taikai', english: 'Fireworks festival', partOfSpeech: 'noun' },
      { japanese: '浴衣', romaji: 'yukata', english: 'Yukata (summer kimono)', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜と思っています (to omotte imasu) — I\'m Thinking Of~',
        content: 'Verb (tai form) + と思っています indicates an ongoing intention or plan you have in mind.',
        example: { japanese: '行きたいと思っています。', romaji: 'Ikitai to omotte imasu.', english: 'I\'m thinking of going.' },
      },
      {
        title: '〜を着て行く (wo kite iku) — To Wear ~ and Go',
        content: 'Te-form of 着る (to wear) + 行く means "to go wearing" something.',
        example: { japanese: '浴衣を着て行きましょう。', romaji: 'Yukata wo kite ikimashou.', english: 'Let\'s wear yukata and go.' },
      },
    ],
  },

  // --- Weather Lesson 8: Autumn ---
  {
    id: 'weather-08',
    topicId: 'weather',
    title: 'Seasons - Autumn',
    titleJp: '秋',
    description: 'Talk about autumn foliage and activities',
    order: 8,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '秋になりましたね。涼しくなってきました。',
        romaji: 'Aki ni narimashita ne. Suzushiku natte kimashita.',
        english: 'Autumn has arrived. It\'s getting cooler.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '紅葉の季節ですね。どこか見に行きませんか？',
        romaji: 'Kouyou no kisetsu desu ne. Dokoka mi ni ikimasen ka?',
        english: 'It\'s the season for fall foliage. Shall we go see it somewhere?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '京都の紅葉はとてもきれいですよ。',
        romaji: 'Kyouto no kouyou wa totemo kirei desu yo.',
        english: 'The fall foliage in Kyoto is very beautiful.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '京都ですか。いいですね。秋の食べ物も楽しみです。',
        romaji: 'Kyouto desu ka. Ii desu ne. Aki no tabemono mo tanoshimi desu.',
        english: 'Kyoto? Sounds nice. I\'m also looking forward to autumn food.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '焼き芋やさんまがおいしいですよ。',
        romaji: 'Yakiimo ya sanma ga oishii desu yo.',
        english: 'Roasted sweet potatoes and Pacific saury are delicious.',
      },
    ],
    vocabulary: [
      { japanese: '秋', romaji: 'aki', english: 'Autumn / fall', partOfSpeech: 'noun' },
      { japanese: '紅葉', romaji: 'kouyou', english: 'Autumn foliage / fall colors', partOfSpeech: 'noun' },
      { japanese: '涼しい', romaji: 'suzushii', english: 'Cool (weather)', partOfSpeech: 'adjective' },
      { japanese: '季節', romaji: 'kisetsu', english: 'Season', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜くなってきました (ku natte kimashita) — Has Been Getting~',
        content: 'I-adjective (ku form) + なってきました indicates a gradual change that has been happening.',
        example: { japanese: '涼しくなってきました。', romaji: 'Suzushiku natte kimashita.', english: 'It\'s been getting cooler.' },
      },
      {
        title: '〜に行きませんか (ni ikimasen ka) — Shall We Go To~',
        content: 'Verb stem + に行きませんか is a polite invitation to go do something together.',
        example: { japanese: '見に行きませんか？', romaji: 'Mi ni ikimasen ka?', english: 'Shall we go see (it)?' },
      },
    ],
  },

  // --- Weather Lesson 9: Winter ---
  {
    id: 'weather-09',
    topicId: 'weather',
    title: 'Seasons - Winter',
    titleJp: '冬',
    description: 'Talk about winter weather and activities',
    order: 9,
    dialogue: [
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '今朝はとても寒かったですね。氷点下だったそうです。',
        romaji: 'Kesa wa totemo samukatta desu ne. Hyoutenka datta sou desu.',
        english: 'It was very cold this morning. I heard it was below zero.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '冬が来ましたね。スキーに行きたいです。',
        romaji: 'Fuyu ga kimashita ne. Sukii ni ikitai desu.',
        english: 'Winter has come. I want to go skiing.',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '北海道のスキー場は最高ですよ。パウダースノーで有名です。',
        romaji: 'Hokkaidou no sukiijou wa saikou desu yo. Paudaa sunoo de yuumei desu.',
        english: 'Hokkaido\'s ski resorts are the best. They\'re famous for powder snow.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいですね。温泉にも入りたいです。',
        romaji: 'Ii desu ne. Onsen ni mo hairitai desu.',
        english: 'That sounds great. I also want to take a hot spring bath.',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '冬の温泉は最高ですよ。体が温まります。',
        romaji: 'Fuyu no onsen wa saikou desu yo. Karada ga atatamarimaasu.',
        english: 'Winter hot springs are the best. They warm your body.',
      },
    ],
    vocabulary: [
      { japanese: '冬', romaji: 'fuyu', english: 'Winter', partOfSpeech: 'noun' },
      { japanese: '氷点下', romaji: 'hyoutenka', english: 'Below freezing', partOfSpeech: 'noun' },
      { japanese: 'スキー場', romaji: 'sukiijou', english: 'Ski resort', partOfSpeech: 'noun' },
      { japanese: '温泉', romaji: 'onsen', english: 'Hot spring', partOfSpeech: 'noun' },
      { japanese: '有名', romaji: 'yuumei', english: 'Famous', partOfSpeech: 'adjective' },
    ],
    grammarNotes: [
      {
        title: '〜で有名です (de yuumei desu) — Famous For~',
        content: 'で marks the reason for fame. [Noun] + で有名です means "famous for [noun]."',
        example: { japanese: 'パウダースノーで有名です。', romaji: 'Paudaa sunoo de yuumei desu.', english: 'Famous for powder snow.' },
      },
      {
        title: '〜にも入りたい (ni mo hairitai) — Also Want To Enter~',
        content: 'Adding も to に emphasizes "also." 入りたい is "want to enter / take (a bath)."',
        example: { japanese: '温泉にも入りたいです。', romaji: 'Onsen ni mo hairitai desu.', english: 'I also want to take a hot spring bath.' },
      },
    ],
  },

  // --- Weather Lesson 10: Natural disasters / typhoons ---
  {
    id: 'weather-10',
    topicId: 'weather',
    title: 'Natural Disasters & Typhoons',
    titleJp: '台風と自然災害',
    description: 'Talk about typhoons and natural disaster safety',
    order: 10,
    dialogue: [
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '台風が近づいているそうです。明日は気をつけてください。',
        romaji: 'Taifuu ga chikazuite iru sou desu. Ashita wa ki wo tsukete kudasai.',
        english: 'I heard a typhoon is approaching. Please be careful tomorrow.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '台風ですか。電車は動きますか？',
        romaji: 'Taifuu desu ka. Densha wa ugokimasu ka?',
        english: 'A typhoon? Will the trains run?',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '運休になるかもしれません。ニュースを確認してください。',
        romaji: 'Unkyuu ni naru kamoshiremasen. Nyuusu wo kakunin shite kudasai.',
        english: 'They might be suspended. Please check the news.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '食料と水を買っておいた方がいいですか？',
        romaji: 'Shokuryou to mizu wo katte oita hou ga ii desu ka?',
        english: 'Should I buy food and water in advance?',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'はい、念のため買っておきましょう。窓も閉めてくださいね。',
        romaji: 'Hai, nen no tame katte okimashou. Mado mo shimete kudasai ne.',
        english: 'Yes, let\'s buy some just in case. Please close the windows too.',
      },
    ],
    vocabulary: [
      { japanese: '台風', romaji: 'taifuu', english: 'Typhoon', partOfSpeech: 'noun' },
      { japanese: '運休', romaji: 'unkyuu', english: 'Service suspension', partOfSpeech: 'noun' },
      { japanese: '確認', romaji: 'kakunin', english: 'Confirmation / checking', partOfSpeech: 'noun' },
      { japanese: '食料', romaji: 'shokuryou', english: 'Food / provisions', partOfSpeech: 'noun' },
      { japanese: '念のため', romaji: 'nen no tame', english: 'Just in case', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜ておく (te oku) — To Do In Advance / Preparation',
        content: 'Te-form + おく means to do something in advance or in preparation for something.',
        example: { japanese: '買っておいた方がいい。', romaji: 'Katte oita hou ga ii.', english: 'You should buy (it) in advance.' },
      },
      {
        title: '〜になる (ni naru) — To Become~',
        content: 'Noun + になる means "to become [noun]." 運休になる means "to become suspended (services)."',
        example: { japanese: '運休になるかもしれません。', romaji: 'Unkyuu ni naru kamoshiremasen.', english: 'Services might be suspended.' },
      },
    ],
  },
];

// ============================================================
// TOPIC 10: Making Plans with Friends (友達と予定)
// ============================================================

const makingPlansTopic: Topic = {
  id: 'making-plans',
  title: 'Making Plans with Friends',
  titleJp: '友達と予定',
  description: 'Invite friends, make plans, and coordinate schedules',
  icon: '📅',
  lessonIds: [
    'making-plans-01',
    'making-plans-02',
    'making-plans-03',
    'making-plans-04',
    'making-plans-05',
    'making-plans-06',
    'making-plans-07',
    'making-plans-08',
    'making-plans-09',
    'making-plans-10',
  ],
};

const makingPlansLessons: Lesson[] = [
  // --- Making Plans Lesson 1: Inviting someone out ---
  {
    id: 'making-plans-01',
    topicId: 'making-plans',
    title: 'Inviting Someone Out',
    titleJp: '誘う',
    description: 'Learn to invite a friend to do something',
    order: 1,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '今度の土曜日、一緒に映画を見に行きませんか？',
        romaji: 'Kondo no doyoubi, issho ni eiga wo mi ni ikimasen ka?',
        english: 'Would you like to go see a movie together this Saturday?',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆきさん',
        japanese: '映画ですか。いいですね！何を見ますか？',
        romaji: 'Eiga desu ka. Ii desu ne! Nani wo mimasu ka?',
        english: 'A movie? Sounds great! What shall we watch?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '新しいアニメの映画が面白そうです。',
        romaji: 'Atarashii anime no eiga ga omoshirosou desu.',
        english: 'The new anime movie looks interesting.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆきさん',
        japanese: '見たいです！何時がいいですか？',
        romaji: 'Mitai desu! Nanji ga ii desu ka?',
        english: 'I want to see it! What time is good?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '午後二時はどうですか？',
        romaji: 'Gogo niji wa dou desu ka?',
        english: 'How about 2 PM?',
      },
    ],
    vocabulary: [
      { japanese: '映画', romaji: 'eiga', english: 'Movie', partOfSpeech: 'noun' },
      { japanese: '一緒に', romaji: 'issho ni', english: 'Together', partOfSpeech: 'adverb' },
      { japanese: '今度', romaji: 'kondo', english: 'Next time / this coming', partOfSpeech: 'noun' },
      { japanese: '土曜日', romaji: 'doyoubi', english: 'Saturday', partOfSpeech: 'noun' },
      { japanese: '面白そう', romaji: 'omoshirosou', english: 'Looks interesting', partOfSpeech: 'adjective' },
    ],
    grammarNotes: [
      {
        title: '〜そうです (sou desu) — Looks Like~ / Seems~',
        content: 'Adjective stem + そうです expresses appearance or impression. 面白そう means "looks interesting."',
        example: { japanese: '面白そうです。', romaji: 'Omoshirosou desu.', english: 'It looks interesting.' },
      },
      {
        title: '〜はどうですか (wa dou desu ka) — How About~?',
        content: 'Used to make a suggestion or ask for someone\'s opinion about an option.',
        example: { japanese: '午後二時はどうですか？', romaji: 'Gogo niji wa dou desu ka?', english: 'How about 2 PM?' },
      },
    ],
  },

  // --- Making Plans Lesson 2: Suggesting a place ---
  {
    id: 'making-plans-02',
    topicId: 'making-plans',
    title: 'Suggesting a Place',
    titleJp: '場所を提案する',
    description: 'Suggest where to go or meet',
    order: 2,
    dialogue: [
      {
        speaker: 'Yuki',
        speakerJp: 'ゆきさん',
        japanese: '今度一緒にごはんを食べませんか？',
        romaji: 'Kondo issho ni gohan wo tabemasen ka?',
        english: 'Shall we eat together sometime?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいですね！どこに行きましょうか？',
        romaji: 'Ii desu ne! Doko ni ikimashou ka?',
        english: 'Sounds great! Where shall we go?',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆきさん',
        japanese: '渋谷に新しいイタリアンのお店ができたそうです。',
        romaji: 'Shibuya ni atarashii Itarian no omise ga dekita sou desu.',
        english: 'I heard a new Italian restaurant opened in Shibuya.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'イタリアンいいですね。予約した方がいいですか？',
        romaji: 'Itarian ii desu ne. Yoyaku shita hou ga ii desu ka?',
        english: 'Italian sounds good. Should we make a reservation?',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆきさん',
        japanese: '人気のお店なので、予約した方がいいと思います。',
        romaji: 'Ninki no omise nanode, yoyaku shita hou ga ii to omoimasu.',
        english: 'It\'s a popular place, so I think we should reserve.',
      },
    ],
    vocabulary: [
      { japanese: 'ごはん', romaji: 'gohan', english: 'Meal / rice', partOfSpeech: 'noun' },
      { japanese: 'お店', romaji: 'omise', english: 'Shop / restaurant', partOfSpeech: 'noun' },
      { japanese: '人気', romaji: 'ninki', english: 'Popular', partOfSpeech: 'noun' },
      { japanese: '予約', romaji: 'yoyaku', english: 'Reservation', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜ましょうか (mashou ka) — Shall We~?',
        content: 'The volitional form + か asks for the listener\'s input on a shared decision.',
        example: { japanese: 'どこに行きましょうか？', romaji: 'Doko ni ikimashou ka?', english: 'Where shall we go?' },
      },
      {
        title: '〜なので (nanode) — Because / Since',
        content: 'Na-adjective/noun + なので gives a reason. More polite than から.',
        example: { japanese: '人気なので、予約した方がいい。', romaji: 'Ninki nanode, yoyaku shita hou ga ii.', english: 'Because it\'s popular, we should reserve.' },
      },
    ],
  },

  // --- Making Plans Lesson 3: Choosing a time ---
  {
    id: 'making-plans-03',
    topicId: 'making-plans',
    title: 'Choosing a Time',
    titleJp: '時間を決める',
    description: 'Agree on when to meet',
    order: 3,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '日曜日は空いていますか？',
        romaji: 'Nichiyoubi wa aite imasu ka?',
        english: 'Are you free on Sunday?',
      },
      {
        speaker: 'Kenji',
        speakerJp: 'けんじさん',
        japanese: '午前中は用事がありますが、午後なら大丈夫です。',
        romaji: 'Gozenchu wa youji ga arimasu ga, gogo nara daijoubu desu.',
        english: 'I have errands in the morning, but the afternoon is fine.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'では、三時に会いましょうか。',
        romaji: 'Dewa, sanji ni aimashou ka.',
        english: 'Then, shall we meet at three?',
      },
      {
        speaker: 'Kenji',
        speakerJp: 'けんじさん',
        japanese: '三時はちょっと早いです。四時ではどうですか？',
        romaji: 'Sanji wa chotto hayai desu. Yoji de wa dou desu ka?',
        english: 'Three is a little early. How about four?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '四時でいいですよ。それで決まりですね！',
        romaji: 'Yoji de ii desu yo. Sore de kimari desu ne!',
        english: 'Four is fine. It\'s settled then!',
      },
    ],
    vocabulary: [
      { japanese: '空いている', romaji: 'aite iru', english: 'Free / available (time)', partOfSpeech: 'verb' },
      { japanese: '用事', romaji: 'youji', english: 'Errands / things to do', partOfSpeech: 'noun' },
      { japanese: '早い', romaji: 'hayai', english: 'Early', partOfSpeech: 'adjective' },
      { japanese: '決まり', romaji: 'kimari', english: 'Decided / settled', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜なら (nara) — If / In the Case Of',
        content: 'なら presents a conditional. 午後なら means "if it\'s the afternoon" or "the afternoon would work."',
        example: { japanese: '午後なら大丈夫です。', romaji: 'Gogo nara daijoubu desu.', english: 'The afternoon is fine.' },
      },
      {
        title: '〜でいいです (de ii desu) — ~ Is Fine',
        content: 'で + いいです indicates acceptance of an option. A casual way to agree.',
        example: { japanese: '四時でいいです。', romaji: 'Yoji de ii desu.', english: 'Four o\'clock is fine.' },
      },
    ],
  },

  // --- Making Plans Lesson 4: Accepting an invitation ---
  {
    id: 'making-plans-04',
    topicId: 'making-plans',
    title: 'Accepting an Invitation',
    titleJp: '誘いを受ける',
    description: 'Gracefully accept an invitation',
    order: 4,
    dialogue: [
      {
        speaker: 'Sato',
        speakerJp: '佐藤さん',
        japanese: '来週の金曜日、カラオケに行きませんか？',
        romaji: 'Raishuu no kinyoubi, karaoke ni ikimasen ka?',
        english: 'Would you like to go to karaoke next Friday?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'カラオケですか！ぜひ行きたいです！',
        romaji: 'Karaoke desu ka! Zehi ikitai desu!',
        english: 'Karaoke! I\'d love to go!',
      },
      {
        speaker: 'Sato',
        speakerJp: '佐藤さん',
        japanese: '他の人も誘ってもいいですか？',
        romaji: 'Hoka no hito mo sasotte mo ii desu ka?',
        english: 'Is it okay if I invite other people too?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'もちろん！大人数の方が楽しいですよね。',
        romaji: 'Mochiron! Ooninzuu no hou ga tanoshii desu yo ne.',
        english: 'Of course! The more people, the more fun, right?',
      },
      {
        speaker: 'Sato',
        speakerJp: '佐藤さん',
        japanese: 'よかった。じゃあ、詳しいことは後で連絡しますね。',
        romaji: 'Yokatta. Jaa, kuwashii koto wa ato de renraku shimasu ne.',
        english: 'Great. Then I\'ll contact you with the details later.',
      },
    ],
    vocabulary: [
      { japanese: 'ぜひ', romaji: 'zehi', english: 'By all means / definitely', partOfSpeech: 'adverb' },
      { japanese: '誘う', romaji: 'sasou', english: 'To invite', partOfSpeech: 'verb' },
      { japanese: '大人数', romaji: 'ooninzuu', english: 'Large group', partOfSpeech: 'noun' },
      { japanese: '詳しい', romaji: 'kuwashii', english: 'Detailed', partOfSpeech: 'adjective' },
      { japanese: '連絡', romaji: 'renraku', english: 'Contact / message', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜てもいいですか (temo ii desu ka) — Is It Okay If~?',
        content: 'Te-form + もいいですか asks for permission. A very common and useful pattern.',
        example: { japanese: '誘ってもいいですか？', romaji: 'Sasotte mo ii desu ka?', english: 'Is it okay if I invite (them)?' },
      },
      {
        title: '〜の方が (no hou ga) — ~ Is More~',
        content: 'の方が makes a comparison. [A]の方が[adjective] means "A is more [adjective]."',
        example: { japanese: '大人数の方が楽しい。', romaji: 'Ooninzuu no hou ga tanoshii.', english: 'A big group is more fun.' },
      },
    ],
  },

  // --- Making Plans Lesson 5: Declining politely ---
  {
    id: 'making-plans-05',
    topicId: 'making-plans',
    title: 'Declining Politely',
    titleJp: '丁寧に断る',
    description: 'Politely turn down an invitation',
    order: 5,
    dialogue: [
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: '今週の土曜日、バーベキューをしませんか？',
        romaji: 'Konshuu no doyoubi, babekyuu wo shimasen ka?',
        english: 'Shall we have a barbecue this Saturday?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、土曜日はちょっと都合が悪いです。',
        romaji: 'Sumimasen, doyoubi wa chotto tsugou ga warui desu.',
        english: 'Sorry, Saturday doesn\'t work for me.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: 'そうですか。残念ですね。',
        romaji: 'Sou desu ka. Zannen desu ne.',
        english: 'I see. That\'s too bad.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '先約があるんです。また今度誘ってください。',
        romaji: 'Senyaku ga aru n desu. Mata kondo sasotte kudasai.',
        english: 'I have a prior commitment. Please invite me again next time.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: 'もちろん！次は一緒に行きましょう。',
        romaji: 'Mochiron! Tsugi wa issho ni ikimashou.',
        english: 'Of course! Let\'s go together next time.',
      },
    ],
    vocabulary: [
      { japanese: '都合が悪い', romaji: 'tsugou ga warui', english: 'Inconvenient / doesn\'t work', partOfSpeech: 'phrase' },
      { japanese: '先約', romaji: 'senyaku', english: 'Prior commitment', partOfSpeech: 'noun' },
      { japanese: '残念', romaji: 'zannen', english: 'Regrettable / too bad', partOfSpeech: 'adjective' },
      { japanese: 'また今度', romaji: 'mata kondo', english: 'Again next time', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: 'ちょっと都合が悪い — It Doesn\'t Work For Me',
        content: 'A polite and common way to decline without giving specific reasons. ちょっと softens the refusal.',
        example: { japanese: 'ちょっと都合が悪いです。', romaji: 'Chotto tsugou ga warui desu.', english: 'It doesn\'t quite work for me.' },
      },
      {
        title: '〜んです (n desu) — Explanatory の',
        content: 'んです (casual form of のです) adds an explanatory nuance, giving the reason behind a statement.',
        example: { japanese: '先約があるんです。', romaji: 'Senyaku ga aru n desu.', english: 'It\'s that I have a prior engagement.' },
      },
    ],
  },

  // --- Making Plans Lesson 6: Changing plans ---
  {
    id: 'making-plans-06',
    topicId: 'making-plans',
    title: 'Changing Plans',
    titleJp: '予定を変える',
    description: 'Adjust plans that have already been made',
    order: 6,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、土曜日の予定なんですが、時間を変えてもいいですか？',
        romaji: 'Sumimasen, doyoubi no yotei nan desu ga, jikan wo kaete mo ii desu ka?',
        english: 'Sorry, about our Saturday plans, would it be okay to change the time?',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆきさん',
        japanese: 'はい、大丈夫ですよ。何時がいいですか？',
        romaji: 'Hai, daijoubu desu yo. Nanji ga ii desu ka?',
        english: 'Yes, that\'s fine. What time is good?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '午前中に用事ができたので、午後三時に変えたいです。',
        romaji: 'Gozenchu ni youji ga dekita node, gogo sanji ni kaetai desu.',
        english: 'Something came up in the morning, so I\'d like to change to 3 PM.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆきさん',
        japanese: '三時ですね。問題ないです。場所はそのままでいいですか？',
        romaji: 'Sanji desu ne. Mondai nai desu. Basho wa sono mama de ii desu ka?',
        english: 'Three o\'clock, right. No problem. Is the place still the same?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、場所はそのままで。ありがとう、助かります！',
        romaji: 'Hai, basho wa sono mama de. Arigatou, tasukarimasu!',
        english: 'Yes, the place is the same. Thanks, that helps!',
      },
    ],
    vocabulary: [
      { japanese: '予定', romaji: 'yotei', english: 'Plans / schedule', partOfSpeech: 'noun' },
      { japanese: '変える', romaji: 'kaeru', english: 'To change', partOfSpeech: 'verb' },
      { japanese: '問題ない', romaji: 'mondai nai', english: 'No problem', partOfSpeech: 'phrase' },
      { japanese: 'そのまま', romaji: 'sono mama', english: 'As it is / unchanged', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '用事ができた (youji ga dekita) — Something Came Up',
        content: 'できた (past tense of できる) here means "arose" or "came up." 用事ができた is a natural way to explain a schedule conflict.',
        example: { japanese: '用事ができたので。', romaji: 'Youji ga dekita node.', english: 'Because something came up.' },
      },
      {
        title: 'そのままで (sono mama de) — As Is',
        content: 'そのまま means "as it is" or "unchanged." Adding で means "in that state."',
        example: { japanese: '場所はそのままでいいです。', romaji: 'Basho wa sono mama de ii desu.', english: 'The place is fine as is.' },
      },
    ],
  },

  // --- Making Plans Lesson 7: Meeting point ---
  {
    id: 'making-plans-07',
    topicId: 'making-plans',
    title: 'Deciding a Meeting Point',
    titleJp: '待ち合わせ場所',
    description: 'Agree on where to meet',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'どこで待ち合わせしましょうか？',
        romaji: 'Doko de machiawase shimashou ka?',
        english: 'Where shall we meet up?',
      },
      {
        speaker: 'Kenji',
        speakerJp: 'けんじさん',
        japanese: '渋谷駅のハチ公前はどうですか？分かりやすいです。',
        romaji: 'Shibuya-eki no Hachikou mae wa dou desu ka? Wakariyasui desu.',
        english: 'How about in front of Hachiko at Shibuya Station? It\'s easy to find.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ハチ公前ですね。何時に集合ですか？',
        romaji: 'Hachikou mae desu ne. Nanji ni shuugou desu ka?',
        english: 'In front of Hachiko, right. What time do we meet?',
      },
      {
        speaker: 'Kenji',
        speakerJp: 'けんじさん',
        japanese: '六時に集合しましょう。遅れたらメッセージを送ってください。',
        romaji: 'Rokuji ni shuugou shimashou. Okuretara messeeji wo okutte kudasai.',
        english: 'Let\'s meet at six. If you\'re late, please send a message.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '分かりました。六時にハチ公前ですね。楽しみにしています！',
        romaji: 'Wakarimashita. Rokuji ni Hachikou mae desu ne. Tanoshimi ni shite imasu!',
        english: 'Got it. Six o\'clock at Hachiko. I\'m looking forward to it!',
      },
    ],
    vocabulary: [
      { japanese: '待ち合わせ', romaji: 'machiawase', english: 'Meeting up / rendezvous', partOfSpeech: 'noun' },
      { japanese: '集合', romaji: 'shuugou', english: 'Gathering / meeting up', partOfSpeech: 'noun' },
      { japanese: '分かりやすい', romaji: 'wakariyasui', english: 'Easy to understand / find', partOfSpeech: 'adjective' },
      { japanese: '遅れる', romaji: 'okureru', english: 'To be late', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '楽しみにしています (tanoshimi ni shite imasu) — I\'m Looking Forward To It',
        content: 'A set phrase expressing anticipation. Very natural when confirming plans.',
        example: { japanese: '楽しみにしています！', romaji: 'Tanoshimi ni shite imasu!', english: 'I\'m looking forward to it!' },
      },
      {
        title: '〜やすい (yasui) — Easy To~',
        content: 'Verb stem + やすい means "easy to [verb]." 分かりやすい means "easy to understand."',
        example: { japanese: '分かりやすい場所です。', romaji: 'Wakariyasui basho desu.', english: 'It\'s an easy-to-find place.' },
      },
    ],
  },

  // --- Making Plans Lesson 8: Running late ---
  {
    id: 'making-plans-08',
    topicId: 'making-plans',
    title: 'Running Late',
    titleJp: '遅刻する',
    description: 'Let someone know you\'ll be late',
    order: 8,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ごめんなさい、少し遅れます。電車が遅延しています。',
        romaji: 'Gomen nasai, sukoshi okuremasu. Densha ga chien shite imasu.',
        english: 'I\'m sorry, I\'ll be a little late. The train is delayed.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆきさん',
        japanese: '大丈夫ですよ。どのくらい遅れますか？',
        romaji: 'Daijoubu desu yo. Dono kurai okuremasu ka?',
        english: 'It\'s okay. How late will you be?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '十五分ぐらい遅れると思います。本当にすみません。',
        romaji: 'Juugofun gurai okureru to omoimasu. Hontou ni sumimasen.',
        english: 'I think I\'ll be about fifteen minutes late. I\'m really sorry.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆきさん',
        japanese: '気にしないでください。カフェで待っていますね。',
        romaji: 'Ki ni shinaide kudasai. Kafe de matte imasu ne.',
        english: 'Don\'t worry about it. I\'ll wait at the cafe.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとう。着いたら連絡します！',
        romaji: 'Arigatou. Tsuitara renraku shimasu!',
        english: 'Thank you. I\'ll message you when I arrive!',
      },
    ],
    vocabulary: [
      { japanese: '遅れる', romaji: 'okureru', english: 'To be late', partOfSpeech: 'verb' },
      { japanese: '遅延', romaji: 'chien', english: 'Delay', partOfSpeech: 'noun' },
      { japanese: '気にしないで', romaji: 'ki ni shinaide', english: 'Don\'t worry about it', partOfSpeech: 'phrase' },
      { japanese: '着く', romaji: 'tsuku', english: 'To arrive', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜ないでください (naide kudasai) — Please Don\'t~',
        content: 'Negative stem + で + ください is the polite negative request form.',
        example: { japanese: '気にしないでください。', romaji: 'Ki ni shinaide kudasai.', english: 'Please don\'t worry.' },
      },
      {
        title: '〜たら連絡します (tara renraku shimasu) — I\'ll Contact You When~',
        content: 'Tara conditional + an action is a natural way to promise a future action upon completion of something.',
        example: { japanese: '着いたら連絡します。', romaji: 'Tsuitara renraku shimasu.', english: 'I\'ll message you when I arrive.' },
      },
    ],
  },

  // --- Making Plans Lesson 9: Canceling plans ---
  {
    id: 'making-plans-09',
    topicId: 'making-plans',
    title: 'Canceling Plans',
    titleJp: '予定をキャンセルする',
    description: 'Cancel plans politely and apologetically',
    order: 9,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '本当に申し訳ないのですが、明日の約束をキャンセルしてもいいですか？',
        romaji: 'Hontou ni moushiwake nai no desu ga, ashita no yakusoku wo kyanseru shite mo ii desu ka?',
        english: 'I\'m really sorry, but may I cancel our plans for tomorrow?',
      },
      {
        speaker: 'Sato',
        speakerJp: '佐藤さん',
        japanese: 'どうしましたか？大丈夫ですか？',
        romaji: 'Dou shimashita ka? Daijoubu desu ka?',
        english: 'What happened? Are you okay?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '急に仕事が入ってしまって。本当にごめんなさい。',
        romaji: 'Kyuu ni shigoto ga haitte shimatte. Hontou ni gomen nasai.',
        english: 'Work suddenly came up. I\'m really sorry.',
      },
      {
        speaker: 'Sato',
        speakerJp: '佐藤さん',
        japanese: '仕方ないですね。別の日に変えましょう。',
        romaji: 'Shikata nai desu ne. Betsu no hi ni kaemashou.',
        english: 'It can\'t be helped. Let\'s change to another day.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。来週の都合を確認して連絡しますね。',
        romaji: 'Arigatou gozaimasu. Raishuu no tsugou wo kakunin shite renraku shimasu ne.',
        english: 'Thank you. I\'ll check my schedule next week and get back to you.',
      },
    ],
    vocabulary: [
      { japanese: '約束', romaji: 'yakusoku', english: 'Promise / appointment', partOfSpeech: 'noun' },
      { japanese: 'キャンセル', romaji: 'kyanseru', english: 'Cancel', partOfSpeech: 'noun' },
      { japanese: '急に', romaji: 'kyuu ni', english: 'Suddenly', partOfSpeech: 'adverb' },
      { japanese: '仕方ない', romaji: 'shikata nai', english: 'It can\'t be helped', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜てしまって (te shimatte) — Unfortunately Did~',
        content: 'Te-form + しまう expresses regret that something happened unintentionally or unfortunately.',
        example: { japanese: '仕事が入ってしまって。', romaji: 'Shigoto ga haitte shimatte.', english: 'Work came up (unfortunately).' },
      },
      {
        title: '仕方ない (shikata nai) — It Can\'t Be Helped',
        content: 'A common expression of acceptance when faced with an unavoidable situation.',
        example: { japanese: '仕方ないですね。', romaji: 'Shikata nai desu ne.', english: 'It can\'t be helped.' },
      },
    ],
  },

  // --- Making Plans Lesson 10: Making weekend plans ---
  {
    id: 'making-plans-10',
    topicId: 'making-plans',
    title: 'Making Weekend Plans',
    titleJp: '週末の計画',
    description: 'Plan a fun weekend with friends',
    order: 10,
    dialogue: [
      {
        speaker: 'Kenji',
        speakerJp: 'けんじさん',
        japanese: '今週末、みんなで何かしませんか？',
        romaji: 'Konshuumatsu, minna de nanika shimasen ka?',
        english: 'Shall we all do something this weekend?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいですね！鎌倉に日帰り旅行はどうですか？',
        romaji: 'Ii desu ne! Kamakura ni higaeri ryokou wa dou desu ka?',
        english: 'Sounds good! How about a day trip to Kamakura?',
      },
      {
        speaker: 'Kenji',
        speakerJp: 'けんじさん',
        japanese: '鎌倉いいですね。お寺を見たり、海を歩いたりできますね。',
        romaji: 'Kamakura ii desu ne. Otera wo mitari, umi wo aruitari dekimasu ne.',
        english: 'Kamakura sounds great. We can visit temples and walk by the sea.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '朝早く出発すれば、たくさん回れますよ。',
        romaji: 'Asa hayaku shuppatsu sureba, takusan mawaremasu yo.',
        english: 'If we leave early in the morning, we can visit many places.',
      },
      {
        speaker: 'Kenji',
        speakerJp: 'けんじさん',
        japanese: 'そうしましょう！みんなにグループチャットで連絡しますね。',
        romaji: 'Sou shimashou! Minna ni guruupu chatto de renraku shimasu ne.',
        english: 'Let\'s do that! I\'ll message everyone in the group chat.',
      },
    ],
    vocabulary: [
      { japanese: '週末', romaji: 'shuumatsu', english: 'Weekend', partOfSpeech: 'noun' },
      { japanese: '日帰り旅行', romaji: 'higaeri ryokou', english: 'Day trip', partOfSpeech: 'noun' },
      { japanese: '出発', romaji: 'shuppatsu', english: 'Departure', partOfSpeech: 'noun' },
      { japanese: '回れる', romaji: 'mawareru', english: 'Can go around / visit', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜たり〜たりする (tari~tari suru) — Do Things Like~ and~',
        content: 'Past tense + り lists example activities without being exhaustive. Similar to "things like."',
        example: { japanese: 'お寺を見たり、海を歩いたりします。', romaji: 'Otera wo mitari, umi wo aruitari shimasu.', english: 'We\'ll do things like visit temples and walk by the sea.' },
      },
      {
        title: '〜すれば (sureba) — If~',
        content: 'The ば conditional form expresses "if." Used for logical conditions and suggestions.',
        example: { japanese: '早く出発すれば、たくさん回れます。', romaji: 'Hayaku shuppatsu sureba, takusan mawaremasu.', english: 'If we leave early, we can visit many places.' },
      },
    ],
  },
];

// ============================================================
// EXPORTS
// ============================================================

export const topics06to10: Topic[] = [
  directionsTopic,
  transportationTopic,
  hotelTopic,
  weatherTopic,
  makingPlansTopic,
];

export const lessons06to10: Lesson[] = [
  ...directionsLessons,
  ...transportationLessons,
  ...hotelLessons,
  ...weatherLessons,
  ...makingPlansLessons,
];
