export type AppearanceStatus = "upcoming" | "past";
export type AppearanceLink = { label: string; href: string };
export type AppearanceResource = AppearanceLink & {
  description: string;
  external?: boolean;
  kind: "notes" | "slides";
};

export type SpeakingAppearance = {
  id: string;
  slug: string;
  organisation: string;
  programme?: string;
  title?: string;
  type: "Community Session" | "Television Appearance" | "Panel" | "Workshop" | "Podcast" | "Media Appearance";
  location?: string;
  date?: string;
  time?: string;
  dateTime: string;
  status: AppearanceStatus;
  description: string;
  about?: string[];
  resources?: AppearanceResource[];
  image?: { src: string; alt: string };
  links?: AppearanceLink[];
  recording?: AppearanceLink;
  photos?: AppearanceLink[];
  slides?: AppearanceLink;
  reflection?: string;
};

export type SpeakingTopic = {
  id: string;
  title: string;
  description: string;
};

export const speakingAppearances: SpeakingAppearance[] = [
  {
    id: "sca-lagos-career-in-tech",
    slug: "she-code-africa-lagos-career-in-tech",
    organisation: "She Code Africa Lagos",
    title: "Building a Career in Tech When You Don’t Have It All Figured Out",
    type: "Community Session",
    location: "Google Meet",
    date: "26 September 2026",
    time: "4:00 PM - 5:00 PM",
    dateTime: "2026-09-26T16:00:00+01:00",
    status: "past",
    description: "My first community speaking session, on building a career when you don’t have everything figured out yet.",
    about: [
      "My first community speaking session, on building a career when you don’t have everything figured out yet.",
      "We talked about experimenting with career paths instead of trying to pick the perfect one, how skills follow you when your job title changes, building confidence through doing, positioning yourself when you’re multi-skilled, and not rejecting yourself from opportunities before anyone else gets the chance.",
      "I also shared a simple career test for trying out a new direction without treating every new interest like a lifelong decision.",
    ],
    resources: [
      {
        kind: "notes",
        label: "Read my notes",
        description: "What it felt like giving my first career talk while still figuring out my own career.",
        href: "https://aishaonola.medium.com/i-gave-a-career-talk-while-im-still-figuring-out-my-own-career-82c50aff042c",
        external: true,
      },
      {
        kind: "slides",
        label: "View the slides",
        description: "The actual deck from the session.",
        href: "",
      },
    ],
  },
];

export const getSpeakingAppearanceBySlug = (slug: string) => speakingAppearances.find((appearance) => appearance.slug === slug);

export const speakingTopics: SpeakingTopic[] = [
  { id: "nonlinear-careers", title: "Careers without a straight line", description: "Trying different paths, changing direction, building skills and figuring out where you fit." },
  { id: "building-online", title: "Building things on the internet", description: "Side projects, media projects and turning small ideas into real things before feeling completely ready." },
  { id: "young-people-tech", title: "Young people + technology", description: "How young people, particularly young Nigerians, use, understand and are affected by technology." },
  { id: "writing-media", title: "Writing, media + the internet", description: "Making information understandable, writing for young audiences and building media online." },
  { id: "ai-builders", title: "AI as a tool for builders", description: "Using AI to move from idea to something real and how these tools are changing who gets to build." },
];

