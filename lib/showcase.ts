import { colorGroupKey, formatColorName } from "./colors";

export type ShowcaseCar = {
  image: string;
  manufacturer: string;
  model: string;
  displayModel?: string;
  year: number;
  color: string;
  seats: number;
  transmission: string;
  fuel: string;
  type: string;
  units?: number;
};

/** The studio photos shown on the home page carousel and the /cars page (same order as the old site). */
export const studioShowcaseCars: ShowcaseCar[] = [
  { image: "/images/fleet-showcase/honda-city-rs-2025-ignite-red-metallic.png", manufacturer: "Honda", model: "City RS", year: 2025, color: "Ignite Red Metallic", seats: 5, transmission: "Auto", fuel: "Petrol", type: "Sedan" },
  { image: "/images/fleet-showcase/honda-city-rs-2025-meteoroid-grey-metallic.png", manufacturer: "Honda", model: "City RS", year: 2025, color: "Meteoroid Grey Metallic", seats: 5, transmission: "Auto", fuel: "Petrol", type: "Sedan", units: 2 },
  { image: "/images/fleet-showcase/toyota-vios-g-spec-2025-attitude-black.png", manufacturer: "Toyota", model: "Vios G Spec", year: 2025, color: "Attitude Black", seats: 5, transmission: "Auto", fuel: "Petrol", type: "Sedan" },
  { image: "/images/fleet-showcase/toyota-vios-g-spec-2024-silver-metallic.png", manufacturer: "Toyota", model: "Vios G Spec", year: 2024, color: "Silver Metallic", seats: 5, transmission: "Auto", fuel: "Petrol", type: "Sedan" },
  { image: "/images/fleet-showcase/toyota-vios-hev-g-spec-2026-celestite-grey-metallic.png", manufacturer: "Toyota", model: "Vios G Spec HEV", displayModel: "Vios G Spec (HEV)", year: 2026, color: "Celestite Grey Metallic", seats: 5, transmission: "Auto", fuel: "Hybrid", type: "Sedan" },
  { image: "/images/fleet-showcase/toyota-vios-g-spec-2025-attitude-black.png", manufacturer: "Toyota", model: "Vios G Spec HEV", displayModel: "Vios G Spec (HEV)", year: 2026, color: "Attitude Black", seats: 5, transmission: "Auto", fuel: "Hybrid", type: "Sedan" },
  { image: "/images/fleet-showcase/perodua-alza-2025-garnet-red.png", manufacturer: "Perodua", model: "Alza", year: 2024, color: "Garnet Red", seats: 7, transmission: "Auto", fuel: "Petrol", type: "MPV" },
  { image: "/images/fleet-showcase/perodua-aruz-2026-black-v2.png", manufacturer: "Perodua", model: "Aruz 1.5l 2026 Advance", displayModel: "Aruz", year: 2026, color: "Black", seats: 7, transmission: "Auto", fuel: "Petrol", type: "MPV" },
  { image: "/images/fleet-showcase/perodua-bezza-2025-ivory-white.png", manufacturer: "Perodua", model: "Bezza", year: 2025, color: "Ivory White", seats: 5, transmission: "Auto", fuel: "Petrol", type: "Sedan" },
  { image: "/images/fleet-showcase/perodua-bezza-2025-ocean-blue.png", manufacturer: "Perodua", model: "Bezza", year: 2025, color: "Ocean Blue", seats: 5, transmission: "Auto", fuel: "Petrol", type: "Sedan" },
  { image: "/images/fleet-showcase/perodua-bezza-2026-garnet-red.png", manufacturer: "Perodua", model: "Bezza", year: 2026, color: "Garnet Red", seats: 5, transmission: "Auto", fuel: "Petrol", type: "Sedan" },
  { image: "/images/fleet-showcase/perodua-bezza-2026-granite-grey.png", manufacturer: "Perodua", model: "Bezza", year: 2026, color: "Granite Grey", seats: 5, transmission: "Auto", fuel: "Petrol", type: "Sedan" },
  { image: "/images/fleet-showcase/perodua-myvi-2026-granite-grey.png", manufacturer: "Perodua", model: "Myvi", year: 2026, color: "Granite Grey", seats: 5, transmission: "Auto", fuel: "Petrol", type: "Hatchback", units: 2 },
  { image: "/images/fleet-showcase/perodua-myvi-2026-lava-red.png", manufacturer: "Perodua", model: "Myvi", year: 2026, color: "Lava Red", seats: 5, transmission: "Auto", fuel: "Petrol", type: "Hatchback" },
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

function showcaseFor(name: string) {
  const n = norm(name);
  return studioShowcaseCars.filter((c) => norm(`${c.manufacturer} ${c.model}`) === n);
}
function findColor(list: ShowcaseCar[], color?: string) {
  if (!color) return undefined;
  const key = colorGroupKey(color);
  const exact = list.find((c) => colorGroupKey(c.color) === key);
  if (exact) return exact;
  const words = key.split(" ").filter(Boolean);
  return list.find((c) => {
    const w = norm(c.color).split(" ");
    return words.length > 0 && words.every((x) => w.includes(x));
  });
}
export function resolveShowcaseImage(name: string, color?: string) {
  const list = showcaseFor(name);
  if (list.length === 0) return null;
  return (findColor(list, color) ?? list[0]).image;
}
export function resolveShowcaseColorName(name: string, color: string) {
  const hit = findColor(showcaseFor(name), color);
  return hit ? hit.color : formatColorName(color);
}

const PRICES: Record<string, number> = {
  "honda city rs": 160,
  "toyota vios g spec": 160,
  "toyota vios g spec hev": 200,
  "perodua alza": 200,
  "perodua bezza": 120,
  "perodua myvi": 120,
  "perodua aruz 1.5l 2026 advance": 220,
};
const TYPE_PRICES: Record<string, number> = { sedan: 150, mpv: 210, hatchback: 110, suv: 230 };
export function showcasePrice(car: ShowcaseCar) {
  const key = `${car.manufacturer} ${car.model}`.toLowerCase().trim();
  return PRICES[key] ?? TYPE_PRICES[car.type.toLowerCase().trim()] ?? 150;
}
