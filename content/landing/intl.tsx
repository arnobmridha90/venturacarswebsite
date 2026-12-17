import Link from "next/link";
import type { Landing } from "@/components/SeoLanding";

export const ms: Landing = {
  path: "/ms",
  lang: "ms-MY",
  breadcrumb: "Kereta Sewa Kuala Lumpur",
  eyebrow: "Bahasa Melayu",
  h1: "Kereta Sewa Kuala Lumpur",
  intro: (
    <p>
      Sewa kereta di Kuala Lumpur dan Petaling Jaya dari RM120 sehari. Kereta bersih, harga jelas tanpa caj tersembunyi, insurans asas termasuk dan kami
      hantar kereta terus ke rumah, pejabat atau hotel anda. Tempah dengan mudah melalui WhatsApp.
    </p>
  ),
  sections: [
    {
      heading: "Kenapa pilih Ventura",
      body: (
        <ul>
          <li>Kereta bersih dan diselenggara dengan baik.</li>
          <li>Harga jelas sejak awal, tiada caj tersembunyi.</li>
          <li>Hantar ke pintu rumah di KL, PJ dan sekitarnya, serta ke KLIA.</li>
          <li>Bantuan tepi jalan 24 jam sepanjang tempoh sewaan.</li>
        </ul>
      ),
    },
    {
      heading: "Dokumen yang diperlukan",
      body: (
        <p>
          Rakyat Malaysia perlukan kad pengenalan (IC) dan lesen memandu yang sah. Pelancong perlukan pasport dan lesen memandu (bersama Permit Memandu
          Antarabangsa jika lesen bukan dalam bahasa Inggeris).
        </p>
      ),
    },
    {
      heading: "Deposit dikembalikan",
      body: (
        <p>
          Deposit dibayar sebelum serahan kereta dan dikembalikan selepas kereta diperiksa semasa pemulangan. Bayaran boleh dibuat dengan kad, perbankan
          dalam talian, Touch &apos;n Go atau tunai.
        </p>
      ),
    },
    {
      heading: "Caj penghantaran",
      body: (
        <ul>
          <li>Sehingga 5 km dari titik ambil kami: RM20</li>
          <li>5 hingga 20 km: RM40</li>
          <li>Lebih 20 km: RM40 tambah RM1.75 setiap km</li>
          <li>KLIA dan klia2: RM120 sehala</li>
        </ul>
      ),
    },
    {
      heading: "Cara menempah",
      body: (
        <ol>
          <li>Hantar tarikh, lokasi dan kereta pilihan anda di WhatsApp, atau isi <Link href="/booking-form">borang tempahan</Link>.</li>
          <li>Hantar gambar IC atau pasport dan lesen memandu, kemudian bayar deposit.</li>
          <li>Ambil kereta atau kami hantar kepada anda. Kami ambil gambar keadaan kereta bersama anda sebelum anda memandu.</li>
        </ol>
      ),
    },
  ],
  faqs: [
    { question: "Apa dokumen yang diperlukan untuk sewa kereta?", answer: "Kad pengenalan atau pasport, dan lesen memandu yang sah. Pelancong dengan lesen bukan bahasa Inggeris perlu membawa Permit Memandu Antarabangsa." },
    { question: "Berapa deposit?", answer: "Jumlah deposit bergantung pada kereta dan tempoh sewaan. Deposit dikembalikan selepas kereta diperiksa semasa pemulangan. Tanya kami di WhatsApp untuk jumlah tepat." },
    { question: "Boleh hantar kereta ke KLIA?", answer: "Boleh. Caj penghantaran ke KLIA atau klia2 ialah RM120 sehala." },
    { question: "Ada sewa bulanan?", answer: "Ada. Hantar tarikh mula dan tempoh di WhatsApp dan kami berikan sebut harga bulanan." },
  ],
  labels: {
    home: "Utama",
    carsHeading: "Senarai kereta dan harga sehari",
    car: "Kereta",
    seats: "Tempat duduk",
    perDay: "Dari / sehari",
    whatsapp: "Tempah di WhatsApp",
    form: "Isi borang tempahan",
    faqEyebrow: "Soalan Lazim",
    faqHeading: "Soalan yang kerap ditanya",
    ctaText: "Beritahu kami tarikh dan lokasi anda. Kami balas di WhatsApp dengan harga dan kereta yang ada.",
  },
};

export const zh: Landing = {
  path: "/zh",
  lang: "zh-MY",
  breadcrumb: "吉隆坡租车",
  eyebrow: "中文",
  h1: "吉隆坡自驾租车",
  intro: (
    <p>
      在吉隆坡和八打灵再也自驾租车，每天RM120起。车辆干净，价格透明，含基本保险，可送车到您的家、办公室、酒店或机场。通过WhatsApp即可轻松预订。
    </p>
  ),
  sections: [
    {
      heading: "所需证件",
      body: (
        <p>
          马来西亚公民：身份证（IC）和有效驾照。外国游客：护照和驾照；如驾照不是英文，请同时携带国际驾照（IDP）。
        </p>
      ),
    },
    {
      heading: "押金退还",
      body: <p>取车前需支付押金，还车并检查车辆后退还。可使用信用卡、网上银行、Touch &apos;n Go或现金付款。</p>,
    },
    {
      heading: "送车上门与机场送车",
      body: (
        <ul>
          <li>距离取车点5公里内：RM20</li>
          <li>5至20公里：RM40</li>
          <li>超过20公里：RM40，另加每公里RM1.75</li>
          <li>KLIA及klia2机场：单程RM120</li>
        </ul>
      ),
    },
    {
      heading: "预订步骤",
      body: (
        <ol>
          <li>通过WhatsApp告诉我们日期、地点和想要的车型，或填写<Link href="/booking-form">预订表格</Link>。</li>
          <li>发送身份证或护照及驾照照片，并支付押金。</li>
          <li>自行取车或由我们送车。交车前我们会和您一起拍照记录车况，然后您就可以出发了。</li>
        </ol>
      ),
    },
  ],
  faqs: [
    { question: "租车需要什么证件？", answer: "身份证或护照，以及有效驾照。外国游客如驾照不是英文，需要携带国际驾照。" },
    { question: "押金多少？", answer: "押金金额视车型和租期而定，还车检查后退还。请通过WhatsApp询问具体金额。" },
    { question: "可以送车到机场吗？", answer: "可以。送车到KLIA或klia2单程收费RM120。" },
    { question: "有月租吗？", answer: "有。请通过WhatsApp告诉我们开始日期和租期，我们会提供月租报价。" },
  ],
  labels: {
    home: "首页",
    carsHeading: "车型与日租价格",
    car: "车型",
    seats: "座位",
    perDay: "每天起价",
    whatsapp: "WhatsApp预订",
    form: "填写预订表格",
    faqEyebrow: "常见问题",
    faqHeading: "常见问题",
    ctaText: "告诉我们您的日期和地点，我们会在WhatsApp回复价格和可租车辆。",
  },
};
