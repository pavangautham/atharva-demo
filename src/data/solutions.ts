import { images, type ImageAsset } from "./images";

export type Solution = {
  id: string;
  number: string;
  title: string;
  summary: string;
  /** Longer copy shown in the solution detail panel. */
  detail: string;
  /** Capabilities drawn from Agastya's stated business areas. */
  capabilities: string[];
  image: ImageAsset;
};

export const solutionsIntro = {
  eyebrow: "OUR EXPERTISE",
  heading: "Technology designed around *the way you live.*",
  body: "Every space has a different purpose. Our solutions are thoughtfully designed to complement the way you live, work and experience your environment.",
};

export const solutions: Solution[] = [
  {
    id: "residential",
    number: "01",
    title: "Residential Automation",
    summary:
      "Intelligent home experiences that bring lighting, comfort, entertainment and control together.",
    detail:
      "From a single room to a complete home, we design automation around daily routines — so lighting, shading, climate and entertainment respond quietly to the way you live.",
    capabilities: [
      "Complete home automation",
      "Individual automation installations",
      "Smart lighting",
      "Smart curtains & blinds",
      "Climate control",
    ],
    image: images.solutionResidential,
  },
  {
    id: "commercial",
    number: "02",
    title: "Commercial Solutions",
    summary:
      "Connected technology experiences for modern workplaces and commercial environments.",
    detail:
      "Workplaces, hospitality and retail environments that are simpler to operate — with meeting spaces, lighting and building systems brought together under intuitive control.",
    capabilities: [
      "Commercial automation",
      "Meeting room audio-visual",
      "Lighting & climate scheduling",
      "Security & surveillance integration",
    ],
    image: images.solutionCommercial,
  },
  {
    id: "theatre",
    number: "03",
    title: "Home Theatre & Audio-Visual",
    summary:
      "Immersive entertainment experiences through thoughtfully integrated sound and visual systems.",
    detail:
      "Dedicated cinemas, media rooms and whole-home audio — planned with the architecture so equipment disappears and only the experience remains.",
    capabilities: [
      "Home theatre solutions",
      "Audio-visual integration",
      "Multi-room audio",
      "Media room design coordination",
    ],
    image: images.solutionTheatre,
  },
  {
    id: "integration",
    number: "04",
    title: "Automation & Integration",
    summary:
      "Intelligent systems that connect individual technologies into one seamless experience.",
    detail:
      "Individual systems become one experience. We connect lighting, audio-visual, security, shading and climate so a single scene or schedule can orchestrate the whole space.",
    capabilities: [
      "Integrated technology systems",
      "Unified control & scenes",
      "Security & surveillance integration",
      "Climate control",
    ],
    image: images.solutionIntegration,
  },
];
