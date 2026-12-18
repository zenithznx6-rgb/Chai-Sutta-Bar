export const BRAND = {
  name: "Chai Sutta Bar",
  city: "Keonjhar",
  instagram: "https://www.instagram.com/chaisuttabar_keonjhar/",
  instagramHandle: "@chaisuttabar_keonjhar",
  whatsapp: "https://wa.me/916262300031?text=Namaste%2C%20ek%20kulhad%20masala%20chai%20chahiye",
  phone: "+91 6262 3000 31",
  phoneHref: "tel:+916262300031",
  maps: "https://www.google.com/maps/search/?api=1&query=Chai+Sutta+Bar+Keonjhar+Odisha",
  address: ["Near Bus Stand, Chhachhia Road", "Keonjhar, Odisha 758001"],
  openHour: 7,
  closeHour: 23.5,
};

export const STATS = [
  { value: 4.6, suffix: "★", decimals: 1, label: "Google rating", note: "312 reviews" },
  { value: 28, suffix: "K+", decimals: 0, label: "Kulhads poured", note: "every month" },
  { value: 11, suffix: " min", decimals: 0, label: "Average serve", note: "rush hour included" },
  { value: 650, suffix: "+", decimals: 0, label: "CSB outlets", note: "390 cities, 4 countries" },
];

export const MARQUEE = [
  "100% full-cream milk",
  "No packaged dairy",
  "Khurda-fired clay kulhad",
  "Assam CTC leaves",
  "Boiled 4 minutes on open flame",
  "Zero plastic, zero straws",
  "Open 7:00 AM — 11:30 PM",
  "Cut-sachet kaad ke, roz fresh",
];

export type Feature = {
  n: string;
  title: string;
  body: string;
  icon: "milk" | "clay" | "flame" | "clock";
};

export const FEATURES: Feature[] = [
  {
    n: "01",
    title: "Roz ka doodh",
    body: "Full-cream milk arrives at 5:30 AM from the same Keonjhar dairy we've used since opening. Never a packet lingering in the fridge since Tuesday — the malai tells on us either way.",
    icon: "milk",
  },
  {
    n: "02",
    title: "Mitti ka kulhad",
    body: "Unglazed terracotta, hand-fired in Khurda. The clay softens the tannins a little and leaves a faint earthy finish you can't fake. Then it goes back to the ground. No plastic, no straw, ever.",
    icon: "clay",
  },
  {
    n: "03",
    title: "Aanch par pakaa",
    body: "Four full minutes on an open flame, leaves strained by hand, spice pounded that morning. Machines flash-boil in forty seconds — that's why their chai tastes like hot water with an opinion.",
    icon: "flame",
  },
  {
    n: "04",
    title: "Gyarah minute",
    body: "Eleven minutes is our average from “ek kulhad de do” to steam on your face, queue and rush hour included. We time it every single shift and post the number on the board.",
    icon: "clock",
  },
];

export type MenuItem = { name: string; note?: string; price: number; img: string };
export type MenuGroup = { id: string; label: string; caption: string; items: MenuItem[] };

export const MENU: MenuGroup[] = [
  {
    id: "kulhad",
    label: "Kulhad Chai",
    caption: "Boiled to order, poured into clay. This is the whole point.",
    items: [
      { name: "Cutting Chai", note: "the small one, ₹10 forever", price: 10, img: "images/kulhad-macro.jpg" },
      { name: "Kulhad Masala Chai", note: "house masala, pounded daily", price: 15, img: "images/kulhad-macro.jpg" },
      { name: "Kadak Kadak", note: "extra strong, no sugar on request", price: 12, img: "images/kulhad-macro.jpg" },
      { name: "Adrak–Elaichi Chai", note: "fresh ginger, green cardamom", price: 20, img: "images/kulhad-macro.jpg" },
      { name: "Tulsi Chai", note: "holy basil from the terrace", price: 18, img: "images/kulhad-macro.jpg" },
      { name: "Sutta Special Kullad", note: "double milk, thick malai top", price: 25, img: "images/kulhad-macro.jpg" },
      { name: "Kesar Chai", note: "Kashmiri saffron, weekend only", price: 25, img: "images/kulhad-macro.jpg" },
      { name: "Chocolate Chai", note: "dark cocoa, not syrup", price: 30, img: "images/kulhad-macro.jpg" },
    ],
  },
  {
    id: "snacks",
    label: "Sutta Snacks",
    caption: "What Keonjhar orders at 10 PM when the brain says one more chapter.",
    items: [
      { name: "Bun Maska", note: "toasted, butter melting down the side", price: 25, img: "images/snacks.jpg" },
      { name: "Butter Toast", note: "amul salted, cut in triangles", price: 20, img: "images/snacks.jpg" },
      { name: "Samosa · 2 pc", note: "fried to order, green chutney", price: 25, img: "images/snacks.jpg" },
      { name: "Pakoda Plate", note: "onion + mirchi, monsoon favourite", price: 35, img: "images/snacks.jpg" },
      { name: "Veg Sandwich", note: "grilled, cheese optional", price: 40, img: "images/snacks.jpg" },
      { name: "Masala Maggi", note: "our most-ordered plate, 4,100+/yr", price: 45, img: "images/snacks.jpg" },
      { name: "Cheese Maggi", note: "two slices, mixed in hot", price: 55, img: "images/snacks.jpg" },
      { name: "Chilli Cheese Fries", note: "curd-chilli, spring onion", price: 60, img: "images/snacks.jpg" },
    ],
  },
  {
    id: "cold",
    label: "Cold & Sweet",
    caption: "For the Odisha afternoons that refuse to negotiate.",
    items: [
      { name: "Masala Lemonade", note: "kala namak, pudina, lots of ice", price: 30, img: "images/cold-drinks.jpg" },
      { name: "Iced Kulhad Coffee", note: "same clay, poured cold", price: 45, img: "images/cold-drinks.jpg" },
      { name: "Badam Milk · thandi", note: "soaked overnight, saffron", price: 40, img: "images/cold-drinks.jpg" },
      { name: "Mango Lassi", note: "alphonso pulp when in season", price: 45, img: "images/cold-drinks.jpg" },
      { name: "Cold Coffee", note: "thick enough to stand a spoon", price: 50, img: "images/cold-drinks.jpg" },
      { name: "Oreo Thickshake", note: "blended, not shaken", price: 70, img: "images/cold-drinks.jpg" },
    ],
  },
];

