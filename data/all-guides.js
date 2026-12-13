import { guides as baseGuides } from "@/data/guides";
import { wildlifeNatureActionPhotographyGuide } from "@/data/wildlife-nature-action-photography-guide";
import { highFashionEditorialRunwayGuide } from "@/data/high-fashion-editorial-runway-guide";
import { faceConsistencyGuide } from "@/data/face-consistency-guide";
import { cameraAnglesFramingGuide } from "@/data/camera-angles-framing-guide";
import { focalLengthLensGuide } from "@/data/focal-length-lens-guide";
import { aiPortraitGeneratorComparisonGuide } from "@/data/ai-portrait-generator-comparison-guide";
import { studioCinematicLightingGuide } from "@/data/studio-cinematic-lighting-guide";
import { fixAiDistortionGuide } from "@/data/fix-ai-distortion-bad-hands-plastic-skin-guide";
import { traditionalIndianFestiveGuide } from "@/data/traditional-indian-festive-guide";
import { professionalLinkedinHeadshotsGuide } from "@/data/professional-linkedin-headshots-guide";
import { cinematicCouplePortraitGuide } from "@/data/cinematic-couple-portrait-guide";
import { nightStreetCyberpunkGuide } from "@/data/night-street-cyberpunk-guide";
import { apertureDepthOfFieldBokehGuide } from "@/data/aperture-depth-of-field-bokeh-guide";
import { fluxSchnellDevProGuide } from "@/data/flux-1-schnell-vs-dev-guide";
import { vintage35mmFilmGuide } from "@/data/vintage-35mm-film-kodak-portra-guide";
import { commercialProductEcommerceGuide } from "@/data/commercial-product-ecommerce-guide";
import { indianBridalWeddingGuide } from "@/data/indian-bridal-wedding-guide";
import { automotiveSupercarGuide } from "@/data/automotive-supercar-photography-guide";
import { architecturalLuxuryInteriorGuide } from "@/data/architectural-luxury-interior-guide";
import { astrophotographyGuide } from "@/data/astrophotography-night-sky-ai-photography-prompts";
import { foodGastronomyGuide } from "@/data/food-gastronomy-ai-photography-prompts";

export const allGuides = [
  astrophotographyGuide,
  foodGastronomyGuide,
  wildlifeNatureActionPhotographyGuide,
  highFashionEditorialRunwayGuide,
  architecturalLuxuryInteriorGuide,
  automotiveSupercarGuide,
  indianBridalWeddingGuide,
  commercialProductEcommerceGuide,
  vintage35mmFilmGuide,
  fluxSchnellDevProGuide,
  apertureDepthOfFieldBokehGuide,
  nightStreetCyberpunkGuide,
  cinematicCouplePortraitGuide,
  professionalLinkedinHeadshotsGuide,
  traditionalIndianFestiveGuide,
  fixAiDistortionGuide,
  studioCinematicLightingGuide,
  aiPortraitGeneratorComparisonGuide,
  focalLengthLensGuide,
  cameraAnglesFramingGuide,
  faceConsistencyGuide,
  ...baseGuides,
].map((guide) =>
  guide.date && !guide.publishedAt
    ? {
        ...guide,
        label: guide.label || guide.category,
        publishedAt: guide.date,
        formattedDate: new Date(guide.date + "T00:00:00Z").toLocaleDateString(
          "en-US",
          { month: "long", year: "numeric", day: "numeric", timeZone: "UTC" },
        ),
      }
    : guide,
);
