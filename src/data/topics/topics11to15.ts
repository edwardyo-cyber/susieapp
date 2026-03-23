import { Topic, Lesson } from '../../types';

// ============================================================
// TOPICS 11-15
// ============================================================

export const topics11to15: Topic[] = [
  {
    id: 'doctor',
    title: 'At the Doctor',
    titleJp: '病院で',
    description: 'Communicate your health concerns and navigate medical visits',
    icon: '🏥',
    lessonIds: [
      'doctor-01', 'doctor-02', 'doctor-03', 'doctor-04', 'doctor-05',
      'doctor-06', 'doctor-07', 'doctor-08', 'doctor-09', 'doctor-10',
    ],
  },
  {
    id: 'phone',
    title: 'Phone Conversations',
    titleJp: '電話の会話',
    description: 'Handle phone calls, messages, and video chats in Japanese',
    icon: '📱',
    lessonIds: [
      'phone-01', 'phone-02', 'phone-03', 'phone-04', 'phone-05',
      'phone-06', 'phone-07', 'phone-08', 'phone-09', 'phone-10',
    ],
  },
  {
    id: 'bank-post',
    title: 'At the Bank & Post Office',
    titleJp: '銀行・郵便局で',
    description: 'Manage finances and send mail with confidence',
    icon: '🏦',
    lessonIds: [
      'bank-post-01', 'bank-post-02', 'bank-post-03', 'bank-post-04', 'bank-post-05',
      'bank-post-06', 'bank-post-07', 'bank-post-08', 'bank-post-09', 'bank-post-10',
    ],
  },
  {
    id: 'household',
    title: 'Daily Household',
    titleJp: '家事と生活',
    description: 'Talk about chores, cooking, and daily life at home',
    icon: '🏠',
    lessonIds: [
      'household-01', 'household-02', 'household-03', 'household-04', 'household-05',
      'household-06', 'household-07', 'household-08', 'household-09', 'household-10',
    ],
  },
  {
    id: 'hobbies',
    title: 'Hobbies & Interests',
    titleJp: '趣味と興味',
    description: 'Share your passions and discover new activities',
    icon: '🎨',
    lessonIds: [
      'hobbies-01', 'hobbies-02', 'hobbies-03', 'hobbies-04', 'hobbies-05',
      'hobbies-06', 'hobbies-07', 'hobbies-08', 'hobbies-09', 'hobbies-10',
    ],
  },
];

// ============================================================
// LESSONS
// ============================================================