export const PROMISE = [
  {
    title: "Daily-fresh milk",
    body: "Delivered cold at 5:30 AM, boiled by 7:00, finished by close. If it isn't today's, it doesn't touch the flame.",
    stat: "5:30 AM",
    statLabel: "daily milk delivery",
  },
  {
    title: "Clay, never plastic",
    body: "Every kulhad is single-use and biodegradable. We compost them behind the shop. No cups, no straws, no lids.",
    stat: "0",
    statLabel: "plastic items used",
  },
  {
    title: "Fair price, always",
    body: "Cutting chai has been ₹10 since the day we opened and it isn't moving. When costs rise we change the recipe, not the number.",
    stat: "₹10",
    statLabel: "cutting chai, unchanged",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Two years of degree college and I have written more assignments at this counter than in the library. The 10 PM Maggi is a whole personality trait now.",
    name: "Sneha Maharana",
    role: "B.A. final year · Keonjhar Degree College",
    tag: "Student regular",
  },
  {
    quote:
      "I come off night duty at 6:40 AM and they already have the kettle on. Same kulhad, same price, same ‘badhein ma'am’ every single morning. That consistency is rare.",
    name: "Anita Behera",
    role: "Staff nurse · District Headquarters Hospital",
    tag: "Early shift",
  },
  {
    quote:
      "We ride out on Sundays and end here every time. Twelve bikes, one counter, nobody ever waits more than eleven minutes — we've timed it, they're not lying.",
    name: "Rakesh Nayak",
    role: "Rider · Keonjhar Bikers Club",
    tag: "Sunday bunch",
  },
];


export const FAQS = [
  {
    q: "Is the milk really fresh, or is it just the label?",
    a: "Really fresh. Full-cream milk is delivered from a local Keonjhar dairy every morning at 5:30 AM and stored cold for the day only. Whatever is left at 11:30 PM is not carried over — we boil again tomorrow from a fresh can. You can ask to see the delivery slip; regulars already do.",
  },
  {
    q: "What are your timings, and are you open during exams?",
    a: "We're open 7:00 AM to 11:30 PM, all seven days. During Keonjhar Degree College and +2 board exams we run a 6:30 AM opening and stay serve-only until midnight, with a study table in the corner and no music above talking volume.",
  },
  {
    q: "Do you deliver at home or to the hostel?",
    a: "Yes — within about 4 km of Chhachhia Road. Send your order on WhatsApp and we'll confirm an ETA. Kulhads are packed in a sealed tray so they arrive hot. Delivery is ₹20, free above ₹250.",
  },
  {
    q: "Can you handle bulk orders for an office, function or college fest?",
    a: "Absolutely. We do 50–500 kulhad batches for offices, ward meetings and college fests, served from a dedicated counter with our own urns. Give us 24 hours' notice and a rough headcount; we'll quote a flat per-kulhad price with no delivery charge inside town.",
  },
  {
    q: "Is there seating, or is it a takeaway counter?",
    a: "Both. There are eight stools at the counter for the quick cutting chai and a shaded front patio with four tables for longer sutta sessions. No AC — and honestly, chai and air-conditioning don't get along.",
  },
];

export const HOURS = [
  { day: "Monday — Thursday", time: "7:00 AM – 11:30 PM" },
  { day: "Friday — Saturday", time: "7:00 AM – 12:00 AM" },
  { day: "Sunday", time: "7:00 AM – 11:30 PM" },
  { day: "Exam week", time: "6:30 AM – 12:00 AM" },
];
