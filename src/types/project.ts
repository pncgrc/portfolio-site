export type Project = {
  slug: string;
  title: string;
  context: "internship" | "coursework" | "personal";
  summary: string;
  highlights: string[];
  stack: string[];
  links?: {
    github?: string;
    live?: string;
  };
  featured: boolean;
};