export const lessons11to15: Lesson[] = [
  // ============================================================
  // TOPIC 11: AT THE DOCTOR (病院で)
  // ============================================================

  // --- Lesson 1: Making an Appointment ---
  {
    id: 'doctor-01',
    topicId: 'doctor',
    title: 'Making an Appointment',
    titleJp: '予約を取る',
    description: 'Learn to schedule a doctor\'s appointment by phone',
    order: 1,
    dialogue: [
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: 'はい、山田クリニックです。',
        romaji: 'Hai, Yamada kurinikku desu.',
        english: 'Yes, this is Yamada Clinic.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '予約をお願いしたいのですが。',
        romaji: 'Yoyaku o onegai shitai no desu ga.',
        english: 'I would like to make an appointment.',
      },
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: 'はい、いつがよろしいですか？',
        romaji: 'Hai, itsu ga yoroshii desu ka?',
        english: 'Sure, when would be good for you?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '明日の午前中は空いていますか？',
        romaji: 'Ashita no gozen-chuu wa aite imasu ka?',
        english: 'Is tomorrow morning available?',
      },
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: '十時はいかがですか？お名前をお願いします。',
        romaji: 'Juu-ji wa ikaga desu ka? Onamae o onegai shimasu.',
        english: 'How about ten o\'clock? May I have your name, please?',
      },
    ],
    vocabulary: [
      { japanese: '予約', romaji: 'yoyaku', english: 'Appointment / reservation', partOfSpeech: 'noun' },
      { japanese: '午前中', romaji: 'gozen-chuu', english: 'During the morning', partOfSpeech: 'noun' },
      { japanese: '空いている', romaji: 'aite iru', english: 'To be available / open', partOfSpeech: 'verb' },
      { japanese: 'いかが', romaji: 'ikaga', english: 'How about (polite)', partOfSpeech: 'adverb' },
    ],
    grammarNotes: [
      {
        title: '〜たいのですが (want to ~, but...)',
        content: 'Verb stem + たいのですが is a polite way to express a request. のですが softens the statement, making it sound humble.',
        example: { japanese: '予約をお願いしたいのですが。', romaji: 'Yoyaku o onegai shitai no desu ga.', english: 'I would like to make an appointment.' },
      },
      {
        title: '〜は空いていますか (Is ~ available?)',
        content: 'Time/date + は空いていますか asks whether a time slot is open. 空いている comes from the verb 空く (to be empty/available).',
        example: { japanese: '明日は空いていますか？', romaji: 'Ashita wa aite imasu ka?', english: 'Is tomorrow available?' },
      },
    ],
  },

  // --- Lesson 2: At Reception ---
  {
    id: 'doctor-02',
    topicId: 'doctor',
    title: 'At Reception',
    titleJp: '受付で',
    description: 'Check in at the clinic and fill out paperwork',
    order: 2,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、十時に予約したスミスです。',
        romaji: 'Sumimasen, juu-ji ni yoyaku shita Sumisu desu.',
        english: 'Excuse me, I\'m Smith. I have a ten o\'clock appointment.',
      },
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: 'スミスさんですね。保険証はお持ちですか？',
        romaji: 'Sumisu-san desu ne. Hoken-shou wa omochi desu ka?',
        english: 'Mr./Ms. Smith, right? Do you have your insurance card?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、ここにあります。',
        romaji: 'Hai, koko ni arimasu.',
        english: 'Yes, here it is.',
      },
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: 'ありがとうございます。この問診票に記入してください。',
        romaji: 'Arigatou gozaimasu. Kono monshin-hyou ni kinyuu shite kudasai.',
        english: 'Thank you. Please fill out this questionnaire.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'わかりました。書いたら受付に出せばいいですか？',
        romaji: 'Wakarimashita. Kaitara uketsuke ni daseba ii desu ka?',
        english: 'Understood. Should I hand it to reception when I\'m done?',
      },
    ],
    vocabulary: [
      { japanese: '保険証', romaji: 'hoken-shou', english: 'Insurance card', partOfSpeech: 'noun' },
      { japanese: '問診票', romaji: 'monshin-hyou', english: 'Medical questionnaire', partOfSpeech: 'noun' },
      { japanese: '記入する', romaji: 'kinyuu suru', english: 'To fill in / write in', partOfSpeech: 'verb' },
      { japanese: '受付', romaji: 'uketsuke', english: 'Reception', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜たら (When / After ~)',
        content: 'Verb た-form + ら expresses "when" or "after" something is done. It indicates a condition or sequence.',
        example: { japanese: '書いたら出してください。', romaji: 'Kaitara dashite kudasai.', english: 'Please submit it after you write it.' },
      },
      {
        title: '〜ばいいですか (Should I ~?)',
        content: 'Verb ば-form + いいですか is used to ask for advice or confirmation on what to do.',
        example: { japanese: '受付に出せばいいですか？', romaji: 'Uketsuke ni daseba ii desu ka?', english: 'Should I hand it to reception?' },
      },
    ],
  },

  // --- Lesson 3: Describing Symptoms - Cold/Fever ---
  {
    id: 'doctor-03',
    topicId: 'doctor',
    title: 'Describing Symptoms - Cold & Fever',
    titleJp: '症状を伝える：風邪・熱',
    description: 'Explain cold and fever symptoms to the doctor',
    order: 3,
    dialogue: [
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: 'どうしましたか？',
        romaji: 'Dou shimashita ka?',
        english: 'What seems to be the problem?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '昨日から熱があります。三十八度くらいです。',
        romaji: 'Kinou kara netsu ga arimasu. Sanjuu hachi do kurai desu.',
        english: 'I\'ve had a fever since yesterday. It\'s about 38 degrees.',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: '他に症状はありますか？',
        romaji: 'Hoka ni shoujou wa arimasu ka?',
        english: 'Do you have any other symptoms?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、喉が痛くて、咳も出ます。',
        romaji: 'Hai, nodo ga itakute, seki mo demasu.',
        english: 'Yes, my throat hurts and I also have a cough.',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: 'わかりました。風邪ですね。お薬を出しましょう。',
        romaji: 'Wakarimashita. Kaze desu ne. Okusuri o dashimashou.',
        english: 'I see. It\'s a cold. Let me prescribe some medicine.',
      },
    ],
    vocabulary: [
      { japanese: '熱', romaji: 'netsu', english: 'Fever', partOfSpeech: 'noun' },
      { japanese: '症状', romaji: 'shoujou', english: 'Symptom', partOfSpeech: 'noun' },
      { japanese: '喉', romaji: 'nodo', english: 'Throat', partOfSpeech: 'noun' },
      { japanese: '咳', romaji: 'seki', english: 'Cough', partOfSpeech: 'noun' },
      { japanese: '風邪', romaji: 'kaze', english: 'Cold (illness)', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜から (Since / From ~)',
        content: 'Time + から indicates a starting point in time. 昨日から means "since yesterday."',
        example: { japanese: '昨日から熱があります。', romaji: 'Kinou kara netsu ga arimasu.', english: 'I have had a fever since yesterday.' },
      },
      {
        title: '〜くて (Te-form of i-adjectives)',
        content: 'For i-adjectives, drop the final い and add くて to connect clauses. 痛い → 痛くて (hurts and...).',
        example: { japanese: '喉が痛くて、咳も出ます。', romaji: 'Nodo ga itakute, seki mo demasu.', english: 'My throat hurts and I also have a cough.' },
      },
    ],
  },

  // --- Lesson 4: Describing Pain ---
  {
    id: 'doctor-04',
    topicId: 'doctor',
    title: 'Describing Pain',
    titleJp: '痛みを伝える',
    description: 'Describe the location and type of pain you feel',
    order: 4,
    dialogue: [
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: 'どこが痛いですか？',
        romaji: 'Doko ga itai desu ka?',
        english: 'Where does it hurt?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'お腹の右側がずっと痛いです。',
        romaji: 'Onaka no migi-gawa ga zutto itai desu.',
        english: 'The right side of my stomach has been hurting continuously.',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: 'どんな痛みですか？鋭い痛みですか？',
        romaji: 'Donna itami desu ka? Surudoi itami desu ka?',
        english: 'What kind of pain is it? Is it a sharp pain?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいえ、鈍い痛みです。食べた後にひどくなります。',
        romaji: 'Iie, nibui itami desu. Tabeta ato ni hidoku narimasu.',
        english: 'No, it\'s a dull pain. It gets worse after eating.',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: 'わかりました。念のため検査をしましょう。',
        romaji: 'Wakarimashita. Nen no tame kensa o shimashou.',
        english: 'I see. Let\'s run some tests just to be safe.',
      },
    ],
    vocabulary: [
      { japanese: '痛み', romaji: 'itami', english: 'Pain', partOfSpeech: 'noun' },
      { japanese: '鋭い', romaji: 'surudoi', english: 'Sharp', partOfSpeech: 'i-adjective' },
      { japanese: '鈍い', romaji: 'nibui', english: 'Dull', partOfSpeech: 'i-adjective' },
      { japanese: '検査', romaji: 'kensa', english: 'Examination / test', partOfSpeech: 'noun' },
      { japanese: '念のため', romaji: 'nen no tame', english: 'Just in case', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜た後に (After doing ~)',
        content: 'Verb た-form + 後に means "after doing something." It marks a sequence of events.',
        example: { japanese: '食べた後に痛くなります。', romaji: 'Tabeta ato ni itaku narimasu.', english: 'It hurts after eating.' },
      },
      {
        title: '〜くなる (To become ~)',
        content: 'i-adjective stem + くなる means "to become [adjective]." ひどい → ひどくなる (to become worse).',
        example: { japanese: '痛みがひどくなります。', romaji: 'Itami ga hidoku narimasu.', english: 'The pain gets worse.' },
      },
    ],
  },

  // --- Lesson 5: At the Examination ---
  {
    id: 'doctor-05',
    topicId: 'doctor',
    title: 'At the Examination',
    titleJp: '診察を受ける',
    description: 'Understand instructions during a medical examination',
    order: 5,
    dialogue: [
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: 'では、診察しますね。シャツを上げてください。',
        romaji: 'Dewa, shinsatsu shimasu ne. Shatsu o agete kudasai.',
        english: 'Now, I\'ll examine you. Please lift your shirt.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、わかりました。',
        romaji: 'Hai, wakarimashita.',
        english: 'Yes, understood.',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: '深呼吸してください。はい、もう一度。',
        romaji: 'Shinkokyuu shite kudasai. Hai, mou ichido.',
        english: 'Please take a deep breath. Yes, one more time.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '先生、何か問題がありますか？',
        romaji: 'Sensei, nanika mondai ga arimasu ka?',
        english: 'Doctor, is there any problem?',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: '大丈夫ですよ。血圧も正常です。少し休めば治りますよ。',
        romaji: 'Daijoubu desu yo. Ketsuatsu mo seijou desu. Sukoshi yasumeba naorimasu yo.',
        english: 'You\'re fine. Your blood pressure is normal too. If you rest a bit, you\'ll recover.',
      },
    ],
    vocabulary: [
      { japanese: '診察', romaji: 'shinsatsu', english: 'Medical examination', partOfSpeech: 'noun' },
      { japanese: '深呼吸', romaji: 'shinkokyuu', english: 'Deep breath', partOfSpeech: 'noun' },
      { japanese: '血圧', romaji: 'ketsuatsu', english: 'Blood pressure', partOfSpeech: 'noun' },
      { japanese: '正常', romaji: 'seijou', english: 'Normal', partOfSpeech: 'na-adjective' },
      { japanese: '治る', romaji: 'naoru', english: 'To heal / recover', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜てください (Please do ~)',
        content: 'Verb て-form + ください is a polite request form. Doctors frequently use this to give instructions.',
        example: { japanese: '深呼吸してください。', romaji: 'Shinkokyuu shite kudasai.', english: 'Please take a deep breath.' },
      },
      {
        title: '〜ば (If ~)',
        content: 'The ば conditional form expresses "if." 休む → 休めば (if you rest). It implies that the result naturally follows.',
        example: { japanese: '休めば治りますよ。', romaji: 'Yasumeba naorimasu yo.', english: 'If you rest, you will recover.' },
      },
    ],
  },

  // --- Lesson 6: Getting a Prescription ---
  {
    id: 'doctor-06',
    topicId: 'doctor',
    title: 'Getting a Prescription',
    titleJp: '処方箋をもらう',
    description: 'Receive and understand a prescription from your doctor',
    order: 6,
    dialogue: [
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: '薬を三種類出しますね。',
        romaji: 'Kusuri o san-shurui dashimasu ne.',
        english: 'I\'ll prescribe three types of medicine.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'どのように飲めばいいですか？',
        romaji: 'Dono you ni nomeba ii desu ka?',
        english: 'How should I take them?',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: 'この白い薬は毎食後に一錠ずつ飲んでください。',
        romaji: 'Kono shiroi kusuri wa maishoku-go ni ichijou zutsu nonde kudasai.',
        english: 'Take one of these white pills after each meal.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'わかりました。何日分ですか？',
        romaji: 'Wakarimashita. Nan-nichi-bun desu ka?',
        english: 'Understood. How many days\' worth is this?',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: '五日分です。飲み終わっても良くならなければ、また来てください。',
        romaji: 'Itsuka-bun desu. Nomi-owatte mo yoku naranareba, mata kite kudasai.',
        english: 'Five days\' worth. If you don\'t improve after finishing them, please come again.',
      },
    ],
    vocabulary: [
      { japanese: '処方箋', romaji: 'shohousen', english: 'Prescription', partOfSpeech: 'noun' },
      { japanese: '薬', romaji: 'kusuri', english: 'Medicine', partOfSpeech: 'noun' },
      { japanese: '毎食後', romaji: 'maishoku-go', english: 'After each meal', partOfSpeech: 'noun' },
      { japanese: '一錠', romaji: 'ichijou', english: 'One tablet', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜ずつ (Each / At a time)',
        content: 'Number + ずつ means "each" or "at a time." 一錠ずつ means "one tablet at a time."',
        example: { japanese: '一錠ずつ飲んでください。', romaji: 'Ichijou zutsu nonde kudasai.', english: 'Please take one tablet at a time.' },
      },
      {
        title: '〜ても (Even if ~)',
        content: 'Verb て-form + も means "even if" or "even though." 飲み終わっても = "even after finishing taking."',
        example: { japanese: '飲み終わっても良くならなければ来てください。', romaji: 'Nomi-owatte mo yoku naranareba kite kudasai.', english: 'If you don\'t improve even after finishing, please come.' },
      },
    ],
  },

  // --- Lesson 7: At the Pharmacy ---
  {
    id: 'doctor-07',
    topicId: 'doctor',
    title: 'At the Pharmacy',
    titleJp: '薬局で',
    description: 'Pick up medicine and understand pharmacist instructions',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、処方箋をお願いします。',
        romaji: 'Sumimasen, shohousen o onegai shimasu.',
        english: 'Excuse me, here is my prescription.',
      },
      {
        speaker: 'Pharmacist',
        speakerJp: '薬剤師',
        japanese: 'はい、少々お待ちください。お薬の準備をします。',
        romaji: 'Hai, shoushou omachi kudasai. Okusuri no junbi o shimasu.',
        english: 'Yes, please wait a moment. I\'ll prepare your medicine.',
      },
      {
        speaker: 'Pharmacist',
        speakerJp: '薬剤師',
        japanese: 'お待たせしました。こちらが食後の薬で、こちらが寝る前の薬です。',
        romaji: 'Omatase shimashita. Kochira ga shokugo no kusuri de, kochira ga neru mae no kusuri desu.',
        english: 'Sorry for the wait. These are for after meals, and these are for before bed.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '副作用はありますか？',
        romaji: 'Fukusayou wa arimasu ka?',
        english: 'Are there any side effects?',
      },
      {
        speaker: 'Pharmacist',
        speakerJp: '薬剤師',
        japanese: 'この薬は眠くなることがありますので、運転はしないでください。',
        romaji: 'Kono kusuri wa nemuku naru koto ga arimasu node, unten wa shinaide kudasai.',
        english: 'This medicine may cause drowsiness, so please don\'t drive.',
      },
    ],
    vocabulary: [
      { japanese: '薬局', romaji: 'yakkyoku', english: 'Pharmacy', partOfSpeech: 'noun' },
      { japanese: '薬剤師', romaji: 'yakuzaishi', english: 'Pharmacist', partOfSpeech: 'noun' },
      { japanese: '副作用', romaji: 'fukusayou', english: 'Side effect', partOfSpeech: 'noun' },
      { japanese: '運転', romaji: 'unten', english: 'Driving', partOfSpeech: 'noun' },
      { japanese: '眠い', romaji: 'nemui', english: 'Sleepy', partOfSpeech: 'i-adjective' },
    ],
    grammarNotes: [
      {
        title: '〜ことがある (There are times when ~)',
        content: 'Verb dictionary form + ことがある means "it sometimes happens that ~" or "there are times when ~." Used for possibilities.',
        example: { japanese: '眠くなることがあります。', romaji: 'Nemuku naru koto ga arimasu.', english: 'It may cause drowsiness.' },
      },
      {
        title: '〜ないでください (Please don\'t ~)',
        content: 'Verb ない-form + でください is a polite way to ask someone not to do something.',
        example: { japanese: '運転はしないでください。', romaji: 'Unten wa shinaide kudasai.', english: 'Please don\'t drive.' },
      },
    ],
  },

  // --- Lesson 8: Allergies ---
  {
    id: 'doctor-08',
    topicId: 'doctor',
    title: 'Allergies',
    titleJp: 'アレルギー',
    description: 'Discuss allergies and sensitivities with medical staff',
    order: 8,
    dialogue: [
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: '何かアレルギーはありますか？',
        romaji: 'Nanika arerugii wa arimasu ka?',
        english: 'Do you have any allergies?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、花粉症があります。春になるとくしゃみが止まりません。',
        romaji: 'Hai, kafunshou ga arimasu. Haru ni naru to kushami ga tomarimasen.',
        english: 'Yes, I have hay fever. When spring comes, I can\'t stop sneezing.',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: '薬のアレルギーはありますか？',
        romaji: 'Kusuri no arerugii wa arimasu ka?',
        english: 'Do you have any drug allergies?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ペニシリンにアレルギーがあります。前に発疹が出ました。',
        romaji: 'Penishirin ni arerugii ga arimasu. Mae ni hasshin ga demashita.',
        english: 'I\'m allergic to penicillin. I got a rash before.',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: 'わかりました。カルテに書いておきますね。別の薬を処方します。',
        romaji: 'Wakarimashita. Karute ni kaite okimasu ne. Betsu no kusuri o shohou shimasu.',
        english: 'Understood. I\'ll note it in your chart. I\'ll prescribe a different medicine.',
      },
    ],
    vocabulary: [
      { japanese: 'アレルギー', romaji: 'arerugii', english: 'Allergy', partOfSpeech: 'noun' },
      { japanese: '花粉症', romaji: 'kafunshou', english: 'Hay fever', partOfSpeech: 'noun' },
      { japanese: 'くしゃみ', romaji: 'kushami', english: 'Sneeze', partOfSpeech: 'noun' },
      { japanese: '発疹', romaji: 'hasshin', english: 'Rash', partOfSpeech: 'noun' },
      { japanese: 'カルテ', romaji: 'karute', english: 'Medical chart', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜と (When / Whenever ~)',
        content: 'Verb dictionary form + と expresses a natural consequence or habit. "When X happens, Y always follows."',
        example: { japanese: '春になるとくしゃみが出ます。', romaji: 'Haru ni naru to kushami ga demasu.', english: 'When spring comes, I sneeze.' },
      },
      {
        title: '〜ておく (To do in advance)',
        content: 'Verb て-form + おく means to do something in advance or for future reference. 書いておく = write it down (for later).',
        example: { japanese: 'カルテに書いておきます。', romaji: 'Karute ni kaite okimasu.', english: 'I\'ll note it in the chart (for reference).' },
      },
    ],
  },

  // --- Lesson 9: Dental Visit ---
  {
    id: 'doctor-09',
    topicId: 'doctor',
    title: 'Dental Visit',
    titleJp: '歯医者で',
    description: 'Communicate at the dentist about tooth problems',
    order: 9,
    dialogue: [
      {
        speaker: 'Dentist',
        speakerJp: '歯医者',
        japanese: 'どうされましたか？',
        romaji: 'Dou saremashita ka?',
        english: 'What brings you in today?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '奥歯が痛いです。冷たいものを食べると特に痛みます。',
        romaji: 'Okuba ga itai desu. Tsumetai mono o taberu to toku ni itamimasu.',
        english: 'My back tooth hurts. It especially hurts when I eat cold things.',
      },
      {
        speaker: 'Dentist',
        speakerJp: '歯医者',
        japanese: '口を大きく開けてください。ああ、虫歯がありますね。',
        romaji: 'Kuchi o ookiku akete kudasai. Aa, mushiba ga arimasu ne.',
        english: 'Please open your mouth wide. Ah, you have a cavity.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '治療は痛いですか？少し心配です。',
        romaji: 'Chiryou wa itai desu ka? Sukoshi shinpai desu.',
        english: 'Will the treatment hurt? I\'m a little worried.',
      },
      {
        speaker: 'Dentist',
        speakerJp: '歯医者',
        japanese: '麻酔をしますので、痛くないですよ。安心してください。',
        romaji: 'Masui o shimasu node, itakunai desu yo. Anshin shite kudasai.',
        english: 'I\'ll use anesthesia, so it won\'t hurt. Please don\'t worry.',
      },
    ],
    vocabulary: [
      { japanese: '奥歯', romaji: 'okuba', english: 'Back tooth / molar', partOfSpeech: 'noun' },
      { japanese: '虫歯', romaji: 'mushiba', english: 'Cavity / tooth decay', partOfSpeech: 'noun' },
      { japanese: '治療', romaji: 'chiryou', english: 'Treatment', partOfSpeech: 'noun' },
      { japanese: '麻酔', romaji: 'masui', english: 'Anesthesia', partOfSpeech: 'noun' },
      { japanese: '安心', romaji: 'anshin', english: 'Relief / peace of mind', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜ので (Because ~)',
        content: 'Clause + ので gives a reason or cause in a polite, soft way. It is slightly more formal than から.',
        example: { japanese: '麻酔をしますので痛くないです。', romaji: 'Masui o shimasu node itakunai desu.', english: 'It won\'t hurt because I\'ll use anesthesia.' },
      },
      {
        title: '〜く + ない (Negative i-adjective)',
        content: 'To negate an i-adjective, replace い with くない. 痛い → 痛くない (not painful).',
        example: { japanese: '痛くないですよ。', romaji: 'Itakunai desu yo.', english: 'It won\'t hurt.' },
      },
    ],
  },

  // --- Lesson 10: Follow-up Visit ---
  {
    id: 'doctor-10',
    topicId: 'doctor',
    title: 'Follow-up Visit',
    titleJp: '再診',
    description: 'Report your recovery progress at a follow-up appointment',
    order: 10,
    dialogue: [
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: 'その後、調子はいかがですか？',
        romaji: 'Sonogo, choushi wa ikaga desu ka?',
        english: 'How have you been feeling since then?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'おかげさまで、だいぶ良くなりました。',
        romaji: 'Okagesamade, daibu yoku narimashita.',
        english: 'Thanks to you, I\'ve gotten much better.',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: 'それはよかったです。薬はちゃんと飲んでいますか？',
        romaji: 'Sore wa yokatta desu. Kusuri wa chanto nonde imasu ka?',
        english: 'That\'s good to hear. Have you been taking the medicine properly?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、毎日飲んでいます。でも、まだ少し咳が残っています。',
        romaji: 'Hai, mainichi nonde imasu. Demo, mada sukoshi seki ga nokotte imasu.',
        english: 'Yes, I\'ve been taking it every day. But I still have a slight cough.',
      },
      {
        speaker: 'Doctor',
        speakerJp: '医者',
        japanese: 'もう少し薬を続けてください。来週もう一度来てくださいね。',
        romaji: 'Mou sukoshi kusuri o tsuzukete kudasai. Raishuu mou ichido kite kudasai ne.',
        english: 'Please continue the medicine a bit longer. Come again next week, okay?',
      },
    ],
    vocabulary: [
      { japanese: '再診', romaji: 'saishin', english: 'Follow-up visit', partOfSpeech: 'noun' },
      { japanese: '調子', romaji: 'choushi', english: 'Condition / how one feels', partOfSpeech: 'noun' },
      { japanese: 'おかげさまで', romaji: 'okagesamade', english: 'Thanks to (you/that)', partOfSpeech: 'phrase' },
      { japanese: '続ける', romaji: 'tsuzukeru', english: 'To continue', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜ている (Ongoing state)',
        content: 'Verb て-form + いる expresses an ongoing action or resulting state. 飲んでいます = "I have been taking."',
        example: { japanese: '毎日飲んでいます。', romaji: 'Mainichi nonde imasu.', english: 'I have been taking it every day.' },
      },
      {
        title: 'まだ (Still)',
        content: 'まだ means "still" when used with affirmative verbs. It indicates something is continuing.',
        example: { japanese: 'まだ咳が残っています。', romaji: 'Mada seki ga nokotte imasu.', english: 'I still have a cough.' },
      },
    ],
  },

  // ============================================================
  // TOPIC 12: PHONE CONVERSATIONS (電話の会話)
  // ============================================================

  // --- Lesson 1: Answering the Phone ---
  {
    id: 'phone-01',
    topicId: 'phone',
    title: 'Answering the Phone',
    titleJp: '電話に出る',
    description: 'Learn standard phone greetings and responses',
    order: 1,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、もしもし。スミスです。',
        romaji: 'Hai, moshimoshi. Sumisu desu.',
        english: 'Hello. This is Smith.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: 'もしもし、田中です。お忙しいところすみません。',
        romaji: 'Moshimoshi, Tanaka desu. Oisogashii tokoro sumimasen.',
        english: 'Hello, this is Tanaka. Sorry to bother you when you\'re busy.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいえ、大丈夫ですよ。どうしましたか？',
        romaji: 'Iie, daijoubu desu yo. Dou shimashita ka?',
        english: 'No, it\'s fine. What\'s up?',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: '明日の会議の時間について確認したいのですが。',
        romaji: 'Ashita no kaigi no jikan ni tsuite kakunin shitai no desu ga.',
        english: 'I wanted to confirm the time of tomorrow\'s meeting.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '明日は午後二時からです。場所は三階の会議室です。',
        romaji: 'Ashita wa gogo ni-ji kara desu. Basho wa san-gai no kaigi-shitsu desu.',
        english: 'It\'s from 2 PM tomorrow. The location is the meeting room on the third floor.',
      },
    ],
    vocabulary: [
      { japanese: 'もしもし', romaji: 'moshimoshi', english: 'Hello (on phone)', partOfSpeech: 'interjection' },
      { japanese: '会議', romaji: 'kaigi', english: 'Meeting', partOfSpeech: 'noun' },
      { japanese: '確認', romaji: 'kakunin', english: 'Confirmation', partOfSpeech: 'noun' },
      { japanese: '会議室', romaji: 'kaigi-shitsu', english: 'Meeting room', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: 'もしもし (Phone greeting)',
        content: 'もしもし is used exclusively for phone conversations, similar to "Hello?" in English. It is used when answering or when checking if someone is still on the line.',
        example: { japanese: 'もしもし、田中です。', romaji: 'Moshimoshi, Tanaka desu.', english: 'Hello, this is Tanaka.' },
      },
      {
        title: '〜について (About / Regarding ~)',
        content: 'Noun + について means "about" or "regarding." It is used to introduce a topic of conversation.',
        example: { japanese: '会議の時間について確認したいです。', romaji: 'Kaigi no jikan ni tsuite kakunin shitai desu.', english: 'I want to confirm about the meeting time.' },
      },
    ],
  },

  // --- Lesson 2: Making a Call ---
  {
    id: 'phone-02',
    topicId: 'phone',
    title: 'Making a Call',
    titleJp: '電話をかける',
    description: 'Initiate a phone call and ask for someone',
    order: 2,
    dialogue: [
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: 'はい、ABC商事でございます。',
        romaji: 'Hai, ABC shouji de gozaimasu.',
        english: 'Yes, this is ABC Trading.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'お世話になっております。スミスと申しますが、鈴木さんはいらっしゃいますか？',
        romaji: 'Osewa ni natte orimasu. Sumisu to moushimasu ga, Suzuki-san wa irasshaimasu ka?',
        english: 'Thank you for your continued support. My name is Smith. Is Mr./Ms. Suzuki available?',
      },
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: '少々お待ちください。おつなぎします。',
        romaji: 'Shoushou omachi kudasai. Otsunagi shimasu.',
        english: 'Please hold for a moment. I\'ll connect you.',
      },
      {
        speaker: 'Suzuki',
        speakerJp: '鈴木さん',
        japanese: 'お電話ありがとうございます。鈴木です。',
        romaji: 'Odenwa arigatou gozaimasu. Suzuki desu.',
        english: 'Thank you for calling. This is Suzuki.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '鈴木さん、先日の件でお電話しました。',
        romaji: 'Suzuki-san, senjitsu no ken de odenwa shimashita.',
        english: 'Mr./Ms. Suzuki, I\'m calling about the matter from the other day.',
      },
    ],
    vocabulary: [
      { japanese: 'お世話になっております', romaji: 'osewa ni natte orimasu', english: 'Thank you for your support (business)', partOfSpeech: 'phrase' },
      { japanese: '申す', romaji: 'mousu', english: 'To say (humble)', partOfSpeech: 'verb' },
      { japanese: 'いらっしゃる', romaji: 'irassharu', english: 'To be (honorific)', partOfSpeech: 'verb' },
      { japanese: '先日', romaji: 'senjitsu', english: 'The other day', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜と申します (My name is ~ [humble])',
        content: '〜と申します is the humble form of 〜と言います. Use it when introducing yourself in business or formal settings.',
        example: { japanese: 'スミスと申します。', romaji: 'Sumisu to moushimasu.', english: 'My name is Smith.' },
      },
      {
        title: 'いらっしゃいますか (Is [someone] there? [honorific])',
        content: 'いらっしゃる is the honorific form of いる (to be). Use it when asking about someone of higher status.',
        example: { japanese: '鈴木さんはいらっしゃいますか？', romaji: 'Suzuki-san wa irasshaimasu ka?', english: 'Is Mr./Ms. Suzuki available?' },
      },
    ],
  },

  // --- Lesson 3: Leaving a Message ---
  {
    id: 'phone-03',
    topicId: 'phone',
    title: 'Leaving a Message',
    titleJp: '伝言を残す',
    description: 'Leave a phone message when someone is unavailable',
    order: 3,
    dialogue: [
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: '申し訳ございません。鈴木はただいま外出しております。',
        romaji: 'Moushiwake gozaimasen. Suzuki wa tadaima gaishutsu shite orimasu.',
        english: 'I\'m sorry. Suzuki is currently out of the office.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そうですか。何時頃お戻りですか？',
        romaji: 'Sou desu ka. Nanji goro omodori desu ka?',
        english: 'I see. What time will he/she be back?',
      },
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: '三時頃には戻る予定です。伝言はございますか？',
        romaji: 'San-ji goro ni wa modoru yotei desu. Dengon wa gozaimasu ka?',
        english: 'He/she is expected back around 3. Would you like to leave a message?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'では、お電話をいただけるようお伝えいただけますか？',
        romaji: 'Dewa, odenwa o itadakeru you otsutae itadakemasu ka?',
        english: 'Then, could you tell him/her to call me back?',
      },
      {
        speaker: 'Receptionist',
        speakerJp: '受付',
        japanese: 'かしこまりました。お電話番号をお願いいたします。',
        romaji: 'Kashikomarimashita. Odenwa-bangou o onegai itashimasu.',
        english: 'Certainly. May I have your phone number, please?',
      },
    ],
    vocabulary: [
      { japanese: '伝言', romaji: 'dengon', english: 'Message', partOfSpeech: 'noun' },
      { japanese: '外出', romaji: 'gaishutsu', english: 'Going out / being out', partOfSpeech: 'noun' },
      { japanese: '戻る', romaji: 'modoru', english: 'To return', partOfSpeech: 'verb' },
      { japanese: '予定', romaji: 'yotei', english: 'Schedule / plan', partOfSpeech: 'noun' },
      { japanese: 'かしこまりました', romaji: 'kashikomarimashita', english: 'Certainly (very polite)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜ていただけますか (Could you ~ for me?)',
        content: 'Verb て-form + いただけますか is a very polite way to make a request. It is more formal than てもらえますか.',
        example: { japanese: 'お伝えいただけますか？', romaji: 'Otsutae itadakemasu ka?', english: 'Could you convey the message?' },
      },
      {
        title: '〜ように (So that ~)',
        content: 'Verb dictionary form + ように is used to express purpose: "so that [something happens]."',
        example: { japanese: 'お電話をいただけるようお伝えください。', romaji: 'Odenwa o itadakeru you otsutae kudasai.', english: 'Please tell them to call me.' },
      },
    ],
  },

  // --- Lesson 4: Wrong Number ---
  {
    id: 'phone-04',
    topicId: 'phone',
    title: 'Wrong Number',
    titleJp: '間違い電話',
    description: 'Handle a wrong number situation politely',
    order: 4,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'もしもし、佐藤さんのお宅ですか？',
        romaji: 'Moshimoshi, Satou-san no otaku desu ka?',
        english: 'Hello, is this the Sato residence?',
      },
      {
        speaker: 'Stranger',
        speakerJp: '知らない人',
        japanese: 'いいえ、違いますよ。番号をお間違えではないですか？',
        romaji: 'Iie, chigaimasu yo. Bangou o omachigae dewa nai desu ka?',
        english: 'No, it\'s not. Don\'t you have the wrong number?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'あ、すみません！間違えました。失礼しました。',
        romaji: 'A, sumimasen! Machigaemashita. Shitsurei shimashita.',
        english: 'Oh, sorry! I made a mistake. Excuse me.',
      },
      {
        speaker: 'Stranger',
        speakerJp: '知らない人',
        japanese: 'いいえ、大丈夫ですよ。',
        romaji: 'Iie, daijoubu desu yo.',
        english: 'No worries, it\'s fine.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'もう一度番号を確認してかけ直します。どうもすみませんでした。',
        romaji: 'Mou ichido bangou o kakunin shite kake-naoshimasu. Doumo sumimasen deshita.',
        english: 'I\'ll check the number again and call back. I\'m very sorry.',
      },
    ],
    vocabulary: [
      { japanese: '間違い電話', romaji: 'machigai denwa', english: 'Wrong number', partOfSpeech: 'noun' },
      { japanese: '間違える', romaji: 'machigaeru', english: 'To make a mistake', partOfSpeech: 'verb' },
      { japanese: 'かけ直す', romaji: 'kake-naosu', english: 'To call again', partOfSpeech: 'verb' },
      { japanese: '失礼しました', romaji: 'shitsurei shimashita', english: 'Excuse me (apology)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜直す (To redo ~)',
        content: 'Verb stem + 直す means to do something again or redo it. かける → かけ直す (to call again).',
        example: { japanese: 'かけ直します。', romaji: 'Kake-naoshimasu.', english: 'I\'ll call again.' },
      },
      {
        title: '〜ではないですか (Isn\'t it ~?)',
        content: 'Noun + ではないですか is a polite way to suggest or confirm something, meaning "isn\'t it ~?"',
        example: { japanese: '番号をお間違えではないですか？', romaji: 'Bangou o omachigae dewa nai desu ka?', english: 'Don\'t you have the wrong number?' },
      },
    ],
  },

  // --- Lesson 5: Making a Reservation by Phone ---
  {
    id: 'phone-05',
    topicId: 'phone',
    title: 'Making a Reservation by Phone',
    titleJp: '電話で予約する',
    description: 'Book a restaurant or service over the phone',
    order: 5,
    dialogue: [
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: 'はい、レストランさくらでございます。',
        romaji: 'Hai, resutoran Sakura de gozaimasu.',
        english: 'Yes, this is Restaurant Sakura.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '今週の土曜日に予約をしたいのですが。四人で七時は可能ですか？',
        romaji: 'Konshuu no doyoubi ni yoyaku o shitai no desu ga. Yonin de shichi-ji wa kanou desu ka?',
        english: 'I\'d like to make a reservation for this Saturday. Is 7 PM for four people possible?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '少々お待ちください。はい、お席ご用意できます。',
        romaji: 'Shoushou omachi kudasai. Hai, oseki goyoui dekimasu.',
        english: 'Please wait a moment. Yes, we can prepare seats for you.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。個室はありますか？',
        romaji: 'Arigatou gozaimasu. Koshitsu wa arimasu ka?',
        english: 'Thank you. Do you have a private room?',
      },
      {
        speaker: 'Staff',
        speakerJp: '店員',
        japanese: '個室は追加料金がかかりますが、ご用意できますよ。お名前とお電話番号をお願いします。',
        romaji: 'Koshitsu wa tsuika ryoukin ga kakarimasu ga, goyoui dekimasu yo. Onamae to odenwa-bangou o onegai shimasu.',
        english: 'The private room has an extra charge, but we can arrange it. May I have your name and phone number?',
      },
    ],
    vocabulary: [
      { japanese: '可能', romaji: 'kanou', english: 'Possible', partOfSpeech: 'na-adjective' },
      { japanese: '個室', romaji: 'koshitsu', english: 'Private room', partOfSpeech: 'noun' },
      { japanese: '追加料金', romaji: 'tsuika ryoukin', english: 'Additional charge', partOfSpeech: 'noun' },
      { japanese: '用意する', romaji: 'youi suru', english: 'To prepare', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜は可能ですか (Is ~ possible?)',
        content: 'Noun/phrase + は可能ですか is a polite way to ask if something is possible or available.',
        example: { japanese: '七時は可能ですか？', romaji: 'Shichi-ji wa kanou desu ka?', english: 'Is seven o\'clock possible?' },
      },
      {
        title: '〜がかかる (It costs / takes ~)',
        content: 'Noun + がかかる means something costs (money) or takes (time). 料金がかかる = "it costs money."',
        example: { japanese: '追加料金がかかります。', romaji: 'Tsuika ryoukin ga kakarimasu.', english: 'There is an additional charge.' },
      },
    ],
  },

  // --- Lesson 6: Calling Customer Service ---
  {
    id: 'phone-06',
    topicId: 'phone',
    title: 'Calling Customer Service',
    titleJp: 'お客様センターに電話する',
    description: 'Navigate customer service calls for help or complaints',
    order: 6,
    dialogue: [
      {
        speaker: 'Operator',
        speakerJp: 'オペレーター',
        japanese: 'お電話ありがとうございます。カスタマーサービスです。ご用件をお伺いします。',
        romaji: 'Odenwa arigatou gozaimasu. Kasutamaa saabisu desu. Goyouken o oukagai shimasu.',
        english: 'Thank you for calling. This is customer service. How may I help you?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '先週買った商品が壊れていたのですが。',
        romaji: 'Senshuu katta shouhin ga kowarete ita no desu ga.',
        english: 'The product I bought last week was broken.',
      },
      {
        speaker: 'Operator',
        speakerJp: 'オペレーター',
        japanese: '大変申し訳ございません。注文番号をお教えいただけますか？',
        romaji: 'Taihen moushiwake gozaimasen. Chuumon-bangou o ooshie itadakemasu ka?',
        english: 'We are very sorry. Could you tell me your order number?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '注文番号は12345です。交換か返金をお願いしたいのですが。',
        romaji: 'Chuumon-bangou wa ichi-ni-san-yon-go desu. Koukan ka henkin o onegai shitai no desu ga.',
        english: 'The order number is 12345. I\'d like an exchange or refund.',
      },
      {
        speaker: 'Operator',
        speakerJp: 'オペレーター',
        japanese: '承知しました。新しい商品をお送りいたします。',
        romaji: 'Shouchi shimashita. Atarashii shouhin o ookuriitashimasu.',
        english: 'Understood. We will send you a new product.',
      },
    ],
    vocabulary: [
      { japanese: '商品', romaji: 'shouhin', english: 'Product', partOfSpeech: 'noun' },
      { japanese: '注文番号', romaji: 'chuumon-bangou', english: 'Order number', partOfSpeech: 'noun' },
      { japanese: '交換', romaji: 'koukan', english: 'Exchange', partOfSpeech: 'noun' },
      { japanese: '返金', romaji: 'henkin', english: 'Refund', partOfSpeech: 'noun' },
      { japanese: '承知しました', romaji: 'shouchi shimashita', english: 'Understood (very polite)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜ていた (Past continuous / state)',
        content: 'Verb て-form + いた describes a past ongoing state. 壊れていた means "was (already) broken."',
        example: { japanese: '商品が壊れていました。', romaji: 'Shouhin ga kowarete imashita.', english: 'The product was broken.' },
      },
      {
        title: '〜か〜 (Or)',
        content: 'Noun + か + noun means "or" when listing choices.',
        example: { japanese: '交換か返金をお願いします。', romaji: 'Koukan ka henkin o onegai shimasu.', english: 'I would like an exchange or refund.' },
      },
    ],
  },

  // --- Lesson 7: Phone Trouble ---
  {
    id: 'phone-07',
    topicId: 'phone',
    title: 'Phone Trouble',
    titleJp: '電話のトラブル',
    description: 'Handle bad connections and phone problems',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、よく聞こえません。もう少し大きい声でお願いします。',
        romaji: 'Sumimasen, yoku kikoemasen. Mou sukoshi ookii koe de onegai shimasu.',
        english: 'Sorry, I can\'t hear you well. Could you speak a little louder?',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: 'すみません。これでどうですか？電波が悪いようですね。',
        romaji: 'Sumimasen. Kore de dou desu ka? Denpa ga warui you desu ne.',
        english: 'Sorry. How about now? The signal seems bad.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'まだ少し途切れています。かけ直しましょうか？',
        romaji: 'Mada sukoshi togirete imasu. Kake-naoshimashou ka?',
        english: 'It\'s still cutting out a bit. Shall I call back?',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: 'お願いします。五分後にかけ直してもらえますか？',
        romaji: 'Onegai shimasu. Go-fun go ni kake-naoshite moraemasu ka?',
        english: 'Please. Could you call back in five minutes?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、わかりました。五分後にかけ直しますね。',
        romaji: 'Hai, wakarimashita. Go-fun go ni kake-naoshimasu ne.',
        english: 'Sure, understood. I\'ll call back in five minutes.',
      },
    ],
    vocabulary: [
      { japanese: '聞こえる', romaji: 'kikoeru', english: 'To be audible / can hear', partOfSpeech: 'verb' },
      { japanese: '電波', romaji: 'denpa', english: 'Signal / reception', partOfSpeech: 'noun' },
      { japanese: '途切れる', romaji: 'togireru', english: 'To cut out / break off', partOfSpeech: 'verb' },
      { japanese: '声', romaji: 'koe', english: 'Voice', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜ようです (It seems ~)',
        content: 'Clause + ようです expresses an inference or observation. 電波が悪いようです means "the signal seems bad."',
        example: { japanese: '電波が悪いようです。', romaji: 'Denpa ga warui you desu.', english: 'The signal seems bad.' },
      },
      {
        title: '〜ましょうか (Shall I / we ~?)',
        content: 'Verb stem + ましょうか is used to offer to do something or to suggest doing something together.',
        example: { japanese: 'かけ直しましょうか？', romaji: 'Kake-naoshimashou ka?', english: 'Shall I call back?' },
      },
    ],
  },

  // --- Lesson 8: Video Call ---
  {
    id: 'phone-08',
    topicId: 'phone',
    title: 'Video Call',
    titleJp: 'ビデオ通話',
    description: 'Participate in a video call with common phrases',
    order: 8,
    dialogue: [
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: '皆さん、聞こえますか？見えますか？',
        romaji: 'Minasan, kikoemasu ka? Miemasu ka?',
        english: 'Everyone, can you hear me? Can you see me?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、よく見えます。でも音声が少し遅れています。',
        romaji: 'Hai, yoku miemasu. Demo onsei ga sukoshi okurete imasu.',
        english: 'Yes, I can see you well. But the audio is a little delayed.',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'カメラをオフにすると改善するかもしれません。',
        romaji: 'Kamera o ofu ni suru to kaizen suru kamoshiremasen.',
        english: 'Turning off the camera might help.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '画面を共有してもいいですか？資料を見せたいのですが。',
        romaji: 'Gamen o kyouyuu shite mo ii desu ka? Shiryou o misetai no desu ga.',
        english: 'May I share my screen? I\'d like to show the materials.',
      },
      {
        speaker: 'Colleague',
        speakerJp: '同僚',
        japanese: 'はい、どうぞ。皆さん、ミュートにしてください。',
        romaji: 'Hai, douzo. Minasan, myuuto ni shite kudasai.',
        english: 'Yes, please go ahead. Everyone, please mute yourselves.',
      },
    ],
    vocabulary: [
      { japanese: '音声', romaji: 'onsei', english: 'Audio', partOfSpeech: 'noun' },
      { japanese: '画面', romaji: 'gamen', english: 'Screen', partOfSpeech: 'noun' },
      { japanese: '共有する', romaji: 'kyouyuu suru', english: 'To share', partOfSpeech: 'verb' },
      { japanese: '資料', romaji: 'shiryou', english: 'Materials / documents', partOfSpeech: 'noun' },
      { japanese: 'ミュート', romaji: 'myuuto', english: 'Mute', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜てもいいですか (May I ~?)',
        content: 'Verb て-form + もいいですか asks for permission to do something politely.',
        example: { japanese: '画面を共有してもいいですか？', romaji: 'Gamen o kyouyuu shite mo ii desu ka?', english: 'May I share my screen?' },
      },
      {
        title: '〜かもしれません (Might ~)',
        content: 'Clause + かもしれません expresses possibility or uncertainty. "It might be that ~."',
        example: { japanese: '改善するかもしれません。', romaji: 'Kaizen suru kamoshiremasen.', english: 'It might improve.' },
      },
    ],
  },

  // --- Lesson 9: Texting / Messaging ---
  {
    id: 'phone-09',
    topicId: 'phone',
    title: 'Texting & Messaging',
    titleJp: 'メッセージを送る',
    description: 'Write and read text messages in Japanese',
    order: 9,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '今日のパーティー、来られる？',
        romaji: 'Kyou no paatii, korareru?',
        english: 'Can you come to today\'s party?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ごめん、ちょっと遅れそう。何時から始まるの？',
        romaji: 'Gomen, chotto okure-sou. Nanji kara hajimaru no?',
        english: 'Sorry, I might be a bit late. What time does it start?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '七時からだよ。場所わかる？住所を送るね。',
        romaji: 'Shichi-ji kara da yo. Basho wakaru? Juusho o okuru ne.',
        english: 'From 7. Do you know the place? I\'ll send you the address.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとう！地図も送ってくれると助かる。',
        romaji: 'Arigatou! Chizu mo okutte kureru to tasukaru.',
        english: 'Thanks! It\'d help if you could send a map too.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '了解。送ったよ。気をつけてきてね。',
        romaji: 'Ryoukai. Okutta yo. Ki o tsukete kite ne.',
        english: 'Got it. Sent! Be careful on the way.',
      },
    ],
    vocabulary: [
      { japanese: '遅れる', romaji: 'okureru', english: 'To be late', partOfSpeech: 'verb' },
      { japanese: '住所', romaji: 'juusho', english: 'Address', partOfSpeech: 'noun' },
      { japanese: '地図', romaji: 'chizu', english: 'Map', partOfSpeech: 'noun' },
      { japanese: '了解', romaji: 'ryoukai', english: 'Understood / Got it', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜そう (Looks like ~ / Seems ~)',
        content: 'Verb stem + そう expresses that something seems likely to happen. 遅れそう means "seems like I\'ll be late."',
        example: { japanese: 'ちょっと遅れそう。', romaji: 'Chotto okure-sou.', english: 'Looks like I\'ll be a bit late.' },
      },
      {
        title: '〜てくれると助かる (It would help if you ~)',
        content: 'Verb て-form + くれると助かる is a casual way to say "it would be helpful if you did ~."',
        example: { japanese: '地図も送ってくれると助かる。', romaji: 'Chizu mo okutte kureru to tasukaru.', english: 'It\'d help if you sent a map too.' },
      },
    ],
  },

  // --- Lesson 10: Ending a Call ---
  {
    id: 'phone-10',
    topicId: 'phone',
    title: 'Ending a Call',
    titleJp: '電話を切る',
    description: 'Wrap up a conversation and say goodbye on the phone',
    order: 10,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'それでは、明日の件はよろしくお願いします。',
        romaji: 'Sore dewa, ashita no ken wa yoroshiku onegai shimasu.',
        english: 'Well then, I\'ll leave tomorrow\'s matter in your hands.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: 'はい、こちらこそよろしくお願いします。他に何かありますか？',
        romaji: 'Hai, kochira koso yoroshiku onegai shimasu. Hoka ni nanika arimasu ka?',
        english: 'Yes, likewise. Is there anything else?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいえ、以上です。お忙しいところありがとうございました。',
        romaji: 'Iie, ijou desu. Oisogashii tokoro arigatou gozaimashita.',
        english: 'No, that\'s all. Thank you for your time.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: 'いいえ、とんでもないです。ではまた。',
        romaji: 'Iie, tondemonai desu. Dewa mata.',
        english: 'Not at all. See you again.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、失礼いたします。',
        romaji: 'Hai, shitsurei itashimasu.',
        english: 'Yes, goodbye. (polite)',
      },
    ],
    vocabulary: [
      { japanese: '以上', romaji: 'ijou', english: 'That\'s all / above', partOfSpeech: 'noun' },
      { japanese: 'とんでもない', romaji: 'tondemonai', english: 'Not at all / no way', partOfSpeech: 'phrase' },
      { japanese: '失礼いたします', romaji: 'shitsurei itashimasu', english: 'Goodbye (very polite)', partOfSpeech: 'phrase' },
      { japanese: '件', romaji: 'ken', english: 'Matter / case', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: 'それでは / では (Well then)',
        content: 'それでは or the shorter では is used to signal a transition, especially when wrapping up a conversation.',
        example: { japanese: 'それでは、失礼いたします。', romaji: 'Sore dewa, shitsurei itashimasu.', english: 'Well then, goodbye.' },
      },
      {
        title: '〜ところ (While / When ~)',
        content: 'Adjective/verb + ところ means "while" or "at the time of." お忙しいところ = "while you are busy."',
        example: { japanese: 'お忙しいところありがとうございました。', romaji: 'Oisogashii tokoro arigatou gozaimashita.', english: 'Thank you for your time while you were busy.' },
      },
    ],
  },

  // ============================================================
  // TOPIC 13: AT THE BANK & POST OFFICE (銀行・郵便局で)
  // ============================================================

  // --- Lesson 1: Opening an Account ---
  {
    id: 'bank-post-01',
    topicId: 'bank-post',
    title: 'Opening an Account',
    titleJp: '口座を開く',
    description: 'Open a bank account and understand the process',
    order: 1,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、口座を開きたいのですが。',
        romaji: 'Sumimasen, kouza o hirakitai no desu ga.',
        english: 'Excuse me, I would like to open an account.',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: 'はい、普通預金口座でよろしいですか？',
        romaji: 'Hai, futsuu yokin kouza de yoroshii desu ka?',
        english: 'Yes, would a regular savings account be fine?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、お願いします。何が必要ですか？',
        romaji: 'Hai, onegai shimasu. Nani ga hitsuyou desu ka?',
        english: 'Yes, please. What do I need?',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: '身分証明書と印鑑が必要です。在留カードはお持ちですか？',
        romaji: 'Mibun shoumeisho to inkan ga hitsuyou desu. Zairyuu kaado wa omochi desu ka?',
        english: 'You need an ID and a personal seal. Do you have your residence card?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、あります。印鑑がないのですが、サインでも大丈夫ですか？',
        romaji: 'Hai, arimasu. Inkan ga nai no desu ga, sain de mo daijoubu desu ka?',
        english: 'Yes, I have it. I don\'t have a seal, but is a signature okay?',
      },
    ],
    vocabulary: [
      { japanese: '口座', romaji: 'kouza', english: 'Bank account', partOfSpeech: 'noun' },
      { japanese: '普通預金', romaji: 'futsuu yokin', english: 'Regular savings', partOfSpeech: 'noun' },
      { japanese: '身分証明書', romaji: 'mibun shoumeisho', english: 'Identification', partOfSpeech: 'noun' },
      { japanese: '印鑑', romaji: 'inkan', english: 'Personal seal / stamp', partOfSpeech: 'noun' },
      { japanese: '在留カード', romaji: 'zairyuu kaado', english: 'Residence card', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜でよろしいですか (Is ~ alright?)',
        content: 'Noun + でよろしいですか is a polite way to confirm a choice. よろしい is the polite form of いい.',
        example: { japanese: '普通預金でよろしいですか？', romaji: 'Futsuu yokin de yoroshii desu ka?', english: 'Is a regular savings account alright?' },
      },
      {
        title: '〜でも大丈夫ですか (Is ~ also okay?)',
        content: 'Noun + でも大丈夫ですか asks if an alternative is acceptable.',
        example: { japanese: 'サインでも大丈夫ですか？', romaji: 'Sain de mo daijoubu desu ka?', english: 'Is a signature also okay?' },
      },
    ],
  },

  // --- Lesson 2: Depositing Money ---
  {
    id: 'bank-post-02',
    topicId: 'bank-post',
    title: 'Depositing Money',
    titleJp: 'お金を預ける',
    description: 'Deposit money at the bank counter',
    order: 2,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '入金をお願いします。',
        romaji: 'Nyuukin o onegai shimasu.',
        english: 'I\'d like to make a deposit, please.',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: 'はい、この用紙にご記入ください。口座番号と金額をお書きください。',
        romaji: 'Hai, kono youshi ni gokinyuu kudasai. Kouza-bangou to kingaku o okaki kudasai.',
        english: 'Yes, please fill in this form. Write your account number and the amount.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '五万円を預けたいです。通帳も持ってきました。',
        romaji: 'Go-man en o azuketai desu. Tsuuchou mo motte kimashita.',
        english: 'I\'d like to deposit fifty thousand yen. I also brought my passbook.',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: '通帳をお預かりします。少々お待ちください。',
        romaji: 'Tsuuchou o oazukari shimasu. Shoushou omachi kudasai.',
        english: 'I\'ll take your passbook. Please wait a moment.',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: 'お待たせしました。入金が完了しました。残高はこちらです。',
        romaji: 'Omatase shimashita. Nyuukin ga kanryou shimashita. Zandaka wa kochira desu.',
        english: 'Thank you for waiting. The deposit is complete. Here is your balance.',
      },
    ],
    vocabulary: [
      { japanese: '入金', romaji: 'nyuukin', english: 'Deposit', partOfSpeech: 'noun' },
      { japanese: '通帳', romaji: 'tsuuchou', english: 'Bankbook / passbook', partOfSpeech: 'noun' },
      { japanese: '金額', romaji: 'kingaku', english: 'Amount of money', partOfSpeech: 'noun' },
      { japanese: '残高', romaji: 'zandaka', english: 'Balance', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: 'お預かりします (I\'ll take / hold ~)',
        content: 'お + verb stem + します is humble keigo (polite language). お預かりします means "I will take/hold" something respectfully.',
        example: { japanese: '通帳をお預かりします。', romaji: 'Tsuuchou o oazukari shimasu.', english: 'I\'ll take your passbook.' },
      },
      {
        title: '〜が完了しました (~ is complete)',
        content: 'Noun + が完了しました means something has been completed. 完了 is a formal word for completion.',
        example: { japanese: '入金が完了しました。', romaji: 'Nyuukin ga kanryou shimashita.', english: 'The deposit has been completed.' },
      },
    ],
  },

  // --- Lesson 3: Withdrawing Money ---
  {
    id: 'bank-post-03',
    topicId: 'bank-post',
    title: 'Withdrawing Money',
    titleJp: 'お金を引き出す',
    description: 'Withdraw money from your account',
    order: 3,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '三万円を引き出したいのですが。',
        romaji: 'San-man en o hikidashitai no desu ga.',
        english: 'I would like to withdraw thirty thousand yen.',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: 'はい、通帳かキャッシュカードはお持ちですか？',
        romaji: 'Hai, tsuuchou ka kyasshu kaado wa omochi desu ka?',
        english: 'Sure, do you have your passbook or cash card?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'キャッシュカードがあります。暗証番号を入力すればいいですか？',
        romaji: 'Kyasshu kaado ga arimasu. Anshou-bangou o nyuuryoku sureba ii desu ka?',
        english: 'I have my cash card. Should I enter my PIN?',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: 'はい、こちらの機械で暗証番号をお願いします。',
        romaji: 'Hai, kochira no kikai de anshou-bangou o onegai shimasu.',
        english: 'Yes, please enter your PIN on this machine.',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: 'お札の種類はどうされますか？一万円札三枚でよろしいですか？',
        romaji: 'Osatsu no shurui wa dou saremasu ka? Ichiman-en satsu san-mai de yoroshii desu ka?',
        english: 'What denomination would you like? Is three ten-thousand yen bills okay?',
      },
    ],
    vocabulary: [
      { japanese: '引き出す', romaji: 'hikidasu', english: 'To withdraw', partOfSpeech: 'verb' },
      { japanese: '暗証番号', romaji: 'anshou-bangou', english: 'PIN number', partOfSpeech: 'noun' },
      { japanese: 'お札', romaji: 'osatsu', english: 'Bill / banknote', partOfSpeech: 'noun' },
      { japanese: '種類', romaji: 'shurui', english: 'Type / kind', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜すればいいですか (Should I do ~?)',
        content: 'Verb ば-form + いいですか asks for guidance on what to do. It means "Is it okay if I ~?"',
        example: { japanese: '入力すればいいですか？', romaji: 'Nyuuryoku sureba ii desu ka?', english: 'Should I enter it?' },
      },
      {
        title: 'Counter: 〜枚 (Flat objects)',
        content: '枚 (mai) is a counter for flat, thin objects like bills, paper, and tickets.',
        example: { japanese: '一万円札三枚', romaji: 'Ichiman-en satsu san-mai', english: 'Three ten-thousand yen bills' },
      },
    ],
  },

  // --- Lesson 4: Sending Money ---
  {
    id: 'bank-post-04',
    topicId: 'bank-post',
    title: 'Sending Money',
    titleJp: '送金する',
    description: 'Transfer money to another account',
    order: 4,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '海外に送金したいのですが、どうすればいいですか？',
        romaji: 'Kaigai ni soukin shitai no desu ga, dou sureba ii desu ka?',
        english: 'I\'d like to send money overseas. What should I do?',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: '海外送金ですね。この申込書に送金先の情報を記入してください。',
        romaji: 'Kaigai soukin desu ne. Kono moushikomisho ni soukin-saki no jouhou o kinyuu shite kudasai.',
        english: 'An international transfer. Please fill in the recipient information on this application form.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '手数料はいくらですか？',
        romaji: 'Tesuuryou wa ikura desu ka?',
        english: 'How much is the fee?',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: '送金手数料は四千円です。為替レートは本日のレートが適用されます。',
        romaji: 'Soukin tesuuryou wa yonsen en desu. Kawase reeto wa honjitsu no reeto ga tekiyou saremasu.',
        english: 'The transfer fee is four thousand yen. Today\'s exchange rate will be applied.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'わかりました。着金までどのくらいかかりますか？',
        romaji: 'Wakarimashita. Chakkin made dono kurai kakarimasu ka?',
        english: 'Understood. How long will it take to arrive?',
      },
    ],
    vocabulary: [
      { japanese: '送金', romaji: 'soukin', english: 'Money transfer', partOfSpeech: 'noun' },
      { japanese: '手数料', romaji: 'tesuuryou', english: 'Handling fee', partOfSpeech: 'noun' },
      { japanese: '為替レート', romaji: 'kawase reeto', english: 'Exchange rate', partOfSpeech: 'noun' },
      { japanese: '着金', romaji: 'chakkin', english: 'Arrival of funds', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: 'どうすればいいですか (What should I do?)',
        content: 'どう + すれば + いいですか is a set phrase meaning "What should I do?" It asks for instructions or advice.',
        example: { japanese: 'どうすればいいですか？', romaji: 'Dou sureba ii desu ka?', english: 'What should I do?' },
      },
      {
        title: '〜まで (Until ~)',
        content: 'Noun + まで means "until" a point in time or "up to" something. 着金まで = "until the funds arrive."',
        example: { japanese: '着金までどのくらいかかりますか？', romaji: 'Chakkin made dono kurai kakarimasu ka?', english: 'How long until the funds arrive?' },
      },
    ],
  },

  // --- Lesson 5: At the Post Office - Sending a Letter ---
  {
    id: 'bank-post-05',
    topicId: 'bank-post',
    title: 'Sending a Letter',
    titleJp: '手紙を送る',
    description: 'Send a letter from the post office',
    order: 5,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'この手紙をアメリカに送りたいのですが。',
        romaji: 'Kono tegami o Amerika ni okuritai no desu ga.',
        english: 'I\'d like to send this letter to America.',
      },
      {
        speaker: 'Clerk',
        speakerJp: '局員',
        japanese: '航空便ですか？船便ですか？',
        romaji: 'Koukuubin desu ka? Funabin desu ka?',
        english: 'Airmail or surface mail?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '航空便でお願いします。何日くらいで届きますか？',
        romaji: 'Koukuubin de onegai shimasu. Nan-nichi kurai de todokimasu ka?',
        english: 'Airmail, please. About how many days will it take to arrive?',
      },
      {
        speaker: 'Clerk',
        speakerJp: '局員',
        japanese: 'アメリカまでは一週間くらいです。料金は百十円です。',
        romaji: 'Amerika made wa isshuukan kurai desu. Ryoukin wa hyaku-juu en desu.',
        english: 'About one week to America. The postage is 110 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、お願いします。切手はここで買えますか？',
        romaji: 'Hai, onegai shimasu. Kitte wa koko de kaemasu ka?',
        english: 'Yes, please. Can I buy stamps here?',
      },
    ],
    vocabulary: [
      { japanese: '手紙', romaji: 'tegami', english: 'Letter', partOfSpeech: 'noun' },
      { japanese: '航空便', romaji: 'koukuubin', english: 'Airmail', partOfSpeech: 'noun' },
      { japanese: '届く', romaji: 'todoku', english: 'To arrive / be delivered', partOfSpeech: 'verb' },
      { japanese: '料金', romaji: 'ryoukin', english: 'Fee / postage', partOfSpeech: 'noun' },
      { japanese: '切手', romaji: 'kitte', english: 'Stamp', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜で (By means of ~)',
        content: 'Noun + で indicates a method or means. 航空便で = "by airmail."',
        example: { japanese: '航空便でお願いします。', romaji: 'Koukuubin de onegai shimasu.', english: 'By airmail, please.' },
      },
      {
        title: '〜くらいで (In about ~)',
        content: 'Duration + くらいで means "in about (some time)." It gives an approximate timeframe.',
        example: { japanese: '一週間くらいで届きます。', romaji: 'Isshuukan kurai de todokimasu.', english: 'It will arrive in about one week.' },
      },
    ],
  },

  // --- Lesson 6: Sending a Package ---
  {
    id: 'bank-post-06',
    topicId: 'bank-post',
    title: 'Sending a Package',
    titleJp: '荷物を送る',
    description: 'Ship a package domestically or internationally',
    order: 6,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'この荷物を大阪に送りたいのですが。',
        romaji: 'Kono nimotsu o Oosaka ni okuritai no desu ga.',
        english: 'I\'d like to send this package to Osaka.',
      },
      {
        speaker: 'Clerk',
        speakerJp: '局員',
        japanese: '重さを量りますね。二キロですね。中身は何ですか？',
        romaji: 'Omosa o hakarimasu ne. Ni-kiro desu ne. Nakami wa nan desu ka?',
        english: 'Let me weigh it. It\'s two kilograms. What are the contents?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '本と服です。壊れ物はありません。',
        romaji: 'Hon to fuku desu. Kowaremono wa arimasen.',
        english: 'Books and clothes. No fragile items.',
      },
      {
        speaker: 'Clerk',
        speakerJp: '局員',
        japanese: '速達にしますか？普通でいいですか？',
        romaji: 'Sokutatsu ni shimasu ka? Futsuu de ii desu ka?',
        english: 'Would you like express delivery? Or is regular fine?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '普通でいいです。日時指定はできますか？',
        romaji: 'Futsuu de ii desu. Nichiji shitei wa dekimasu ka?',
        english: 'Regular is fine. Can I specify the delivery date and time?',
      },
    ],
    vocabulary: [
      { japanese: '荷物', romaji: 'nimotsu', english: 'Package / luggage', partOfSpeech: 'noun' },
      { japanese: '重さ', romaji: 'omosa', english: 'Weight', partOfSpeech: 'noun' },
      { japanese: '中身', romaji: 'nakami', english: 'Contents', partOfSpeech: 'noun' },
      { japanese: '速達', romaji: 'sokutatsu', english: 'Express delivery', partOfSpeech: 'noun' },
      { japanese: '日時指定', romaji: 'nichiji shitei', english: 'Date/time specification', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜にする (To decide on ~)',
        content: 'Noun + にする means "to choose" or "to decide on." 速達にする = "to go with express delivery."',
        example: { japanese: '速達にしますか？', romaji: 'Sokutatsu ni shimasu ka?', english: 'Will you go with express delivery?' },
      },
      {
        title: '〜でいい (~ is fine)',
        content: 'Noun + でいい means "~ is fine" or "~ will do." It expresses acceptance of a basic option.',
        example: { japanese: '普通でいいです。', romaji: 'Futsuu de ii desu.', english: 'Regular is fine.' },
      },
    ],
  },

  // --- Lesson 7: Buying Stamps ---
  {
    id: 'bank-post-07',
    topicId: 'bank-post',
    title: 'Buying Stamps',
    titleJp: '切手を買う',
    description: 'Purchase stamps and other postal supplies',
    order: 7,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '八十四円切手を五枚ください。',
        romaji: 'Hachijuu-yon en kitte o go-mai kudasai.',
        english: 'Five eighty-four yen stamps, please.',
      },
      {
        speaker: 'Clerk',
        speakerJp: '局員',
        japanese: 'はい、八十四円切手五枚ですね。他に何かございますか？',
        romaji: 'Hai, hachijuu-yon en kitte go-mai desu ne. Hoka ni nanika gozaimasu ka?',
        english: 'Yes, five eighty-four yen stamps. Anything else?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はがきも三枚お願いします。あと、レターパックはありますか？',
        romaji: 'Hagaki mo san-mai onegai shimasu. Ato, retaa pakku wa arimasu ka?',
        english: 'Three postcards too, please. Also, do you have Letter Packs?',
      },
      {
        speaker: 'Clerk',
        speakerJp: '局員',
        japanese: 'はい、ライトとプラスがあります。ライトは三百七十円、プラスは五百二十円です。',
        romaji: 'Hai, raito to purasu ga arimasu. Raito wa sanbyaku-nanajuu en, purasu wa gohyaku-nijuu en desu.',
        english: 'Yes, we have Light and Plus. Light is 370 yen, Plus is 520 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ライトを一枚お願いします。全部でいくらですか？',
        romaji: 'Raito o ichi-mai onegai shimasu. Zenbu de ikura desu ka?',
        english: 'One Light, please. How much is it in total?',
      },
    ],
    vocabulary: [
      { japanese: 'はがき', romaji: 'hagaki', english: 'Postcard', partOfSpeech: 'noun' },
      { japanese: 'レターパック', romaji: 'retaa pakku', english: 'Letter Pack', partOfSpeech: 'noun' },
      { japanese: '全部で', romaji: 'zenbu de', english: 'In total', partOfSpeech: 'phrase' },
      { japanese: '枚', romaji: 'mai', english: 'Counter for flat objects', partOfSpeech: 'counter' },
    ],
    grammarNotes: [
      {
        title: '〜をください (Please give me ~)',
        content: 'Number + counter + ください is a standard way to buy items. Put the quantity before ください.',
        example: { japanese: '切手を五枚ください。', romaji: 'Kitte o go-mai kudasai.', english: 'Please give me five stamps.' },
      },
      {
        title: '全部で〜 (In total ~)',
        content: '全部で + amount asks for or states the total cost.',
        example: { japanese: '全部でいくらですか？', romaji: 'Zenbu de ikura desu ka?', english: 'How much is it in total?' },
      },
    ],
  },

  // --- Lesson 8: Currency Exchange ---
  {
    id: 'bank-post-08',
    topicId: 'bank-post',
    title: 'Currency Exchange',
    titleJp: '両替する',
    description: 'Exchange foreign currency at the bank',
    order: 8,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ドルを円に両替したいのですが。',
        romaji: 'Doru o en ni ryougae shitai no desu ga.',
        english: 'I\'d like to exchange dollars to yen.',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: 'はい、いくら両替されますか？',
        romaji: 'Hai, ikura ryougae saremasu ka?',
        english: 'Sure, how much would you like to exchange?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '五百ドルです。今日のレートはいくらですか？',
        romaji: 'Gohyaku doru desu. Kyou no reeto wa ikura desu ka?',
        english: 'Five hundred dollars. What is today\'s rate?',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: '本日のレートは一ドル百四十八円です。手数料込みで七万三千円になります。',
        romaji: 'Honjitsu no reeto wa ichi-doru hyaku-yonjuu-hachi en desu. Tesuuryou-komi de nana-man sanzen en ni narimasu.',
        english: 'Today\'s rate is 148 yen per dollar. Including fees, it comes to 73,000 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'わかりました。それでお願いします。',
        romaji: 'Wakarimashita. Sore de onegai shimasu.',
        english: 'Understood. I\'ll go with that, please.',
      },
    ],
    vocabulary: [
      { japanese: '両替', romaji: 'ryougae', english: 'Currency exchange', partOfSpeech: 'noun' },
      { japanese: 'レート', romaji: 'reeto', english: 'Rate', partOfSpeech: 'noun' },
      { japanese: '手数料込み', romaji: 'tesuuryou-komi', english: 'Including fees', partOfSpeech: 'phrase' },
      { japanese: '本日', romaji: 'honjitsu', english: 'Today (formal)', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜を〜に (Change A to B)',
        content: 'A を B に + verb expresses converting one thing into another. ドルを円に = "dollars into yen."',
        example: { japanese: 'ドルを円に両替します。', romaji: 'Doru o en ni ryougae shimasu.', english: 'I\'ll exchange dollars to yen.' },
      },
      {
        title: '〜になります (It comes to ~)',
        content: '〜になります expresses a result or total. Often used for prices and totals.',
        example: { japanese: '七万三千円になります。', romaji: 'Nana-man sanzen en ni narimasu.', english: 'It comes to 73,000 yen.' },
      },
    ],
  },

  // --- Lesson 9: ATM Trouble ---
  {
    id: 'bank-post-09',
    topicId: 'bank-post',
    title: 'ATM Trouble',
    titleJp: 'ATMのトラブル',
    description: 'Get help when the ATM has a problem',
    order: 9,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'すみません、ATMにカードが入ったまま出てきません。',
        romaji: 'Sumimasen, ATM ni kaado ga haitta mama dete kimasen.',
        english: 'Excuse me, my card went into the ATM and won\'t come out.',
      },
      {
        speaker: 'Staff',
        speakerJp: '行員',
        japanese: '大変でしたね。暗証番号を何回か間違えませんでしたか？',
        romaji: 'Taihen deshita ne. Anshou-bangou o nan-kai ka machigaemasen deshita ka?',
        english: 'That must be frustrating. Did you enter the wrong PIN several times?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、二回間違えてしまいました。',
        romaji: 'Hai, ni-kai machigaete shimaimashita.',
        english: 'Yes, I made a mistake twice.',
      },
      {
        speaker: 'Staff',
        speakerJp: '行員',
        japanese: '暗証番号を三回間違えるとカードがロックされます。身分証明書はありますか？',
        romaji: 'Anshou-bangou o san-kai machigaeru to kaado ga rokku saremasu. Mibun shoumeisho wa arimasu ka?',
        english: 'If you enter the wrong PIN three times, the card gets locked. Do you have your ID?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、あります。カードを返してもらえますか？',
        romaji: 'Hai, arimasu. Kaado o kaeshite moraemasu ka?',
        english: 'Yes, I do. Can I get my card back?',
      },
    ],
    vocabulary: [
      { japanese: 'カード', romaji: 'kaado', english: 'Card', partOfSpeech: 'noun' },
      { japanese: 'ロックされる', romaji: 'rokku sareru', english: 'To be locked', partOfSpeech: 'verb' },
      { japanese: '間違える', romaji: 'machigaeru', english: 'To make a mistake', partOfSpeech: 'verb' },
      { japanese: '行員', romaji: 'kouin', english: 'Bank employee', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜たまま (While in the state of ~)',
        content: 'Verb た-form + まま means something remains in a particular state. 入ったまま = "while still inside."',
        example: { japanese: 'カードが入ったまま出ません。', romaji: 'Kaado ga haitta mama demasen.', english: 'The card is stuck inside and won\'t come out.' },
      },
      {
        title: '〜てしまう (Ended up doing ~)',
        content: 'Verb て-form + しまう expresses regret or an unfortunate result. 間違えてしまった = "I accidentally made a mistake."',
        example: { japanese: '間違えてしまいました。', romaji: 'Machigaete shimaimashita.', english: 'I accidentally made a mistake.' },
      },
    ],
  },

  // --- Lesson 10: Asking About Fees ---
  {
    id: 'bank-post-10',
    topicId: 'bank-post',
    title: 'Asking About Fees',
    titleJp: '手数料について聞く',
    description: 'Inquire about various banking and postal fees',
    order: 10,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '振込手数料について教えてください。',
        romaji: 'Furikomi tesuuryou ni tsuite oshiete kudasai.',
        english: 'Please tell me about the transfer fees.',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: '同じ銀行内なら無料です。他の銀行への振込は三百三十円かかります。',
        romaji: 'Onaji ginkou-nai nara muryou desu. Hoka no ginkou e no furikomi wa sanbyaku-sanjuu en kakarimasu.',
        english: 'Within the same bank, it\'s free. Transfers to other banks cost 330 yen.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ATMを使えば安くなりますか？',
        romaji: 'ATM o tsukaeba yasuku narimasu ka?',
        english: 'Would it be cheaper if I use the ATM?',
      },
      {
        speaker: 'Teller',
        speakerJp: '窓口',
        japanese: 'はい、ATMですと百六十五円になります。ネットバンキングならさらにお安くなります。',
        romaji: 'Hai, ATM desu to hyaku-rokujuu-go en ni narimasu. Netto bankingu nara sara ni oyasuku narimasu.',
        english: 'Yes, at the ATM it\'s 165 yen. With online banking, it\'s even cheaper.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ネットバンキングの登録はどうすればいいですか？',
        romaji: 'Netto bankingu no touroku wa dou sureba ii desu ka?',
        english: 'How do I register for online banking?',
      },
    ],
    vocabulary: [
      { japanese: '振込', romaji: 'furikomi', english: 'Bank transfer', partOfSpeech: 'noun' },
      { japanese: '無料', romaji: 'muryou', english: 'Free of charge', partOfSpeech: 'noun' },
      { japanese: 'ネットバンキング', romaji: 'netto bankingu', english: 'Online banking', partOfSpeech: 'noun' },
      { japanese: '登録', romaji: 'touroku', english: 'Registration', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜なら (If it\'s ~)',
        content: 'Noun + なら is a conditional meaning "if it\'s ~." It is used to bring up a topic or condition.',
        example: { japanese: '同じ銀行内なら無料です。', romaji: 'Onaji ginkou-nai nara muryou desu.', english: 'If it\'s within the same bank, it\'s free.' },
      },
      {
        title: 'さらに (Even more / Furthermore)',
        content: 'さらに is an adverb meaning "even more" or "furthermore." It adds emphasis to comparisons.',
        example: { japanese: 'さらにお安くなります。', romaji: 'Sara ni oyasuku narimasu.', english: 'It becomes even cheaper.' },
      },
    ],
  },

  // ============================================================
  // TOPIC 14: DAILY HOUSEHOLD (家事と生活)
  // ============================================================

  // --- Lesson 1: Cleaning the House ---
  {
    id: 'household-01',
    topicId: 'household',
    title: 'Cleaning the House',
    titleJp: '家の掃除',
    description: 'Talk about cleaning tasks and supplies',
    order: 1,
    dialogue: [
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: '今日は大掃除をしましょう。',
        romaji: 'Kyou wa oosouji o shimashou.',
        english: 'Let\'s do a big cleaning today.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そうですね。私はお風呂とトイレを掃除します。',
        romaji: 'Sou desu ne. Watashi wa ofuro to toire o souji shimasu.',
        english: 'Good idea. I\'ll clean the bath and toilet.',
      },
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: 'じゃあ、私はリビングに掃除機をかけますね。',
        romaji: 'Jaa, watashi wa ribingu ni soujiki o kakemasu ne.',
        english: 'Then, I\'ll vacuum the living room.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '雑巾はどこですか？床を拭きたいのですが。',
        romaji: 'Zoukin wa doko desu ka? Yuka o fukitai no desu ga.',
        english: 'Where\'s the cleaning cloth? I want to wipe the floor.',
      },
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: '洗面所の下にあります。洗剤も一緒に使ってくださいね。',
        romaji: 'Senmenjo no shita ni arimasu. Senzai mo issho ni tsukatte kudasai ne.',
        english: 'It\'s under the sink. Please use the detergent too.',
      },
    ],
    vocabulary: [
      { japanese: '大掃除', romaji: 'oosouji', english: 'Big cleaning / deep clean', partOfSpeech: 'noun' },
      { japanese: '掃除機', romaji: 'soujiki', english: 'Vacuum cleaner', partOfSpeech: 'noun' },
      { japanese: '雑巾', romaji: 'zoukin', english: 'Cleaning cloth / rag', partOfSpeech: 'noun' },
      { japanese: '床', romaji: 'yuka', english: 'Floor', partOfSpeech: 'noun' },
      { japanese: '洗剤', romaji: 'senzai', english: 'Detergent', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜をかける (To apply ~ / use ~)',
        content: 'With certain nouns, かける is used as an action verb. 掃除機をかける means "to vacuum."',
        example: { japanese: '掃除機をかけます。', romaji: 'Soujiki o kakemasu.', english: 'I\'ll vacuum.' },
      },
      {
        title: '〜の下に (Under ~)',
        content: 'Noun + の下に means "under ~." Position words like 上 (above), 下 (under), 中 (inside) follow this pattern.',
        example: { japanese: '洗面所の下にあります。', romaji: 'Senmenjo no shita ni arimasu.', english: 'It\'s under the sink.' },
      },
    ],
  },

  // --- Lesson 2: Doing Laundry ---
  {
    id: 'household-02',
    topicId: 'household',
    title: 'Doing Laundry',
    titleJp: '洗濯をする',
    description: 'Wash, dry, and fold clothes',
    order: 2,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '洗濯物がたまってしまったので、今日やらないと。',
        romaji: 'Sentakumono ga tamatte shimatta node, kyou yaranai to.',
        english: 'The laundry has piled up, so I need to do it today.',
      },
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: '洗剤が切れているよ。買ってきた方がいいよ。',
        romaji: 'Senzai ga kirete iru yo. Katte kita hou ga ii yo.',
        english: 'We\'re out of detergent. You should go buy some.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'わかった。柔軟剤も買ってくるね。',
        romaji: 'Wakatta. Juunanzai mo katte kuru ne.',
        english: 'Got it. I\'ll buy fabric softener too.',
      },
      {
        speaker: 'Roommate',
        speakerJp: 'ルームメイト',
        japanese: '天気がいいから、外に干せるね。',
        romaji: 'Tenki ga ii kara, soto ni hoseru ne.',
        english: 'The weather is nice, so we can hang them outside.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'うん。色物は分けて洗った方がいいよね？',
        romaji: 'Un. Iromono wa wakete aratta hou ga ii yo ne?',
        english: 'Yeah. We should separate the colored ones when washing, right?',
      },
    ],
    vocabulary: [
      { japanese: '洗濯物', romaji: 'sentakumono', english: 'Laundry', partOfSpeech: 'noun' },
      { japanese: '柔軟剤', romaji: 'juunanzai', english: 'Fabric softener', partOfSpeech: 'noun' },
      { japanese: '干す', romaji: 'hosu', english: 'To hang dry', partOfSpeech: 'verb' },
      { japanese: '色物', romaji: 'iromono', english: 'Colored clothes', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜た方がいい (It\'s better to ~)',
        content: 'Verb た-form + 方がいい gives advice or a suggestion. It means "you\'d better ~" or "you should ~."',
        example: { japanese: '買ってきた方がいいよ。', romaji: 'Katte kita hou ga ii yo.', english: 'You should go buy some.' },
      },
      {
        title: '〜が切れている (To be out of ~)',
        content: '〜が切れている means something has run out or expired. 洗剤が切れている = "we\'re out of detergent."',
        example: { japanese: '洗剤が切れています。', romaji: 'Senzai ga kirete imasu.', english: 'We\'re out of detergent.' },
      },
    ],
  },

  // --- Lesson 3: Cooking at Home ---
  {
    id: 'household-03',
    topicId: 'household',
    title: 'Cooking at Home',
    titleJp: '家で料理する',
    description: 'Follow recipes and talk about cooking',
    order: 3,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '今晩は何を作ろうか？',
        romaji: 'Konban wa nani o tsukurou ka?',
        english: 'What shall we make tonight?',
      },
      {
        speaker: 'Partner',
        speakerJp: 'パートナー',
        japanese: 'カレーはどう？材料はほとんどあるよ。',
        romaji: 'Karee wa dou? Zairyou wa hotondo aru yo.',
        english: 'How about curry? We have most of the ingredients.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいね。じゃあ、野菜を切るから、お米を炊いてくれる？',
        romaji: 'Ii ne. Jaa, yasai o kiru kara, okome o taite kureru?',
        english: 'Sounds good. I\'ll cut the vegetables, so can you cook the rice?',
      },
      {
        speaker: 'Partner',
        speakerJp: 'パートナー',
        japanese: 'うん。玉ねぎはみじん切りにする？',
        romaji: 'Un. Tamanegi wa mijin-giri ni suru?',
        english: 'Sure. Should I dice the onion?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '薄切りでいいよ。弱火でじっくり炒めようね。',
        romaji: 'Usugiri de ii yo. Yowabi de jikkuri itameyou ne.',
        english: 'Thin slices are fine. Let\'s fry them slowly on low heat.',
      },
    ],
    vocabulary: [
      { japanese: '材料', romaji: 'zairyou', english: 'Ingredients', partOfSpeech: 'noun' },
      { japanese: '炊く', romaji: 'taku', english: 'To cook (rice)', partOfSpeech: 'verb' },
      { japanese: 'みじん切り', romaji: 'mijin-giri', english: 'Dicing / mincing', partOfSpeech: 'noun' },
      { japanese: '弱火', romaji: 'yowabi', english: 'Low heat', partOfSpeech: 'noun' },
      { japanese: '炒める', romaji: 'itameru', english: 'To stir-fry', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜から (Because ~)',
        content: 'Clause + から gives a reason. 野菜を切るから = "because I\'ll cut the vegetables." It links a reason to a request.',
        example: { japanese: '私が切るから、お米を炊いて。', romaji: 'Watashi ga kiru kara, okome o taite.', english: 'I\'ll cut, so please cook the rice.' },
      },
      {
        title: '〜ようか (Shall we ~?)',
        content: 'Volitional form (verb + よう) + か is used to suggest doing something together.',
        example: { japanese: '何を作ろうか？', romaji: 'Nani o tsukurou ka?', english: 'What shall we make?' },
      },
    ],
  },

  // --- Lesson 4: Taking Out Trash ---
  {
    id: 'household-04',
    topicId: 'household',
    title: 'Taking Out Trash',
    titleJp: 'ゴミを出す',
    description: 'Learn about Japan\'s garbage sorting system',
    order: 4,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '明日は何のゴミの日ですか？',
        romaji: 'Ashita wa nan no gomi no hi desu ka?',
        english: 'What trash day is it tomorrow?',
      },
      {
        speaker: 'Neighbor',
        speakerJp: '隣人',
        japanese: '明日は燃えるゴミの日ですよ。朝八時までに出してくださいね。',
        romaji: 'Ashita wa moeru gomi no hi desu yo. Asa hachi-ji made ni dashite kudasai ne.',
        english: 'Tomorrow is burnable trash day. Please put it out by 8 AM.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ペットボトルはいつ出せばいいですか？',
        romaji: 'Petto botoru wa itsu daseba ii desu ka?',
        english: 'When should I put out PET bottles?',
      },
      {
        speaker: 'Neighbor',
        speakerJp: '隣人',
        japanese: '金曜日です。ラベルとキャップは外してから出してください。',
        romaji: 'Kinyoubi desu. Raberu to kyappu wa hazushite kara dashite kudasai.',
        english: 'Friday. Please remove the labels and caps before putting them out.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'わかりました。粗大ゴミの出し方も教えてもらえますか？',
        romaji: 'Wakarimashita. Sodai gomi no dashikata mo oshiete moraemasu ka?',
        english: 'Understood. Could you also tell me how to dispose of large items?',
      },
    ],
    vocabulary: [
      { japanese: '燃えるゴミ', romaji: 'moeru gomi', english: 'Burnable trash', partOfSpeech: 'noun' },
      { japanese: 'ペットボトル', romaji: 'petto botoru', english: 'PET bottle', partOfSpeech: 'noun' },
      { japanese: '粗大ゴミ', romaji: 'sodai gomi', english: 'Large/bulky trash', partOfSpeech: 'noun' },
      { japanese: '外す', romaji: 'hazusu', english: 'To remove / take off', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜までに (By ~)',
        content: 'Time + までに means "by" a deadline. 八時までに = "by 8 o\'clock." It sets a time limit.',
        example: { japanese: '八時までに出してください。', romaji: 'Hachi-ji made ni dashite kudasai.', english: 'Please put it out by 8 o\'clock.' },
      },
      {
        title: '〜てから (After doing ~)',
        content: 'Verb て-form + から means "after doing ~." It shows sequence: first action, then second.',
        example: { japanese: 'ラベルを外してから出してください。', romaji: 'Raberu o hazushite kara dashite kudasai.', english: 'Please remove the label before putting it out.' },
      },
    ],
  },

  // --- Lesson 5: Fixing Things ---
  {
    id: 'household-05',
    topicId: 'household',
    title: 'Fixing Things',
    titleJp: '修理する',
    description: 'Report and fix household problems',
    order: 5,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '大家さん、台所の蛇口から水が漏れています。',
        romaji: 'Ooya-san, daidokoro no jaguchi kara mizu ga morete imasu.',
        english: 'Landlord, water is leaking from the kitchen faucet.',
      },
      {
        speaker: 'Landlord',
        speakerJp: '大家さん',
        japanese: 'それは困りましたね。いつから漏れていますか？',
        romaji: 'Sore wa komarimashita ne. Itsu kara morete imasu ka?',
        english: 'That\'s a problem. Since when has it been leaking?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '三日前くらいからです。だんだんひどくなっています。',
        romaji: 'Mikka mae kurai kara desu. Dandan hidoku natte imasu.',
        english: 'About three days ago. It\'s been getting worse.',
      },
      {
        speaker: 'Landlord',
        speakerJp: '大家さん',
        japanese: 'わかりました。修理の業者を手配しますね。明日の午前中に来てもらえると思います。',
        romaji: 'Wakarimashita. Shuuri no gyousha o tehai shimasu ne. Ashita no gozen-chuu ni kite moraeru to omoimasu.',
        english: 'Understood. I\'ll arrange a repairperson. I think they can come tomorrow morning.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ありがとうございます。よろしくお願いします。',
        romaji: 'Arigatou gozaimasu. Yoroshiku onegai shimasu.',
        english: 'Thank you. I appreciate it.',
      },
    ],
    vocabulary: [
      { japanese: '蛇口', romaji: 'jaguchi', english: 'Faucet', partOfSpeech: 'noun' },
      { japanese: '漏れる', romaji: 'moreru', english: 'To leak', partOfSpeech: 'verb' },
      { japanese: '修理', romaji: 'shuuri', english: 'Repair', partOfSpeech: 'noun' },
      { japanese: '業者', romaji: 'gyousha', english: 'Service company / contractor', partOfSpeech: 'noun' },
      { japanese: '手配する', romaji: 'tehai suru', english: 'To arrange', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: 'だんだん (Gradually)',
        content: 'だんだん means "gradually" or "more and more." It describes progressive change over time.',
        example: { japanese: 'だんだんひどくなっています。', romaji: 'Dandan hidoku natte imasu.', english: 'It\'s been getting gradually worse.' },
      },
      {
        title: '〜てもらえる (To have someone do ~)',
        content: 'Verb て-form + もらえる means "to be able to have someone do something for you."',
        example: { japanese: '来てもらえると思います。', romaji: 'Kite moraeru to omoimasu.', english: 'I think they can come (for us).' },
      },
    ],
  },

  // --- Lesson 6: Grocery Shopping List ---
  {
    id: 'household-06',
    topicId: 'household',
    title: 'Grocery Shopping List',
    titleJp: '買い物リスト',
    description: 'Make a grocery list and discuss what to buy',
    order: 6,
    dialogue: [
      {
        speaker: 'Partner',
        speakerJp: 'パートナー',
        japanese: 'スーパーに行くけど、何かいる？',
        romaji: 'Suupaa ni iku kedo, nanika iru?',
        english: 'I\'m going to the supermarket. Do you need anything?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '牛乳と卵がもうすぐなくなるよ。あと、お醤油も。',
        romaji: 'Gyuunyuu to tamago ga mou sugu nakunaru yo. Ato, oshouyu mo.',
        english: 'We\'re almost out of milk and eggs. Also soy sauce.',
      },
      {
        speaker: 'Partner',
        speakerJp: 'パートナー',
        japanese: '今日は特売日だから、お肉も買おうか。',
        romaji: 'Kyou wa tokubai-bi dakara, oniku mo kaou ka.',
        english: 'Today is a sale day, so should we buy meat too?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'いいね。豚肉があればカレーが作れるよ。',
        romaji: 'Ii ne. Butaniku ga areba karee ga tsukureru yo.',
        english: 'Good idea. If we have pork, we can make curry.',
      },
      {
        speaker: 'Partner',
        speakerJp: 'パートナー',
        japanese: 'じゃあ、リストに書いておくね。エコバッグを忘れないでね。',
        romaji: 'Jaa, risuto ni kaite oku ne. Eko baggu o wasurenaide ne.',
        english: 'Then I\'ll add it to the list. Don\'t forget the eco bag.',
      },
    ],
    vocabulary: [
      { japanese: '牛乳', romaji: 'gyuunyuu', english: 'Milk', partOfSpeech: 'noun' },
      { japanese: '特売日', romaji: 'tokubai-bi', english: 'Sale day', partOfSpeech: 'noun' },
      { japanese: '豚肉', romaji: 'butaniku', english: 'Pork', partOfSpeech: 'noun' },
      { japanese: 'エコバッグ', romaji: 'eko baggu', english: 'Eco bag / reusable bag', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜がなくなる (To run out of ~)',
        content: 'Noun + がなくなる means "to run out of" something. もうすぐなくなる = "will run out soon."',
        example: { japanese: '牛乳がなくなるよ。', romaji: 'Gyuunyuu ga nakunaru yo.', english: 'We\'re running out of milk.' },
      },
      {
        title: '〜ば〜れる (If ~, can ~)',
        content: 'Verb ば-form + potential verb expresses a conditional ability. あれば作れる = "if we have it, we can make."',
        example: { japanese: '豚肉があればカレーが作れる。', romaji: 'Butaniku ga areba karee ga tsukureru.', english: 'If we have pork, we can make curry.' },
      },
    ],
  },

  // --- Lesson 7: Neighbors ---
  {
    id: 'household-07',
    topicId: 'household',
    title: 'Neighbors',
    titleJp: 'ご近所付き合い',
    description: 'Greet and interact with neighbors',
    order: 7,
    dialogue: [
      {
        speaker: 'Neighbor',
        speakerJp: '隣人',
        japanese: 'こんにちは。隣に引っ越してきた田中です。よろしくお願いします。',
        romaji: 'Konnichiwa. Tonari ni hikkoshite kita Tanaka desu. Yoroshiku onegai shimasu.',
        english: 'Hello. I\'m Tanaka, I just moved in next door. Nice to meet you.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ようこそ！スミスです。何かわからないことがあればいつでも聞いてください。',
        romaji: 'Youkoso! Sumisu desu. Nanika wakaranai koto ga areba itsudemo kiite kudasai.',
        english: 'Welcome! I\'m Smith. If there\'s anything you don\'t understand, feel free to ask.',
      },
      {
        speaker: 'Neighbor',
        speakerJp: '隣人',
        japanese: 'ありがとうございます。実は、ゴミ出しのルールがよくわからないのですが。',
        romaji: 'Arigatou gozaimasu. Jitsu wa, gomidashi no ruuru ga yoku wakaranai no desu ga.',
        english: 'Thank you. Actually, I don\'t really understand the trash rules.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '回覧板にスケジュールが載っていますよ。お見せしましょうか？',
        romaji: 'Kairanban ni sukejuuru ga notte imasu yo. Omise shimashou ka?',
        english: 'The schedule is in the neighborhood circular. Shall I show you?',
      },
      {
        speaker: 'Neighbor',
        speakerJp: '隣人',
        japanese: 'お願いします。つまらないものですが、これ、よかったらどうぞ。',
        romaji: 'Onegai shimasu. Tsumaranai mono desu ga, kore, yokattara douzo.',
        english: 'Please. It\'s nothing special, but here, please take this if you\'d like.',
      },
    ],
    vocabulary: [
      { japanese: '引っ越す', romaji: 'hikkosu', english: 'To move (residence)', partOfSpeech: 'verb' },
      { japanese: '回覧板', romaji: 'kairanban', english: 'Neighborhood circular', partOfSpeech: 'noun' },
      { japanese: 'ルール', romaji: 'ruuru', english: 'Rule', partOfSpeech: 'noun' },
      { japanese: 'つまらないもの', romaji: 'tsumaranai mono', english: 'A small gift (humble)', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜てきた (Has come to ~ / Just did ~)',
        content: 'Verb て-form + きた describes an action leading up to the present. 引っ越してきた = "moved here (and arrived)."',
        example: { japanese: '隣に引っ越してきました。', romaji: 'Tonari ni hikkoshite kimashita.', english: 'I moved in next door.' },
      },
      {
        title: 'よかったらどうぞ (If you\'d like, please)',
        content: 'よかったら is a polite conditional meaning "if it\'s okay with you." Combined with どうぞ, it\'s a gentle offer.',
        example: { japanese: 'よかったらどうぞ。', romaji: 'Yokattara douzo.', english: 'If you\'d like, please have it.' },
      },
    ],
  },

  // --- Lesson 8: Paying Bills ---
  {
    id: 'household-08',
    topicId: 'household',
    title: 'Paying Bills',
    titleJp: '支払いをする',
    description: 'Handle utility bills and payments',
    order: 8,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '電気代の請求書が来たけど、高くない？',
        romaji: 'Denki-dai no seikyuusho ga kita kedo, takaku nai?',
        english: 'The electricity bill came, but isn\'t it expensive?',
      },
      {
        speaker: 'Partner',
        speakerJp: 'パートナー',
        japanese: '本当だ。先月より三千円も高いね。エアコンのせいかな。',
        romaji: 'Hontou da. Sengetsu yori sanzen en mo takai ne. Eakon no sei kana.',
        english: 'You\'re right. It\'s 3,000 yen more than last month. Maybe because of the air conditioning.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'コンビニで払えるよね？期限はいつまで？',
        romaji: 'Konbini de haraeru yo ne? Kigen wa itsu made?',
        english: 'We can pay at the convenience store, right? When\'s the deadline?',
      },
      {
        speaker: 'Partner',
        speakerJp: 'パートナー',
        japanese: '来週の金曜日までだよ。自動引き落としにした方がいいかもね。',
        romaji: 'Raishuu no kinyoubi made da yo. Jidou hikiotoshi ni shita hou ga ii kamo ne.',
        english: 'By next Friday. Maybe we should set up automatic payment.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そうだね。ガス代と水道代もまとめて自動引き落としにしよう。',
        romaji: 'Sou da ne. Gasu-dai to suidou-dai mo matomete jidou hikiotoshi ni shiyou.',
        english: 'Yeah. Let\'s set up automatic payment for gas and water too.',
      },
    ],
    vocabulary: [
      { japanese: '電気代', romaji: 'denki-dai', english: 'Electricity bill', partOfSpeech: 'noun' },
      { japanese: '請求書', romaji: 'seikyuusho', english: 'Invoice / bill', partOfSpeech: 'noun' },
      { japanese: '自動引き落とし', romaji: 'jidou hikiotoshi', english: 'Automatic payment', partOfSpeech: 'noun' },
      { japanese: '期限', romaji: 'kigen', english: 'Deadline', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜より (Compared to ~)',
        content: 'Noun + より means "compared to ~." 先月より高い = "more expensive than last month."',
        example: { japanese: '先月より高いです。', romaji: 'Sengetsu yori takai desu.', english: 'It\'s more expensive than last month.' },
      },
      {
        title: '〜のせい (Because of ~ / Due to ~)',
        content: '〜のせい means "because of ~" and often implies blame or a negative cause.',
        example: { japanese: 'エアコンのせいかな。', romaji: 'Eakon no sei kana.', english: 'Maybe because of the air conditioning.' },
      },
    ],
  },

  // --- Lesson 9: Moving to a New Place ---
  {
    id: 'household-09',
    topicId: 'household',
    title: 'Moving to a New Place',
    titleJp: '引っ越し',
    description: 'Handle moving logistics and set up your new home',
    order: 9,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '来月引っ越すことになりました。引っ越し業者を探しています。',
        romaji: 'Raigetsu hikkosu koto ni narimashita. Hikkoshi gyousha o sagashite imasu.',
        english: 'I\'ll be moving next month. I\'m looking for a moving company.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '見積もりは取った？何社か比べた方がいいよ。',
        romaji: 'Mitsumori wa totta? Nan-sha ka kurabeta hou ga ii yo.',
        english: 'Did you get an estimate? You should compare a few companies.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'まだです。荷物は段ボール二十箱くらいになりそうです。',
        romaji: 'Mada desu. Nimotsu wa danbooru nijuuppako kurai ni narisou desu.',
        english: 'Not yet. My stuff will probably be about twenty boxes.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '電気とガスの手続きも忘れないでね。引っ越し前に連絡しておかないと。',
        romaji: 'Denki to gasu no tetsuzuki mo wasurenaide ne. Hikkoshi mae ni renraku shite okanai to.',
        english: 'Don\'t forget the electricity and gas procedures. You need to contact them before moving.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'そうだね。転出届も出さないといけないんだった。',
        romaji: 'Sou da ne. Tenshutsu-todoke mo dasanai to ikenai n datta.',
        english: 'Right. I also need to submit the moving-out notification.',
      },
    ],
    vocabulary: [
      { japanese: '引っ越し業者', romaji: 'hikkoshi gyousha', english: 'Moving company', partOfSpeech: 'noun' },
      { japanese: '見積もり', romaji: 'mitsumori', english: 'Estimate / quote', partOfSpeech: 'noun' },
      { japanese: '段ボール', romaji: 'danbooru', english: 'Cardboard box', partOfSpeech: 'noun' },
      { japanese: '手続き', romaji: 'tetsuzuki', english: 'Procedure / paperwork', partOfSpeech: 'noun' },
      { japanese: '転出届', romaji: 'tenshutsu-todoke', english: 'Moving-out notification', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜ことになる (It has been decided that ~)',
        content: 'Verb dictionary form + ことになる means something has been decided or determined, often by circumstances.',
        example: { japanese: '引っ越すことになりました。', romaji: 'Hikkosu koto ni narimashita.', english: 'It\'s been decided that I\'ll move.' },
      },
      {
        title: '〜ないといけない (Must do ~)',
        content: 'Verb ない-form + といけない means "must do" or "have to." It expresses obligation.',
        example: { japanese: '届けを出さないといけない。', romaji: 'Todoke o dasanai to ikenai.', english: 'I have to submit the notification.' },
      },
    ],
  },

  // --- Lesson 10: Home Organization ---
  {
    id: 'household-10',
    topicId: 'household',
    title: 'Home Organization',
    titleJp: '家の整理整頓',
    description: 'Organize and declutter your living space',
    order: 10,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '部屋が散らかってきたから、片付けよう。',
        romaji: 'Heya ga chirakatte kita kara, katazukeyou.',
        english: 'The room is getting messy, so let\'s tidy up.',
      },
      {
        speaker: 'Partner',
        speakerJp: 'パートナー',
        japanese: 'そうだね。使わないものは捨てた方がいいよ。',
        romaji: 'Sou da ne. Tsukawanai mono wa suteta hou ga ii yo.',
        english: 'Yeah. We should throw away things we don\'t use.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'この服はもう着ないから、リサイクルに出そうか。',
        romaji: 'Kono fuku wa mou kinai kara, risaikuru ni dasou ka.',
        english: 'I won\'t wear these clothes anymore, so shall we recycle them?',
      },
      {
        speaker: 'Partner',
        speakerJp: 'パートナー',
        japanese: 'いい考えだね。本は棚に戻して、書類はファイルに入れよう。',
        romaji: 'Ii kangae da ne. Hon wa tana ni modoshite, shorui wa fairu ni ireyou.',
        english: 'Good idea. Let\'s put books back on the shelf and file the documents.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '収納ボックスも買った方がいいかも。百均で買えるよ。',
        romaji: 'Shuunou bokkusu mo katta hou ga ii kamo. Hyakkin de kaeru yo.',
        english: 'We should maybe buy storage boxes too. We can get them at the 100-yen store.',
      },
    ],
    vocabulary: [
      { japanese: '散らかる', romaji: 'chirakaru', english: 'To be messy / cluttered', partOfSpeech: 'verb' },
      { japanese: '片付ける', romaji: 'katazukeru', english: 'To tidy up', partOfSpeech: 'verb' },
      { japanese: '収納', romaji: 'shuunou', english: 'Storage', partOfSpeech: 'noun' },
      { japanese: '百均', romaji: 'hyakkin', english: '100-yen store', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜てきた (Has been becoming ~)',
        content: 'Verb て-form + きた can express a gradual change up to the present. 散らかってきた = "has gotten messy."',
        example: { japanese: '部屋が散らかってきた。', romaji: 'Heya ga chirakatte kita.', english: 'The room has gotten messy.' },
      },
      {
        title: '〜に出す (To put out for ~)',
        content: 'Noun + に出す means to put something out for a particular purpose.',
        example: { japanese: 'リサイクルに出しましょう。', romaji: 'Risaikuru ni dashimashou.', english: 'Let\'s put it out for recycling.' },
      },
    ],
  },

  // ============================================================
  // TOPIC 15: HOBBIES & INTERESTS (趣味と興味)
  // ============================================================

  // --- Lesson 1: Asking About Hobbies ---
  {
    id: 'hobbies-01',
    topicId: 'hobbies',
    title: 'Asking About Hobbies',
    titleJp: '趣味を聞く',
    description: 'Ask about and share hobbies in conversation',
    order: 1,
    dialogue: [
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: 'スミスさんの趣味は何ですか？',
        romaji: 'Sumisu-san no shumi wa nan desu ka?',
        english: 'What are your hobbies, Smith?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '写真を撮ることと、料理をすることが好きです。',
        romaji: 'Shashin o toru koto to, ryouri o suru koto ga suki desu.',
        english: 'I like taking photos and cooking.',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: 'いいですね！どんな写真を撮りますか？',
        romaji: 'Ii desu ne! Donna shashin o torimasu ka?',
        english: 'That\'s nice! What kind of photos do you take?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '主に風景写真です。田中さんは何か趣味がありますか？',
        romaji: 'Omo ni fuukei shashin desu. Tanaka-san wa nanika shumi ga arimasu ka?',
        english: 'Mainly landscape photos. Do you have any hobbies, Tanaka?',
      },
      {
        speaker: 'Tanaka',
        speakerJp: '田中さん',
        japanese: '私はヨガと読書が趣味です。最近はキャンプにも興味があります。',
        romaji: 'Watashi wa yoga to dokusho ga shumi desu. Saikin wa kyanpu ni mo kyoumi ga arimasu.',
        english: 'My hobbies are yoga and reading. Recently I\'m also interested in camping.',
      },
    ],
    vocabulary: [
      { japanese: '趣味', romaji: 'shumi', english: 'Hobby', partOfSpeech: 'noun' },
      { japanese: '風景', romaji: 'fuukei', english: 'Scenery / landscape', partOfSpeech: 'noun' },
      { japanese: '読書', romaji: 'dokusho', english: 'Reading', partOfSpeech: 'noun' },
      { japanese: '興味', romaji: 'kyoumi', english: 'Interest', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜ことが好きです (I like doing ~)',
        content: 'Verb dictionary form + ことが好きです expresses liking an activity. こと turns the verb into a noun.',
        example: { japanese: '写真を撮ることが好きです。', romaji: 'Shashin o toru koto ga suki desu.', english: 'I like taking photos.' },
      },
      {
        title: '〜に興味がある (To be interested in ~)',
        content: 'Noun + に興味がある means "to be interested in ~."',
        example: { japanese: 'キャンプに興味があります。', romaji: 'Kyanpu ni kyoumi ga arimasu.', english: 'I\'m interested in camping.' },
      },
    ],
  },

  // --- Lesson 2: Sports ---
  {
    id: 'hobbies-02',
    topicId: 'hobbies',
    title: 'Sports',
    titleJp: 'スポーツ',
    description: 'Talk about playing and watching sports',
    order: 2,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '何かスポーツをしていますか？',
        romaji: 'Nanika supootsu o shite imasu ka?',
        english: 'Do you play any sports?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '週に二回ジムに行っています。あとは、たまにテニスをします。',
        romaji: 'Shuu ni ni-kai jimu ni itte imasu. Ato wa, tama ni tenisu o shimasu.',
        english: 'I go to the gym twice a week. I also play tennis occasionally.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'テニスはいいですね。今度一緒にやりませんか？',
        romaji: 'Tenisu wa ii desu ne. Kondo issho ni yarimasen ka?',
        english: 'Tennis is great. Would you like to play together sometime?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ぜひ！近くにテニスコートがあるので、予約しましょう。',
        romaji: 'Zehi! Chikaku ni tenisu kooto ga aru node, yoyaku shimashou.',
        english: 'Absolutely! There\'s a tennis court nearby, so let\'s book it.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '野球も好きですか？今週末、試合を見に行く予定です。',
        romaji: 'Yakyuu mo suki desu ka? Konshuumatsu, shiai o mi ni iku yotei desu.',
        english: 'Do you like baseball too? I\'m planning to go watch a game this weekend.',
      },
    ],
    vocabulary: [
      { japanese: 'ジム', romaji: 'jimu', english: 'Gym', partOfSpeech: 'noun' },
      { japanese: 'たまに', romaji: 'tama ni', english: 'Occasionally', partOfSpeech: 'adverb' },
      { japanese: '試合', romaji: 'shiai', english: 'Game / match', partOfSpeech: 'noun' },
      { japanese: '予約', romaji: 'yoyaku', english: 'Reservation / booking', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '週に〜回 (~ times per week)',
        content: 'Time period + に + number + 回 expresses frequency. 週に二回 = "twice a week."',
        example: { japanese: '週に二回ジムに行きます。', romaji: 'Shuu ni ni-kai jimu ni ikimasu.', english: 'I go to the gym twice a week.' },
      },
      {
        title: '〜ませんか (Won\'t you ~? / Would you like to ~?)',
        content: 'Verb stem + ませんか is a polite invitation. It is softer than ましょう.',
        example: { japanese: '一緒にやりませんか？', romaji: 'Issho ni yarimasen ka?', english: 'Would you like to do it together?' },
      },
    ],
  },

  // --- Lesson 3: Music ---
  {
    id: 'hobbies-03',
    topicId: 'hobbies',
    title: 'Music',
    titleJp: '音楽',
    description: 'Discuss music tastes and playing instruments',
    order: 3,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'どんな音楽が好きですか？',
        romaji: 'Donna ongaku ga suki desu ka?',
        english: 'What kind of music do you like?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ジャズとクラシックが好きです。ピアノも少し弾けます。',
        romaji: 'Jazu to kurashikku ga suki desu. Piano mo sukoshi hikemasu.',
        english: 'I like jazz and classical. I can also play the piano a little.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'すごい！いつから弾いていますか？',
        romaji: 'Sugoi! Itsu kara hiite imasu ka?',
        english: 'Amazing! How long have you been playing?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '子供の頃からです。でも最近はあまり練習できていません。',
        romaji: 'Kodomo no koro kara desu. Demo saikin wa amari renshuu dekite imasen.',
        english: 'Since I was a child. But I haven\'t been able to practice much lately.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '来月ジャズのライブがありますよ。一緒に行きませんか？',
        romaji: 'Raigetsu jazu no raibu ga arimasu yo. Issho ni ikimasen ka?',
        english: 'There\'s a jazz concert next month. Would you like to go together?',
      },
    ],
    vocabulary: [
      { japanese: '音楽', romaji: 'ongaku', english: 'Music', partOfSpeech: 'noun' },
      { japanese: '弾く', romaji: 'hiku', english: 'To play (instrument)', partOfSpeech: 'verb' },
      { japanese: '練習', romaji: 'renshuu', english: 'Practice', partOfSpeech: 'noun' },
      { japanese: 'ライブ', romaji: 'raibu', english: 'Live concert', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜の頃から (Since the time of ~)',
        content: 'Noun + の頃から means "since the time of ~." 子供の頃から = "since childhood."',
        example: { japanese: '子供の頃からです。', romaji: 'Kodomo no koro kara desu.', english: 'Since I was a child.' },
      },
      {
        title: 'あまり〜ない (Not much / Not very)',
        content: 'あまり + negative verb means "not much" or "not very." It softens a negative statement.',
        example: { japanese: 'あまり練習できていません。', romaji: 'Amari renshuu dekite imasen.', english: 'I haven\'t been able to practice much.' },
      },
    ],
  },

  // --- Lesson 4: Reading ---
  {
    id: 'hobbies-04',
    topicId: 'hobbies',
    title: 'Reading',
    titleJp: '読書',
    description: 'Talk about books and reading habits',
    order: 4,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '最近、いい本を読みましたか？',
        romaji: 'Saikin, ii hon o yomimashita ka?',
        english: 'Have you read any good books recently?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'はい、村上春樹の新しい小説を読みました。とても面白かったです。',
        romaji: 'Hai, Murakami Haruki no atarashii shousetsu o yomimashita. Totemo omoshirokatta desu.',
        english: 'Yes, I read Murakami Haruki\'s new novel. It was very interesting.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'どんな内容ですか？ミステリーですか？',
        romaji: 'Donna naiyou desu ka? Misuterii desu ka?',
        english: 'What\'s it about? Is it a mystery?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'ミステリーというより、不思議な雰囲気の物語です。おすすめですよ。',
        romaji: 'Misuterii to iu yori, fushigi na fun\'iki no monogatari desu. Osusume desu yo.',
        english: 'Rather than a mystery, it\'s a story with a mysterious atmosphere. I recommend it.',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '今度借りてもいいですか？私は最近、歴史の本にはまっています。',
        romaji: 'Kondo karite mo ii desu ka? Watashi wa saikin, rekishi no hon ni hamatte imasu.',
        english: 'May I borrow it sometime? I\'ve been into history books lately.',
      },
    ],
    vocabulary: [
      { japanese: '小説', romaji: 'shousetsu', english: 'Novel', partOfSpeech: 'noun' },
      { japanese: '内容', romaji: 'naiyou', english: 'Content / plot', partOfSpeech: 'noun' },
      { japanese: '物語', romaji: 'monogatari', english: 'Story / tale', partOfSpeech: 'noun' },
      { japanese: 'おすすめ', romaji: 'osusume', english: 'Recommendation', partOfSpeech: 'noun' },
      { japanese: 'はまる', romaji: 'hamaru', english: 'To be into / hooked on', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜というより (Rather than ~)',
        content: 'A というより B means "rather than A, it\'s more B." It corrects or adjusts a description.',
        example: { japanese: 'ミステリーというより不思議な物語です。', romaji: 'Misuterii to iu yori fushigi na monogatari desu.', english: 'Rather than a mystery, it\'s a mysterious story.' },
      },
      {
        title: '〜にはまっている (To be into ~)',
        content: 'Noun + にはまっている means to be deeply into something or hooked on it.',
        example: { japanese: '歴史の本にはまっています。', romaji: 'Rekishi no hon ni hamatte imasu.', english: 'I\'m into history books.' },
      },
    ],
  },

  // --- Lesson 5: Cooking as a Hobby ---
  {
    id: 'hobbies-05',
    topicId: 'hobbies',
    title: 'Cooking as a Hobby',
    titleJp: '趣味の料理',
    description: 'Discuss cooking as a creative hobby',
    order: 5,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '料理が上手ですね。いつも自炊していますか？',
        romaji: 'Ryouri ga jouzu desu ne. Itsumo jisui shite imasu ka?',
        english: 'You\'re good at cooking. Do you always cook for yourself?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、ほとんど毎日作っています。新しいレシピを試すのが楽しいです。',
        romaji: 'Hai, hotondo mainichi tsukutte imasu. Atarashii reshipi o tamesu no ga tanoshii desu.',
        english: 'Yes, I cook almost every day. Trying new recipes is fun.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '得意料理は何ですか？',
        romaji: 'Tokui ryouri wa nan desu ka?',
        english: 'What\'s your specialty dish?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'パスタが得意です。最近は和食にも挑戦しています。',
        romaji: 'Pasuta ga tokui desu. Saikin wa washoku ni mo chousen shite imasu.',
        english: 'I\'m good at pasta. Recently I\'ve been trying Japanese cooking too.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '今度、料理を教えてくれませんか？私は全然料理ができないんです。',
        romaji: 'Kondo, ryouri o oshiete kuremasen ka? Watashi wa zenzen ryouri ga dekinai n desu.',
        english: 'Could you teach me to cook sometime? I can\'t cook at all.',
      },
    ],
    vocabulary: [
      { japanese: '自炊', romaji: 'jisui', english: 'Cooking for oneself', partOfSpeech: 'noun' },
      { japanese: '得意料理', romaji: 'tokui ryouri', english: 'Specialty dish', partOfSpeech: 'noun' },
      { japanese: '和食', romaji: 'washoku', english: 'Japanese cuisine', partOfSpeech: 'noun' },
      { japanese: '挑戦する', romaji: 'chousen suru', english: 'To challenge / try', partOfSpeech: 'verb' },
    ],
    grammarNotes: [
      {
        title: '〜のが楽しい (Doing ~ is fun)',
        content: 'Verb dictionary form + のが + adjective uses の to turn a verb phrase into a noun subject. 試すのが楽しい = "trying is fun."',
        example: { japanese: '新しいレシピを試すのが楽しいです。', romaji: 'Atarashii reshipi o tamesu no ga tanoshii desu.', english: 'Trying new recipes is fun.' },
      },
      {
        title: '全然〜ない (Not at all)',
        content: '全然 + negative verb means "not at all." It emphasizes complete inability or absence.',
        example: { japanese: '全然料理ができません。', romaji: 'Zenzen ryouri ga dekimasen.', english: 'I can\'t cook at all.' },
      },
    ],
  },

  // --- Lesson 6: Photography ---
  {
    id: 'hobbies-06',
    topicId: 'hobbies',
    title: 'Photography',
    titleJp: '写真',
    description: 'Share your photography hobby and techniques',
    order: 6,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'この写真、きれいですね！どこで撮ったんですか？',
        romaji: 'Kono shashin, kirei desu ne! Doko de tottan desu ka?',
        english: 'This photo is beautiful! Where did you take it?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '先週、京都に行った時に撮りました。朝早く起きて撮影したんです。',
        romaji: 'Senshuu, Kyouto ni itta toki ni torimashita. Asa hayaku okite satsuei shita n desu.',
        english: 'I took it when I went to Kyoto last week. I woke up early in the morning to shoot.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'どんなカメラを使っていますか？',
        romaji: 'Donna kamera o tsukatte imasu ka?',
        english: 'What kind of camera do you use?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'ミラーレスカメラを使っています。スマホでも十分きれいに撮れますよ。',
        romaji: 'Miraresu kamera o tsukatte imasu. Sumaho de mo juubun kirei ni toremasu yo.',
        english: 'I use a mirrorless camera. But you can take beautiful photos with a smartphone too.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '写真の撮り方を教えてほしいです。コツはありますか？',
        romaji: 'Shashin no torikata o oshiete hoshii desu. Kotsu wa arimasu ka?',
        english: 'I want you to teach me how to take photos. Do you have any tips?',
      },
    ],
    vocabulary: [
      { japanese: '撮影', romaji: 'satsuei', english: 'Photography / shooting', partOfSpeech: 'noun' },
      { japanese: 'ミラーレス', romaji: 'miraresu', english: 'Mirrorless (camera)', partOfSpeech: 'noun' },
      { japanese: '撮り方', romaji: 'torikata', english: 'Way of taking (photos)', partOfSpeech: 'noun' },
      { japanese: 'コツ', romaji: 'kotsu', english: 'Tips / knack', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜た時に (When I did ~)',
        content: 'Verb た-form + 時に means "when I did ~." It describes when something happened in the past.',
        example: { japanese: '京都に行った時に撮りました。', romaji: 'Kyouto ni itta toki ni torimashita.', english: 'I took it when I went to Kyoto.' },
      },
      {
        title: '〜てほしい (I want someone to ~)',
        content: 'Verb て-form + ほしい expresses wanting someone else to do something for you.',
        example: { japanese: '教えてほしいです。', romaji: 'Oshiete hoshii desu.', english: 'I want you to teach me.' },
      },
    ],
  },

  // --- Lesson 7: Gaming ---
  {
    id: 'hobbies-07',
    topicId: 'hobbies',
    title: 'Gaming',
    titleJp: 'ゲーム',
    description: 'Talk about video games and gaming culture',
    order: 7,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'ゲームはしますか？最近は何をプレイしていますか？',
        romaji: 'Geemu wa shimasu ka? Saikin wa nani o purei shite imasu ka?',
        english: 'Do you play games? What are you playing recently?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'RPGが好きで、今はファイナルファンタジーをやっています。',
        romaji: 'RPG ga suki de, ima wa Fainaru Fantajii o yatte imasu.',
        english: 'I like RPGs, and I\'m currently playing Final Fantasy.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'あのシリーズは面白いですよね。オンラインで一緒にできるゲームもありますか？',
        romaji: 'Ano shiriizu wa omoshiroi desu yo ne. Onrain de issho ni dekiru geemu mo arimasu ka?',
        english: 'That series is fun, right? Are there games we can play online together?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'もちろん！今夜、一緒にやりませんか？ボイスチャットしながら遊びましょう。',
        romaji: 'Mochiron! Konya, issho ni yarimasen ka? Boisu chatto shinagara asobimashou.',
        english: 'Of course! Shall we play together tonight? Let\'s play while voice chatting.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'いいですね！八時からでいいですか？あまり夜更かししないようにしましょうね。',
        romaji: 'Ii desu ne! Hachi-ji kara de ii desu ka? Amari yofukashi shinai you ni shimashou ne.',
        english: 'Sounds good! Is 8 PM okay? Let\'s try not to stay up too late.',
      },
    ],
    vocabulary: [
      { japanese: 'プレイする', romaji: 'purei suru', english: 'To play (a game)', partOfSpeech: 'verb' },
      { japanese: 'シリーズ', romaji: 'shiriizu', english: 'Series', partOfSpeech: 'noun' },
      { japanese: 'ボイスチャット', romaji: 'boisu chatto', english: 'Voice chat', partOfSpeech: 'noun' },
      { japanese: '夜更かし', romaji: 'yofukashi', english: 'Staying up late', partOfSpeech: 'noun' },
    ],
    grammarNotes: [
      {
        title: '〜ながら (While doing ~)',
        content: 'Verb stem + ながら means "while doing ~." It describes two simultaneous actions.',
        example: { japanese: 'チャットしながら遊びましょう。', romaji: 'Chatto shinagara asobimashou.', english: 'Let\'s play while chatting.' },
      },
      {
        title: '〜ないようにする (To try not to ~)',
        content: 'Verb ない-form + ようにする means "to make sure not to ~" or "to try not to."',
        example: { japanese: '夜更かししないようにしましょう。', romaji: 'Yofukashi shinai you ni shimashou.', english: 'Let\'s try not to stay up too late.' },
      },
    ],
  },

  // --- Lesson 8: Traveling ---
  {
    id: 'hobbies-08',
    topicId: 'hobbies',
    title: 'Traveling',
    titleJp: '旅行',
    description: 'Share travel experiences and future plans',
    order: 8,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '旅行は好きですか？今まで一番良かった場所はどこですか？',
        romaji: 'Ryokou wa suki desu ka? Ima made ichiban yokatta basho wa doko desu ka?',
        english: 'Do you like traveling? What\'s the best place you\'ve been to?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '沖縄が最高でした。海がとてもきれいで、食べ物もおいしかったです。',
        romaji: 'Okinawa ga saikou deshita. Umi ga totemo kirei de, tabemono mo oishikatta desu.',
        english: 'Okinawa was the best. The ocean was beautiful and the food was delicious.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '私も行ってみたいです。次はどこに行きたいですか？',
        romaji: 'Watashi mo itte mitai desu. Tsugi wa doko ni ikitai desu ka?',
        english: 'I want to go there too. Where do you want to go next?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '北海道に行きたいです。冬に雪まつりを見たいと思っています。',
        romaji: 'Hokkaidou ni ikitai desu. Fuyu ni yuki matsuri o mitai to omotte imasu.',
        english: 'I want to go to Hokkaido. I\'m thinking of seeing the snow festival in winter.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '一緒に計画を立てませんか？早めに予約した方が安いですよ。',
        romaji: 'Issho ni keikaku o tatemasen ka? Hayame ni yoyaku shita hou ga yasui desu yo.',
        english: 'Shall we plan together? It\'s cheaper if we book early.',
      },
    ],
    vocabulary: [
      { japanese: '旅行', romaji: 'ryokou', english: 'Travel / trip', partOfSpeech: 'noun' },
      { japanese: '最高', romaji: 'saikou', english: 'The best / supreme', partOfSpeech: 'na-adjective' },
      { japanese: '雪まつり', romaji: 'yuki matsuri', english: 'Snow festival', partOfSpeech: 'noun' },
      { japanese: '計画を立てる', romaji: 'keikaku o tateru', english: 'To make a plan', partOfSpeech: 'phrase' },
    ],
    grammarNotes: [
      {
        title: '〜てみたい (Want to try ~)',
        content: 'Verb て-form + みたい means "want to try doing ~." It combines desire with attempting something new.',
        example: { japanese: '行ってみたいです。', romaji: 'Itte mitai desu.', english: 'I want to try going there.' },
      },
      {
        title: '〜と思っている (I\'m thinking of ~)',
        content: 'Verb + と思っている expresses an ongoing thought or plan, showing you\'ve been considering something.',
        example: { japanese: '見たいと思っています。', romaji: 'Mitai to omotte imasu.', english: 'I\'m thinking of seeing it.' },
      },
    ],
  },

  // --- Lesson 9: Learning New Skills ---
  {
    id: 'hobbies-09',
    topicId: 'hobbies',
    title: 'Learning New Skills',
    titleJp: '新しいスキルを学ぶ',
    description: 'Talk about learning new things as a hobby',
    order: 9,
    dialogue: [
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '最近、何か新しいことを始めましたか？',
        romaji: 'Saikin, nanika atarashii koto o hajimemashita ka?',
        english: 'Have you started anything new recently?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: 'はい、陶芸教室に通い始めました。まだ初心者ですけど。',
        romaji: 'Hai, tougei kyoushitsu ni kayoi-hajimemashita. Mada shoshinsha desu kedo.',
        english: 'Yes, I started going to a pottery class. I\'m still a beginner, though.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '素敵ですね！難しいですか？',
        romaji: 'Suteki desu ne! Muzukashii desu ka?',
        english: 'How lovely! Is it difficult?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '最初は難しかったですが、慣れてきました。先生がとても丁寧に教えてくれます。',
        romaji: 'Saisho wa muzukashikatta desu ga, narete kimashita. Sensei ga totemo teinei ni oshiete kuremasu.',
        english: 'It was hard at first, but I\'ve been getting used to it. The teacher explains very carefully.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '私も何か習い事をしたいなあ。おすすめはありますか？',
        romaji: 'Watashi mo nanika narai-goto o shitai naa. Osusume wa arimasu ka?',
        english: 'I want to take up a hobby class too. Any recommendations?',
      },
    ],
    vocabulary: [
      { japanese: '陶芸', romaji: 'tougei', english: 'Pottery', partOfSpeech: 'noun' },
      { japanese: '初心者', romaji: 'shoshinsha', english: 'Beginner', partOfSpeech: 'noun' },
      { japanese: '慣れる', romaji: 'nareru', english: 'To get used to', partOfSpeech: 'verb' },
      { japanese: '習い事', romaji: 'narai-goto', english: 'Lessons / hobby class', partOfSpeech: 'noun' },
      { japanese: '丁寧', romaji: 'teinei', english: 'Polite / careful', partOfSpeech: 'na-adjective' },
    ],
    grammarNotes: [
      {
        title: '〜始める (To begin doing ~)',
        content: 'Verb stem + 始める means "to start doing ~." 通い始める = "to start attending."',
        example: { japanese: '陶芸教室に通い始めました。', romaji: 'Tougei kyoushitsu ni kayoi-hajimemashita.', english: 'I started attending a pottery class.' },
      },
      {
        title: '〜てくれる (Someone does ~ for me)',
        content: 'Verb て-form + くれる means someone does something for you as a favor. It shows gratitude.',
        example: { japanese: '先生が教えてくれます。', romaji: 'Sensei ga oshiete kuremasu.', english: 'The teacher teaches me (and I appreciate it).' },
      },
    ],
  },

  // --- Lesson 10: Inviting to a Hobby ---
  {
    id: 'hobbies-10',
    topicId: 'hobbies',
    title: 'Inviting to a Hobby',
    titleJp: '趣味に誘う',
    description: 'Invite someone to join you in a hobby activity',
    order: 10,
    dialogue: [
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '今度の日曜日、ハイキングに行く予定なんですが、一緒にどうですか？',
        romaji: 'Kondo no nichiyoubi, haikingu ni iku yotei nan desu ga, issho ni dou desu ka?',
        english: 'I\'m planning to go hiking this Sunday. Would you like to join?',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: 'いいですね！行きたいです。どこに行きますか？',
        romaji: 'Ii desu ne! Ikitai desu. Doko ni ikimasu ka?',
        english: 'Sounds great! I want to go. Where are you going?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '高尾山です。初心者向けのコースがあるので安心ですよ。',
        romaji: 'Takao-san desu. Shoshinsha muke no koosu ga aru node anshin desu yo.',
        english: 'Mount Takao. There\'s a beginner-friendly course, so don\'t worry.',
      },
      {
        speaker: 'Friend',
        speakerJp: '友達',
        japanese: '何を持っていけばいいですか？準備するものはありますか？',
        romaji: 'Nani o motte ikeba ii desu ka? Junbi suru mono wa arimasu ka?',
        english: 'What should I bring? Is there anything I should prepare?',
      },
      {
        speaker: 'You',
        speakerJp: 'あなた',
        japanese: '歩きやすい靴と水があれば大丈夫です。お弁当を持っていくと山頂で食べられますよ。',
        romaji: 'Arukiyasui kutsu to mizu ga areba daijoubu desu. Obentou o motte iku to sanchou de taberaremasu yo.',
        english: 'Comfortable shoes and water is all you need. If you bring a lunch, you can eat it at the summit.',
      },
    ],
    vocabulary: [
      { japanese: 'ハイキング', romaji: 'haikingu', english: 'Hiking', partOfSpeech: 'noun' },
      { japanese: '初心者向け', romaji: 'shoshinsha muke', english: 'Beginner-friendly', partOfSpeech: 'phrase' },
      { japanese: '山頂', romaji: 'sanchou', english: 'Mountain summit', partOfSpeech: 'noun' },
      { japanese: '歩きやすい', romaji: 'arukiyasui', english: 'Easy to walk in', partOfSpeech: 'i-adjective' },
    ],
    grammarNotes: [
      {
        title: '〜やすい (Easy to ~)',
        content: 'Verb stem + やすい means "easy to ~." 歩きやすい = "easy to walk in." The opposite is 〜にくい (hard to ~).',
        example: { japanese: '歩きやすい靴', romaji: 'arukiyasui kutsu', english: 'Easy-to-walk-in shoes' },
      },
      {
        title: '〜向け (Aimed at ~ / For ~)',
        content: 'Noun + 向け means "aimed at" or "designed for." 初心者向け = "for beginners."',
        example: { japanese: '初心者向けのコースがあります。', romaji: 'Shoshinsha muke no koosu ga arimasu.', english: 'There is a course for beginners.' },
      },
    ],
  },
];
