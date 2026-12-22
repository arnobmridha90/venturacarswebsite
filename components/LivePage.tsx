import type { ReactNode } from "react";
import Html from "./Html";
import Footer from "./Footer";
import CookieSettingsButton from "./CookieSettingsButton";
import JsonLd from "./JsonLd";
import CarsGrid from "./CarsGrid";
import CarDetail, { type CarDetailProps } from "./CarDetail";
import BookingForm from "./BookingForm";
import Faq, { type FaqItem } from "./Faq";
import ReviewPhotos, { type ReviewPhoto } from "./ReviewPhotos";
import type { LivePage as Page } from "@/lib/content";

/** A page copied from the old site: saved HTML with live components in place of the interactive parts. */
export default function LivePage({ page, before, after }: { page: Page; before?: ReactNode; after?: ReactNode }) {
  const i = page.islands;
  const islands: Record<string, ReactNode> = {
    carsGrid: i.carsGrid ? <CarsGrid hrefs={(i.carsGrid as { hrefs: string[] }).hrefs} /> : null,
    carDetail: i.carDetail ? <CarDetail {...(i.carDetail as unknown as CarDetailProps)} /> : null,
    bookingForm: <BookingForm />,
    cookieSettings: <CookieSettingsButton className="legal-link" />,
    faq: i.faq ? <Faq faqs={(i.faq as { faqs: FaqItem[] }).faqs} /> : null,
    reviewPhotos: i.reviewPhotos ? <ReviewPhotos reviews={(i.reviewPhotos as { reviews: ReviewPhoto[] }).reviews} /> : null,
  };
  // Footer sits inside <main> on the old site; keep that.
  const main = page.main.replace(/<\/main>\s*$/, '<div data-island="__after"></div><div data-island="__footer"></div></main>');
  return (
    <>
      {page.jsonld.map((d, n) => (
        <JsonLd key={n} data={d} />
      ))}
      {before}
      <Html html={main} islands={{ ...islands, __after: after ?? null, __footer: <Footer /> }} />
    </>
  );
}
