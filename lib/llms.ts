import { fleetPrices } from "./fleet";
import { SITE_URL } from "./site";
import { blogPosts } from "@/content/blog/posts";
import { loadPage } from "./content";

const strip = (html: string) =>
  html
    .replace(/<li>/g, "- ")
    .replace(/<\/(p|li|h2|h3|tr|ul|ol|table)>/g, "\n")
    .replace(/<h2>/g, "\n## ")
    .replace(/<t[dh][^>]*>/g, " | ")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\n{3,}/g, "\n\n")
    .trim();

export function llmsSummary() {
  const cars = fleetPrices.map((c) => `- [${c.name}](${SITE_URL}${c.href}): ${c.type}, ${c.seats} seats, from RM${c.price} per day`).join("\n");
  const guides = blogPosts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.summary}`).join("\n");
  return `# Ventura Car Rental

> Ventura Car Rental is a self-drive car rental company in Kuala Lumpur, Malaysia, operated by Orbique Global Sdn. Bhd. (SSM 1648007-D). It rents Perodua, Toyota and Honda cars by the day, week and month from RM120 per day, with delivery across Klang Valley and to KLIA/klia2 airport. Bookings are made on WhatsApp at +60 17-316 7403.

## Key facts
- Website: ${SITE_URL}
- WhatsApp and phone: +60 17-316 7403 (https://wa.me/60173167403); email support@venturacars.my
- Address: Residensi Tribeca, Level 6 & 7, 215 Jalan Imbi, 55100 Kuala Lumpur, Malaysia
- Areas served: Kuala Lumpur (Bukit Bintang, KLCC, city centre), Petaling Jaya, Subang Jaya, Shah Alam, Putrajaya, Sepang, KLIA and klia2 airport, Selangor. Cars can be driven anywhere in Malaysia.
- Rental types: daily, weekly and monthly self-drive rental.
- Languages: English, Malay, Chinese
- Google Business Profile: https://maps.google.com/?cid=16507718038016334412

## Cars and daily prices (MYR)
${cars}

## Fees and policies
- Delivery from the pick-up point: RM20 up to 5 km, RM40 for 5 to 20 km, RM40 plus RM1.75 per km beyond 20 km. KLIA or klia2: RM120 each way. Ventura follows the flight, so delays are not a problem.
- Refundable security deposit, paid before collection; amount depends on the car and rental length; refunded after the car is returned and inspected.
- Documents: MyKad (NRIC) or passport, and a valid driving licence; visitors need a licence accepted in Malaysia or an International Driving Permit.
- Payment: credit and debit cards, online banking, Touch 'n Go eWallet, cash (MYR).
- Insurance: basic insurance included in line with Malaysian regulations; excess applies; optional excess reduction may be available.
- 24/7 roadside assistance with replacement car where needed.
- Fuel: same-level policy; all cars use RON95.
- Tolls, parking and traffic fines during the rental are paid by the renter.
- Extensions must be requested at least 12 hours before the rental ends.
- Monthly rental: lower daily rate than daily rental; insurance, road tax and servicing included; quote on WhatsApp.

## Main pages
- [Home](${SITE_URL}/): car rental in Kuala Lumpur
- [All cars](${SITE_URL}/cars)
- [Prices and fees](${SITE_URL}/car-rental-prices)
- [Car rental at KLIA and klia2](${SITE_URL}/car-rental-klia)
- [Monthly car rental in Kuala Lumpur](${SITE_URL}/monthly-car-rental-kuala-lumpur)
- [Car rental in Petaling Jaya](${SITE_URL}/car-rental-petaling-jaya)
- [Car rental in Bukit Bintang and KLCC](${SITE_URL}/car-rental-bukit-bintang)
- [Kereta sewa Kuala Lumpur (Bahasa Melayu)](${SITE_URL}/ms)
- [吉隆坡租车 (中文)](${SITE_URL}/zh)
- [How it works](${SITE_URL}/how-it-works)
- [FAQ](${SITE_URL}/faq)
- [Reviews](${SITE_URL}/reviews)
- [Booking form](${SITE_URL}/booking-form)
- [Terms and conditions](${SITE_URL}/terms-and-conditions)
- [About us](${SITE_URL}/about-us)

## Guides
${guides}

## Optional
- [Full text of the guides and FAQ](${SITE_URL}/llms-full.txt)
`;
}

export function llmsFull() {
  const faqPage = loadPage("/faq");
  const faqs = ((faqPage?.islands.faq as { faqs?: { question: string; answer: string }[] } | undefined)?.faqs ?? [])
    .map((f) => `### ${f.question}\n${f.answer}`)
    .join("\n\n");
  const guides = blogPosts
    .map(
      (p) =>
        `# ${p.title}\nURL: ${SITE_URL}/blog/${p.slug}\nPublished: ${p.date}\n\n${p.summary}\n\n${strip(p.html)}\n\n## FAQ\n${p.faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}`,
    )
    .join("\n\n---\n\n");
  return `${llmsSummary()}\n---\n\n# Frequently asked questions\n\n${faqs}\n\n---\n\n${guides}\n`;
}
