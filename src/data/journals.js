import imgAcoustics from "../assets/images/acoustics.png";
import imgEngineering from "../assets/images/optical.png";

export const JOURNALS = [
  {
    id: "acoustics",
    title: "Frontiers in Acoustics",
    category: "Engineering",
    blurb: "Advancing the science of sound and its applications in engineering, medicine, and the environment.",
    fieldEditor: "Massimo Ruzzene",
    org: "University of Colorado Boulder",
    sections: 7,
    articles: 124,
    impact: 4.5,
    image: imgAcoustics,
  },
  {
    id: "manufacturing",
    title: "Frontiers in Manufacturing Technology",
    category: "Engineering",
    blurb: "Covering advanced manufacturing, digital twins, and sustainable production systems.",
    fieldEditor: "Noureddine Atalla",
    org: "Université de Sherbrooke",
    sections: 5,
    articles: 89,
    impact: 3.2,
    image: imgEngineering,
  },
];

export const MOST_VIEWED = [
  { id: "1", title: "Underwater robot ‘Lassie’ discovers icefish nests", views: 1500 },
  { id: "2", title: "AI and omics unlock personalized drugs", views: 1200 },
  { id: "3", title: "Sustainable organizations surpassing upstarts", views: 900 },
];