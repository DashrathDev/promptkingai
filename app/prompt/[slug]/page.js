import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ChevronRight, BookOpen } from "lucide-react";
import { getPrompt, getRelatedPrompts } from "@/lib/prompt-service";
import { seo, SITE_URL } from "@/lib/site";
import ExpandablePrompt from "@/components/ExpandablePrompt";
import ReferencePhoto from "@/components/ReferencePhoto";
import AppDownloadCTA from "@/components/AppDownloadCTA";
import RelatedPrompts from "@/components/RelatedPrompts";
import { guideFor, fixesFor } from "@/lib/creative-notes";
import AdScript from "@/components/AdScript";
import styles from "./detail.module.css";

export async function generateMetadata({ params }) {
  const p = await getPrompt((await params).slug);
  if (!p) return { title: "Prompt not found", robots: { index: false } };
  const meta = seo(p.title, p.metaDescription, "/prompt/" + p.slug, p.image);
  return p.indexable
    ? meta
    : { ...meta, robots: { index: false, follow: true } };
}

export default async function PromptPage({ params }) {
  const { slug } = await params;
  const p = await getPrompt(slug);
  if (!p) notFound();
  if (slug !== p.slug) permanentRedirect("/prompt/" + p.slug);
  const related = await getRelatedPrompts(p);
  const [guide, title] = guideFor(p);
  const fixes = fixesFor(p);
  const categoryPath = p.category ? "/category/" + p.category : "/explore";
  const crumbs = [
    ["Home", ""],
    [p.categoryName, categoryPath],
    [p.title, "/prompt/" + p.slug],
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, path], i) => ({
      "@type": "ListItem",
      name,
      position: i + 1,
      item: SITE_URL + path,
    })),
  };
  return (
    <div className={"container " + styles.page}>
      {p.indexable && <AdScript />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <nav aria-label="Breadcrumb" className={styles.trail}>
        <Link href="/">Home</Link>
        <ChevronRight size={14} />
        <Link href={categoryPath}>{p.categoryName}</Link>
      </nav>
      <h1>{p.title}</h1>
      <article className={styles.layout}>
        <div className={styles.photo}>
          <ReferencePhoto src={p.image} alt={p.imageAlt} />
        </div>
        <div className={styles.body}>
          <ExpandablePrompt
            key={p.id}
            promptText={p.prompt}
            specs={{
              aspectRatio: p.aspectRatio,
              camera: p.camera,
              lighting: p.lighting,
              colorGrade: p.colorGrade,
            }}
            reference={p.reference}
            variants={p.variants}
          />
          {p.negativePrompt && (
            <details className={styles.negative}>
              <summary>Negative prompt</summary>
              <p>{p.negativePrompt}</p>
              <small>
                Use only in tools with a separate negative prompt field.
              </small>
            </details>
          )}
          {p.about && (
            <section>
              <h2>About this prompt</h2>
              <p>{p.about}</p>
            </section>
          )}
          {p.styleNotes && (
            <section>
              <h2>Lighting and composition</h2>
              <p>{p.styleNotes}</p>
            </section>
          )}
          {p.tips?.length > 0 && (
            <section>
              <h2>Ways to change the shot</h2>
              <ul>
                {p.tips.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          )}
          {fixes.length > 0 && (
            <section>
              <h2>Fine-tune the result</h2>
              {fixes.map(([problem, fix]) => (
                <details className={styles.fix} key={problem}>
                  <summary>{problem}</summary>
                  <p>{fix}</p>
                </details>
              ))}
            </section>
          )}
          <Link className={styles.guide} href={"/blog/" + guide}>
            <BookOpen size={19} />
            {title} →
          </Link>
        </div>
      </article>
      {related.length > 0 && <RelatedPrompts prompts={related} />}
      <AppDownloadCTA />
    </div>
  );
}
