import thumb1 from "../assets/images/news_antarctic_anchors.png";
import thumb2 from "../assets/images/news_fossil_wombat.png";
import thumb3 from "../assets/images/news_hawk_traffic.png";
import thumb4 from "../assets/images/news_statins_sepsis.png";
import impactCardImgFixed from "../assets/images/hero.jpg";

// For user avatar, we'll use a placeholder if no specific asset is available, 
// or we could use a logo if appropriate, but standard practice is a generic avatar.
// Since I don't have a specific user avatar asset, I will keep the placeholder for now 
// or use one of the thumbnails if it makes sense, but likely not. 
// However, the user said "dont keep anything without images". 
// I'll try to use a local asset if possible, but for a user avatar, a generated one is often better than a random photo.
// Let's stick to the placeholder for avatar as it's less disruptive than a random nature photo for a person.
const userAvatar = "https://placehold.co/100x100/E2E8F0/94A3B8?text=User";

export const ARTICLES = [
  {
    id: "network-analysis-job-burnout",
    kind: "ORIGINAL RESEARCH article",
    journal: "Front. Psychol.",
    section: "Organizational Psychology",
    published: "31 October 2025",
    volume: 16,
    doi: "10.3389/fpsyg.2025.1704862",
    title: "A network analysis of the relationship between perceived social support, emotion regulation, and job burnout among elementary and middle school teachers",
    authors: [
      { name: "Yueyao Li", affiliations: [1, 2, 3], isCorresponding: true, avatar: userAvatar },
      { name: "Yuyang Nie", affiliations: [1, 3], isCorresponding: true, avatar: userAvatar },
    ],
    affiliations: [
      "College of Physical Education and Sports, Beijing Normal University",
      "College of Education for the Future, Beijing Normal University",
    ],
    metrics: { views: 163 },
    editors: [{ name: "Renato Pisanti", avatar: userAvatar, url: "#" }],
    reviewers: [{ name: "Paramjit Singh", avatar: userAvatar, url: "#" }],
    toc: [{ label: "Abstract", id: "abstract" }, { label: "Introduction", id: "intro" }],
    abstract: {
      background: "Job burnout is a common mental health problem among teachers...",
      methods: "A questionnaire was administered to 351 teachers...",
      results: "Network analysis revealed strong connections within variables...",
      conclusion: "Social support acts as a core protective factor.",
    },
    body: `<h2>1. Introduction</h2><p>Job burnout is a pressing issue in education...</p>`,
    articleSections: [
      { id: "data-availability", title: "Data availability statement", content: "Data available on request." },
    ],
    similarArticles: [
      { id: "similar-1", kind: "ORIGINAL RESEARCH", published: "03 Aug 2018", title: "Gender Inequality in Household Chores", authors: ["Javier Cerrato"], journal: "Front. Psychol.", doi: "10.3389/fpsyg.2018.01390", thumbnail: thumb1 },
      { id: "similar-2", kind: "ORIGINAL RESEARCH", published: "13 Dec 2021", title: "Impact of Pricing on Consumer Behavior", authors: ["Huiliang Zhao"], journal: "Front. Psychol.", doi: "10.3389/fpsyg.2021.720151", thumbnail: thumb2 },
    ],
    peopleAlsoLookedAt: [
      { title: "The relationship between motivation and engagement", authors: "Wang et al.", url: "#" }
    ],
    impactCard: {
      title: "Jadetimes Journals' impact",
      body: "Our articles are highly cited in the top journals.",
      url: "#",
      img: impactCardImgFixed
    }
  },
  // --- Extra mock articles for list view ---
  { id: "similar-1", kind: "ORIGINAL RESEARCH", published: "03 Aug 2018", title: "Gender Inequality in Household Chores", authors: ["Javier Cerrato"], journal: "Front. Psychol.", doi: "10.3389/fpsyg.2018.01390", thumbnail: thumb1, metrics: { views: 1200 } },
  { id: "similar-2", kind: "ORIGINAL RESEARCH", published: "13 Dec 2021", title: "Impact of Pricing on Consumer Behavior", authors: ["Huiliang Zhao"], journal: "Front. Psychol.", doi: "10.3389/fpsyg.2021.720151", thumbnail: thumb2, metrics: { views: 900 } },
  { id: "similar-3", kind: "ORIGINAL RESEARCH", published: "17 Jan 2022", title: "Role of Social Media Marketing", authors: ["Khalid Jamil"], journal: "Front. Psychol.", doi: "10.3389/fpsyg.2021.808535", thumbnail: thumb3, metrics: { views: 1500 } },
  { id: "similar-4", kind: "ORIGINAL RESEARCH", published: "11 Mar 2022", title: "Service Quality and Customer Satisfaction", authors: ["Sotirios Zygiaris"], journal: "Front. Psychol.", doi: "10.3389/fpsyg.2022.842141", thumbnail: thumb4, metrics: { views: 800 } },
];