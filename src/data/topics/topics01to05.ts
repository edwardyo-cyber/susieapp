import { Topic, Lesson } from '../../types';

// ============================================================
// TOPICS 1-5: Complete lesson data
// ============================================================

export const topics01to05: Topic[] = [
  {
    id: 'greetings',
    title: 'Greetings & Self-Introduction',
    titleJp: '挨拶と自己紹介',
    description: 'Learn how to greet people and introduce yourself in Japanese',
    icon: '🙇',
    lessonIds: [
      'greetings-01',
      'greetings-02',
      'greetings-03',
      'greetings-04',
      'greetings-05',
      'greetings-06',
      'greetings-07',
      'greetings-08',
      'greetings-09',
      'greetings-10',
    ],
  },
  {
    id: 'daily-routines',
    title: 'Morning & Daily Routines',
    titleJp: '朝の日課',
    description: 'Talk about your daily schedule and morning habits',
    icon: '🌅',
    lessonIds: [
      'daily-routines-01',
      'daily-routines-02',
      'daily-routines-03',
      'daily-routines-04',
      'daily-routines-05',
      'daily-routines-06',
      'daily-routines-07',
      'daily-routines-08',
      'daily-routines-09',
      'daily-routines-10',
    ],
  },
  {
    id: 'restaurant',
    title: 'At a Restaurant',
    titleJp: 'レストランで',
    description: 'Order food, ask about the menu, and dine out confidently',
    icon: '🍽️',
    lessonIds: [
      'restaurant-01',
      'restaurant-02',
      'restaurant-03',
      'restaurant-04',
      'restaurant-05',
      'restaurant-06',
      'restaurant-07',
      'restaurant-08',
      'restaurant-09',
      'restaurant-10',
    ],
  },
  {
    id: 'convenience-store',
    title: 'Shopping - Convenience Store',
    titleJp: 'コンビニで買い物',
    description: 'Navigate a Japanese convenience store like a local',
    icon: '🏪',
    lessonIds: [
      'convenience-store-01',
      'convenience-store-02',
      'convenience-store-03',
      'convenience-store-04',
      'convenience-store-05',
      'convenience-store-06',
      'convenience-store-07',
      'convenience-store-08',
      'convenience-store-09',
      'convenience-store-10',
    ],
  },
  {
    id: 'clothing-store',
    title: 'Shopping - Clothing Store',
    titleJp: '服を買う',
    description: 'Shop for clothes, ask about sizes, and find the perfect outfit',
    icon: '👕',
    lessonIds: [
      'clothing-store-01',
      'clothing-store-02',
      'clothing-store-03',
      'clothing-store-04',
      'clothing-store-05',
      'clothing-store-06',
      'clothing-store-07',
      'clothing-store-08',
      'clothing-store-09',
      'clothing-store-10',
    ],
  },
];

// ============================================================
// TOPIC 1: GREETINGS & SELF-INTRODUCTION (greetings)
// ============================================================

