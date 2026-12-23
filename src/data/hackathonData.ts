export const DEVFOLIO_URL = "https://startup-sengal.devfolio.co/";

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Event Flow", href: "#event-flow" },
  { label: "Themes", href: "#themes" },
  { label: "Rewards", href: "#rewards" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

export interface EventStage {
  number: string;
  title: string;
  description: string;
}

export const EVENT_STAGES: EventStage[] = [
  {
    number: "01",
    title: "Ideation",
    description: "Turn ideas into impactful solutions",
  },
  {
    number: "02",
    title: "Development",
    description: "Build and innovate",
  },
  {
    number: "03",
    title: "Presentation",
    description: "Pitch your idea",
  },
  {
    number: "04",
    title: "Winners",
    description: "Get recognised!",
  },
];

export const THEMES = [
  "Technology",
  "Healthcare",
  "Education",
  "Sustainability",
  "Fintech",
  "and more...",
] as const;

export interface RewardTier {
  label: string;
  amount: string;
  image: string;
  alt: string;
}

export const REWARDS: RewardTier[] = [
  {
    label: "1st Prize",
    amount: "₹10,000/-",
    image: "/assets/images/trophy-gold.png",
    alt: "Gold trophy for 1st Prize",
  },
  {
    label: "2nd Prize",
    amount: "₹7,500/-",
    image: "/assets/images/trophy-silver.png",
    alt: "Silver trophy for 2nd Prize",
  },
  {
    label: "3rd Prize",
    amount: "₹5,000/-",
    image: "/assets/images/trophy-bronze.png",
    alt: "Bronze trophy for 3rd Prize",
  },
];

export const INCUBATION_HIGHLIGHT =
  "Top 20 teams will be incubated within the incubation center.";

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Startup Sengal?",
    answer:
      "Startup Sengal is SRM e-Cell's flagship 24-hour on-campus hackathon for SRM SEAD, Ramapuram, occuring on the first week of January 2027. Student innovators come together to brainstorm, build working prototypes, and pitch scalable startup solutions across real-world domains.",
  },
  {
    question: "Who can participate?",
    answer:
      "Startup Sengal is exclusively open to undergraduate students from SRM SEAD across all years of study. Participants must be from the Chennai Ramapuram campus and belong to SRM SEAD college.",
  },
  {
    question: "Is there a registration fee?",
    answer:
      "No, registration is completely free for all eligible SRM SEAD students. Simply submit your team application through our official Devfolio page before the deadline.",
  },
  {
    question: "Can I participate as a team?",
    answer:
      "Yes! Participants can compete in teams of 2 to 4 members. Interdisciplinary teams combining engineering, design, and business perspectives are strongly encouraged.",
  },
  {
    question: "What happens after registration?",
    answer:
      "Once your team registers on Devfolio, our organising committee will review your submission and send confirmation emails with the detailed 24-hour schedule, mentorship slots, and Geetham Auditorium check-in guidelines.",
  },
];

export const SOCIAL_LINKS = {
  email: "ecell@srmrmp.edu.in",
  instagramHandle: "@ecell_srmrmp",
  contactNumber: "+91 94268 65978",
  instagramUrl: "https://www.instagram.com/ecell_srmrmp/",
  linkedinUrl: "https://www.linkedin.com/company/ecellsrmrmp/",
  websiteUrl: "https://ecell.srmrmp.edu.in/",
} as const;
