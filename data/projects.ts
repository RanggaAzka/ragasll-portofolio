// ─────────────────────────────────────────────────────────────
// PROJECTS — shown in the stacked Work Gallery on the homepage.
// Drop screenshots into /public/images/projects/ using the same
// file names to replace the generated placeholders.
// ─────────────────────────────────────────────────────────────

export type Project = {
  number: string;
  title: string;
  description: string;
  technology: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Perfu.me",
    description: "Modern perfume website built with Laravel.",
    technology: ["Laravel", "MySQL", "Tailwind CSS"],
    image: "/images/projects/perfume.png",
    githubUrl: "https://github.com/RanggaAzka/Perfume",
  },
  {
    number: "02",
    title: "Hotel",
    description: "Modern hotel management and booking website.",
    technology: ["Laravel", "MySQL", "JavaScript"],
    image: "/images/projects/hotel.png",
    githubUrl: "https://github.com/RanggaAzka/Hotel-BNSP",
  },
  {
    number: "03",
    title: "Only Cars",
    description: "Modern car showroom website.",
    technology: ["PHP", "Laravel", "Tailwind CSS"],
    image: "/images/projects/only-cars.png",
    githubUrl: "https://github.com/RanggaAzka/Only-Cars",
  },
  {
    number: "04",
    title: "Expro Travel",
    description: "Modern travel website for showcasing destinations and travel packages.",
    technology: ["HTML", "CSS"],
    image: "/images/projects/xpro-travel.png",
    githubUrl: "https://github.com/RanggaAzka/Xpro-Travel-Page",
  },
];
