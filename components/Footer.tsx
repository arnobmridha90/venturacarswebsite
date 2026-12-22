import Html from "./Html";
import CookieSettingsButton from "./CookieSettingsButton";
import { footerHtml } from "@/lib/content";

export default function Footer() {
  return <Html html={footerHtml()} islands={{ cookieSettings: <CookieSettingsButton className="hover:text-white active:text-white transition-colors" /> }} />;
}
