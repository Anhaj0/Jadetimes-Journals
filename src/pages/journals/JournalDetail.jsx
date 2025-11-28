import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import { JOURNALS } from "../../data/journals";

// Imports from our new feature folder
import JournalHero from "../../features/journals/JournalHero";
import EditorsGrid from "../../features/journals/EditorsGrid";
import ArticlesSection from "../../features/journals/ArticlesSection";
import TopicsSection from "../../features/journals/TopicsSection";
import { ResearchIntegrity, GuidelineCards, Volumes } from "../../features/journals/JournalExtras";

// Image Imports
import imgSubmit from "../../assets/images/news_tech_2025.png";
import imgAuthor from "../../assets/images/news_sustainability_old_orgs.png";
import imgEditor from "../../assets/images/news_microbial_map.png";
import imgPeerReview from "../../assets/images/collab_publishing_partnerships.png";
import imgFees from "../../assets/images/awards-stevie.jpg";
import imgTopics from "../../assets/images/card_topics.png";

// Editor Images (using available assets as placeholders for real people)
import imgEditor1 from "../../assets/images/news_antarctic_anchors.png";
import imgEditor2 from "../../assets/images/news_fossil_wombat.png";
import imgEditor3 from "../../assets/images/news_hawk_traffic.png";
import imgEditor4 from "../../assets/images/news_statins_sepsis.png";

export default function JournalDetail() {
  const { id } = useParams();
  const journal = useMemo(() => JOURNALS.find((j) => j.id === id) ?? null, [id]);

  if (!journal) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-3">Journal not found</h1>
        <p className="text-slate-600">
          We couldn’t find a journal with id “{id}”.
        </p>
      </div>
    );
  }

  const guidelineCards = [
    { title: "Submit your research", body: "Start your submission and get more impact for your research by publishing with us.", img: imgSubmit, to: "/publishing/why-submit" },
    { title: "Author guidelines", body: "Ready to publish? Check out our author guidelines for everything you need to know about submission.", img: imgAuthor, to: "/publishing/author-guidelines" },
    { title: "Editor guidelines", body: "Reviewing a manuscript? See our editorial guidelines for everything you need to know about Frontiers’ peer review process.", img: imgEditor, to: "/publishing/editor-guidelines" },
    { title: "Peer review", body: "Our efficient and rigorous peer review means you’ll get a decision on your manuscript in just 77 days.", img: imgPeerReview, to: "/publishing/peer-review" },
    { title: "Publishing fees", body: "Article processing charges (APCs) apply to articles that are accepted for publication by our external editors.", img: imgFees, to: "/publishing/fee-policy" },
  ];

  // Placeholder data for sections
  const articlesTabs = {
    recent: [
      {
        id: "1",
        tag: "ORIGINAL RESEARCH",
        dateLabel: "Published on 02 Sep 2025",
        title: "Enhancing tumoricidal effects of radiation therapy",
        authors: "Michelle Marie Schumacher et al.",
        views: "1,342",
        doi: "10.3389/facou.2025.1616297",
        journalTitle: journal.title,
      },
    ]
  };

  const topicsTabs = {
    recent: [
      {
        id: "1",
        status: "SUBMISSION OPEN",
        title: "Novel Approaches in Biomedical Ultrasound Imaging",
        lead: "Jingfei Liu · Chengzhi Shi",
        views: "186",
        articles: "4",
        img: imgTopics,
      },
    ]
  };

  return (
    <div className="bg-white">
      <JournalHero
        title={journal.title}
        image={journal.image}
        citations={1240}
        onSubmit={() => window.alert("Submit clicked")}
      />
      <ResearchIntegrity
        title="Research Integrity"
        body="Our research integrity experts safeguard the quality of your journal."
      />
      <GuidelineCards cards={guidelineCards} />
      <EditorsGrid editors={[
        {
          name: "Massimo Ruzzene",
          org1: "University of Colorado Boulder",
          org2: "Boulder, United States",
          role1: "Field Chief Editor",
          role2: "Frontiers in Acoustics",
          img: imgEditor1
        },
        {
          name: "Noureddine Atalla",
          org1: "Université de Sherbrooke",
          org2: "Sherbrooke, Canada",
          role1: "Specialty Chief Editor",
          role2: "Acoustic Materials, Noise Control and Sound Perception",
          img: imgEditor2
        },
        {
          name: "James Friend",
          org1: "University of California, San Diego",
          org2: "La Jolla, United States",
          role1: "Specialty Chief Editor",
          role2: "Acoustofluidics",
          img: imgEditor3
        },
        {
          name: "Yun Jing",
          org1: "The Pennsylvania State University (PSU)",
          org2: "University Park, United States",
          role1: "Specialty Chief Editor",
          role2: "Ultrasound Technologies",
          img: imgEditor4
        }
      ]} />
      <ArticlesSection tabs={articlesTabs} seeAllTo="/articles" />
      <TopicsSection tabs={topicsTabs} seeAllTo="/research/topics" />
      <Volumes volumes={[
        { label: "Volume 3 - 2025" },
        { label: "Volume 2 - 2024" },
        { label: "Volume 1 - 2023" }
      ]} />
    </div>
  );
}