export type GameId = "quiz" | "memory" | "drag" | "shoot" | "race" | "speak";

export type GameCard = {
  id: GameId;
  title: string;
  icon: string;
  accent: string;
  blurb: string;
};

export type VocabWord = {
  id: string;
  word: string;
  phonetic: string;
  meaning: string;
  emoji: string;
  example: string;
};

export type Topic = {
  slug: string;
  title: string;
  icon: string;
  description: string;
  border: string;
  glow: string;
  cardTone: string;
  words: VocabWord[];
};

export type QuizMode = "emoji-to-word" | "word-to-emoji" | "word-to-meaning";

export type QuizQuestion = {
  prompt: string;
  options: string[];
  answer: string;
};

const createWords = (
  prefix: string,
  entries: Array<[string, string, string, string, string]>,
): VocabWord[] =>
  entries.map(([word, phonetic, meaning, emoji, example], index) => ({
    id: `${prefix}-${index + 1}`,
    word,
    phonetic,
    meaning,
    emoji,
    example,
  }));

export const gameCards: GameCard[] = [
  {
    id: "quiz",
    title: "Quiz",
    icon: "🧩",
    accent: "from-violet-500 to-fuchsia-500",
    blurb: "Answer 10 multiple-choice questions.",
  },
  {
    id: "memory",
    title: "Memory",
    icon: "🃏",
    accent: "from-pink-500 to-rose-500",
    blurb: "Match emoji cards with word cards.",
  },
  {
    id: "drag",
    title: "Drag",
    icon: "🎯",
    accent: "from-orange-500 to-red-500",
    blurb: "Pair each word with the correct picture.",
  },
  {
    id: "shoot",
    title: "Shoot",
    icon: "🚀",
    accent: "from-red-500 to-pink-500",
    blurb: "Hit the correct target before losing lives.",
  },
  {
    id: "race",
    title: "Race",
    icon: "🏎️",
    accent: "from-lime-500 to-green-500",
    blurb: "Keep your racer moving with quick answers.",
  },
  {
    id: "speak",
    title: "Speak",
    icon: "🎤",
    accent: "from-sky-500 to-cyan-500",
    blurb: "Listen, repeat, and build a speaking streak.",
  },
];

