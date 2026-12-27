import type { Experience } from "@/types/experience";

const experience: Experience[] = [
  {
    company: "jstack",
    role: "Full-Stack Developer (Internship)",
    location: "Kontich, Belgium (hybrid)",
    start: "Feb 2026",
    end: "May 2026",
    highlights: [
      "Built a gamified sales KPI dashboard from database to UI: Fastify endpoints, Prisma and PostgreSQL queries, React and Next.js components",
      "Built an Excel export of campaign data with custom formatting for client reporting",
      "Extended Prisma data models with migrations and built backend endpoints with authorization checks",
      "Turned vague client requirements into clickable prototypes for a client meeting",
      "Used Claude Code for planning and prototyping, reviewed every change myself and wrote key parts by hand",
    ],
    skills: [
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
      "Jira",
    ],
  },
  {
    company: "HUGO BOSS",
    role: "Stockroom Manager",
    location: "Antwerp, Belgium",
    start: "Mar 2023",
    end: "Jun 2026",
    highlights: [
      "First stocktake as Stock Count Lead (Nov 2023): stock loss down from 0.75% to 0.07%, audit score up from 50% to 100%",
      "Compared weekly RFID counts with SAP stock data in Excel, keeping stock accuracy above the 97% target for more than 10,000 articles",
      "Linked sales and KPI data per product group to stock levels and reported findings to store management for action plans",
      "Built an Excel scheduling tool on my own initiative that totals hours and flags errors, ending miscounted and wrongly scheduled hours",
      "Trained colleagues on stock processes such as receiving goods and shipment pick-ups",
    ],
    notes: [
      "Took a career break from October 2025 for my internship and to complete my degree",
    ],
    skills: [
      "Data analysis",
      "KPI reporting",
      "Inventory management",
      "Stock reconciliation",
      "Replenishment",
      "Stocktakes",
      "Excel",
      "PowerPoint",
      "SAP",
      "Nedap",
      "RFID",
      "Staff training",
    ],
  },
  {
    company: "Tommy Hilfiger",
    role: "Stock Manager",
    location: "Antwerp, Belgium",
    start: "Dec 2018",
    end: "Mar 2023",
    highlights: [
      "Analysed product groups using sales data, stock levels and prior-year figures",
      "Prepared visual merchandising adjustments around best- and slow-sellers, balancing styling with sales",
      "Ran weekly RFID inventory counts and kept the store's virtual stock accurate in SAP Fiori",
      "Received, processed and prepared goods for sale",
      "Trained staff on stock processes",
    ],
    skills: [
      "Sales data analysis",
      "Inventory management",
      "Visual merchandising",
      "RFID inventory counts",
      "SAP Fiori",
      "Goods receiving",
      "Staff training",
    ],
  },
];

export async function getExperience(): Promise<Experience[]> {
  return [...experience];
}
