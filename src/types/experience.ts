export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  start: YearMonth;
  end?: YearMonth;
  highlights: string[];
  notes?: string[];
  skills?: string[];
};

export type YearMonth = `${number}-${number}`;