export const topics: Topic[] = [
  {
    slug: "fruits",
    title: "Fruits",
    icon: "🍎",
    description: "Fresh everyday fruit vocabulary for young learners.",
    border: "border-red-400",
    glow: "shadow-[0_18px_50px_rgba(248,113,113,0.22)]",
    cardTone: "from-red-50 to-amber-50",
    words: createWords("fruits", [
      ["apple", "/ˈæp.əl/", "táo", "🍎", "I eat an apple after lunch."],
      ["banana", "/bəˈnæn.ə/", "chuối", "🍌", "The banana is yellow and sweet."],
      ["orange", "/ˈɔːr.ɪndʒ/", "cam", "🍊", "She drinks orange juice every morning."],
      ["grape", "/ɡreɪp/", "nho", "🍇", "These grapes are small and juicy."],
      ["watermelon", "/ˈwɔː.t̬ɚˌmel.ən/", "dưa hấu", "🍉", "We share a big watermelon in summer."],
      ["pear", "/per/", "lê", "🍐", "A pear is on the kitchen table."],
      ["pineapple", "/ˈpaɪnˌæp.əl/", "dứa", "🍍", "Pineapple tastes sweet and sour."],
      ["strawberry", "/ˈstrɑːˌber.i/", "dâu tây", "🍓", "My sister likes strawberry cake."],
      ["mango", "/ˈmæŋ.ɡoʊ/", "xoài", "🥭", "The mango is ripe and soft."],
      ["peach", "/piːtʃ/", "đào", "🍑", "A peach has a soft skin."],
    ]),
  },
  {
    slug: "animals",
    title: "Animals",
    icon: "🐻",
    description: "Friendly animal words with easy visual cues.",
    border: "border-orange-400",
    glow: "shadow-[0_18px_50px_rgba(251,146,60,0.22)]",
    cardTone: "from-orange-50 to-yellow-50",
    words: createWords("animals", [
      ["dog", "/dɔːɡ/", "chó", "🐶", "The dog runs in the yard."],
      ["cat", "/kæt/", "mèo", "🐱", "Our cat sleeps on the sofa."],
      ["bird", "/bɝːd/", "chim", "🐦", "A bird is singing outside."],
      ["fish", "/fɪʃ/", "cá", "🐟", "The fish swims in the tank."],
      ["lion", "/ˈlaɪ.ən/", "sư tử", "🦁", "The lion is strong and loud."],
      ["elephant", "/ˈel.ə.fənt/", "voi", "🐘", "An elephant has a long trunk."],
      ["monkey", "/ˈmʌŋ.ki/", "khỉ", "🐵", "The monkey climbs the tree fast."],
      ["rabbit", "/ˈræb.ɪt/", "thỏ", "🐰", "A rabbit likes carrots."],
      ["turtle", "/ˈtɝː.t̬əl/", "rùa", "🐢", "The turtle moves slowly."],
      ["frog", "/frɑːɡ/", "ếch", "🐸", "The frog jumps into the pond."],
    ]),
  },
  {
    slug: "colors",
    title: "Colors",
    icon: "🎨",
    description: "Core colors children meet in books and games.",
    border: "border-fuchsia-400",
    glow: "shadow-[0_18px_50px_rgba(217,70,239,0.18)]",
    cardTone: "from-fuchsia-50 to-pink-50",
    words: createWords("colors", [
      ["red", "/red/", "màu đỏ", "🟥", "The balloon is red."],
      ["blue", "/bluː/", "màu xanh dương", "🟦", "My bag is blue."],
      ["yellow", "/ˈjel.oʊ/", "màu vàng", "🟨", "The sun looks yellow."],
      ["green", "/ɡriːn/", "màu xanh lá", "🟩", "The leaves are green."],
      ["purple", "/ˈpɝː.pəl/", "màu tím", "🟪", "She wears a purple dress."],
      ["orange", "/ˈɔːr.ɪndʒ/", "màu cam", "🟧", "The toy car is orange."],
      ["pink", "/pɪŋk/", "màu hồng", "🩷", "I have a pink notebook."],
      ["black", "/blæk/", "màu đen", "⬛", "His shoes are black."],
      ["white", "/waɪt/", "màu trắng", "⬜", "The paper is white."],
      ["brown", "/braʊn/", "màu nâu", "🟫", "The bear is brown."],
    ]),
  },
  {
    slug: "school",
    title: "School",
    icon: "🎒",
    description: "Classroom words for study, reading, and routines.",
    border: "border-sky-400",
    glow: "shadow-[0_18px_50px_rgba(56,189,248,0.22)]",
    cardTone: "from-sky-50 to-cyan-50",
    words: createWords("school", [
      ["book", "/bʊk/", "sách", "📘", "I put my book in the bag."],
      ["pen", "/pen/", "bút mực", "🖊️", "This pen writes smoothly."],
      ["pencil", "/ˈpen.səl/", "bút chì", "✏️", "The pencil is very sharp."],
      ["eraser", "/ɪˈreɪ.sɚ/", "gôm", "🩹", "Use the eraser to fix the answer."],
      ["ruler", "/ˈruː.lɚ/", "thước kẻ", "📏", "My ruler is thirty centimeters long."],
      ["desk", "/desk/", "bàn học", "🪑", "The desk is near the window."],
      ["teacher", "/ˈtiː.tʃɚ/", "giáo viên", "👩‍🏫", "The teacher explains the lesson."],
      ["student", "/ˈstuː.dənt/", "học sinh", "🧑‍🎓", "Every student opens the workbook."],
      ["notebook", "/ˈnoʊtˌbʊk/", "vở", "📓", "Her notebook is full of drawings."],
      ["backpack", "/ˈbækˌpæk/", "ba lô", "🎒", "My backpack is heavy today."],
    ]),
  },
  {
    slug: "transport",
    title: "Transport",
    icon: "🚌",
    description: "Travel and vehicle words with playful motion themes.",
    border: "border-emerald-400",
    glow: "shadow-[0_18px_50px_rgba(52,211,153,0.18)]",
    cardTone: "from-emerald-50 to-lime-50",
    words: createWords("transport", [
      ["car", "/kɑːr/", "xe hơi", "🚗", "My father drives a blue car."],
      ["bus", "/bʌs/", "xe buýt", "🚌", "The bus stops near the school."],
      ["train", "/treɪn/", "tàu hỏa", "🚆", "We take the train to the city."],
      ["bike", "/baɪk/", "xe đạp", "🚲", "She rides her bike every evening."],
      ["plane", "/pleɪn/", "máy bay", "✈️", "The plane flies above the clouds."],
      ["boat", "/boʊt/", "thuyền", "⛵", "A boat moves across the lake."],
      ["taxi", "/ˈtæk.si/", "taxi", "🚕", "We call a taxi after dinner."],
      ["truck", "/trʌk/", "xe tải", "🚚", "The truck carries many boxes."],
      ["motorbike", "/ˈmoʊ.t̬ɚˌbaɪk/", "xe máy", "🛵", "My uncle has a red motorbike."],
      ["subway", "/ˈsʌb.weɪ/", "tàu điện ngầm", "🚇", "The subway is fast in the city."],
    ]),
  },
  {
    slug: "family",
    title: "Family",
    icon: "👨‍👩‍👧‍👦",
    description: "The first people vocabulary every child learns.",
    border: "border-rose-400",
    glow: "shadow-[0_18px_50px_rgba(251,113,133,0.22)]",
    cardTone: "from-rose-50 to-orange-50",
    words: createWords("family", [
      ["mother", "/ˈmʌð.ɚ/", "mẹ", "👩", "My mother cooks dinner every evening."],
      ["father", "/ˈfɑː.ðɚ/", "bố", "👨", "Her father drives her to school."],
      ["sister", "/ˈsɪs.tɚ/", "chị gái hoặc em gái", "👧", "My sister loves painting cartoons."],
      ["brother", "/ˈbrʌð.ɚ/", "anh trai hoặc em trai", "👦", "His brother plays football after class."],
      ["grandmother", "/ˈɡrænˌmʌð.ɚ/", "bà", "👵", "We visit our grandmother on Sundays."],
      ["grandfather", "/ˈɡrænˌfɑː.ðɚ/", "ông", "👴", "My grandfather reads the newspaper slowly."],
      ["baby", "/ˈbeɪ.bi/", "em bé", "👶", "The baby is sleeping now."],
      ["family", "/ˈfæm.əl.i/", "gia đình", "🏠", "My family eats together every night."],
      ["uncle", "/ˈʌŋ.kəl/", "chú hoặc cậu", "🧔", "My uncle tells funny stories."],
      ["cousin", "/ˈkʌz.ən/", "anh chị em họ", "🧒", "My cousin lives in Da Nang."],
    ]),
  },
];

