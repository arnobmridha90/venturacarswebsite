import Link from "next/link";
import type { Landing } from "@/components/SeoLanding";

const Delivery = () => (
  <ul>
    <li>Up to 5 km from our pick-up point: RM20</li>
    <li>5 to 20 km: RM40</li>
    <li>Further than 20 km: RM40 plus RM1.75 for each extra km</li>
    <li>KLIA and klia2: RM120 each way</li>
  </ul>
);

export const klia: Landing = {
  path: "/car-rental-klia",
  breadcrumb: "Car Rental at KLIA",
  eyebrow: "KLIA & klia2",
  h1: "Car Rental at KLIA, Delivered to You",
  intro: (
    <p>
      Land at KLIA or klia2 and drive away in a clean car that is waiting for you. Ventura brings the car to the airport, hands it over at arrivals and
      collects it again when you fly out. Cars from RM120 a day, airport delivery RM120 each way.
    </p>
  ),
  sections: [
    {
      heading: "How airport delivery works",
      body: (
        <>
          <p>Booking an airport car with us takes a few WhatsApp messages:</p>
          <ol>
            <li>Send us your dates, your flight number and the car you want. We confirm the price and the car.</li>
            <li>Send a photo of your IC or passport and your driving licence, and pay the refundable deposit.</li>
            <li>When you land, our driver meets you at arrivals at KLIA or klia2. We follow your flight, so a delay is not a problem.</li>
            <li>We walk around the car with you and take hand-over photos of the body, fuel and mileage. Then you drive off.</li>
          </ol>
        </>
      ),
    },
    {
      heading: "Airport delivery and return fee",
      body: (
        <p>
          Delivery to KLIA or klia2 is RM120, and collection at the airport is RM120. You can also pick up in the city and return at the airport, or the other
          way round, and pay only for the airport leg.
        </p>
      ),
    },
    {
      heading: "Which car for an airport trip",
      body: (
        <ul>
          <li>
            One or two travellers with cabin bags: <Link href="/cars/perodua-myvi">Perodua Myvi</Link> or <Link href="/cars/perodua-bezza">Perodua Bezza</Link>,
            both from RM120 a day and easy on petrol.
          </li>
          <li>
            Business trips and more boot space: <Link href="/cars/honda-city-1-5l-rs">Honda City 1.5L RS</Link> or{" "}
            <Link href="/cars/toyota-vios-g-spec">Toyota Vios</Link>.
          </li>
          <li>
            Families with big suitcases: the 7-seat <Link href="/cars/perodua-alza">Perodua Alza</Link> or{" "}
            <Link href="/cars/perodua-aruz">Perodua Aruz</Link>.
          </li>
        </ul>
      ),
    },
    {
      heading: "What to bring",
      body: (
        <p>
          Your passport (or Malaysian IC) and your driving licence. Visitors whose licence is not in English should also bring an International Driving
          Permit. A refundable deposit is held during the rental and returned after the car is checked.
        </p>
      ),
    },
    {
      heading: "Returning the car at the airport",
      body: (
        <p>
          Tell us your flight time and leave a little time for the return check before you go to check-in. We look over the car together, compare it with
          the hand-over photos, and you are on your way.
        </p>
      ),
    },
  ],
  faqs: [
    { question: "Do you deliver to klia2 as well as KLIA?", answer: "Yes. We deliver to and collect from both KLIA (Terminal 1) and klia2 (Terminal 2). The fee is RM120 each way." },
    { question: "Can I pick up in KL and return the car at KLIA?", answer: "Yes. You can mix city and airport hand-overs. You only pay the RM120 airport fee for the leg that is at the airport." },
    { question: "What if my flight is late?", answer: "Send us your flight number when you book. We follow the arrival time and our driver waits for you." },
    { question: "Can tourists rent a car from you?", answer: "Yes. Bring your passport and your driving licence. If your licence is not in English, bring an International Driving Permit too." },
    { question: "Is there a deposit?", answer: "Yes, a refundable deposit is paid before hand-over and returned after the car is checked at the end of the rental." },
  ],
};

