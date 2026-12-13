import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Copy,
  Layers3,
  Compass,
} from "lucide-react";
import HeroShowcase from "@/components/HeroShowcase";
import CategoryChips from "@/components/CategoryChips";
import PromptGrid from "@/components/PromptGrid";
import AppDownloadCTA from "@/components/AppDownloadCTA";
import BlogPreview from "@/components/BlogPreview";
import FAQ from "@/components/FAQ";
import AdScript from "@/components/AdScript";
import { listPrompts, getHeroSlides } from "@/lib/prompt-service";
import { seo, PLAY_STORE_URL } from "@/lib/site";

const homeSeo = seo(
  "Prompt King – Free AI Photo Prompts Library (Copy & Paste Formulas)",
  "Discover Prompt King: Your premier free library of ready-to-copy AI photo prompts for portraits, cinematic looks, couples, festivals and creative styles. Explore lighting and composition tips.",
);

export const metadata = {
  ...homeSeo,
  title: {
    absolute:
      "Prompt King – Free AI Photo Prompts Library (Copy & Paste Formulas)",
  },
  keywords: [
    "prompt king",
    "prompt king ai",
    "promptking",
    "ai photo prompts",
    "ai portrait prompts",
    "gemini photo prompts",
    "midjourney portrait prompts",
    "flux prompts",
    "free ai prompts",
    "copy paste ai prompts",
  ],
  openGraph: {
    ...homeSeo.openGraph,
    title:
      "Prompt King – Free AI Photo Prompts Library (Copy & Paste Formulas)",
  },
  twitter: {
    ...homeSeo.twitter,
    title:
      "Prompt King – Free AI Photo Prompts Library (Copy & Paste Formulas)",
  },
};

const homepageFaqs = [
  [
    "What is Prompt King?",
    "Prompt King is a library of AI photo prompts for portraits, cinematic lighting, couples and festive photography.",
  ],
  [
    "How do I use and copy prompts from Prompt King?",
    "Simply browse our trending categories, find a visual style you love, and click the 'Copy' button. You can then paste the prompt directly into your favorite AI tool (like Google Gemini, Midjourney, or Flux) and customize the clothing, lighting, or setting to make it your own.",
  ],
  [
    "Are Prompt King prompts compatible with Midjourney, Gemini and Flux?",
    "You can adapt the text to different image tools. Model support for reference photos, aspect ratios and negative prompts varies. Images are style references unless marked as actual outputs.",
  ],
  [
    "Is Prompt King free to use?",
    "You can browse and copy public website prompts for free. The Android app may offer additional content with different access conditions.",
  ],
];

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://promptkingai.com/#website",
      url: "https://promptkingai.com/",
      name: "Prompt King",
      alternateName: [
        "Prompt King AI",
        "PromptKing",
        "PromptKingAI",
        "promptkingai.com",
      ],
      description:
        "Discover ready-to-copy AI photo prompts for portraits, cinematic photos, festivals, couples and more.",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://promptkingai.com/explore?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://promptkingai.com/#organization",
      name: "Prompt King",
      url: "https://promptkingai.com/",
      logo: "https://promptkingai.com/brand/prompt-king-icon.png",
      sameAs: [PLAY_STORE_URL],
      founder: {
        "@type": "Person",
        name: "Dashrath",
        jobTitle: "Creative Lead & Founder",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://promptkingai.com/#faq",
      mainEntity: homepageFaqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};

export default async function Home() {
  const [trending, latest, heroSlides] = await Promise.all([
    listPrompts({ sort: "featured", limit: 4 }),
    listPrompts({ sort: "latest", limit: 12 }),
    getHeroSlides(),
  ]);

  return (
    <>
      <AdScript/>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <HeroShowcase slides={heroSlides} />
      <div className="container discovery">
        <div className="category-label">
          <span><span className="hero-stat-num">{latest.total}</span> PHOTO PROMPTS</span>
          <Link href="/categories">
            All categories <ArrowRight size={16} />
          </Link>
        </div>
        <CategoryChips active="trending" />
      </div>
      <section id="feed" className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow purple">FRESH FROM THE FEED</span>
            <h2>New ideas just landed.</h2>
            <p>A different mood. A new story. Find what inspires you next.</p>
          </div>
          <Link href="/latest" className="text-link">
            See latest prompts <ArrowUpRight size={18} />
          </Link>
        </div>
        <PromptGrid prompts={latest.items} />
      </section>
      <section id="trending" className="latest-section">
        <div className="container section">
          <div className="section-heading">
            <div>
              <span className="eyebrow purple">THE INSPIRATION EDIT</span>
              <h2>
                Trending prompts<span className="purple">.</span>
              </h2>
              <p>A fresh perspective for your next photo idea.</p>
            </div>
            <Link href="/category/trending" className="text-link">
              Explore trending <ArrowUpRight size={18} />
            </Link>
          </div>
          <PromptGrid prompts={trending.items} />
          <p className="reference-note">
            An editorial selection · Images are illustrative style references.
          </p>
        </div>
      </section>
      <section className="container section why">
        <div className="section-heading centered">
          <div>
            <span className="eyebrow purple">
              LESS SEARCHING. MORE INSPIRATION.
            </span>
            <h2>Your creative head start.</h2>
            <p>A simpler way to find the words behind your next photo idea.</p>
          </div>
        </div>
        <div className="features">
          {[
            [
              Compass,
              "Trending Prompt Feed",
              "Find fresh visual directions in a thoughtfully organized prompt feed.",
            ],
            [
              Copy,
              "Ready-to-Copy Prompts",
              "Start with a detailed prompt. Copy it, then add your own perspective.",
            ],
            [
              Layers3,
              "Easy Categories",
              "Go straight to the portraits, moments and styles you want to explore.",
            ],
            [
              Sparkles,
              "Use With Compatible AI Tools",
              "Take your prompt to your preferred compatible tool and create there.",
            ],
          ].map(([Icon, title, body]) => (
            <article key={title}>
              <span className="feature-icon">
                <Icon size={23} />
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="container">
        <AppDownloadCTA />
      </div>
      <section className="container section">
        <div className="section-heading">
          <div>
            <span className="eyebrow purple">
              A LITTLE KNOW-HOW GOES A LONG WAY
            </span>
            <h2>Better prompts start here.</h2>
            <p>
              Practical guides to turn a visual idea into a thoughtful prompt.
            </p>
          </div>
          <Link href="/blog" className="text-link">
            All guides <ArrowUpRight size={18} />
          </Link>
        </div>
        <BlogPreview limit={3} />
        <div style={{ textAlign: "center", marginTop: "34px" }}>
          <Link href="/blog" className="button" style={{ display: "inline-flex" }}>
            Explore All Guides & Tutorials <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div>
            <span className="eyebrow purple">FREQUENTLY ASKED QUESTIONS</span>
            <h2>About Prompt King<span className="purple">.</span></h2>
            <p>Everything you need to know about copying and using our AI photo prompts.</p>
          </div>
          <Link href="/faq" className="text-link">
            All FAQs <ArrowUpRight size={18} />
          </Link>
        </div>
        <FAQ items={homepageFaqs} />
      </section>
    </>
  );
}
