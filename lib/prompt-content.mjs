export function publicRecord(p, held) {
  return !!(
    p &&
    p.image_url &&
    p.title?.trim() &&
    /^[a-f0-9]{24}$/i.test(p.id) &&
    !p.is_premium &&
    p.category_id !== "695cb23878b6ef663470e6bb" &&
    !held.has(p.id) &&
    (p.content === undefined ||
      (typeof p.content === "string" && p.content.trim()))
  );
}

function aspect(text) {
  const ratios = new Set();
  for (const m of text.matchAll(/\b([1-9]\d?)\s*:\s*([1-9]\d?)\b/g)) {
    const ratio = m[1] + ":" + m[2];
    if (
      !/^(?:9:16|16:9|5:7|7:5|4:5|5:4|4:6|6:4|3:4|4:3|3:2|2:3|1:1|21:9|2:1)$/.test(
        ratio,
      )
    )
      continue;
    if (
      ratio === "1:1" &&
      !/(ratio|square|crop|frame|--ar|format|size|composition|aspect)/i.test(
        text.slice(Math.max(0, m.index - 18), m.index + 18),
      )
    )
      continue;
    ratios.add(ratio);
  }
  return ratios.size === 1 ? [...ratios][0] : null;
}

export function parseContent(raw) {
  const body = typeof raw === "string" ? raw.trim() : "";
  let text = body,
    fields = {};
  const start = body.indexOf("{"),
    end = body.lastIndexOf("}");
  if (start >= 0 && end > start) {
    try {
      fields = JSON.parse(body.slice(start, end + 1));
      const recipe = fields.recreation_prompt || fields.prompt;
      if (typeof recipe === "string" && recipe.trim()) {
        text = [body.slice(0, start), recipe, body.slice(end + 1)]
          .map((s) => s.trim())
          .filter(Boolean)
          .join("\n");
      }
      // Keep nested instructions intact rather than rendering objects as React children.
    } catch {
      // Preserve non-JSON prompts containing braces verbatim.
    }
  }
  const field = (x) => (typeof x === "string" ? x.trim() : null);
  const prompt = text.replace(/\*{2}/g, "").trim();
  return {
    prompt,
    aspectRatio: aspect(prompt) || aspect(field(fields.aspect_ratio) || ""),
    reference:
      /\b(?:uploaded|upload|provided (?:photo|image)|reference (?:image|photo|face)|my (?:image|photo))\b/i.test(
        prompt,
      ),
    camera: field(fields.camera),
    lighting: field(fields.lighting),
    colorGrade: field(fields.color_grade),
    negativePrompt: field(fields.negative_prompt),
  };
}
