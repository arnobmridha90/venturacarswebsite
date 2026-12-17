import SeoLanding from "@/components/SeoLanding";
import { pj } from "@/content/landing/en";
import { buildMeta } from "@/lib/meta";

export const metadata = buildMeta({
  title: "Car Rental Petaling Jaya | Delivery Across PJ | Ventura",
  description: "Self-drive car rental in Petaling Jaya from RM120/day. Doorstep delivery to SS2, Damansara, Section 13, Kelana Jaya and more. Book on WhatsApp.",
  path: pj.path,
});

export default function Page() {
  return <SeoLanding page={pj} />;
}
