export interface TourItem {
  slug: string;
  title: string;
  description: string;
  city: "Giza" | "Cairo" | "Alexandria" | "Fayoum";
  duration: "Half Day" | "Full Day" | "Evening";
  price: number;
  rating: number;
  image: string;
  highlights: string[];
  itinerary: string[];
  included: string[];
}

export interface DestinationItem {
  slug: string;
  name: string;
  landmark: string;
}

export const FALLBACK_IMAGE = "/card%20images/pyramids/pyr1.jpeg";

export const DESTINATIONS: DestinationItem[] = [
  {
    slug: "giza",
    name: "Giza",
    landmark: "Great Pyramids of Giza",
  },
  {
    slug: "cairo",
    name: "Cairo",
    landmark: "Cairo Tower",
  },
  {
    slug: "alexandria",
    name: "Alexandria",
    landmark: "Citadel of Qaitbay",
  },
  {
    slug: "fayoum",
    name: "Fayoum",
    landmark: "Wadi El Rayan",
  },
];

export const ALL_TOURS: TourItem[] = [
  // ================= GIZA =================
  {
    slug: "pyramids-of-giza",
    title: "Pyramids of Giza",
    description:
      "Explore the Great Pyramids of Cheops, Khafre, and Menkaure along with the Great Sphinx.",
    city: "Giza",
    duration: "Half Day",
    price: 45,
    rating: 4.9,
    image: "/card%20images/pyramids/pyr1.jpeg",
    highlights: [
      "Panoramic viewpoints of Cheops, Khafre, and Menkaure",
      "Close-up visit to the Great Sphinx and Valley Temple",
      "Optional camel or desert photo stops",
    ],
    itinerary: [
      "Hotel pickup and transfer to the Giza Plateau.",
      "Guided tour of the pyramids and panoramic overlook.",
      "Visit the Great Sphinx and return to your hotel.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Licensed Egyptologist guide",
      "Bottled water",
    ],
  },
  {
    slug: "grand-egyptian-museum",
    title: "Grand Egyptian Museum",
    description:
      "Discover thousands of ancient Egyptian artifacts, royal galleries, and monumental treasures.",
    city: "Giza",
    duration: "Half Day",
    price: 65,
    rating: 4.9,
    image: "/card%20images/gym/gym1.jpeg",
    highlights: [
      "Grand Staircase and monumental royal statues",
      "Curated galleries of pharaonic artifacts",
      "Plateau-facing atrium and views",
    ],
    itinerary: [
      "Pickup from your hotel in Cairo or Giza.",
      "Guided walk through the Grand Egyptian Museum galleries.",
      "Free time at the atrium and return transfer.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Licensed Egyptologist guide",
      "Bottled water",
    ],
  },
  {
    slug: "saqqara-step-pyramids",
    title: "Saqqara Step Pyramids",
    description:
      "Visit Djoser's iconic Step Pyramid at Saqqara—the earliest colossal stone building in Egypt.",
    city: "Giza",
    duration: "Full Day",
    price: 70,
    rating: 4.9,
    image: "/card%20images/saqqara/saq4.png",
    highlights: [
      "Step Pyramid complex of King Djoser",
      "Old Kingdom tomb courtyards and reliefs",
      "Desert necropolis views",
    ],
    itinerary: [
      "Morning pickup and drive to Saqqara.",
      "Explore the Step Pyramid enclosure and surrounding tombs.",
      "Return transfer to your hotel.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Licensed Egyptologist guide",
      "Bottled water",
    ],
  },
  {
    slug: "memphis-old-capital",
    title: "Memphis Old Capital",
    description:
      "Step into the ancient capital of Old Kingdom Egypt, featuring the open-air museum and colossal statue of Ramesses II.",
    city: "Giza",
    duration: "Half Day",
    price: 65,
    rating: 4.8,
    image: "/giza/memphis%20old%20capital/img1.jpeg",
    highlights: [
      "Open-air museum of ancient Memphis",
      "Colossal limestone statue of Ramesses II",
      "Alabaster Sphinx of Memphis",
    ],
    itinerary: [
      "Pickup and drive to Mit Rahina (Memphis).",
      "Guided tour of the open-air museum and carvings.",
      "Return transfer to your hotel.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Licensed Egyptologist guide",
      "Bottled water",
    ],
  },
  {
    slug: "dahshur-countryside",
    title: "Dahshur Countryside",
    description:
      "Experience authentic Egyptian village life, lush palm groves, and tranquil rural landscapes bordering the desert edge.",
    city: "Giza",
    duration: "Half Day",
    price: 65,
    rating: 4.9,
    image: "/giza/dahshur%20countryside/img1.jpeg",
    highlights: [
      "Quiet palm groves and canal-side scenery",
      "Authentic rural hospitality and tea stop",
      "Desert-edge photography spots",
    ],
    itinerary: [
      "Drive out to the Dahshur rural belt.",
      "Scenic walk through palm groves and village lanes.",
      "Return transfer to Cairo or Giza.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Local guide and hospitality stop",
      "Bottled water",
    ],
  },
  {
    slug: "pyramids-of-dahshur",
    title: "Pyramids of Dahshur",
    description:
      "Explore the Bent Pyramid and Red Pyramid of Sneferu at Dahshur with fewer crowds and sweeping desert views.",
    city: "Giza",
    duration: "Half Day",
    price: 65,
    rating: 4.8,
    image: "/giza/pyramids%20of%20dahshur/img1.png",
    highlights: [
      "Red Pyramid of Sneferu",
      "Bent Pyramid unique angle architecture",
      "Uncrowded desert horizons",
    ],
    itinerary: [
      "Transfer to the Dahshur royal necropolis.",
      "Exterior and viewpoint tour of the Red and Bent Pyramids.",
      "Return transfer to your hotel.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Licensed Egyptologist guide",
      "Bottled water",
    ],
  },

  // ================= CAIRO =================
  {
    slug: "nile-cruise-night-cairo",
    title: "Nile Cruise Night Cairo",
    description:
      "Enjoy an evening sail along the Nile in Cairo with dinner, live entertainment, and illuminated city views from the water.",
    city: "Cairo",
    duration: "Evening",
    price: 55,
    rating: 4.8,
    image: "/card%20images/nile/img1.jpeg",
    highlights: [
      "Evening Nile sail past illuminated Cairo landmarks",
      "Onboard dinner and live entertainment",
      "Open-deck skyline views",
    ],
    itinerary: [
      "Evening pickup and boarding at the Nile pier.",
      "Cruise along Cairo with dinner and show.",
      "Disembark and return to your hotel.",
    ],
    included: [
      "Private transfer to/from pier",
      "Evening Nile cruise ticket",
      "Onboard dining",
    ],
  },
  {
    slug: "salah-eldin-citadel-mohamed-ali-mosque",
    title: "Salah El-Din Citadel & Mohamed Ali Mosque",
    description:
      "Tour the medieval hilltop fortress and the iconic alabaster Ottoman mosque overlooking Cairo.",
    city: "Cairo",
    duration: "Half Day",
    price: 65,
    rating: 4.9,
    image: "/cairo/salah_eldin_citadel/img1.png",
    highlights: [
      "Mosque of Muhammad Ali (Alabaster Mosque)",
      "Citadel courtyards and ramparts",
      "Panoramic views across historic Cairo",
    ],
    itinerary: [
      "Pickup and ascent to Mokattam hill.",
      "Guided tour of the Citadel and mosque complex.",
      "Return transfer to your hotel.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Licensed guide",
      "Bottled water",
    ],
  },
  {
    slug: "national-civilization-museum",
    title: "National Museum of Egyptian Civilization",
    description:
      "Trace Egypt's story from prehistory to modern times, including the Royal Mummies Hall.",
    city: "Cairo",
    duration: "Half Day",
    price: 65,
    rating: 4.9,
    image: "/cairo/national%20museum%20of%20egyptian%20civilization/img1.png",
    highlights: [
      "Chronological exhibits of Egyptian civilization",
      "Crafts, textiles, and heritage halls",
      "Fustat lakeside promenade",
    ],
    itinerary: [
      "Pickup and transfer to Fustat.",
      "Guided visit through the main exhibition halls.",
      "Return transfer to your hotel.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Licensed guide",
      "Bottled water",
    ],
  },
  {
    slug: "religious-complex",
    title: "Religious Complex",
    description:
      "Walk through historic Coptic churches, the Ben Ezra Synagogue, and the Mosque of Amr ibn al-As.",
    city: "Cairo",
    duration: "Half Day",
    price: 65,
    rating: 4.8,
    image: "/cairo/religion%20complex/img1.png",
    highlights: [
      "Coptic Cairo courtyards and historic sanctuaries",
      "Ancient Roman fortress walls",
      "Interfaith heritage walk",
    ],
    itinerary: [
      "Pickup and transfer to Old Cairo.",
      "Guided walking tour of the Religious Complex.",
      "Return transfer to your hotel.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Licensed guide",
      "Bottled water",
    ],
  },
  {
    slug: "cave-church",
    title: "Cave Church",
    description:
      "Visit the Monastery of Saint Simon the Tanner carved into the Mokattam cliffs.",
    city: "Cairo",
    duration: "Half Day",
    price: 65,
    rating: 4.9,
    image: "/cairo/cave_church/img1.png",
    highlights: [
      "Rock-cut amphitheater sanctuary",
      "Cliffside reliefs and murals",
      "Mokattam hillside views",
    ],
    itinerary: [
      "Pickup and drive to Manshiyat Nasir / Mokattam.",
      "Explore the Cave Church and cliffside shrines.",
      "Return transfer to your hotel.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Licensed guide",
      "Bottled water",
    ],
  },
  {
    slug: "khan-el-khalili-old-market",
    title: "Khan El-Khalili Old Market",
    description:
      "Wander lantern-lit alleys, brass workshops, spices, and traditional tea houses in Islamic Cairo.",
    city: "Cairo",
    duration: "Evening",
    price: 65,
    rating: 4.8,
    image: "/cairo/khan_elkhalili/img1.png",
    highlights: [
      "Historic bazaar lanes and lanterns",
      "Traditional coffeehouse stop",
      "Artisan crafts, spices, and silver",
    ],
    itinerary: [
      "Evening pickup to Al-Hussein / Khan El-Khalili.",
      "Guided stroll through the souk and historic gates.",
      "Return transfer to your hotel.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Local guide",
      "Bottled water",
    ],
  },
  {
    slug: "egyptian-museum-tahrir-square",
    title: "Egyptian Museum Tahrir Square",
    description:
      "Explore classic pharaonic statues, papyri, and funerary art in the heart of downtown Cairo.",
    city: "Cairo",
    duration: "Half Day",
    price: 65,
    rating: 4.7,
    image: "/cairo/egyptian_museum_tahrir/img1.png",
    highlights: [
      "Old, Middle, and New Kingdom sculpture halls",
      "Classic downtown Tahrir architecture",
      "Funerary masks, papyri, and reliefs",
    ],
    itinerary: [
      "Pickup and transfer to Tahrir Square.",
      "Guided visit inside the Egyptian Museum.",
      "Return transfer to your hotel.",
    ],
    included: [
      "Private air-conditioned vehicle",
      "Licensed Egyptologist guide",
      "Bottled water",
    ],
  },
];

const POPULAR_SLUGS = [
  "pyramids-of-giza",
  "grand-egyptian-museum",
  "nile-cruise-night-cairo",
  "saqqara-step-pyramids",
];

export const POPULAR_TOURS: TourItem[] = POPULAR_SLUGS.map((slug) =>
  ALL_TOURS.find((tour) => tour.slug === slug)
).filter((tour): tour is TourItem => Boolean(tour));

export const TOURS: TourItem[] = POPULAR_TOURS;