const greetingsLessons: Lesson[] = [
  // --- Lesson 1: Meeting someone new ---
  {
    id: 'greetings-01',
    topicId: 'greetings',
    title: 'Meeting Someone New',
    titleJp: '新しい人に会う',
    description: 'Learn the essential first-meeting phrases in Japanese',
    order: 1,
    dialogue: [
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: 'はじめまして。田中です。',
        romaji: 'Hajimemashite. Tanaka desu.',
        english: 'Nice to meet you. I\'m Tanaka.',
        casualJapanese: 'はじめまして。田中だよ。',
        casualRomaji: 'Hajimemashite. Tanaka da yo.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はじめまして。マイクです。',
        romaji: 'Hajimemashite. Maiku desu.',
        english: 'Nice to meet you. I\'m Mike.',
        casualJapanese: 'はじめまして。マイクだよ。',
        casualRomaji: 'Hajimemashite. Maiku da yo.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: 'どうぞよろしくお願いします。',
        romaji: 'Douzo yoroshiku onegai shimasu.',
        english: 'Pleased to meet you.',
        casualJapanese: 'よろしくね。',
        casualRomaji: 'Yoroshiku ne.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'こちらこそ、よろしくお願いします。',
        romaji: 'Kochira koso, yoroshiku onegai shimasu.',
        english: 'Likewise, pleased to meet you.',
        casualJapanese: 'こちらこそ、よろしく。',
        casualRomaji: 'Kochira koso, yoroshiku.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: 'マイクさん、お会いできてうれしいです。',
        romaji: 'Maiku-san, oai dekite ureshii desu.',
        english: 'Mike, I\'m glad to meet you.',
        casualJapanese: 'マイク、会えてうれしいよ。',
        casualRomaji: 'Maiku, aete ureshii yo.',
      },
    ],
    vocabulary: [
      { japanese: 'はじめまして', romaji: 'hajimemashite', english: 'Nice to meet you (first time)', partOfSpeech: 'phrase' },
      { japanese: 'よろしくお願いします', romaji: 'yoroshiku onegai shimasu', english: 'Pleased to meet you / Please treat me well', partOfSpeech: 'phrase' },
      { japanese: 'こちらこそ', romaji: 'kochira koso', english: 'Likewise / Same here', partOfSpeech: 'phrase' },
      { japanese: 'うれしい', romaji: 'ureshii', english: 'Happy / glad', partOfSpeech: 'i-adjective' },
      { japanese: 'お会いできて', romaji: 'oai dekite', english: 'To be able to meet (polite)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜です (desu) — The Polite Copula',
        content: 'です is placed at the end of a sentence to mean "am / is / are." It makes your speech polite. [Name] です means "I am [Name]."',
        example: { japanese: '田中です。', romaji: 'Tanaka desu.', english: 'I am Tanaka.' },
      },
      {
        title: 'どうぞよろしくお願いします — Full Formal Greeting',
        content: 'This is the most polite version of "pleased to meet you." どうぞ adds extra politeness. In casual settings, people shorten it to よろしく.',
        example: { japanese: 'どうぞよろしくお願いします。', romaji: 'Douzo yoroshiku onegai shimasu.', english: 'I look forward to your kind support.' },
      },
    ],
  },

  // --- Lesson 2: Morning greetings ---
  {
    id: 'greetings-02',
    topicId: 'greetings',
    title: 'Morning Greetings',
    titleJp: '朝の挨拶',
    description: 'Greet colleagues and neighbors in the morning',
    order: 2,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'おはようございます。',
        romaji: 'Ohayou gozaimasu.',
        english: 'Good morning.',
      },
      {
        speaker: 'Suzuki',
        speakerJp: '鈴木',
        japanese: 'おはようございます。今日はいい天気ですね。',
        romaji: 'Ohayou gozaimasu. Kyou wa ii tenki desu ne.',
        english: 'Good morning. Nice weather today, isn\'t it?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そうですね。気持ちがいいですね。',
        romaji: 'Sou desu ne. Kimochi ga ii desu ne.',
        english: 'Yes, it is. It feels great, doesn\'t it?',
      },
      {
        speaker: 'Suzuki',
        speakerJp: '鈴木',
        japanese: 'お元気ですか？',
        romaji: 'Ogenki desu ka?',
        english: 'How are you?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、おかげさまで元気です。鈴木さんは？',
        romaji: 'Hai, okagesamade genki desu. Suzuki-san wa?',
        english: 'Yes, I\'m doing well, thank you. And you, Suzuki?',
      },
    ],
    vocabulary: [
      { japanese: 'おはようございます', romaji: 'ohayou gozaimasu', english: 'Good morning (polite)', partOfSpeech: 'phrase' },
      { japanese: '天気', romaji: 'tenki', english: 'Weather', partOfSpeech: 'noun' },
      { japanese: '気持ちがいい', romaji: 'kimochi ga ii', english: 'Feels good / pleasant', partOfSpeech: 'phrase' },
      { japanese: '元気', romaji: 'genki', english: 'Healthy / energetic / well', partOfSpeech: 'na-adjective' },
      { japanese: 'おかげさまで', romaji: 'okagesamade', english: 'Thanks to you / Fortunately', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜ね (ne) — Seeking Agreement',
        content: 'ね at the end of a sentence invites agreement from the listener, similar to "isn\'t it?" or "right?" in English. It softens statements and builds rapport.',
        example: { japanese: 'いい天気ですね。', romaji: 'Ii tenki desu ne.', english: 'Nice weather, isn\'t it?' },
      },
      {
        title: '〜は？ (wa?) — And you?',
        content: 'After answering a question, you can bounce it back by saying [Person]は？ This is short for repeating the whole question with the other person as the topic.',
        example: { japanese: '鈴木さんは？', romaji: 'Suzuki-san wa?', english: 'And you, Suzuki?' },
      },
    ],
  },

  // --- Lesson 3: Afternoon/evening greetings ---
  {
    id: 'greetings-03',
    topicId: 'greetings',
    title: 'Afternoon & Evening Greetings',
    titleJp: '昼と夜の挨拶',
    description: 'Use the right greeting depending on the time of day',
    order: 3,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'こんにちは。',
        romaji: 'Konnichiwa.',
        english: 'Good afternoon.',
      },
      {
        speaker: 'Yamada',
        speakerJp: '山田',
        japanese: 'こんにちは。お出かけですか？',
        romaji: 'Konnichiwa. Odekake desu ka?',
        english: 'Good afternoon. Are you going out?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、ちょっと買い物に行きます。',
        romaji: 'Hai, chotto kaimono ni ikimasu.',
        english: 'Yes, I\'m going shopping for a bit.',
      },
      {
        speaker: 'Yamada',
        speakerJp: '山田',
        japanese: 'そうですか。では、また。',
        romaji: 'Sou desu ka. Dewa, mata.',
        english: 'I see. Well then, see you.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、また。こんばんは楽しんでくださいね。',
        romaji: 'Hai, mata. Konbanwa tanoshinde kudasai ne.',
        english: 'Yes, see you. Enjoy your evening.',
      },
    ],
    vocabulary: [
      { japanese: 'こんにちは', romaji: 'konnichiwa', english: 'Good afternoon / Hello', partOfSpeech: 'phrase' },
      { japanese: 'こんばんは', romaji: 'konbanwa', english: 'Good evening', partOfSpeech: 'phrase' },
      { japanese: 'お出かけ', romaji: 'odekake', english: 'Going out (polite)', partOfSpeech: 'noun' },
      { japanese: '買い物', romaji: 'kaimono', english: 'Shopping', partOfSpeech: 'noun' },
      { japanese: '楽しんでください', romaji: 'tanoshinde kudasai', english: 'Please enjoy', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜に行きます (ni ikimasu) — Going to Do Something',
        content: 'To say you are going somewhere to do something, use [activity noun] + に + 行きます. The に particle marks the purpose of going.',
        example: { japanese: '買い物に行きます。', romaji: 'Kaimono ni ikimasu.', english: 'I\'m going shopping.' },
      },
      {
        title: 'では / じゃ — Well then',
        content: 'では (formal) or じゃ (casual) is used when parting or transitioning. では、また means "Well then, see you again."',
        example: { japanese: 'では、また。', romaji: 'Dewa, mata.', english: 'Well then, see you.' },
      },
    ],
  },

  // --- Lesson 4: Introducing yourself (name, nationality) ---
  {
    id: 'greetings-04',
    topicId: 'greetings',
    title: 'Introducing Yourself — Name & Nationality',
    titleJp: '自己紹介 — 名前と国籍',
    description: 'Tell people your name and where you\'re from',
    order: 4,
    dialogue: [
      {
        speaker: 'Sato',
        speakerJp: '佐藤',
        japanese: 'お名前は何ですか？',
        romaji: 'Onamae wa nan desu ka?',
        english: 'What is your name?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'マイクと申します。',
        romaji: 'Maiku to moushimasu.',
        english: 'My name is Mike.',
      },
      {
        speaker: 'Sato',
        speakerJp: '佐藤',
        japanese: 'マイクさんはどちらのご出身ですか？',
        romaji: 'Maiku-san wa dochira no goshusshin desu ka?',
        english: 'Where are you from, Mike?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'アメリカのニューヨーク出身です。',
        romaji: 'Amerika no Nyuuyooku shusshin desu.',
        english: 'I\'m from New York, USA.',
      },
      {
        speaker: 'Sato',
        speakerJp: '佐藤',
        japanese: 'ニューヨークですか！いいですね。日本は初めてですか？',
        romaji: 'Nyuuyooku desu ka! Ii desu ne. Nihon wa hajimete desu ka?',
        english: 'New York! That\'s nice. Is this your first time in Japan?',
      },
    ],
    vocabulary: [
      { japanese: 'お名前', romaji: 'onamae', english: 'Name (polite)', partOfSpeech: 'noun' },
      { japanese: '申します', romaji: 'moushimasu', english: 'To be called (humble)', partOfSpeech: 'verb' },
      { japanese: '出身', romaji: 'shusshin', english: 'Hometown / origin', partOfSpeech: 'noun' },
      { japanese: '初めて', romaji: 'hajimete', english: 'First time', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: '〜と申します (to moushimasu) — Humble Self-Introduction',
        content: '〜と申します is the humble form of 〜と言います (to be called). Use it when introducing yourself in formal situations. It shows respect to the listener.',
        example: { japanese: 'マイクと申します。', romaji: 'Maiku to moushimasu.', english: 'My name is Mike. (humble)' },
      },
      {
        title: 'の (no) — Possessive / Connecting Particle',
        content: 'の connects two nouns, showing possession or relation. アメリカのニューヨーク means "New York of America" (New York, USA).',
        example: { japanese: 'アメリカのニューヨーク出身です。', romaji: 'Amerika no Nyuuyooku shusshin desu.', english: 'I\'m from New York, USA.' },
      },
    ],
  },

  // --- Lesson 5: Introducing yourself (job, hobbies) ---
  {
    id: 'greetings-05',
    topicId: 'greetings',
    title: 'Introducing Yourself — Job & Hobbies',
    titleJp: '自己紹介 — 仕事と趣味',
    description: 'Talk about what you do and what you enjoy',
    order: 5,
    dialogue: [
      {
        speaker: 'Kimura',
        speakerJp: '木村',
        japanese: 'マイクさんのお仕事は何ですか？',
        romaji: 'Maiku-san no oshigoto wa nan desu ka?',
        english: 'What do you do for work, Mike?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'エンジニアです。ソフトウェアを作っています。',
        romaji: 'Enjinia desu. Sofutowea wo tsukutte imasu.',
        english: 'I\'m an engineer. I make software.',
      },
      {
        speaker: 'Kimura',
        speakerJp: '木村',
        japanese: 'すごいですね。趣味は何ですか？',
        romaji: 'Sugoi desu ne. Shumi wa nan desu ka?',
        english: 'That\'s impressive. What are your hobbies?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '趣味は写真と旅行です。',
        romaji: 'Shumi wa shashin to ryokou desu.',
        english: 'My hobbies are photography and travel.',
      },
      {
        speaker: 'Kimura',
        speakerJp: '木村',
        japanese: 'いいですね！私も旅行が好きです。',
        romaji: 'Ii desu ne! Watashi mo ryokou ga suki desu.',
        english: 'That\'s nice! I also like traveling.',
      },
    ],
    vocabulary: [
      { japanese: 'お仕事', romaji: 'oshigoto', english: 'Work / job (polite)', partOfSpeech: 'noun' },
      { japanese: '趣味', romaji: 'shumi', english: 'Hobby', partOfSpeech: 'noun' },
      { japanese: '写真', romaji: 'shashin', english: 'Photography / photo', partOfSpeech: 'noun' },
      { japanese: '旅行', romaji: 'ryokou', english: 'Travel', partOfSpeech: 'noun' },
      { japanese: '好き', romaji: 'suki', english: 'Like / fond of', partOfSpeech: 'na-adjective' },
    ],
    grammarNotes: [
      {
        title: '〜ています (te imasu) — Ongoing Action / State',
        content: 'Verb て-form + います describes an action in progress or a habitual state. 作っています means "I am making" or "I make (regularly)."',
        example: { japanese: 'ソフトウェアを作っています。', romaji: 'Sofutowea wo tsukutte imasu.', english: 'I make software.' },
      },
      {
        title: '〜が好きです (ga suki desu) — Expressing Likes',
        content: 'To say you like something, use [thing] + が + 好きです. The particle が marks the object of your liking.',
        example: { japanese: '旅行が好きです。', romaji: 'Ryokou ga suki desu.', english: 'I like traveling.' },
      },
    ],
  },

  // --- Lesson 6: Asking about someone ---
  {
    id: 'greetings-06',
    topicId: 'greetings',
    title: 'Asking About Someone',
    titleJp: '相手のことを聞く',
    description: 'Learn to ask polite questions about other people',
    order: 6,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '佐藤さんはどちらにお住まいですか？',
        romaji: 'Satou-san wa dochira ni oshumai desu ka?',
        english: 'Where do you live, Sato?',
      },
      {
        speaker: 'Sato',
        speakerJp: '佐藤',
        japanese: '東京の渋谷に住んでいます。',
        romaji: 'Toukyou no Shibuya ni sunde imasu.',
        english: 'I live in Shibuya, Tokyo.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そうですか。お仕事は何をされていますか？',
        romaji: 'Sou desu ka. Oshigoto wa nani wo sarete imasu ka?',
        english: 'I see. What do you do for work?',
      },
      {
        speaker: 'Sato',
        speakerJp: '佐藤',
        japanese: '先生をしています。高校で英語を教えています。',
        romaji: 'Sensei wo shite imasu. Koukou de eigo wo oshiete imasu.',
        english: 'I\'m a teacher. I teach English at a high school.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'それは素晴らしいですね。',
        romaji: 'Sore wa subarashii desu ne.',
        english: 'That\'s wonderful.',
      },
    ],
    vocabulary: [
      { japanese: '住んでいます', romaji: 'sunde imasu', english: 'Live (in a place)', partOfSpeech: 'verb' },
      { japanese: '先生', romaji: 'sensei', english: 'Teacher', partOfSpeech: 'noun' },
      { japanese: '高校', romaji: 'koukou', english: 'High school', partOfSpeech: 'noun' },
      { japanese: '教えています', romaji: 'oshiete imasu', english: 'Teach / am teaching', partOfSpeech: 'verb' },
      { japanese: '素晴らしい', romaji: 'subarashii', english: 'Wonderful / excellent', partOfSpeech: 'i-adjective' },
    ],
    grammarNotes: [
      {
        title: '〜に住んでいます (ni sunde imasu) — Saying Where You Live',
        content: 'To say where you live, use [place] + に + 住んでいます. The particle に marks the location of residence.',
        example: { japanese: '東京に住んでいます。', romaji: 'Toukyou ni sunde imasu.', english: 'I live in Tokyo.' },
      },
      {
        title: '〜で (de) — Location of Action',
        content: 'The particle で marks where an action takes place. It is different from に, which marks existence or destination.',
        example: { japanese: '高校で英語を教えています。', romaji: 'Koukou de eigo wo oshiete imasu.', english: 'I teach English at a high school.' },
      },
    ],
  },

  // --- Lesson 7: Saying goodbye ---
  {
    id: 'greetings-07',
    topicId: 'greetings',
    title: 'Saying Goodbye',
    titleJp: 'さようなら',
    description: 'Learn different ways to say farewell',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そろそろ失礼します。',
        romaji: 'Sorosoro shitsurei shimasu.',
        english: 'I should be going now.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: 'もうそんな時間ですか。今日は楽しかったです。',
        romaji: 'Mou sonna jikan desu ka. Kyou wa tanoshikatta desu.',
        english: 'Is it that time already? Today was fun.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、とても楽しかったです。また会いましょう。',
        romaji: 'Hai, totemo tanoshikatta desu. Mata aimashou.',
        english: 'Yes, it was very fun. Let\'s meet again.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: 'はい、ぜひ。お気をつけて。',
        romaji: 'Hai, zehi. Oki wo tsukete.',
        english: 'Yes, definitely. Take care.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。さようなら。',
        romaji: 'Arigatou gozaimasu. Sayounara.',
        english: 'Thank you. Goodbye.',
      },
    ],
    vocabulary: [
      { japanese: '失礼します', romaji: 'shitsurei shimasu', english: 'Excuse me (I\'m leaving)', partOfSpeech: 'phrase' },
      { japanese: '楽しかった', romaji: 'tanoshikatta', english: 'Was fun / enjoyable', partOfSpeech: 'i-adjective' },
      { japanese: 'また', romaji: 'mata', english: 'Again', partOfSpeech: 'adverb' },
      { japanese: 'お気をつけて', romaji: 'oki wo tsukete', english: 'Take care / Be careful', partOfSpeech: 'phrase' },
      { japanese: 'さようなら', romaji: 'sayounara', english: 'Goodbye', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: 'そろそろ — It\'s About Time',
        content: 'そろそろ means "soon" or "it\'s about time." It\'s a gentle way to signal that you need to leave without being abrupt.',
        example: { japanese: 'そろそろ失礼します。', romaji: 'Sorosoro shitsurei shimasu.', english: 'I should be going now.' },
      },
      {
        title: '〜ましょう (mashou) — Let\'s Do',
        content: 'The ましょう form is used to suggest doing something together. It\'s the polite volitional form, equivalent to "Let\'s..."',
        example: { japanese: 'また会いましょう。', romaji: 'Mata aimashou.', english: 'Let\'s meet again.' },
      },
    ],
  },

  // --- Lesson 8: Thank you and apologies ---
  {
    id: 'greetings-08',
    topicId: 'greetings',
    title: 'Thank You & Apologies',
    titleJp: 'お礼とお詫び',
    description: 'Express gratitude and apologize politely',
    order: 8,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、遅れてしまいました。',
        romaji: 'Sumimasen, okurete shimaimashita.',
        english: 'I\'m sorry, I\'m late.',
      },
      {
        speaker: 'Yamada',
        speakerJp: '山田',
        japanese: '大丈夫ですよ。気にしないでください。',
        romaji: 'Daijoubu desu yo. Ki ni shinaide kudasai.',
        english: 'It\'s okay. Please don\'t worry about it.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '本当にすみません。ありがとうございます。',
        romaji: 'Hontou ni sumimasen. Arigatou gozaimasu.',
        english: 'I\'m truly sorry. Thank you.',
      },
      {
        speaker: 'Yamada',
        speakerJp: '山田',
        japanese: 'いいえ、とんでもないです。',
        romaji: 'Iie, tondemonai desu.',
        english: 'No, not at all.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '待ってくださって、ありがとうございます。',
        romaji: 'Matte kudasatte, arigatou gozaimasu.',
        english: 'Thank you for waiting for me.',
      },
    ],
    vocabulary: [
      { japanese: 'すみません', romaji: 'sumimasen', english: 'I\'m sorry / Excuse me', partOfSpeech: 'phrase' },
      { japanese: '遅れる', romaji: 'okureru', english: 'To be late', partOfSpeech: 'verb' },
      { japanese: '大丈夫', romaji: 'daijoubu', english: 'Okay / alright', partOfSpeech: 'na-adjective' },
      { japanese: '本当に', romaji: 'hontou ni', english: 'Really / truly', partOfSpeech: 'adverb' },
      { japanese: 'とんでもない', romaji: 'tondemonai', english: 'Not at all / No way', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜てしまいました (te shimaimashita) — Regrettable Completion',
        content: 'て-form + しまいました expresses that something happened and you feel regret about it. 遅れてしまいました conveys "I ended up being late (and I\'m sorry)."',
        example: { japanese: '遅れてしまいました。', romaji: 'Okurete shimaimashita.', english: 'I ended up being late.' },
      },
      {
        title: '〜ないでください (naide kudasai) — Please Don\'t',
        content: 'To politely ask someone not to do something, use the ない-form of a verb + でください.',
        example: { japanese: '気にしないでください。', romaji: 'Ki ni shinaide kudasai.', english: 'Please don\'t worry about it.' },
      },
    ],
  },

  // --- Lesson 9: Meeting again ---
  {
    id: 'greetings-09',
    topicId: 'greetings',
    title: 'Meeting Again',
    titleJp: '再会',
    description: 'Greet someone you\'ve met before',
    order: 9,
    dialogue: [
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: 'あ、マイクさん！お久しぶりです。',
        romaji: 'A, Maiku-san! Ohisashiburi desu.',
        english: 'Oh, Mike! It\'s been a long time.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '田中さん！本当にお久しぶりです。お元気でしたか？',
        romaji: 'Tanaka-san! Hontou ni ohisashiburi desu. Ogenki deshita ka?',
        english: 'Tanaka! It really has been a while. Have you been well?',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: 'はい、おかげさまで。マイクさんは最近どうですか？',
        romaji: 'Hai, okagesamade. Maiku-san wa saikin dou desu ka?',
        english: 'Yes, thanks to you. How have you been lately, Mike?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '元気ですよ。仕事が忙しいですが、楽しいです。',
        romaji: 'Genki desu yo. Shigoto ga isogashii desu ga, tanoshii desu.',
        english: 'I\'m doing well. Work is busy, but it\'s fun.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中',
        japanese: 'それはよかったです。また会えてうれしいです。',
        romaji: 'Sore wa yokatta desu. Mata aete ureshii desu.',
        english: 'That\'s good to hear. I\'m glad we could meet again.',
      },
    ],
    vocabulary: [
      { japanese: 'お久しぶり', romaji: 'ohisashiburi', english: 'Long time no see', partOfSpeech: 'phrase' },
      { japanese: '最近', romaji: 'saikin', english: 'Recently / lately', partOfSpeech: 'adverb' },
      { japanese: '忙しい', romaji: 'isogashii', english: 'Busy', partOfSpeech: 'i-adjective' },
      { japanese: '会えて', romaji: 'aete', english: 'To be able to meet (te-form)', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜が (ga) — Contrast / But',
        content: 'が at the end of a clause can mean "but" or "however," connecting two contrasting statements. 忙しいですが、楽しいです means "It\'s busy, but it\'s fun."',
        example: { japanese: '忙しいですが、楽しいです。', romaji: 'Isogashii desu ga, tanoshii desu.', english: 'It\'s busy, but it\'s fun.' },
      },
      {
        title: '〜でしたか (deshita ka) — Past Tense Question',
        content: 'でした is the past tense of です. Adding か makes it a question about the past. お元気でしたか means "Were you well?" or "Have you been well?"',
        example: { japanese: 'お元気でしたか？', romaji: 'Ogenki deshita ka?', english: 'Have you been well?' },
      },
    ],
  },

  // --- Lesson 10: Formal vs casual greetings ---
  {
    id: 'greetings-10',
    topicId: 'greetings',
    title: 'Formal vs Casual Greetings',
    titleJp: '敬語とカジュアルな挨拶',
    description: 'Understand when to use formal and casual language',
    order: 10,
    dialogue: [
      {
        speaker: 'Boss',
        speakerJp: '部長',
        japanese: 'おはようございます。今日もよろしくお願いします。',
        romaji: 'Ohayou gozaimasu. Kyou mo yoroshiku onegai shimasu.',
        english: 'Good morning. I look forward to working with you today.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'おはようございます。こちらこそ、よろしくお願いいたします。',
        romaji: 'Ohayou gozaimasu. Kochira koso, yoroshiku onegai itashimasu.',
        english: 'Good morning. Likewise, I look forward to working with you.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'おはよう！元気？',
        romaji: 'Ohayou! Genki?',
        english: 'Morning! You good?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'おはよう！うん、元気だよ。そっちは？',
        romaji: 'Ohayou! Un, genki da yo. Socchi wa?',
        english: 'Morning! Yeah, I\'m good. How about you?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '元気元気。じゃ、またね！',
        romaji: 'Genki genki. Ja, mata ne!',
        english: 'All good. See ya!',
      },
    ],
    vocabulary: [
      { japanese: 'お願いいたします', romaji: 'onegai itashimasu', english: 'Please (very formal/humble)', partOfSpeech: 'phrase' },
      { japanese: 'うん', romaji: 'un', english: 'Yeah (casual yes)', partOfSpeech: 'interjection' },
      { japanese: 'だよ', romaji: 'da yo', english: 'It is (casual assertion)', partOfSpeech: 'phrase' },
      { japanese: 'そっち', romaji: 'socchi', english: 'You / your side (casual)', partOfSpeech: 'pronoun' },
      { japanese: 'じゃ、またね', romaji: 'ja, mata ne', english: 'See ya! (casual goodbye)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: 'Formal vs Casual Sentence Endings',
        content: 'In formal speech, sentences end with です/ます. In casual speech, です becomes だ (or is dropped) and ます becomes the dictionary form. お元気ですか？ (formal) becomes 元気？ (casual).',
        example: { japanese: '元気だよ。', romaji: 'Genki da yo.', english: 'I\'m good. (casual)' },
      },
      {
        title: 'いたします (itashimasu) — Extra-Polite Humble Form',
        content: 'いたします is the humble form of します. Use it when speaking to superiors or in very formal situations. よろしくお願いいたします is more polite than よろしくお願いします.',
        example: { japanese: 'よろしくお願いいたします。', romaji: 'Yoroshiku onegai itashimasu.', english: 'I humbly ask for your support.' },
      },
    ],
  },
];

// ============================================================
// TOPIC 2: MORNING & DAILY ROUTINES (daily-routines)
// ============================================================

