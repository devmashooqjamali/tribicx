export type PostSection = {
  heading: string;
  paragraphs: string[];
  points?: string[];
  quote?: string;
};

export type Post = {
  slug: string;
  category: string;
  title: string;
  image: string;
  summary: string;
  sections: PostSection[];
  takeaways: string[];
};

export const posts: Post[] = [
  {
    slug: "choose-ai-development-company",
    category: "Artificial Intelligence",
    title: "Which AI Development Company Should You Choose in 2026?",
    image: "/assets/img/blog/blog-1.webp",
    summary:
      "Many teams can connect an app to an AI model. Fewer can turn it into a product people rely on. Here is how to tell them apart.",
    sections: [
      {
        heading: "Start With the Problem",
        paragraphs: [
          "Before you compare companies, write down the one task you want AI to improve. It could be answering support questions, sorting documents, or helping customers find the right product.",
          "A clear problem makes every later conversation easier. You can ask each company how they would solve it, what they would build first, and how you would both know that it works.",
        ],
        points: [
          "Who will use it, and how often",
          "What they do today without it",
          "What a good result looks like",
        ],
      },
      {
        heading: "Look for Finished Work",
        paragraphs: [
          "A demo shows that an idea is possible. A live product shows that a team can handle real users, messy data, and unexpected questions. Ask to see something that people use today.",
          "Then ask what went wrong along the way. A team that has shipped AI products will have honest answers about wrong outputs, slow responses, and running costs.",
        ],
        quote: "A demo shows that an idea is possible. A live product shows that a team can finish it.",
      },
      {
        heading: "Ask About Your Data",
        paragraphs: [
          "Most AI features need access to your documents, customers, or sales records. You should know where that data goes, who can see it, and how long it is kept.",
          "Get the answers in writing before any work starts, and check them against the privacy rules that apply to your business.",
        ],
        points: [
          "Which outside services will receive the data",
          "Whether it can be used to train other models",
          "How it is deleted when the project ends",
        ],
      },
      {
        heading: "Plan for After Launch",
        paragraphs: [
          "AI products need care after they go live. Models change, prices change, and users ask things nobody planned for. Agree early on who will watch the quality and who will fix problems.",
          "Make sure you own the code, the prompts, and the accounts. That way you can continue with any team you like.",
        ],
      },
    ],
    takeaways: [
      "Define one clear problem before you compare companies",
      "Judge teams by live products, not only demos",
      "Get the answers about your data in writing",
      "Agree on ownership and support before work starts",
    ],
  },
  {
    slug: "building-mobile-games-for-scale",
    category: "Artificial Intelligence",
    title: "Building for Scale: The Tech Behind Top Grossing Mobile Games",
    image: "/assets/img/blog/blog-2.webp",
    summary:
      "A popular mobile game has to stay fast, fair, and fresh while a large number of people play at once. These are the parts that make it possible.",
    sections: [
      {
        heading: "Choose the Right Engine",
        paragraphs: [
          "The game engine draws the graphics, runs the physics, and plays the sound. Unity and Unreal Engine are two well known options, and both can publish to iOS and Android.",
          "The best choice depends on the game. A simple 2D puzzle and a detailed 3D world have very different needs, so think about the team's skills and the phones your players own.",
        ],
      },
      {
        heading: "Prepare the Backend",
        paragraphs: [
          "Accounts, saved progress, purchases, and leaderboards live on servers. When a game suddenly becomes popular, those servers have to grow with it.",
          "Cloud hosting helps because capacity can be added when it is needed and removed when it is quiet. Testing with heavy traffic before launch shows which part will break first.",
        ],
        points: [
          "Add servers automatically when traffic grows",
          "Keep game data close to the players",
          "Check purchases on the server, not on the phone",
        ],
      },
      {
        heading: "Make It Feel Fast",
        paragraphs: [
          "Players notice long loading screens and dropped frames straight away. Smaller downloads, lighter images, and loading levels in the background all help.",
          "Test on older phones as well as the newest ones. A game that runs well on a modest phone can reach far more people.",
        ],
        quote: "A game that runs well on a modest phone can reach far more people.",
      },
      {
        heading: "Use Data and AI Carefully",
        paragraphs: [
          "Play data shows where people get stuck and when they stop playing. Teams use it to adjust difficulty, plan events, and decide what to build next.",
          "AI can support this work by spotting cheating, matching players of similar skill, and testing levels. It works best when people still make the final design decisions.",
        ],
      },
    ],
    takeaways: [
      "Pick an engine that fits the game and the team",
      "Test the servers with heavy traffic before launch",
      "Keep the game smooth on older phones",
      "Let play data guide updates after release",
    ],
  },
  {
    slug: "custom-app-development-for-startups",
    category: "Artificial Intelligence",
    title: "Which Custom App Development Company is Best for Startups in 2026?",
    image: "/assets/img/blog/blog-3.webp",
    summary:
      "The best company for a startup is the one that helps you learn quickly without wasting your budget. Use this guide to find the right fit.",
    sections: [
      {
        heading: "Know What to Build First",
        paragraphs: [
          "A startup rarely needs every feature on day one. Start with the smallest version that solves a real problem, then let your first users tell you what comes next.",
          "A good development company will help you cut the list. Be careful with a team that agrees to everything without asking why.",
        ],
        points: [
          "One main user and one main task",
          "Only the screens needed to finish that task",
          "A simple way to collect feedback",
        ],
      },
      {
        heading: "Compare More Than Price",
        paragraphs: [
          "The lowest quote can become expensive if the work has to be done again. Ask what is included: design, testing, app store release, and fixes after launch.",
          "Compare how each team communicates too. You will speak with them every week, so clear and quick answers matter as much as technical skill.",
        ],
        quote: "The lowest quote can become expensive if the work has to be done again.",
      },
      {
        heading: "Ask the Right Questions",
        paragraphs: [
          "A short call can tell you a lot about a company. Ask direct questions and notice whether the answers are specific to your idea.",
        ],
        points: [
          "Who will work on my app every day?",
          "How often will I see progress?",
          "Who owns the code and the designs?",
          "What happens if the plan has to change?",
        ],
      },
      {
        heading: "Begin With a Small Project",
        paragraphs: [
          "You do not have to commit to the full app at once. A short first step, such as a clickable design or a single feature, shows how a team really works.",
          "If that goes well, you continue with confidence. If it does not, you have lost little and you still keep what was made.",
        ],
      },
    ],
    takeaways: [
      "Build the smallest useful version first",
      "Check what each quote includes",
      "Make sure you own the code and the designs",
      "Test the team with a small first project",
    ],
  },
];

/** Reading time at about 200 words a minute, counted from the article itself. */
export function readingMinutes(post: Post) {
  const text = [
    post.summary,
    ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.points ?? []), s.quote ?? ""]),
    ...post.takeaways,
  ].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 200));
}
