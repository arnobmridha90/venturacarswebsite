import SeoLanding from "@/components/SeoLanding";
import { monthly } from "@/content/landing/en";
import { buildMeta } from "@/lib/meta";

export const metadata = buildMeta({
  title: "Monthly Car Rental Kuala Lumpur | Long-Term Rental | Ventura",
  description: "Monthly car rental in KL and PJ: Myvi, Bezza, City, Vios, Alza, Aruz. Servicing included, doorstep delivery. Ask for a monthly quote on WhatsApp.",
  path: monthly.path,
});

export default function Page() {
  return <SeoLanding page={monthly} />;
}
