// Each exercise belongs to a specific library entry, independent of the rotating hero.
export const lessons = {
  festival: {
    id: "6aed9973176abafe76a8cef5",
    heading: "Keep the whole rangoli in frame",
    lesson:
      "Trace the outermost petals with your eye. If they touch the edge of the picture, ask for a ring of bare floor around the design.",
    variants: [
      {
        label: "Floor pattern",
        prompt:
          "Use my portrait as a reference. Frame a seated person in a blue kurta from a high angle at dusk. Place one diya on the floor between crossed legs and a marigold rangoli. Include the whole circle with bare stone on every side. Light the face from a doorway.",
      },
      {
        label: "Lantern light",
        prompt:
          "Use my portrait as a reference for an eye-level Diwali photograph. Frame a blue kurta from the chest up. A brass lantern on a ledge lights one cheek. A soft white reflector lights the other. Leave a small arc of orange petals near the bottom edge.",
      },
    ],
    fixes: [
      [
        "Flame hiding the chin?",
        "Place the diya below the collarbone and to one side. Keep a visible strip of blue fabric between the flame and the face.",
      ],
    ],
  },
  trending: {
    id: "6ae32759176abafe76a8cd9d",
    heading: "Simplify a crowded celebration",
    lesson:
      "For a Rajyotsava scene, start with one sharp face and a single band of yellow and red in the distance. Add the rest of the procession only after the face reads clearly at thumbnail size.",
    variants: [
      {
        label: "Street scene",
        prompt:
          "Use my portrait for a daylight street photograph during Karnataka Rajyotsava. Place me in a white kurta at the left edge of a broad street. A crowd with yellow and red flags recedes to the right. Keep the foreground clear and the street signs out of frame.",
      },
      {
        label: "Close portrait",
        prompt:
          "Use my photo for a shoulder portrait at a Karnataka Rajyotsava celebration. A yellow and red scarf falls down one side of a white shirt. Use open shade on the face and a softly blurred crowd behind. Leave out placards and lettering.",
      },
    ],
    fixes: [
      [
        "Flags merging with the scarf?",
        "Choose the scarf as the only sharp coloured detail. Move the flags behind the crowd and leave a patch of sky above each shoulder.",
      ],
    ],
  },
  girls: {
    id: "6ad31cdc176abafe76a8ca12",
    heading: "Show mehndi without hiding the face",
    lesson:
      "Choose a photo with the back of the hand visible. Follow the wrist from sleeve to fingertips in the output. A folded wrist can make a perfectly good pattern look broken.",
    variants: [
      {
        label: "Mehndi detail",
        prompt:
          "Use my portrait as a reference. Frame me from the chest up in an emerald blouse and cream saree in open shade. Rest the back of one henna-decorated hand against my opposite shoulder, fingers relaxed and clearly separated. Keep the hand and eyes equally sharp.",
      },
      {
        label: "Saree drape",
        prompt:
          "Create a vertical courtyard portrait using my photo. Show a cream saree from shoulder to hem with one emerald sleeve visible. Place my arms by my sides. Use soft morning light across the pleats and a plain warm grey wall behind me.",
      },
    ],
    fixes: [
      [
        "Cream fabric turning pure white?",
        "Ask for a pale ivory weave with fine grey shadows in the folds. Remove any instruction for bright white highlights.",
      ],
    ],
  },
  "bike-car": {
    id: "6aad25ac22b4c61b66d707ed",
    heading: "Use reflections to outline a black car",
    lesson:
      "Find the seam between the bonnet and the windscreen. If it disappears, describe a long strip of pale sky reflected in the glass. Keep the painted metal darker.",
    variants: [
      {
        label: "Graphic overhead",
        prompt:
          "Make a monochrome overhead photo of a parked black SUV on light concrete. Centre a seated adult in a white T-shirt on the bonnet with legs towards the grille. Show both mirrors and a soft grey sky reflection in the windscreen. Keep the bonnet edges parallel.",
      },
      {
        label: "Side profile",
        prompt:
          "Photograph a parked black SUV in profile in an empty concrete courtyard. An adult in a white shirt stands beside the front door. Use a waist-high camera, both wheels fully visible and a thin pale reflection along the doors. Render in black and white.",
      },
    ],
    fixes: [
      [
        "Roof looks wider than the bonnet?",
        "For the overhead version, move the camera directly above the centre of the bonnet. Ask for a straight-down view with equal space on either side of the mirrors.",
      ],
    ],
  },
  couple: {
    id: "6a82a63526d17bc559f66d09",
    heading: "Choose who appears in a beach walk",
    lesson:
      "Count the people you want to see. In a first-person beach photo, the second person may only be a hand. To show both faces, describe a photographer walking alongside the couple.",
    variants: [
      {
        label: "Side by side",
        prompt:
          "Use two portraits as references for a couple walking along the waterline. The person on the left wears a blush dress, the person on the right a cream linen shirt. Photograph both in profile from the dry sand. Keep their arms relaxed and the sunset behind them.",
      },
      {
        label: "First person",
        prompt:
          "Create a first-person beach photo. One woman in a blush dress looks back at the camera as she walks in shallow water. Her right hand holds the photographer’s left hand at the bottom of the frame. Show just one face. Catch the sunlight in the spray.",
      },
    ],
    fixes: [
      [
        "Unnatural clasped hands?",
        "Give each partner a separate action. Have one lift the hem above the water while the other carries sandals by the straps.",
      ],
    ],
  },
  poster: {
    id: "6a1e9bca4bddd7066641da9b",
    heading: "Keep a travel poster readable at phone size",
    lesson:
      "Shrink the design until it is as wide as a playing card. If the skyline covers the eyes, place the architecture inside the lower part of the silhouette.",
    variants: [
      {
        label: "Silhouette",
        prompt:
          "Create a vertical 3:4 Karnataka travel poster from my profile photo. Fill the lower half of the silhouette with the stone arches of Hampi at sunrise. Keep the brow, nose and lips as a clean dark outline against warm ivory paper. Leave the top quarter blank, without lettering.",
      },
      {
        label: "Postcard",
        prompt:
          "Create a 3:4 travel postcard with a small traveller in the bottom left facing the boulders of Hampi. Use terracotta shadows and a pale blue sky. Keep the upper third free of clouds, people and lettering for a title I will add later.",
      },
    ],
    fixes: [
      [
        "Two faces in the silhouette?",
        "Remove the second portrait description. Ask for one continuous profile outline with only stone and sky inside it.",
      ],
    ],
  },
  cricket: {
    id: "69bc2b2d78b6ef663470eb48",
    heading: "Make space for a jersey number",
    lesson:
      "Sketch two rectangles. Use the larger one for the back of the shirt and put the action pose in the lower corner. Check that the bat stays outside the number.",
    variants: [
      {
        label: "Jersey first",
        prompt:
          "Create a vertical cricket poster. A back view of one player in a red jersey fills the upper two thirds. Put the number 18 in white between the shoulders. Place a small batting pose of the same player in the bottom right against dark stadium seats. No other lettering.",
      },
      {
        label: "Batting pose",
        prompt:
          "Make a single full-length photograph of a cricketer in a plain red kit completing a cover drive at dusk. Frame from beside the crease. Keep the entire bat, both shoes and a strip of grass visible. Blur the stadium crowd into a dark blue band.",
      },
    ],
    fixes: [
      [
        "Wrong digits on the shirt?",
        "Generate a blank back panel. Add the number in a separate editor so you can control the digits, scale and alignment.",
      ],
    ],
  },
  bridal: {
    id: "699601a778b6ef663470e94b",
    heading: "Separate gold jewellery from gold zari",
    lesson:
      "Follow the bottom of the necklace. If it disappears into the saree border, move the border to the far shoulder and place plain navy fabric behind the pendant.",
    variants: [
      {
        label: "Jewellery",
        prompt:
          "Use my photo for a bridal portrait in a stone pavilion. Frame from just above the jasmine flowers in my hair to a palm below the lowest necklace. Keep the temple jewellery over plain navy silk. Use broad side light to show the relief on the gold.",
      },
      {
        label: "Full drape",
        prompt:
          "Using my portrait, create a full-length bridal photograph in a stone pavilion. Let the navy saree fall in long pleats with a gold border visible from shoulder to hem. Place the hands apart at waist level. Keep the pillars vertical and the floor visible.",
      },
    ],
    fixes: [
      [
        "Necklace looks like a flat yellow band?",
        "Ask for small dark gaps between the gold links and a soft highlight along one edge of each pendant. Remove any request for an all-over golden glow.",
      ],
    ],
  },
  rajasthan: {
    id: "6995fd8a78b6ef663470e945",
    heading: "Retain the diagonal pattern",
    lesson:
      "Check how a stripe meets a fold in the cloth. It should bend with the fold. Supply a close view of the real textile if the direction of the pattern matters.",
    variants: [
      {
        label: "Veil detail",
        prompt:
          "Use my portrait for a close view of a purple lahariya dupatta. Run pale pink diagonal bands across the folds and a fine silver trim along the edge near my temple. Keep one earring visible. Use soft shade and a plain sandstone wall.",
      },
      {
        label: "Skirt detail",
        prompt:
          "Show a full-length portrait in a purple and beige lehenga on a stone terrace. Let the skirt fall in a gentle fan with narrow diagonal pink bands curving over the pleats. Frame the entire silver hem against the sunlit floor.",
      },
    ],
    fixes: [
      [
        "Silver trim turning into necklaces?",
        "Name the fabric edge that carries the trim. Remove extra jewellery terms and ask for one narrow line of silver stitching sewn to the veil.",
      ],
    ],
  },
  birthday: {
    id: "6995fc6278b6ef663470e944",
    heading: "Leave room for a birthday message",
    lesson:
      "Place a temporary line of text on the image in your design app. If it crosses the braid or butterflies, ask for clean paper along one side of the composition.",
    variants: [
      {
        label: "Card layout",
        prompt:
          "Paint a single watercolour portrait from my photo on the left half of an ivory birthday card. Show a pink saree, teal blouse and a long braid. Place two blue butterflies near the shoulder. Leave the entire right half as clean paper with no words.",
      },
      {
        label: "Round avatar",
        prompt:
          "Make a square watercolour birthday portrait based on my photo. Centre the face, pink saree and teal blouse within a loose circular wash. Put one small butterfly beside the braid. Leave the four corners white and omit text.",
      },
    ],
    fixes: [
      [
        "Second pose blending into the first?",
        "Assign the close-up to the upper half and the smaller figure to the bottom corner. Separate them with a curved strip of bare paper.",
      ],
    ],
  },
  enhance: {
    id: "699310ea78b6ef663470e901",
    heading: "Check a restoration against the original",
    lesson:
      "Compare the outline of each ear, the hairline and any background lettering. If any of them moved, reduce the edit strength where available or apply a local correction to the damaged area.",
    variants: [
      {
        label: "Reduce noise",
        prompt:
          "Edit the supplied portrait. Reduce colour speckles only in the dark background. Leave facial texture, eyes, hair, clothing, lettering and framing unchanged. Preserve the original grain on the face and do not reconstruct missing details.",
      },
      {
        label: "Lift shadows",
        prompt:
          "Edit the supplied portrait. Gently lift the shadows on the darker cheek while keeping the same expression, skin texture and eye shape. Preserve the original background, colour balance and crop. Leave bright areas untouched.",
      },
    ],
    fixes: [
      [
        "Old family photo looks like a different person?",
        "Compare the eye spacing and mouth corners with the original. If they moved, discard the generated version. Use exposure and colour adjustments on the original for a faithful correction.",
      ],
    ],
  },
  children: {
    id: "6990bffa78b6ef663470e8e5",
    heading: "Frame a flower circle around a portrait",
    lesson:
      "Keep a strip of plain fabric between the child and the flowers. Check the outline of the hair and shoulders for petals that have blended into the silhouette.",
    variants: [
      {
        label: "Flower frame",
        prompt:
          "Create a gentle illustrated Bal Shiva portrait of a seated child in a pale blue traditional outfit on a cream mat. Arrange a wide ring of marigolds on the mat, separated from the child by a clear gap. Use soft daylight and a simple painted backdrop.",
      },
      {
        label: "Storybook",
        prompt:
          "Paint a square storybook illustration of a smiling child as Bal Shiva, wearing a blue cotton outfit with a tiny painted crescent above the topknot. Show the child seated on a cushion. Put flowers only in the four corners of the page.",
      },
    ],
    fixes: [
      [
        "Petals look like a headpiece?",
        "Move the flowers to the bottom edge of the mat. Use plain cream behind the entire head and keep the crescent separate from the background.",
      ],
    ],
  },
  "valentines-day": {
    id: "698f671878b6ef663470e8c8",
    heading: "Keep the roses below both faces",
    lesson:
      "Choose which person holds the flowers and where the other person rests their hands. Check the outlines of both sleeves before adding more props.",
    variants: [
      {
        label: "Garden bench",
        prompt:
          "Use two portrait references. On a garden bench, the person in a red sari sits on the left with a rose in their lap. The person in a cream shirt sits on the right with both hands on their knees. Capture their shared glance at eye level in open shade.",
      },
      {
        label: "Wide garden",
        prompt:
          "Create a wide garden photograph of a couple in a red sari and a cream shirt seated together on the right end of a wooden bench. A small bouquet rests on the empty left side. Frame the whole bench beneath an arch of soft green leaves.",
      },
    ],
    fixes: [
      [
        "Red roses disappearing against the sari?",
        "Move the bouquet onto the pale wood beside the couple and keep the green stems visible. Leave a small space between the last petal and the red fabric.",
      ],
    ],
  },
  northeast: {
    id: "692402f0a8c77f730e71919e",
    heading: "Show the weave of Muga silk",
    lesson:
      "Compare the lit shoulder and the shaded folds. If both look like polished metal, soften the light and ask for fine threads in the midtones. Check any generated details against a garment photo.",
    variants: [
      {
        label: "Silk texture",
        prompt:
          "Use my portrait and garment reference for a waist-up Tai Ahom portrait. Follow the drape and border of the supplied riha. Let soft light from a veranda skim the Muga silk so the threads remain visible. Use a muted green background.",
      },
      {
        label: "Pendant detail",
        prompt:
          "Frame a chest-up portrait using the supplied clothing and jewellery photos. Preserve the shape of the Jonbiri pendant and show it against a plain section of silk. Place the patterned edge of the riha to one side. Use even window light.",
      },
    ],
    fixes: [
      [
        "Pendant shape changed?",
        "Use a tighter reference crop showing the full pendant and its attachment. Remove other necklace descriptions and compare the outline with the supplied piece.",
      ],
    ],
  },
};
