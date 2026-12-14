const guides = {
  festival: [
    "traditional-indian-festive-ai-photo-prompts",
    "Plan a festive portrait",
  ],
  bridal: [
    "indian-bridal-wedding-ai-photography-prompts",
    "Photograph jewellery and bridal fabrics",
  ],
  couple: ["cinematic-couple-portrait-ai-prompts", "Frame two people together"],
  vehicle: [
    "automotive-supercar-ai-photography-prompts",
    "Control reflections on a car",
  ],
  light: [
    "mastering-studio-cinematic-lighting-ai-prompts",
    "Adjust the direction of your light",
  ],
  face: ["keep-face-consistent-ai-photos", "Keep facial details consistent"],
  camera: ["ai-photo-prompt-camera-angles-framing", "Choose a camera angle"],
  refine: ["improve-an-ai-photo-prompt", "Refine your photo prompt"],
};
const visualGuides = {
  "6aed9973176abafe76a8cef5": [
    "ai-photo-prompt-camera-angles-framing#visual-example",
    "Compare two angles on a diya",
  ],
  "69184bbfa8c77f730e718f8e": [
    "food-gastronomy-ai-photography-prompts#visual-example",
    "See how camera height changes a cake photo",
  ],
  "6ac887e1176abafe76a8c657": [
    "mastering-studio-cinematic-lighting-ai-prompts#visual-example",
    "Compare front and side lighting",
  ],
  "6ad31cdc176abafe76a8ca12": [
    "mastering-studio-cinematic-lighting-ai-prompts#visual-example",
    "See how side lighting changes a portrait",
  ],
};
export function guideFor(p) {
  if (visualGuides[p.id]) return visualGuides[p.id];
  if (p.category === "bridal" || p.category === "festival")
    return guides[p.category];
  if (["couple", "valentines-day"].includes(p.category)) return guides.couple;
  if (p.category === "bike-car") return guides.vehicle;
  if (p.category === "enhance" || /hairstyle|haircut/i.test(p.title))
    return guides.face;
  if (/neon|cyberpunk/i.test(p.title))
    return [
      "night-street-cyberpunk-photography-ai-prompts",
      "Balance coloured light at night",
    ];
  if (/headshot|meeting room/i.test(p.title))
    return [
      "professional-linkedin-corporate-headshot-ai-prompts",
      "Crop a portrait for a profile",
    ];
  if (/double exposure|poster|collage/i.test(p.title)) return guides.camera;
  if (/night|light|sunset|sunrise/i.test(p.title)) return guides.light;
  if (/flower field|bokeh|blur/i.test(p.title))
    return [
      "camera-aperture-depth-of-field-bokeh-ai-prompts",
      "Control background blur",
    ];
  if (/frame|grid/i.test(p.title)) return guides.camera;
  return p.reference ? guides.face : guides.refine;
}

const advice = [
  [
    /hairstyle|haircut/i,
    "Haircuts look too similar?",
    "Name the hair length and parting for each tile. Keep the head angle and background fixed so you can compare the cuts.",
  ],
  [
    /poster|typography|lettering/i,
    "Text looks misspelled?",
    "Ask for a blank area where the lettering should go. Add the exact name or date in an editor after generating the image.",
  ],
  [
    /firework|diya|candle|fairy light/i,
    "Lights look like white patches?",
    "Ask for visible flame edges and a darker background. Reduce the glow around each light before increasing the exposure on the face.",
  ],
  [
    /saree|sari|lehenga|silk/i,
    "Fabric pattern breaks across folds?",
    "Describe the border separately from the body fabric. Start with a plain weave and add one motif once the drape looks right.",
  ],
  [
    /rain|mist|fog/i,
    "Subject disappearing into the haze?",
    "Keep the foreground clear. Ask for haze only behind the subject, with a crisp outline against the distant trees or buildings.",
  ],
  [
    /car\b|suv|jeep|motorcycle|bike\b/i,
    "Vehicle shape looks stretched?",
    "Move the viewpoint farther back and keep the wheels away from the frame edges. Use a level camera for a straighter body line.",
  ],
  [
    /palace|temple|archway/i,
    "Architecture leaning inward?",
    "Keep the camera level and centre a doorway or arch behind the subject. Step back to include the roof instead of tilting up.",
  ],
  [
    /couple|two people|duo/i,
    "Faces getting mixed up?",
    "Give each person a fixed side of the image and one distinct wardrobe detail. Keep both faces at a similar distance from the camera.",
  ],
  [
    /petal|flower|garden|field/i,
    "Flowers blocking the subject?",
    "Keep foreground blooms below the shoulders and specify a clear gap around the face. Move the brighter colours into the background.",
  ],
  [
    /sunset|sunrise|backlit|golden hour/i,
    "Subject turning into a silhouette?",
    "Keep the sun behind one shoulder and add a pale reflector facing the subject. Check whether both eyes remain visible.",
  ],
  [
    /neon|night|flash/i,
    "Skin picking up a strong colour cast?",
    "Use neutral light on the face. Restrict the coloured light to the background and hair edges.",
  ],
  [
    /portrait|selfie|headshot/i,
    "Face looks over-smoothed?",
    "Remove beauty and retouching terms. Ask for natural pores and soft side lighting, then compare the cheek and forehead texture.",
  ],
];
export function fixesFor(p) {
  if (p.fixes) return p.fixes;
  return advice
    .filter(([pattern]) => pattern.test(p.title))
    .slice(0, 2)
    .map(([, question, tip]) => [question, tip]);
}
