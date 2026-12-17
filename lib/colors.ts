export function formatColorName(s: string) {
  return s.trim().split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");
}
export function colorGroupKey(s: string) {
  return s.trim().toLowerCase().replace(/metal+ic/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}
export function colorSlug(s: string) {
  return s.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
const SWATCHES = [
  { pattern: /black/i, hex: "#1c1c1e" },
  { pattern: /white|ivory/i, hex: "#f2f2f2" },
  { pattern: /silver/i, hex: "#c7c9cc" },
  { pattern: /red|garnet|ignite|lava/i, hex: "#c0392b" },
  { pattern: /blue|ocean/i, hex: "#3b82f6" },
  { pattern: /grey|gray/i, hex: "#8a8d91" },
];
export function getColorSwatchHex(s: string) {
  return SWATCHES.find((x) => x.pattern.test(s))?.hex ?? "#6b7280";
}
export function matchColorName(list: string[], wanted: string) {
  const key = colorGroupKey(wanted);
  if (!key) return undefined;
  const exact = list.find((c) => colorGroupKey(c) === key);
  if (exact) return exact;
  const words = key.split(" ").filter(Boolean);
  const partial = list.find((c) => {
    const w = colorGroupKey(c).split(" ").filter(Boolean);
    return words.every((x) => w.includes(x)) || w.every((x) => words.includes(x));
  });
  if (partial) return partial;
  const hex = getColorSwatchHex(wanted);
  return list.find((c) => getColorSwatchHex(c) === hex);
}
