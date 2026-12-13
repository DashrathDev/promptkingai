import { getHeroSlides } from "@/lib/prompt-service";

export async function GET() {
  try {
    const slides = await getHeroSlides();
    return Response.json(slides, {
      headers: {
        "Cache-Control": "public, max-age=0, s-maxage=30",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    return Response.json([], {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
