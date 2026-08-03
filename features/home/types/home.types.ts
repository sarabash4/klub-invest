import type { ProjectSummary } from "@/features/projects/types/project.types";

export type HomeStat = {
  label: string;
  value: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
};

export type HomePageData = {
  stats: HomeStat[];
  featuredProjects: ProjectSummary[];
  testimonials: Testimonial[];
};
