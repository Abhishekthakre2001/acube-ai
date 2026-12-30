
export const HR_EMAIL = "careers@example.com"; // Replace with your actual hiring email

export type JobSection = {
  heading: string;
  items: string[];
};

export type Job = {
  team: string;
  title: string;
  exp: string;
  type: string;
  place: string;
  tags: string[];
  overview: string;
  closed: boolean;
  sections: JobSection[];
};

export type Reason = [string, string];
export type LifeItem = [string, string];

const list = (value: string): string[] =>
  value
    ? value.split("|").map((item) => item.trim()).filter(Boolean)
    : [];

const job = (
  team: string,
  title: string,
  exp: string,
  type: string,
  place: string,
  tags: string,
  overview: string,
  does: string,
  needs: string,
  good?: string,
  learn?: string,
  closed = false
): Job => {
  const sections: JobSection[] = [
    { heading: "Key responsibilities", items: list(does) },
    { heading: "Required skills", items: list(needs) },
    { heading: "Good to have", items: list(good ?? "") },
    { heading: "What you will learn", items: list(learn ?? "") },
  ].filter((section) => section.items.length > 0);

  return {
    team,
    title,
    exp,
    type,
    place,
    tags: list(tags),
    overview,
    closed,
    sections,
  };
};

export const reasons: Reason[] = [
  [
    "Work on Meaningful Technology",
    "Build real-world Data, Analytics, AI and Automation solutions that improve decisions and operational efficiency.",
  ],
  [
    "Continuous Learning & Growth",
    "Grow through hands-on projects, mentorship, certifications and emerging technologies.",
  ],
  [
    "Global Business Exposure",
    "Work with customers and partners across India and international markets.",
  ],
  [
    "Client & Consulting Exposure",
    "Join customer discussions, solution design, workshops and enterprise implementations.",
  ],
  [
    "Ownership-Driven Culture",
    "Contribute ideas, communicate openly and take responsibility for meaningful work.",
  ],
  [
    "Learn Beyond Your Role",
    "Collaborate across AI, Analytics, Engineering, Automation, Product and Business teams.",
  ],
  [
    "Connected & Engaging Workplace",
    "Learn together through knowledge sessions, innovation activities, hackathons and team events.",
  ],
];

export const life: LifeItem[] = [
  [
    "India AI Impact Summit",
    "Representing ideas with real-world impact",
  ],
  [
    "Partner Learning",
    "Staying close to the technology ecosystem",
  ],
  [
    "AI Impact Buildathon",
    "Building and learning on a national stage",
  ],
];

export const jobs: Job[] = [

];
