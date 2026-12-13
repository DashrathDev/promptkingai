import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Compass,
  Images,
  Info,
  Mail,
  Play,
} from "lucide-react";
import Brand from "./Brand";
import FooterGroup from "./FooterGroup";
import { PLAY_STORE_URL } from "@/lib/site";
import styles from "./footer.module.css";

const groups = [
  {
    title: "Explore",
    icon: Compass,
    links: [
      ["All prompts", "/explore"],
      ["Latest prompts", "/latest"],
      ["Trending now", "/category/trending"],
      ["All categories", "/categories"],
    ],
  },
  {
    title: "Photo styles",
    icon: Images,
    links: [
      ["Festivals", "/category/festival"],
      ["Couples", "/category/couple"],
      ["Girls’ portraits", "/category/girls"],
      ["Posters", "/category/poster"],
    ],
  },
  {
    title: "Guides",
    icon: BookOpen,
    links: [
      ["All photo guides", "/blog"],
      ["Using prompts", "/blog/how-to-use-ai-photo-prompts"],
      ["Camera angles", "/blog/ai-photo-prompt-camera-angles-framing"],
      ["Cinematic lighting", "/blog/cinematic-portrait-prompt-ideas"],
    ],
  },
  {
    title: "About & help",
    icon: Info,
    links: [
      ["About us", "/about"],
      ["Editorial policy", "/editorial-policy"],
      ["FAQs", "/faq"],
      ["Contact us", "/contact"],
    ],
  },
];

export default function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className="container">
        <div className={styles.main}>
          <div className={styles.identity}>
            <Brand />
            <p>
              AI photo prompts and practical guides for lighting, framing and
              styling your shots.
            </p>
            <a className={styles.email} href="mailto:contact@promptkingai.com">
              <Mail size={16} aria-hidden="true" />
              contact@promptkingai.com
            </a>
            <a
              className={styles.store}
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Play size={16} fill="currentColor" aria-hidden="true" />
              Get it on Google Play
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <nav aria-label="Footer navigation" className={styles.groups}>
            {groups.map(({ title, icon: Icon, links }) => (
              <FooterGroup
                key={title}
                title={title}
                icon={<Icon size={19} aria-hidden="true" />}
              >
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </FooterGroup>
            ))}
          </nav>
        </div>
        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} Prompt King{" "}
            <span> Curated by Dashrath in Karnataka, India</span>
          </p>
          <nav aria-label="Legal" className={styles.legal}>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/cookie-policy">Cookies</Link>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/dmca">DMCA</Link>
          </nav>
          <a
            href="#top"
            aria-label="Back to top"
            title="Back to top"
            className={styles.up}
          >
            <ArrowUp size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
