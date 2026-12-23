import type { Project } from "../types";

// An omitted cardSize means the default 4-column card.
export const PROJECTS: Project[] = [
  {
    id: 1,
    slug: "count-your-bites",
    title: "Count Your Bites",
    description:
      "A self-hosted calorie and macro tracker I built for everyday use—with custom targets, weekly trends, and proper auth.",
    tags: [
      "Svelte 5",
      "SvelteKit",
      "TypeScript",
      "SQLite",
      "Drizzle ORM",
      "Better Auth",
    ],
    cardSize: "large", // Spans 8 columns, 2 rows
    url: "/images/projects/cyb-cover.webp",
    altText: "Screenshot of the Count Your Bites web application",
    overview: [
      "I built Count Your Bites because my wife and I wanted a simpler, self-hosted way to track daily calories and macros without dealing with bloated apps. It lets you set custom nutrition targets, log meals quickly, and keep an eye on weekly averages.",
      "Under the hood, I paired SQLite and Drizzle ORM for straightforward, zero-config storage with schema migrations and server-side validation. Better Auth handles sessions, email verification, password resets, and rate limiting so the app stays dependable for the friends who use it too.",
    ],
    images: [
      {
        order: 1,
        url: "/images/projects/cyb-dashboard-1.webp",
        altText: "Dashboard",
      },
      {
        order: 2,
        url: "/images/projects/cyb-dashboard-2.webp",
        altText: "Dashboard weekly average",
      },
      {
        order: 3,
        url: "/images/projects/cyb-delete-modal.webp",
        altText: "Delete an entry modal",
      },
      {
        order: 4,
        url: "/images/projects/cyb-settings-user-profile.webp",
        altText: "User profile section of settings page",
      },
    ],
    links: [
      {
        type: "live",
        label: "Live",
        url: "https://cyb.jhernehult.com/",
      },
      {
        type: "repo",
        label: "Repo",
        url: "https://git.jhernehult.com/johannes-hernehult/count-your-bites",
      },
    ],
  },
  {
    id: 2,
    slug: "portfolio-website",
    title: "Portfolio Website",
    description:
      "My own corner of the web—built with React, TypeScript, and CSS Modules without reaching for a UI framework.",
    tags: ["React", "TypeScript", "CSS Modules", "Responsive Design"],
    url: "/images/projects/portfolio-hero.webp",
    altText: "Cover image of Portfolio Website",
    overview: [
      "I built this site with React, TypeScript, and CSS Modules on top of a custom design-token stylesheet—skipping third-party UI and CSS frameworks to keep things lean. On desktop it uses a fixed sidebar and a 12-column project grid, then collapses into a sticky top bar on smaller screens.",
      "I organized the code by feature with route-level code splitting and prefetching on hover or focus so project pages feel instant. Small custom hooks handle scroll restoration, active-section tracking, and a native <dialog> lightbox with keyboard navigation, while global CSS handles reduced-motion preferences and EmailJS powers the contact form.",
    ],
    images: [
      {
        order: 1,
        url: "/images/projects/portfolio-hero.webp",
        altText: "Hero section",
      },
      {
        order: 2,
        url: "/images/projects/portfolio-projects.webp",
        altText: "Projects section",
      },
      {
        order: 3,
        url: "/images/projects/portfolio-experiences.webp",
        altText: "Experiences section",
      },
      {
        order: 4,
        url: "/images/projects/portfolio-about.webp",
        altText: "About section",
      },
      {
        order: 5,
        url: "/images/projects/portfolio-contact.webp",
        altText: "Contact section",
      },
      {
        order: 6,
        url: "/images/projects/portfolio-project-hero.webp",
        altText: "Project hero section",
      },
      {
        order: 7,
        url: "/images/projects/portfolio-project-gallery.webp",
        altText: "Project gallery section",
      },
      {
        order: 8,
        url: "/images/projects/portfolio-project-contact.webp",
        altText: "Project contact section",
      },
    ],
    links: [
      {
        type: "live",
        label: "Live",
        url: "https://jhernehult.com/",
      },
      {
        type: "repo",
        label: "Repo",
        url: "https://github.com/johannes-hernehult/portfolio-site",
      },
    ],
  },
  {
    id: 3,
    slug: "cv-website",
    title: "CV Website",
    description:
      "A no-build, zero-dependency static CV that doubles as a clean printable A4 resume, deployed with Docker and Kamal.",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Print Styles",
      "Nginx",
      "Docker",
      "Kamal",
    ],
    url: "/images/projects/cv-profile-skills.webp",
    altText: "Cover image of CV website",
    overview: [
      "I wanted a CV that works just as well on paper as it does in a browser, so I built it with plain semantic HTML, one token-driven stylesheet, and a touch of JavaScript—no build step needed. Custom @page and @media print rules let a single click turn the page into a tidy A4 PDF.",
      "A bit of lightweight JS adds sorting (newest, oldest, or by type) and contact obfuscation with <noscript> fallbacks. In production, it runs in an unprivileged Alpine Nginx container with asset caching, a /up healthcheck, and automated SSL deploys via Kamal.",
    ],
    images: [
      {
        order: 1,
        url: "/images/projects/cv-profile-skills.webp",
        altText: "Profile and skills section",
      },
      {
        order: 2,
        url: "/images/projects/cv-experience.webp",
        altText: "Experience section",
      },
      {
        order: 3,
        url: "/images/projects/cv-print.webp",
        altText: "Print / save as PDF preview",
      },
    ],
    links: [
      {
        type: "live",
        label: "Live",
        url: "https://cv.jhernehult.com/",
      },
      {
        type: "repo",
        label: "Repo",
        url: "https://github.com/johannes-hernehult/cv-website",
      },
    ],
  },
  {
    id: 4,
    slug: "too-doo",
    title: "TooDoo",
    description:
      "A C# and .NET 10 terminal task manager with color-coded due dates, sorting, and crash-safe JSON storage.",
    tags: [
      "C#",
      ".NET 10",
      "Console App",
      "JSON Persistence",
      "Clean Architecture",
    ],
    cardSize: "wide", // Spans 6 columns
    url: "/images/projects/toodoo.png",
    altText: "Terminal window running the TooDoo C# console task manager",
    overview: [
      "TooDoo is a terminal task manager I wrote in C# and .NET 10 for tracking tasks by title, due date, and project. It splits to-do and completed lists, sorts by due date or project, uses short 4-character task IDs to avoid typos, and prints everything in an ANSI color-coded table.",
      "It started life as a single tangled script, so I refactored it into a clean one-way flow separating ConsoleUI, Views, TaskService, and TaskRepository. Saves swap in an atomic temp file to guard against mid-write crashes, and if the JSON ever gets corrupted, it’s backed up on startup instead of wiped.",
    ],
    images: [
      {
        order: 1,
        url: "/images/projects/toodoo.png",
        altText: "Main menu",
      },
    ],
    links: [
      {
        type: "repo",
        label: "Repo",
        url: "https://github.com/johannes-hernehult/todo_app-too_doo",
      },
    ],
  },
];
