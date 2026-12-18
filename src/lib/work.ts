import "server-only";
import { getProjects } from "./content";
import { getCaseStudies } from "./showcase";

/**
 * Whether /work has anything to show (a published case study or a project).
 * Until it does, Work stays out of the menus, the sitemap and links on other
 * pages, so nobody lands on an empty page.
 */
export async function hasWork(): Promise<boolean> {
  if (getCaseStudies().length > 0) return true;
  return (await getProjects()).length > 0;
}
