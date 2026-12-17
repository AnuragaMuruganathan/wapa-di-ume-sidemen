export const SITE = "https://wapadiumesidemen.com";
export const BOOKING =
  "https://wapadiumesidemen.backhotelite.com/en/bookcore/availability/tomorrow/wapadiumesidemen/?cp=";
export const MAPS = "https://maps.app.goo.gl/tKSvU4FavEnHRXj9A";
export const PHONE = "+62 366 543 7600";
export const EMAIL = "reservation@wapadiumesidemen.com";

export const NAV = [
  { id: "stays", label: "Stays" },
  { id: "dining", label: "Dining" },
  { id: "wellness", label: "Wellness" },
  { id: "experiences", label: "Experiences" },
  { id: "weddings", label: "Weddings" },
  { id: "offers", label: "Offers" },
  { id: "contact", label: "Contact" },
];

export const CLOTHS = [
  { label: "Hillside", src: "/img/cloth-hillside.webp", alt: "Aerial view of the resort roofs above the Sidemen valley" },
  { label: "Rice fields", src: "/img/cloth-ricefields.webp", alt: "Rice fields seen from above" },
  { label: "Infinity pool", src: "/img/cloth-pool.webp", alt: "Infinity pool facing the hills" },
  { label: "Sleeping Gajah", src: "/img/cloth-gajah.webp", alt: "Bamboo dining pavilion with mountain view" },
];

export const ROOMS = [
  {
    name: "Lanai Room", size: 58, bed: "King or twin", count: "Six rooms",
    text: "Whitewashed wood on the ground floor, with a private terrace over rice field or rain forest. Rooms connect, so families can stay side by side.",
    main: "/img/lanai-1.webp", mainAlt: "Lanai Room with a netted four-poster bed",
    side: "/img/lanai-2.webp", sideAlt: "Lanai Room bathroom looking onto greenery",
    href: `${SITE}/accommodation/lanai-room/`,
  },
  {
    name: "Di Ume Suite", size: 61, bed: "King or twin", count: "Ten suites",
    text: "Perched above the riverbank, with a day bed, a bathtub and a wide balcony where breakfast comes with the sound of running water.",
    main: "/img/suite-1.webp", mainAlt: "Di Ume Suite bed opening to a balcony and valley view",
    side: "/img/suite-2.webp", sideAlt: "Suite balcony with table facing the forest",
    href: `${SITE}/accommodation/di-ume-suite/`,
  },
  {
    name: "One Bedroom Pool Villa", size: 118, bed: "King", count: "Private pool",
    text: "A single-storey villa of your own on the hillside, with a pool, day beds and a bathtub set in front of the valley.",
    main: "/img/villa-1.webp", mainAlt: "Private villa pool facing the hills",
    side: "/img/villa-2.webp", sideAlt: "Villa bathtub with flowers and a mountain view",
    href: `${SITE}/accommodation/one-bedroom-pool-villa/`,
  },
];

export const TABLES = [
  { id: "breakfast", name: "Floating Breakfast", meta: "Villa or main pools", text: "Wapa’s signature breakfast, served on a woven tray in your private pool or at the main pools.", img: "/img/dine-breakfast.webp", alt: "Couple in a pool being served a floating breakfast" },
  { id: "cooking", name: "Private Cooking Class", meta: "With our chefs", text: "Learn the recipes of Balinese cuisine at an open kitchen, then eat what you made.", img: "/img/dine-cooking.webp", alt: "Guests cooking with a chef in an open-air kitchen" },
  { id: "gajah", name: "Sleeping Gajah", meta: "Breakfast, lunch, dinner", text: "Our open-air restaurant seats 70 above the Unda river, with Indonesian, Western and signature dishes.", img: "/img/dine-gajah.webp", alt: "Plated prawn dish at Sleeping Gajah" },
  { id: "bar57", name: "Bar57", meta: "11 AM – 10 PM", text: "Cocktails made with house-infused spirits, one floor above the restaurant. Happy 57 Hour runs 5 to 7 PM.", img: "/img/dine-bar57.webp", alt: "Timber bar counter at Bar57" },
  { id: "romantic", name: "Dinner Under the Star", meta: "IDR 2,500,000++ per couple", text: "A candlelit table for two with your own server, welcome cocktails and a bottle of local wine.", img: "/img/dine-romantic.webp", alt: "Couple at a candlelit table at dusk" },
];

