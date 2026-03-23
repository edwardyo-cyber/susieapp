import { Topic, Lesson } from '../../types';

// ============================================================
// Topic 16: Food & Dining Culture (食文化) 🍱
// ============================================================
// Topic 17: Work & Office (仕事) 💼
// ============================================================
// Topic 18: Expressing Feelings (気持ちを伝える) 💭
// ============================================================
// Topic 19: Emergency Situations (緊急事態) 🚨
// ============================================================
// Topic 20: Travel & Sightseeing (旅行・観光) ✈️
// ============================================================

export const topics16to20: Topic[] = [
  {
    id: 'food-culture',
    title: 'Food & Dining Culture',
    titleJp: '食文化',
    description: 'Explore Japanese cuisine, restaurant etiquette, and food-related conversations.',
    icon: '🍱',
    lessonIds: [
      'food-culture-01',
      'food-culture-02',
      'food-culture-03',
      'food-culture-04',
      'food-culture-05',
      'food-culture-06',
      'food-culture-07',
      'food-culture-08',
      'food-culture-09',
      'food-culture-10',
    ],
  },
  {
    id: 'work',
    title: 'Work & Office',
    titleJp: '仕事',
    description: 'Navigate the Japanese workplace with proper business language and etiquette.',
    icon: '💼',
    lessonIds: [
      'work-01',
      'work-02',
      'work-03',
      'work-04',
      'work-05',
      'work-06',
      'work-07',
      'work-08',
      'work-09',
      'work-10',
    ],
  },
  {
    id: 'feelings',
    title: 'Expressing Feelings',
    titleJp: '気持ちを伝える',
    description: 'Learn to express and understand emotions in natural Japanese.',
    icon: '💭',
    lessonIds: [
      'feelings-01',
      'feelings-02',
      'feelings-03',
      'feelings-04',
      'feelings-05',
      'feelings-06',
      'feelings-07',
      'feelings-08',
      'feelings-09',
      'feelings-10',
    ],
  },
  {
    id: 'emergency',
    title: 'Emergency Situations',
    titleJp: '緊急事態',
    description: 'Handle urgent situations in Japan with essential phrases and vocabulary.',
    icon: '🚨',
    lessonIds: [
      'emergency-01',
      'emergency-02',
      'emergency-03',
      'emergency-04',
      'emergency-05',
      'emergency-06',
      'emergency-07',
      'emergency-08',
      'emergency-09',
      'emergency-10',
    ],
  },
  {
    id: 'travel',
    title: 'Travel & Sightseeing',
    titleJp: '旅行・観光',
    description: 'Make the most of your trip to Japan with travel and sightseeing language.',
    icon: '✈️',
    lessonIds: [
      'travel-01',
      'travel-02',
      'travel-03',
      'travel-04',
      'travel-05',
      'travel-06',
      'travel-07',
      'travel-08',
      'travel-09',
      'travel-10',
    ],
  },
];

