/**
 * All the words on the site live here, so they are easy to change in one place.
 * The story, letter and lines come from the original "For Hanss" page.
 */

export const person = {
  name: "Hanshika",
  nickname: "Hanss",
  birthday: "24 December 2026",
  age: 19,
};

export const journey = [
  { path: "/", number: "01", title: "The Little Universe", short: "Universe" },
  { path: "/birthday", number: "02", title: "Her Special Day", short: "Birthday" },
  { path: "/our-story", number: "03", title: "Where Our Story Began", short: "Our story" },
  { path: "/memories", number: "04", title: "Little Moments, Big Memories", short: "Memories" },
  { path: "/little-things", number: "05", title: "The Little Things I Still Remember", short: "Little things" },
  { path: "/letter", number: "06", title: "A Letter for Hanss", short: "Letter" },
  { path: "/wishes", number: "07", title: "Things I Wish for You", short: "Wishes" },
  { path: "/words", number: "08", title: "Words That Remind Me of You", short: "Words" },
  { path: "/dates", number: "09", title: "Two Dates to Remember", short: "Dates" },
  { path: "/finale", number: "10", title: "The Final Little Surprise", short: "Finale" },
] as const;

export type JourneyPath = (typeof journey)[number]["path"];

export function journeyIndex(pathname: string) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return journey.findIndex((p) => p.path === clean);
}

export const opening = {
  first: "Some people become a familiar part of our story...",
  second: "And today, this little universe is celebrating YOU.",
  name: "HANSS",
  date: "24 December 2026",
  button: "Open Your Little Surprise ✨",
};

export const birthday = {
  kicker: "24 · December · 2026",
  heading: "HAPPY 19TH BIRTHDAY",
  name: "Hanshika",
  line: "Today, the universe celebrates you.",
  wishButton: "Make a Wish",
  wishTitle: "A wish, sent up for you",
  wish:
    "May 19 be gentler, brighter and full of moments that make you proud of yourself — peaceful days, good health, little adventures, genuine laughter, and every dream you've worked so hard for coming a little closer.",
  asciiCaption: "You, drawn in the letters of your own name.",
};

export type Chapter = {
  number: string;
  when: string;
  title: string;
  body: string[];
  note?: string;
  tone: "gold" | "lavender" | "blush" | "quiet" | "ivory";
  photo?: "class8Letter" | "lockets" | "nightSparkle";
};

export const story = {
  intro:
    "Life took its turns, and this is just a small timeline of how we came to know each other. No pressure, no expectations — just memories.",
  chapters: [
    {
      number: "Chapter 1",
      when: "Class 4",
      title: "The First Hello",
      tone: "gold",
      body: [
        "I saw you for the first time, then we got to know each other and became friends.",
        "A simple beginning that became a memorable part of my school days.",
      ],
    },
    {
      number: "Chapter 2",
      when: "Class 8",
      title: "Different Paths",
      tone: "lavender",
      body: [
        "We left that school, and life took us in different directions.",
        "That was also the year of a birthday I still remember: you gave a letter and chocolates to my sister for me. My sister ate the chocolates 😂 — but the letter reached me.",
      ],
      photo: "class8Letter",
    },
    {
      number: "Chapter 3",
      when: "The next two years",
      title: "Still Talking",
      tone: "blush",
      body: [
        "After we went our separate ways, we still talked. We kept talking for around two years, and during that time we got to know each other even better.",
        "You did so much for me — more than I can put into words. You supported me, cared for me and helped me through so many things. I will always be grateful for that.",
      ],
      photo: "lockets",
    },
    {
      number: "Chapter 4",
      when: "Around three years",
      title: "The Long Silence",
      tone: "quiet",
      body: ["Misunderstandings came between us, and we stopped talking for around three years."],
      note: "A quiet chapter. It is part of the story too.",
    },
    {
      number: "Chapter 5",
      when: "December 2026",
      title: "A New Conversation",
      tone: "ivory",
      body: [
        "We started talking again and clearing things up.",
        "I'm glad we can share conversations now, at our own pace. A new chapter — with no expectations and no pressure.",
      ],
      photo: "nightSparkle",
    },
  ] satisfies Chapter[],
};

export const memories = {
  intro: "A few pictures, each with its own little charm. I hope these bring a smile to your face today. 🌷",
  keepsakesTitle: "Kept with care",
  keepsakesLine: "Two things that are not just pictures to me.",
};

export const littleThings = {
  intro: "Some things time could never erase.",
  letterMemory: {
    when: "Class 8 · a birthday",
    title: "A letter and some chocolates",
    lines: [
      "Do you remember the birthday in Class 8, when you gave a letter and chocolates to my sister for me?",
      "My sister ate the chocolates 😂 — but the letter reached me.",
      "I remember that little handwritten letter, and I remember how special it felt to receive something from you.",
    ],
    chocolateHint: "Tap the chocolates",
    chocolateGone: "…and that's what my sister did. 😂",
    letterHint: "But the letter reached me",
  },
  lockets: {
    title: "Two lockets",
    items: [
      {
        when: "Class 9",
        name: "The one you sent",
        text: "The locket you sent through Shivam — the one with Bhagwan ji on it. I used to wear it.",
      },
      {
        when: "Made for you",
        name: "Hanss–Karan",
        text: "And I made a Hanss–Karan locket for you, too.",
      },
    ],
    kept: "These may look like small things to someone else, but they mean a lot to me. I still have the things you gave me. I have kept them with care, because they are pieces of memories that matter to me.",
  },
  asciiCaption: "A smile I remember, written in your name.",
  closing: "No matter what happens next, I will always be thankful for the memories, the little things and everything you once did for me.",
};

