import SeoLanding from "@/components/SeoLanding";
import { klia } from "@/content/landing/en";
import { buildMeta } from "@/lib/meta";

export const metadata = buildMeta({
  title: "Car Rental KLIA & klia2 | Delivered to the Airport | Ventura",
  description: "Rent a car at KLIA with delivery to arrivals. Myvi, Bezza, Vios, Alza and more from RM120/day. Airport delivery RM120. Book on WhatsApp.",
  path: klia.path,
});

export default function Page() {
  return <SeoLanding page={klia} />;
}
