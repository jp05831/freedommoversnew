export type CaseStudy = {
  slug: string;
  title: string;
  citySlug: string;
  neighborhood?: string;
  serviceSlugs: string[];
  propertySize: string;
  crewSize: number;
  duration: string;
  distance?: string;
  summary: string;
  challenge: string;
  solution: string;
  photos: { src: string; alt: string; width: number; height: number }[];
  approvedFeedback?: string;
  approvedFinalCost?: string;
  status: "draft" | "published";
};

// Add owner-approved jobs here. Keep exact addresses and customer identifiers out of the repository.
const cases: CaseStudy[] = [];

export const publishedCaseStudies = cases.filter(({ status }) => status === "published");