export const monthly: Landing = {
  path: "/monthly-car-rental-kuala-lumpur",
  breadcrumb: "Monthly Car Rental",
  eyebrow: "Long-term rental",
  h1: "Monthly Car Rental in Kuala Lumpur",
  intro: (
    <p>
      Need a car for a month or longer? Rent a Myvi, Bezza, City, Vios, Alza or Aruz by the month in Kuala Lumpur and Petaling Jaya. Servicing and roadside
      help are included and we deliver the car to your door. Ask us on WhatsApp for a monthly quote.
    </p>
  ),
  sections: [
    {
      heading: "Who a monthly rental suits",
      body: (
        <ul>
          <li>You have started a new job and need a car before you buy one.</li>
          <li>Your own car is in the workshop, or you are waiting for a new car to arrive.</li>
          <li>Students, expats and project staff in KL for a few months.</li>
          <li>Families with visitors staying for a longer holiday.</li>
        </ul>
      ),
    },
    {
      heading: "What is included",
      body: (
        <p>
          Every rental includes 24/7 roadside help. We take care of servicing, so you do not pay for maintenance. You drive, fill up the petrol and pay your
          own tolls and parking. The rent does not include insurance and does not automatically cover damage.
        </p>
      ),
    },
    {
      heading: "Weekly or monthly?",
      body: (
        <p>
          Daily prices start at RM120. For a full month we work out a monthly price for the car and dates you need, which costs less per day than renting
          day by day. If you are not sure how long you need the car, start with one month and extend month to month.
        </p>
      ),
    },
    {
      heading: "How to get a monthly quote",
      body: (
        <p>
          Send us your start date, how many months, the car you like and your area on WhatsApp. We reply with the monthly price, the deposit and the
          delivery fee. You can also fill in the <Link href="/booking-form">booking form</Link>.
        </p>
      ),
    },
    {
      heading: "Documents",
      body: (
        <p>
          Malaysians need an IC and a driving licence. Visitors need a passport and a driving licence (with an International Driving Permit if the licence
          is not in English). A refundable deposit is held during the rental.
        </p>
      ),
    },
  ],
  faqs: [
    { question: "Is a monthly rental cheaper per day?", answer: "Yes. A monthly price works out lower per day than renting the same car day by day. Ask us on WhatsApp for the exact monthly price for your car and dates." },
    { question: "Can I extend month to month?", answer: "Yes. Tell us before your month ends and we extend the rental if the car is free." },
    { question: "Who services the car?", answer: "We do. Servicing and maintenance are on us. If the car needs a service during your rental we arrange it with you." },
    { question: "Can I swap cars during the rental?", answer: "Usually yes, if another car is free. Message us and we will arrange the swap." },
  ],
};

export const pj: Landing = {
  path: "/car-rental-petaling-jaya",
  breadcrumb: "Car Rental Petaling Jaya",
  eyebrow: "Petaling Jaya",
  h1: "Car Rental in Petaling Jaya",
  intro: (
    <p>
      Self-drive car rental in Petaling Jaya from RM120 a day. We deliver to your home, office or hotel in SS2, Damansara, Section 13, Kelana Jaya and the
      rest of PJ, and collect the car when you are done.
    </p>
  ),
  sections: [
    {
      heading: "Delivery across PJ",
      body: (
        <>
          <p>
            We deliver to SS2, Section 13, 14 and 17, Damansara Utama, Kelana Jaya, Bandar Utama, Subang and nearby areas. The delivery fee depends on the
            distance from our pick-up point:
          </p>
          <Delivery />
        </>
      ),
    },
    {
      heading: "Popular cars in PJ",
      body: (
        <p>
          The <Link href="/cars/perodua-myvi">Perodua Myvi</Link> and <Link href="/cars/perodua-bezza">Perodua Bezza</Link> (from RM120 a day) are easy to
          park in busy PJ streets. For more comfort, try the <Link href="/cars/honda-city-1-5l-rs">Honda City 1.5L RS</Link> or the{" "}
          <Link href="/cars/toyota-vios-g-spec-hev">Toyota Vios hybrid</Link>. For families, the 7-seat <Link href="/cars/perodua-alza">Alza</Link>.
        </p>
      ),
    },
    {
      heading: "How booking works",
      body: (
        <ol>
          <li>Send your dates, address and the car you want on WhatsApp, or use the <Link href="/booking-form">booking form</Link>.</li>
          <li>Send your IC or passport and driving licence, and pay the refundable deposit.</li>
          <li>We deliver the car, take hand-over photos with you, and you drive off.</li>
        </ol>
      ),
    },
  ],
  faqs: [
    { question: "How much is delivery in Petaling Jaya?", answer: "RM20 up to 5 km from our pick-up point, RM40 from 5 to 20 km, and RM40 plus RM1.75 per extra km beyond 20 km." },
    { question: "Can I return the car at a different place?", answer: "Yes. Tell us where you want to return it and we work out the collection fee the same way." },
    { question: "What do I need to rent?", answer: "An IC or passport, a valid driving licence and a refundable deposit." },
  ],
};