export const letter = {
  sealHint: "Tap the seal to open",
  greeting: "To my Hanss,",
  paragraphs: [
    "Happy 19th Birthday! 🥹💗",
    "It's lovely to think that I've known you since Class 4. We were kids when we first got to know each other, and since then life has taken us through different phases, different paths and a lot of changes.",
    "There were years when we talked, years when we didn't, and misunderstandings that kept us apart. I know I made mistakes too, and I'm sorry for the hurt I caused.",
    "I also remember how much you did for me — how you supported me with my studies, helped me through so many things and made me feel like I was part of your family. I have never taken those things lightly, and I am genuinely grateful.",
    "I'm glad we're able to talk again and understand each other a little better. There's no rush and no pressure — I'm simply grateful for the conversations we share now. Whatever you decide, I will respect your feelings and your space.",
    "I know these two years of NEET preparation and hostel life haven't always been easy. The same routine, studies and being away from home can feel exhausting. So today, I wish you more than a good result. I wish you peaceful days, good health, little adventures, genuine laughter and reasons to feel excited about life again.",
    "May you get closer to every dream you've worked so hard for. May the coming year be gentler, brighter and full of moments that make you proud of yourself.",
    "Keep believing in yourself. You deserve happiness in the little everyday things, too.",
    "Happy 19th Birthday, Hanss. Keep shining in your own way. 🦢💗",
  ],
  signOff: "With warm wishes, always.",
  signature: "Karan",
};

export const wishes: { category: string; symbol: string; items: string[] }[] = [
  {
    category: "Happiness",
    symbol: "✦",
    items: [
      "Happiness in the little everyday things — the kind that doesn't need a reason.",
      "Genuine laughter, the kind that makes you forget the time.",
      "Plenty of reasons to smile, this year and every year after.",
    ],
  },
  {
    category: "Dreams",
    symbol: "☾",
    items: [
      "May you get closer to every dream you've worked so hard for.",
      "Courage for your dreams, even on the days they feel far away.",
      "May the future you imagine start to feel real, one small step at a time.",
    ],
  },
  {
    category: "NEET journey",
    symbol: "✧",
    items: [
      "May your NEET preparation give back every early morning and every late night.",
      "Calm on exam day, clarity in every question, and trust in all you've learned.",
      "A result that makes you proud — and the knowledge that you are so much more than any result.",
    ],
  },
  {
    category: "Peaceful hostel days",
    symbol: "❋",
    items: [
      "Peaceful days in the hostel, even when the routine feels the same.",
      "Calm after tiring days, and rest that actually feels like rest.",
      "Small comforts that make being away from home feel lighter.",
    ],
  },
  {
    category: "Confidence",
    symbol: "✺",
    items: [
      "Keep believing in yourself — you've already come further than you realise.",
      "May you always remember how capable you are, especially when things get hard.",
    ],
  },
  {
    category: "Health",
    symbol: "❀",
    items: [
      "Good health, proper sleep, and meals that aren't skipped for one more chapter.",
      "Energy for the long days, and gentleness with yourself on the slow ones.",
    ],
  },
  {
    category: "Adventures",
    symbol: "➶",
    items: [
      "Little adventures that break the routine in the best way.",
      "New places, new food and new stories worth telling.",
      "Reasons to feel excited about life again.",
    ],
  },
  {
    category: "Beautiful friendships",
    symbol: "❦",
    items: [
      "People who cheer for you loudly and stay beside you quietly.",
      "Friendships that feel easy, honest and kind.",
    ],
  },
  {
    category: "New beginnings",
    symbol: "✶",
    items: [
      "A coming year that is gentler, brighter and all your own.",
      "Fresh starts wherever you want them — at your pace, on your terms.",
      "May 2027 open doors you didn't even know to knock on.",
    ],
  },
  {
    category: "Personal growth",
    symbol: "❃",
    items: [
      "Moments that make you proud of yourself.",
      "May you keep growing into exactly who you want to be.",
    ],
  },
  {
    category: "Unexpected happiness",
    symbol: "✷",
    items: [
      "Surprises that arrive on ordinary days and turn them into good ones.",
      "Good news when you least expect it.",
      "And through all of it — keep shining in your own way. 🦢",
    ],
  },
];

export const words = {
  intro: "Collected lines — each one kept for a reason.",
  quotes: [
    "If I were able to write my own destiny, I would simply write your name and break the pen.",
    "When we meet again, I'll explain in a hug how much I've missed you.",
    "We can't unlove the ones we have deeply loved.",
    "I hope 2027 breaks the curse that started in 2024.",
    "I will wait for you until the salt leaves the ocean, I will love you till the salt lives with Ocean.",
  ],
  asciiCaption: "Some people are easier to draw than to describe.",
};

export const dates = {
  intro: "Two squares on the calendar that will always look a little different to me.",
  cards: [
    {
      day: "24",
      month: "December",
      weekday: "Your birthday",
      label: "Her birthday",
      text: "The day the world got you. Happy birthday, Hanss! 🎂",
      tone: "gold" as const,
    },
    {
      day: "25",
      month: "January",
      weekday: "A date of its own",
      label: "A special place",
      text: "A date that holds its own special place in our story. ✨",
      tone: "blush" as const,
    },
  ],
};

export const finale = {
  toast: "Here's to 19, Hanss!",
  wish: "May this year bring you calm after tiring days, courage for your dreams, and plenty of reasons to smile.",
  shout: "HAPPY BIRTHDAY, HANSS. 🦢💗",
  credit: "Made with memories, pink light & a little golden magic.",
  again: "Revisit the beginning",
};
