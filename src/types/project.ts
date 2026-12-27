import { StaticImageData } from "next/image";

export type Screenshot = {
  image: StaticImageData;
  alt: string;
};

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
  screenshots?: Screenshot[];
};