export const quizModes: Array<{
  id: QuizMode;
  label: string;
  description: string;
}> = [
  {
    id: "emoji-to-word",
    label: "Emoji to Word",
    description: "Read the picture first and choose the English word.",
  },
  {
    id: "word-to-emoji",
    label: "Word to Emoji",
    description: "See the English word and pick the matching icon.",
  },
  {
    id: "word-to-meaning",
    label: "Word to Meaning",
    description: "Match the English word with its Vietnamese meaning.",
  },
];

export function getTopic(slug: string) {
  return topics.find((topic) => topic.slug === slug);
}

export function getGame(gameId: string) {
  return gameCards.find((game) => game.id === gameId);
}

export function getWordsForCategory(category: string) {
  if (category === "all") {
    return topics.flatMap((topic) => topic.words);
  }

  return getTopic(category)?.words ?? [];
}

export function shuffle<T>(items: T[]) {
  const next = [...items];

  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
  }

  return next;
}

function uniqueOptions(items: string[], answer: string) {
  const options = items.filter((item, index) => items.indexOf(item) === index);

  if (!options.includes(answer)) {
    options.unshift(answer);
  }

  return options.slice(0, 4);
}

export function buildQuizQuestions(words: VocabWord[], mode: QuizMode, count = 10) {
  const source = shuffle(words).slice(0, Math.min(count, words.length));

  return source.map<QuizQuestion>((word) => {
    if (mode === "emoji-to-word") {
      return {
        prompt: `Which word matches ${word.emoji}?`,
        answer: word.word,
        options: shuffle(
          uniqueOptions(
            [word.word, ...shuffle(words).map((entry) => entry.word)],
            word.word,
          ),
        ),
      };
    }

    if (mode === "word-to-emoji") {
      return {
        prompt: `Which emoji matches "${word.word}"?`,
        answer: word.emoji,
        options: shuffle(
          uniqueOptions(
            [word.emoji, ...shuffle(words).map((entry) => entry.emoji)],
            word.emoji,
          ),
        ),
      };
    }

    return {
      prompt: `What is the meaning of "${word.word}"?`,
      answer: word.meaning,
      options: shuffle(
        uniqueOptions(
          [word.meaning, ...shuffle(words).map((entry) => entry.meaning)],
          word.meaning,
        ),
      ),
    };
  });
}
