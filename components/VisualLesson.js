import Image from "next/image";
import CopyPrompt from "./CopyPrompt";
import styles from "./VisualLesson.module.css";

const studies = {
  "ai-photo-prompt-camera-angles-framing": {
    image: "diya",
    title: "Which matters more, the flame or the pattern?",
    alt: "One diya seen from above inside a circular rangoli, then close to the wick at floor level.",
    prompt:
      "Make a single landscape photographic diptych with two equal square panels touching at the middle, no borders or text. Show one lit terracotta diya in the centre of a small circular rangoli of orange marigold petals and white rice flour on a dark stone floor at dusk. Left panel, look straight down from above so the entire pattern fits in the frame. Right panel, lower the camera to the rim of the lamp and focus on the wick, with the far petals softly blurred. Keep the same simple clay lamp, warm flame and blue evening light in both views. No people, lettering or additional lamps.",
    analysis:
      "The overhead view fits the white flour border inside the frame. In the low view the near edge of the lamp takes up most of the width. The wick is sharp but the pattern behind it is hard to trace.",
    change:
      "The camera also moved closer. To isolate the angle, ask for the entire ring to remain in both views. If the flame is the subject, keep the close crop.",
  },
  "mastering-studio-cinematic-lighting-ai-prompts": {
    image: "portrait",
    title: "Read the shadow under the eye",
    alt: "A generated portrait of a woman in green with even light on the left and strong side light on the right.",
    prompt:
      "A landscape diptych for a studio lighting lesson, two equal square photos edge to edge. Both show a close portrait of the same fictional Indian woman aged 30 with wavy hair tied back, small gold studs, natural skin, a plain emerald cotton blouse, facing the viewer against a muted charcoal wall. Keep her expression and crop the same. On the left a large soft light just above the camera lights both cheeks evenly. On the right move the light to the viewer's left so the nose casts a shadow and the opposite cheek falls into shade. Realistic editorial photographs, no words or graphic elements.",
    analysis:
      "On the left, both eyes have a small reflection and you can follow the outline of both cheeks. On the right, the shadow beside the nose joins the darker cheek. The far eye loses much of its detail.",
    change:
      "For a softer side-lit portrait, keep the light on the left and add “a white card on the right reflects a little light into the shaded eye.” Check the eye before brightening the entire picture.",
  },
  "food-gastronomy-ai-photography-prompts": {
    image: "cake",
    title: "Show the glaze or the layers?",
    alt: "A slice of chocolate cake viewed from above and from the side, revealing three layers of sponge.",
    prompt:
      "Create a landscape food photography diptych, two square photos side by side with no gap or writing. In each panel show a single slice of dark chocolate layer cake with glossy ganache on a white ceramic plate on a walnut table, softly lit by a window from the left. In the left panel photograph the cake from directly above. In the right panel show the same slice and plate at table height, with the cut surface facing the camera to show the layers. Use no garnish, cutlery, people or text.",
    analysis:
      "The overhead frame shows the pointed shape and the smooth ganache. From the side you can count three layers of sponge and two bands of filling. The window also enters the frame and draws attention away from the cake.",
    change:
      "For a menu photo, try “window light from outside the frame, plain background behind the cut face.” Check the number of layers against the actual dessert before using a generated illustration.",
  },
};

export default function VisualLesson({ slug }) {
  const study = studies[slug];
  if (!study) return null;
  return (
    <section className={styles.lesson} id="visual-example">
      <span className="eyebrow purple">AI-GENERATED EXAMPLE</span>
      <h2>{study.title}</h2>
      <Image
        src={"/lessons/" + study.image + ".png"}
        width={1774}
        height={887}
        sizes="(max-width: 800px) 92vw, 760px"
        alt={study.alt}
      />
      <p>{study.analysis}</p>
      <p>
        <strong>Try this edit. </strong>
        {study.change}
      </p>
      <details>
        <summary>See the prompt for this two-panel image</summary>
        <p>{study.prompt}</p>
        <CopyPrompt
          text={study.prompt}
          label="Copy example"
          copiedLabel="Copied!"
        />
      </details>
    </section>
  );
}
