// API timestamps are UTC, sometimes without an explicit timezone.
function timestamp(value) {
  return Date.parse(/(Z|[+-]\d\d:\d\d)$/i.test(value) ? value : value + "Z");
}

export function latestPerCategory(records) {
  const newest = new Map();
  for (const item of records) {
    const { category, categoryName, id, image, title, slug, createdAt } = item;
    const time = timestamp(createdAt);
    if (!category || !slug || !image || !title || !Number.isFinite(time))
      continue;
    const previous = newest.get(category);
    if (
      previous &&
      (previous.time > time || (previous.time === time && previous.id >= id))
    )
      continue;
    newest.set(category, {
      id,
      category,
      categoryName,
      title,
      slug,
      image,
      time,
    });
  }
  return [...newest.values()].sort(
    (a, b) => b.time - a.time || b.id.localeCompare(a.id),
  );
}
