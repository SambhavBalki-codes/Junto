export const USER_STATUSES = {
  "Alex Morgan": "online",
  "Maya Chen": "online",
  "Jordan Lee": "online",
  "Sam Rivera": "online",
  "Nina Patel": "online",
  "Theo Brooks": "offline",
  "Iris Gomez": "online",
  "Evan Kim": "online",
  "Cleo Martin": "online",
  "Ravi Shah": "offline",
  "Leah Brooks": "online",
  "Omar Ali": "online",
  "June Park": "online",
  "Max Turner": "offline",
};

export function getUserStatus(name) {
  return USER_STATUSES[name] || "offline";
}

export const CURRENT_USER = {
  name: "Alex Morgan",
  initials: "AM",
  color: "#788BFA",
};

export const COMMUNITIES = [
  {
    id: "pixel-lab",
    name: "Pixel Lab",
    initials: "PL",
    color: "#788BFA",
    channels: [
      {
        id: "general",
        name: "general",
        category: "Start here",
        topic: "A friendly corner for the people building thoughtful things.",
        messages: [
          {
            id: "pixel-welcome",
            author: "Maya Chen",
            initials: "MC",
            color: "#E8A76A",
            time: "9:42 AM",
            content:
              "Morning everyone! I put together a few directions for the new community landing page. Would love a second pair of eyes when you have a minute.",
            replies: 3,
            reactions: ["✨ 4", "👀 2"],
          },
          {
            id: "pixel-feedback",
            author: "Jordan Lee",
            initials: "JL",
            color: "#5CCDB8",
            time: "10:08 AM",
            content:
              "The softer color palette feels right. It gives the illustrations room to breathe without losing contrast.",
            replies: 1,
            reactions: ["💚 3"],
          },
          {
            id: "pixel-poll",
            type: "poll",
            author: "Sam Rivera",
            initials: "SR",
            color: "#A78BFA",
            time: "10:16 AM",
            content: "Quick vote: which direction should we explore first?",
            poll: {
              id: "landing-direction",
              question: "Pick a landing page direction",
              creator: "Sam Rivera",
              createdAt: "10:16 AM",
              expiresAt: "Today at 6:00 PM",
              options: [
                { id: "editorial", label: "Editorial & warm", votes: 12 },
                { id: "bold", label: "Bold & playful", votes: 8 },
                { id: "minimal", label: "Quiet & minimal", votes: 5 },
              ],
            },
            reactions: ["🗳️ 25"],
          },
          {
            id: "pixel-wrap",
            author: "Nina Patel",
            initials: "NP",
            color: "#F08D9C",
            time: "10:24 AM",
            content:
              "I can prototype the editorial route this afternoon. The poll makes the choice much easier!",
            replies: 2,
            reactions: ["🙌 2", "❤️ 1"],
          },
        ],
      },
      {
        id: "show-and-tell",
        name: "show-and-tell",
        category: "Make & share",
        topic: "Share works in progress, finished projects, and useful discoveries.",
        messages: [
          {
            id: "pixel-showcase",
            author: "Nina Patel",
            initials: "NP",
            color: "#F08D9C",
            time: "Yesterday",
            content:
              "A tiny icon study from this weekend. Trying to make the shapes feel friendly at small sizes.",
            replies: 4,
            reactions: ["🎨 6", "💡 2"],
          },
        ],
      },
      {
        id: "feedback",
        name: "feedback",
        category: "Make & share",
        topic: "Kind, specific feedback helps everyone make better work.",
        messages: [],
      },
    ],
    members: [
      { name: "Maya Chen", initials: "MC", color: "#E8A76A", role: "Admin" },
      { name: "Jordan Lee", initials: "JL", color: "#5CCDB8", role: "Designer" },
      { name: "Sam Rivera", initials: "SR", color: "#A78BFA", role: "Moderator" },
      { name: "Nina Patel", initials: "NP", color: "#F08D9C", role: "Designer" },
      { name: "Theo Brooks", initials: "TB", color: "#85B7E8", role: "Member" },
      { name: "Alex Morgan", initials: "AM", color: "#788BFA", role: "Member" },
    ],
  },
  {
    id: "botanical-club",
    name: "Botanical Club",
    initials: "BC",
    color: "#5CCDB8",
    channels: [
      {
        id: "greenhouse",
        name: "greenhouse",
        category: "The greenhouse",
        topic: "A sunny spot to talk plants, progress, and growing things.",
        messages: [
          {
            id: "botanical-one",
            author: "Iris Gomez",
            initials: "IG",
            color: "#D98E72",
            time: "8:54 AM",
            content:
              "My monstera finally put out a new leaf! This one took its time, but the fenestrations are worth the wait.",
            replies: 5,
            reactions: ["🌿 7", "😍 3"],
          },
          {
            id: "botanical-two",
            author: "Evan Kim",
            initials: "EK",
            color: "#83A8E8",
            time: "9:11 AM",
            content:
              "Congrats! A little more indirect light made all the difference for mine. Hope the next one comes even faster.",
            replies: 2,
            reactions: ["☀️ 2"],
          },
        ],
      },
      {
        id: "plant-care",
        name: "plant-care",
        category: "The greenhouse",
        topic: "Ask questions and share care tips for your leafy friends.",
        messages: [
          {
            id: "botanical-care",
            author: "Iris Gomez",
            initials: "IG",
            color: "#D98E72",
            time: "Yesterday",
            content:
              "For anyone asking about yellowing pothos leaves: check the soil before watering again. Mine was much happier with a little more time to dry.",
            replies: 3,
            reactions: ["🪴 4"],
          },
        ],
      },
      {
        id: "plant-swap",
        name: "plant-swap",
        category: "The greenhouse",
        topic: "Trade cuttings and help good plants find a new home.",
        messages: [],
      },
    ],
    members: [
      { name: "Iris Gomez", initials: "IG", color: "#D98E72", role: "Admin" },
      { name: "Evan Kim", initials: "EK", color: "#83A8E8", role: "Plant guide" },
      { name: "Cleo Martin", initials: "CM", color: "#E3B66F", role: "Member" },
      { name: "Ravi Shah", initials: "RS", color: "#B78BEA", role: "Member" },
      { name: "Alex Morgan", initials: "AM", color: "#788BFA", role: "Member" },
    ],
  },
  {
    id: "book-nook",
    name: "Book Nook",
    initials: "BN",
    color: "#F0A078",
    channels: [
      {
        id: "the-lobby",
        name: "the-lobby",
        category: "Gather round",
        topic: "A cozy place for readers, recommendations, and good conversation.",
        messages: [
          {
            id: "book-one",
            author: "Leah Brooks",
            initials: "LB",
            color: "#D88A9A",
            time: "11:03 AM",
            content:
              "Just finished a book that made me miss my train stop because I was so absorbed. What has everyone been reading lately?",
            replies: 6,
            reactions: ["📚 5", "😄 2"],
          },
          {
            id: "book-two",
            author: "Omar Ali",
            initials: "OA",
            color: "#78B9A8",
            time: "11:19 AM",
            content:
              "I have a short story collection on the go. Perfect for reading in little pockets of time.",
            replies: 1,
            reactions: ["✨ 2"],
          },
        ],
      },
      {
        id: "reading-room",
        name: "reading-room",
        category: "Gather round",
        topic: "Quiet check-ins and shared reading sessions.",
        messages: [],
      },
      {
        id: "recommendations",
        name: "recommendations",
        category: "Gather round",
        topic: "Leave a book recommendation for the next curious reader.",
        messages: [
          {
            id: "book-recommendation",
            author: "Leah Brooks",
            initials: "LB",
            color: "#D88A9A",
            time: "Yesterday",
            content:
              "For a gentle weekend read, I keep coming back to character-driven stories with a little bit of wonder.",
            replies: 2,
            reactions: ["💛 3"],
          },
        ],
      },
    ],
    members: [
      { name: "Leah Brooks", initials: "LB", color: "#D88A9A", role: "Moderator" },
      { name: "Omar Ali", initials: "OA", color: "#78B9A8", role: "Member" },
      { name: "June Park", initials: "JP", color: "#D9A95F", role: "Admin" },
      { name: "Max Turner", initials: "MT", color: "#8C9CE0", role: "Member" },
      { name: "Alex Morgan", initials: "AM", color: "#788BFA", role: "Member" },
    ],
  },
];
