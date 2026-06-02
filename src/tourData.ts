import { TourStop, WhiteLie, CampusVote } from "./types";

export const initialTourStops: TourStop[] = [
  {
    id: "ut-austin",
    college: "University of Texas at Austin",
    venue: "The Red River Warehouse",
    city: "Austin",
    state: "TX",
    date: "Friday, Sept 18, 2026",
    rawDate: new Date("2026-09-18T21:00:00"),
    ticketsRemaining: 0,
    totalCapacity: 1500,
    price: 15.00,
    soldOut: true,
    vipRemaining: 0
  },
  {
    id: "ohio-state",
    college: "Ohio State University",
    venue: "The Horseshoe Underground",
    city: "Columbus",
    state: "OH",
    date: "Friday, Sept 25, 2026",
    rawDate: new Date("2026-09-25T21:00:00"),
    ticketsRemaining: 0,
    totalCapacity: 1800,
    price: 15.00,
    soldOut: true,
    vipRemaining: 0
  },
  {
    id: "penn-state",
    college: "Penn State University",
    venue: "The Beaver Crypt",
    city: "State College",
    state: "PA",
    date: "Friday, Oct 02, 2026",
    rawDate: new Date("2026-10-02T21:00:00"),
    ticketsRemaining: 0,
    totalCapacity: 2000,
    price: 20.00,
    soldOut: true,
    vipRemaining: 0
  },
  {
    id: "asu",
    college: "Arizona State University",
    venue: "The Inferno Plaza",
    city: "Tempe",
    state: "AZ",
    date: "Friday, Oct 09, 2026",
    rawDate: new Date("2026-10-09T22:00:00"),
    ticketsRemaining: 47,
    totalCapacity: 2500,
    price: 20.00,
    soldOut: false,
    vipRemaining: 3
  },
  {
    id: "fsu",
    college: "Florida State University",
    venue: "The Tallahassee Coliseum",
    city: "Tallahassee",
    state: "FL",
    date: "Thursday, Oct 15, 2026",
    rawDate: new Date("2026-10-15T21:30:00"),
    ticketsRemaining: 89,
    totalCapacity: 1600,
    price: 18.00,
    soldOut: false,
    vipRemaining: 12
  },
  {
    id: "syracuse",
    college: "Syracuse University",
    venue: "The Orange Icehouse",
    city: "Syracuse",
    state: "NY",
    date: "Friday, Oct 23, 2026",
    rawDate: new Date("2026-10-23T21:00:00"),
    ticketsRemaining: 152,
    totalCapacity: 1200,
    price: 18.00,
    soldOut: false,
    vipRemaining: 20
  },
  {
    id: "uw-madison",
    college: "University of Wisconsin-Madison",
    venue: "The Badger Den (Halloween Special)",
    city: "Madison",
    state: "WI",
    date: "Saturday, Oct 31, 2026",
    rawDate: new Date("2026-10-31T21:00:00"),
    ticketsRemaining: 412,
    totalCapacity: 2200,
    price: 25.00,
    soldOut: false,
    vipRemaining: 45
  }
];

export const presetWhiteLies = {
  romance: [
    "I will text you back",
    "We are just friends",
    "I didn't see your message",
    "It's not you, it's me",
    "You're the only person I'm talking to",
    "My phone died at 10 PM",
    "I don't care about my ex",
    "I'm totally over them",
    "I've never done this before"
  ],
  academics: [
    "I love 8 AM classes",
    "I'll start studying tomorrow",
    "The exam was super easy",
    "I wrote this whole essay myself",
    "I'm going to the library to study",
    "My WiFi crashed during the quiz",
    "I understand the syllabus perfectly",
    "I'm graduating in four years",
    "I'll never outline on AI"
  ],
  party: [
    "I'm only staying for one drink",
    "I am completely sober",
    "I'll buy the next round",
    "I'm on my way, 2 mins away",
    "I've never thrown up on a weekday",
    "I'm going to bed in ten minutes",
    "I'll venmo you tomorrow morning",
    "I don't remember writing that",
    "This is my favorite song ever"
  ],
  social: [
    "I love your outfit",
    "I'm so excited to see everyone",
    "No offense, but...",
    "I totally forgot we had plans!",
    "I was just about to call you",
    "I am literally 5 blocks away",
    "That makes complete sense",
    "Let me check my calendar and get back to you",
    "I am listening to you"
  ],
  general: [
    "I read the terms and conditions",
    "I am doing fine",
    "I have self-control",
    "I never lie",
    "I am totally fine with being third-wheel",
    "I woke up like this",
    "I'll be there in 5 minutes"
  ]
};

export const initialWhiteLies: WhiteLie[] = [
  {
    id: "lie-1",
    text: "I'll start studying tomorrow morning.",
    category: "academics",
    username: "osubrad28",
    college: "Ohio State University",
    likes: 142,
    timestamp: "2 hours ago"
  },
  {
    id: "lie-2",
    text: "We are literally just talking.",
    category: "romance",
    username: "sarah_taylor",
    college: "UT Austin",
    likes: 289,
    timestamp: "4 hours ago"
  },
  {
    id: "lie-3",
    text: "I'm only staying for one drink.",
    category: "party",
    username: "jack_k99",
    college: "ASU",
    likes: 512,
    timestamp: "5 hours ago"
  },
  {
    id: "lie-4",
    text: "I'm on my way!",
    category: "social",
    username: "emily_rose",
    college: "Penn State",
    likes: 92,
    timestamp: "1 day ago"
  },
  {
    id: "lie-5",
    text: "My phone was dead.",
    category: "romance",
    username: "mason_wood",
    college: "Florida State",
    likes: 311,
    timestamp: "1 day ago"
  },
  {
    id: "lie-6",
    text: "I didn't copy this homework.",
    category: "academics",
    username: "lucas_g",
    college: "Syracuse University",
    likes: 67,
    timestamp: "2 days ago"
  }
];

export const initialCampusPoll: CampusVote[] = [
  { id: "vote-1", college: "University of Michigan", votes: 850 },
  { id: "vote-2", college: "UCLA", votes: 723 },
  { id: "vote-3", college: "University of Florida", votes: 612 },
  { id: "vote-4", college: "Indiana University Bloomington", votes: 549 },
  { id: "vote-5", college: "University of Georgia", votes: 488 }
];

export const djMOCKMixes = [
  {
    id: "mix-1",
    title: "LIVE FROM AUSTIN (WHITE LIES KICKOFF)",
    duration: "44:12",
    genre: "Bass House & G-House",
    listens: "12.4K",
    coverColor: "bg-gradient-to-tr from-pink-600 to-black"
  },
  {
    id: "mix-2",
    title: "UNDERGROUND DIARIES VOL. 4",
    duration: "1:02:35",
    genre: "Tech-House & Techno",
    listens: "8.9K",
    coverColor: "bg-gradient-to-tr from-zinc-800 to-rose-600"
  },
  {
    id: "mix-3",
    title: "FROSH WEEK SURVIVAL SET",
    duration: "31:40",
    genre: "Hip-Hop Remixes & UK Bass",
    listens: "15.1K",
    coverColor: "bg-gradient-to-tr from-neutral-900 to-pink-500"
  }
];
