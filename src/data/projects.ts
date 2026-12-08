/**
 * ─────────────────────────────────────────────────────────────
 *  DEMO PROJECT CONTENT — REPLACE BEFORE LAUNCH
 * ─────────────────────────────────────────────────────────────
 *  These entries are placeholders used to demonstrate the project
 *  showcase layout. They are NOT real Agastya projects. Replace
 *  titles, locations, copy and images with approved case studies.
 * ─────────────────────────────────────────────────────────────
 */
import { images, type ImageAsset } from "./images";

export type Project = {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Home Theatre";
  location: string;
  /** Short placeholder narrative shown in the project viewer. */
  summary: string;
  scope: string[];
  image: ImageAsset;
  /** Marks the entry as demo content in the UI. */
  isDemo: boolean;
};

export const projectsIntro = {
  eyebrow: "SELECTED WORK",
  heading: "Spaces transformed *through technology.*",
  body: "Every project begins with a vision. Explore how thoughtful planning and integrated technology come together to create exceptional spaces.",
  cta: "View All Projects",
  viewerCta: "Plan a similar space",
};

export const projects: Project[] = [
  {
    id: "modern-residence",
    title: "The Modern Residence",
    category: "Residential",
    location: "Sample Location",
    summary:
      "Placeholder case study. A real project narrative — the brief, the approach and the experience delivered — will appear here.",
    scope: ["Lighting", "Shading", "Climate", "Multi-room audio"],
    image: images.projectResidence,
    isDemo: true,
  },
  {
    id: "contemporary-workspace",
    title: "The Contemporary Workspace",
    category: "Commercial",
    location: "Sample Location",
    summary:
      "Placeholder case study. Replace with an approved commercial project once client permissions and photography are available.",
    scope: ["Meeting room AV", "Lighting control", "Scheduling"],
    image: images.projectWorkspace,
    isDemo: true,
  },
  {
    id: "private-cinema",
    title: "The Private Cinema Experience",
    category: "Home Theatre",
    location: "Sample Location",
    summary:
      "Placeholder case study. A dedicated cinema project — with real photography — will replace this entry.",
    scope: ["Home theatre", "Acoustic coordination", "Scene control"],
    image: images.projectCinema,
    isDemo: true,
  },
];