const dailyRoutinesLessons: Lesson[] = [
  // --- Lesson 1: Waking up in the morning ---
  {
    id: 'daily-routines-01',
    topicId: 'daily-routines',
    title: 'Waking Up in the Morning',
    titleJp: '朝起きる',
    description: 'Talk about your morning wake-up routine',
    order: 1,
    dialogue: [
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '毎朝何時に起きますか？',
        romaji: 'Maiasa nanji ni okimasu ka?',
        english: 'What time do you wake up every morning?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '六時半に起きます。目覚ましを使います。',
        romaji: 'Rokuji han ni okimasu. Mezamashi wo tsukaimasu.',
        english: 'I wake up at 6:30. I use an alarm clock.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '早いですね。朝は強いですか？',
        romaji: 'Hayai desu ne. Asa wa tsuyoi desu ka?',
        english: 'That\'s early. Are you a morning person?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいえ、あまり得意じゃないです。でも、がんばります。',
        romaji: 'Iie, amari tokui ja nai desu. Demo, ganbarimasu.',
        english: 'No, I\'m not great at it. But I do my best.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '私も朝は苦手です。コーヒーがないとだめです。',
        romaji: 'Watashi mo asa wa nigate desu. Koohii ga nai to dame desu.',
        english: 'I\'m bad with mornings too. I can\'t function without coffee.',
      },
    ],
    vocabulary: [
      { japanese: '毎朝', romaji: 'maiasa', english: 'Every morning', partOfSpeech: 'adverb' },
      { japanese: '起きます', romaji: 'okimasu', english: 'To wake up / get up', partOfSpeech: 'verb' },
      { japanese: '目覚まし', romaji: 'mezamashi', english: 'Alarm clock', partOfSpeech: 'noun' },
      { japanese: '得意', romaji: 'tokui', english: 'Good at / strong point', partOfSpeech: 'na-adjective' },
      { japanese: '苦手', romaji: 'nigate', english: 'Bad at / weak point', partOfSpeech: 'na-adjective' },
    ],
    grammarNotes: [
      {
        title: '〜時に (ji ni) — At a Specific Time',
        content: 'To say you do something at a specific time, use [number]時 + に. 半 (han) means "half past." 六時半に means "at 6:30."',
        example: { japanese: '六時半に起きます。', romaji: 'Rokuji han ni okimasu.', english: 'I wake up at 6:30.' },
      },
      {
        title: 'あまり〜ない (amari ~ nai) — Not Very / Not Much',
        content: 'あまり paired with a negative ending means "not very" or "not much." It softens a negative statement.',
        example: { japanese: 'あまり得意じゃないです。', romaji: 'Amari tokui ja nai desu.', english: 'I\'m not very good at it.' },
      },
    ],
  },

  // --- Lesson 2: Breakfast time ---
  {
    id: 'daily-routines-02',
    topicId: 'daily-routines',
    title: 'Breakfast Time',
    titleJp: '朝ごはんの時間',
    description: 'Discuss what you eat for breakfast',
    order: 2,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '朝ごはんは何を食べますか？',
        romaji: 'Asagohan wa nani wo tabemasu ka?',
        english: 'What do you eat for breakfast?',
      },
      {
        speaker: 'Kenji',
        speakerJp: '健二',
        japanese: 'たいてい、パンとコーヒーです。マイクさんは？',
        romaji: 'Taitei, pan to koohii desu. Maiku-san wa?',
        english: 'Usually bread and coffee. How about you, Mike?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '私はご飯と味噌汁を食べます。',
        romaji: 'Watashi wa gohan to misoshiru wo tabemasu.',
        english: 'I eat rice and miso soup.',
      },
      {
        speaker: 'Kenji',
        speakerJp: '健二',
        japanese: 'へえ、日本の朝ごはんですね。すごいですね。',
        romaji: 'Hee, Nihon no asagohan desu ne. Sugoi desu ne.',
        english: 'Wow, a Japanese breakfast. That\'s impressive.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '日本の朝ごはんが大好きです。とてもおいしいです。',
        romaji: 'Nihon no asagohan ga daisuki desu. Totemo oishii desu.',
        english: 'I love Japanese breakfast. It\'s very delicious.',
      },
    ],
    vocabulary: [
      { japanese: '朝ごはん', romaji: 'asagohan', english: 'Breakfast', partOfSpeech: 'noun' },
      { japanese: '食べます', romaji: 'tabemasu', english: 'To eat', partOfSpeech: 'verb' },
      { japanese: 'たいてい', romaji: 'taitei', english: 'Usually', partOfSpeech: 'adverb' },
      { japanese: '味噌汁', romaji: 'misoshiru', english: 'Miso soup', partOfSpeech: 'noun' },
      { japanese: 'おいしい', romaji: 'oishii', english: 'Delicious', partOfSpeech: 'i-adjective' },
    ],
    grammarNotes: [
      {
        title: 'と (to) — And (Listing Items)',
        content: 'と connects nouns to make a list. パンとコーヒー means "bread and coffee." Unlike English, と typically lists a complete set of items.',
        example: { japanese: 'パンとコーヒーです。', romaji: 'Pan to koohii desu.', english: 'It\'s bread and coffee.' },
      },
      {
        title: '大好き (daisuki) — Love / Really Like',
        content: '大好き is a stronger form of 好き. It means "love" or "really like." Use the same が particle pattern: [thing] が大好きです.',
        example: { japanese: '日本の朝ごはんが大好きです。', romaji: 'Nihon no asagohan ga daisuki desu.', english: 'I love Japanese breakfast.' },
      },
    ],
  },

  // --- Lesson 3: Getting ready for work ---
  {
    id: 'daily-routines-03',
    topicId: 'daily-routines',
    title: 'Getting Ready for Work',
    titleJp: '仕事の準備',
    description: 'Describe your morning preparation routine',
    order: 3,
    dialogue: [
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '朝、シャワーを浴びますか？',
        romaji: 'Asa, shawaa wo abimasu ka?',
        english: 'Do you take a shower in the morning?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、毎朝浴びます。それから歯を磨きます。',
        romaji: 'Hai, maiasa abimasu. Sorekara ha wo migakimasu.',
        english: 'Yes, every morning. Then I brush my teeth.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '着替えるのに何分ぐらいかかりますか？',
        romaji: 'Kigaeru no ni nanpun gurai kakarimasu ka?',
        english: 'How long does it take you to get dressed?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '十分ぐらいです。準備は全部で一時間ぐらいかかります。',
        romaji: 'Juppun gurai desu. Junbi wa zenbu de ichijikan gurai kakarimasu.',
        english: 'About ten minutes. Getting ready takes about one hour total.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '私は三十分で準備できます。いつも急いでいます。',
        romaji: 'Watashi wa sanjuppun de junbi dekimasu. Itsumo isoide imasu.',
        english: 'I can get ready in thirty minutes. I\'m always in a rush.',
      },
    ],
    vocabulary: [
      { japanese: 'シャワーを浴びる', romaji: 'shawaa wo abiru', english: 'To take a shower', partOfSpeech: 'phrase' },
      { japanese: '歯を磨く', romaji: 'ha wo migaku', english: 'To brush teeth', partOfSpeech: 'phrase' },
      { japanese: '着替える', romaji: 'kigaeru', english: 'To get dressed / change clothes', partOfSpeech: 'verb' },
      { japanese: '準備', romaji: 'junbi', english: 'Preparation', partOfSpeech: 'noun' },
      { japanese: '急いでいます', romaji: 'isoide imasu', english: 'In a hurry', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: 'それから — And Then / After That',
        content: 'それから connects sequential actions, meaning "and then" or "after that." It is used to describe things you do in order.',
        example: { japanese: 'シャワーを浴びます。それから歯を磨きます。', romaji: 'Shawaa wo abimasu. Sorekara ha wo migakimasu.', english: 'I take a shower. Then I brush my teeth.' },
      },
      {
        title: '〜のに〜かかります (no ni ~ kakarimasu) — It Takes (Time)',
        content: 'To say how long something takes, use [activity] + のに + [time] + かかります. For simple time statements, just [time] + かかります.',
        example: { japanese: '一時間ぐらいかかります。', romaji: 'Ichijikan gurai kakarimasu.', english: 'It takes about one hour.' },
      },
    ],
  },

  // --- Lesson 4: Morning commute ---
  {
    id: 'daily-routines-04',
    topicId: 'daily-routines',
    title: 'Morning Commute',
    titleJp: '朝の通勤',
    description: 'Describe how you get to work',
    order: 4,
    dialogue: [
      {
        speaker: 'Kenji',
        speakerJp: '健二',
        japanese: '会社までどうやって行きますか？',
        romaji: 'Kaisha made dou yatte ikimasu ka?',
        english: 'How do you get to work?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '電車で行きます。家から駅まで歩いて十分です。',
        romaji: 'Densha de ikimasu. Ie kara eki made aruite juppun desu.',
        english: 'I go by train. It\'s a ten-minute walk from home to the station.',
      },
      {
        speaker: 'Kenji',
        speakerJp: '健二',
        japanese: '朝の電車は混んでいますか？',
        romaji: 'Asa no densha wa konde imasu ka?',
        english: 'Is the morning train crowded?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、とても混んでいます。だから早く出ます。',
        romaji: 'Hai, totemo konde imasu. Dakara hayaku demasu.',
        english: 'Yes, very crowded. So I leave early.',
      },
      {
        speaker: 'Kenji',
        speakerJp: '健二',
        japanese: '大変ですね。通勤時間はどのぐらいですか？',
        romaji: 'Taihen desu ne. Tsuukin jikan wa dono gurai desu ka?',
        english: 'That\'s tough. How long is your commute?',
      },
    ],
    vocabulary: [
      { japanese: '電車', romaji: 'densha', english: 'Train', partOfSpeech: 'noun' },
      { japanese: '歩いて', romaji: 'aruite', english: 'On foot / walking', partOfSpeech: 'adverb' },
      { japanese: '混んでいます', romaji: 'konde imasu', english: 'Crowded', partOfSpeech: 'verb' },
      { japanese: '通勤', romaji: 'tsuukin', english: 'Commute', partOfSpeech: 'noun' },
      { japanese: '大変', romaji: 'taihen', english: 'Tough / difficult', partOfSpeech: 'na-adjective' },
    ],
    grammarNotes: [
      {
        title: '〜で行きます (de ikimasu) — Going by (Transportation)',
        content: 'で marks the means of transportation. 電車で行きます means "I go by train." Other examples: バスで (by bus), 車で (by car), 自転車で (by bicycle).',
        example: { japanese: '電車で行きます。', romaji: 'Densha de ikimasu.', english: 'I go by train.' },
      },
      {
        title: '〜から〜まで (kara ~ made) — From ~ To',
        content: 'から marks the starting point and まで marks the ending point. They can be used for both time and place.',
        example: { japanese: '家から駅まで歩いて十分です。', romaji: 'Ie kara eki made aruite juppun desu.', english: 'It\'s ten minutes on foot from home to the station.' },
      },
    ],
  },

  // --- Lesson 5: Lunch break ---
  {
    id: 'daily-routines-05',
    topicId: 'daily-routines',
    title: 'Lunch Break',
    titleJp: '昼休み',
    description: 'Talk about what you do during your lunch break',
    order: 5,
    dialogue: [
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'お昼ごはん、一緒にどうですか？',
        romaji: 'Ohirugohan, issho ni dou desu ka?',
        english: 'Would you like to have lunch together?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいですね。どこに行きましょうか？',
        romaji: 'Ii desu ne. Doko ni ikimashou ka?',
        english: 'Sounds good. Where shall we go?',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '近くにおいしいラーメン屋がありますよ。',
        romaji: 'Chikaku ni oishii raamen-ya ga arimasu yo.',
        english: 'There\'s a delicious ramen shop nearby.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいですね。ラーメンが食べたいです。',
        romaji: 'Ii desu ne. Raamen ga tabetai desu.',
        english: 'That sounds good. I want to eat ramen.',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '昼休みは十二時からですから、あと五分ですね。',
        romaji: 'Hiruyasumi wa juuniji kara desu kara, ato gofun desu ne.',
        english: 'Lunch break is from 12, so it\'s another five minutes.',
      },
    ],
    vocabulary: [
      { japanese: 'お昼ごはん', romaji: 'ohirugohan', english: 'Lunch', partOfSpeech: 'noun' },
      { japanese: '一緒に', romaji: 'issho ni', english: 'Together', partOfSpeech: 'adverb' },
      { japanese: '近く', romaji: 'chikaku', english: 'Nearby', partOfSpeech: 'noun' },
      { japanese: '昼休み', romaji: 'hiruyasumi', english: 'Lunch break', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜たいです (tai desu) — Want to Do',
        content: 'To express wanting to do something, replace ます with たいです. 食べます → 食べたいです means "I want to eat."',
        example: { japanese: 'ラーメンが食べたいです。', romaji: 'Raamen ga tabetai desu.', english: 'I want to eat ramen.' },
      },
      {
        title: '〜に〜があります (ni ~ ga arimasu) — There Is',
        content: 'To say something exists at a location, use [place] + に + [thing] + があります (for inanimate objects) or がいます (for living things).',
        example: { japanese: '近くにラーメン屋があります。', romaji: 'Chikaku ni raamen-ya ga arimasu.', english: 'There is a ramen shop nearby.' },
      },
    ],
  },

  // --- Lesson 6: Afternoon activities ---
  {
    id: 'daily-routines-06',
    topicId: 'daily-routines',
    title: 'Afternoon Activities',
    titleJp: '午後の活動',
    description: 'Describe what you do in the afternoon',
    order: 6,
    dialogue: [
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '午後は何をしますか？',
        romaji: 'Gogo wa nani wo shimasu ka?',
        english: 'What do you do in the afternoon?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '午後は会議が二つあります。',
        romaji: 'Gogo wa kaigi ga futatsu arimasu.',
        english: 'I have two meetings in the afternoon.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '忙しいですね。休憩はとれますか？',
        romaji: 'Isogashii desu ne. Kyuukei wa toremasu ka?',
        english: 'You\'re busy. Can you take a break?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '三時ごろにコーヒーを飲みます。それが楽しみです。',
        romaji: 'Sanji goro ni koohii wo nomimasu. Sore ga tanoshimi desu.',
        english: 'I drink coffee around 3:00. That\'s something I look forward to.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '分かります。私も午後のコーヒーが好きです。',
        romaji: 'Wakarimasu. Watashi mo gogo no koohii ga suki desu.',
        english: 'I understand. I like afternoon coffee too.',
      },
    ],
    vocabulary: [
      { japanese: '午後', romaji: 'gogo', english: 'Afternoon / PM', partOfSpeech: 'noun' },
      { japanese: '会議', romaji: 'kaigi', english: 'Meeting', partOfSpeech: 'noun' },
      { japanese: '休憩', romaji: 'kyuukei', english: 'Break / rest', partOfSpeech: 'noun' },
      { japanese: '楽しみ', romaji: 'tanoshimi', english: 'Something to look forward to', partOfSpeech: 'noun' },
      { japanese: '飲みます', romaji: 'nomimasu', english: 'To drink', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜ごろ (goro) — Approximately (Time)',
        content: 'ごろ is used after a specific time to mean "around" or "approximately." 三時ごろ means "around 3 o\'clock." It\'s different from ぐらい, which is used for durations.',
        example: { japanese: '三時ごろにコーヒーを飲みます。', romaji: 'Sanji goro ni koohii wo nomimasu.', english: 'I drink coffee around 3:00.' },
      },
      {
        title: 'Counter 〜つ (tsu) — Counting General Objects',
        content: 'Japanese uses counters for counting. 〜つ is the general counter for things: ひとつ (1), ふたつ (2), みっつ (3), etc. 会議がふたつ means "two meetings."',
        example: { japanese: '会議が二つあります。', romaji: 'Kaigi ga futatsu arimasu.', english: 'There are two meetings.' },
      },
    ],
  },

  // --- Lesson 7: Coming home ---
  {
    id: 'daily-routines-07',
    topicId: 'daily-routines',
    title: 'Coming Home',
    titleJp: '帰宅',
    description: 'Talk about arriving home after work',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ただいま。',
        romaji: 'Tadaima.',
        english: 'I\'m home.',
      },
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: 'おかえりなさい。お疲れさまでした。',
        romaji: 'Okaerinasai. Otsukaresama deshita.',
        english: 'Welcome home. Good work today.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとう。今日は疲れました。',
        romaji: 'Arigatou. Kyou wa tsukaremashita.',
        english: 'Thanks. I\'m tired today.',
      },
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: '何時に帰ってきましたか？',
        romaji: 'Nanji ni kaette kimashita ka?',
        english: 'What time did you get back?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '七時ごろに帰りました。電車が遅れていました。',
        romaji: 'Shichiji goro ni kaerimashita. Densha ga okurete imashita.',
        english: 'I got back around 7:00. The train was delayed.',
      },
    ],
    vocabulary: [
      { japanese: 'ただいま', romaji: 'tadaima', english: 'I\'m home', partOfSpeech: 'phrase' },
      { japanese: 'おかえりなさい', romaji: 'okaerinasai', english: 'Welcome home', partOfSpeech: 'phrase' },
      { japanese: 'お疲れさまでした', romaji: 'otsukaresama deshita', english: 'Good work today / Thanks for your hard work', partOfSpeech: 'phrase' },
      { japanese: '疲れました', romaji: 'tsukaremashita', english: 'I\'m tired', partOfSpeech: 'verb' },
      { japanese: '帰ります', romaji: 'kaerimasu', english: 'To return / go home', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: 'ただいま / おかえりなさい — Home Greeting Pair',
        content: 'ただいま is said by the person arriving home. おかえりなさい is the response from someone already at home. This is a set phrase pair used in every Japanese household.',
        example: { japanese: 'ただいま。', romaji: 'Tadaima.', english: 'I\'m home.' },
      },
      {
        title: '〜ていました (te imashita) — Past Continuous',
        content: 'て-form + いました describes an ongoing state or action in the past. 遅れていました means "was delayed / was running late."',
        example: { japanese: '電車が遅れていました。', romaji: 'Densha ga okurete imashita.', english: 'The train was delayed.' },
      },
    ],
  },

  // --- Lesson 8: Dinner time ---
  {
    id: 'daily-routines-08',
    topicId: 'daily-routines',
    title: 'Dinner Time',
    titleJp: '晩ごはんの時間',
    description: 'Talk about dinner and cooking',
    order: 8,
    dialogue: [
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: '晩ごはん、もう食べましたか？',
        romaji: 'Bangohan, mou tabemashita ka?',
        english: 'Have you eaten dinner already?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'まだです。今日は自分で作ります。',
        romaji: 'Mada desu. Kyou wa jibun de tsukurimasu.',
        english: 'Not yet. I\'ll cook for myself today.',
      },
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: '何を作りますか？',
        romaji: 'Nani wo tsukurimasu ka?',
        english: 'What will you make?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'カレーを作ろうと思います。簡単ですから。',
        romaji: 'Karee wo tsukurou to omoimasu. Kantan desu kara.',
        english: 'I\'m thinking of making curry. Because it\'s easy.',
      },
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: 'いいですね！私の分も作ってもらえますか？',
        romaji: 'Ii desu ne! Watashi no bun mo tsukutte moraemasu ka?',
        english: 'That sounds good! Could you make some for me too?',
      },
    ],
    vocabulary: [
      { japanese: '晩ごはん', romaji: 'bangohan', english: 'Dinner', partOfSpeech: 'noun' },
      { japanese: '自分で', romaji: 'jibun de', english: 'By oneself', partOfSpeech: 'phrase' },
      { japanese: '作ります', romaji: 'tsukurimasu', english: 'To make / cook', partOfSpeech: 'verb' },
      { japanese: '簡単', romaji: 'kantan', english: 'Easy / simple', partOfSpeech: 'na-adjective' },
      { japanese: 'もう', romaji: 'mou', english: 'Already', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: 'もう〜ました / まだです — Already / Not Yet',
        content: 'もう + past tense asks "have you already done~?" まだです means "not yet." This pair is very common in daily conversation.',
        example: { japanese: 'もう食べましたか？ — まだです。', romaji: 'Mou tabemashita ka? — Mada desu.', english: 'Have you eaten already? — Not yet.' },
      },
      {
        title: '〜ようと思います (you to omoimasu) — I\'m Thinking of Doing',
        content: 'Volitional form + と思います expresses your intention or plan. 作ろう is the volitional form of 作る.',
        example: { japanese: 'カレーを作ろうと思います。', romaji: 'Karee wo tsukurou to omoimasu.', english: 'I\'m thinking of making curry.' },
      },
    ],
  },

  // --- Lesson 9: Evening relaxation ---
  {
    id: 'daily-routines-09',
    topicId: 'daily-routines',
    title: 'Evening Relaxation',
    titleJp: '夜のリラックスタイム',
    description: 'Describe how you unwind in the evening',
    order: 9,
    dialogue: [
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: '夜は何をして過ごしますか？',
        romaji: 'Yoru wa nani wo shite sugoshimasu ka?',
        english: 'How do you spend your evenings?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'お風呂に入ってから、テレビを見ます。',
        romaji: 'Ofuro ni haitte kara, terebi wo mimasu.',
        english: 'After taking a bath, I watch TV.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: 'どんな番組が好きですか？',
        romaji: 'Donna bangumi ga suki desu ka?',
        english: 'What kind of programs do you like?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ドラマが好きです。日本語の勉強にもなります。',
        romaji: 'Dorama ga suki desu. Nihongo no benkyou ni mo narimasu.',
        english: 'I like dramas. They also help me study Japanese.',
      },
      {
        speaker: 'Yuki',
        speakerJp: 'ゆき',
        japanese: 'いい方法ですね。楽しみながら勉強できますね。',
        romaji: 'Ii houhou desu ne. Tanoshimi nagara benkyou dekimasu ne.',
        english: 'That\'s a good method. You can study while having fun.',
      },
    ],
    vocabulary: [
      { japanese: 'お風呂に入る', romaji: 'ofuro ni hairu', english: 'To take a bath', partOfSpeech: 'phrase' },
      { japanese: '番組', romaji: 'bangumi', english: 'TV program', partOfSpeech: 'noun' },
      { japanese: 'ドラマ', romaji: 'dorama', english: 'Drama (TV show)', partOfSpeech: 'noun' },
      { japanese: '勉強', romaji: 'benkyou', english: 'Study', partOfSpeech: 'noun' },
      { japanese: '方法', romaji: 'houhou', english: 'Method / way', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜てから (te kara) — After Doing',
        content: 'て-form + から means "after doing [action]." It connects two sequential actions, emphasizing that the first must be completed first.',
        example: { japanese: 'お風呂に入ってから、テレビを見ます。', romaji: 'Ofuro ni haitte kara, terebi wo mimasu.', english: 'After taking a bath, I watch TV.' },
      },
      {
        title: '〜ながら (nagara) — While Doing',
        content: 'Verb stem + ながら means "while doing." It describes two simultaneous actions. The main action comes at the end of the sentence.',
        example: { japanese: '楽しみながら勉強できます。', romaji: 'Tanoshimi nagara benkyou dekimasu.', english: 'You can study while having fun.' },
      },
    ],
  },

  // --- Lesson 10: Going to bed ---
  {
    id: 'daily-routines-10',
    topicId: 'daily-routines',
    title: 'Going to Bed',
    titleJp: '寝る時間',
    description: 'Talk about your bedtime routine',
    order: 10,
    dialogue: [
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: 'もう遅いですね。何時に寝ますか？',
        romaji: 'Mou osoi desu ne. Nanji ni nemasu ka?',
        english: 'It\'s late already. What time do you go to bed?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'たいてい十一時ごろに寝ます。',
        romaji: 'Taitei juuichiji goro ni nemasu.',
        english: 'I usually go to bed around 11:00.',
      },
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: '寝る前に何かしますか？',
        romaji: 'Neru mae ni nanika shimasu ka?',
        english: 'Do you do anything before bed?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '本を少し読みます。それから電気を消して寝ます。',
        romaji: 'Hon wo sukoshi yomimasu. Sorekara denki wo keshite nemasu.',
        english: 'I read a book for a bit. Then I turn off the lights and sleep.',
      },
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: 'では、おやすみなさい。いい夢を見てくださいね。',
        romaji: 'Dewa, oyasuminasai. Ii yume wo mite kudasai ne.',
        english: 'Well then, good night. Sweet dreams.',
      },
    ],
    vocabulary: [
      { japanese: '寝ます', romaji: 'nemasu', english: 'To sleep / go to bed', partOfSpeech: 'verb' },
      { japanese: '遅い', romaji: 'osoi', english: 'Late', partOfSpeech: 'i-adjective' },
      { japanese: '本', romaji: 'hon', english: 'Book', partOfSpeech: 'noun' },
      { japanese: '電気', romaji: 'denki', english: 'Light / electricity', partOfSpeech: 'noun' },
      { japanese: 'おやすみなさい', romaji: 'oyasuminasai', english: 'Good night', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜前に (mae ni) — Before Doing',
        content: 'Dictionary form of verb + 前に means "before doing." 寝る前に means "before sleeping / before going to bed."',
        example: { japanese: '寝る前に本を読みます。', romaji: 'Neru mae ni hon wo yomimasu.', english: 'I read a book before going to bed.' },
      },
      {
        title: '〜て〜ます (te ~ masu) — Sequential Actions in One Sentence',
        content: 'The て-form connects verbs to show a sequence of actions. 電気を消して寝ます means "I turn off the lights and go to sleep."',
        example: { japanese: '電気を消して寝ます。', romaji: 'Denki wo keshite nemasu.', english: 'I turn off the lights and go to sleep.' },
      },
    ],
  },
];

