import Html from "@/components/Html";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import BookingBar from "@/components/BookingBar";
import Fleet from "@/components/Fleet";
import WhyChoose from "@/components/WhyChoose";
import HappyCustomers from "@/components/HappyCustomers";
import HomeAreas from "@/components/HomeAreas";
import { loadPage } from "@/lib/content";
import { liveMetadata } from "@/lib/liveMeta";

const page = loadPage("/")!;
const hrefs = (loadPage("/cars")!.islands.carsGrid as { hrefs: string[] }).hrefs;

export const metadata = {
  ...liveMetadata(page),
  alternates: {
    canonical: "https://www.venturacars.my",
    languages: { "en-MY": "https://www.venturacars.my", "ms-MY": "https://www.venturacars.my/ms", "zh-MY": "https://www.venturacars.my/zh", "x-default": "https://www.venturacars.my" },
  },
};

export default function Home() {
  const main = page.main.replace(/<\/main>\s*$/, '<div data-island="__footer"></div></main>');
  return (
    <>
      {page.jsonld.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <Html html={page.hero!} islands={{ bookingBar: <BookingBar /> }} />
      <Html
        html={main}
        islands={{
          fleet: <Fleet hrefs={hrefs} />,
          whyChoose: <WhyChoose />,
          happyCustomers: (
            <>
              <HappyCustomers />
              <HomeAreas />
            </>
          ),
          __footer: <Footer />,
        }}
      />
    </>
  );
}
