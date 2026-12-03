import { projects as staticProjects } from "@/data/projects";
import type { Project } from "@/data/projects";

export function fetchProjects(): Project[] {
  return staticProjects;
}