export const HOURS = [
  { name: "Yoga class", from: 8, to: 9, note: "8 AM" },
  { name: "Kapha Spa", from: 8, to: 20, note: "8 AM – 8 PM" },
  { name: "Infinity pools", from: 7, to: 19, note: "7 AM – 7 PM" },
  { name: "Gym", from: 7, to: 23, note: "7 AM – 11 PM" },
];

export const ACTS = [
  { name: "Songket Weaving", price: "Book 24 hours ahead", text: "Watch brocade take shape on the loom in Karangasem, a home of songket.", img: "/img/x-songket.webp", alt: "Weaver working at a wooden songket loom", href: "/activities/cultural-experience/" },
  { name: "Melali di Ume Trek", price: "Light trek is complimentary", text: "Leave at 7 AM through the rice fields, or go further on two and four hour routes.", img: "/img/x-trek.webp", alt: "Two guests walking through golden rice fields", href: "/activities/earthbound-venture/" },
  { name: "Bicycle Tour", price: "IDR 800,000 nett per person", text: "Two to three hours with a guide, through Sidemen village to Gembleng Waterfall.", img: "/img/x-cycle.webp", alt: "Cyclists on a village road below the hills", href: "/activities/earthbound-venture/" },
  { name: "Telaga Waja Rafting", price: "IDR 1,000,000 nett per adult", text: "A forested river course with grade 3 to 4 rapids, followed by a buffet lunch.", img: "/img/x-raft.webp", alt: "Guests rafting on the Telaga Waja river", href: "/activities/water-adventure/" },
  { name: "Scooter Tour", price: "IDR 600,000 nett per person", text: "Three hours past terraces, villages and a waterfall, riding with the Wapa team.", img: "/img/x-scooter.webp", alt: "Scooters riding beneath tall palms", href: "/activities/earthbound-venture/" },
  { name: "Sidemen Sightseeing", price: "Free daily at 10 AM", text: "Our driver takes you around Sidemen and beyond by car. Book ahead, subject to availability.", img: "/img/x-sights.webp", alt: "Wide view over the hills to the sea", href: "/activities/earthbound-venture/" },
  { name: "Making Offerings", price: "Wednesdays and Sundays", text: "Fold coconut leaves, flowers and fruit, and learn what each offering means.", img: "/img/x-offering.webp", alt: "Guests making Balinese offerings on a deck", href: "/activities/cultural-experience/" },
  { name: "Plant a Tree", price: "In our garden", text: "Plant a tree, give it a name, and we will look after it when you go home.", img: "/img/x-tree.webp", alt: "Two guests planting a tree in the garden", href: "/activities/" },
];

export const OFFERS = [
  { name: "Getaway Deal", price: "5,300,000", nights: 2, text: "One airport pickup and a 15-minute spa treatment every day.", img: "/img/offer-getaway.webp", alt: "Villa terrace beside a pool with a hill view", href: `${SITE}/getaway-deal/` },
  { name: "Secluded Wapa", price: "6,817,500", nights: 2, text: "A three-course dinner for two, with a massage from three nights.", img: "/img/offer-secluded.webp", alt: "Yoga in an open bamboo pavilion", href: `${SITE}/secluded-wapa-package/` },
  { name: "Ubud & Sidemen", price: "14,013,000", nights: 4, text: "Two resorts in one stay, with a one-hour Balinese massage at each.", img: "/img/offer-combination.webp", alt: "Pool among palms at Wapa di Ume Ubud", href: `${SITE}/wapa-di-ume-combination-package/` },
  { name: "Honeymoon", price: "19,386,000", nights: 3, text: "Villa or tent with pool, dinner under the star and a 90-minute massage.", img: "/img/offer-honeymoon.webp", alt: "Bed dressed with flowers", href: `${SITE}/honeymoon-package/` },
];
