// ─────────────────────────────────────────────────────────────
// MILESTONES
// Dates are placeholder — update with your actual timeline.
// ─────────────────────────────────────────────────────────────

export type Milestone = {
  title: string;
  description: string;
  date: string;
  icon: "rocket" | "folder" | "layers" | "smartphone" | "briefcase";
  href?: string;
  placeholder?: boolean;
};

export const milestones: Milestone[] = [
  {
    title: "Started Web Development",
    description:
      "Started learning web development at school, focusing on HTML, CSS, JavaScript, and basic programming.",
    date: "2024",
    icon: "rocket",
  },
  {
    title: "First Web Projects",
    description:
      "Started building web projects and applying programming fundamentals through school assignments.",
    date: "2024",
    icon: "folder",
  },
  {
    title: "Laravel & Full-Stack Development",
    description:
      "Expanded my skills into Laravel, PHP, MySQL, APIs, and full-stack web development.",
    date: "2025",
    icon: "layers",
  },
  {
    title: "Full-Stack & Mobile App Development",
    description:
      "Developing an integrated application by building a Laravel backend and connecting it to a React Native mobile application through REST API, enabling seamless data communication between platforms.",
    date: "2025",
    icon: "smartphone",
  },
  {
    title: "Field Work Practice",
    description:
      "Joined PT Fourbest Synergy as a development intern, contributing to the development of GSK CMS (Master Data), including database management, backend API development, frontend implementation, and organizational data management. Gained practical experience in collaborative software development, system architecture, and professional development workflows.",
    date: "2026 - 2027",
    icon: "briefcase",
  },
];