// ============================================================
// TOPIC 3: AT A RESTAURANT (restaurant)
// ============================================================

const restaurantLessons: Lesson[] = [
  // --- Lesson 1: Entering a restaurant ---
  {
    id: 'restaurant-01',
    topicId: 'restaurant',
    title: 'Entering a Restaurant',
    titleJp: 'レストランに入る',
    description: 'Learn what happens when you walk into a restaurant',
    order: 1,
    dialogue: [
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'いらっしゃいませ。何名様ですか？',
        romaji: 'Irasshaimase. Nanmei-sama desu ka?',
        english: 'Welcome. How many people?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '二人です。',
        romaji: 'Futari desu.',
        english: 'Two people.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '喫煙席と禁煙席、どちらがよろしいですか？',
        romaji: 'Kitsuenseki to kin\'enseki, dochira ga yoroshii desu ka?',
        english: 'Smoking or non-smoking, which would you prefer?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '禁煙席をお願いします。',
        romaji: 'Kin\'enseki wo onegai shimasu.',
        english: 'Non-smoking, please.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'かしこまりました。こちらへどうぞ。',
        romaji: 'Kashikomarimashita. Kochira e douzo.',
        english: 'Certainly. This way, please.',
      },
    ],
    vocabulary: [
      { japanese: 'いらっしゃいませ', romaji: 'irasshaimase', english: 'Welcome (shop/restaurant greeting)', partOfSpeech: 'phrase' },
      { japanese: '何名様', romaji: 'nanmei-sama', english: 'How many people (very polite)', partOfSpeech: 'phrase' },
      { japanese: '禁煙席', romaji: 'kin\'enseki', english: 'Non-smoking seat', partOfSpeech: 'noun' },
      { japanese: 'かしこまりました', romaji: 'kashikomarimashita', english: 'Certainly (very polite)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: 'どちら — Which (of Two)',
        content: 'どちら is a polite way to ask "which" when choosing between two options. どちらがよろしいですか is a very polite way to ask "which would you prefer?"',
        example: { japanese: 'どちらがよろしいですか？', romaji: 'Dochira ga yoroshii desu ka?', english: 'Which would you prefer?' },
      },
      {
        title: '〜をお願いします (wo onegai shimasu) — I\'d Like / Please',
        content: 'お願いします after a noun is a polite way to request something, used when ordering or asking for a service.',
        example: { japanese: '禁煙席をお願いします。', romaji: 'Kin\'enseki wo onegai shimasu.', english: 'Non-smoking, please.' },
      },
    ],
  },

  // --- Lesson 2: Getting a table ---
  {
    id: 'restaurant-02',
    topicId: 'restaurant',
    title: 'Getting a Table',
    titleJp: '席に着く',
    description: 'Handling reservations and wait times',
    order: 2,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、予約していないのですが、席はありますか？',
        romaji: 'Sumimasen, yoyaku shite inai no desu ga, seki wa arimasu ka?',
        english: 'Excuse me, I don\'t have a reservation, but are there seats available?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '少々お待ちください。確認いたします。',
        romaji: 'Shoushou omachi kudasai. Kakunin itashimasu.',
        english: 'Please wait a moment. Let me check.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'お待たせしました。カウンター席でもよろしいですか？',
        romaji: 'Omatase shimashita. Kauntaa-seki demo yoroshii desu ka?',
        english: 'Sorry for the wait. Would counter seats be okay?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、大丈夫です。',
        romaji: 'Hai, daijoubu desu.',
        english: 'Yes, that\'s fine.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'では、こちらの席にどうぞ。メニューです。',
        romaji: 'Dewa, kochira no seki ni douzo. Menyuu desu.',
        english: 'Then, please have this seat. Here\'s the menu.',
      },
    ],
    vocabulary: [
      { japanese: '予約', romaji: 'yoyaku', english: 'Reservation', partOfSpeech: 'noun' },
      { japanese: '席', romaji: 'seki', english: 'Seat', partOfSpeech: 'noun' },
      { japanese: '少々', romaji: 'shoushou', english: 'A little / a moment (polite)', partOfSpeech: 'adverb' },
      { japanese: '確認', romaji: 'kakunin', english: 'Confirmation / check', partOfSpeech: 'noun' },
      { japanese: 'メニュー', romaji: 'menyuu', english: 'Menu', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜のですが (no desu ga) — Softened Explanation',
        content: 'のですが provides background information and softens a request. It\'s like saying "the situation is... (so could you help?)." Very useful in service situations.',
        example: { japanese: '予約していないのですが。', romaji: 'Yoyaku shite inai no desu ga.', english: 'I don\'t have a reservation, but... (could you help?)' },
      },
      {
        title: '〜でも (demo) — Even / Also Okay',
        content: 'でも after a noun means "even" or "also okay." カウンター席でも means "even counter seats (would that be okay?)."',
        example: { japanese: 'カウンター席でもよろしいですか？', romaji: 'Kauntaa-seki demo yoroshii desu ka?', english: 'Would counter seats also be okay?' },
      },
    ],
  },

  // --- Lesson 3: Reading the menu ---
  {
    id: 'restaurant-03',
    topicId: 'restaurant',
    title: 'Reading the Menu',
    titleJp: 'メニューを見る',
    description: 'Understand menu items and ask questions',
    order: 3,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、おすすめは何ですか？',
        romaji: 'Sumimasen, osusume wa nan desu ka?',
        english: 'Excuse me, what do you recommend?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '今日のおすすめは焼き魚定食です。とても人気がありますよ。',
        romaji: 'Kyou no osusume wa yakizakana teishoku desu. Totemo ninki ga arimasu yo.',
        english: 'Today\'s recommendation is the grilled fish set meal. It\'s very popular.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '定食には何がついていますか？',
        romaji: 'Teishoku ni wa nani ga tsuite imasu ka?',
        english: 'What comes with the set meal?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'ご飯と味噌汁と漬物がついています。',
        romaji: 'Gohan to misoshiru to tsukemono ga tsuite imasu.',
        english: 'It comes with rice, miso soup, and pickles.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'おいしそうですね。もう少し考えます。',
        romaji: 'Oishisou desu ne. Mou sukoshi kangaemasu.',
        english: 'That sounds delicious. Let me think a bit more.',
      },
    ],
    vocabulary: [
      { japanese: 'おすすめ', romaji: 'osusume', english: 'Recommendation', partOfSpeech: 'noun' },
      { japanese: '定食', romaji: 'teishoku', english: 'Set meal', partOfSpeech: 'noun' },
      { japanese: '人気', romaji: 'ninki', english: 'Popular / popularity', partOfSpeech: 'noun' },
      { japanese: '漬物', romaji: 'tsukemono', english: 'Pickles (Japanese)', partOfSpeech: 'noun' },
      { japanese: 'おいしそう', romaji: 'oishisou', english: 'Looks/sounds delicious', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜そうです (sou desu) — Looks Like / Seems',
        content: 'Remove the final い from an i-adjective and add そう to say something "looks" or "seems" a certain way. おいしい → おいしそう means "looks delicious."',
        example: { japanese: 'おいしそうですね。', romaji: 'Oishisou desu ne.', english: 'It looks delicious, doesn\'t it?' },
      },
      {
        title: '〜がついています (ga tsuite imasu) — Comes With',
        content: 'ついています means "is attached" or "is included." Use it to ask or explain what comes with a set meal or package.',
        example: { japanese: 'ご飯と味噌汁がついています。', romaji: 'Gohan to misoshiru ga tsuite imasu.', english: 'It comes with rice and miso soup.' },
      },
    ],
  },

  // --- Lesson 4: Ordering drinks ---
  {
    id: 'restaurant-04',
    topicId: 'restaurant',
    title: 'Ordering Drinks',
    titleJp: '飲み物を注文する',
    description: 'Order beverages at a restaurant',
    order: 4,
    dialogue: [
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'お飲み物はいかがですか？',
        romaji: 'Onomimono wa ikaga desu ka?',
        english: 'Would you like something to drink?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '生ビールを一つお願いします。',
        romaji: 'Nama biiru wo hitotsu onegai shimasu.',
        english: 'One draft beer, please.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'サイズはいかがしますか？中と大がございます。',
        romaji: 'Saizu wa ikaga shimasu ka? Chuu to dai ga gozaimasu.',
        english: 'What size? We have medium and large.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '中でお願いします。あと、お水もいただけますか？',
        romaji: 'Chuu de onegai shimasu. Ato, omizu mo itadakemasu ka?',
        english: 'Medium, please. Also, could I have some water?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、かしこまりました。少々お待ちください。',
        romaji: 'Hai, kashikomarimashita. Shoushou omachi kudasai.',
        english: 'Yes, certainly. Please wait a moment.',
      },
    ],
    vocabulary: [
      { japanese: 'お飲み物', romaji: 'onomimono', english: 'Drinks / beverages (polite)', partOfSpeech: 'noun' },
      { japanese: '生ビール', romaji: 'nama biiru', english: 'Draft beer', partOfSpeech: 'noun' },
      { japanese: 'いかが', romaji: 'ikaga', english: 'How about (polite)', partOfSpeech: 'adverb' },
      { japanese: 'お水', romaji: 'omizu', english: 'Water (polite)', partOfSpeech: 'noun' },
      { japanese: 'いただけますか', romaji: 'itadakemasu ka', english: 'Could I have (humble)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: 'いかがですか (ikaga desu ka) — How About? (Polite)',
        content: 'いかが is the polite form of どう (how). Staff use it to politely offer something. It\'s more formal than どうですか.',
        example: { japanese: 'お飲み物はいかがですか？', romaji: 'Onomimono wa ikaga desu ka?', english: 'Would you like something to drink?' },
      },
      {
        title: 'いただけますか (itadakemasu ka) — Could I Have? (Humble)',
        content: 'いただけますか is a humble way to ask for something. It\'s the potential form of いただく (humble "to receive"). More polite than ください.',
        example: { japanese: 'お水もいただけますか？', romaji: 'Omizu mo itadakemasu ka?', english: 'Could I have some water too?' },
      },
    ],
  },

  // --- Lesson 5: Ordering food ---
  {
    id: 'restaurant-05',
    topicId: 'restaurant',
    title: 'Ordering Food',
    titleJp: '料理を注文する',
    description: 'Place your food order with confidence',
    order: 5,
    dialogue: [
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'ご注文はお決まりですか？',
        romaji: 'Gochuumon wa okimari desu ka?',
        english: 'Have you decided on your order?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい。天ぷらうどんをお願いします。',
        romaji: 'Hai. Tempura udon wo onegai shimasu.',
        english: 'Yes. Tempura udon, please.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '私はカツカレーにします。',
        romaji: 'Watashi wa katsu karee ni shimasu.',
        english: 'I\'ll have the katsu curry.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '天ぷらうどんとカツカレーですね。以上でよろしいですか？',
        romaji: 'Tempura udon to katsu karee desu ne. Ijou de yoroshii desu ka?',
        english: 'Tempura udon and katsu curry. Will that be all?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、以上です。お願いします。',
        romaji: 'Hai, ijou desu. Onegai shimasu.',
        english: 'Yes, that\'s all. Please.',
      },
    ],
    vocabulary: [
      { japanese: 'ご注文', romaji: 'gochuumon', english: 'Order (polite)', partOfSpeech: 'noun' },
      { japanese: 'お決まり', romaji: 'okimari', english: 'Decided (polite)', partOfSpeech: 'noun' },
      { japanese: '天ぷら', romaji: 'tempura', english: 'Tempura', partOfSpeech: 'noun' },
      { japanese: '以上', romaji: 'ijou', english: 'That\'s all / the above', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜にします (ni shimasu) — I\'ll Have / I\'ll Go With',
        content: 'にします expresses your decision or choice. It means "I\'ll go with" or "I\'ll have." Commonly used when ordering from a menu.',
        example: { japanese: 'カツカレーにします。', romaji: 'Katsu karee ni shimasu.', english: 'I\'ll have the katsu curry.' },
      },
      {
        title: '以上でよろしいですか — Will That Be All?',
        content: '以上 means "the above" or "that\'s all." よろしいですか is a polite way of asking "is that okay?" Staff use this to confirm your complete order.',
        example: { japanese: '以上でよろしいですか？', romaji: 'Ijou de yoroshii desu ka?', english: 'Will that be all?' },
      },
    ],
  },

  // --- Lesson 6: Asking about ingredients ---
  {
    id: 'restaurant-06',
    topicId: 'restaurant',
    title: 'Asking About Ingredients',
    titleJp: '食材について聞く',
    description: 'Ask about allergens and ingredients in dishes',
    order: 6,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、この料理には何が入っていますか？',
        romaji: 'Sumimasen, kono ryouri ni wa nani ga haitte imasu ka?',
        english: 'Excuse me, what ingredients are in this dish?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '鶏肉と野菜が入っています。',
        romaji: 'Toriniku to yasai ga haitte imasu.',
        english: 'It has chicken and vegetables.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '卵は使っていますか？アレルギーがあるので。',
        romaji: 'Tamago wa tsukatte imasu ka? Arerugii ga aru node.',
        english: 'Does it use egg? I have an allergy.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '確認します。少々お待ちください。...卵は使っていません。',
        romaji: 'Kakunin shimasu. Shoushou omachi kudasai. ...Tamago wa tsukatte imasen.',
        english: 'Let me check. Please wait a moment. ...It doesn\'t use egg.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'よかったです。では、それをお願いします。',
        romaji: 'Yokatta desu. Dewa, sore wo onegai shimasu.',
        english: 'That\'s a relief. Then I\'ll have that, please.',
      },
    ],
    vocabulary: [
      { japanese: '料理', romaji: 'ryouri', english: 'Dish / cooking', partOfSpeech: 'noun' },
      { japanese: '入っています', romaji: 'haitte imasu', english: 'Is included / contains', partOfSpeech: 'verb' },
      { japanese: '鶏肉', romaji: 'toriniku', english: 'Chicken (meat)', partOfSpeech: 'noun' },
      { japanese: '卵', romaji: 'tamago', english: 'Egg', partOfSpeech: 'noun' },
      { japanese: 'アレルギー', romaji: 'arerugii', english: 'Allergy', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜ので (node) — Because / Since',
        content: 'ので gives a reason or explanation in a polite and soft way. アレルギーがあるので means "because I have an allergy." It\'s softer than から.',
        example: { japanese: 'アレルギーがあるので。', romaji: 'Arerugii ga aru node.', english: 'Because I have an allergy.' },
      },
      {
        title: '〜ていません (te imasen) — Does Not / Is Not (Ongoing)',
        content: 'て-form + いません is the negative of ています. 使っていません means "is not using" or "does not contain."',
        example: { japanese: '卵は使っていません。', romaji: 'Tamago wa tsukatte imasen.', english: 'It doesn\'t use egg.' },
      },
    ],
  },

  // --- Lesson 7: During the meal ---
  {
    id: 'restaurant-07',
    topicId: 'restaurant',
    title: 'During the Meal',
    titleJp: '食事中',
    description: 'Express yourself while eating',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いただきます。',
        romaji: 'Itadakimasu.',
        english: 'Let\'s eat. (lit. I humbly receive.)',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'いただきます。わあ、おいしい！',
        romaji: 'Itadakimasu. Waa, oishii!',
        english: 'Let\'s eat. Wow, this is delicious!',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '本当においしいですね。この出汁がすごくいいです。',
        romaji: 'Hontou ni oishii desu ne. Kono dashi ga sugoku ii desu.',
        english: 'It really is delicious. This broth is incredibly good.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '一口もらってもいいですか？',
        romaji: 'Hitokuchi moratte mo ii desu ka?',
        english: 'Can I have a bite?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'もちろん、どうぞ。',
        romaji: 'Mochiron, douzo.',
        english: 'Of course, go ahead.',
      },
    ],
    vocabulary: [
      { japanese: 'いただきます', romaji: 'itadakimasu', english: 'Said before eating (gratitude)', partOfSpeech: 'phrase' },
      { japanese: '出汁', romaji: 'dashi', english: 'Broth / stock', partOfSpeech: 'noun' },
      { japanese: '一口', romaji: 'hitokuchi', english: 'One bite / one sip', partOfSpeech: 'noun' },
      { japanese: 'もちろん', romaji: 'mochiron', english: 'Of course', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: '〜てもいいですか (te mo ii desu ka) — May I?',
        content: 'て-form + もいいですか is used to ask permission. It means "Is it okay if I...?" or "May I...?"',
        example: { japanese: '一口もらってもいいですか？', romaji: 'Hitokuchi moratte mo ii desu ka?', english: 'May I have a bite?' },
      },
      {
        title: 'すごく (sugoku) — Very / Incredibly',
        content: 'すごく is an adverb meaning "very" or "incredibly." It\'s slightly more casual than とても but commonly used in everyday conversation.',
        example: { japanese: 'この出汁がすごくいいです。', romaji: 'Kono dashi ga sugoku ii desu.', english: 'This broth is incredibly good.' },
      },
    ],
  },

  // --- Lesson 8: Ordering more / seconds ---
  {
    id: 'restaurant-08',
    topicId: 'restaurant',
    title: 'Ordering More',
    titleJp: '追加注文',
    description: 'Order additional items or seconds',
    order: 8,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、追加でお願いしたいのですが。',
        romaji: 'Sumimasen, tsuika de onegai shitai no desu ga.',
        english: 'Excuse me, I\'d like to order more.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、何にしましょうか？',
        romaji: 'Hai, nani ni shimashou ka?',
        english: 'Yes, what would you like?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '枝豆とビールをもう一杯お願いします。',
        romaji: 'Edamame to biiru wo mou ippai onegai shimasu.',
        english: 'Edamame and one more beer, please.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、枝豆とビールもう一杯ですね。',
        romaji: 'Hai, edamame to biiru mou ippai desu ne.',
        english: 'Okay, edamame and one more beer.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'あと、ご飯のおかわりはできますか？',
        romaji: 'Ato, gohan no okawari wa dekimasu ka?',
        english: 'Also, can I get a refill of rice?',
      },
    ],
    vocabulary: [
      { japanese: '追加', romaji: 'tsuika', english: 'Additional / extra', partOfSpeech: 'noun' },
      { japanese: '枝豆', romaji: 'edamame', english: 'Edamame (soybeans)', partOfSpeech: 'noun' },
      { japanese: 'もう一杯', romaji: 'mou ippai', english: 'One more glass/cup', partOfSpeech: 'phrase' },
      { japanese: 'おかわり', romaji: 'okawari', english: 'Refill / seconds', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: 'もう + Counter — One More',
        content: 'もう followed by a counter means "one more" or "another." もう一杯 means "one more cup/glass." もう一つ means "one more (general)."',
        example: { japanese: 'ビールをもう一杯お願いします。', romaji: 'Biiru wo mou ippai onegai shimasu.', english: 'One more beer, please.' },
      },
      {
        title: '〜はできますか (wa dekimasu ka) — Can You / Is It Possible?',
        content: 'できます means "can do" or "is possible." Use [noun] + はできますか to ask if something is available or possible.',
        example: { japanese: 'おかわりはできますか？', romaji: 'Okawari wa dekimasu ka?', english: 'Can I get a refill?' },
      },
    ],
  },

  // --- Lesson 9: Getting the bill ---
  {
    id: 'restaurant-09',
    topicId: 'restaurant',
    title: 'Getting the Bill',
    titleJp: 'お会計',
    description: 'Ask for and pay the bill',
    order: 9,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、お会計をお願いします。',
        romaji: 'Sumimasen, okaikei wo onegai shimasu.',
        english: 'Excuse me, the check please.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、全部で三千二百円になります。',
        romaji: 'Hai, zenbu de sanzen nihyaku en ni narimasu.',
        english: 'Yes, the total is 3,200 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'クレジットカードは使えますか？',
        romaji: 'Kurejitto kaado wa tsukaemasu ka?',
        english: 'Can I use a credit card?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、使えます。こちらでお願いします。',
        romaji: 'Hai, tsukaemasu. Kochira de onegai shimasu.',
        english: 'Yes, you can. Please use this (machine).',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。別々に払えますか？',
        romaji: 'Arigatou gozaimasu. Betsubetsu ni haraemasu ka?',
        english: 'Thank you. Can we pay separately?',
      },
    ],
    vocabulary: [
      { japanese: 'お会計', romaji: 'okaikei', english: 'Bill / check', partOfSpeech: 'noun' },
      { japanese: '全部で', romaji: 'zenbu de', english: 'In total', partOfSpeech: 'phrase' },
      { japanese: 'クレジットカード', romaji: 'kurejitto kaado', english: 'Credit card', partOfSpeech: 'noun' },
      { japanese: '別々に', romaji: 'betsubetsu ni', english: 'Separately', partOfSpeech: 'adverb' },
      { japanese: '払えます', romaji: 'haraemasu', english: 'Can pay', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜は使えますか (wa tsukaemasu ka) — Can I Use?',
        content: '使えます is the potential form of 使います (to use). The potential form expresses ability or possibility. Replace ます with えます for る-verbs.',
        example: { japanese: 'クレジットカードは使えますか？', romaji: 'Kurejitto kaado wa tsukaemasu ka?', english: 'Can I use a credit card?' },
      },
      {
        title: '〜になります (ni narimasu) — It Comes To / It Will Be',
        content: 'になります means "it becomes" or "it comes to." Staff use it when stating totals. 三千円になります means "That comes to 3,000 yen."',
        example: { japanese: '全部で三千二百円になります。', romaji: 'Zenbu de sanzen nihyaku en ni narimasu.', english: 'The total comes to 3,200 yen.' },
      },
    ],
  },

  // --- Lesson 10: Leaving and thanking ---
  {
    id: 'restaurant-10',
    topicId: 'restaurant',
    title: 'Leaving & Thanking',
    titleJp: 'お店を出る',
    description: 'Thank the staff and leave politely',
    order: 10,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ごちそうさまでした。とてもおいしかったです。',
        romaji: 'Gochisousama deshita. Totemo oishikatta desu.',
        english: 'Thank you for the meal. It was very delicious.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'ありがとうございます。お口に合いましたか？',
        romaji: 'Arigatou gozaimasu. Okuchi ni aimashita ka?',
        english: 'Thank you. Did it suit your taste?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、最高でした。また来ます。',
        romaji: 'Hai, saikou deshita. Mata kimasu.',
        english: 'Yes, it was the best. I\'ll come again.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'ぜひまたお越しくださいませ。',
        romaji: 'Zehi mata okoshi kudasaimase.',
        english: 'Please do come again.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい。ありがとうございました。',
        romaji: 'Hai. Arigatou gozaimashita.',
        english: 'Yes. Thank you very much.',
      },
    ],
    vocabulary: [
      { japanese: 'ごちそうさまでした', romaji: 'gochisousama deshita', english: 'Thank you for the meal (after eating)', partOfSpeech: 'phrase' },
      { japanese: '最高', romaji: 'saikou', english: 'The best / awesome', partOfSpeech: 'na-adjective' },
      { japanese: 'また来ます', romaji: 'mata kimasu', english: 'I\'ll come again', partOfSpeech: 'phrase' },
      { japanese: 'お越しください', romaji: 'okoshi kudasai', english: 'Please come (very polite)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: 'ごちそうさまでした — After Meal Gratitude',
        content: 'ごちそうさまでした is said after finishing a meal. It expresses gratitude for the food. It\'s paired with いただきます (before eating). Always say this when leaving a restaurant.',
        example: { japanese: 'ごちそうさまでした。', romaji: 'Gochisousama deshita.', english: 'Thank you for the meal.' },
      },
      {
        title: '〜かったです (katta desu) — Past Tense i-Adjective',
        content: 'To make an i-adjective past tense, replace the final い with かった and add です. おいしい → おいしかったです means "was delicious."',
        example: { japanese: 'とてもおいしかったです。', romaji: 'Totemo oishikatta desu.', english: 'It was very delicious.' },
      },
    ],
  },
];

