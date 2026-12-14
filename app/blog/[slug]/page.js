export const dynamicParams = false;
import VisualLesson from "@/components/VisualLesson";
import AdScript from "@/components/AdScript";
import Link from "next/link";
import Image from "next/image";
import PromptImage from "@/components/PromptImage";
import { notFound } from "next/navigation";
import { Calendar, Clock, User, ArrowLeft } from "lucide-react";
import { allGuides as guides } from "@/data/all-guides";
import { seo } from "@/lib/site";
import styles from "./author.module.css";
import examples from "@/data/guide-examples.json";
import { listPrompts } from "@/lib/prompt-service";
function formatted(text) {
  if (typeof text !== "string") return text;
  return text
    .split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
    .map((part, i) =>
      part.startsWith("**") ? (
        <strong key={i}>{part.slice(2, -2)}</strong>
      ) : part.startsWith("\x60") ? (
        <code key={i}>{part.slice(1, -1)}</code>
      ) : (
        part
      ),
    );
}

const GUIDE_IMAGE_OVERRIDES = {
  "improve-an-ai-photo-prompt": "/images/improve-an-ai-photo-prompt.jpg.jpg",
};

function getGuideImage(g) {
  return GUIDE_IMAGE_OVERRIDES[g.slug] || g.image;
}

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = guides.find((g) => g.slug === slug);
  if (!g) return { title: "Guide not found", robots: { index: false } };

  const baseSeo = seo(
    g.title,
    g.description,
    `/blog/${slug}`,
    getGuideImage(g),
  );
  return {
    ...baseSeo,
    openGraph: {
      ...baseSeo.openGraph,
      type: "article",
      publishedTime: g.publishedAt
        ? `${g.publishedAt}T09:00:00+05:30`
        : undefined,
      authors: [g.author || "Dashrath"],
    },
  };
}
export default async function Guide({ params }) {
  const { slug } = await params;
  const g = guides.find((g) => g.slug === slug);
  if (!g) notFound();

  const [id, exercise] = examples[slug] || [];
  const example =
    id && (await listPrompts()).items.find((item) => item.id === id);
  const guideImage = getGuideImage(g);
  const publishedIso = g.publishedAt
    ? `${g.publishedAt}T09:00:00+05:30`
    : "2026-11-17T09:00:00+05:30";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: g.title,
    description: g.description,
    image: [`https://promptkingai.com${guideImage}`],
    datePublished: publishedIso,
    dateModified: publishedIso,
    author: {
      "@type": "Person",
      name: g.author || "Dashrath",
      jobTitle: "Founder & Creative Lead",
      url: "https://promptkingai.com/about",
    },
    publisher: {
      "@type": "Organization",
      name: "Prompt King AI",
      url: "https://promptkingai.com",
      logo: {
        "@type": "ImageObject",
        url: "https://promptkingai.com/brand/prompt-king-icon.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://promptkingai.com/blog/${g.slug}`,
    },
  };

  const faqSchema = g.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: g.faqs.map((faq) => {
          const question = Array.isArray(faq) ? faq[0] : faq.question;
          const answer = Array.isArray(faq) ? faq[1] : faq.answer;
          return {
            "@type": "Question",
            name: question,
            acceptedAnswer: {
              "@type": "Answer",
              text: answer,
            },
          };
        }),
      }
    : null;

  const isWideGuideThumbnail = [
    "astrophotography-night-sky-ai-photography-prompts",
    "food-gastronomy-ai-photography-prompts",
    "wildlife-nature-action-ai-photography-prompts",
    "high-fashion-editorial-runway-ai-photography-prompts",
    "architectural-luxury-interior-ai-photography-prompts",
    "automotive-supercar-ai-photography-prompts",
    "indian-bridal-wedding-ai-photography-prompts",
    "commercial-product-ecommerce-ai-photography-prompts",
    "vintage-35mm-film-photography-kodak-portra-ai-prompts",
    "flux-1-schnell-vs-dev-best-prompts-settings",
    "camera-aperture-depth-of-field-bokeh-ai-prompts",
    "night-street-cyberpunk-photography-ai-prompts",
    "cinematic-couple-portrait-ai-prompts",
    "professional-linkedin-corporate-headshot-ai-prompts",
    "traditional-indian-festive-ai-photo-prompts",
    "fix-ai-distortion-bad-hands-plastic-skin-prompts",
    "mastering-studio-cinematic-lighting-ai-prompts",
    "how-to-use-ai-photo-prompts",
    "cinematic-portrait-prompt-ideas",
    "improve-an-ai-photo-prompt",
    "keep-face-consistent-ai-photos",
    "ai-photo-prompt-camera-angles-framing",
    "camera-lenses-focal-length-ai-photo-prompts",
    "midjourney-v6-vs-gemini-imagen-3-vs-flux-portrait-comparison",
  ].includes(g.slug);

  return (
    <article className="container prose page-section">
      <AdScript />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <Link href="/blog" className="back-link">
        <ArrowLeft size={16} aria-hidden="true" /> All guides
      </Link>

      <div className="article-meta-header">
        <span className="eyebrow purple detail-eyebrow-badge">{g.label}</span>
        <span className="meta-sep">•</span>
        <span className="meta-item">
          <Calendar size={14} aria-hidden="true" />
          <time dateTime={g.publishedAt}>
            {g.formattedDate || "November 2026"}
          </time>
        </span>
        <span className="meta-sep">•</span>
        <span className="meta-item">
          <Clock size={14} aria-hidden="true" />
          <span>{g.readTime}</span>
        </span>
        <span className="meta-sep">•</span>
        <span className="meta-item author-tag">
          <User size={14} aria-hidden="true" />
          <span>
            By <strong>{g.author || "Dashrath"}</strong>
          </span>
        </span>
      </div>

      <h1>{g.title}</h1>
      <p className="lead">{g.description}</p>
      <div
        className="guide-hero"
        style={
          isWideGuideThumbnail
            ? { aspectRatio: "16 / 9", height: "auto" }
            : undefined
        }
      >
        <Image
          src={guideImage}
          alt={`Illustrative reference for ${g.title}`}
          fill
          priority
          sizes="(max-width: 800px) 100vw, 800px"
        />
      </div>
      {typeof g.intro === "string" ? (
        <p>{formatted(g.intro)}</p>
      ) : (
        g.intro?.map((paragraph) => (
          <p key={paragraph}>{formatted(paragraph)}</p>
        ))
      )}
      <VisualLesson slug={slug} />
      {g.sections.map((section) => {
        const heading = Array.isArray(section) ? section[0] : section.heading;
        const content = Array.isArray(section) ? section[1] : section.content;
        const prompts = Array.isArray(section) ? null : section.prompts;
        return (
          <section key={heading}>
            <h2>{formatted(heading)}</h2>
            <p>{formatted(content)}</p>
            {prompts?.length ? (
              <div className="guide-prompts">
                {prompts.map((p) => (
                  <div key={p.label} className="guide-prompt-block">
                    <h3>{formatted(p.label)}</h3>
                    <blockquote>{formatted(p.text)}</blockquote>
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        );
      })}
      {g.faqs?.length ? (
        <section>
          <h2>Frequently Asked Questions</h2>
          {g.faqs.map((faq) => {
            const question = Array.isArray(faq) ? faq[0] : faq.question;
            const answer = Array.isArray(faq) ? faq[1] : faq.answer;
            return (
              <div key={question}>
                <h3>{formatted(question)}</h3>
                <p>{formatted(answer)}</p>
              </div>
            );
          })}
        </section>
      ) : null}
      {example && (
        <section className="guide-example">
          <h2>Practise with a photo prompt</h2>
          <Link href={"/prompt/" + example.slug}>
            <PromptImage
              width={150}
              height={190}
              src={example.image}
              alt={example.imageAlt}
            />
            <span>
              <strong>{example.title} →</strong>
              <br />
              {exercise}
            </span>
          </Link>
        </section>
      )}
      <div className="prose-cta">
        <h2>Put an idea into words.</h2>
        <p>Find a prompt, change a detail, and explore a new direction.</p>
        <Link href="/explore" className="button">
          Explore prompts →
        </Link>
      </div>
      <section
        className={styles.authorBox}
        aria-labelledby="about-author-heading"
      >
        <span className="eyebrow purple">ABOUT THE AUTHOR</span>
        <h2 id="about-author-heading">Dashrath</h2>
        <p>
          Developer and creator behind Prompt King, building practical tools and
          educational resources for AI photo creators. He focuses on app
          development, web development, prompt discovery, and clear guides for
          better AI photo prompting.
        </p>
      </section>
    </article>
  );
}
