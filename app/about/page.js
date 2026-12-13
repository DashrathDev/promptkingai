import Link from "next/link";
import { seo } from "@/lib/site";
export const metadata = seo(
  "About Prompt King",
  "Meet Dashrath and learn how to use Prompt King’s photo references, prompt library and guides.",
  "/about",
);
export default function About() {
  return (
    <article className="container prose page-section">
      <span className="eyebrow purple">ABOUT PROMPT KING</span>
      <h1>Photo prompts for everyday creators</h1>
      <p className="lead">
        I’m Dashrath, the creator of Prompt King, based in Karnataka, India.
        This library helps you describe a photo idea in words and adapt it in
        your own image tool.
      </p>
      <h2>What you can make</h2>
      <p>
        Start with a <Link href="/category/festival">festival scene</Link>, a{" "}
        <Link href="/category/couple">couple portrait</Link> or a{" "}
        <Link href="/category/poster">poster</Link>. Each detail page pairs a
        visual reference with text you can copy. Follow the composition notes to
        adjust the light, position and crop.
      </p>
      <h2>How to read a prompt page</h2>
      <p>
        The photo shows the intended style. It may come from a different
        workflow than the prompt. A ratio is shown when the text specifies one.
        If the recipe needs a reference photo, use an image you have permission
        to share with your chosen service.
      </p>
      <p>
        Prompt King does not generate images or ask you to upload your portrait
        here. Different models can interpret identical text differently. Our{" "}
        <Link href="/blog/how-to-use-ai-photo-prompts">starter guide</Link>{" "}
        walks through the process.
      </p>
      <h2>Access and corrections</h2>
      <p>
        Public website prompts are free to copy. The Android app may include
        additional collections. Read our{" "}
        <Link href="/editorial-policy">editorial policy</Link> or{" "}
        <Link href="/contact">contact us</Link> with the page link if you notice
        a mistake, missing credit or an issue with a reference photo.
      </p>
    </article>
  );
}