// ============================================================
// TOPIC 4: CONVENIENCE STORE (convenience-store)
// ============================================================

const convenienceStoreLessons: Lesson[] = [
  // --- Lesson 1: Entering the store ---
  {
    id: 'convenience-store-01',
    topicId: 'convenience-store',
    title: 'Entering the Store',
    titleJp: 'コンビニに入る',
    description: 'What to expect when entering a convenience store',
    order: 1,
    dialogue: [
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'いらっしゃいませ。',
        romaji: 'Irasshaimase.',
        english: 'Welcome!',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、お手洗いはどこですか？',
        romaji: 'Sumimasen, otearai wa doko desu ka?',
        english: 'Excuse me, where is the restroom?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'お手洗いは奥の右側にあります。',
        romaji: 'Otearai wa oku no migigawa ni arimasu.',
        english: 'The restroom is in the back on the right side.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。',
        romaji: 'Arigatou gozaimasu.',
        english: 'Thank you.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'どうぞ、ごゆっくりどうぞ。',
        romaji: 'Douzo, goyukkuri douzo.',
        english: 'Please, take your time.',
      },
    ],
    vocabulary: [
      { japanese: 'お手洗い', romaji: 'otearai', english: 'Restroom (polite)', partOfSpeech: 'noun' },
      { japanese: '奥', romaji: 'oku', english: 'Back / interior', partOfSpeech: 'noun' },
      { japanese: '右側', romaji: 'migigawa', english: 'Right side', partOfSpeech: 'noun' },
      { japanese: 'ごゆっくり', romaji: 'goyukkuri', english: 'Take your time (polite)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜は〜にあります (wa ~ ni arimasu) — Something Is Located At',
        content: '[thing] は [place] にあります states where an inanimate object is located. あります is used for non-living things; います is used for living things.',
        example: { japanese: 'お手洗いは奥にあります。', romaji: 'Otearai wa oku ni arimasu.', english: 'The restroom is in the back.' },
      },
      {
        title: 'の — Connecting Location Words',
        content: 'の connects location nouns to create more specific locations. 奥の右側 means "the right side of the back (area)."',
        example: { japanese: '奥の右側にあります。', romaji: 'Oku no migigawa ni arimasu.', english: 'It\'s on the right side in the back.' },
      },
    ],
  },

  // --- Lesson 2: Finding items ---
  {
    id: 'convenience-store-02',
    topicId: 'convenience-store',
    title: 'Finding Items',
    titleJp: '商品を探す',
    description: 'Look for items and understand the store layout',
    order: 2,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、おにぎりはどこにありますか？',
        romaji: 'Sumimasen, onigiri wa doko ni arimasu ka?',
        english: 'Excuse me, where are the rice balls?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'おにぎりはあちらの棚にあります。お弁当の隣です。',
        romaji: 'Onigiri wa achira no tana ni arimasu. Obentou no tonari desu.',
        english: 'Rice balls are on that shelf over there. Next to the bento boxes.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'サンドイッチもその近くにありますか？',
        romaji: 'Sandoicchi mo sono chikaku ni arimasu ka?',
        english: 'Are sandwiches also near there?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、同じ棚にあります。冷蔵コーナーです。',
        romaji: 'Hai, onaji tana ni arimasu. Reizou koonaa desu.',
        english: 'Yes, they\'re on the same shelf. It\'s the refrigerated section.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '分かりました。ありがとうございます。',
        romaji: 'Wakarimashita. Arigatou gozaimasu.',
        english: 'I understand. Thank you.',
      },
    ],
    vocabulary: [
      { japanese: '棚', romaji: 'tana', english: 'Shelf', partOfSpeech: 'noun' },
      { japanese: 'お弁当', romaji: 'obentou', english: 'Bento / lunch box', partOfSpeech: 'noun' },
      { japanese: '隣', romaji: 'tonari', english: 'Next to / beside', partOfSpeech: 'noun' },
      { japanese: '同じ', romaji: 'onaji', english: 'Same', partOfSpeech: 'adjective' },
      { japanese: '冷蔵', romaji: 'reizou', english: 'Refrigerated', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜の隣 (no tonari) — Next To',
        content: 'の隣 means "next to." Other position words: の前 (in front of), の後ろ (behind), の上 (above), の下 (below), の中 (inside).',
        example: { japanese: 'お弁当の隣です。', romaji: 'Obentou no tonari desu.', english: 'It\'s next to the bento.' },
      },
      {
        title: 'その / あの / この — Demonstratives',
        content: 'この (this, near me), その (that, near you), あの (that, far from both). They go before nouns: その近く means "near that/there."',
        example: { japanese: 'その近くにありますか？', romaji: 'Sono chikaku ni arimasu ka?', english: 'Is it near there?' },
      },
    ],
  },

  // --- Lesson 3: Asking for help ---
  {
    id: 'convenience-store-03',
    topicId: 'convenience-store',
    title: 'Asking for Help',
    titleJp: '助けを求める',
    description: 'Get assistance from store staff',
    order: 3,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、ちょっとお聞きしたいのですが。',
        romaji: 'Sumimasen, chotto okiki shitai no desu ga.',
        english: 'Excuse me, I\'d like to ask you something.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、何でしょうか？',
        romaji: 'Hai, nan deshou ka?',
        english: 'Yes, what is it?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '充電器を探しているのですが、ありますか？',
        romaji: 'Juudenki wo sagashite iru no desu ga, arimasu ka?',
        english: 'I\'m looking for a charger. Do you have one?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、ございます。こちらにどうぞ。',
        romaji: 'Hai, gozaimasu. Kochira ni douzo.',
        english: 'Yes, we do. This way, please.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '助かります。ありがとうございます。',
        romaji: 'Tasukarimasu. Arigatou gozaimasu.',
        english: 'That helps. Thank you.',
      },
    ],
    vocabulary: [
      { japanese: 'お聞きしたい', romaji: 'okiki shitai', english: 'Want to ask (polite)', partOfSpeech: 'phrase' },
      { japanese: '充電器', romaji: 'juudenki', english: 'Charger', partOfSpeech: 'noun' },
      { japanese: '探している', romaji: 'sagashite iru', english: 'Looking for', partOfSpeech: 'verb' },
      { japanese: 'ございます', romaji: 'gozaimasu', english: 'There is (very polite)', partOfSpeech: 'verb' },
      { japanese: '助かります', romaji: 'tasukarimasu', english: 'That helps / I appreciate it', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜を探しています (wo sagashite imasu) — I\'m Looking For',
        content: '探しています means "I\'m looking for." Combined with のですが, it softly explains your situation and implies you need help.',
        example: { japanese: '充電器を探しているのですが。', romaji: 'Juudenki wo sagashite iru no desu ga.', english: 'I\'m looking for a charger (could you help?).' },
      },
      {
        title: 'ございます — Very Polite "There Is"',
        content: 'ございます is the most polite form of あります. Staff at stores and restaurants use it. You don\'t need to use it yourself; あります is fine for customers.',
        example: { japanese: 'はい、ございます。', romaji: 'Hai, gozaimasu.', english: 'Yes, we have it.' },
      },
    ],
  },

  // --- Lesson 4: At the deli counter ---
  {
    id: 'convenience-store-04',
    topicId: 'convenience-store',
    title: 'At the Deli Counter',
    titleJp: 'ホットスナックコーナー',
    description: 'Order hot food from the counter',
    order: 4,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'からあげを二つください。',
        romaji: 'Karaage wo futatsu kudasai.',
        english: 'Two pieces of fried chicken, please.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'からあげ二つですね。肉まんもいかがですか？',
        romaji: 'Karaage futatsu desu ne. Nikuman mo ikaga desu ka?',
        english: 'Two fried chicken. Would you like a meat bun too?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'おいしそうですね。一つお願いします。',
        romaji: 'Oishisou desu ne. Hitotsu onegai shimasu.',
        english: 'That looks good. One, please.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'おでんもありますよ。今日は寒いですからね。',
        romaji: 'Oden mo arimasu yo. Kyou wa samui desu kara ne.',
        english: 'We also have oden. Since it\'s cold today.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいですね。大根を一つお願いします。',
        romaji: 'Ii desu ne. Daikon wo hitotsu onegai shimasu.',
        english: 'Sounds good. One daikon radish, please.',
      },
    ],
    vocabulary: [
      { japanese: 'からあげ', romaji: 'karaage', english: 'Fried chicken (Japanese style)', partOfSpeech: 'noun' },
      { japanese: '肉まん', romaji: 'nikuman', english: 'Steamed meat bun', partOfSpeech: 'noun' },
      { japanese: 'おでん', romaji: 'oden', english: 'Oden (hot pot dish)', partOfSpeech: 'noun' },
      { japanese: '寒い', romaji: 'samui', english: 'Cold (weather)', partOfSpeech: 'i-adjective' },
      { japanese: '大根', romaji: 'daikon', english: 'Daikon radish', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜を〜つください — Counting and Ordering',
        content: 'When ordering, use [item] を [counter] ください. The つ counter (ひとつ, ふたつ, みっつ...) works for most items. からあげを二つください means "Two fried chicken, please."',
        example: { japanese: 'からあげを二つください。', romaji: 'Karaage wo futatsu kudasai.', english: 'Two fried chicken, please.' },
      },
      {
        title: '〜ですからね (desu kara ne) — Because, You Know',
        content: 'から means "because." Adding ね at the end seeks agreement. 寒いですからね means "because it\'s cold, you know" — a natural conversational explanation.',
        example: { japanese: '今日は寒いですからね。', romaji: 'Kyou wa samui desu kara ne.', english: 'Because it\'s cold today, right.' },
      },
    ],
  },

  // --- Lesson 5: Buying drinks ---
  {
    id: 'convenience-store-05',
    topicId: 'convenience-store',
    title: 'Buying Drinks',
    titleJp: '飲み物を買う',
    description: 'Choose from the drink selection',
    order: 5,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'お茶の種類がたくさんありますね。',
        romaji: 'Ocha no shurui ga takusan arimasu ne.',
        english: 'There are so many types of tea.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'そうですね。緑茶がおすすめですよ。',
        romaji: 'Sou desu ne. Ryokucha ga osusume desu yo.',
        english: 'Yes. I recommend green tea.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '冷たいのと温かいのと、どっちがいいかな。',
        romaji: 'Tsumetai no to atatakai no to, docchi ga ii ka na.',
        english: 'I wonder whether cold or warm is better.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '今日は暑いから、冷たいのがいいと思いますよ。',
        romaji: 'Kyou wa atsui kara, tsumetai no ga ii to omoimasu yo.',
        english: 'Since it\'s hot today, I think cold is better.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'じゃあ、冷たい緑茶にします。',
        romaji: 'Jaa, tsumetai ryokucha ni shimasu.',
        english: 'Then I\'ll go with the cold green tea.',
      },
    ],
    vocabulary: [
      { japanese: '種類', romaji: 'shurui', english: 'Type / kind', partOfSpeech: 'noun' },
      { japanese: '緑茶', romaji: 'ryokucha', english: 'Green tea', partOfSpeech: 'noun' },
      { japanese: '冷たい', romaji: 'tsumetai', english: 'Cold (to the touch)', partOfSpeech: 'i-adjective' },
      { japanese: '温かい', romaji: 'atatakai', english: 'Warm', partOfSpeech: 'i-adjective' },
      { japanese: '暑い', romaji: 'atsui', english: 'Hot (weather)', partOfSpeech: 'i-adjective' },
    ],
    grammarNotes: [
      {
        title: '〜の (no) — Nominalizer (The One That Is)',
        content: 'の after an adjective turns it into a noun phrase. 冷たいの means "the cold one." 温かいの means "the warm one."',
        example: { japanese: '冷たいのがいいと思います。', romaji: 'Tsumetai no ga ii to omoimasu.', english: 'I think the cold one is better.' },
      },
      {
        title: '〜と思います (to omoimasu) — I Think',
        content: 'と思います expresses your opinion or thought. Place the sentence you think before と思います.',
        example: { japanese: '冷たいのがいいと思います。', romaji: 'Tsumetai no ga ii to omoimasu.', english: 'I think the cold one is good.' },
      },
    ],
  },

  // --- Lesson 6: Buying snacks ---
  {
    id: 'convenience-store-06',
    topicId: 'convenience-store',
    title: 'Buying Snacks',
    titleJp: 'お菓子を買う',
    description: 'Browse and choose from the snack aisle',
    order: 6,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'どのお菓子にしますか？',
        romaji: 'Dono okashi ni shimasu ka?',
        english: 'Which snack will you get?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'このチョコレートは人気があるみたいですね。',
        romaji: 'Kono chokoreeto wa ninki ga aru mitai desu ne.',
        english: 'This chocolate seems to be popular.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'あ、それは新商品ですよ。おいしいらしいです。',
        romaji: 'A, sore wa shinshouhin desu yo. Oishii rashii desu.',
        english: 'Oh, that\'s a new product. I heard it\'s delicious.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'じゃあ、これにします。あと、ポテトチップスも買おうかな。',
        romaji: 'Jaa, kore ni shimasu. Ato, potetochippusu mo kaou ka na.',
        english: 'Then I\'ll get this. Also, maybe I\'ll buy potato chips too.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'いいですね。私はアイスクリームを買います。',
        romaji: 'Ii desu ne. Watashi wa aisukuriimu wo kaimasu.',
        english: 'Sounds good. I\'ll buy ice cream.',
      },
    ],
    vocabulary: [
      { japanese: 'お菓子', romaji: 'okashi', english: 'Snacks / sweets', partOfSpeech: 'noun' },
      { japanese: '新商品', romaji: 'shinshouhin', english: 'New product', partOfSpeech: 'noun' },
      { japanese: 'チョコレート', romaji: 'chokoreeto', english: 'Chocolate', partOfSpeech: 'noun' },
      { japanese: 'アイスクリーム', romaji: 'aisukuriimu', english: 'Ice cream', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜みたいです (mitai desu) — It Seems / It Looks Like',
        content: 'みたいです after a noun or verb expresses appearance or conjecture based on what you see. 人気があるみたいです means "it seems to be popular."',
        example: { japanese: '人気があるみたいですね。', romaji: 'Ninki ga aru mitai desu ne.', english: 'It seems to be popular.' },
      },
      {
        title: '〜らしいです (rashii desu) — I Heard / Apparently',
        content: 'らしいです expresses hearsay or information from another source. おいしいらしいです means "apparently it\'s delicious" or "I heard it\'s delicious."',
        example: { japanese: 'おいしいらしいです。', romaji: 'Oishii rashii desu.', english: 'I heard it\'s delicious.' },
      },
    ],
  },

  // --- Lesson 7: Using ATM/services ---
  {
    id: 'convenience-store-07',
    topicId: 'convenience-store',
    title: 'Using ATM & Services',
    titleJp: 'ATMとサービス',
    description: 'Use the ATM and other convenience store services',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、ATMはありますか？',
        romaji: 'Sumimasen, ATM wa arimasu ka?',
        english: 'Excuse me, is there an ATM?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、入り口の近くにあります。',
        romaji: 'Hai, iriguchi no chikaku ni arimasu.',
        english: 'Yes, it\'s near the entrance.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '海外のカードも使えますか？',
        romaji: 'Kaigai no kaado mo tsukaemasu ka?',
        english: 'Can I use an international card?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、使えますよ。英語の画面もあります。',
        romaji: 'Hai, tsukaemasu yo. Eigo no gamen mo arimasu.',
        english: 'Yes, you can. There\'s also an English screen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '助かります。コピー機もありますか？',
        romaji: 'Tasukarimasu. Kopiiki mo arimasu ka?',
        english: 'That helps. Is there a copy machine too?',
      },
    ],
    vocabulary: [
      { japanese: '入り口', romaji: 'iriguchi', english: 'Entrance', partOfSpeech: 'noun' },
      { japanese: '海外', romaji: 'kaigai', english: 'Overseas / international', partOfSpeech: 'noun' },
      { japanese: '画面', romaji: 'gamen', english: 'Screen', partOfSpeech: 'noun' },
      { japanese: 'コピー機', romaji: 'kopiiki', english: 'Copy machine', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜も (mo) — Also / Too (with Questions)',
        content: 'も replaces は or が to mean "also." 海外のカードも使えますか means "Can I also use an international card?" It adds items to what was previously mentioned.',
        example: { japanese: '海外のカードも使えますか？', romaji: 'Kaigai no kaado mo tsukaemasu ka?', english: 'Can I also use an international card?' },
      },
      {
        title: '〜の近くに (no chikaku ni) — Near',
        content: 'の近くに means "near" or "close to." Place the reference point before の近く. 入り口の近くに means "near the entrance."',
        example: { japanese: '入り口の近くにあります。', romaji: 'Iriguchi no chikaku ni arimasu.', english: 'It\'s near the entrance.' },
      },
    ],
  },

  // --- Lesson 8: At the register ---
  {
    id: 'convenience-store-08',
    topicId: 'convenience-store',
    title: 'At the Register',
    titleJp: 'レジにて',
    description: 'Pay for your items at the counter',
    order: 8,
    dialogue: [
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'お次のお客様どうぞ。',
        romaji: 'Otsugi no okyakusama douzo.',
        english: 'Next customer, please.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'ポイントカードはお持ちですか？',
        romaji: 'Pointo kaado wa omochi desu ka?',
        english: 'Do you have a point card?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいえ、持っていません。',
        romaji: 'Iie, motte imasen.',
        english: 'No, I don\'t have one.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'お弁当は温めますか？',
        romaji: 'Obentou wa atatamemasu ka?',
        english: 'Would you like the bento heated up?',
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
      { japanese: 'お客様', romaji: 'okyakusama', english: 'Customer (very polite)', partOfSpeech: 'noun' },
      { japanese: 'ポイントカード', romaji: 'pointo kaado', english: 'Point card / loyalty card', partOfSpeech: 'noun' },
      { japanese: '温めます', romaji: 'atatamemasu', english: 'To heat up / warm', partOfSpeech: 'verb' },
      { japanese: '持っていません', romaji: 'motte imasen', english: 'Don\'t have (on person)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: 'お持ちですか (omochi desu ka) — Do You Have? (Polite)',
        content: 'お持ちですか is the polite way staff ask "Do you have~?" It\'s the respectful form of 持っていますか. You can respond simply with 持っていません (don\'t have).',
        example: { japanese: 'ポイントカードはお持ちですか？', romaji: 'Pointo kaado wa omochi desu ka?', english: 'Do you have a point card?' },
      },
      {
        title: 'お次の〜 (otsugi no) — Next (Polite)',
        content: 'お次 is the polite form of 次 (next). Staff use it when calling the next customer. It\'s a common phrase you\'ll hear at registers.',
        example: { japanese: 'お次のお客様どうぞ。', romaji: 'Otsugi no okyakusama douzo.', english: 'Next customer, please.' },
      },
    ],
  },

  // --- Lesson 9: Bags and receipt ---
  {
    id: 'convenience-store-09',
    topicId: 'convenience-store',
    title: 'Bags & Receipt',
    titleJp: '袋とレシート',
    description: 'Handle bag fees and receipts',
    order: 9,
    dialogue: [
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '袋はいりますか？三円になりますが。',
        romaji: 'Fukuro wa irimasu ka? San en ni narimasu ga.',
        english: 'Do you need a bag? It\'s 3 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、一枚お願いします。',
        romaji: 'Hai, ichimai onegai shimasu.',
        english: 'Yes, one bag please.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '合計で五百三十三円です。お支払い方法はいかがしますか？',
        romaji: 'Goukei de gohyaku sanjuusan en desu. Oshiharai houhou wa ikaga shimasu ka?',
        english: 'The total is 533 yen. How would you like to pay?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '現金でお願いします。',
        romaji: 'Genkin de onegai shimasu.',
        english: 'Cash, please.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'レシートはいりますか？',
        romaji: 'Reshiito wa irimasu ka?',
        english: 'Do you need the receipt?',
      },
    ],
    vocabulary: [
      { japanese: '袋', romaji: 'fukuro', english: 'Bag', partOfSpeech: 'noun' },
      { japanese: '合計', romaji: 'goukei', english: 'Total', partOfSpeech: 'noun' },
      { japanese: 'お支払い', romaji: 'oshiharai', english: 'Payment (polite)', partOfSpeech: 'noun' },
      { japanese: '現金', romaji: 'genkin', english: 'Cash', partOfSpeech: 'noun' },
      { japanese: 'レシート', romaji: 'reshiito', english: 'Receipt', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜枚 (mai) — Counter for Flat Objects',
        content: '枚 is the counter for flat, thin objects like bags, paper, tickets, and shirts. 一枚 (ichimai) means "one (flat thing)."',
        example: { japanese: '一枚お願いします。', romaji: 'Ichimai onegai shimasu.', english: 'One (bag), please.' },
      },
      {
        title: '〜でお願いします — (Pay) By / With',
        content: 'で marks the method of doing something. 現金で means "by cash." カードで means "by card." It\'s commonly used at registers.',
        example: { japanese: '現金でお願いします。', romaji: 'Genkin de onegai shimasu.', english: 'Cash, please.' },
      },
    ],
  },

  // --- Lesson 10: Returning items ---
  {
    id: 'convenience-store-10',
    topicId: 'convenience-store',
    title: 'Returning Items',
    titleJp: '返品する',
    description: 'Return or exchange items',
    order: 10,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、この商品を返品したいのですが。',
        romaji: 'Sumimasen, kono shouhin wo henpin shitai no desu ga.',
        english: 'Excuse me, I\'d like to return this item.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'どのような理由でしょうか？',
        romaji: 'Dono you na riyuu deshou ka?',
        english: 'What is the reason?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '間違えて二つ買ってしまいました。レシートはここにあります。',
        romaji: 'Machigaete futatsu katte shimaimashita. Reshiito wa koko ni arimasu.',
        english: 'I accidentally bought two. Here is the receipt.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'レシートがありますので、大丈夫です。返金いたします。',
        romaji: 'Reshiito ga arimasu node, daijoubu desu. Henkin itashimasu.',
        english: 'Since you have the receipt, that\'s fine. I\'ll process the refund.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。助かりました。',
        romaji: 'Arigatou gozaimasu. Tasukarimashita.',
        english: 'Thank you. That\'s a big help.',
      },
    ],
    vocabulary: [
      { japanese: '返品', romaji: 'henpin', english: 'Return (item)', partOfSpeech: 'noun' },
      { japanese: '商品', romaji: 'shouhin', english: 'Product / item', partOfSpeech: 'noun' },
      { japanese: '理由', romaji: 'riyuu', english: 'Reason', partOfSpeech: 'noun' },
      { japanese: '間違えて', romaji: 'machigaete', english: 'By mistake', partOfSpeech: 'adverb' },
      { japanese: '返金', romaji: 'henkin', english: 'Refund', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜してしまいました (shite shimaimashita) — Did Accidentally / Regrettably',
        content: 'て-form + しまいました means you did something you regret or did by accident. 買ってしまいました means "I accidentally bought" or "I ended up buying."',
        example: { japanese: '間違えて買ってしまいました。', romaji: 'Machigaete katte shimaimashita.', english: 'I accidentally bought it.' },
      },
      {
        title: '〜ので (node) — Because / Since (Polite Reason)',
        content: 'ので gives a reason more politely and objectively than から. レシートがありますので means "since you have the receipt." It sounds soft and non-accusatory.',
        example: { japanese: 'レシートがありますので、大丈夫です。', romaji: 'Reshiito ga arimasu node, daijoubu desu.', english: 'Since you have the receipt, it\'s fine.' },
      },
    ],
  },
];

