export type Product = {
  id: number;
  slug: string;
  name: string;
  hindiName: string;
  tagline: string;
  description: string;
  features: string[];
  special: string[];
  packSizes: string[];
  packaging: string[];
  shelfLife: string;
  colorFrom: string;
  colorTo: string;
  image?: string;
};

export const products: Product[] = [
  {
    id: 1,
    slug: "mustard-oil",
    name: "Mustard Oil",
    hindiName: "सरसों का तेल",
    tagline: "Kachi Ghani cold-pressed mustard oil — the soul of Rajasthani cooking",
    description:
      "Aryavrat Pure Mustard Oil is cold-pressed from premium mustard seeds grown in the fertile fields of Rajasthan. Using the traditional Kachi Ghani (wooden press) method, the oil retains its natural pungency, rich golden colour, and full nutritional profile. Free from any solvent extraction or chemical refining, it is 100% pure and safe for daily cooking.",
    features: [
      "Cold-pressed using traditional Kachi Ghani wooden press method",
      "Rich in Omega-3 and Omega-6 fatty acids",
      "High in Vitamin E and antioxidants",
      "Strong, natural pungency — authentic Indian kitchen aroma",
      "No chemical refining, no bleaching, no deodorising",
      "Zero added preservatives or additives",
    ],
    special: [
      "Sourced from certified Rajasthani mustard",
      "Single press — not re-pressed or blended",
      "Ideal for pickles, tadka, frying, and marinades",
      "Traditional medicine value — used in Ayurveda for massage and hair care",
    ],
    packSizes: ["500 ml", "1 Litre", "5 Litre", "15 Litre"],
    packaging: ["Food-grade PET bottle (500ml, 1L)", "HDPE jerry can (5L, 15L)"],
    shelfLife: "6 months from date of manufacture (unopened, stored in cool and dry place)",
    colorFrom: "#3F4D23",
    colorTo: "#5C7A2E",
    image: "/products/mustard-oil.jpeg",
  },
  {
    id: 2,
    slug: "pure-ghee",
    name: "Pure Ghee",
    hindiName: "देसी घी",
    tagline: "A2 ghee made by the ancient bilona method — golden, grainy, and full of heritage",
    description:
      "Aryavrat Pure Desi Ghee is made from the milk of indigenous A2 grass-fed animals using the traditional bilona (hand-churning) method. The milk is first converted to curd, then hand-churned into butter, and finally slow-cooked on a wood fire to produce ghee of unmatched aroma and nutritional depth. Its characteristic grainy texture and deep golden colour are signs of authentic preparation.",
    features: [
      "Made from 100% A2 milk — indigenous Rajasthani breed",
      "Traditional bilona (hand-churning) method — no machine involved",
      "Slow-cooked on wood fire for deep aroma and colour",
      "Grainy texture — natural indicator of authenticity",
      "Rich in fat-soluble vitamins A, D, E, and K",
      "Contains conjugated linoleic acid (CLA) and butyric acid",
      "Zero additives, zero hydrogenation, zero artificial flavours",
    ],
    special: [
      "Animal graze freely on natural grass — truly grass-fed",
      "3 litres of milk required per 100g of ghee — concentrated nutrition",
      "Ideal for roti, dal tadka, biryani, halwa, and Ayurvedic use",
      "Higher smoke point than butter — safe for high-heat cooking",
    ],
    packSizes: ["250 g", "500 g", "1 kg"],
    packaging: ["Glass jar with gold-foil tamper seal", "Tin canister (1kg)"],
    shelfLife: "12 months from date of manufacture (unopened)",
    colorFrom: "#6B4226",
    colorTo: "#8B5E34",
    image: "/products/pure-ghee.jpeg",
  },
  {
    id: 3,
    slug: "wheat-flour",
    name: "Wheat Flour",
    hindiName: "गेहूं का आटा",
    tagline: "Stone-ground whole wheat flour — straight from Rajasthan's golden fields",
    description:
      "Aryavrat Pure Wheat Flour is made from whole Rajasthani wheat varieties, stone-ground in small batches to preserve the complete grain — bran, germ, and endosperm intact. No maida blending, no bleaching, and no flour improvers. The result is a naturally high-fibre, nutrient-dense flour with an earthy, nutty flavour that makes every roti, paratha, and chapatti taste home-made.",
    features: [
      "100% whole wheat — bran and germ fully retained",
      "Stone-ground using traditional chakki method",
      "No maida blending, no bleaching, no chemical improvers",
      "High dietary fibre — supports digestive health",
      "Naturally higher protein content from hard wheat varieties",
      "No artificial whitening agents or leavening additives",
      "Packaged immediately after grinding to lock freshness",
    ],
    special: [
      "Sourced from hard wheat varieties grown in Rajasthan's semi-arid climate — naturally higher gluten content",
      "Ground in small batches — not bulk-milled",
      "Ideal for rotis, parathas, puris, and Indian flatbreads",
      "Coarser texture than refined flour — as nature intended",
    ],
    packSizes: ["1 kg", "2 kg", "5 kg", "10 kg"],
    packaging: [
      "Multi-layer kraft paper bag with inner food-grade lining",
      "PP woven sack (5kg, 10kg)",
    ],
    shelfLife: "3 months from date of grinding (store in airtight container after opening)",
    colorFrom: "#7A5230",
    colorTo: "#9C6B3E",
  },
  {
    id: 4,
    slug: "wild-honey",
    name: "Wild Honey",
    hindiName: "शुद्ध शहद",
    tagline: "Raw, unfiltered Aravalli forest honey — nature's most complete food",
    description:
      "Aryavrat Pure Wild Honey is sourced directly from natural beehives nestled in the Aravalli hills of Rajasthan. Harvested by trained local beekeepers using traditional methods, this honey is never heated, never filtered, and never diluted. It retains its full complement of natural enzymes, bee pollen, propolis, and floral wax — making it one of the most nutritionally complete honeys available.",
    features: [
      "100% raw and unfiltered — enzymes and pollen intact",
      "Sourced from Aravalli forest beehives at natural elevation",
      "Never heated above ambient temperature — no pasteurisation",
      "Rich in natural antioxidants, enzymes, and minerals",
      "Multi-floral honey — bees forage on wild Aravalli vegetation",
      "Natural crystallisation is a sign of purity — not spoilage",
      "Zero added sugar, zero water, zero artificial flavour",
    ],
    special: [
      "Harvested in small batches twice a year — seasonal availability",
      "Partnered with tribal beekeeping families of the Aravalli region",
      "Tested for purity — HMF levels within international standards",
      "Ideal as a natural sweetener, immunity booster, and home remedy",
    ],
    packSizes: ["250 g", "500 g", "1 kg"],
    packaging: ["Glass jar with natural cork or metal lid — no plastic contact with honey"],
    shelfLife: "28 months (honey does not expire if stored correctly — cool, dark, and dry)",
    colorFrom: "#B8860B",
    colorTo: "#D4A017",
    image: "/products/wild-honey.jpeg",
  },
  {
    id: 5,
    slug: "jaggery",
    name: "Jaggery",
    hindiName: "गुड़",
    tagline: "Chemical-free traditional jaggery — the original Indian sweetener",
    description:
      "Aryavrat Pure Jaggery is made from freshly pressed sugarcane juice using traditional open-pan methods, without any chemical clarifying agents or synthetic additives. The raw juice is slow-cooked and hand-stirred until it reaches the right consistency, then poured into moulds and allowed to set naturally. The result is a deep, molasses-rich jaggery with a characteristic brown colour, complex sweetness, and strong mineral content.",
    features: [
      "100% chemical-free — no sulphur, no phosphoric acid, no synthetic clarifiers",
      "Made by traditional open-pan (kundi) slow-cooking method",
      "Rich in iron, magnesium, potassium, and calcium",
      "Lower glycaemic impact compared to refined white sugar",
      "Contains natural molasses — adds depth to sweets and chai",
      "No artificial colour added — natural brown from cane juice",
      "Available in block, powder, and cube forms",
    ],
    special: [
      "Sourced from Rajasthani sugarcane — grown in limited-irrigation conditions for sweeter, more concentrated juice",
      "Cooked in small batches by experienced artisans",
      "Traditional use in Ayurveda as a digestive and blood purifier",
      "Perfect for gudh chai, til ladoo, chikki, and festive sweets",
    ],
    packSizes: ["250 g", "500 g", "1 kg", "5 kg"],
    packaging: ["Food-grade vacuum pouches", "Earthen clay pot (gift pack)", "Bulk PP bag (5kg)"],
    shelfLife: "12 months from manufacture (store in cool, dry place away from moisture)",
    colorFrom: "#4A2C17",
    colorTo: "#6B3E1F",
    image: "/products/jaggery.jpeg",
  },
  {
    id: 6,
    slug: "red-chilli-powder",
    name: "Red Chilli Powder",
    hindiName: "लाल मिर्च पाउडर",
    tagline: "Mathania red chilli — Rajasthan's fiercest and most celebrated spice",
    description:
      "Aryavrat Pure Red Chilli Powder is made exclusively from Mathania red chillies — a GI-tagged variety grown only in the Mathania region near Jodhpur, Rajasthan. These sun-dried chillies are renowned across India for their exceptional deep red colour, bold heat, and uniquely smoky, fruity undertone that distinguishes them from ordinary red chillies. Ground without seeds for a smoother texture, this powder delivers both colour and heat in every dish.",
    features: [
      "Made exclusively from GI-tagged Mathania chillies — Jodhpur, Rajasthan",
      "Sun-dried naturally — no artificial drying or colouring",
      "Deep, vibrant red colour — no added colour (no Sudan Red)",
      "Bold heat level — Scoville range 25,000–35,000 SHU",
      "Smoky, fruity undertone unique to Mathania variety",
      "Ground fresh in small batches — maximum aroma retention",
      "No fillers, no husks, no artificial additives",
    ],
    special: [
      "Mathania chillies are a protected geographical indication (GI) of Rajasthan",
      "Used in Laal Maas — the iconic Rajasthani red meat curry",
      "Ideal for curries, marinades, pickles, and spice blends",
      "Naturally higher in capsaicin — authentic heat without bitterness",
    ],
    packSizes: ["100 g", "200 g", "500 g"],
    packaging: ["Airtight food-grade PP jar with inner foil seal", "Stand-up ziplock pouch (bulk)"],
    shelfLife: "18 months from grinding (store in airtight container away from light and moisture)",
    colorFrom: "#7A1F1F",
    colorTo: "#A62828",
    image: "/products/red-chilli-powder.jpeg",
  },
  {
    id: 7,
    slug: "turmeric-powder",
    name: "Turmeric Powder",
    hindiName: "हल्दी पाउडर",
    tagline: "Single-origin Rajasthani turmeric — high curcumin, deep gold, pure healing",
    description:
      "Aryavrat Pure Turmeric Powder is made from single-origin Rajasthani turmeric rhizomes, stone-ground after careful sun-drying to preserve their full curcumin content and volatile oils. Unlike commercially blended turmeric that mixes multiple origins, this is traceable to one growing region — ensuring consistent colour intensity, potency, and aroma in every pack.",
    features: [
      "Single-origin — 100% Rajasthani turmeric rhizomes",
      "High curcumin content — minimum 3.5% curcumin by weight",
      "Stone-ground to preserve volatile oils and natural colour",
      "Deep golden-yellow — no tartrazine or lead chromate added",
      "Strong, earthy, slightly bitter aroma — sign of fresh grinding",
      "No starch fillers, no sawdust, no chalk (common adulterants)",
      "Tested for heavy metals and pesticide residues",
    ],
    special: [
      "Rajasthani turmeric grown in black cotton soil — naturally higher curcumin",
      "Rhizomes hand-sorted and washed before drying",
      "Ideal for curries, golden milk (haldi doodh), marinades, and Ayurvedic preparations",
      "Anti-inflammatory and antimicrobial properties well-documented in research",
    ],
    packSizes: ["100 g", "200 g", "500 g"],
    packaging: ["Airtight food-grade PP jar with foil seal", "Stand-up pouch with zipper"],
    shelfLife: "24 months from grinding (store away from light and moisture)",
    colorFrom: "#C68A00",
    colorTo: "#E0A800",
    image: "/products/turmeric-powder.jpeg",
  },
  {
    id: 8,
    slug: "coriander-powder",
    name: "Coriander Powder",
    hindiName: "धनिया पाउडर",
    tagline: "Freshly ground whole coriander — the aromatic backbone of Indian cooking",
    description:
      "Aryavrat Pure Coriander Powder is made from whole coriander seeds sourced from Rajasthan's spice belt, carefully cleaned, lightly roasted, and ground fresh in small batches to maximise the release of their natural citrus, nutty, and floral aromatic compounds. Most commercial coriander powder sits in warehouses for months, losing its fragrance. Ours is ground to order — the difference is immediately noticeable.",
    features: [
      "Made from 100% whole coriander seeds — nothing removed",
      "Lightly roasted before grinding — enhances natural aroma",
      "Fresh-ground in small batches — not warehouse-aged powder",
      "Citrusy, nutty, and gently warm aromatic profile",
      "No husks removed — full seed nutrition retained",
      "Zero fillers, zero flow agents, zero artificial flavour",
      "Rich in dietary fibre, iron, and Vitamins C and K",
    ],
    special: [
      "Coriander seeds sourced from Rajasthan and Madhya Pradesh — India's finest growing belt",
      "Cleaned three times before roasting to remove dust and foreign matter",
      "The aromatic base of virtually every Indian curry — quality matters enormously",
      "Also used in chutneys, marinades, spice blends (masalas), and pickling",
    ],
    packSizes: ["100 g", "200 g", "500 g"],
    packaging: ["Airtight food-grade PP jar with foil seal", "Stand-up pouch with zipper"],
    shelfLife: "18 months from grinding (store away from moisture and heat)",
    colorFrom: "#3D5C2A",
    colorTo: "#547A3A",
    image: "/products/coriander-powder.jpeg",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
