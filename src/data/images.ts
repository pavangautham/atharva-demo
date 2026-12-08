/**
 * ─────────────────────────────────────────────────────────────
 *  AGASTYA — CENTRAL IMAGE LIBRARY
 * ─────────────────────────────────────────────────────────────
 *  Every photograph on the homepage is referenced from here.
 *
 *  All images are TEMPORARY DESIGN PLACEHOLDERS (Unsplash licence)
 *  until the Agastya photoshoot is completed.
 *
 *  To replace an image:
 *    1. Drop the new file into  src/assets/images/
 *    2. Update the matching import below (keep the same key)
 *    3. Update the alt text
 *
 *  Remote URLs are also supported — set `src` to a string URL and
 *  add its host to `images.remotePatterns` in next.config.ts.
 * ─────────────────────────────────────────────────────────────
 */
import type { StaticImageData } from "next/image";

import heroResidenceDusk from "@/assets/images/hero-residence-dusk.jpg";
import introLivingDusk from "@/assets/images/intro-living-dusk.jpg";
import introKitchenDetail from "@/assets/images/intro-kitchen-detail.jpg";
import solutionResidential from "@/assets/images/solution-residential.jpg";
import solutionCommercial from "@/assets/images/solution-commercial.jpg";
import solutionTheatre from "@/assets/images/solution-theatre.jpg";
import solutionIntegration from "@/assets/images/solution-integration.jpg";
import projectResidence from "@/assets/images/project-residence.jpg";
import projectWorkspace from "@/assets/images/project-workspace.jpg";
import projectCinema from "@/assets/images/project-cinema.jpg";
import approachBedroom from "@/assets/images/approach-bedroom.jpg";
import audienceHomeowners from "@/assets/images/audience-homeowners.jpg";
import audienceArchitects from "@/assets/images/audience-architects.jpg";
import audienceBusiness from "@/assets/images/audience-business.jpg";
import ctaFacadeNight from "@/assets/images/cta-facade-night.jpg";

export type ImageAsset = {
  src: StaticImageData | string;
  alt: string;
  /** Optional CSS object-position to control cropping, e.g. "50% 80%". */
  focus?: string;
};

export const images = {
  hero: {
    src: heroResidenceDusk,
    alt: "Contemporary residence at dusk, its interiors glowing with warm architectural lighting",
  },
  introPrimary: {
    src: introLivingDusk,
    alt: "Double-height living room at dusk with soft ambient lamps and floor-to-ceiling glazing",
  },
  introDetail: {
    src: introKitchenDetail,
    alt: "Dark timber kitchen with integrated shelving and a single sculptural pendant light",
  },
  solutionResidential: {
    src: solutionResidential,
    alt: "Warmly lit bedroom suite with concealed cove lighting and timber panelling",
  },
  solutionCommercial: {
    src: solutionCommercial,
    alt: "Open-plan contemporary workspace with full-height glazing and concrete ceilings",
  },
  solutionTheatre: {
    src: solutionTheatre,
    alt: "Projector beam cutting through a darkened room",
  },
  solutionIntegration: {
    src: solutionIntegration,
    alt: "Courtyard residence at twilight with lit pool, terrace and layered architectural lighting",
  },
  projectResidence: {
    src: projectResidence,
    alt: "Modern white villa with cantilevered timber soffits overlooking a reflecting pool",
  },
  projectWorkspace: {
    src: projectWorkspace,
    alt: "Long glass-walled boardroom with a central conference table and display wall",
  },
  projectCinema: {
    src: projectCinema,
    alt: "Rows of red cinema seats in a darkened auditorium with illuminated step lights",
    focus: "50% 85%",
  },
  approach: {
    src: approachBedroom,
    alt: "Dark, calm bedroom with bedside lamps and full-height curtains",
  },
  audienceHomeowners: {
    src: audienceHomeowners,
    alt: "Open living and dining space with timber feature wall opening to a garden",
  },
  audienceArchitects: {
    src: audienceArchitects,
    alt: "Contemporary timber and black-clad residence beneath a mature eucalyptus tree",
  },
  audienceBusiness: {
    src: audienceBusiness,
    alt: "Looking up at glass commercial towers against the sky",
  },
  cta: {
    src: ctaFacadeNight,
    alt: "Dark contemporary facade with warm light spilling from the entrance at night",
  },
} satisfies Record<string, ImageAsset>;
