import SeoLanding from "@/components/SeoLanding";
import { prices } from "@/content/landing/en";
import { buildMeta } from "@/lib/meta";

export const metadata = buildMeta({
  title: "Car Rental Prices Kuala Lumpur 2026 | From RM120/day | Ventura",
  description: "Car rental prices in KL: Myvi & Bezza RM120, City RM150, Vios RM160, Alza RM200, Aruz RM220 per day. Delivery from RM20, KLIA RM120. Deposit refundable.",
  path: prices.path,
});

export default function Page() {
  return <SeoLanding page={prices} />;
}