export const bukitBintang: Landing = {
  path: "/car-rental-bukit-bintang",
  breadcrumb: "Car Rental Bukit Bintang",
  eyebrow: "Bukit Bintang & KLCC",
  h1: "Car Rental in Bukit Bintang and KLCC",
  intro: (
    <p>
      Staying in Bukit Bintang, KLCC or Jalan Imbi? We deliver your rental car to your hotel or condo lobby, from RM120 a day. Tourists are welcome with a
      passport and driving licence.
    </p>
  ),
  sections: [
    {
      heading: "Delivery to hotels and condos",
      body: (
        <>
          <p>We bring the car to hotels and condos around Pavilion, TRX, KLCC and Jalan Imbi, and collect it from the same place. Delivery fees:</p>
          <Delivery />
        </>
      ),
    },
    {
      heading: "Tourists: what you need",
      body: (
        <p>
          Bring your passport and your driving licence. If your licence is not in English, bring an International Driving Permit too. A refundable deposit
          is held during the rental. Card, online banking, Touch &apos;n Go and cash are accepted.
        </p>
      ),
    },
    {
      heading: "Day trips from the city",
      body: (
        <ul>
          <li>Genting Highlands: about an hour up the hill, cooler air and the theme park.</li>
          <li>Melaka: old town, river walk and food, about two hours south.</li>
          <li>Port Dickson: beaches about 90 minutes away.</li>
          <li>Cameron Highlands: tea farms and strawberries, a longer drive best done over two days.</li>
        </ul>
      ),
    },
    {
      heading: "Parking in the city centre",
      body: (
        <p>
          Most malls and hotels in Bukit Bintang and KLCC have paid parking. Street parking is paid by app. Keep a Touch &apos;n Go card or e-wallet ready
          for tolls and parking. A small car like the <Link href="/cars/perodua-myvi">Myvi</Link> or <Link href="/cars/perodua-bezza">Bezza</Link> makes
          city parking much easier.
        </p>
      ),
    },
  ],
  faqs: [
    { question: "Can you deliver to my hotel lobby?", answer: "Yes. Send us the hotel or condo name and your arrival time and we meet you there." },
    { question: "Do tourists need an International Driving Permit?", answer: "If your driving licence is not in English, bring an International Driving Permit together with your licence and passport." },
    { question: "How do I pay for tolls?", answer: "Malaysian highways use Touch 'n Go. Keep a Touch 'n Go card or e-wallet with credit for tolls and parking." },
  ],
};

export const prices: Landing = {
  path: "/car-rental-prices",
  breadcrumb: "Prices and Fees",
  eyebrow: "Prices 2026",
  h1: "Car Rental Prices in Kuala Lumpur",
  intro: (
    <p>
      Ventura rents self-drive cars in Kuala Lumpur and Klang Valley from <strong>RM120 a day</strong>. Perodua Myvi and Bezza RM120, Honda City 1.5L RS
      RM150, Toyota Vios RM160, Toyota Vios hybrid and Perodua Alza RM200, Perodua Aruz RM220. Delivery from RM20, KLIA airport RM120. No hidden charges.
    </p>
  ),
  sections: [
    {
      heading: "What the daily price includes",
      body: (
        <ul>
          <li>The car, cleaned and checked before every rental.</li>
          <li>24/7 roadside assistance on +60 17-316 7403, with a replacement car where needed at no extra charge.</li>
          <li>Driving anywhere in Malaysia.</li>
          <li>Not included: insurance. The rent does not automatically cover damage.</li>
        </ul>
      ),
    },
    {
      heading: "Delivery and collection fees",
      body: (
        <>
          <p>Pick up the car from us, or we bring it to your home, hotel or office and collect it at the end:</p>
          <Delivery />
        </>
      ),
    },
    {
      heading: "Deposit",
      body: (
        <p>
          A refundable security deposit is paid before collection. The amount depends on the car and how long you rent, and we tell you with your quote. It
          is refunded after the car is returned and inspected. See <Link href="/blog/car-rental-deposit-malaysia-how-it-works">how the deposit works</Link>.
        </p>
      ),
    },
    {
      heading: "Weekly and monthly rental",
      body: (
        <p>
          Longer rentals cost less per day. Monthly prices depend on the car and the dates, so ask us for a quote on WhatsApp. See{" "}
          <Link href="/monthly-car-rental-kuala-lumpur">monthly car rental in Kuala Lumpur</Link>.
        </p>
      ),
    },
    {
      heading: "What you pay during the rental",
      body: (
        <ul>
          <li>Fuel: return the car with the same fuel level you received (all cars use RON95).</li>
          <li>Tolls and parking (tolls are cashless: Touch &apos;n Go, RFID or card).</li>
          <li>Any traffic fines or summonses during the rental.</li>
        </ul>
      ),
    },
    {
      heading: "Documents and payment",
      body: (
        <p>
          Bring an IC (MyKad) or passport and a valid driving licence; visitors need a licence accepted in Malaysia or an International Driving Permit. We
          accept credit and debit cards, online banking, Touch &apos;n Go eWallet and cash in ringgit.
        </p>
      ),
    },
  ],
  faqs: [
    { question: "How much does it cost to rent a car in Kuala Lumpur?", answer: "At Ventura, from RM120 a day for a Perodua Myvi or Bezza, RM150 for a Honda City 1.5L RS, RM160 for a Toyota Vios, RM200 for a Toyota Vios hybrid or Perodua Alza and RM220 for a Perodua Aruz." },
    { question: "How much is car delivery to KLIA?", answer: "RM120 each way to KLIA or klia2." },
    { question: "How much is delivery within Kuala Lumpur?", answer: "RM20 up to 5 km from the pick-up point, RM40 for 5 to 20 km, and RM40 plus RM1.75 per extra km beyond 20 km." },
    { question: "Is there a deposit?", answer: "Yes, a refundable security deposit that depends on the car and rental length. It is returned after the car is inspected." },
    { question: "Are there hidden charges?", answer: "No. Any extra cost, such as delivery, is told to you before you confirm." },
  ],
};
