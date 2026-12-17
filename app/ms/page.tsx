import SeoLanding from "@/components/SeoLanding";
import { ms } from "@/content/landing/intl";
import { buildMeta } from "@/lib/meta";

export const metadata = buildMeta({
  title: "Kereta Sewa Kuala Lumpur dari RM120 Sehari | Ventura",
  description: "Sewa kereta di Kuala Lumpur dan PJ: Myvi, Bezza, Vios, City, Alza, Aruz. Hantar ke rumah, harga jelas, insurans termasuk. Tempah di WhatsApp.",
  path: ms.path,
  locale: "ms_MY",
  languages: { "en-MY": "/", "ms-MY": "/ms", "zh-MY": "/zh", "x-default": "/" },
});

export default function Page() {
  return <SeoLanding page={ms} />;
}
