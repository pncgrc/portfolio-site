import {
  avatarMobileAppScreenshots,
  azureDeploymentScreenshots,
  logimaxScreenshots,
  myPokemonTeamScreenshots,
  reacherScreenshots,
  stageblogScreenshots,
  tailtreatsScreenshots,
  /*trainingDataDashboardScreenshots,*/
} from "@/data/screenshots";
import type { Project } from "@/types/project";

const projects: Project[] = [
  {
    slug: "reacher",
    title: "Reacher",
    context: "internship",
    summary:
      "A purpose-built CRM for a B2B lead-generation agency, covering campaigns, prospect lists, cold calls and booked meetings. I worked mainly on performance management.",
    highlights: [
      "Built a gamified sales KPI dashboard in React and Next.js that shows results against daily targets per caller and per campaign",
      "Added an admin target table for setting and tracking each caller's daily goals",
      "Implemented Fastify API endpoints with Prisma and PostgreSQL queries to retrieve and structure the KPI data",
      "Built an Excel export of campaign data with custom formatting for client reporting",
      "Extended existing Prisma data models and created new ones with their migrations, behind endpoints with authorization checks",
      "Implemented CRUD for job titles with Zod validation",
      "Turned vague client requirements into clickable prototypes for a client meeting",
      "Used Claude Code for planning and prototyping, reviewed every change myself and deliberately wrote parts like the Prisma queries by hand",
      "Took features from Jira ticket to production through feature branches, reviewed pull requests and a CI pipeline",
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "shadcn/ui",
      "Clerk",
      "Zod",
      "Claude Code",
    ],
    featured: true,
    screenshots: reacherScreenshots,
  },
  {
    slug: "logimax",
    title: "LogiMax",
    context: "coursework",
    summary:
      "Warehouse analytics app built by a team of four, with role-based dashboards: the CEO sees every warehouse, team leaders only their own.",
    highlights: [
      "Designed the house style (colours, logo, styling) and the dashboard layout following the 3-30-300 rule",
      "Analysed the data to decide what the team would visualise",
      "Built the sortable, filterable data tables with Grid.js",
      "Charts in Vega-Lite on data imported from an external API",
      "Worked in Scrum, with every team member rotating through the Scrum Master and Product Owner roles",
    ],
    stack: ["TypeScript", "Express", "MongoDB", "Vega-Lite", "Grid.js"],
    links: {
      github: "https://github.com/pncgrc/logimax",
      live: "https://logimax.onrender.com/",
    },
    featured: true,
    screenshots: logimaxScreenshots,
  },
  /*{
    slug: "training-data-dashboard",
    title: "Training Data Dashboard",
    context: "personal",
    summary:
      "A triathlon training dashboard on the official Garmin Connect API, built with Claude Code.",
    highlights: [
      "Overview of swim, bike and run totals, weekly volume per sport and a sortable, filterable activity list",
      "Activity pages with sport-specific metrics such as swim SWOLF, bike normalised power and running dynamics",
      "Time in heart-rate and power zones, a peak-power curve, synced HR/pace/power/cadence/elevation charts, laps and a route map",
      "Decodes each activity's original .fit file with Garmin's FIT SDK into downsampled time series",
      "Exchanges the API key for a 24-hour access token and caches responses in Next's data cache",
      "Every page and API route sits behind a password login with a signed session cookie",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Chart.js",
      "Leaflet",
      "CSS Modules",
      "Vercel",
      "Claude Code",
    ],
    links: {
      github: "https://github.com/pncgrc/training-data-dashboard",
    },
    featured: false,
    screenshots: trainingDataDashboardScreenshots,
  },*/
  {
    slug: "kompuuter-b2b-website",
    title: "kompuuter.be B2B Website",
    context: "coursework",
    summary:
      "Student team project for a real client: a B2B extension of kompuuter.be's website, which until then only served consumers.",
    highlights: [
      "Worked in Scrum with two-week sprints and a sprint review with the client every two weeks",
      "At each review we presented our progress, collected the client's feedback and showed it implemented at the next one",
      "Mapped every new page in a sitemap in Figma",
      "Analysed which parts of the existing website could be reused",
      "Wrote a rough sprint planning that spread the work evenly across the sprints",
      "Built in WordPress with Elementor, with custom CSS where the page builder fell short",
      "The client has since cut its site down to a single page, so the B2B pages are no longer online",
    ],
    stack: [
      "WordPress",
      "Elementor",
      "CSS",
      "Figma",
      "Trello",
      "Canva",
      "Scrum",
    ],
    featured: false,
  },
  {
    slug: "my-pokemon-team",
    title: "My Pokémon Team",
    context: "coursework",
    summary:
      "Full-stack web app for viewing and managing Pokémon data, with user accounts and admin roles.",
    highlights: [
      "Registration and login with bcrypt-hashed passwords",
      "Admin and user roles, with sessions stored in MongoDB",
      "Full CRUD with a dynamic table that sorts and filters",
      "Separate Express routers, EJS views and flash-message middleware",
      "Responsive design, deployed on Render",
    ],
    stack: ["TypeScript", "Express", "MongoDB", "EJS", "Render"],
    links: {
      github: "https://github.com/pncgrc/my-pokemon-team-web-app",
      live: "https://project-webdev-ponci.onrender.com/",
    },
    featured: true,
    screenshots: myPokemonTeamScreenshots,
  },
  {
    slug: "destiny-api",
    title: "DestinyAPI",
    context: "coursework",
    summary:
      "REST API in ASP.NET Core themed on the game Destiny, built individually in five connected parts.",
    highlights: [
      "Three related entities (Faction, Weapon, Character) with full CRUD for each",
      "Validation with data annotations, returning HTTP 400 on invalid input",
      "Repository pattern with dependency injection: one flag switches between in-memory and Entity Framework Core implementations",
      "MySQL through EF Core 8, with the schema created code-first through a migration",
      "Two versions in one solution: a controller-based API (.NET 8) and a Minimal API (.NET 9) with the same endpoints",
      "Swagger UI for documentation and testing",
    ],
    stack: ["C#", "ASP.NET Core", "Entity Framework Core", "MySQL", "Swagger"],
    links: {
      github: "https://github.com/pncgrc/destiny-api",
    },
    featured: false,
  },
  {
    slug: "azure-deployment",
    title: "DevOps: Deploying to Azure",
    context: "coursework",
    summary:
      "Took My Pokémon Team from my laptop to the cloud in three steps: Azure Container Instances, a self-managed Azure VM behind Traefik, then automatic deploys with GitHub Actions.",
    highlights: [
      "Built a container image of the app and ran it on Azure Container Instances",
      "Set up an Azure VM where Docker Compose builds the app from a self-written Dockerfile and runs it next to a Traefik reverse proxy",
      "Traefik routes the domain to the app and serves it over HTTPS with a Let's Encrypt certificate",
      "A GitHub Actions workflow logs in to the VM over SSH on every push to main, pulls the latest code and restarts the stack with Docker Compose",
      "Documented what I would improve next, such as rebuilding the image on every deploy and pinning the Node version",
    ],
    stack: [
      "Docker",
      "Docker Compose",
      "Traefik",
      "Azure",
      "GitHub Actions",
      "Let's Encrypt",
    ],
    links: {
      github: "https://github.com/pncgrc/project-cloudsystemen",
    },
    featured: false,
    screenshots: azureDeploymentScreenshots,
  },
  {
    slug: "avatar-mobile-app",
    title: "Avatar Mobile App",
    context: "coursework",
    summary:
      "React Native app themed on Avatar: The Last Airbender, with a quiz, a character guide and personal profiles.",
    highlights: [
      "Name-based login with local storage and auto-generated DiceBear avatars",
      "Profile photo from the device camera or gallery",
      "Quiz with user-submitted questions posted to the API",
      "Filterable character list with detail pages",
    ],
    stack: ["React Native", "Expo", "TypeScript"],
    links: {
      github: "https://github.com/pncgrc/avatar-mobile-app",
      live: "https://avatar-mobile-app.vercel.app",
    },
    featured: false,
    screenshots: avatarMobileAppScreenshots,
  },
  {
    slug: "bibl-io",
    title: "bibl.io",
    context: "coursework",
    summary:
      "Object-oriented library management system as a C# console app, built in three graded parts and defended in a code walkthrough.",
    highlights: [
      "Book class with validated properties, a genre enum and loading books from a CSV file",
      "Library search by title and author, ISBN, author or another property",
      "Abstract ReadingRoomItem base class with Newspaper and Magazine subclasses and computed identification codes",
      "Custom exceptions thrown from property validation and handled in the console flow",
      "ILendable interface for borrowing and returning, with loan periods that depend on genre",
    ],
    stack: ["C#", ".NET", "OOP"],
    links: {
      github: "https://github.com/pncgrc/bibl.io",
    },
    featured: false,
  },
  {
    slug: "tailtreats",
    title: "TailTreats",
    context: "coursework",
    summary:
      "My first project: an interactive, responsive web shop with a cart, reviews and a store map.",
    highlights: [
      "Cart with quantities and totals",
      "Product reviews and customer data fetched from an API",
      "Store location on a Leaflet map",
      "Google Lighthouse scores: 100 Performance, 93 Accessibility, 100 Best Practices, 100 SEO",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Leaflet"],
    links: {
      github: "https://github.com/pncgrc/pncgrc.github.io",
      live: "https://pncgrc.github.io",
    },
    featured: false,
    screenshots: tailtreatsScreenshots,
  },
  {
    slug: "stageblog",
    title: "Stageblog",
    context: "coursework",
    summary:
      "Blog with weekly posts about my internship at jstack, managed in the Contentful headless CMS.",
    highlights: [
      "Posts managed in Contentful and rendered with its rich-text renderer",
      "Client-side routing with React Router",
      "Deployed on Vercel",
    ],
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "React Router",
      "Contentful",
      "Vercel",
    ],
    links: {
      github: "https://github.com/pncgrc/stageblog",
      live: "https://stageblog-ponci.vercel.app/",
    },
    featured: false,
    screenshots: stageblogScreenshots,
  },
];

export async function getProjects(): Promise<Project[]> {
  return [...projects];
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return projects.filter((p) => p.featured);
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  return projects.find((p) => p.slug === slug);
}
