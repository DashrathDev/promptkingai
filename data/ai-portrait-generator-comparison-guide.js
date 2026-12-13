export const aiPortraitGeneratorComparisonGuide = {
  slug: "midjourney-v6-vs-gemini-imagen-3-vs-flux-portrait-comparison",
  title: "How to compare portraits from Midjourney, Gemini and Flux",
  description:
    "Run the same three portrait exercises across image tools and compare facial detail, fabric, framing and lighting.",
  image:
    "/images/midjourney-v6-vs-gemini-imagen-3-vs-flux-portrait-comparison.jpg",
  label: "PORTRAIT WORKSHOP",
  readTime: "4 min read",
  publishedAt: "2026-11-16",
  formattedDate: "November 16, 2026",
  author: "Dashrath",
  intro: [
    "A polished portrait can still miss the brief. A flattering face might be paired with the wrong border on a sari, a cropped hand or light coming from the wrong direction. This worksheet helps you compare tools on the details that matter to your photo.",
    "These are exercises you can run with the versions available to you. The cover is illustrative. We have no measured scores or side-by-side outputs for these models on this page.",
  ],
  sections: [
    [
      "Set up a fair comparison",
      "Write down the product, model version if shown, date, crop and input mode. Start with text alone and turn off preset styles where possible. Use the same aspect ratio in each tool. If you cannot match a setting, mark it in your notes. Avoid comparing a photo edit in one tool with a text-only generation in another.",
    ],
    {
      heading: "1. Skin texture in window light",
      content:
        "Look at the face at the same display size in each result. Check whether both eyes have catchlights on the window side and whether the shadow side still shows texture. Watch for identical pore patterns stamped across unrelated areas.",
      prompts: [
        {
          label: "Window portrait",
          text: "Head-and-shoulders portrait of an adult wearing a charcoal cotton shirt. A large window to camera left lights the cheek. Neutral grey wall, relaxed mouth, unretouched skin, subtle eyebrow hairs. Eye-level camera, vertical 4:5 frame.",
        },
      ],
    },
    {
      heading: "2. Fabric and hand placement",
      content:
        "Trace the gold border from shoulder to wrist. Does the design change width without a fold? Check that the fingers meet the fabric and that the bangle stays on the same wrist.",
      prompts: [
        {
          label: "Textile study",
          text: "Waist-up portrait of an adult wearing an emerald silk sari with a narrow gold border and a plain cream blouse. Her right hand lightly holds the border at her left shoulder. A single gold bangle on her right wrist. Diffused daylight, plain stone wall, vertical 4:5.",
        },
      ],
    },
    {
      heading: "3. Colour separation at night",
      content:
        "Check the dark edge of the hair against the evening sky. If the face turns blue or orange, change only the phrase about the light on the face and run it again. Record whether the correction works consistently.",
      prompts: [
        {
          label: "Twilight portrait",
          text: "An adult in a navy kurta on a terrace after sunset, facing the camera. Soft neutral light on the face, amber lights along a distant wall, deep blue sky above the head. Include both shoulders and the horizon, vertical 4:5.",
        },
      ],
    },
    [
      "Keep all attempts",
      "Save the first three results for each exercise if your budget allows. Label each file with the model, scene and attempt number. Score five checks with a yes or no for each result. Did the requested crop, light direction, clothing, pose and fine detail survive? For a scene without a specified pose, replace that check with background accuracy.",
    ],
    [
      "Use the results to choose a workflow",
      "For a catalogue, a consistent border and repeatable colour may matter most. For a profile picture, focus on face texture and light. Compare how often each tool met your two most important checks and how many edits were needed. Keep a failed result beside the corrected one so you can see which edit helped.",
    ],
  ],
};