export const lessons16to20: Lesson[] = [
  // ============================================================
  // TOPIC 16: Food & Dining Culture — Lessons
  // ============================================================

  // Lesson 16-01: Types of Japanese Food
  {
    id: 'food-culture-01',
    topicId: 'food-culture',
    title: 'Types of Japanese Food',
    titleJp: '日本料理の種類',
    description: 'Learn about the major categories of Japanese cuisine.',
    order: 1,
    dialogue: [
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '日本料理にはたくさんの種類がありますよ。',
        romaji: 'Nihon ryōri ni wa takusan no shurui ga arimasu yo.',
        english: 'There are many types of Japanese cuisine, you know.',
      },
      {
        speaker: 'Tom',
        speakerJp: 'トム',
        japanese: 'そうですか。たとえば、どんな料理がありますか。',
        romaji: 'Sō desu ka. Tatoeba, donna ryōri ga arimasu ka.',
        english: 'Is that so? For example, what kinds of food are there?',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '寿司、天ぷら、ラーメン、うどんなどがあります。',
        romaji: 'Sushi, tenpura, rāmen, udon nado ga arimasu.',
        english: 'There is sushi, tempura, ramen, udon, and so on.',
      },
      {
        speaker: 'Tom',
        speakerJp: 'トム',
        japanese: '和食と洋食はどう違いますか。',
        romaji: 'Washoku to yōshoku wa dō chigaimasu ka.',
        english: 'How are Japanese food and Western-style food different?',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '和食は伝統的な日本の料理で、洋食は西洋風の日本料理です。',
        romaji: 'Washoku wa dentōteki na Nihon no ryōri de, yōshoku wa seiyōfū no Nihon ryōri desu.',
        english: 'Washoku is traditional Japanese food, and yoshoku is Western-style Japanese food.',
      },
    ],
    vocabulary: [
      { japanese: '料理', romaji: 'ryōri', english: 'cuisine / cooking', partOfSpeech: 'noun' },
      { japanese: '種類', romaji: 'shurui', english: 'type / kind', partOfSpeech: 'noun' },
      { japanese: '和食', romaji: 'washoku', english: 'Japanese food', partOfSpeech: 'noun' },
      { japanese: '洋食', romaji: 'yōshoku', english: 'Western-style food', partOfSpeech: 'noun' },
      { japanese: '伝統的', romaji: 'dentōteki', english: 'traditional', partOfSpeech: 'na-adjective' },
    ],
    grammarNotes: [
      {
        title: '～など (nado) — "and so on / etc."',
        content: 'Added after a list of items to indicate there are more examples. It softens the list and implies it is not exhaustive.',
        example: {
          japanese: '寿司、天ぷらなどがあります。',
          romaji: 'Sushi, tenpura nado ga arimasu.',
          english: 'There is sushi, tempura, etc.',
        },
      },
      {
        title: 'AとBはどう違いますか — "How are A and B different?"',
        content: 'A useful pattern for asking about the difference between two things. どう means "how" and 違います means "to differ."',
        example: {
          japanese: '和食と洋食はどう違いますか。',
          romaji: 'Washoku to yōshoku wa dō chigaimasu ka.',
          english: 'How are washoku and yoshoku different?',
        },
      },
    ],
  },

  // Lesson 16-02: Sushi Restaurant
  {
    id: 'food-culture-02',
    topicId: 'food-culture',
    title: 'Sushi Restaurant',
    titleJp: '寿司屋',
    description: 'Order sushi and interact at a sushi counter.',
    order: 2,
    dialogue: [
      {
        speaker: 'Chef',
        speakerJp: '大将',
        japanese: 'いらっしゃいませ。カウンターにどうぞ。',
        romaji: 'Irasshaimase. Kauntā ni dōzo.',
        english: 'Welcome. Please sit at the counter.',
      },
      {
        speaker: 'Lisa',
        speakerJp: 'リサ',
        japanese: 'おすすめは何ですか。',
        romaji: 'Osusume wa nan desu ka.',
        english: 'What do you recommend?',
      },
      {
        speaker: 'Chef',
        speakerJp: '大将',
        japanese: '今日はマグロが新鮮ですよ。',
        romaji: 'Kyō wa maguro ga shinsen desu yo.',
        english: 'The tuna is fresh today.',
      },
      {
        speaker: 'Lisa',
        speakerJp: 'リサ',
        japanese: 'では、マグロとサーモンを二貫ずつお願いします。',
        romaji: 'Dewa, maguro to sāmon o nikan zutsu onegai shimasu.',
        english: 'Then, two pieces each of tuna and salmon, please.',
      },
      {
        speaker: 'Chef',
        speakerJp: '大将',
        japanese: 'はい、ただいま握りますね。',
        romaji: 'Hai, tadaima nigirimasu ne.',
        english: 'Sure, I will prepare them right away.',
      },
    ],
    vocabulary: [
      { japanese: '寿司屋', romaji: 'sushiya', english: 'sushi restaurant', partOfSpeech: 'noun' },
      { japanese: 'おすすめ', romaji: 'osusume', english: 'recommendation', partOfSpeech: 'noun' },
      { japanese: '新鮮', romaji: 'shinsen', english: 'fresh', partOfSpeech: 'na-adjective' },
      { japanese: '貫', romaji: 'kan', english: 'counter for sushi pieces', partOfSpeech: 'counter' },
      { japanese: '握ります', romaji: 'nigirimasu', english: 'to press / to make (nigiri)', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '～ずつ (zutsu) — "each / at a time"',
        content: 'Attached to a number + counter to express an equal amount per item. 二貫ずつ means "two pieces each."',
        example: {
          japanese: '一つずつ食べてください。',
          romaji: 'Hitotsu zutsu tabete kudasai.',
          english: 'Please eat one at a time.',
        },
      },
      {
        title: 'ただいま～ます — "right away"',
        content: 'ただいま (tadaima) before a verb indicates the action will happen immediately. It is often used by staff in service contexts.',
        example: {
          japanese: 'ただいまお持ちします。',
          romaji: 'Tadaima omochi shimasu.',
          english: 'I will bring it right away.',
        },
      },
    ],
  },

  // Lesson 16-03: Ramen Shop
  {
    id: 'food-culture-03',
    topicId: 'food-culture',
    title: 'Ramen Shop',
    titleJp: 'ラーメン屋',
    description: 'Order ramen and customize your bowl at a ramen shop.',
    order: 3,
    dialogue: [
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'いらっしゃいませ。食券をお買い求めください。',
        romaji: 'Irasshaimase. Shokken o okaimotome kudasai.',
        english: 'Welcome. Please buy a meal ticket.',
      },
      {
        speaker: 'Ken',
        speakerJp: 'ケン',
        japanese: '味噌ラーメンをください。麺の硬さは普通でお願いします。',
        romaji: 'Miso rāmen o kudasai. Men no katasa wa futsū de onegai shimasu.',
        english: 'Miso ramen, please. Normal firmness for the noodles, please.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'スープの濃さはいかがですか。',
        romaji: 'Sūpu no kosa wa ikaga desu ka.',
        english: 'How would you like the soup richness?',
      },
      {
        speaker: 'Ken',
        speakerJp: 'ケン',
        japanese: '濃いめでお願いします。あと、煮玉子をトッピングしたいです。',
        romaji: 'Koime de onegai shimasu. Ato, nitamago o toppingu shitai desu.',
        english: 'Rich, please. Also, I would like to add a soft-boiled egg.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'かしこまりました。少々お待ちください。',
        romaji: 'Kashikomarimashita. Shōshō omachi kudasai.',
        english: 'Understood. Please wait a moment.',
      },
    ],
    vocabulary: [
      { japanese: '食券', romaji: 'shokken', english: 'meal ticket', partOfSpeech: 'noun' },
      { japanese: '麺', romaji: 'men', english: 'noodles', partOfSpeech: 'noun' },
      { japanese: '硬さ', romaji: 'katasa', english: 'firmness / hardness', partOfSpeech: 'noun' },
      { japanese: '濃い', romaji: 'koi', english: 'rich / thick (flavor)', partOfSpeech: 'i-adjective' },
      { japanese: '煮玉子', romaji: 'nitamago', english: 'soft-boiled egg', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～め (me) — "on the ... side"',
        content: 'Attached to adjective stems to express a preference toward that quality. 濃いめ means "on the rich side." 薄め means "on the light side."',
        example: {
          japanese: '甘めにしてください。',
          romaji: 'Amame ni shite kudasai.',
          english: 'Please make it on the sweet side.',
        },
      },
      {
        title: '～したいです (shitai desu) — "I want to ~"',
        content: 'The たい form expresses desire. Attach たい to the verb stem and add です for politeness.',
        example: {
          japanese: 'トッピングを追加したいです。',
          romaji: 'Toppingu o tsuika shitai desu.',
          english: 'I want to add a topping.',
        },
      },
    ],
  },

  // Lesson 16-04: Izakaya (Pub)
  {
    id: 'food-culture-04',
    topicId: 'food-culture',
    title: 'Izakaya (Pub)',
    titleJp: '居酒屋',
    description: 'Enjoy drinks and small dishes at a Japanese izakaya.',
    order: 4,
    dialogue: [
      {
        speaker: 'Hiro',
        speakerJp: 'ヒロ',
        japanese: '今日は居酒屋に行きましょう。まず、生ビールで乾杯しましょう。',
        romaji: 'Kyō wa izakaya ni ikimashō. Mazu, nama bīru de kanpai shimashō.',
        english: "Let's go to an izakaya today. First, let's toast with draft beer.",
      },
      {
        speaker: 'Amy',
        speakerJp: 'エイミー',
        japanese: 'いいですね。おつまみは何を頼みますか。',
        romaji: 'Ii desu ne. Otsumami wa nani o tanomimasu ka.',
        english: 'Sounds good. What shall we order for snacks?',
      },
      {
        speaker: 'Hiro',
        speakerJp: 'ヒロ',
        japanese: '枝豆と焼き鳥はどうですか。',
        romaji: 'Edamame to yakitori wa dō desu ka.',
        english: 'How about edamame and yakitori?',
      },
      {
        speaker: 'Amy',
        speakerJp: 'エイミー',
        japanese: 'いいですね。あと、お刺身の盛り合わせもお願いしましょう。',
        romaji: 'Ii desu ne. Ato, osashimi no moriawase mo onegai shimashō.',
        english: "Sounds good. Also, let's order a sashimi platter too.",
      },
      {
        speaker: 'Hiro',
        speakerJp: 'ヒロ',
        japanese: 'すみません、注文をお願いします。',
        romaji: 'Sumimasen, chūmon o onegai shimasu.',
        english: "Excuse me, we'd like to order.",
      },
    ],
    vocabulary: [
      { japanese: '居酒屋', romaji: 'izakaya', english: 'Japanese-style pub', partOfSpeech: 'noun' },
      { japanese: '乾杯', romaji: 'kanpai', english: 'cheers / toast', partOfSpeech: 'noun' },
      { japanese: 'おつまみ', romaji: 'otsumami', english: 'snacks (with drinks)', partOfSpeech: 'noun' },
      { japanese: '焼き鳥', romaji: 'yakitori', english: 'grilled chicken skewers', partOfSpeech: 'noun' },
      { japanese: '盛り合わせ', romaji: 'moriawase', english: 'assorted platter', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～ましょう (mashō) — "let\'s ~"',
        content: 'The volitional form of polite verbs, used to suggest doing something together.',
        example: {
          japanese: '乾杯しましょう。',
          romaji: 'Kanpai shimashō.',
          english: "Let's make a toast.",
        },
      },
      {
        title: '～はどうですか (wa dō desu ka) — "How about ~?"',
        content: 'Used to make suggestions or ask for opinions about something.',
        example: {
          japanese: '焼き鳥はどうですか。',
          romaji: 'Yakitori wa dō desu ka.',
          english: 'How about yakitori?',
        },
      },
    ],
  },

  // Lesson 16-05: Bento and Packed Lunch
  {
    id: 'food-culture-05',
    topicId: 'food-culture',
    title: 'Bento and Packed Lunch',
    titleJp: 'お弁当',
    description: 'Talk about bento boxes and packed lunches.',
    order: 5,
    dialogue: [
      {
        speaker: 'Saki',
        speakerJp: 'サキ',
        japanese: '今日のお弁当はおいしそうですね。自分で作りましたか。',
        romaji: 'Kyō no obentō wa oishisō desu ne. Jibun de tsukurimashita ka.',
        english: "Today's bento looks delicious. Did you make it yourself?",
      },
      {
        speaker: 'Mark',
        speakerJp: 'マーク',
        japanese: 'はい、昨日の晩ご飯の残りで作りました。',
        romaji: 'Hai, kinō no bangohan no nokori de tsukurimashita.',
        english: "Yes, I made it with leftovers from last night's dinner.",
      },
      {
        speaker: 'Saki',
        speakerJp: 'サキ',
        japanese: 'すごいですね。おにぎりも入っていますか。',
        romaji: 'Sugoi desu ne. Onigiri mo haitte imasu ka.',
        english: "That's impressive. Are there rice balls in it too?",
      },
      {
        speaker: 'Mark',
        speakerJp: 'マーク',
        japanese: 'はい、梅干し入りのおにぎりを二つ作りました。',
        romaji: 'Hai, umeboshi iri no onigiri o futatsu tsukurimashita.',
        english: 'Yes, I made two rice balls with pickled plum inside.',
      },
      {
        speaker: 'Saki',
        speakerJp: 'サキ',
        japanese: '私もコンビニで幕の内弁当を買いました。',
        romaji: 'Watashi mo konbini de makunouchi bentō o kaimashita.',
        english: 'I also bought a makunouchi bento at the convenience store.',
      },
    ],
    vocabulary: [
      { japanese: 'お弁当', romaji: 'obentō', english: 'bento / packed lunch', partOfSpeech: 'noun' },
      { japanese: '残り', romaji: 'nokori', english: 'leftovers / remainder', partOfSpeech: 'noun' },
      { japanese: 'おにぎり', romaji: 'onigiri', english: 'rice ball', partOfSpeech: 'noun' },
      { japanese: '梅干し', romaji: 'umeboshi', english: 'pickled plum', partOfSpeech: 'noun' },
      { japanese: '幕の内弁当', romaji: 'makunouchi bentō', english: 'traditional assorted bento', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～そうです (sō desu) — "looks / seems ~"',
        content: 'Attached to adjective or verb stems to express appearance or impression. おいしそう means "looks delicious."',
        example: {
          japanese: 'このケーキはおいしそうです。',
          romaji: 'Kono kēki wa oishisō desu.',
          english: 'This cake looks delicious.',
        },
      },
      {
        title: '～入り (iri) — "containing ~"',
        content: 'Attached to a noun to mean "with ~ inside" or "~ flavored." 梅干し入り means "with pickled plum inside."',
        example: {
          japanese: 'チーズ入りのハンバーグを食べました。',
          romaji: 'Chīzu iri no hanbāgu o tabemashita.',
          english: 'I ate a hamburger steak with cheese inside.',
        },
      },
    ],
  },

  // Lesson 16-06: Japanese Breakfast
  {
    id: 'food-culture-06',
    topicId: 'food-culture',
    title: 'Japanese Breakfast',
    titleJp: '日本の朝ご飯',
    description: 'Learn about a traditional Japanese breakfast.',
    order: 6,
    dialogue: [
      {
        speaker: 'Host',
        speakerJp: 'お母さん',
        japanese: '朝ご飯ができましたよ。和食と洋食、どちらがいいですか。',
        romaji: 'Asagohan ga dekimashita yo. Washoku to yōshoku, dochira ga ii desu ka.',
        english: 'Breakfast is ready. Would you prefer Japanese or Western style?',
      },
      {
        speaker: 'Emma',
        speakerJp: 'エマ',
        japanese: '和食をお願いします。日本の朝ご飯を食べてみたいです。',
        romaji: 'Washoku o onegai shimasu. Nihon no asagohan o tabete mitai desu.',
        english: 'Japanese style, please. I want to try a Japanese breakfast.',
      },
      {
        speaker: 'Host',
        speakerJp: 'お母さん',
        japanese: 'ご飯、味噌汁、焼き魚、納豆、漬物がありますよ。',
        romaji: 'Gohan, misoshiru, yakizakana, nattō, tsukemono ga arimasu yo.',
        english: 'We have rice, miso soup, grilled fish, natto, and pickles.',
      },
      {
        speaker: 'Emma',
        speakerJp: 'エマ',
        japanese: '納豆は初めてです。どうやって食べますか。',
        romaji: 'Nattō wa hajimete desu. Dō yatte tabemasu ka.',
        english: "It's my first time with natto. How do you eat it?",
      },
      {
        speaker: 'Host',
        speakerJp: 'お母さん',
        japanese: 'よくかき混ぜてから、ご飯にのせて食べます。',
        romaji: 'Yoku kakimazete kara, gohan ni nosete tabemasu.',
        english: 'Mix it well, then put it on rice and eat it.',
      },
    ],
    vocabulary: [
      { japanese: '朝ご飯', romaji: 'asagohan', english: 'breakfast', partOfSpeech: 'noun' },
      { japanese: '味噌汁', romaji: 'misoshiru', english: 'miso soup', partOfSpeech: 'noun' },
      { japanese: '焼き魚', romaji: 'yakizakana', english: 'grilled fish', partOfSpeech: 'noun' },
      { japanese: '納豆', romaji: 'nattō', english: 'fermented soybeans', partOfSpeech: 'noun' },
      { japanese: '漬物', romaji: 'tsukemono', english: 'pickled vegetables', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～てみたいです (te mitai desu) — "I want to try ~ing"',
        content: 'Combines the て form of a verb with みたい (want to try) and です for politeness.',
        example: {
          japanese: '着物を着てみたいです。',
          romaji: 'Kimono o kite mitai desu.',
          english: 'I want to try wearing a kimono.',
        },
      },
      {
        title: '～てから (te kara) — "after doing ~"',
        content: 'Indicates one action is done first, then the next action follows. It creates a clear sequence.',
        example: {
          japanese: '手を洗ってから食べます。',
          romaji: 'Te o aratte kara tabemasu.',
          english: 'I eat after washing my hands.',
        },
      },
    ],
  },

  // Lesson 16-07: Street Food
  {
    id: 'food-culture-07',
    topicId: 'food-culture',
    title: 'Street Food',
    titleJp: '屋台の食べ物',
    description: 'Enjoy Japanese street food at festivals and markets.',
    order: 7,
    dialogue: [
      {
        speaker: 'Kenji',
        speakerJp: 'ケンジ',
        japanese: 'お祭りの屋台がたくさんありますね。何を食べましょうか。',
        romaji: 'Omatsuri no yatai ga takusan arimasu ne. Nani o tabemashō ka.',
        english: 'There are lots of festival stalls. What shall we eat?',
      },
      {
        speaker: 'Sara',
        speakerJp: 'サラ',
        japanese: 'たこ焼きのいい匂いがします。食べたいです。',
        romaji: 'Takoyaki no ii nioi ga shimasu. Tabetai desu.',
        english: 'The takoyaki smells great. I want to eat some.',
      },
      {
        speaker: 'Kenji',
        speakerJp: 'ケンジ',
        japanese: 'じゃあ、たこ焼きと焼きそばを一つずつ買いましょう。',
        romaji: 'Jaa, takoyaki to yakisoba o hitotsu zutsu kaimashō.',
        english: "Then let's buy one each of takoyaki and yakisoba.",
      },
      {
        speaker: 'Sara',
        speakerJp: 'サラ',
        japanese: 'わあ、熱いです！でもとてもおいしいです。',
        romaji: 'Waa, atsui desu! Demo totemo oishii desu.',
        english: 'Wow, it is hot! But it is very delicious.',
      },
      {
        speaker: 'Kenji',
        speakerJp: 'ケンジ',
        japanese: 'デザートにかき氷も食べませんか。',
        romaji: 'Dezāto ni kakigōri mo tabemasen ka.',
        english: "Won't you have shaved ice for dessert too?",
      },
    ],
    vocabulary: [
      { japanese: '屋台', romaji: 'yatai', english: 'food stall / street stand', partOfSpeech: 'noun' },
      { japanese: 'たこ焼き', romaji: 'takoyaki', english: 'octopus balls', partOfSpeech: 'noun' },
      { japanese: '焼きそば', romaji: 'yakisoba', english: 'fried noodles', partOfSpeech: 'noun' },
      { japanese: '匂い', romaji: 'nioi', english: 'smell / scent', partOfSpeech: 'noun' },
      { japanese: 'かき氷', romaji: 'kakigōri', english: 'shaved ice', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～がします (ga shimasu) — sensing something',
        content: 'Used with nouns for smell, sound, taste, or feeling to indicate you perceive something. 匂いがします means "there is a smell."',
        example: {
          japanese: '変な音がします。',
          romaji: 'Hen na oto ga shimasu.',
          english: 'I hear a strange sound.',
        },
      },
      {
        title: '～ませんか (masen ka) — polite invitation',
        content: 'The negative question form is used as a polite way to invite someone. It is softer than ～ましょう.',
        example: {
          japanese: '一緒に食べませんか。',
          romaji: 'Issho ni tabemasen ka.',
          english: "Won't you eat together (with me)?",
        },
      },
    ],
  },

  // Lesson 16-08: Tea and Sweets
  {
    id: 'food-culture-08',
    topicId: 'food-culture',
    title: 'Tea and Sweets',
    titleJp: 'お茶とお菓子',
    description: 'Learn about Japanese tea culture and traditional sweets.',
    order: 8,
    dialogue: [
      {
        speaker: 'Mika',
        speakerJp: 'ミカ',
        japanese: '日本茶を入れましたよ。お菓子と一緒にどうぞ。',
        romaji: 'Nihoncha o iremashita yo. Okashi to issho ni dōzo.',
        english: 'I made Japanese tea. Please have it with some sweets.',
      },
      {
        speaker: 'Dan',
        speakerJp: 'ダン',
        japanese: 'ありがとうございます。この和菓子はきれいですね。',
        romaji: 'Arigatō gozaimasu. Kono wagashi wa kirei desu ne.',
        english: 'Thank you. This Japanese sweet is beautiful.',
      },
      {
        speaker: 'Mika',
        speakerJp: 'ミカ',
        japanese: 'これは練り切りです。季節によってデザインが変わります。',
        romaji: 'Kore wa nerikiri desu. Kisetsu ni yotte dezain ga kawarimasu.',
        english: 'This is nerikiri. The design changes depending on the season.',
      },
      {
        speaker: 'Dan',
        speakerJp: 'ダン',
        japanese: '抹茶は少し苦いですが、和菓子の甘さとよく合いますね。',
        romaji: 'Matcha wa sukoshi nigai desu ga, wagashi no amasa to yoku aimasu ne.',
        english: 'Matcha is a little bitter, but it goes well with the sweetness of wagashi.',
      },
      {
        speaker: 'Mika',
        speakerJp: 'ミカ',
        japanese: 'そうなんです。お茶を先に飲んでから、お菓子を食べてもいいですよ。',
        romaji: 'Sō nan desu. Ocha o saki ni nonde kara, okashi o tabete mo ii desu yo.',
        english: "That's right. You can drink the tea first and then eat the sweets.",
      },
    ],
    vocabulary: [
      { japanese: '日本茶', romaji: 'nihoncha', english: 'Japanese tea', partOfSpeech: 'noun' },
      { japanese: '和菓子', romaji: 'wagashi', english: 'Japanese sweets', partOfSpeech: 'noun' },
      { japanese: '抹茶', romaji: 'matcha', english: 'matcha (powdered green tea)', partOfSpeech: 'noun' },
      { japanese: '苦い', romaji: 'nigai', english: 'bitter', partOfSpeech: 'i-adjective' },
      { japanese: '甘さ', romaji: 'amasa', english: 'sweetness', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～によって (ni yotte) — "depending on ~"',
        content: 'Indicates that something varies based on a condition. 季節によって means "depending on the season."',
        example: {
          japanese: '人によって好みが違います。',
          romaji: 'Hito ni yotte konomi ga chigaimasu.',
          english: 'Preferences differ depending on the person.',
        },
      },
      {
        title: '～てもいいです (te mo ii desu) — "it is okay to ~"',
        content: 'Expresses permission. The て form of a verb plus もいいです means "you may / it is alright to."',
        example: {
          japanese: '写真を撮ってもいいですか。',
          romaji: 'Shashin o totte mo ii desu ka.',
          english: 'May I take a photo?',
        },
      },
    ],
  },

  // Lesson 16-09: Cooking Japanese Food
  {
    id: 'food-culture-09',
    topicId: 'food-culture',
    title: 'Cooking Japanese Food',
    titleJp: '日本料理を作る',
    description: 'Learn to describe cooking Japanese dishes.',
    order: 9,
    dialogue: [
      {
        speaker: 'Rina',
        speakerJp: 'リナ',
        japanese: '今日は一緒にカレーライスを作りましょう。',
        romaji: 'Kyō wa issho ni karē raisu o tsukurimashō.',
        english: "Let's make curry rice together today.",
      },
      {
        speaker: 'Jack',
        speakerJp: 'ジャック',
        japanese: 'まず、何をしますか。',
        romaji: 'Mazu, nani o shimasu ka.',
        english: 'First, what do we do?',
      },
      {
        speaker: 'Rina',
        speakerJp: 'リナ',
        japanese: 'まず、野菜と肉を切ってください。玉ねぎ、にんじん、じゃがいもです。',
        romaji: 'Mazu, yasai to niku o kitte kudasai. Tamanegi, ninjin, jagaimo desu.',
        english: 'First, please cut the vegetables and meat. Onion, carrot, and potato.',
      },
      {
        speaker: 'Jack',
        speakerJp: 'ジャック',
        japanese: '切りました。次はどうしますか。',
        romaji: 'Kirimashita. Tsugi wa dō shimasu ka.',
        english: 'I cut them. What do we do next?',
      },
      {
        speaker: 'Rina',
        speakerJp: 'リナ',
        japanese: '鍋で肉と野菜を炒めてから、水を入れて煮込みます。',
        romaji: 'Nabe de niku to yasai o itamete kara, mizu o irete nikomimasu.',
        english: 'Stir-fry the meat and vegetables in a pot, then add water and simmer.',
      },
    ],
    vocabulary: [
      { japanese: '切ります', romaji: 'kirimasu', english: 'to cut', partOfSpeech: 'verb' },
      { japanese: '炒めます', romaji: 'itamemasu', english: 'to stir-fry', partOfSpeech: 'verb' },
      { japanese: '煮込みます', romaji: 'nikomimasu', english: 'to simmer / stew', partOfSpeech: 'verb' },
      { japanese: '鍋', romaji: 'nabe', english: 'pot / pan', partOfSpeech: 'noun' },
      { japanese: '野菜', romaji: 'yasai', english: 'vegetables', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～てください (te kudasai) — "please do ~"',
        content: 'A polite request form. Attach ください to the て form of a verb to ask someone to do something.',
        example: {
          japanese: '野菜を切ってください。',
          romaji: 'Yasai o kitte kudasai.',
          english: 'Please cut the vegetables.',
        },
      },
      {
        title: 'まず～、次に～ — Sequencing actions',
        content: 'まず (first) and 次に (next) are used to describe steps in order. They help organize instructions.',
        example: {
          japanese: 'まず洗って、次に切ります。',
          romaji: 'Mazu aratte, tsugi ni kirimasu.',
          english: 'First wash, then cut.',
        },
      },
    ],
  },

  // Lesson 16-10: Food Allergies and Preferences
  {
    id: 'food-culture-10',
    topicId: 'food-culture',
    title: 'Food Allergies and Preferences',
    titleJp: '食物アレルギーと好み',
    description: 'Communicate dietary restrictions and food preferences.',
    order: 10,
    dialogue: [
      {
        speaker: 'Waiter',
        speakerJp: 'ウェイター',
        japanese: 'ご注文はお決まりですか。',
        romaji: 'Gochūmon wa okimari desu ka.',
        english: 'Have you decided on your order?',
      },
      {
        speaker: 'Sophie',
        speakerJp: 'ソフィー',
        japanese: 'すみません、私はエビアレルギーがあります。この料理にエビは入っていますか。',
        romaji: 'Sumimasen, watashi wa ebi arerugī ga arimasu. Kono ryōri ni ebi wa haitte imasu ka.',
        english: 'Excuse me, I have a shrimp allergy. Does this dish contain shrimp?',
      },
      {
        speaker: 'Waiter',
        speakerJp: 'ウェイター',
        japanese: 'はい、少し入っています。エビ抜きにすることもできますよ。',
        romaji: 'Hai, sukoshi haitte imasu. Ebi nuki ni suru koto mo dekimasu yo.',
        english: 'Yes, there is a little. We can also make it without shrimp.',
      },
      {
        speaker: 'Sophie',
        speakerJp: 'ソフィー',
        japanese: 'エビ抜きでお願いします。あと、友達はベジタリアンです。',
        romaji: 'Ebi nuki de onegai shimasu. Ato, tomodachi wa bejitarian desu.',
        english: 'Without shrimp, please. Also, my friend is vegetarian.',
      },
      {
        speaker: 'Waiter',
        speakerJp: 'ウェイター',
        japanese: '承知しました。こちらの野菜定食はいかがでしょうか。',
        romaji: 'Shōchi shimashita. Kochira no yasai teishoku wa ikaga deshō ka.',
        english: 'Understood. How about this vegetable set meal?',
      },
    ],
    vocabulary: [
      { japanese: 'アレルギー', romaji: 'arerugī', english: 'allergy', partOfSpeech: 'noun' },
      { japanese: 'エビ', romaji: 'ebi', english: 'shrimp', partOfSpeech: 'noun' },
      { japanese: '抜き', romaji: 'nuki', english: 'without / excluding', partOfSpeech: 'suffix' },
      { japanese: '定食', romaji: 'teishoku', english: 'set meal', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～抜き (nuki) — "without ~"',
        content: 'Attached to a noun to mean "without" that ingredient. Very useful at restaurants.',
        example: {
          japanese: 'わさび抜きでお願いします。',
          romaji: 'Wasabi nuki de onegai shimasu.',
          english: 'Without wasabi, please.',
        },
      },
      {
        title: '～することもできます (suru koto mo dekimasu) — "can also do ~"',
        content: 'Expresses that something is possible. ことができます means "can do." Adding も emphasizes "also possible."',
        example: {
          japanese: 'テイクアウトすることもできます。',
          romaji: 'Teikuauto suru koto mo dekimasu.',
          english: 'You can also do takeout.',
        },
      },
    ],
  },

  // ============================================================
  // TOPIC 17: Work & Office — Lessons
  // ============================================================

  // Lesson 17-01: Starting a New Job
  {
    id: 'work-01',
    topicId: 'work',
    title: 'Starting a New Job',
    titleJp: '新しい仕事を始める',
    description: 'Introduce yourself and get oriented on your first day.',
    order: 1,
    dialogue: [
      {
        speaker: 'Manager',
        speakerJp: '部長',
        japanese: '今日から新しく入った田中さんです。みなさん、よろしくお願いします。',
        romaji: 'Kyō kara atarashiku haitta Tanaka-san desu. Minasan, yoroshiku onegai shimasu.',
        english: 'This is Tanaka-san, who joined us starting today. Everyone, please welcome them.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: '田中と申します。本日よりお世話になります。精一杯がんばります。',
        romaji: 'Tanaka to mōshimasu. Honjitsu yori osewa ni narimasu. Seiippai ganbarimasu.',
        english: 'My name is Tanaka. I will be in your care from today. I will do my very best.',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'ようこそ。何かわからないことがあったら、気軽に聞いてくださいね。',
        romaji: 'Yōkoso. Nanika wakaranai koto ga attara, kigaru ni kiite kudasai ne.',
        english: "Welcome. If there's anything you don't understand, feel free to ask.",
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: 'ありがとうございます。朝礼は毎日ありますか。',
        romaji: 'Arigatō gozaimasu. Chōrei wa mainichi arimasu ka.',
        english: 'Thank you. Is there a morning meeting every day?',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'はい、毎朝九時から十分間あります。',
        romaji: 'Hai, maiasa kuji kara juppunkan arimasu.',
        english: 'Yes, there is one every morning from nine for ten minutes.',
      },
    ],
    vocabulary: [
      { japanese: '申します', romaji: 'mōshimasu', english: 'to be called (humble)', partOfSpeech: 'verb' },
      { japanese: 'お世話になります', romaji: 'osewa ni narimasu', english: 'I will be in your care', partOfSpeech: 'expression' },
      { japanese: '精一杯', romaji: 'seiippai', english: 'to the best of one\'s ability', partOfSpeech: 'adverb' },
      { japanese: '気軽に', romaji: 'kigaru ni', english: 'casually / freely', partOfSpeech: 'adverb' },
      { japanese: '朝礼', romaji: 'chōrei', english: 'morning meeting / assembly', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～と申します (to mōshimasu) — humble self-introduction',
        content: 'The humble form of ～と言います used when introducing yourself in formal or business settings.',
        example: {
          japanese: '山田と申します。',
          romaji: 'Yamada to mōshimasu.',
          english: 'My name is Yamada. (humble)',
        },
      },
      {
        title: '～たら (tara) — "if / when ~"',
        content: 'A conditional form meaning "if" or "when." わからないことがあったら means "if there is something you don\'t understand."',
        example: {
          japanese: '困ったら、相談してください。',
          romaji: 'Komattara, sōdan shite kudasai.',
          english: 'If you are in trouble, please consult me.',
        },
      },
    ],
  },

  // Lesson 17-02: Morning Meeting
  {
    id: 'work-02',
    topicId: 'work',
    title: 'Morning Meeting',
    titleJp: '朝のミーティング',
    description: 'Participate in a morning team meeting.',
    order: 2,
    dialogue: [
      {
        speaker: 'Manager',
        speakerJp: '課長',
        japanese: 'おはようございます。今日の予定を確認しましょう。',
        romaji: 'Ohayō gozaimasu. Kyō no yotei o kakunin shimashō.',
        english: "Good morning. Let's confirm today's schedule.",
      },
      {
        speaker: 'Yuta',
        speakerJp: 'ユウタ',
        japanese: '午前中にA社との打ち合わせがあります。',
        romaji: 'Gozenchū ni A-sha to no uchiawase ga arimasu.',
        english: 'There is a meeting with Company A in the morning.',
      },
      {
        speaker: 'Manager',
        speakerJp: '課長',
        japanese: '資料の準備はできていますか。',
        romaji: 'Shiryō no junbi wa dekite imasu ka.',
        english: 'Are the documents prepared?',
      },
      {
        speaker: 'Yuta',
        speakerJp: 'ユウタ',
        japanese: 'はい、昨日のうちに完成しました。',
        romaji: 'Hai, kinō no uchi ni kansei shimashita.',
        english: 'Yes, I finished them yesterday.',
      },
      {
        speaker: 'Manager',
        speakerJp: '課長',
        japanese: 'わかりました。では、午後の報告もよろしくお願いします。',
        romaji: 'Wakarimashita. Dewa, gogo no hōkoku mo yoroshiku onegai shimasu.',
        english: 'Understood. Then, please take care of the afternoon report as well.',
      },
    ],
    vocabulary: [
      { japanese: '予定', romaji: 'yotei', english: 'schedule / plan', partOfSpeech: 'noun' },
      { japanese: '打ち合わせ', romaji: 'uchiawase', english: 'meeting / discussion', partOfSpeech: 'noun' },
      { japanese: '資料', romaji: 'shiryō', english: 'documents / materials', partOfSpeech: 'noun' },
      { japanese: '準備', romaji: 'junbi', english: 'preparation', partOfSpeech: 'noun' },
      { japanese: '報告', romaji: 'hōkoku', english: 'report', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～のうちに (no uchi ni) — "within / before ~ ends"',
        content: 'Indicates completing something within a time frame. 昨日のうちに means "within yesterday / by yesterday."',
        example: {
          japanese: '今週のうちに終わらせます。',
          romaji: 'Konshū no uchi ni owarasemasu.',
          english: 'I will finish it within this week.',
        },
      },
      {
        title: '～できています (dekite imasu) — "is done / prepared"',
        content: 'The ている form of できる indicates a completed state. It asks whether something is already in a ready state.',
        example: {
          japanese: '準備はできていますか。',
          romaji: 'Junbi wa dekite imasu ka.',
          english: 'Is the preparation done?',
        },
      },
    ],
  },

  // Lesson 17-03: Email and Messages
  {
    id: 'work-03',
    topicId: 'work',
    title: 'Email and Messages',
    titleJp: 'メールとメッセージ',
    description: 'Write and discuss business emails and messages.',
    order: 3,
    dialogue: [
      {
        speaker: 'Aoi',
        speakerJp: 'アオイ',
        japanese: 'すみません、このメールの書き方を見ていただけますか。',
        romaji: 'Sumimasen, kono mēru no kakikata o mite itadakemasu ka.',
        english: 'Excuse me, could you look at how I wrote this email?',
      },
      {
        speaker: 'Senpai',
        speakerJp: '先輩',
        japanese: 'いいですよ。件名はもう少し具体的にした方がいいですね。',
        romaji: 'Ii desu yo. Kenmei wa mō sukoshi gutaiteki ni shita hō ga ii desu ne.',
        english: 'Sure. The subject line should be a bit more specific.',
      },
      {
        speaker: 'Aoi',
        speakerJp: 'アオイ',
        japanese: '「お世話になっております」は最初に書きますか。',
        romaji: '"Osewa ni natte orimasu" wa saisho ni kakimasu ka.',
        english: 'Do I write "Thank you for your continued support" at the beginning?',
      },
      {
        speaker: 'Senpai',
        speakerJp: '先輩',
        japanese: 'はい、社外メールでは最初に書くのがマナーです。',
        romaji: 'Hai, shagai mēru dewa saisho ni kaku no ga manā desu.',
        english: 'Yes, it is proper etiquette to write it at the beginning in external emails.',
      },
      {
        speaker: 'Aoi',
        speakerJp: 'アオイ',
        japanese: 'わかりました。最後は「何卒よろしくお願いいたします」でいいですか。',
        romaji: 'Wakarimashita. Saigo wa "Nanitozo yoroshiku onegai itashimasu" de ii desu ka.',
        english: 'Understood. Is "I humbly ask for your continued support" fine for the ending?',
      },
    ],
    vocabulary: [
      { japanese: '件名', romaji: 'kenmei', english: 'subject line', partOfSpeech: 'noun' },
      { japanese: '具体的', romaji: 'gutaiteki', english: 'specific / concrete', partOfSpeech: 'na-adjective' },
      { japanese: '社外', romaji: 'shagai', english: 'outside the company', partOfSpeech: 'noun' },
      { japanese: 'マナー', romaji: 'manā', english: 'manners / etiquette', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～した方がいい (shita hō ga ii) — "it is better to ~"',
        content: 'Used to give advice or suggestions. The past tense of the verb plus 方がいい recommends an action.',
        example: {
          japanese: '早めに返信した方がいいです。',
          romaji: 'Hayame ni henshin shita hō ga ii desu.',
          english: 'It is better to reply early.',
        },
      },
      {
        title: '～ていただけますか (te itadakemasu ka) — humble request',
        content: 'A very polite way to ask someone to do something. More formal than ～てもらえますか.',
        example: {
          japanese: '確認していただけますか。',
          romaji: 'Kakunin shite itadakemasu ka.',
          english: 'Could you please check this?',
        },
      },
    ],
  },

  // Lesson 17-04: Asking a Colleague for Help
  {
    id: 'work-04',
    topicId: 'work',
    title: 'Asking a Colleague for Help',
    titleJp: '同僚に助けを求める',
    description: 'Politely ask coworkers for assistance at work.',
    order: 4,
    dialogue: [
      {
        speaker: 'Miki',
        speakerJp: 'ミキ',
        japanese: '佐藤さん、今ちょっとお時間ありますか。',
        romaji: 'Satō-san, ima chotto ojikan arimasu ka.',
        english: 'Sato-san, do you have a moment right now?',
      },
      {
        speaker: 'Sato',
        speakerJp: '佐藤',
        japanese: 'はい、大丈夫ですよ。どうしましたか。',
        romaji: 'Hai, daijōbu desu yo. Dō shimashita ka.',
        english: "Yes, that's fine. What's the matter?",
      },
      {
        speaker: 'Miki',
        speakerJp: 'ミキ',
        japanese: 'このファイルの使い方がわからないんですが、教えていただけませんか。',
        romaji: 'Kono fairu no tsukaikata ga wakaranai n desu ga, oshiete itadakemasen ka.',
        english: "I don't understand how to use this file. Could you teach me?",
      },
      {
        speaker: 'Sato',
        speakerJp: '佐藤',
        japanese: 'もちろんです。まず、ここをクリックしてください。',
        romaji: 'Mochiron desu. Mazu, koko o kurikku shite kudasai.',
        english: 'Of course. First, please click here.',
      },
      {
        speaker: 'Miki',
        speakerJp: 'ミキ',
        japanese: 'なるほど、よくわかりました。お忙しいところありがとうございました。',
        romaji: 'Naruhodo, yoku wakarimashita. Oisogashii tokoro arigatō gozaimashita.',
        english: 'I see, I understand well now. Thank you for your time when you are busy.',
      },
    ],
    vocabulary: [
      { japanese: 'お時間', romaji: 'ojikan', english: 'time (polite)', partOfSpeech: 'noun' },
      { japanese: '使い方', romaji: 'tsukaikata', english: 'how to use', partOfSpeech: 'noun' },
      { japanese: '教えます', romaji: 'oshiemasu', english: 'to teach / to tell', partOfSpeech: 'verb' },
      { japanese: 'お忙しいところ', romaji: 'oisogashii tokoro', english: 'when you are busy (polite)', partOfSpeech: 'expression' },
    ],
    grammarNotes: [
      {
        title: '～んですが (n desu ga) — softening a request',
        content: 'Used to explain a situation before making a request. The が at the end softens the transition and sounds less direct.',
        example: {
          japanese: 'コピー機が壊れたんですが。',
          romaji: 'Kopīki ga kowareta n desu ga.',
          english: 'The copier broke... (implying: can you help?)',
        },
      },
      {
        title: '～いただけませんか (itadakemasen ka) — very polite request',
        content: 'Even more polite than いただけますか. The negative question form makes it softer and more considerate.',
        example: {
          japanese: '手伝っていただけませんか。',
          romaji: 'Tetsudatte itadakemasen ka.',
          english: 'Would you be able to help me?',
        },
      },
    ],
  },

  // Lesson 17-05: Meeting with Clients
  {
    id: 'work-05',
    topicId: 'work',
    title: 'Meeting with Clients',
    titleJp: 'クライアントとの会議',
    description: 'Conduct a professional meeting with business clients.',
    order: 5,
    dialogue: [
      {
        speaker: 'Yamada',
        speakerJp: '山田',
        japanese: '本日はお忙しい中、お越しいただきありがとうございます。',
        romaji: 'Honjitsu wa oisogashii naka, okoshi itadaki arigatō gozaimasu.',
        english: 'Thank you for coming today despite your busy schedule.',
      },
      {
        speaker: 'Client',
        speakerJp: 'クライアント',
        japanese: 'こちらこそ、お招きいただきありがとうございます。',
        romaji: 'Kochira koso, omaneki itadaki arigatō gozaimasu.',
        english: 'Thank you for inviting us.',
      },
      {
        speaker: 'Yamada',
        speakerJp: '山田',
        japanese: 'では、早速ですが、新しい企画のご提案をさせていただきます。',
        romaji: 'Dewa, sassoku desu ga, atarashii kikaku no goteian o sasete itadakimasu.',
        english: 'Well then, let me get right to presenting the new project proposal.',
      },
      {
        speaker: 'Client',
        speakerJp: 'クライアント',
        japanese: 'はい、楽しみにしておりました。',
        romaji: 'Hai, tanoshimi ni shite orimashita.',
        english: 'Yes, we have been looking forward to it.',
      },
      {
        speaker: 'Yamada',
        speakerJp: '山田',
        japanese: 'ご質問がございましたら、いつでもおっしゃってください。',
        romaji: 'Goshitsumon ga gozaimashitara, itsudemo osshatte kudasai.',
        english: 'If you have any questions, please ask at any time.',
      },
    ],
    vocabulary: [
      { japanese: '企画', romaji: 'kikaku', english: 'project / plan', partOfSpeech: 'noun' },
      { japanese: '提案', romaji: 'teian', english: 'proposal', partOfSpeech: 'noun' },
      { japanese: 'お越し', romaji: 'okoshi', english: 'coming (honorific)', partOfSpeech: 'noun' },
      { japanese: 'おっしゃる', romaji: 'ossharu', english: 'to say (honorific)', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '～させていただきます (sasete itadakimasu) — humble offer',
        content: 'A very formal expression meaning "allow me to do." Used in business to show respect while introducing an action.',
        example: {
          japanese: '説明させていただきます。',
          romaji: 'Setsumei sasete itadakimasu.',
          english: 'Allow me to explain.',
        },
      },
      {
        title: '～ございましたら (gozaimashitara) — formal conditional',
        content: 'The very polite form of あったら (if there is). Used in business and formal settings.',
        example: {
          japanese: 'ご不明な点がございましたら、ご連絡ください。',
          romaji: 'Gofumei na ten ga gozaimashitara, gorenraku kudasai.',
          english: 'If there are any unclear points, please contact us.',
        },
      },
    ],
  },

  // Lesson 17-06: Lunch with Coworkers
  {
    id: 'work-06',
    topicId: 'work',
    title: 'Lunch with Coworkers',
    titleJp: '同僚とランチ',
    description: 'Go out for lunch with your colleagues.',
    order: 6,
    dialogue: [
      {
        speaker: 'Kenta',
        speakerJp: 'ケンタ',
        japanese: 'お昼休みですね。一緒にランチに行きませんか。',
        romaji: 'Ohiruyasumi desu ne. Issho ni ranchi ni ikimasen ka.',
        english: "It's lunch break. Would you like to go for lunch together?",
      },
      {
        speaker: 'Mai',
        speakerJp: 'マイ',
        japanese: 'いいですね。どこに行きましょうか。',
        romaji: 'Ii desu ne. Doko ni ikimashō ka.',
        english: 'Sounds good. Where shall we go?',
      },
      {
        speaker: 'Kenta',
        speakerJp: 'ケンタ',
        japanese: '駅前に新しいパスタ屋さんができたみたいですよ。',
        romaji: 'Ekimae ni atarashii pasutaya-san ga dekita mitai desu yo.',
        english: 'It seems like a new pasta place opened in front of the station.',
      },
      {
        speaker: 'Mai',
        speakerJp: 'マイ',
        japanese: '行ってみましょう。ランチセットはありますかね。',
        romaji: 'Itte mimashō. Ranchi setto wa arimasu ka ne.',
        english: "Let's try it. I wonder if they have a lunch set.",
      },
      {
        speaker: 'Kenta',
        speakerJp: 'ケンタ',
        japanese: '一時までに戻れば大丈夫ですよね。',
        romaji: 'Ichiji made ni modoreba daijōbu desu yo ne.',
        english: "We'll be fine as long as we're back by one o'clock, right?",
      },
    ],
    vocabulary: [
      { japanese: 'お昼休み', romaji: 'ohiruyasumi', english: 'lunch break', partOfSpeech: 'noun' },
      { japanese: 'ランチ', romaji: 'ranchi', english: 'lunch', partOfSpeech: 'noun' },
      { japanese: '駅前', romaji: 'ekimae', english: 'in front of the station', partOfSpeech: 'noun' },
      { japanese: '戻ります', romaji: 'modorimasu', english: 'to return / go back', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '～みたいです (mitai desu) — "it seems / looks like"',
        content: 'Expresses an inference based on what you have heard or seen. Less formal than ようです.',
        example: {
          japanese: '新しい店ができたみたいです。',
          romaji: 'Atarashii mise ga dekita mitai desu.',
          english: 'It seems a new store opened.',
        },
      },
      {
        title: '～ば (ba) — conditional "if"',
        content: 'The ば conditional form expresses "if." 戻れば means "if we return." Formed by changing the final vowel to え and adding ば.',
        example: {
          japanese: '早く行けば間に合います。',
          romaji: 'Hayaku ikeba maniai masu.',
          english: 'If we go early, we will make it in time.',
        },
      },
    ],
  },

  // Lesson 17-07: Overtime and Deadlines
  {
    id: 'work-07',
    topicId: 'work',
    title: 'Overtime and Deadlines',
    titleJp: '残業と締め切り',
    description: 'Discuss overtime work and approaching deadlines.',
    order: 7,
    dialogue: [
      {
        speaker: 'Ryo',
        speakerJp: 'リョウ',
        japanese: '締め切りが明日なのに、まだ終わっていません。',
        romaji: 'Shimekiri ga ashita na noni, mada owatte imasen.',
        english: "Even though the deadline is tomorrow, I haven't finished yet.",
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '大丈夫ですか。手伝いましょうか。',
        romaji: 'Daijōbu desu ka. Tetsudaimashō ka.',
        english: 'Are you okay? Shall I help?',
      },
      {
        speaker: 'Ryo',
        speakerJp: 'リョウ',
        japanese: 'すみません、助かります。今日は残業になりそうです。',
        romaji: 'Sumimasen, tasukarimasu. Kyō wa zangyō ni narisō desu.',
        english: "I'm sorry, that would be a great help. It looks like I'll be working overtime today.",
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'このデータの確認は私がやります。',
        romaji: 'Kono dēta no kakunin wa watashi ga yarimasu.',
        english: 'I will handle the data verification.',
      },
      {
        speaker: 'Ryo',
        speakerJp: 'リョウ',
        japanese: 'ありがとうございます。おかげで間に合いそうです。',
        romaji: 'Arigatō gozaimasu. Okage de maniai sō desu.',
        english: 'Thank you. Thanks to you, it looks like we will make it in time.',
      },
    ],
    vocabulary: [
      { japanese: '締め切り', romaji: 'shimekiri', english: 'deadline', partOfSpeech: 'noun' },
      { japanese: '残業', romaji: 'zangyō', english: 'overtime', partOfSpeech: 'noun' },
      { japanese: '助かります', romaji: 'tasukarimasu', english: 'that helps / I appreciate it', partOfSpeech: 'verb' },
      { japanese: '確認', romaji: 'kakunin', english: 'confirmation / verification', partOfSpeech: 'noun' },
      { japanese: '間に合います', romaji: 'maniai masu', english: 'to make it in time', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '～のに (noni) — "even though / despite"',
        content: 'Expresses a contrast between expectation and reality. Often carries a nuance of frustration or surprise.',
        example: {
          japanese: '勉強したのに、テストに落ちました。',
          romaji: 'Benkyō shita noni, tesuto ni ochimashita.',
          english: 'Even though I studied, I failed the test.',
        },
      },
      {
        title: '～そうです (sō desu) — "it looks like ~"',
        content: 'Attached to verb stems or adjective stems to express appearance-based conjecture. なりそう means "it looks like it will become."',
        example: {
          japanese: '雨が降りそうです。',
          romaji: 'Ame ga furisō desu.',
          english: 'It looks like it will rain.',
        },
      },
    ],
  },

  // Lesson 17-08: Taking Time Off
  {
    id: 'work-08',
    topicId: 'work',
    title: 'Taking Time Off',
    titleJp: 'お休みを取る',
    description: 'Request and discuss taking days off from work.',
    order: 8,
    dialogue: [
      {
        speaker: 'Emi',
        speakerJp: 'エミ',
        japanese: '課長、来週の金曜日にお休みをいただきたいのですが。',
        romaji: 'Kachō, raishū no kinyōbi ni oyasumi o itadakitai no desu ga.',
        english: 'Section chief, I would like to take next Friday off.',
      },
      {
        speaker: 'Manager',
        speakerJp: '課長',
        japanese: '理由を教えていただけますか。',
        romaji: 'Riyū o oshiete itadakemasu ka.',
        english: 'Could you tell me the reason?',
      },
      {
        speaker: 'Emi',
        speakerJp: 'エミ',
        japanese: '家族の用事がありまして、有給休暇を使いたいです。',
        romaji: 'Kazoku no yōji ga arimashite, yūkyū kyūka o tsukaitai desu.',
        english: 'I have a family matter, and I would like to use my paid leave.',
      },
      {
        speaker: 'Manager',
        speakerJp: '課長',
        japanese: 'わかりました。申請書を出してください。',
        romaji: 'Wakarimashita. Shinseisho o dashite kudasai.',
        english: 'Understood. Please submit the application form.',
      },
      {
        speaker: 'Emi',
        speakerJp: 'エミ',
        japanese: 'はい、今日中に提出します。ご迷惑をおかけしてすみません。',
        romaji: 'Hai, kyōjū ni teishutsu shimasu. Gomeiwaku o okake shite sumimasen.',
        english: 'Yes, I will submit it by the end of today. I am sorry for the inconvenience.',
      },
    ],
    vocabulary: [
      { japanese: '有給休暇', romaji: 'yūkyū kyūka', english: 'paid leave', partOfSpeech: 'noun' },
      { japanese: '用事', romaji: 'yōji', english: 'errand / personal matter', partOfSpeech: 'noun' },
      { japanese: '申請書', romaji: 'shinseisho', english: 'application form', partOfSpeech: 'noun' },
      { japanese: '提出', romaji: 'teishutsu', english: 'submission', partOfSpeech: 'noun' },
      { japanese: 'ご迷惑', romaji: 'gomeiwaku', english: 'inconvenience (polite)', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～いただきたいのですが (itadakitai no desu ga) — polite wish',
        content: 'A very polite way to express a desire or request. The のですが softens it by implying you are seeking approval.',
        example: {
          japanese: '相談させていただきたいのですが。',
          romaji: 'Sōdan sasete itadakitai no desu ga.',
          english: 'I would like to consult with you...',
        },
      },
      {
        title: '～中に (jū ni / chū ni) — "within / by the end of"',
        content: 'Attached to a time period to mean "within that period." 今日中に means "by the end of today."',
        example: {
          japanese: '今月中に終わらせます。',
          romaji: 'Kongetsuchū ni owarasemasu.',
          english: 'I will finish it within this month.',
        },
      },
    ],
  },

  // Lesson 17-09: Business Phone Call
  {
    id: 'work-09',
    topicId: 'work',
    title: 'Business Phone Call',
    titleJp: 'ビジネスの電話',
    description: 'Make and receive professional phone calls.',
    order: 9,
    dialogue: [
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: 'はい、ABC商事でございます。',
        romaji: 'Hai, ABC shōji de gozaimasu.',
        english: 'Hello, this is ABC Trading.',
      },
      {
        speaker: 'Caller',
        speakerJp: '電話の方',
        japanese: 'お忙しいところ失礼いたします。XYZ株式会社の鈴木と申します。',
        romaji: 'Oisogashii tokoro shitsurei itashimasu. XYZ kabushikigaisha no Suzuki to mōshimasu.',
        english: 'I apologize for disturbing you. I am Suzuki from XYZ Corporation.',
      },
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: 'いつもお世話になっております。どのようなご用件でしょうか。',
        romaji: 'Itsumo osewa ni natte orimasu. Dono yō na goyōken deshō ka.',
        english: 'Thank you for your continued support. How may I help you?',
      },
      {
        speaker: 'Caller',
        speakerJp: '電話の方',
        japanese: '営業部の田中様はいらっしゃいますか。',
        romaji: 'Eigyōbu no Tanaka-sama wa irasshaimasu ka.',
        english: 'Is Mr. Tanaka from the sales department available?',
      },
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: '申し訳ございません、田中はただいま外出しております。折り返しお電話いたしましょうか。',
        romaji: 'Mōshiwake gozaimasen, Tanaka wa tadaima gaishutsu shite orimasu. Orikaeshi odenwa itashimashō ka.',
        english: 'I am sorry, Tanaka is currently out. Shall he call you back?',
      },
    ],
    vocabulary: [
      { japanese: '商事', romaji: 'shōji', english: 'trading company', partOfSpeech: 'noun' },
      { japanese: '用件', romaji: 'yōken', english: 'business / matter', partOfSpeech: 'noun' },
      { japanese: '営業部', romaji: 'eigyōbu', english: 'sales department', partOfSpeech: 'noun' },
      { japanese: '外出', romaji: 'gaishutsu', english: 'going out / away', partOfSpeech: 'noun' },
      { japanese: '折り返し', romaji: 'orikaeshi', english: 'returning (a call)', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: '～ております (te orimasu) — humble ongoing state',
        content: 'The humble equivalent of ～ています. Used to describe the state of people on your side (in-group) when speaking to outsiders.',
        example: {
          japanese: '担当者は席を外しております。',
          romaji: 'Tantōsha wa seki o hazushite orimasu.',
          english: 'The person in charge is away from their desk.',
        },
      },
      {
        title: '～でございます (de gozaimasu) — formal "to be"',
        content: 'The most polite form of です. Used in business and formal situations.',
        example: {
          japanese: 'こちらは受付でございます。',
          romaji: 'Kochira wa uketsuke de gozaimasu.',
          english: 'This is the reception.',
        },
      },
    ],
  },

  // Lesson 17-10: End of Day
  {
    id: 'work-10',
    topicId: 'work',
    title: 'End of Day',
    titleJp: '一日の終わり',
    description: 'Wrap up work and say goodbye to colleagues.',
    order: 10,
    dialogue: [
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: '今日の仕事は全部終わりました。',
        romaji: 'Kyō no shigoto wa zenbu owarimashita.',
        english: "I finished all of today's work.",
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'お疲れさまでした。明日の準備は大丈夫ですか。',
        romaji: 'Otsukaresama deshita. Ashita no junbi wa daijōbu desu ka.',
        english: "Good work today. Are you all set for tomorrow's preparation?",
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: 'はい、明日の会議の資料も準備しました。',
        romaji: 'Hai, ashita no kaigi no shiryō mo junbi shimashita.',
        english: "Yes, I prepared tomorrow's meeting documents too.",
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'さすがですね。では、お先に失礼します。',
        romaji: 'Sasuga desu ne. Dewa, osaki ni shitsurei shimasu.',
        english: 'Impressive. Well then, I will leave ahead of you.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: 'お疲れさまです。また明日よろしくお願いします。',
        romaji: 'Otsukaresama desu. Mata ashita yoroshiku onegai shimasu.',
        english: 'Good work. See you tomorrow.',
      },
    ],
    vocabulary: [
      { japanese: 'お疲れさまでした', romaji: 'otsukaresama deshita', english: 'good work today (end of day)', partOfSpeech: 'expression' },
      { japanese: 'お先に失礼します', romaji: 'osaki ni shitsurei shimasu', english: 'excuse me for leaving first', partOfSpeech: 'expression' },
      { japanese: '会議', romaji: 'kaigi', english: 'meeting / conference', partOfSpeech: 'noun' },
      { japanese: 'さすが', romaji: 'sasuga', english: 'as expected / impressive', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: 'お疲れさまでした vs お疲れさまです',
        content: 'でした (past tense) is used at the end of the day or when work is finished. です (present) is used as a greeting during work or when someone is still working.',
        example: {
          japanese: 'お先に失礼します。—お疲れさまです。',
          romaji: 'Osaki ni shitsurei shimasu. — Otsukaresama desu.',
          english: "I'm leaving now. — Good work. (reply to someone leaving)",
        },
      },
      {
        title: 'お先に失礼します — leaving before others',
        content: 'A set phrase used when leaving the office before your colleagues. It literally means "excuse me for going ahead."',
        example: {
          japanese: 'それでは、お先に失礼します。',
          romaji: 'Sore dewa, osaki ni shitsurei shimasu.',
          english: 'Well then, excuse me for leaving first.',
        },
      },
    ],
  },

  // ============================================================
  // TOPIC 18: Expressing Feelings — Lessons
  // ============================================================

  // Lesson 18-01: Happy and Excited
  {
    id: 'feelings-01',
    topicId: 'feelings',
    title: 'Happy and Excited',
    titleJp: 'うれしい・わくわく',
    description: 'Express happiness and excitement in Japanese.',
    order: 1,
    dialogue: [
      {
        speaker: 'Yui',
        speakerJp: 'ユイ',
        japanese: '見てください！試験に合格しました！',
        romaji: 'Mite kudasai! Shiken ni gōkaku shimashita!',
        english: 'Look! I passed the exam!',
      },
      {
        speaker: 'Taro',
        speakerJp: 'タロウ',
        japanese: 'おめでとうございます！すごくうれしそうですね。',
        romaji: 'Omedetō gozaimasu! Sugoku ureshisō desu ne.',
        english: 'Congratulations! You look very happy.',
      },
      {
        speaker: 'Yui',
        speakerJp: 'ユイ',
        japanese: 'はい、本当にうれしいです。一生懸命勉強したかいがありました。',
        romaji: 'Hai, hontō ni ureshii desu. Isshōkenmei benkyō shita kai ga arimashita.',
        english: 'Yes, I am truly happy. Studying hard was worth it.',
      },
      {
        speaker: 'Taro',
        speakerJp: 'タロウ',
        japanese: '来月から新しい仕事が始まるんですね。わくわくしますね。',
        romaji: 'Raigetsu kara atarashii shigoto ga hajimaru n desu ne. Wakuwaku shimasu ne.',
        english: 'Your new job starts next month, right? How exciting.',
      },
      {
        speaker: 'Yui',
        speakerJp: 'ユイ',
        japanese: 'はい、楽しみで仕方がありません。',
        romaji: 'Hai, tanoshimi de shikata ga arimasen.',
        english: 'Yes, I cannot contain my excitement.',
      },
    ],
    vocabulary: [
      { japanese: 'うれしい', romaji: 'ureshii', english: 'happy / glad', partOfSpeech: 'i-adjective' },
      { japanese: 'わくわく', romaji: 'wakuwaku', english: 'excited / thrilled', partOfSpeech: 'adverb' },
      { japanese: '合格', romaji: 'gōkaku', english: 'passing (an exam)', partOfSpeech: 'noun' },
      { japanese: '一生懸命', romaji: 'isshōkenmei', english: 'with all one\'s effort', partOfSpeech: 'adverb' },
      { japanese: '楽しみ', romaji: 'tanoshimi', english: 'looking forward to', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～かいがある (kai ga aru) — "it was worth ~"',
        content: 'Expresses that the effort was worthwhile. Used after the past tense of a verb.',
        example: {
          japanese: '練習したかいがありました。',
          romaji: 'Renshū shita kai ga arimashita.',
          english: 'The practice was worth it.',
        },
      },
      {
        title: '～で仕方がない (de shikata ga nai) — "cannot help but feel ~"',
        content: 'Expresses an overwhelming feeling that cannot be controlled.',
        example: {
          japanese: 'うれしくて仕方がありません。',
          romaji: 'Ureshikute shikata ga arimasen.',
          english: 'I cannot help but feel happy.',
        },
      },
    ],
  },

  // Lesson 18-02: Sad and Disappointed
  {
    id: 'feelings-02',
    topicId: 'feelings',
    title: 'Sad and Disappointed',
    titleJp: '悲しい・がっかり',
    description: 'Express sadness and disappointment.',
    order: 2,
    dialogue: [
      {
        speaker: 'Nao',
        speakerJp: 'ナオ',
        japanese: 'コンサートのチケットが売り切れでした。',
        romaji: 'Konsāto no chiketto ga urikire deshita.',
        english: 'The concert tickets were sold out.',
      },
      {
        speaker: 'Hana',
        speakerJp: 'ハナ',
        japanese: 'えっ、それは残念ですね。楽しみにしていたのに。',
        romaji: 'E, sore wa zannen desu ne. Tanoshimi ni shite ita noni.',
        english: 'Oh, that is disappointing. You were looking forward to it.',
      },
      {
        speaker: 'Nao',
        speakerJp: 'ナオ',
        japanese: 'はい、とても悲しいです。がっかりしました。',
        romaji: 'Hai, totemo kanashii desu. Gakkari shimashita.',
        english: 'Yes, I am very sad. I am disappointed.',
      },
      {
        speaker: 'Hana',
        speakerJp: 'ハナ',
        japanese: '元気を出してください。次の機会があるかもしれませんよ。',
        romaji: 'Genki o dashite kudasai. Tsugi no kikai ga aru kamoshiremasen yo.',
        english: 'Cheer up. There might be a next opportunity.',
      },
      {
        speaker: 'Nao',
        speakerJp: 'ナオ',
        japanese: 'そうですね。ありがとう、少し気持ちが楽になりました。',
        romaji: 'Sō desu ne. Arigatō, sukoshi kimochi ga raku ni narimashita.',
        english: "You're right. Thank you, I feel a little better.",
      },
    ],
    vocabulary: [
      { japanese: '悲しい', romaji: 'kanashii', english: 'sad', partOfSpeech: 'i-adjective' },
      { japanese: 'がっかり', romaji: 'gakkari', english: 'disappointed', partOfSpeech: 'adverb' },
      { japanese: '残念', romaji: 'zannen', english: 'disappointing / unfortunate', partOfSpeech: 'na-adjective' },
      { japanese: '売り切れ', romaji: 'urikire', english: 'sold out', partOfSpeech: 'noun' },
      { japanese: '機会', romaji: 'kikai', english: 'opportunity / chance', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～かもしれません (kamoshiremasen) — "might / maybe"',
        content: 'Expresses uncertainty or possibility. It is less certain than でしょう.',
        example: {
          japanese: '明日は雨かもしれません。',
          romaji: 'Ashita wa ame kamoshiremasen.',
          english: 'It might rain tomorrow.',
        },
      },
      {
        title: '気持ちが楽になる — "to feel relieved"',
        content: '気持ち (feelings) + が楽になる (become easy/comfortable) describes emotional relief.',
        example: {
          japanese: '話して気持ちが楽になりました。',
          romaji: 'Hanashite kimochi ga raku ni narimashita.',
          english: 'I felt better after talking about it.',
        },
      },
    ],
  },

  // Lesson 18-03: Angry and Frustrated
  {
    id: 'feelings-03',
    topicId: 'feelings',
    title: 'Angry and Frustrated',
    titleJp: '怒り・イライラ',
    description: 'Express anger and frustration appropriately.',
    order: 3,
    dialogue: [
      {
        speaker: 'Koji',
        speakerJp: 'コウジ',
        japanese: '電車がまた遅れています。もうイライラします。',
        romaji: 'Densha ga mata okurete imasu. Mō iraira shimasu.',
        english: 'The train is delayed again. I am so frustrated.',
      },
      {
        speaker: 'Aki',
        speakerJp: 'アキ',
        japanese: '気持ちはわかります。毎日のことだと腹が立ちますよね。',
        romaji: 'Kimochi wa wakarimasu. Mainichi no koto da to hara ga tachimasu yo ne.',
        english: 'I understand how you feel. It makes you angry when it happens every day.',
      },
      {
        speaker: 'Koji',
        speakerJp: 'コウジ',
        japanese: '会議に遅刻するかもしれません。上司に怒られそうです。',
        romaji: 'Kaigi ni chikoku suru kamoshiremasen. Jōshi ni okoraresō desu.',
        english: 'I might be late for the meeting. I might get scolded by my boss.',
      },
      {
        speaker: 'Aki',
        speakerJp: 'アキ',
        japanese: 'まず、上司にメッセージを送った方がいいですよ。',
        romaji: 'Mazu, jōshi ni messēji o okutta hō ga ii desu yo.',
        english: 'First, you should send a message to your boss.',
      },
      {
        speaker: 'Koji',
        speakerJp: 'コウジ',
        japanese: 'そうですね。落ち着いて連絡します。',
        romaji: 'Sō desu ne. Ochitsuite renraku shimasu.',
        english: "You're right. I will calm down and contact them.",
      },
    ],
    vocabulary: [
      { japanese: 'イライラ', romaji: 'iraira', english: 'frustrated / irritated', partOfSpeech: 'adverb' },
      { japanese: '腹が立つ', romaji: 'hara ga tatsu', english: 'to get angry', partOfSpeech: 'expression' },
      { japanese: '遅刻', romaji: 'chikoku', english: 'being late', partOfSpeech: 'noun' },
      { japanese: '上司', romaji: 'jōshi', english: 'boss / superior', partOfSpeech: 'noun' },
      { japanese: '落ち着く', romaji: 'ochitsuku', english: 'to calm down', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '～られそうです (raresō desu) — "likely to be ~ed"',
        content: 'Combines the passive form with そう to express that something is likely to happen to you.',
        example: {
          japanese: '先生に注意されそうです。',
          romaji: 'Sensei ni chūi saresō desu.',
          english: 'I might get warned by the teacher.',
        },
      },
      {
        title: '落ち着いて — "calmly"',
        content: 'The て form of 落ち着く used as an adverb meaning "in a calm manner." Also used as a command: "calm down."',
        example: {
          japanese: '落ち着いて話してください。',
          romaji: 'Ochitsuite hanashite kudasai.',
          english: 'Please speak calmly.',
        },
      },
    ],
  },

  // Lesson 18-04: Worried and Anxious
  {
    id: 'feelings-04',
    topicId: 'feelings',
    title: 'Worried and Anxious',
    titleJp: '心配・不安',
    description: 'Express worry and anxiety about situations.',
    order: 4,
    dialogue: [
      {
        speaker: 'Mio',
        speakerJp: 'ミオ',
        japanese: '来週のプレゼンが心配です。',
        romaji: 'Raishū no purezen ga shinpai desu.',
        english: 'I am worried about the presentation next week.',
      },
      {
        speaker: 'Daiki',
        speakerJp: 'ダイキ',
        japanese: 'どうして不安なんですか。',
        romaji: 'Dōshite fuan na n desu ka.',
        english: 'Why are you anxious?',
      },
      {
        speaker: 'Mio',
        speakerJp: 'ミオ',
        japanese: '大勢の前で話すのが苦手なんです。失敗しないか気になります。',
        romaji: 'Ōzei no mae de hanasu no ga nigate na n desu. Shippai shinai ka ki ni narimasu.',
        english: "I am not good at speaking in front of many people. I am concerned about whether I'll fail.",
      },
      {
        speaker: 'Daiki',
        speakerJp: 'ダイキ',
        japanese: '練習すれば大丈夫ですよ。私が聞いてあげましょうか。',
        romaji: 'Renshū sureba daijōbu desu yo. Watashi ga kiite agemashō ka.',
        english: "If you practice, you'll be fine. Shall I listen for you?",
      },
      {
        speaker: 'Mio',
        speakerJp: 'ミオ',
        japanese: '本当ですか。それはとても心強いです。',
        romaji: 'Hontō desu ka. Sore wa totemo kokorozuyoi desu.',
        english: 'Really? That is very reassuring.',
      },
    ],
    vocabulary: [
      { japanese: '心配', romaji: 'shinpai', english: 'worry / concern', partOfSpeech: 'na-adjective' },
      { japanese: '不安', romaji: 'fuan', english: 'anxiety / unease', partOfSpeech: 'na-adjective' },
      { japanese: '苦手', romaji: 'nigate', english: 'not good at / weak point', partOfSpeech: 'na-adjective' },
      { japanese: '失敗', romaji: 'shippai', english: 'failure / mistake', partOfSpeech: 'noun' },
      { japanese: '心強い', romaji: 'kokorozuyoi', english: 'reassuring / encouraging', partOfSpeech: 'i-adjective' },
    ],
    grammarNotes: [
      {
        title: '～すれば (sureba) — "if you do ~"',
        content: 'The ば conditional of する. Used for general advice: "if you do X, then Y."',
        example: {
          japanese: '聞けばわかりますよ。',
          romaji: 'Kikeba wakarimasu yo.',
          english: 'If you ask, you will understand.',
        },
      },
      {
        title: '気になる (ki ni naru) — "to be on one\'s mind"',
        content: 'Expresses that something is bothering you or you are curious/worried about it.',
        example: {
          japanese: '結果が気になります。',
          romaji: 'Kekka ga ki ni narimasu.',
          english: 'I am concerned about the result.',
        },
      },
    ],
  },

  // Lesson 18-05: Surprised
  {
    id: 'feelings-05',
    topicId: 'feelings',
    title: 'Surprised',
    titleJp: 'びっくり',
    description: 'Express surprise and astonishment.',
    order: 5,
    dialogue: [
      {
        speaker: 'Rika',
        speakerJp: 'リカ',
        japanese: 'サプライズパーティーですか！びっくりしました！',
        romaji: 'Sapuraizu pātī desu ka! Bikkuri shimashita!',
        english: 'A surprise party! I am so surprised!',
      },
      {
        speaker: 'Friends',
        speakerJp: '友達',
        japanese: 'お誕生日おめでとう！驚いた顔が見られてよかったです。',
        romaji: 'Otanjōbi omedetō! Odoroita kao ga mirarete yokatta desu.',
        english: "Happy birthday! We're glad we got to see your surprised face.",
      },
      {
        speaker: 'Rika',
        speakerJp: 'リカ',
        japanese: '全然知りませんでした。信じられません。',
        romaji: 'Zenzen shirimasen deshita. Shinjiraremasan.',
        english: "I had no idea at all. I can't believe it.",
      },
      {
        speaker: 'Friends',
        speakerJp: '友達',
        japanese: '一ヶ月前から準備していたんですよ。',
        romaji: 'Ikkagetsu mae kara junbi shite ita n desu yo.',
        english: 'We had been preparing since a month ago.',
      },
      {
        speaker: 'Rika',
        speakerJp: 'リカ',
        japanese: 'まさかこんなことをしてくれるとは思いませんでした。感動しました。',
        romaji: 'Masaka konna koto o shite kureru to wa omoimasen deshita. Kandō shimashita.',
        english: 'I never thought you would do something like this for me. I am moved.',
      },
    ],
    vocabulary: [
      { japanese: 'びっくり', romaji: 'bikkuri', english: 'surprised / startled', partOfSpeech: 'adverb' },
      { japanese: '驚く', romaji: 'odoroku', english: 'to be surprised', partOfSpeech: 'verb' },
      { japanese: '信じられない', romaji: 'shinjirarenai', english: 'unbelievable', partOfSpeech: 'expression' },
      { japanese: 'まさか', romaji: 'masaka', english: 'no way / never expected', partOfSpeech: 'adverb' },
      { japanese: '感動', romaji: 'kandō', english: 'being moved / touched', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～とは思いませんでした (to wa omoimasen deshita) — "I never thought ~"',
        content: 'Expresses surprise that something happened contrary to expectation. Often paired with まさか for emphasis.',
        example: {
          japanese: 'まさか勝つとは思いませんでした。',
          romaji: 'Masaka katsu to wa omoimasen deshita.',
          english: 'I never thought I would win.',
        },
      },
      {
        title: '～てくれる (te kureru) — "to do ~ for me"',
        content: 'Indicates someone does something for your benefit. It carries a sense of gratitude.',
        example: {
          japanese: '友達が手伝ってくれました。',
          romaji: 'Tomodachi ga tetsudatte kuremashita.',
          english: 'My friend helped me (and I appreciate it).',
        },
      },
    ],
  },

  // Lesson 18-06: Grateful and Moved
  {
    id: 'feelings-06',
    topicId: 'feelings',
    title: 'Grateful and Moved',
    titleJp: '感謝・感動',
    description: 'Express deep gratitude and being emotionally moved.',
    order: 6,
    dialogue: [
      {
        speaker: 'Shun',
        speakerJp: 'シュン',
        japanese: '今までいろいろとお世話になりました。感謝しています。',
        romaji: 'Ima made iroiro to osewa ni narimashita. Kansha shite imasu.',
        english: 'Thank you for everything until now. I am truly grateful.',
      },
      {
        speaker: 'Teacher',
        speakerJp: '先生',
        japanese: 'こちらこそ。あなたの成長を見られてうれしかったです。',
        romaji: 'Kochira koso. Anata no seichō o mirarete ureshikatta desu.',
        english: 'The pleasure is mine. I was happy to see your growth.',
      },
      {
        speaker: 'Shun',
        speakerJp: 'シュン',
        japanese: '先生のおかげで、日本語が上手になれました。',
        romaji: 'Sensei no okage de, nihongo ga jōzu ni naremashita.',
        english: 'Thanks to you, teacher, I was able to improve my Japanese.',
      },
      {
        speaker: 'Teacher',
        speakerJp: '先生',
        japanese: 'それはあなた自身の努力の結果ですよ。',
        romaji: 'Sore wa anata jishin no doryoku no kekka desu yo.',
        english: 'That is the result of your own effort.',
      },
      {
        speaker: 'Shun',
        speakerJp: 'シュン',
        japanese: 'その言葉に感動しました。一生忘れません。',
        romaji: 'Sono kotoba ni kandō shimashita. Isshō wasuremasen.',
        english: 'I was moved by those words. I will never forget them.',
      },
    ],
    vocabulary: [
      { japanese: '感謝', romaji: 'kansha', english: 'gratitude', partOfSpeech: 'noun' },
      { japanese: '成長', romaji: 'seichō', english: 'growth', partOfSpeech: 'noun' },
      { japanese: 'おかげで', romaji: 'okage de', english: 'thanks to', partOfSpeech: 'expression' },
      { japanese: '努力', romaji: 'doryoku', english: 'effort', partOfSpeech: 'noun' },
      { japanese: '一生', romaji: 'isshō', english: 'lifetime / forever', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～のおかげで (no okage de) — "thanks to ~"',
        content: 'Attributes a positive outcome to someone or something. It expresses gratitude for the cause.',
        example: {
          japanese: 'みんなのおかげで成功しました。',
          romaji: 'Minna no okage de seikō shimashita.',
          english: 'Thanks to everyone, it was a success.',
        },
      },
      {
        title: '～になれました (ni naremashita) — "was able to become ~"',
        content: 'Combines なる (become) with the potential form (なれる) in past tense to express achieved capability.',
        example: {
          japanese: '健康になれました。',
          romaji: 'Kenkō ni naremashita.',
          english: 'I was able to become healthy.',
        },
      },
    ],
  },

  // Lesson 18-07: Tired and Exhausted
  {
    id: 'feelings-07',
    topicId: 'feelings',
    title: 'Tired and Exhausted',
    titleJp: '疲れた・へとへと',
    description: 'Express tiredness and exhaustion.',
    order: 7,
    dialogue: [
      {
        speaker: 'Yuki',
        speakerJp: 'ユキ',
        japanese: '今日はとても疲れました。もうへとへとです。',
        romaji: 'Kyō wa totemo tsukaremashita. Mō hetoheto desu.',
        english: 'I am very tired today. I am completely exhausted.',
      },
      {
        speaker: 'Shin',
        speakerJp: 'シン',
        japanese: '大変でしたね。何があったんですか。',
        romaji: 'Taihen deshita ne. Nani ga atta n desu ka.',
        english: 'That sounds tough. What happened?',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ユキ',
        japanese: '朝から晩まで立ちっぱなしでした。足がくたくたです。',
        romaji: 'Asa kara ban made tachippanashi deshita. Ashi ga kutakuta desu.',
        english: 'I was standing all day from morning to night. My legs are worn out.',
      },
      {
        speaker: 'Shin',
        speakerJp: 'シン',
        japanese: 'それは大変ですね。ゆっくり休んでください。',
        romaji: 'Sore wa taihen desu ne. Yukkuri yasunde kudasai.',
        english: 'That is tough. Please rest well.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ユキ',
        japanese: 'ありがとう。お風呂に入ってすぐ寝ます。',
        romaji: 'Arigatō. Ofuro ni haitte sugu nemasu.',
        english: 'Thank you. I will take a bath and go to sleep right away.',
      },
    ],
    vocabulary: [
      { japanese: '疲れる', romaji: 'tsukareru', english: 'to get tired', partOfSpeech: 'verb' },
      { japanese: 'へとへと', romaji: 'hetoheto', english: 'exhausted / worn out', partOfSpeech: 'na-adjective' },
      { japanese: 'くたくた', romaji: 'kutakuta', english: 'worn out / dead tired', partOfSpeech: 'na-adjective' },
      { japanese: 'ゆっくり', romaji: 'yukkuri', english: 'slowly / at ease', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: '～っぱなし (ppanashi) — "left in the state of ~"',
        content: 'Attached to the verb stem to mean remaining in that state for a long time. 立ちっぱなし means "standing the whole time."',
        example: {
          japanese: 'エアコンがつけっぱなしでした。',
          romaji: 'Eakon ga tsukeppanashi deshita.',
          english: 'The air conditioner was left on.',
        },
      },
      {
        title: '朝から晩まで (asa kara ban made) — "from morning to night"',
        content: 'から (from) and まで (until) frame a time range. This pattern works with any time words.',
        example: {
          japanese: '月曜日から金曜日まで働きます。',
          romaji: 'Getsuyōbi kara kinyōbi made hatarakimasu.',
          english: 'I work from Monday to Friday.',
        },
      },
    ],
  },

  // Lesson 18-08: Bored
  {
    id: 'feelings-08',
    topicId: 'feelings',
    title: 'Bored',
    titleJp: '退屈',
    description: 'Express boredom and suggest activities.',
    order: 8,
    dialogue: [
      {
        speaker: 'Riku',
        speakerJp: 'リク',
        japanese: '今日は何もすることがなくて、退屈です。',
        romaji: 'Kyō wa nanimo suru koto ga nakute, taikutsu desu.',
        english: 'I have nothing to do today, and I am bored.',
      },
      {
        speaker: 'Mana',
        speakerJp: 'マナ',
        japanese: 'ひまなら、映画でも見に行きませんか。',
        romaji: 'Hima nara, eiga demo mi ni ikimasen ka.',
        english: 'If you are free, why not go see a movie or something?',
      },
      {
        speaker: 'Riku',
        speakerJp: 'リク',
        japanese: 'いい考えですね。何か面白い映画はありますか。',
        romaji: 'Ii kangae desu ne. Nanika omoshiroi eiga wa arimasu ka.',
        english: 'Good idea. Are there any interesting movies?',
      },
      {
        speaker: 'Mana',
        speakerJp: 'マナ',
        japanese: '新しいアクション映画が話題になっていますよ。',
        romaji: 'Atarashii akushon eiga ga wadai ni natte imasu yo.',
        english: 'A new action movie is getting a lot of attention.',
      },
      {
        speaker: 'Riku',
        speakerJp: 'リク',
        japanese: 'それにしましょう。退屈じゃなくなりますね。',
        romaji: 'Sore ni shimashō. Taikutsu ja nakunarimasu ne.',
        english: "Let's go with that. I won't be bored anymore.",
      },
    ],
    vocabulary: [
      { japanese: '退屈', romaji: 'taikutsu', english: 'bored / boring', partOfSpeech: 'na-adjective' },
      { japanese: 'ひま', romaji: 'hima', english: 'free (time) / not busy', partOfSpeech: 'na-adjective' },
      { japanese: '考え', romaji: 'kangae', english: 'idea / thought', partOfSpeech: 'noun' },
      { japanese: '話題', romaji: 'wadai', english: 'topic / buzz', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～でも (demo) — "or something like ~"',
        content: 'Added after a noun to suggest it as one option among others. It softens the suggestion.',
        example: {
          japanese: 'コーヒーでも飲みませんか。',
          romaji: 'Kōhī demo nomimasen ka.',
          english: "Won't you have coffee or something?",
        },
      },
      {
        title: '～なくなる (nakunaru) — "to stop being ~"',
        content: 'Formed from the negative stem + なる. Expresses a change from one state to its opposite.',
        example: {
          japanese: '痛くなくなりました。',
          romaji: 'Itakunakunarimashita.',
          english: 'The pain went away.',
        },
      },
    ],
  },

  // Lesson 18-09: Nervous and Scared
  {
    id: 'feelings-09',
    topicId: 'feelings',
    title: 'Nervous and Scared',
    titleJp: '緊張・怖い',
    description: 'Express nervousness and fear.',
    order: 9,
    dialogue: [
      {
        speaker: 'Sora',
        speakerJp: 'ソラ',
        japanese: '明日の面接がとても緊張します。',
        romaji: 'Ashita no mensetsu ga totemo kinchō shimasu.',
        english: 'I am very nervous about the interview tomorrow.',
      },
      {
        speaker: 'Yuma',
        speakerJp: 'ユウマ',
        japanese: '緊張するのは普通のことですよ。怖がらないでください。',
        romaji: 'Kinchō suru no wa futsū no koto desu yo. Kowagaranaide kudasai.',
        english: "Being nervous is normal. Don't be scared.",
      },
      {
        speaker: 'Sora',
        speakerJp: 'ソラ',
        japanese: '頭が真っ白になったらどうしよう。',
        romaji: 'Atama ga massshiro ni nattara dō shiyō.',
        english: 'What if my mind goes blank?',
      },
      {
        speaker: 'Yuma',
        speakerJp: 'ユウマ',
        japanese: '深呼吸をすると落ち着きますよ。自分を信じてください。',
        romaji: 'Shinkokyū o suru to ochitsukimasu yo. Jibun o shinjite kudasai.',
        english: 'If you take a deep breath, you will calm down. Believe in yourself.',
      },
      {
        speaker: 'Sora',
        speakerJp: 'ソラ',
        japanese: 'そうですね。がんばります。ドキドキしますが、やってみます。',
        romaji: 'Sō desu ne. Ganbarimasu. Dokidoki shimasu ga, yatte mimasu.',
        english: "You're right. I will do my best. My heart is pounding, but I will try.",
      },
    ],
    vocabulary: [
      { japanese: '緊張', romaji: 'kinchō', english: 'nervous / tension', partOfSpeech: 'noun' },
      { japanese: '怖い', romaji: 'kowai', english: 'scary / afraid', partOfSpeech: 'i-adjective' },
      { japanese: '面接', romaji: 'mensetsu', english: 'interview', partOfSpeech: 'noun' },
      { japanese: '深呼吸', romaji: 'shinkokyū', english: 'deep breath', partOfSpeech: 'noun' },
      { japanese: 'ドキドキ', romaji: 'dokidoki', english: 'heart pounding', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: '～たらどうしよう (tara dō shiyō) — "what if ~?"',
        content: 'Expresses worry about a hypothetical negative situation. どうしよう means "what should I do?"',
        example: {
          japanese: '間に合わなかったらどうしよう。',
          romaji: 'Maniawanakattara dō shiyō.',
          english: "What if I don't make it in time?",
        },
      },
      {
        title: '～と (to) — natural consequence',
        content: 'The と conditional expresses a natural or automatic result. 深呼吸をすると落ち着きます means "when you take a deep breath, you calm down."',
        example: {
          japanese: 'このボタンを押すとドアが開きます。',
          romaji: 'Kono botan o osu to doa ga akimasu.',
          english: 'When you press this button, the door opens.',
        },
      },
    ],
  },

  // Lesson 18-10: Giving Encouragement
  {
    id: 'feelings-10',
    topicId: 'feelings',
    title: 'Giving Encouragement',
    titleJp: '励ます',
    description: 'Encourage and support others in Japanese.',
    order: 10,
    dialogue: [
      {
        speaker: 'Haruto',
        speakerJp: 'ハルト',
        japanese: '最近うまくいかないことが多くて、自信がなくなりました。',
        romaji: 'Saikin umaku ikanai koto ga ōkute, jishin ga nakunarimashita.',
        english: 'Lately many things are not going well, and I have lost confidence.',
      },
      {
        speaker: 'Sakura',
        speakerJp: 'サクラ',
        japanese: 'そんなことありませんよ。あなたはよくがんばっています。',
        romaji: 'Sonna koto arimasen yo. Anata wa yoku ganbatte imasu.',
        english: "That's not true. You are working hard.",
      },
      {
        speaker: 'Haruto',
        speakerJp: 'ハルト',
        japanese: 'でも、周りの人と比べてしまいます。',
        romaji: 'Demo, mawari no hito to kurabete shimaimasu.',
        english: 'But I end up comparing myself to the people around me.',
      },
      {
        speaker: 'Sakura',
        speakerJp: 'サクラ',
        japanese: '人と比べなくてもいいんですよ。自分のペースで進みましょう。',
        romaji: 'Hito to kurabenakute mo ii n desu yo. Jibun no pēsu de susumimashō.',
        english: "You don't have to compare yourself with others. Let's move at your own pace.",
      },
      {
        speaker: 'Haruto',
        speakerJp: 'ハルト',
        japanese: 'ありがとうございます。その言葉を聞いて、元気が出ました。',
        romaji: 'Arigatō gozaimasu. Sono kotoba o kiite, genki ga demashita.',
        english: 'Thank you. Hearing those words made me feel better.',
      },
    ],
    vocabulary: [
      { japanese: '自信', romaji: 'jishin', english: 'confidence', partOfSpeech: 'noun' },
      { japanese: '励ます', romaji: 'hagemasu', english: 'to encourage', partOfSpeech: 'verb' },
      { japanese: '比べる', romaji: 'kuraberu', english: 'to compare', partOfSpeech: 'verb' },
      { japanese: 'ペース', romaji: 'pēsu', english: 'pace', partOfSpeech: 'noun' },
      { japanese: '元気が出る', romaji: 'genki ga deru', english: 'to feel cheered up', partOfSpeech: 'expression' },
    ],
    grammarNotes: [
      {
        title: '～てしまいます (te shimaimasu) — "end up doing ~"',
        content: 'Expresses that an action happens unintentionally or with regret. 比べてしまいます means "I end up comparing."',
        example: {
          japanese: 'つい食べすぎてしまいます。',
          romaji: 'Tsui tabesugite shimaimasu.',
          english: 'I end up eating too much.',
        },
      },
      {
        title: '～なくてもいい (nakute mo ii) — "don\'t have to ~"',
        content: 'Expresses that something is not necessary. The negative て form plus もいい means "it is fine not to."',
        example: {
          japanese: '急がなくてもいいですよ。',
          romaji: 'Isoganakute mo ii desu yo.',
          english: "You don't have to hurry.",
        },
      },
    ],
  },

  // ============================================================
  // TOPIC 19: Emergency Situations — Lessons
  // ============================================================

  // Lesson 19-01: Calling for Help
  {
    id: 'emergency-01',
    topicId: 'emergency',
    title: 'Calling for Help',
    titleJp: '助けを呼ぶ',
    description: 'Call for help in an emergency situation.',
    order: 1,
    dialogue: [
      {
        speaker: 'Caller',
        speakerJp: '通報者',
        japanese: '助けてください！事故がありました！',
        romaji: 'Tasukete kudasai! Jiko ga arimashita!',
        english: 'Please help! There has been an accident!',
      },
      {
        speaker: 'Operator',
        speakerJp: 'オペレーター',
        japanese: '落ち着いてください。場所はどこですか。',
        romaji: 'Ochitsuite kudasai. Basho wa doko desu ka.',
        english: 'Please calm down. Where is the location?',
      },
      {
        speaker: 'Caller',
        speakerJp: '通報者',
        japanese: '渋谷駅の前の交差点です。けが人がいます。',
        romaji: 'Shibuya-eki no mae no kōsaten desu. Keganin ga imasu.',
        english: 'It is the intersection in front of Shibuya Station. There are injured people.',
      },
      {
        speaker: 'Operator',
        speakerJp: 'オペレーター',
        japanese: '救急車をすぐに向かわせます。お名前を教えてください。',
        romaji: 'Kyūkyūsha o sugu ni mukawasemasu. Onamae o oshiete kudasai.',
        english: 'We will send an ambulance right away. Please tell me your name.',
      },
      {
        speaker: 'Caller',
        speakerJp: '通報者',
        japanese: 'スミスです。けが人は意識がありますが、動けません。',
        romaji: 'Sumisu desu. Keganin wa ishiki ga arimasu ga, ugokemasen.',
        english: 'I am Smith. The injured person is conscious but cannot move.',
      },
    ],
    vocabulary: [
      { japanese: '助けて', romaji: 'tasukete', english: 'help!', partOfSpeech: 'expression' },
      { japanese: '事故', romaji: 'jiko', english: 'accident', partOfSpeech: 'noun' },
      { japanese: '救急車', romaji: 'kyūkyūsha', english: 'ambulance', partOfSpeech: 'noun' },
      { japanese: 'けが人', romaji: 'keganin', english: 'injured person', partOfSpeech: 'noun' },
      { japanese: '意識', romaji: 'ishiki', english: 'consciousness', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～を向かわせます (o mukawasemasu) — causative "to send"',
        content: 'The causative form of 向かう (to head toward). Used when dispatching someone or something.',
        example: {
          japanese: 'スタッフを向かわせます。',
          romaji: 'Sutaffu o mukawasemasu.',
          english: 'We will send staff.',
        },
      },
      {
        title: '～が、～ (ga) — "but / however"',
        content: 'The conjunction が connects two contrasting clauses. 意識がありますが means "is conscious, but..."',
        example: {
          japanese: '元気ですが、少し疲れています。',
          romaji: 'Genki desu ga, sukoshi tsukarete imasu.',
          english: 'I am fine, but a little tired.',
        },
      },
    ],
  },

  // Lesson 19-02: Feeling Sick Suddenly
  {
    id: 'emergency-02',
    topicId: 'emergency',
    title: 'Feeling Sick Suddenly',
    titleJp: '急に具合が悪くなる',
    description: 'Describe sudden illness and ask for medical help.',
    order: 2,
    dialogue: [
      {
        speaker: 'Patient',
        speakerJp: '患者',
        japanese: 'すみません、急に気分が悪くなりました。',
        romaji: 'Sumimasen, kyū ni kibun ga waruku narimashita.',
        english: 'Excuse me, I suddenly feel sick.',
      },
      {
        speaker: 'Passerby',
        speakerJp: '通行人',
        japanese: '大丈夫ですか。どこが痛いですか。',
        romaji: 'Daijōbu desu ka. Doko ga itai desu ka.',
        english: 'Are you okay? Where does it hurt?',
      },
      {
        speaker: 'Patient',
        speakerJp: '患者',
        japanese: 'お腹が痛くて、めまいがします。',
        romaji: 'Onaka ga itakute, memai ga shimasu.',
        english: 'My stomach hurts, and I feel dizzy.',
      },
      {
        speaker: 'Passerby',
        speakerJp: '通行人',
        japanese: 'ここに座ってください。水を持ってきますね。',
        romaji: 'Koko ni suwatte kudasai. Mizu o motte kimasu ne.',
        english: 'Please sit here. I will bring some water.',
      },
      {
        speaker: 'Patient',
        speakerJp: '患者',
        japanese: 'ありがとうございます。近くに病院はありますか。',
        romaji: 'Arigatō gozaimasu. Chikaku ni byōin wa arimasu ka.',
        english: 'Thank you. Is there a hospital nearby?',
      },
    ],
    vocabulary: [
      { japanese: '気分が悪い', romaji: 'kibun ga warui', english: 'feeling sick / unwell', partOfSpeech: 'expression' },
      { japanese: 'めまい', romaji: 'memai', english: 'dizziness', partOfSpeech: 'noun' },
      { japanese: 'お腹', romaji: 'onaka', english: 'stomach / belly', partOfSpeech: 'noun' },
      { japanese: '病院', romaji: 'byōin', english: 'hospital', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '急に～なりました (kyū ni ~ narimashita) — "suddenly became ~"',
        content: '急に means "suddenly" and なりました indicates a change of state. Used to describe sudden onset.',
        example: {
          japanese: '急に寒くなりました。',
          romaji: 'Kyū ni samuku narimashita.',
          english: 'It suddenly got cold.',
        },
      },
      {
        title: '～てきます (te kimasu) — "go and come back"',
        content: 'The て form + きます indicates going somewhere to do something and returning.',
        example: {
          japanese: '薬を買ってきます。',
          romaji: 'Kusuri o katte kimasu.',
          english: 'I will go buy medicine (and come back).',
        },
      },
    ],
  },

  // Lesson 19-03: Lost Wallet/Phone
  {
    id: 'emergency-03',
    topicId: 'emergency',
    title: 'Lost Wallet/Phone',
    titleJp: '財布・スマホをなくした',
    description: 'Report a lost wallet or phone.',
    order: 3,
    dialogue: [
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'すみません、財布をなくしてしまいました。',
        romaji: 'Sumimasen, saifu o nakushite shimaimashita.',
        english: 'Excuse me, I have lost my wallet.',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員',
        japanese: '落し物ですね。いつ、どこで気づきましたか。',
        romaji: 'Otoshimono desu ne. Itsu, doko de kizukimashita ka.',
        english: 'A lost item, I see. When and where did you notice?',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: '三十分くらい前に電車を降りた時に気づきました。',
        romaji: 'Sanjuppun kurai mae ni densha o orita toki ni kizukimashita.',
        english: 'I noticed about 30 minutes ago when I got off the train.',
      },
      {
        speaker: 'Staff',
        speakerJp: '駅員',
        japanese: '財布の特徴を教えてください。色や形はどんなものですか。',
        romaji: 'Saifu no tokuchō o oshiete kudasai. Iro ya katachi wa donna mono desu ka.',
        english: 'Please tell me the characteristics of the wallet. What color and shape is it?',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: '黒い革の二つ折りの財布です。中にクレジットカードと現金が入っています。',
        romaji: 'Kuroi kawa no futatsuori no saifu desu. Naka ni kurejitto kādo to genkin ga haitte imasu.',
        english: 'It is a black leather bifold wallet. Inside there is a credit card and cash.',
      },
    ],
    vocabulary: [
      { japanese: '財布', romaji: 'saifu', english: 'wallet', partOfSpeech: 'noun' },
      { japanese: '落し物', romaji: 'otoshimono', english: 'lost item', partOfSpeech: 'noun' },
      { japanese: '気づく', romaji: 'kizuku', english: 'to notice / realize', partOfSpeech: 'verb' },
      { japanese: '特徴', romaji: 'tokuchō', english: 'characteristic / feature', partOfSpeech: 'noun' },
      { japanese: '現金', romaji: 'genkin', english: 'cash', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～した時に (shita toki ni) — "when ~ happened"',
        content: 'Used to specify the point in time when you became aware of something. 降りた時に means "when I got off."',
        example: {
          japanese: '家に帰った時に気づきました。',
          romaji: 'Ie ni kaetta toki ni kizukimashita.',
          english: 'I noticed when I got home.',
        },
      },
      {
        title: '～くらい前 (kurai mae) — "about ~ ago"',
        content: 'Combines an approximate amount with 前 (ago). くらい makes the time estimate approximate.',
        example: {
          japanese: '一時間くらい前に出ました。',
          romaji: 'Ichijikan kurai mae ni demashita.',
          english: 'I left about an hour ago.',
        },
      },
    ],
  },

  // Lesson 19-04: Lost in the City
  {
    id: 'emergency-04',
    topicId: 'emergency',
    title: 'Lost in the City',
    titleJp: '街で迷う',
    description: 'Ask for directions when lost in an unfamiliar place.',
    order: 4,
    dialogue: [
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'すみません、道に迷ってしまいました。この住所に行きたいのですが。',
        romaji: 'Sumimasen, michi ni mayotte shimaimashita. Kono jūsho ni ikitai no desu ga.',
        english: 'Excuse me, I got lost. I want to go to this address.',
      },
      {
        speaker: 'Local',
        speakerJp: '地元の人',
        japanese: 'ああ、ここからだと少し遠いですね。',
        romaji: 'Aa, koko kara da to sukoshi tōi desu ne.',
        english: 'Ah, it is a bit far from here.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: '歩いて行けますか。それともタクシーに乗った方がいいですか。',
        romaji: 'Aruite ikemasu ka. Soretomo takushī ni notta hō ga ii desu ka.',
        english: 'Can I walk there? Or is it better to take a taxi?',
      },
      {
        speaker: 'Local',
        speakerJp: '地元の人',
        japanese: 'バスで行くのが一番便利ですよ。あのバス停から三番のバスに乗ってください。',
        romaji: 'Basu de iku no ga ichiban benri desu yo. Ano basutei kara sanban no basu ni notte kudasai.',
        english: 'Going by bus is the most convenient. Please take bus number 3 from that bus stop.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'ありがとうございます。何分くらいかかりますか。',
        romaji: 'Arigatō gozaimasu. Nanpun kurai kakarimasu ka.',
        english: 'Thank you. About how many minutes will it take?',
      },
    ],
    vocabulary: [
      { japanese: '道に迷う', romaji: 'michi ni mayou', english: 'to get lost', partOfSpeech: 'expression' },
      { japanese: '住所', romaji: 'jūsho', english: 'address', partOfSpeech: 'noun' },
      { japanese: 'バス停', romaji: 'basutei', english: 'bus stop', partOfSpeech: 'noun' },
      { japanese: '便利', romaji: 'benri', english: 'convenient', partOfSpeech: 'na-adjective' },
    ],
    grammarNotes: [
      {
        title: '～のが一番 (no ga ichiban) — "~ is the most / best"',
        content: 'Used to express a superlative. バスで行くのが一番便利 means "going by bus is the most convenient."',
        example: {
          japanese: '電車で行くのが一番早いです。',
          romaji: 'Densha de iku no ga ichiban hayai desu.',
          english: 'Going by train is the fastest.',
        },
      },
      {
        title: 'それとも — "or" (for questions)',
        content: 'Used to present alternative options in a question. Different from か which is for listing.',
        example: {
          japanese: 'コーヒーにしますか。それとも紅茶にしますか。',
          romaji: 'Kōhī ni shimasu ka. Soretomo kōcha ni shimasu ka.',
          english: 'Will you have coffee? Or tea?',
        },
      },
    ],
  },

  // Lesson 19-05: Car Accident
  {
    id: 'emergency-05',
    topicId: 'emergency',
    title: 'Car Accident',
    titleJp: '交通事故',
    description: 'Handle a car accident situation.',
    order: 5,
    dialogue: [
      {
        speaker: 'Driver A',
        speakerJp: '運転手A',
        japanese: '大丈夫ですか。おけがはありませんか。',
        romaji: 'Daijōbu desu ka. Okega wa arimasen ka.',
        english: 'Are you okay? Are you hurt?',
      },
      {
        speaker: 'Driver B',
        speakerJp: '運転手B',
        japanese: '大丈夫です。でも車がぶつかりました。警察を呼びましょう。',
        romaji: 'Daijōbu desu. Demo kuruma ga butsukarimashita. Keisatsu o yobimashō.',
        english: 'I am okay. But the cars collided. Let us call the police.',
      },
      {
        speaker: 'Driver A',
        speakerJp: '運転手A',
        japanese: 'はい、百十番に電話します。保険会社にも連絡しなければなりません。',
        romaji: 'Hai, hyakutōban ni denwa shimasu. Hoken gaisha ni mo renraku shinakereba narimasen.',
        english: 'Yes, I will call 110. We must also contact the insurance company.',
      },
      {
        speaker: 'Driver B',
        speakerJp: '運転手B',
        japanese: '事故の写真を撮っておいた方がいいですね。',
        romaji: 'Jiko no shashin o totte oita hō ga ii desu ne.',
        english: 'It would be good to take photos of the accident.',
      },
      {
        speaker: 'Driver A',
        speakerJp: '運転手A',
        japanese: 'そうですね。お互いの連絡先も交換しましょう。',
        romaji: 'Sō desu ne. Otagai no renrakusaki mo kōkan shimashō.',
        english: "Right. Let's exchange each other's contact information too.",
      },
    ],
    vocabulary: [
      { japanese: '交通事故', romaji: 'kōtsū jiko', english: 'traffic accident', partOfSpeech: 'noun' },
      { japanese: '警察', romaji: 'keisatsu', english: 'police', partOfSpeech: 'noun' },
      { japanese: '保険会社', romaji: 'hoken gaisha', english: 'insurance company', partOfSpeech: 'noun' },
      { japanese: '連絡先', romaji: 'renrakusaki', english: 'contact information', partOfSpeech: 'noun' },
      { japanese: '交換', romaji: 'kōkan', english: 'exchange', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～なければなりません (nakereba narimasen) — "must do ~"',
        content: 'Expresses obligation or necessity. Formed from the negative stem + ければなりません.',
        example: {
          japanese: '報告書を書かなければなりません。',
          romaji: 'Hōkokusho o kakanakereba narimasen.',
          english: 'I must write a report.',
        },
      },
      {
        title: '～ておく (te oku) — "do ~ in advance"',
        content: 'Expresses doing something ahead of time for future benefit. 撮っておく means "take (photos) in advance."',
        example: {
          japanese: '予約しておきます。',
          romaji: 'Yoyaku shite okimasu.',
          english: 'I will make a reservation in advance.',
        },
      },
    ],
  },

  // Lesson 19-06: At the Police Station
  {
    id: 'emergency-06',
    topicId: 'emergency',
    title: 'At the Police Station',
    titleJp: '警察署で',
    description: 'File a report at a police station.',
    order: 6,
    dialogue: [
      {
        speaker: 'Visitor',
        speakerJp: '訪問者',
        japanese: 'すみません、盗難届を出したいのですが。',
        romaji: 'Sumimasen, tōnan todoke o dashitai no desu ga.',
        english: 'Excuse me, I would like to file a theft report.',
      },
      {
        speaker: 'Officer',
        speakerJp: '警察官',
        japanese: 'わかりました。何を盗まれましたか。',
        romaji: 'Wakarimashita. Nani o nusumaremashita ka.',
        english: 'Understood. What was stolen?',
      },
      {
        speaker: 'Visitor',
        speakerJp: '訪問者',
        japanese: 'カバンを盗まれました。中にパスポートと携帯電話が入っていました。',
        romaji: 'Kaban o nusumaremashita. Naka ni pasupōto to keitai denwa ga haitte imashita.',
        english: 'My bag was stolen. Inside was my passport and mobile phone.',
      },
      {
        speaker: 'Officer',
        speakerJp: '警察官',
        japanese: 'いつ、どこで盗まれましたか。',
        romaji: 'Itsu, doko de nusumaremashita ka.',
        english: 'When and where was it stolen?',
      },
      {
        speaker: 'Visitor',
        speakerJp: '訪問者',
        japanese: '今日の午後三時ごろ、上野公園で盗まれたと思います。',
        romaji: 'Kyō no gogo sanji goro, Ueno kōen de nusumareta to omoimasu.',
        english: 'I think it was stolen around 3 PM today at Ueno Park.',
      },
    ],
    vocabulary: [
      { japanese: '盗難届', romaji: 'tōnan todoke', english: 'theft report', partOfSpeech: 'noun' },
      { japanese: '盗む', romaji: 'nusumu', english: 'to steal', partOfSpeech: 'verb' },
      { japanese: 'パスポート', romaji: 'pasupōto', english: 'passport', partOfSpeech: 'noun' },
      { japanese: '携帯電話', romaji: 'keitai denwa', english: 'mobile phone', partOfSpeech: 'noun' },
      { japanese: '警察官', romaji: 'keisatsukan', english: 'police officer', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～を盗まれました (o nusumaremashita) — passive "was stolen"',
        content: 'The passive form of 盗む. In Japanese, the victim is the subject: "I had my bag stolen." This conveys adversity.',
        example: {
          japanese: '自転車を盗まれました。',
          romaji: 'Jitensha o nusumaremashita.',
          english: 'My bicycle was stolen.',
        },
      },
      {
        title: '～と思います (to omoimasu) — "I think ~"',
        content: 'Used to express your opinion or belief about something. 盗まれたと思います means "I think it was stolen."',
        example: {
          japanese: '電車の中だと思います。',
          romaji: 'Densha no naka da to omoimasu.',
          english: 'I think it was on the train.',
        },
      },
    ],
  },

  // Lesson 19-07: Natural Disaster Warning
  {
    id: 'emergency-07',
    topicId: 'emergency',
    title: 'Natural Disaster Warning',
    titleJp: '自然災害の警報',
    description: 'Understand and respond to natural disaster warnings.',
    order: 7,
    dialogue: [
      {
        speaker: 'Announcement',
        speakerJp: '放送',
        japanese: '緊急地震速報です。強い揺れに注意してください。',
        romaji: 'Kinkyū jishin sokuhō desu. Tsuyoi yure ni chūi shite kudasai.',
        english: 'This is an earthquake early warning. Please be careful of strong shaking.',
      },
      {
        speaker: 'Neighbor',
        speakerJp: '隣人',
        japanese: '地震です。テーブルの下に隠れてください。',
        romaji: 'Jishin desu. Tēburu no shita ni kakurete kudasai.',
        english: 'It is an earthquake. Please hide under the table.',
      },
      {
        speaker: 'Guest',
        speakerJp: 'ゲスト',
        japanese: 'わかりました。揺れが止まったら、どうすればいいですか。',
        romaji: 'Wakarimashita. Yure ga tomattara, dō sureba ii desu ka.',
        english: 'Understood. What should I do after the shaking stops?',
      },
      {
        speaker: 'Neighbor',
        speakerJp: '隣人',
        japanese: '火を消して、出口を確保してください。避難場所は近くの小学校です。',
        romaji: 'Hi o keshite, deguchi o kakuho shite kudasai. Hinanbasho wa chikaku no shōgakkō desu.',
        english: 'Turn off any fire and secure an exit. The evacuation site is the nearby elementary school.',
      },
      {
        speaker: 'Guest',
        speakerJp: 'ゲスト',
        japanese: '非常持ち出し袋はどこですか。',
        romaji: 'Hijō mochidashi bukuro wa doko desu ka.',
        english: 'Where is the emergency bag?',
      },
    ],
    vocabulary: [
      { japanese: '地震', romaji: 'jishin', english: 'earthquake', partOfSpeech: 'noun' },
      { japanese: '揺れ', romaji: 'yure', english: 'shaking / tremor', partOfSpeech: 'noun' },
      { japanese: '避難場所', romaji: 'hinanbasho', english: 'evacuation site', partOfSpeech: 'noun' },
      { japanese: '出口', romaji: 'deguchi', english: 'exit', partOfSpeech: 'noun' },
      { japanese: '非常持ち出し袋', romaji: 'hijō mochidashi bukuro', english: 'emergency bag', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～たら (tara) — "after / when"',
        content: 'Here たら indicates a temporal condition: "when the shaking stops." It is used for specific, one-time events.',
        example: {
          japanese: '雨が止んだら出かけましょう。',
          romaji: 'Ame ga yandara dekakemashō.',
          english: "Let's go out when the rain stops.",
        },
      },
      {
        title: '～を確保する (o kakuho suru) — "to secure ~"',
        content: 'A formal verb meaning to secure or ensure something is available. Common in emergency contexts.',
        example: {
          japanese: '水を確保してください。',
          romaji: 'Mizu o kakuho shite kudasai.',
          english: 'Please secure water.',
        },
      },
    ],
  },

  // Lesson 19-08: Fire Emergency
  {
    id: 'emergency-08',
    topicId: 'emergency',
    title: 'Fire Emergency',
    titleJp: '火事',
    description: 'React to a fire emergency and evacuate.',
    order: 8,
    dialogue: [
      {
        speaker: 'Resident',
        speakerJp: '住民',
        japanese: '火事だ！逃げてください！',
        romaji: 'Kaji da! Nigete kudasai!',
        english: 'Fire! Please run away!',
      },
      {
        speaker: 'Neighbor',
        speakerJp: '隣人',
        japanese: '百十九番に電話しましたか。',
        romaji: 'Hyakujūkyūban ni denwa shimashita ka.',
        english: 'Did you call 119?',
      },
      {
        speaker: 'Resident',
        speakerJp: '住民',
        japanese: 'はい、消防車が来ます。エレベーターは使わないでください。',
        romaji: 'Hai, shōbōsha ga kimasu. Erebētā wa tsukawanaide kudasai.',
        english: 'Yes, a fire truck is coming. Please do not use the elevator.',
      },
      {
        speaker: 'Neighbor',
        speakerJp: '隣人',
        japanese: '煙が多いですね。口を濡れたタオルで覆ってください。',
        romaji: 'Kemuri ga ōi desu ne. Kuchi o nureta taoru de ōtte kudasai.',
        english: 'There is a lot of smoke. Please cover your mouth with a wet towel.',
      },
      {
        speaker: 'Resident',
        speakerJp: '住民',
        japanese: '姿勢を低くして、階段で外に出ましょう。',
        romaji: 'Shisei o hikuku shite, kaidan de soto ni demashō.',
        english: 'Keep a low posture and go outside using the stairs.',
      },
    ],
    vocabulary: [
      { japanese: '火事', romaji: 'kaji', english: 'fire (disaster)', partOfSpeech: 'noun' },
      { japanese: '消防車', romaji: 'shōbōsha', english: 'fire truck', partOfSpeech: 'noun' },
      { japanese: '煙', romaji: 'kemuri', english: 'smoke', partOfSpeech: 'noun' },
      { japanese: '階段', romaji: 'kaidan', english: 'stairs', partOfSpeech: 'noun' },
      { japanese: '姿勢', romaji: 'shisei', english: 'posture / position', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～ないでください (naide kudasai) — "please don\'t ~"',
        content: 'A polite negative request. 使わないでください means "please do not use."',
        example: {
          japanese: '触らないでください。',
          romaji: 'Sawaranaide kudasai.',
          english: 'Please do not touch.',
        },
      },
      {
        title: '～を低くして (o hikuku shite) — keeping something in a state',
        content: 'The て form connects instructions in sequence. 低くして means "making it low" before the next action.',
        example: {
          japanese: '声を小さくして話してください。',
          romaji: 'Koe o chīsaku shite hanashite kudasai.',
          english: 'Please speak in a low voice.',
        },
      },
    ],
  },

  // Lesson 19-09: Hospital Emergency
  {
    id: 'emergency-09',
    topicId: 'emergency',
    title: 'Hospital Emergency',
    titleJp: '病院の救急',
    description: 'Visit the emergency room and communicate with medical staff.',
    order: 9,
    dialogue: [
      {
        speaker: 'Patient',
        speakerJp: '患者',
        japanese: '救急外来をお願いします。腕を骨折したかもしれません。',
        romaji: 'Kyūkyū gairai o onegai shimasu. Ude o kossetsu shita kamoshiremasen.',
        english: 'I need the emergency room. I may have broken my arm.',
      },
      {
        speaker: 'Nurse',
        speakerJp: '看護師',
        japanese: 'いつから痛いですか。腫れていますか。',
        romaji: 'Itsu kara itai desu ka. Harete imasu ka.',
        english: 'Since when has it hurt? Is it swollen?',
      },
      {
        speaker: 'Patient',
        speakerJp: '患者',
        japanese: '一時間前に転んで、それからずっと痛いです。少し腫れています。',
        romaji: 'Ichijikan mae ni koronde, sore kara zutto itai desu. Sukoshi harete imasu.',
        english: 'I fell an hour ago, and it has hurt ever since. It is a little swollen.',
      },
      {
        speaker: 'Nurse',
        speakerJp: '看護師',
        japanese: 'レントゲンを撮りましょう。保険証はお持ちですか。',
        romaji: 'Rentogen o torimashō. Hokenshō wa omochi desu ka.',
        english: "Let's take an X-ray. Do you have your insurance card?",
      },
      {
        speaker: 'Patient',
        speakerJp: '患者',
        japanese: 'はい、ここにあります。アレルギーはありません。',
        romaji: 'Hai, koko ni arimasu. Arerugī wa arimasen.',
        english: 'Yes, here it is. I have no allergies.',
      },
    ],
    vocabulary: [
      { japanese: '救急外来', romaji: 'kyūkyū gairai', english: 'emergency room', partOfSpeech: 'noun' },
      { japanese: '骨折', romaji: 'kossetsu', english: 'bone fracture', partOfSpeech: 'noun' },
      { japanese: '腫れる', romaji: 'hareru', english: 'to swell', partOfSpeech: 'verb' },
      { japanese: 'レントゲン', romaji: 'rentogen', english: 'X-ray', partOfSpeech: 'noun' },
      { japanese: '保険証', romaji: 'hokenshō', english: 'insurance card', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～てから (te kara) — "ever since ~"',
        content: 'When combined with ずっと, it means "ever since." それからずっと means "since then, continuously."',
        example: {
          japanese: '朝からずっと頭が痛いです。',
          romaji: 'Asa kara zutto atama ga itai desu.',
          english: 'My head has been hurting since morning.',
        },
      },
      {
        title: 'お持ちですか (omochi desu ka) — "do you have?" (polite)',
        content: 'The polite form of 持っていますか. お + verb stem + です is an honorific pattern used by service staff.',
        example: {
          japanese: '身分証明書はお持ちですか。',
          romaji: 'Mibun shōmeisho wa omochi desu ka.',
          english: 'Do you have identification?',
        },
      },
    ],
  },

  // Lesson 19-10: Asking for Embassy Help
  {
    id: 'emergency-10',
    topicId: 'emergency',
    title: 'Asking for Embassy Help',
    titleJp: '大使館に助けを求める',
    description: 'Contact your embassy for assistance in an emergency.',
    order: 10,
    dialogue: [
      {
        speaker: 'Caller',
        speakerJp: '電話の方',
        japanese: 'もしもし、アメリカ大使館ですか。緊急の相談があります。',
        romaji: 'Moshimoshi, Amerika taishikan desu ka. Kinkyū no sōdan ga arimasu.',
        english: 'Hello, is this the American Embassy? I have an urgent matter to discuss.',
      },
      {
        speaker: 'Staff',
        speakerJp: '大使館職員',
        japanese: 'はい、アメリカ大使館です。どのようなご用件でしょうか。',
        romaji: 'Hai, Amerika taishikan desu. Dono yō na goyōken deshō ka.',
        english: 'Yes, this is the American Embassy. How may I help you?',
      },
      {
        speaker: 'Caller',
        speakerJp: '電話の方',
        japanese: 'パスポートを盗まれてしまいました。再発行は可能ですか。',
        romaji: 'Pasupōto o nusumarete shimaimashita. Saihakkō wa kanō desu ka.',
        english: 'My passport was stolen. Is it possible to get a reissue?',
      },
      {
        speaker: 'Staff',
        speakerJp: '大使館職員',
        japanese: 'はい、可能です。警察の盗難届のコピーをお持ちください。',
        romaji: 'Hai, kanō desu. Keisatsu no tōnan todoke no kopī o omochi kudasai.',
        english: 'Yes, it is possible. Please bring a copy of the police theft report.',
      },
      {
        speaker: 'Caller',
        speakerJp: '電話の方',
        japanese: 'わかりました。明日の午前中に伺ってもよろしいでしょうか。',
        romaji: 'Wakarimashita. Ashita no gozenchū ni ukagatte mo yoroshii deshō ka.',
        english: 'Understood. Would it be all right if I visit tomorrow morning?',
      },
    ],
    vocabulary: [
      { japanese: '大使館', romaji: 'taishikan', english: 'embassy', partOfSpeech: 'noun' },
      { japanese: '緊急', romaji: 'kinkyū', english: 'urgent / emergency', partOfSpeech: 'na-adjective' },
      { japanese: '再発行', romaji: 'saihakkō', english: 'reissue', partOfSpeech: 'noun' },
      { japanese: '可能', romaji: 'kanō', english: 'possible', partOfSpeech: 'na-adjective' },
      { japanese: '伺う', romaji: 'ukagau', english: 'to visit (humble)', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '～てもよろしいでしょうか (te mo yoroshii deshō ka) — very polite permission',
        content: 'The most polite way to ask for permission. More formal than てもいいですか.',
        example: {
          japanese: 'ここに座ってもよろしいでしょうか。',
          romaji: 'Koko ni suwatte mo yoroshii deshō ka.',
          english: 'Would it be all right if I sit here?',
        },
      },
      {
        title: '伺う (ukagau) — humble "to visit / to ask"',
        content: 'A humble verb used when visiting or asking someone of higher status. It replaces 行く or 聞く in formal settings.',
        example: {
          japanese: '明日伺います。',
          romaji: 'Ashita ukagaimasu.',
          english: 'I will visit tomorrow. (humble)',
        },
      },
    ],
  },

  // ============================================================
  // TOPIC 20: Travel & Sightseeing — Lessons
  // ============================================================

  // Lesson 20-01: At the Airport
  {
    id: 'travel-01',
    topicId: 'travel',
    title: 'At the Airport',
    titleJp: '空港で',
    description: 'Navigate the airport upon arrival in Japan.',
    order: 1,
    dialogue: [
      {
        speaker: 'Announcement',
        speakerJp: 'アナウンス',
        japanese: '成田空港へようこそ。到着ゲートはBターミナルです。',
        romaji: 'Narita kūkō e yōkoso. Tōchaku gēto wa B tāminaru desu.',
        english: 'Welcome to Narita Airport. The arrival gate is Terminal B.',
      },
      {
        speaker: 'Traveler',
        speakerJp: '旅行者',
        japanese: 'すみません、荷物の受取所はどこですか。',
        romaji: 'Sumimasen, nimotsu no uketorijo wa doko desu ka.',
        english: 'Excuse me, where is the baggage claim?',
      },
      {
        speaker: 'Staff',
        speakerJp: '空港職員',
        japanese: 'この通路をまっすぐ行って、右に曲がってください。',
        romaji: 'Kono tsūro o massugu itte, migi ni magatte kudasai.',
        english: 'Go straight along this corridor and turn right.',
      },
      {
        speaker: 'Traveler',
        speakerJp: '旅行者',
        japanese: 'ありがとうございます。両替所もその近くにありますか。',
        romaji: 'Arigatō gozaimasu. Ryōgaejo mo sono chikaku ni arimasu ka.',
        english: 'Thank you. Is the currency exchange also near there?',
      },
      {
        speaker: 'Staff',
        speakerJp: '空港職員',
        japanese: 'はい、荷物受取所を出た先にあります。',
        romaji: 'Hai, nimotsu uketorijo o deta saki ni arimasu.',
        english: 'Yes, it is just past the baggage claim exit.',
      },
    ],
    vocabulary: [
      { japanese: '空港', romaji: 'kūkō', english: 'airport', partOfSpeech: 'noun' },
      { japanese: '到着', romaji: 'tōchaku', english: 'arrival', partOfSpeech: 'noun' },
      { japanese: '荷物', romaji: 'nimotsu', english: 'luggage / baggage', partOfSpeech: 'noun' },
      { japanese: '両替所', romaji: 'ryōgaejo', english: 'currency exchange', partOfSpeech: 'noun' },
      { japanese: '通路', romaji: 'tsūro', english: 'corridor / passage', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～を出た先に (o deta saki ni) — "just past / beyond ~"',
        content: 'Describes a location just after passing through something. 出た先 means "the area after exiting."',
        example: {
          japanese: '改札を出た先にあります。',
          romaji: 'Kaisatsu o deta saki ni arimasu.',
          english: 'It is just past the ticket gate.',
        },
      },
      {
        title: '～へようこそ (e yōkoso) — "welcome to ~"',
        content: 'A standard greeting phrase meaning "welcome to (a place)." Used in announcements and hospitality.',
        example: {
          japanese: '日本へようこそ。',
          romaji: 'Nihon e yōkoso.',
          english: 'Welcome to Japan.',
        },
      },
    ],
  },

  // Lesson 20-02: Immigration and Customs
  {
    id: 'travel-02',
    topicId: 'travel',
    title: 'Immigration and Customs',
    titleJp: '入国審査と税関',
    description: 'Go through immigration and customs at the airport.',
    order: 2,
    dialogue: [
      {
        speaker: 'Officer',
        speakerJp: '審査官',
        japanese: 'パスポートと入国カードを見せてください。',
        romaji: 'Pasupōto to nyūkoku kādo o misete kudasai.',
        english: 'Please show your passport and arrival card.',
      },
      {
        speaker: 'Traveler',
        speakerJp: '旅行者',
        japanese: 'はい、こちらです。',
        romaji: 'Hai, kochira desu.',
        english: 'Yes, here you are.',
      },
      {
        speaker: 'Officer',
        speakerJp: '審査官',
        japanese: '滞在の目的は何ですか。何日間滞在しますか。',
        romaji: 'Taizai no mokuteki wa nan desu ka. Nannichikan taizai shimasu ka.',
        english: 'What is the purpose of your stay? How many days will you stay?',
      },
      {
        speaker: 'Traveler',
        speakerJp: '旅行者',
        japanese: '観光です。十日間滞在する予定です。',
        romaji: 'Kankō desu. Tōkakan taizai suru yotei desu.',
        english: 'Sightseeing. I plan to stay for ten days.',
      },
      {
        speaker: 'Officer',
        speakerJp: '審査官',
        japanese: 'わかりました。申告するものはありますか。',
        romaji: 'Wakarimashita. Shinkoku suru mono wa arimasu ka.',
        english: 'Understood. Do you have anything to declare?',
      },
    ],
    vocabulary: [
      { japanese: '入国', romaji: 'nyūkoku', english: 'entry (into a country)', partOfSpeech: 'noun' },
      { japanese: '滞在', romaji: 'taizai', english: 'stay', partOfSpeech: 'noun' },
      { japanese: '目的', romaji: 'mokuteki', english: 'purpose', partOfSpeech: 'noun' },
      { japanese: '観光', romaji: 'kankō', english: 'sightseeing / tourism', partOfSpeech: 'noun' },
      { japanese: '申告', romaji: 'shinkoku', english: 'declaration (customs)', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～する予定です (suru yotei desu) — "I plan to ~"',
        content: 'Expresses a plan or schedule. 予定 means "plan" and is placed after the dictionary form of a verb.',
        example: {
          japanese: '来週出発する予定です。',
          romaji: 'Raishū shuppatsu suru yotei desu.',
          english: 'I plan to depart next week.',
        },
      },
      {
        title: '～間 (kan) — duration counter',
        content: 'Added after a time counter to indicate duration. 十日間 means "for ten days." 三時間 means "for three hours."',
        example: {
          japanese: '二週間日本にいます。',
          romaji: 'Nishūkan Nihon ni imasu.',
          english: 'I will be in Japan for two weeks.',
        },
      },
    ],
  },

  // Lesson 20-03: Booking a Tour
  {
    id: 'travel-03',
    topicId: 'travel',
    title: 'Booking a Tour',
    titleJp: 'ツアーの予約',
    description: 'Book a sightseeing tour.',
    order: 3,
    dialogue: [
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: '京都の日帰りツアーに参加したいのですが。',
        romaji: 'Kyōto no higaeri tsuā ni sanka shitai no desu ga.',
        english: 'I would like to join a day trip tour to Kyoto.',
      },
      {
        speaker: 'Agent',
        speakerJp: '旅行代理店',
        japanese: '明後日のツアーに空きがありますよ。人気のコースです。',
        romaji: 'Asatte no tsuā ni aki ga arimasu yo. Ninki no kōsu desu.',
        english: 'There is availability for the tour the day after tomorrow. It is a popular course.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'どんな場所を回りますか。',
        romaji: 'Donna basho o mawarimasu ka.',
        english: 'What places does it visit?',
      },
      {
        speaker: 'Agent',
        speakerJp: '旅行代理店',
        japanese: '金閣寺、伏見稲荷、嵐山を回ります。昼食付きです。',
        romaji: 'Kinkakuji, Fushimi Inari, Arashiyama o mawarimasu. Chūshoku tsuki desu.',
        english: 'It visits Kinkakuji, Fushimi Inari, and Arashiyama. Lunch is included.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'いいですね。二名で予約をお願いします。',
        romaji: 'Ii desu ne. Nimei de yoyaku o onegai shimasu.',
        english: 'That sounds great. I would like to reserve for two people.',
      },
    ],
    vocabulary: [
      { japanese: '日帰り', romaji: 'higaeri', english: 'day trip', partOfSpeech: 'noun' },
      { japanese: '参加', romaji: 'sanka', english: 'participation', partOfSpeech: 'noun' },
      { japanese: '空き', romaji: 'aki', english: 'availability / vacancy', partOfSpeech: 'noun' },
      { japanese: '回る', romaji: 'mawaru', english: 'to go around / visit', partOfSpeech: 'verb' },
      { japanese: '付き', romaji: 'tsuki', english: 'included / with', partOfSpeech: 'suffix' },
    ],
    grammarNotes: [
      {
        title: '～付き (tsuki) — "with ~ included"',
        content: 'Added to a noun to mean "included" or "comes with." 昼食付き means "lunch included."',
        example: {
          japanese: '朝食付きのホテルを探しています。',
          romaji: 'Chōshoku tsuki no hoteru o sagashite imasu.',
          english: 'I am looking for a hotel with breakfast included.',
        },
      },
      {
        title: '～名 (mei) — counter for people (formal)',
        content: 'A formal counter for people. 二名 means "two people." Used in reservations and formal contexts.',
        example: {
          japanese: '三名で予約をお願いします。',
          romaji: 'Sanmei de yoyaku o onegai shimasu.',
          english: 'A reservation for three people, please.',
        },
      },
    ],
  },

  // Lesson 20-04: Visiting a Temple/Shrine
  {
    id: 'travel-04',
    topicId: 'travel',
    title: 'Visiting a Temple/Shrine',
    titleJp: 'お寺・神社を訪ねる',
    description: 'Visit a temple or shrine and learn proper etiquette.',
    order: 4,
    dialogue: [
      {
        speaker: 'Guide',
        speakerJp: 'ガイド',
        japanese: 'こちらが有名な浅草寺です。まず、手水舎で手を清めましょう。',
        romaji: 'Kochira ga yūmei na Sensōji desu. Mazu, chōzuya de te o kiyomemashō.',
        english: "This is the famous Sensoji Temple. First, let's purify our hands at the water basin.",
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'どうやって清めますか。作法を教えてください。',
        romaji: 'Dō yatte kiyomemasu ka. Sahō o oshiete kudasai.',
        english: 'How do I purify? Please teach me the etiquette.',
      },
      {
        speaker: 'Guide',
        speakerJp: 'ガイド',
        japanese: '右手でひしゃくを持って、左手に水をかけます。次に手を替えます。',
        romaji: 'Migite de hishaku o motte, hidarite ni mizu o kakemasu. Tsugi ni te o kaemasu.',
        english: 'Hold the ladle in your right hand and pour water on your left hand. Then switch.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'お参りの仕方も教えてもらえますか。',
        romaji: 'Omairi no shikata mo oshiete moraemasu ka.',
        english: 'Could you also teach me how to pray?',
      },
      {
        speaker: 'Guide',
        speakerJp: 'ガイド',
        japanese: 'お賽銭を入れて、二回お辞儀をして、二回拍手をして、もう一回お辞儀をします。',
        romaji: 'Osaisen o irete, nikai ojigi o shite, nikai hakushu o shite, mō ikkai ojigi o shimasu.',
        english: 'Put in an offering, bow twice, clap twice, and bow once more.',
      },
    ],
    vocabulary: [
      { japanese: 'お寺', romaji: 'otera', english: 'temple (Buddhist)', partOfSpeech: 'noun' },
      { japanese: '神社', romaji: 'jinja', english: 'shrine (Shinto)', partOfSpeech: 'noun' },
      { japanese: '手水舎', romaji: 'chōzuya', english: 'purification basin', partOfSpeech: 'noun' },
      { japanese: 'お賽銭', romaji: 'osaisen', english: 'monetary offering', partOfSpeech: 'noun' },
      { japanese: '作法', romaji: 'sahō', english: 'etiquette / manners', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～の仕方 (no shikata) — "how to do ~"',
        content: 'Attached to the noun form of an action to mean "the way of doing." お参りの仕方 means "how to pray."',
        example: {
          japanese: '箸の使い方を教えてください。',
          romaji: 'Hashi no tsukaikata o oshiete kudasai.',
          english: 'Please teach me how to use chopsticks.',
        },
      },
      {
        title: '～てもらえますか (te moraemasu ka) — "could you ~ for me?"',
        content: 'A polite way to ask someone to do something for your benefit. Less formal than いただけますか.',
        example: {
          japanese: '説明してもらえますか。',
          romaji: 'Setsumei shite moraemasu ka.',
          english: 'Could you explain it for me?',
        },
      },
    ],
  },

  // Lesson 20-05: Taking Photos
  {
    id: 'travel-05',
    topicId: 'travel',
    title: 'Taking Photos',
    titleJp: '写真を撮る',
    description: 'Ask to take photos and request help with photos.',
    order: 5,
    dialogue: [
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'すみません、写真を撮っていただけますか。',
        romaji: 'Sumimasen, shashin o totte itadakemasu ka.',
        english: 'Excuse me, could you take a photo for me?',
      },
      {
        speaker: 'Local',
        speakerJp: '地元の人',
        japanese: 'もちろんです。はい、チーズ。もう一枚撮りましょうか。',
        romaji: 'Mochiron desu. Hai, chīzu. Mō ichimai torimashō ka.',
        english: "Of course. Okay, cheese. Shall I take one more?",
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'お願いします。ここで写真を撮ってもいいですか。',
        romaji: 'Onegai shimasu. Koko de shashin o totte mo ii desu ka.',
        english: 'Please. Is it okay to take photos here?',
      },
      {
        speaker: 'Local',
        speakerJp: '地元の人',
        japanese: 'ここは大丈夫ですよ。でも、お寺の中は撮影禁止のところもあります。',
        romaji: 'Koko wa daijōbu desu yo. Demo, otera no naka wa satsuei kinshi no tokoro mo arimasu.',
        english: 'Here is fine. But some places inside temples are photography prohibited.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'わかりました。気をつけます。素敵な景色ですね。',
        romaji: 'Wakarimashita. Ki o tsukemasu. Suteki na keshiki desu ne.',
        english: 'Understood. I will be careful. What a lovely view.',
      },
    ],
    vocabulary: [
      { japanese: '写真', romaji: 'shashin', english: 'photo / photograph', partOfSpeech: 'noun' },
      { japanese: '一枚', romaji: 'ichimai', english: 'one (flat object)', partOfSpeech: 'counter' },
      { japanese: '撮影禁止', romaji: 'satsuei kinshi', english: 'photography prohibited', partOfSpeech: 'noun' },
      { japanese: '景色', romaji: 'keshiki', english: 'scenery / view', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～禁止 (kinshi) — "prohibited / forbidden"',
        content: 'Added to a noun to indicate that action is not allowed. 撮影禁止 means "no photography."',
        example: {
          japanese: 'ここは駐車禁止です。',
          romaji: 'Koko wa chūsha kinshi desu.',
          english: 'Parking is prohibited here.',
        },
      },
      {
        title: 'もう一枚 (mō ichimai) — "one more (photo)"',
        content: 'もう means "one more / additional" and 一枚 is the counter for flat objects like photos.',
        example: {
          japanese: 'もう一杯ください。',
          romaji: 'Mō ippai kudasai.',
          english: 'One more cup, please.',
        },
      },
    ],
  },

  // Lesson 20-06: Souvenir Shopping
  {
    id: 'travel-06',
    topicId: 'travel',
    title: 'Souvenir Shopping',
    titleJp: 'お土産を買う',
    description: 'Buy souvenirs for friends and family.',
    order: 6,
    dialogue: [
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'お土産を探しています。日本らしいものはありますか。',
        romaji: 'Omiyage o sagashite imasu. Nihon rashii mono wa arimasu ka.',
        english: 'I am looking for souvenirs. Do you have something uniquely Japanese?',
      },
      {
        speaker: 'Shopkeeper',
        speakerJp: '店員',
        japanese: 'こちらの手ぬぐいや扇子はいかがですか。とても人気がありますよ。',
        romaji: 'Kochira no tenugui ya sensu wa ikaga desu ka. Totemo ninki ga arimasu yo.',
        english: 'How about these hand towels or folding fans? They are very popular.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'きれいですね。これは何に使いますか。',
        romaji: 'Kirei desu ne. Kore wa nani ni tsukaimasu ka.',
        english: 'They are beautiful. What is this used for?',
      },
      {
        speaker: 'Shopkeeper',
        speakerJp: '店員',
        japanese: '手ぬぐいはハンカチや飾りとして使えます。',
        romaji: 'Tenugui wa hankachi ya kazari to shite tsukaemasu.',
        english: 'A tenugui can be used as a handkerchief or decoration.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'では、五枚ください。ギフト用に包んでいただけますか。',
        romaji: 'Dewa, gomai kudasai. Gifuto yō ni tsutsunde itadakemasu ka.',
        english: 'Then, five please. Could you wrap them as gifts?',
      },
    ],
    vocabulary: [
      { japanese: 'お土産', romaji: 'omiyage', english: 'souvenir / gift', partOfSpeech: 'noun' },
      { japanese: '手ぬぐい', romaji: 'tenugui', english: 'Japanese hand towel', partOfSpeech: 'noun' },
      { japanese: '扇子', romaji: 'sensu', english: 'folding fan', partOfSpeech: 'noun' },
      { japanese: '飾り', romaji: 'kazari', english: 'decoration', partOfSpeech: 'noun' },
      { japanese: '包む', romaji: 'tsutsumu', english: 'to wrap', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '～らしい (rashii) — "typical of / -like"',
        content: 'Added to a noun to mean "characteristic of" or "befitting." 日本らしい means "typically Japanese."',
        example: {
          japanese: '春らしい天気ですね。',
          romaji: 'Haru rashii tenki desu ne.',
          english: 'It is spring-like weather.',
        },
      },
      {
        title: '～として (to shite) — "as ~"',
        content: 'Indicates the role or function of something. 飾りとして means "as decoration."',
        example: {
          japanese: '教師として働いています。',
          romaji: 'Kyōshi to shite hataraite imasu.',
          english: 'I work as a teacher.',
        },
      },
    ],
  },

  // Lesson 20-07: Hot Spring (Onsen)
  {
    id: 'travel-07',
    topicId: 'travel',
    title: 'Hot Spring (Onsen)',
    titleJp: '温泉',
    description: 'Enjoy a Japanese hot spring and learn the etiquette.',
    order: 7,
    dialogue: [
      {
        speaker: 'Staff',
        speakerJp: '旅館の方',
        japanese: '温泉へようこそ。初めてですか。',
        romaji: 'Onsen e yōkoso. Hajimete desu ka.',
        english: 'Welcome to the hot spring. Is it your first time?',
      },
      {
        speaker: 'Guest',
        speakerJp: 'ゲスト',
        japanese: 'はい、初めてです。入り方を教えていただけますか。',
        romaji: 'Hai, hajimete desu. Hairikata o oshiete itadakemasu ka.',
        english: 'Yes, it is my first time. Could you teach me how to enter?',
      },
      {
        speaker: 'Staff',
        speakerJp: '旅館の方',
        japanese: 'まず、体を洗ってから湯船に入ります。タオルはお湯に入れないでください。',
        romaji: 'Mazu, karada o aratte kara yubune ni hairimasu. Taoru wa oyu ni irenaide kudasai.',
        english: 'First, wash your body, then enter the bath. Please do not put your towel in the water.',
      },
      {
        speaker: 'Guest',
        speakerJp: 'ゲスト',
        japanese: 'わかりました。露天風呂もありますか。',
        romaji: 'Wakarimashita. Rotenburo mo arimasu ka.',
        english: 'Understood. Is there an outdoor bath as well?',
      },
      {
        speaker: 'Staff',
        speakerJp: '旅館の方',
        japanese: 'はい、奥にございます。景色がとてもきれいですよ。',
        romaji: 'Hai, oku ni gozaimasu. Keshiki ga totemo kirei desu yo.',
        english: 'Yes, it is in the back. The scenery is very beautiful.',
      },
    ],
    vocabulary: [
      { japanese: '温泉', romaji: 'onsen', english: 'hot spring', partOfSpeech: 'noun' },
      { japanese: '湯船', romaji: 'yubune', english: 'bathtub / hot spring pool', partOfSpeech: 'noun' },
      { japanese: '露天風呂', romaji: 'rotenburo', english: 'outdoor bath', partOfSpeech: 'noun' },
      { japanese: '旅館', romaji: 'ryokan', english: 'Japanese inn', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '入り方 (hairikata) — "the way to enter"',
        content: 'The verb stem + 方 means "how to / the way of doing." 入り方 means "the way to enter."',
        example: {
          japanese: '食べ方を教えてください。',
          romaji: 'Tabekata o oshiete kudasai.',
          english: 'Please teach me how to eat it.',
        },
      },
      {
        title: '奥に (oku ni) — "in the back / deeper inside"',
        content: '奥 means "the interior / the back." Used to describe something further inside a space.',
        example: {
          japanese: '奥の部屋に案内します。',
          romaji: 'Oku no heya ni annai shimasu.',
          english: 'I will guide you to the room in the back.',
        },
      },
    ],
  },

  // Lesson 20-08: Local Festivals
  {
    id: 'travel-08',
    topicId: 'travel',
    title: 'Local Festivals',
    titleJp: 'お祭り',
    description: 'Experience a Japanese festival and its traditions.',
    order: 8,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友人',
        japanese: '今夜は夏祭りがありますよ。一緒に行きましょう。',
        romaji: 'Konya wa natsumatsuri ga arimasu yo. Issho ni ikimashō.',
        english: "There is a summer festival tonight. Let's go together.",
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'わあ、楽しそうですね。浴衣を着てもいいですか。',
        romaji: 'Waa, tanoshisō desu ne. Yukata o kite mo ii desu ka.',
        english: 'Wow, that sounds fun. Can I wear a yukata?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友人',
        japanese: 'もちろんです。私のを貸しますよ。盆踊りも見られますよ。',
        romaji: 'Mochiron desu. Watashi no o kashimasu yo. Bon odori mo miraremasu yo.',
        english: 'Of course. I will lend you mine. You can also see bon odori dance.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: '花火も上がりますか。',
        romaji: 'Hanabi mo agarimasu ka.',
        english: 'Will there be fireworks too?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友人',
        japanese: 'はい、八時から花火大会が始まります。とても賑やかですよ。',
        romaji: 'Hai, hachiji kara hanabi taikai ga hajimarimasu. Totemo nigiyaka desu yo.',
        english: 'Yes, the fireworks show starts at 8. It is very lively.',
      },
    ],
    vocabulary: [
      { japanese: '夏祭り', romaji: 'natsumatsuri', english: 'summer festival', partOfSpeech: 'noun' },
      { japanese: '浴衣', romaji: 'yukata', english: 'yukata (summer kimono)', partOfSpeech: 'noun' },
      { japanese: '盆踊り', romaji: 'bon odori', english: 'Bon dance', partOfSpeech: 'noun' },
      { japanese: '花火', romaji: 'hanabi', english: 'fireworks', partOfSpeech: 'noun' },
      { japanese: '賑やか', romaji: 'nigiyaka', english: 'lively / bustling', partOfSpeech: 'na-adjective' },
    ],
    grammarNotes: [
      {
        title: '私のを (watashi no o) — omitting the noun',
        content: 'When the noun is understood from context, it can be dropped. 私のを貸します means "I will lend (you) mine."',
        example: {
          japanese: '赤いのをください。',
          romaji: 'Akai no o kudasai.',
          english: 'Please give me the red one.',
        },
      },
      {
        title: '～も見られます (mo miraremasu) — "you can also see"',
        content: 'The potential form of 見る (to see) combined with も (also). 見られます means "can see."',
        example: {
          japanese: '富士山も見られます。',
          romaji: 'Fujisan mo miraremasu.',
          english: 'You can also see Mt. Fuji.',
        },
      },
    ],
  },

  // Lesson 20-09: Getting a Guide
  {
    id: 'travel-09',
    topicId: 'travel',
    title: 'Getting a Guide',
    titleJp: 'ガイドを頼む',
    description: 'Hire and interact with a local guide.',
    order: 9,
    dialogue: [
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: '英語ができるガイドさんをお願いしたいのですが。',
        romaji: 'Eigo ga dekiru gaido-san o onegai shitai no desu ga.',
        english: 'I would like to request a guide who speaks English.',
      },
      {
        speaker: 'Agency',
        speakerJp: '案内所',
        japanese: 'はい、半日コースと一日コースがあります。',
        romaji: 'Hai, hannichi kōsu to ichinichi kōsu ga arimasu.',
        english: 'Yes, we have a half-day course and a full-day course.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: '一日コースでお願いします。行きたい場所を相談してもいいですか。',
        romaji: 'Ichinichi kōsu de onegai shimasu. Ikitai basho o sōdan shite mo ii desu ka.',
        english: 'The full-day course, please. Can I discuss the places I want to visit?',
      },
      {
        speaker: 'Agency',
        speakerJp: '案内所',
        japanese: 'もちろんです。ガイドが当日の朝にホテルまでお迎えに上がります。',
        romaji: 'Mochiron desu. Gaido ga tōjitsu no asa ni hoteru made omukae ni agarimasu.',
        english: 'Of course. The guide will come to pick you up at the hotel on the morning of that day.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'ありがとうございます。とても楽しみにしています。',
        romaji: 'Arigatō gozaimasu. Totemo tanoshimi ni shite imasu.',
        english: 'Thank you. I am very much looking forward to it.',
      },
    ],
    vocabulary: [
      { japanese: 'ガイド', romaji: 'gaido', english: 'guide', partOfSpeech: 'noun' },
      { japanese: '半日', romaji: 'hannichi', english: 'half a day', partOfSpeech: 'noun' },
      { japanese: '一日', romaji: 'ichinichi', english: 'one full day', partOfSpeech: 'noun' },
      { japanese: '当日', romaji: 'tōjitsu', english: 'the day (in question)', partOfSpeech: 'noun' },
      { japanese: 'お迎え', romaji: 'omukae', english: 'picking up (polite)', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '～ができる (ga dekiru) — "can do / is able to"',
        content: 'Indicates ability or skill. 英語ができる means "can speak English" or "is able to do English."',
        example: {
          japanese: '料理ができる人を探しています。',
          romaji: 'Ryōri ga dekiru hito o sagashite imasu.',
          english: 'I am looking for someone who can cook.',
        },
      },
      {
        title: 'お迎えに上がります (omukae ni agarimasu) — humble "to come pick up"',
        content: 'A humble expression meaning "to come to pick you up." 上がる is the humble form of 行く in this context.',
        example: {
          japanese: '三時にお迎えに上がります。',
          romaji: 'Sanji ni omukae ni agarimasu.',
          english: 'I will come to pick you up at 3 o\'clock.',
        },
      },
    ],
  },

  // Lesson 20-10: Saying Goodbye / Going Home
  {
    id: 'travel-10',
    topicId: 'travel',
    title: 'Saying Goodbye / Going Home',
    titleJp: 'お別れ・帰国',
    description: 'Say goodbye and prepare to return home.',
    order: 10,
    dialogue: [
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: '明日帰国します。本当に楽しい旅でした。',
        romaji: 'Ashita kikoku shimasu. Hontō ni tanoshii tabi deshita.',
        english: 'I am going home tomorrow. It was a truly enjoyable trip.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友人',
        japanese: 'もう帰るんですか。寂しくなりますね。',
        romaji: 'Mō kaeru n desu ka. Sabishiku narimasu ne.',
        english: "You're leaving already? I will miss you.",
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: '私もです。いろいろとお世話になりました。忘れられない思い出ができました。',
        romaji: 'Watashi mo desu. Iroiro to osewa ni narimashita. Wasurerarenai omoide ga dekimashita.',
        english: 'Me too. Thank you for everything. I made unforgettable memories.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友人',
        japanese: 'また日本に来てくださいね。いつでも歓迎しますよ。',
        romaji: 'Mata Nihon ni kite kudasai ne. Itsudemo kangei shimasu yo.',
        english: 'Please come to Japan again. You are welcome anytime.',
      },
      {
        speaker: 'Tourist',
        speakerJp: '観光客',
        japanese: 'ありがとうございます。必ずまた来ます。お元気で。',
        romaji: 'Arigatō gozaimasu. Kanarazu mata kimasu. Ogenki de.',
        english: 'Thank you. I will definitely come again. Take care.',
      },
    ],
    vocabulary: [
      { japanese: '帰国', romaji: 'kikoku', english: 'returning to one\'s country', partOfSpeech: 'noun' },
      { japanese: '寂しい', romaji: 'sabishii', english: 'lonely / miss (someone)', partOfSpeech: 'i-adjective' },
      { japanese: '思い出', romaji: 'omoide', english: 'memories', partOfSpeech: 'noun' },
      { japanese: '歓迎', romaji: 'kangei', english: 'welcome', partOfSpeech: 'noun' },
      { japanese: 'お元気で', romaji: 'ogenki de', english: 'take care (farewell)', partOfSpeech: 'expression' },
    ],
    grammarNotes: [
      {
        title: '忘れられない (wasurerarenai) — "unforgettable"',
        content: 'The negative potential form of 忘れる (to forget). Literally "cannot forget," used to mean "unforgettable."',
        example: {
          japanese: '忘れられない経験をしました。',
          romaji: 'Wasurerarenai keiken o shimashita.',
          english: 'I had an unforgettable experience.',
        },
      },
      {
        title: '必ず (kanarazu) — "definitely / without fail"',
        content: 'An adverb expressing strong determination or certainty about a future action.',
        example: {
          japanese: '必ず連絡します。',
          romaji: 'Kanarazu renraku shimasu.',
          english: 'I will definitely contact you.',
        },
      },
    ],
  },
];
