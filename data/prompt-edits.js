// Editorial instructions. Style references are not presented as test outputs.
export const edits = {
  "6aed942b176abafe76a8cef2": {
    description:
      "A rooftop Diwali portrait with two light sources. Keep the warm glow of the diyas close to the face and leave the upper part of the frame for the fireworks.",
    prompt:
      "Use my uploaded portrait as a reference for the face, hairstyle and skin tone. Create a realistic vertical 9:16 Diwali photograph on an Indian rooftop. Seat the subject on a bench beside a low wall lined with clay diyas. Dress her in red and cream with delicate gold jewellery. Show her in three-quarter profile, looking toward the sky. Let warm lantern light reach both eyes. Place orange and green fireworks above the distant skyline, away from the face. Include her knees and leave space above her head. Keep the city lights softly out of focus and preserve natural skin texture.",
    tips: [
      "Start with a photo in which both eyes are visible. A slight turn of the head suits the glance towards the sky.",
      "For a quieter portrait, replace the fireworks with a single distant burst and keep the diyas in focus.",
    ],
    variants: [
      {
        label: "Close-up",
        prompt:
          "Use my uploaded portrait as a face reference. Frame a vertical 9:16 head-and-shoulders portrait on a Diwali rooftop. Warm light from a brass lantern catches both eyes and the gold trim of a red dupatta. Keep the face sharp, with a single soft golden firework in the upper right and blurred city lights below. Preserve the natural texture of skin and fabric.",
      },
      {
        label: "Couple",
        prompt:
          "Use the two uploaded portraits as separate face references. Create a vertical 9:16 photo of a couple seated side by side on a rooftop bench at Diwali. The person on the left wears a cream kurta, the person on the right wears a red sari. Keep both faces on the same focus plane and their hands resting separately. Place diyas along the wall behind them, soft warm light at eye level and a distant firework above the skyline.",
      },
    ],
    fixes: [
      [
        "Face too dark?",
        "Replace the lantern sentence with “A diffused warm light just above the camera lights both cheeks. The fireworks only light the background.”",
      ],
      [
        "Fireworks covering the face?",
        "Put the subject in the lower left and confine the fireworks to the upper right. Remove any extra bursts before changing the camera angle.",
      ],
    ],
  },
  "6aed9973176abafe76a8cef5": {
    description:
      "A seated Diwali portrait with a blue kurta against the orange glow of a single diya. The rangoli serves as a frame around the hands.",
    tips: [
      "Use a slightly elevated viewpoint to reveal the rangoli circle.",
      "Keep the diya at chest height and ask for cupped palms with the thumbs visible. If extra hands appear, place the lamp on the floor instead.",
    ],
  },
  "6aed9788176abafe76a8cef3": {
    description:
      "The brass thali anchors this cream lehenga portrait. A row of tiny flames traces the rim while the embroidery stays visible in softer light.",
    tips: [
      "Ask for a waist-up composition with the plate entirely inside the frame.",
      "If jewellery competes with the flames, keep the earrings and remove the extra necklaces.",
    ],
  },
  "6aed9345176abafe76a8cef1": {
    description:
      "The two portraits share a pool of light around the rangoli. Give the couple different tasks to keep the hands separate. For a single subject, choose Solo.",
    prompt:
      "Use the two uploaded face references. Photograph a couple in cream and maroon seated at either side of a floral rangoli on Diwali. One person sets a diya near the outer ring and the other places petals on the opposite side. Soft light from the doorway reaches both faces. Keep their hands separate and show the complete pattern.",
    variants: [
      {
        label: "Solo",
        prompt:
          "Use my uploaded portrait as a face reference. A person wearing a cream kurta sits on the floor beside a circular rangoli, carefully lighting a single clay diya. Warm light reaches the face from a nearby doorway. Keep the hands visible and the background softly out of focus.",
      },
    ],
    tips: [
      "Use an eye-level view for the expression or a high angle to reveal more of the rangoli.",
      "If white clothing loses detail, ask for textured cream cotton with soft shadows along the folds.",
    ],
  },
  "6aed90da176abafe76a8ceef": {
    description:
      "A black kurta can disappear against a dark Diwali backdrop. The key detail here is the separation between the embroidered shoulder and the lights behind it.",
    tips: [
      "Place a narrow amber rim light behind one shoulder.",
      "Use a matte charcoal wall and fewer fairy lights if the embroidery starts to look like sequins.",
    ],
  },
  "6aed8f8b176abafe76a8ceee": {
    description:
      "Two people make a rangoli at a softly lit doorway. Give each person a separate task so their hands stay distinct.",
    tips: [
      "Place the bowl of coloured powder near one person and marigolds near the other.",
      "Frame from slightly above and leave the centre clear for the design.",
    ],
  },
  "6ae32759176abafe76a8cd9d": {
    description:
      "The framed tribute and the person holding it are separate focal points. Use one portrait for the subject and a second, permitted image for the framed photograph.",
    tips: [
      "Keep the frame parallel to the camera to reduce distortion.",
      "If faces blend, generate a blank frame first and place the permitted photograph in it separately.",
    ],
  },
  "6a3507734bddd7066641daea": {
    fixes: [
      [
        "Boat cut off at the edges?",
        "In the 4:5 frame, ask for a wider view with both ends of the boat visible and a margin of lily pads on each side.",
      ],
      [
        "Blue fabric losing detail?",
        "Replace the high saturation instruction with gentle contrast and visible folds in royal blue silk. Keep the water a muted green.",
      ],
    ],
  },
  "695ab2d878b6ef663470e690": {
    prompt:
      "Photograph an adult man in an olive shearling jacket and an off-white shirt beside a dark bay thoroughbred at a timber stable. Place him at the horse’s shoulder with a relaxed hand on the bridle. Include the entire head of the horse and leave room above the ears. Use soft daylight filtered through trees, a warm brown background, natural skin texture and a shallow depth of field. Keep the man and horse in the same plane of focus.",
  },
  "6986ee4878b6ef663470e880": {
    prompt:
      "Use the uploaded couple photo for the two faces. In a garden at dusk, show the man on one knee offering a small velvet ring box. The woman looks down at him with a surprised smile. Keep both faces in a three-quarter view, the box visible between them, and the warm fairy lights softly blurred in the distance.",
  },
};
