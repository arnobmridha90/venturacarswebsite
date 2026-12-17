import SeoLanding from "@/components/SeoLanding";
import { bukitBintang } from "@/content/landing/en";
import { buildMeta } from "@/lib/meta";

export const metadata = buildMeta({
  title: "Car Rental Bukit Bintang & KLCC | Hotel Delivery | Ventura",
  description: "Rent a car in Bukit Bintang, KLCC and Jalan Imbi with delivery to your hotel or condo. From RM120/day. Tourists welcome with passport.",
  path: bukitBintang.path,
});

export default function Page() {
  return <SeoLanding page={bukitBintang} />;
}