// ============================================================
// TOPIC 5: CLOTHING STORE (clothing-store)
// ============================================================

const clothingStoreLessons: Lesson[] = [
  // --- Lesson 1: Browsing the store ---
  {
    id: 'clothing-store-01',
    topicId: 'clothing-store',
    title: 'Browsing the Store',
    titleJp: 'お店を見る',
    description: 'Look around a clothing store',
    order: 1,
    dialogue: [
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'いらっしゃいませ。何かお探しですか？',
        romaji: 'Irasshaimase. Nanika osagashi desu ka?',
        english: 'Welcome. Are you looking for something?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、シャツを探しています。',
        romaji: 'Hai, shatsu wo sagashite imasu.',
        english: 'Yes, I\'m looking for a shirt.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'シャツはこちらのコーナーにございます。',
        romaji: 'Shatsu wa kochira no koonaa ni gozaimasu.',
        english: 'Shirts are in this corner here.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。少し見てもいいですか？',
        romaji: 'Arigatou gozaimasu. Sukoshi mite mo ii desu ka?',
        english: 'Thank you. May I browse for a bit?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'もちろんです。何かありましたらお声がけください。',
        romaji: 'Mochiron desu. Nanika arimashitara okoe gake kudasai.',
        english: 'Of course. Please call me if you need anything.',
      },
    ],
    vocabulary: [
      { japanese: 'お探し', romaji: 'osagashi', english: 'Looking for (polite)', partOfSpeech: 'noun' },
      { japanese: 'シャツ', romaji: 'shatsu', english: 'Shirt', partOfSpeech: 'noun' },
      { japanese: 'コーナー', romaji: 'koonaa', english: 'Corner / section', partOfSpeech: 'noun' },
      { japanese: 'お声がけください', romaji: 'okoe gake kudasai', english: 'Please call out / let me know', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '見てもいいですか (mite mo ii desu ka) — May I Look?',
        content: 'て-form + もいいですか asks for permission. 見てもいいですか means "May I look?" This is useful when browsing in shops.',
        example: { japanese: '少し見てもいいですか？', romaji: 'Sukoshi mite mo ii desu ka?', english: 'May I browse for a bit?' },
      },
      {
        title: '〜ましたら (mashitara) — If / When (Polite)',
        content: 'ましたら is the polite conditional form, meaning "if" or "when." 何かありましたら means "if there\'s anything" or "if you need anything."',
        example: { japanese: '何かありましたらお声がけください。', romaji: 'Nanika arimashitara okoe gake kudasai.', english: 'If you need anything, please let me know.' },
      },
    ],
  },

  // --- Lesson 2: Asking about sizes ---
  {
    id: 'clothing-store-02',
    topicId: 'clothing-store',
    title: 'Asking About Sizes',
    titleJp: 'サイズを聞く',
    description: 'Find the right size for you',
    order: 2,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'このシャツのMサイズはありますか？',
        romaji: 'Kono shatsu no M saizu wa arimasu ka?',
        english: 'Do you have this shirt in medium?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '少々お待ちください。...申し訳ありません、Mは売り切れです。',
        romaji: 'Shoushou omachi kudasai. ...Moushiwake arimasen, M wa urikire desu.',
        english: 'Please wait a moment. ...I\'m sorry, medium is sold out.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そうですか。LサイズはどうですかMと比べて大きいですか？',
        romaji: 'Sou desu ka. L saizu wa dou desu ka? M to kurabete ookii desu ka?',
        english: 'I see. How about large? Is it much bigger compared to medium?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '少しゆったりしていますが、あまり変わりませんよ。',
        romaji: 'Sukoshi yuttari shite imasu ga, amari kawarimasen yo.',
        english: 'It\'s a bit loose, but it doesn\'t change much.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'じゃあ、Lサイズを見せてください。',
        romaji: 'Jaa, L saizu wo misete kudasai.',
        english: 'Then please show me the large.',
      },
    ],
    vocabulary: [
      { japanese: 'サイズ', romaji: 'saizu', english: 'Size', partOfSpeech: 'noun' },
      { japanese: '売り切れ', romaji: 'urikire', english: 'Sold out', partOfSpeech: 'noun' },
      { japanese: '比べて', romaji: 'kurabete', english: 'Compared to', partOfSpeech: 'verb' },
      { japanese: 'ゆったり', romaji: 'yuttari', english: 'Loose / relaxed fit', partOfSpeech: 'adverb' },
      { japanese: '見せてください', romaji: 'misete kudasai', english: 'Please show me', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜と比べて (to kurabete) — Compared To',
        content: 'と比べて means "compared to." Place the item you\'re comparing before と. Mと比べて means "compared to M (size)."',
        example: { japanese: 'Mと比べて大きいですか？', romaji: 'M to kurabete ookii desu ka?', english: 'Is it bigger compared to M?' },
      },
      {
        title: '〜を見せてください (wo misete kudasai) — Please Show Me',
        content: '見せてください means "please show me." It\'s very useful in shops when you want to see a product up close.',
        example: { japanese: 'Lサイズを見せてください。', romaji: 'L saizu wo misete kudasai.', english: 'Please show me the large.' },
      },
    ],
  },

  // --- Lesson 3: Asking about colors ---
  {
    id: 'clothing-store-03',
    topicId: 'clothing-store',
    title: 'Asking About Colors',
    titleJp: '色を聞く',
    description: 'Ask about available colors',
    order: 3,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'このジャケットは他の色もありますか？',
        romaji: 'Kono jaketto wa hoka no iro mo arimasu ka?',
        english: 'Does this jacket come in other colors?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、黒と紺と白がございます。',
        romaji: 'Hai, kuro to kon to shiro ga gozaimasu.',
        english: 'Yes, we have black, navy, and white.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '紺色を見せていただけますか？',
        romaji: 'Koniro wo misete itadakemasu ka?',
        english: 'Could you show me the navy one?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、こちらです。落ち着いた色で人気がありますよ。',
        romaji: 'Hai, kochira desu. Ochitsuita iro de ninki ga arimasu yo.',
        english: 'Here it is. It\'s popular as a calm, sophisticated color.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'きれいですね。この色が気に入りました。',
        romaji: 'Kirei desu ne. Kono iro ga ki ni irimashita.',
        english: 'It\'s beautiful. I like this color.',
      },
    ],
    vocabulary: [
      { japanese: '色', romaji: 'iro', english: 'Color', partOfSpeech: 'noun' },
      { japanese: '黒', romaji: 'kuro', english: 'Black', partOfSpeech: 'noun' },
      { japanese: '紺', romaji: 'kon', english: 'Navy blue', partOfSpeech: 'noun' },
      { japanese: '白', romaji: 'shiro', english: 'White', partOfSpeech: 'noun' },
      { japanese: '気に入りました', romaji: 'ki ni irimashita', english: 'I like it / It caught my eye', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '他の〜 (hoka no) — Other',
        content: '他の means "other" or "another." 他の色 means "other colors." 他のサイズ means "other sizes."',
        example: { japanese: '他の色もありますか？', romaji: 'Hoka no iro mo arimasu ka?', english: 'Are there other colors too?' },
      },
      {
        title: '気に入りました (ki ni irimashita) — I Liked It',
        content: '気に入る means "to take a liking to" or "to be pleased with." The past tense 気に入りました expresses that something has caught your fancy.',
        example: { japanese: 'この色が気に入りました。', romaji: 'Kono iro ga ki ni irimashita.', english: 'I like this color.' },
      },
    ],
  },

  // --- Lesson 4: Trying on clothes ---
  {
    id: 'clothing-store-04',
    topicId: 'clothing-store',
    title: 'Trying On Clothes',
    titleJp: '試着する',
    description: 'Use the fitting room',
    order: 4,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '試着してもいいですか？',
        romaji: 'Shichaku shite mo ii desu ka?',
        english: 'May I try this on?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、どうぞ。試着室はあちらです。何着お持ちですか？',
        romaji: 'Hai, douzo. Shichakushitsu wa achira desu. Nanchaku omochi desu ka?',
        english: 'Yes, please. The fitting room is over there. How many items do you have?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '二着です。',
        romaji: 'Nichaku desu.',
        english: 'Two items.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'こちらの番号札をお持ちください。',
        romaji: 'Kochira no bangoufuda wo omochi kudasai.',
        english: 'Please take this number tag.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。サイズが合わなかったら交換できますか？',
        romaji: 'Arigatou gozaimasu. Saizu ga awanakattara koukan dekimasu ka?',
        english: 'Thank you. If the size doesn\'t fit, can I exchange it?',
      },
    ],
    vocabulary: [
      { japanese: '試着', romaji: 'shichaku', english: 'Trying on (clothes)', partOfSpeech: 'noun' },
      { japanese: '試着室', romaji: 'shichakushitsu', english: 'Fitting room', partOfSpeech: 'noun' },
      { japanese: '番号札', romaji: 'bangoufuda', english: 'Number tag', partOfSpeech: 'noun' },
      { japanese: '交換', romaji: 'koukan', english: 'Exchange', partOfSpeech: 'noun' },
      { japanese: '合う', romaji: 'au', english: 'To fit / suit', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜たら (tara) — If / When',
        content: 'Past tense + ら creates a conditional meaning "if" or "when." 合わなかったら means "if it doesn\'t fit." This is one of the most common conditional forms.',
        example: { japanese: 'サイズが合わなかったら交換できますか？', romaji: 'Saizu ga awanakattara koukan dekimasu ka?', english: 'If the size doesn\'t fit, can I exchange it?' },
      },
      {
        title: '〜着 (chaku) — Counter for Clothing',
        content: '着 is the counter specifically for clothing items. 一着 (icchaku) = one item, 二着 (nichaku) = two items, 三着 (sanchaku) = three items.',
        example: { japanese: '二着です。', romaji: 'Nichaku desu.', english: 'Two items.' },
      },
    ],
  },

  // --- Lesson 5: Asking for opinions ---
  {
    id: 'clothing-store-05',
    topicId: 'clothing-store',
    title: 'Asking for Opinions',
    titleJp: '意見を聞く',
    description: 'Get feedback on how clothes look',
    order: 5,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'どう思いますか？似合っていますか？',
        romaji: 'Dou omoimasu ka? Niatte imasu ka?',
        english: 'What do you think? Does it suit me?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'うん、とても似合っていますよ！色もいいですね。',
        romaji: 'Un, totemo niatte imasu yo! Iro mo ii desu ne.',
        english: 'Yeah, it looks great on you! The color is nice too.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '少しきつくないですか？',
        romaji: 'Sukoshi kitsuku nai desu ka?',
        english: 'Isn\'t it a bit tight?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'ちょうどいいと思いますよ。ぴったりです。',
        romaji: 'Choudo ii to omoimasu yo. Pittari desu.',
        english: 'I think it\'s just right. It fits perfectly.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'よかった。じゃあ、これにしようかな。',
        romaji: 'Yokatta. Jaa, kore ni shiyou ka na.',
        english: 'Great. Well then, maybe I\'ll get this one.',
      },
    ],
    vocabulary: [
      { japanese: '似合っています', romaji: 'niatte imasu', english: 'Suits / looks good on', partOfSpeech: 'verb' },
      { japanese: 'きつい', romaji: 'kitsui', english: 'Tight', partOfSpeech: 'i-adjective' },
      { japanese: 'ちょうどいい', romaji: 'choudo ii', english: 'Just right', partOfSpeech: 'phrase' },
      { japanese: 'ぴったり', romaji: 'pittari', english: 'Perfect fit / exactly right', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: '似合っています (niatte imasu) — It Suits You',
        content: '似合う means "to suit" or "to look good on someone." 似合っています is the progressive form, describing a current state of looking good.',
        example: { japanese: 'とても似合っていますよ。', romaji: 'Totemo niatte imasu yo.', english: 'It looks great on you.' },
      },
      {
        title: '〜くないですか (ku nai desu ka) — Isn\'t It?',
        content: 'For i-adjectives, replace い with くないですか to ask a negative question. きつい → きつくないですか means "Isn\'t it tight?"',
        example: { japanese: '少しきつくないですか？', romaji: 'Sukoshi kitsuku nai desu ka?', english: 'Isn\'t it a little tight?' },
      },
    ],
  },

  // --- Lesson 6: Comparing items ---
  {
    id: 'clothing-store-06',
    topicId: 'clothing-store',
    title: 'Comparing Items',
    titleJp: '商品を比べる',
    description: 'Compare different clothing options',
    order: 6,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'このシャツとそのシャツ、どちらがいいと思いますか？',
        romaji: 'Kono shatsu to sono shatsu, dochira ga ii to omoimasu ka?',
        english: 'Which do you think is better, this shirt or that shirt?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'こちらの方が素材がいいですよ。綿百パーセントです。',
        romaji: 'Kochira no hou ga sozai ga ii desu yo. Men hyaku paasento desu.',
        english: 'This one has better material. It\'s 100% cotton.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'でも、そちらの方がデザインが好きです。',
        romaji: 'Demo, sochira no hou ga dezain ga suki desu.',
        english: 'But I like the design of that one better.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'そちらはポリエステルですが、洗いやすいですよ。',
        romaji: 'Sochira wa poriesuteru desu ga, araiyasui desu yo.',
        english: 'That one is polyester, but it\'s easy to wash.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'なるほど。両方試着してから決めます。',
        romaji: 'Naruhodo. Ryouhou shichaku shite kara kimemasu.',
        english: 'I see. I\'ll decide after trying both on.',
      },
    ],
    vocabulary: [
      { japanese: '素材', romaji: 'sozai', english: 'Material / fabric', partOfSpeech: 'noun' },
      { japanese: '綿', romaji: 'men', english: 'Cotton', partOfSpeech: 'noun' },
      { japanese: 'デザイン', romaji: 'dezain', english: 'Design', partOfSpeech: 'noun' },
      { japanese: '両方', romaji: 'ryouhou', english: 'Both', partOfSpeech: 'noun' },
      { japanese: '決めます', romaji: 'kimemasu', english: 'To decide', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜の方が (no hou ga) — Comparison: This One Is More~',
        content: 'の方が is used for comparing two things. こちらの方がいい means "this one is better." Place the superior item before の方が.',
        example: { japanese: 'こちらの方が素材がいいです。', romaji: 'Kochira no hou ga sozai ga ii desu.', english: 'This one has better material.' },
      },
      {
        title: '〜やすい (yasui) — Easy to Do',
        content: 'Remove ます from a verb and add やすい to mean "easy to do." 洗います → 洗いやすい means "easy to wash." Opposite: にくい means "hard to do."',
        example: { japanese: '洗いやすいですよ。', romaji: 'Araiyasui desu yo.', english: 'It\'s easy to wash.' },
      },
    ],
  },

  // --- Lesson 7: Asking about price ---
  {
    id: 'clothing-store-07',
    topicId: 'clothing-store',
    title: 'Asking About Price',
    titleJp: '値段を聞く',
    description: 'Find out how much things cost',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、これはいくらですか？',
        romaji: 'Sumimasen, kore wa ikura desu ka?',
        english: 'Excuse me, how much is this?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'そちらは八千九百円です。税込みです。',
        romaji: 'Sochira wa hassen kyuuhyaku en desu. Zeikomi desu.',
        english: 'That is 8,900 yen. Tax included.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ちょっと高いですね。もう少し安いものはありますか？',
        romaji: 'Chotto takai desu ne. Mou sukoshi yasui mono wa arimasu ka?',
        english: 'That\'s a bit expensive. Do you have something a little cheaper?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'こちらは五千円です。デザインは似ていますよ。',
        romaji: 'Kochira wa gosen en desu. Dezain wa nite imasu yo.',
        english: 'This one is 5,000 yen. The design is similar.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいですね。その方が予算に合います。',
        romaji: 'Ii desu ne. Sono hou ga yosan ni aimasu.',
        english: 'That\'s nice. That fits my budget better.',
      },
    ],
    vocabulary: [
      { japanese: 'いくら', romaji: 'ikura', english: 'How much', partOfSpeech: 'pronoun' },
      { japanese: '税込み', romaji: 'zeikomi', english: 'Tax included', partOfSpeech: 'noun' },
      { japanese: '高い', romaji: 'takai', english: 'Expensive', partOfSpeech: 'i-adjective' },
      { japanese: '安い', romaji: 'yasui', english: 'Cheap / inexpensive', partOfSpeech: 'i-adjective' },
      { japanese: '予算', romaji: 'yosan', english: 'Budget', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: 'もう少し〜 (mou sukoshi) — A Little More~',
        content: 'もう少し means "a little more." もう少し安い means "a little cheaper." もう少し大きい means "a little bigger." Very useful for shopping.',
        example: { japanese: 'もう少し安いものはありますか？', romaji: 'Mou sukoshi yasui mono wa arimasu ka?', english: 'Is there something a little cheaper?' },
      },
      {
        title: '〜に合います (ni aimasu) — Fits / Matches',
        content: 'に合います means "fits" or "matches." 予算に合います means "fits my budget." サイズに合います means "fits the size."',
        example: { japanese: '予算に合います。', romaji: 'Yosan ni aimasu.', english: 'It fits my budget.' },
      },
    ],
  },

  // --- Lesson 8: Discounts and sales ---
  {
    id: 'clothing-store-08',
    topicId: 'clothing-store',
    title: 'Discounts & Sales',
    titleJp: 'セールと割引',
    description: 'Find deals and understand discounts',
    order: 8,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'このコーナーはセール中ですか？',
        romaji: 'Kono koonaa wa seeru-chuu desu ka?',
        english: 'Is this section on sale?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、今週は三割引きです。',
        romaji: 'Hai, konshuu wa sanwaribiki desu.',
        english: 'Yes, it\'s 30% off this week.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいですね。このコートも割引の対象ですか？',
        romaji: 'Ii desu ne. Kono kooto mo waribiki no taishou desu ka?',
        english: 'That\'s great. Is this coat also part of the discount?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、そちらも対象です。元の値段は一万円ですが、七千円になります。',
        romaji: 'Hai, sochira mo taishou desu. Moto no nedan wa ichiman en desu ga, nanasen en ni narimasu.',
        english: 'Yes, it\'s also included. The original price is 10,000 yen, but it\'ll be 7,000 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'お得ですね。これにします。',
        romaji: 'Otoku desu ne. Kore ni shimasu.',
        english: 'That\'s a great deal. I\'ll take this.',
      },
    ],
    vocabulary: [
      { japanese: 'セール', romaji: 'seeru', english: 'Sale', partOfSpeech: 'noun' },
      { japanese: '割引', romaji: 'waribiki', english: 'Discount', partOfSpeech: 'noun' },
      { japanese: '対象', romaji: 'taishou', english: 'Target / included (in promotion)', partOfSpeech: 'noun' },
      { japanese: '元の値段', romaji: 'moto no nedan', english: 'Original price', partOfSpeech: 'noun' },
      { japanese: 'お得', romaji: 'otoku', english: 'Good deal / bargain', partOfSpeech: 'na-adjective' },
    ],
    grammarNotes: [
      {
        title: '〜中 (chuu) — In the Middle Of / During',
        content: '中 after a noun means "during" or "in the middle of." セール中 means "on sale / during a sale." 工事中 means "under construction."',
        example: { japanese: 'セール中ですか？', romaji: 'Seeru-chuu desu ka?', english: 'Is it on sale?' },
      },
      {
        title: '〜割引き (waribiki) — Discount by Percentage',
        content: '割 means "10%." 三割引き means "30% off." 半額 (hangaku) means "half price." These are common terms during sales.',
        example: { japanese: '三割引きです。', romaji: 'Sanwaribiki desu.', english: 'It\'s 30% off.' },
      },
    ],
  },

  // --- Lesson 9: At the register ---
  {
    id: 'clothing-store-09',
    topicId: 'clothing-store',
    title: 'At the Register',
    titleJp: 'レジにて',
    description: 'Pay for your clothing purchases',
    order: 9,
    dialogue: [
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'こちらでよろしいですか？',
        romaji: 'Kochira de yoroshii desu ka?',
        english: 'Will this be everything?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、お願いします。プレゼント用に包んでいただけますか？',
        romaji: 'Hai, onegai shimasu. Purezento-you ni tsutsunde itadakemasu ka?',
        english: 'Yes, please. Could you gift-wrap it?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、かしこまりました。リボンはお付けしますか？',
        romaji: 'Hai, kashikomarimashita. Ribon wa otsuke shimasu ka?',
        english: 'Yes, certainly. Shall I add a ribbon?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、お願いします。カードで払います。',
        romaji: 'Hai, onegai shimasu. Kaado de haraimasu.',
        english: 'Yes, please. I\'ll pay by card.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'ありがとうございます。お買い上げありがとうございました。',
        romaji: 'Arigatou gozaimasu. Okaige arigatou gozaimashita.',
        english: 'Thank you. Thank you for your purchase.',
      },
    ],
    vocabulary: [
      { japanese: 'プレゼント用', romaji: 'purezento-you', english: 'For a gift', partOfSpeech: 'noun' },
      { japanese: '包む', romaji: 'tsutsumu', english: 'To wrap', partOfSpeech: 'verb' },
      { japanese: 'リボン', romaji: 'ribon', english: 'Ribbon', partOfSpeech: 'noun' },
      { japanese: '払います', romaji: 'haraimasu', english: 'To pay', partOfSpeech: 'verb' },
      { japanese: 'お買い上げ', romaji: 'okaige', english: 'Purchase (honorific)', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜用に (you ni) — For the Purpose Of',
        content: '用 means "for the purpose of." プレゼント用に means "for gift purposes." 仕事用 means "for work use."',
        example: { japanese: 'プレゼント用に包んでいただけますか？', romaji: 'Purezento-you ni tsutsunde itadakemasu ka?', english: 'Could you wrap it as a gift?' },
      },
      {
        title: '〜ていただけますか (te itadakemasu ka) — Could You Please (Humble)',
        content: 'て-form + いただけますか is one of the most polite ways to make a request. It literally asks "Could I humbly receive your doing this?"',
        example: { japanese: '包んでいただけますか？', romaji: 'Tsutsunde itadakemasu ka?', english: 'Could you please wrap it?' },
      },
    ],
  },

  // --- Lesson 10: Returns and exchanges ---
  {
    id: 'clothing-store-10',
    topicId: 'clothing-store',
    title: 'Returns & Exchanges',
    titleJp: '返品と交換',
    description: 'Handle returns and size exchanges',
    order: 10,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、先日買ったシャツを交換したいのですが。',
        romaji: 'Sumimasen, senjitsu katta shatsu wo koukan shitai no desu ga.',
        english: 'Excuse me, I\'d like to exchange a shirt I bought the other day.',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'どのような理由でしょうか？',
        romaji: 'Dono you na riyuu deshou ka?',
        english: 'What is the reason?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'サイズが少し小さかったです。Lサイズに交換できますか？',
        romaji: 'Saizu ga sukoshi chiisakatta desu. L saizu ni koukan dekimasu ka?',
        english: 'The size was a bit small. Can I exchange it for a large?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'レシートはお持ちですか？タグはついていますか？',
        romaji: 'Reshiito wa omochi desu ka? Tagu wa tsuite imasu ka?',
        english: 'Do you have the receipt? Is the tag still attached?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、両方あります。まだ一度も着ていません。',
        romaji: 'Hai, ryouhou arimasu. Mada ichido mo kite imasen.',
        english: 'Yes, I have both. I haven\'t worn it even once.',
      },
    ],
    vocabulary: [
      { japanese: '先日', romaji: 'senjitsu', english: 'The other day', partOfSpeech: 'noun' },
      { japanese: '交換', romaji: 'koukan', english: 'Exchange', partOfSpeech: 'noun' },
      { japanese: '小さかった', romaji: 'chiisakatta', english: 'Was small', partOfSpeech: 'i-adjective' },
      { japanese: 'タグ', romaji: 'tagu', english: 'Tag', partOfSpeech: 'noun' },
      { japanese: '一度も', romaji: 'ichido mo', english: 'Not even once', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: '一度も〜ていません (ichido mo ~ te imasen) — Not Even Once',
        content: '一度も + negative means "not even once." It emphasizes that something has never happened. 着ていません means "have not worn."',
        example: { japanese: 'まだ一度も着ていません。', romaji: 'Mada ichido mo kite imasen.', english: 'I haven\'t worn it even once.' },
      },
      {
        title: '〜に交換できますか (ni koukan dekimasu ka) — Can I Exchange For?',
        content: 'に marks what you want to exchange to. Lサイズに交換 means "exchange for L size." できますか asks if it\'s possible.',
        example: { japanese: 'Lサイズに交換できますか？', romaji: 'L saizu ni koukan dekimasu ka?', english: 'Can I exchange it for a large?' },
      },
    ],
  },
];

// ============================================================
// COMBINED LESSONS EXPORT
// ============================================================

export const lessons01to05: Lesson[] = [
  ...greetingsLessons,
  ...dailyRoutinesLessons,
  ...restaurantLessons,
  ...convenienceStoreLessons,
  ...clothingStoreLessons,
];
