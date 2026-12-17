import SeoLanding from "@/components/SeoLanding";
import { zh } from "@/content/landing/intl";
import { buildMeta } from "@/lib/meta";

export const metadata = buildMeta({
  title: "吉隆坡租车 每天RM120起 | 送车上门 | Ventura",
  description: "吉隆坡及八打灵再也自驾租车：Myvi、Bezza、Vios、City、Alza、Aruz。价格透明，含保险，可送车到家或机场。WhatsApp预订。",
  path: zh.path,
  locale: "zh_MY",
  languages: { "en-MY": "/", "ms-MY": "/ms", "zh-MY": "/zh", "x-default": "/" },
});

export default function Page() {
  return <SeoLanding page={zh} />;
}
