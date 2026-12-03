import projectsData from "@/data/projects.json";

export interface Project {
  id: number;
  title: string;
  category: "house-big" | "house-small" | "sauna" | "other";
  area: number;
  price: number;
  description: string;
  image: string;
  features: string[];
}

export const projects: Project[] = projectsData as Project[];
