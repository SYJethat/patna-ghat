export interface MapPoint {
  id: string;
  name: string;
  category: "ghat" | "town" | "temple" | "health" | "school" | "bank" | "food";
  lat: number;
  lng: number;
  note: string;
  area: string;
}

export const HERO_STATS = [
  { label: "Patana Gaav Population", value: "2,142", sub: "Census 2011" },
  { label: "Gram Panchayat Area", value: "140.89 ha", sub: "Barhalganj Block" },
  { label: "Postal PIN Code", value: "273402", sub: "Barhalganj Sub PO" },
  { label: "Highway Corridor", value: "NH-227A", sub: "Ram Janki Marg" },
] as const;

export const PATNA_CONFUSION = [
  {
    id: "ghat",
    badge: "Ghat & Bridge",
    title: "Patna Ghat (Ugrasen Setu)",
    coords: "26.3024°N, 83.6520°E",
    location: "Gorakhpur–Deoria Border · Rapti River · Ram Janki Marg",
    description:
      "The riverfront ghat and Ugrasen Setu bridge across the Rapti River on NH-227A, connecting Gorakhpur and Deoria districts.",
    verified: true,
    statusText: "Verified on Google Maps & Amar Ujala",
  },
  {
    id: "chauraha",
    badge: "Town Junction",
    title: "Patna Chauraha",
    coords: "26.2855°N, 83.5141°E",
    location: "Inside Barhalganj Town",
    description:
      "Major town intersection in Barhalganj where Patnaghat Road begins. Google reviews mention renaming to Shri Ram Parshuram Chauraha.",
    verified: false,
    statusText: "Renaming official notification not yet verified",
  },
  {
    id: "village",
    badge: "Revenue Village",
    title: "Patana Gaav (Census 2011)",
    coords: "~36 km from Gola Tehsil HQ",
    location: "Patna Gram Panchayat · Barhalganj Block · Gola Tehsil",
    description:
      "Listed as 'Patana' in Census 2011 and on gorakhpur.nic.in under Barhalganj Block. Likely corresponds to Patna Ghat village.",
    verified: false,
    statusText: "Patana = Patna Ghat match pending confirmation",
  },
  {
    id: "bank",
    badge: "Town Landmark",
    title: "Union Bank, Patnaghat Road",
    coords: "26.2858°N, 83.5127°E",
    location: "Patnaghat Chauraha, Post Barhalganj, PIN 273402",
    description:
      "IFSC UBIN0546305. Located at Patnaghat Chauraha inside Barhalganj town—not at the Rapti river ghat.",
    verified: true,
    statusText: "Verified via ClearTax IFSC & Google Places",
  },
] as const;

export const CENSUS_DATA = {
  totalPopulation: 2142,
  male: 1087,
  female: 1055,
  households: 314,
  children0to6: 295,
  boys0to6: 179,
  girls0to6: 116,
  literacyOverall: 57.14,
  literacyMale: 63.11,
  literacyFemale: 51.0,
  literacyAltNote: "66.27% reported on one secondary site — official Census PDF match pending.",
  areaHectares: 140.89,
  scPopulation: 448,
  scMale: 228,
  scFemale: 220,
  scPercent: 20.9,
  sexRatio: 971,
} as const;

export const ADMIN_HIERARCHY = {
  district: {
    name: "Gorakhpur District",
    url: "https://gorakhpur.nic.in/",
    stats: [
      { label: "Tehsils", value: "7" },
      { label: "Blocks", value: "19" },
      { label: "Gram Sabhas", value: "1,354" },
      { label: "Villages", value: "3,448" },
    ],
    atAGlance: {
      areaSqKm: 3483.8,
      totalPopulation: 4440895,
      malePopulation: 2277777,
      femalePopulation: 2163118,
      ruralPopulation: 3604766,
      urbanPopulation: 836129,
      headquarters: "Gorakhpur City",
    },
    rivers: [
      { name: "Rapti (Patna Ghat)", km: 134 },
      { name: "Ghaghra (Saryu)", km: 77 },
      { name: "Aami", km: 77 },
      { name: "Rohin", km: 30 },
      { name: "Kuwano", km: 23 },
      { name: "Gurra", km: 17 },
    ],
    helplines: [
      { office: "Barhalganj Police Station (Thana)", contact: "9454403501 · PIN 273402" },
      { office: "Gola Police Station (Thana)", contact: "9454403510 · PIN 273408" },
      { office: "District Magistrate (DM) Office", contact: "0551-2336005 · 9454417544" },
      { office: "Senior Superintendent of Police (SSP)", contact: "9454400273" },
      { office: "Commissioner Office, Gorakhpur", contact: "0551-2335238 · 9454417500" },
    ],
  },
  tehsil: {
    name: "Gola Tehsil",
    blocks: ["Gola", "Barhalganj", "Uruwa"],
    townAreas: ["Barhalganj (Nagar Panchayat)", "Gola Bazar (Nagar Panchayat)"],
  },
  block: {
    name: "Barhalganj Block",
    gramPanchayats: 69,
    villages: 206,
    population2001: "126,618 (Male 64,023 · Female 62,595 — 2001 data)",
    postOffice: "Barhalganj Sub Post Office · PIN 273402 · +91-5525-280026",
  },
} as const;

export const PANCHAYAT_LGD_CODE = "66034";

export const OFFICIAL_PORTAL_INFO = {
  hindiTitle: "पंचायत भवन (ग्राम सचिवालय)",
  hindiLocation: "ग्राम – पटना · विकास खंड – बड़हलगंज · जिला – गोरखपुर, उत्तर प्रदेश",
  hindiPin: "पिन कोड – 273402",
  shortBrandHi: "ग्राम पंचायत पटना",
  shortSubHi: "ग्राम सचिवालय · बड़हलगंज · गोरखपुर",
} as const;

export const EXTERNAL_GOV_LINKS = [
  {
    name: "eGramSwaraj (ई-ग्रामस्वराज)",
    purpose: "पंचायत योजना, कार्य प्रगति एवं लेखा-जोखा",
    url: "https://egramswaraj.gov.in/",
  },
  {
    name: "MeriPanchayat (मेरी पंचायत)",
    purpose: "ग्राम पंचायत प्रोफाइल, स्टाफ, समिति एवं परिसंपत्ति रजिस्टर",
    url: "https://meripanchayat.gov.in/",
  },
  {
    name: "Ministry of Panchayati Raj",
    purpose: "पंचायती राज मंत्रालय, भारत सरकार",
    url: "https://panchayat.gov.in/",
  },
  {
    name: "मनरेगा पोर्टल (MGNREGA)",
    purpose: "रोजगार गारंटी, जॉब कार्ड एवं कार्य विवरण",
    url: "https://nrega.nic.in/",
  },
  {
    name: "प्रधानमंत्री आवास योजना (PMAY-G)",
    purpose: "ग्रामीण आवास योजना एवं लाभार्थी सूची",
    url: "https://pmayg.nic.in/",
  },
  {
    name: "स्वच्छ भारत मिशन (ग्रामीण)",
    purpose: "स्वच्छता अभियान एवं शौचालय/कचरा प्रबंधन",
    url: "https://swachhbharatmission.ddws.gov.in/",
  },
  {
    name: "उत्तर प्रदेश सरकार (UP Govt)",
    purpose: "राज्य सरकार की योजनाएं एवं शासनादेश",
    url: "https://up.gov.in/",
  },
  {
    name: "गोरखपुर जिला पोर्टल",
    purpose: "जिला प्रशासन, हेल्पलाइन एवं आधिकारिक सूचनाएं",
    url: "https://gorakhpur.nic.in/",
  },
  {
    name: "जन्म एवं मृत्यु पंजीकरण (CRS)",
    purpose: "जन्म व मृत्यु प्रमाण पत्र ऑनलाइन पंजीकरण",
    url: "https://dc.crsorgi.gov.in/",
  },
] as const;

export const GOV_SCHEMES = [
  {
    id: "pmayg",
    name: "प्रधानमंत्री आवास योजना (ग्रामीण)",
    englishName: "PMAY-G",
    summary: "पात्र बेघर एवं कच्चे मकान वाले ग्रामीण परिवारों को पक्का आवास सहायता।",
    portalUrl: "https://pmayg.nic.in/",
  },
  {
    id: "mgnrega",
    name: "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी (मनरेगा)",
    englishName: "MGNREGA",
    summary: "ग्रामीण परिवारों को प्रति वर्ष 100 दिन का गारंटीकृत अकुशल रोजगार एवं जल/सड़क कार्य।",
    portalUrl: "https://nrega.nic.in/",
  },
  {
    id: "sbm",
    name: "स्वच्छ भारत मिशन (ग्रामीण)",
    englishName: "Swachh Bharat Mission",
    summary: "व्यक्तिगत शौचालय, नाली निर्माण तथा ठोस एवं तरल अपशिष्ट प्रबंधन।",
    portalUrl: "https://swachhbharatmission.ddws.gov.in/",
  },
  {
    id: "jjm",
    name: "जल जीवन मिशन (हर घर जल)",
    englishName: "Jal Jeevan Mission",
    summary: "पाइपलाइन पेयजल आपूर्ति एवं ग्राम जल टंकी के माध्यम से स्वच्छ पेयजल।",
    portalUrl: "https://jaljeevanmission.gov.in/",
  },
  {
    id: "pension",
    name: "वृद्धावस्था, विधवा एवं दिव्यांग पेंशन",
    englishName: "UP Social Welfare Pension",
    summary: "उत्तर प्रदेश समाज कल्याण विभाग द्वारा पात्र नागरिकों को मासिक पेंशन सहायता।",
    portalUrl: "https://sspy-up.gov.in/",
  },
  {
    id: "kisan",
    name: "पीएम किसान सम्मान निधि एवं IFFCO सहकारिता",
    englishName: "PM-KISAN & Cooperative",
    summary: "पात्र किसानों को वार्षिक आर्थिक सहायता एवं सहकारी समिति से उर्वरक उपलब्धता।",
    portalUrl: "https://pmkisan.gov.in/",
  },
] as const;

export const TEMPLE_HIGHLIGHTS = [
  {
    name: "श्री डीह बाबा मंदिर, ग्राम पटना",
    location: "ग्राम पटना, बड़हलगंज",
    detail: "ग्राम पटना का प्रमुख एवं प्राचीन आस्था केंद्र।",
    image: "/images/shri-deeh-baba-mandir-patna.png",
  },
  {
    name: "पटना घाट मंदिर एवं पंचायत परिसर",
    location: "पटना घाट, राप्ती नदी तट",
    detail: "राप्ती नदी तट एवं ग्राम पंचायत परिसर के समीप स्थित मंदिर।",
    image: "/images/school-mandir.png",
  },
  {
    name: "पटना घाट चौक हनुमान मंदिर",
    location: "SH-72 / पटना घाट चौक",
    detail: "पटना घाट चौक पर स्थित स्थानीय मंदिर एवं श्रद्धालु केंद्र।",
    image: "/images/patna-ghat-chowk-hanuman-mandir.png",
  },
] as const;

export const EMERGENCY_HELPLINES_HI = [
  { label: "आपातकालीन पुलिस / सहायता", number: "112" },
  { label: "एम्बुलेंस सेवा", number: "108" },
  { label: "बड़हलगंज थाना (CUG)", number: "9454403501" },
  { label: "विद्युत (बिजली) हेल्पलाइन", number: "1912" },
  { label: "महिला हेल्पलाइन", number: "1090" },
  { label: "अग्निशमन (फायर)", number: "101" },
] as const;

export const MERI_PANCHAYAT_META = {
  gpName: "Patana",
  gpLgdCode: "66034",
  blockName: "Barhalganj",
  blockLgdCode: "1752",
  districtName: "Gorakhpur",
  districtLgdCode: "139",
  state: "Uttar Pradesh",
  totalVillages: 8,
  totalPopulation: 2718,
  electedRepresentativesStatus: "No Representatives Available (MeriPanchayat)",
  portalSource: "MeriPanchayat · Ministry of Panchayati Raj, GoI (NIC)",
  portalUrl: "https://meripanchayat.gov.in/",
} as const;

export const PANCHAYAT_VILLAGES = [
  "Patana",
  "Gyankol",
  "Jayram Kol",
  "Kol Khas Mustakil",
  "Parasia Math Marawa",
  "Parsiya Jadid",
  "Sauraha",
  "Tal Sonavah",
] as const;

export const PANCHAYAT_VILLAGE_DETAILS = [
  { name: "Patana", lgdCode: "188130", population: 2142 },
  { name: "Kol Khas Mustakil", lgdCode: "188132", population: 423 },
  { name: "Gyankol", lgdCode: "188131", population: 90 },
  { name: "Tal Sonavah", lgdCode: "188135", population: 63 },
  { name: "Jayram Kol", lgdCode: "188133", population: 0 },
  { name: "Parasia Math Marawa", lgdCode: "188134", population: 0 },
  { name: "Parsiya Jadid", lgdCode: "188136", population: 0 },
  { name: "Sauraha", lgdCode: "188137", population: 0 },
] as const;

export const PANCHAYAT_INFRASTRUCTURE = [
  { label: "Panchayat Bhawan (PB)", available: true },
  { label: "Computer / Laptop / Printers / Scanner in PB", available: true },
  { label: "Internet Service in Panchayat Bhawan", available: true },
  { label: "Panchayat Library", available: false },
  { label: "Common Service Centre (CSC)", available: false },
] as const;

export const PANCHAYAT_COMMITTEES = [
  { sNo: 1, name: "Nutrition Committee", chairperson: "Not Registered", members: 0 },
  { sNo: 2, name: "Planning and Development Committee", chairperson: "Not Registered", members: 0 },
  { sNo: 3, name: "Social Justice Standing Committee", chairperson: "Not Registered", members: 0 },
  { sNo: 4, name: "Education Committee", chairperson: "Not Registered", members: 0 },
  { sNo: 5, name: "Sanitation Committee (VHNSC)", chairperson: "Not Registered", members: 0 },
  { sNo: 6, name: "General Standing Committee", chairperson: "Not Registered", members: 0 },
  { sNo: 7, name: "Disaster Management Committee", chairperson: "Not Registered", members: 0 },
  { sNo: 8, name: "Village Health Committee", chairperson: "Not Registered", members: 0 },
] as const;

export const PANCHAYAT_ASSETS = [
  {
    sNo: 1,
    name: "Drainage Construction1",
    category: "Liquid Waste Management / Drainage channel",
    creationMode: "Not Available",
    createdOn: "8 mons 27 days ago",
    ownership: "Private",
  },
  {
    sNo: 2,
    name: "Creation Of A New Source Of Drinking Water1",
    category: "Water Sources & Structures / Water supply pipe line",
    creationMode: "Not Available",
    createdOn: "11 mons 5 days ago",
    ownership: "Private",
  },
  {
    sNo: 3,
    name: "Construction Of Roads1",
    category: "Roads, Bridges & Culverts / Road CC",
    creationMode: "Not Available",
    createdOn: "1 year 2 mons 5 days ago",
    ownership: "Private",
  },
  {
    sNo: 4,
    name: "Construction Of Roads1",
    category: "Roads, Bridges & Culverts / Road CC",
    creationMode: "Not Available",
    createdOn: "1 year 2 mons 5 days ago",
    ownership: "Private",
  },
  {
    sNo: 5,
    name: "Construction Of Roads1",
    category: "Roads, Bridges & Culverts / Road CC",
    creationMode: "Not Available",
    createdOn: "1 year 2 mons 5 days ago",
    ownership: "Private",
  },
  {
    sNo: 6,
    name: "Construction Of Roads1",
    category: "Roads, Bridges & Culverts / Road CC",
    creationMode: "Not Available",
    createdOn: "1 year 2 mons 5 days ago",
    ownership: "Private",
  },
  {
    sNo: 7,
    name: "Water Sources & Structures",
    category: "Water Sources & Structures / Hand pump",
    creationMode: "Construction",
    createdOn: "3 years 2 mons 5 days ago",
    ownership: "Private",
  },
] as const;

export const NEARBY_HIGHLIGHTS = [
  {
    name: "Shuklapuri",
    detail: "On Ram Janki Marg between Barhalganj and Gola Bazar; home to a 100+ year old post office.",
  },
  {
    name: "Gahira Ghat",
    detail: "Neighboring ghat village in Gola Tehsil.",
  },
  {
    name: "Gola Bazar (26.3472°N, 83.3542°E)",
    detail: "Known for its gold market near the Saryu River.",
  },
  {
    name: "Barhalganj Bazaar",
    detail: "Famous regionally for saree and handloom trade along NH-29 & NH-227A.",
  },
] as const;

export const MAP_POINTS: readonly MapPoint[] = [
  {
    id: "patna-ghat",
    name: "Patna Ghat & Ugrasen Setu",
    category: "ghat",
    lat: 26.3024481,
    lng: 83.6520065,
    area: "Gorakhpur–Deoria Border",
    note: "Rapti River bridge on Ram Janki Marg (NH-227A).",
  },
  {
    id: "patna-mandir-panchayat",
    name: "Patna Ghat Mandir & Panchayat Office",
    category: "temple",
    lat: 26.3037859,
    lng: 83.6508713,
    area: "Patna Ghat",
    note: "Local Mandir & Gram Panchayat Bhawan / Office seen on Google Street View.",
  },
  {
    id: "patna-chauraha",
    name: "Patna Chauraha",
    category: "town",
    lat: 26.2855,
    lng: 83.5141,
    area: "Barhalganj Town",
    note: "Start of Patnaghat Road; local reviews mention Shri Ram Parshuram Chauraha.",
  },
  {
    id: "union-bank",
    name: "Union Bank of India (Patnaghat Rd)",
    category: "bank",
    lat: 26.2858,
    lng: 83.5127,
    area: "Patnaghat Chauraha",
    note: "IFSC: UBIN0546305 · Post Barhalganj, PIN 273402.",
  },
  {
    id: "muktipath",
    name: "Muktipath & Panchmukhi Hanuman Mandir",
    category: "temple",
    lat: 26.2798,
    lng: 83.5144,
    area: "Saryu River Bank",
    note: "On Saryu bank; reviews note it lies on the Sarnath–Gorakhpur Buddha Circuit.",
  },
  {
    id: "jaleshwar-nath",
    name: "Baba Jaleshwar Nath Temple",
    category: "temple",
    lat: 26.2842,
    lng: 83.5082,
    area: "Barhalganj",
    note: "Prominent local Shiva temple in Barhalganj town.",
  },
  {
    id: "maa-durga",
    name: "Maa Durga Mandir, Badhyatikur",
    category: "temple",
    lat: 26.3126,
    lng: 83.5138,
    area: "Badhyatikur",
    note: "Devi temple north of Barhalganj town.",
  },
  {
    id: "durgawati-hospital",
    name: "Durgawati Hospital",
    category: "health",
    lat: 26.2918,
    lng: 83.5042,
    area: "Near Bus Stand",
    note: "Healthcare facility near Barhalganj bus stand.",
  },
  {
    id: "bindu-hospital",
    name: "Bindu Hospital",
    category: "health",
    lat: 26.2821,
    lng: 83.5136,
    area: "Doharighat Road",
    note: "Hospital on Doharighat Road, Barhalganj.",
  },
  {
    id: "path-finder",
    name: "Path Finder School",
    category: "school",
    lat: 26.2857,
    lng: 83.5152,
    area: "Barhalganj",
    note: "Local school near Patna Chauraha.",
  },
  {
    id: "dhaba",
    name: "Dhaba / Restaurant",
    category: "food",
    lat: 26.2846,
    lng: 83.5066,
    area: "Near Patna Chauraha",
    note: "Roadside eatery near Patna Chauraha.",
  },
];

export const STREET_VIEW_URL =
  "https://www.google.com/maps/@26.3037451,83.6510682,92a,75y,242.22h,90t/data=!3m7!1e1!3m5!1s1LULy9ymDnydmpKYoUYSvQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0%26panoid%3D1LULy9ymDnydmpKYoUYSvQ%26yaw%3D242.2205367885307!7i13312!8i6656?entry=ttu";

export const PATNA_STREET_VIEW_IMAGE = "/images/composite-school-patna.jpg";

export interface StreetViewSpot {
  id: string;
  title: string;
  coords: string;
  image: string;
  mapsUrl: string;
}

export const STREET_VIEW_GALLERY: readonly StreetViewSpot[] = [
  {
    id: "sv-1",
    title: "Composite Uchch Prathmik Vidyalaya, Patna",
    coords: "26.3037°N, 83.6511°E",
    image:
      "/images/composite-school-patna.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3037451,83.6510682,92a,90y,139.48h,94.49t/data=!3m7!1e1!3m5!1s1LULy9ymDnydmpKYoUYSvQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-4.489488420303516%26panoid%3D1LULy9ymDnydmpKYoUYSvQ%26yaw%3D139.47863602705928!7i13312!8i6656?entry=ttu",
  },
  {
    id: "sv-2",
    title: "Patna Mandir & School Courtyard",
    coords: "26.3038°N, 83.6509°E",
    image:
      "/images/patna-mandir-courtyard.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3037859,83.6508713,91a,75y,224.7h,83.19t/data=!3m7!1e1!3m5!1sLRx5A3TxXK6eco7R3LomSA!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D6.807651730655039%26panoid%3DLRx5A3TxXK6eco7R3LomSA%26yaw%3D224.70396668058189!7i13312!8i6656?entry=ttu",
  },
  {
    id: "sv-3",
    title: "Rapti Riverbank & Ghat Ground",
    coords: "26.3039°N, 83.6503°E",
    image:
      "/images/patna-ghat-riverbank.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3038811,83.6502715,90a,75y,199.39h,81.84t/data=!3m7!1e1!3m5!1sVsjygOjZkTltHycU7pSzVQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D8.155868457437677%26panoid%3DVsjygOjZkTltHycU7pSzVQ%26yaw%3D199.3885274993502!7i13312!8i6656?entry=ttu",
  },
  {
    id: "sv-4",
    title: "Patna Village Asthan & Brick Homes",
    coords: "26.3039°N, 83.6503°E",
    image:
      "/images/patna-village-shrine.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3038811,83.6502715,90a,75y,68.77h,108.38t/data=!3m7!1e1!3m5!1sVsjygOjZkTltHycU7pSzVQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-18.375083207578058%26panoid%3DVsjygOjZkTltHycU7pSzVQ%26yaw%3D68.77382505453377!7i13312!8i6656?entry=ttu",
  },
  {
    id: "sv-5",
    title: "Patna Ghat Approach Road & Fields",
    coords: "26.3051°N, 83.6559°E",
    image:
      "/images/patna-ghat-approach-road.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3051446,83.6559353,93a,75y,305.78h,94.66t/data=!3m10!1e1!3m8!1s29S52G2lFYyJ873CKY0qgA!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-4.660032912408127%26panoid%3D29S52G2lFYyJ873CKY0qgA%26yaw%3D305.78375623575823!7i13312!8i6656!9m2!1b1!2i25?entry=ttu",
  },
  {
    id: "sv-6",
    title: "Patna Paddy Fields & Village Road",
    coords: "26.3076°N, 83.6547°E",
    image:
      "/images/patna-paddy-fields-road.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3075908,83.6547435,90a,75y,236.78h,100.61t/data=!3m10!1e1!3m8!1s7uxE4A2okqoErguOZaznNg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-10.610347392337772%26panoid%3D7uxE4A2okqoErguOZaznNg%26yaw%3D236.7755190363576!7i13312!8i6656!9m2!1b1!2i25?entry=ttu",
  },
  {
    id: "sv-7",
    title: "Patna Village Crossroads & Crops",
    coords: "26.3078°N, 83.6524°E",
    image:
      "/images/patna-village-crossroads.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3078377,83.6524268,89a,75y,146.8h,98.92t/data=!3m10!1e1!3m8!1sJvQM9QinN_Xq2HkkK50YQw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-8.918313542126313%26panoid%3DJvQM9QinN_Xq2HkkK50YQw%26yaw%3D146.79644732561093!7i13312!8i6656!9m2!1b1!2i25?entry=ttu",
  },
  {
    id: "sv-8",
    title: "Patna Gaav Shaded Concrete Lane",
    coords: "26.3075°N, 83.6525°E",
    image:
      "/images/patna-gaav-shaded-lane.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3075339,83.6525267,89a,75y,181.69h,104.25t/data=!3m10!1e1!3m8!1s2KIcvXDXq8hg1SvmnEx1Qg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-14.252208727583891%26panoid%3D2KIcvXDXq8hg1SvmnEx1Qg%26yaw%3D181.69265743476063!7i13312!8i6656!9m2!1b1!2i25?entry=ttu",
  },
  {
    id: "sv-9",
    title: "Patna Village Homes & Neem Tree",
    coords: "26.3070°N, 83.6524°E",
    image:
      "/images/patna-village-homes-neem-tree.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3069771,83.6524038,90a,75y,181.69h,104.25t/data=!3m10!1e1!3m8!1sGgwo_YmO_OK_VGPKYw8e6Q!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-14.252208727583891%26panoid%3DGgwo_YmO_OK_VGPKYw8e6Q%26yaw%3D181.69265743476063!7i13312!8i6656!9m2!1b1!2i25?entry=ttu",
  },
  {
    id: "sv-10",
    title: "Patna Gaav Brick Houses & Solar Pole",
    coords: "26.3068°N, 83.6523°E",
    image:
      "/images/patna-gaav-brick-houses.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3068085,83.652343,90a,75y,7.65h,94.89t/data=!3m7!1e1!3m5!1sfOLGDO3dkFhyCD-oIMBwoQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-4.888090086687484%26panoid%3DfOLGDO3dkFhyCD-oIMBwoQ%26yaw%3D7.647947310219195!7i13312!8i6656?entry=ttu",
  },
  {
    id: "sv-11",
    title: "Patna Gaav Transformer & Rural Lane",
    coords: "26.3068°N, 83.6523°E",
    image:
      "/images/patna-gaav-transformer-lane.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3068085,83.652343,90a,75y,192.04h,110.8t/data=!3m10!1e1!3m8!1sfOLGDO3dkFhyCD-oIMBwoQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-20.801876898857202%26panoid%3DfOLGDO3dkFhyCD-oIMBwoQ%26yaw%3D192.03540846523063!7i13312!8i6656!9m2!1b1!2i25?entry=ttu",
  },
  {
    id: "sv-12",
    title: "Patna Ghat Water Tank & River Pond",
    coords: "26.3024°N, 83.6519°E",
    image:
      "/images/patna-ghat-water-tank-pond.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3024327,83.6519255,92a,75y,328.7h,110.26t/data=!3m10!1e1!3m8!1sqsIpzyf_so_r-plDk4wS2A!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-20.25944536056292%26panoid%3DqsIpzyf_so_r-plDk4wS2A%26yaw%3D328.70398057757535!7i13312!8i6656!9m2!1b1!2i25?entry=ttu",
  },
  {
    id: "sv-13",
    title: "Ram Janki Marg Gate & Roadside Shops",
    coords: "26.3023°N, 83.6523°E",
    image:
      "/images/patna-ghat-highway-gate.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3023413,83.6523282,92a,75y,312.05h,104.83t/data=!3m10!1e1!3m8!1sZ332nijoZp5uFkNVguwazQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-14.829692338096805%26panoid%3DZ332nijoZp5uFkNVguwazQ%26yaw%3D312.05122773014546!7i13312!8i6656!9m2!1b1!2i25?entry=ttu",
  },
  {
    id: "sv-14",
    title: "IFFCO Sadhan Sahkari Samiti, Patna",
    coords: "26.3034°N, 83.6523°E",
    image:
      "/images/iffco-sahkari-samiti-patna.jpg",
    mapsUrl:
      "https://www.google.com/maps/place/%E0%A4%B8%E0%A4%B0%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%A4%E0%A5%80+%E0%A4%95%E0%A5%8D%E0%A4%B2%E0%A4%BE%E0%A4%B8%E0%A5%87%E0%A4%9C/@26.3034421,83.6523305,92a,75y,287.78h,98.01t/data=!3m7!1e1!3m5!1solTJRxdE8eJs8igkCLW3PA!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-8.012025393419066%26panoid%3DolTJRxdE8eJs8igkCLW3PA%26yaw%3D287.78494310907473!7i13312!8i6656!4m6!3m5!1s0x3993d4ea749d8111:0xa8ae624b7ce04e87!8m2!3d26.3031322!4d83.6522457!16s%2Fg%2F11vz4knjc8?entry=ttu",
  },
  {
    id: "sv-15",
    title: "Patna School Boundary & Tricolor Flag",
    coords: "26.3036°N, 83.6522°E",
    image:
      "/images/patna-school-boundary-flag.jpg",
    mapsUrl:
      "https://www.google.com/maps/place/%E0%A4%B8%E0%A4%B0%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%A4%E0%A5%80+%E0%A4%95%E0%A5%8D%E0%A4%B2%E0%A4%BE%E0%A4%B8%E0%A5%87%E0%A4%9C/@26.3036179,83.652164,92a,75y,265.47h,101.57t/data=!3m7!1e1!3m5!1sA5BdqYga3yJjsNt0QZQ7rg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-11.567490786351755%26panoid%3DA5BdqYga3yJjsNt0QZQ7rg%26yaw%3D265.46512820618983!7i13312!8i6656!4m6!3m5!1s0x3993d4ea749d8111:0xa8ae624b7ce04e87!8m2!3d26.3031322!4d83.6522457!16s%2Fg%2F11vz4knjc8?entry=ttu",
  },
  {
    id: "sv-16",
    title: "Patna Mandir & Panchayat Campus",
    coords: "26.3038°N, 83.6509°E",
    image:
      "/images/patna-mandir-panchayat-campus.jpg",
    mapsUrl:
      "https://www.google.com/maps/@26.3037859,83.6508713,91a,75y,199.65h,119.19t/data=!3m7!1e1!3m5!1sLRx5A3TxXK6eco7R3LomSA!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-29.18766702898685%26panoid%3DLRx5A3TxXK6eco7R3LomSA%26yaw%3D199.64999098940646!7i13312!8i6656?entry=ttu",
  },
];

export const VERIFIED_SCHOOLS = [
  {
    name: "सरस्वती क्लासेज (Saraswati Classes)",
    type: "Coaching & Education Center (26.3031°N, 83.6522°E)",
    location: "Patna Ghat, Barhalganj",
    source: "Google Maps",
  },
  {
    name: "Composite PMV Patna",
    type: "Govt. Composite School (Primary to Upper Primary)",
    location: "Patna, Barhalganj Block",
    source: "stackschools.com",
  },
  {
    name: "Prabhawati Public School, Patna",
    type: "Co-ed Private Primary School (est. ~2012)",
    location: "Patna, Barhalganj",
    source: "schools.org.in",
  },
  {
    name: "B.S. Public School, Patnaghat",
    type: "Public School",
    location: "Patnaghat, Barhalganj",
    source: "schools.org.in / Facebook",
  },
  {
    name: "Path Finder School",
    type: "School (26.2857°N, 83.5152°E)",
    location: "Near Patna Chauraha, Barhalganj",
    source: "Google Places",
  },
  {
    name: "Shabnam Memorial Primary / Inter College",
    type: "Primary to Higher Secondary",
    location: "Near Chillupar & Patna Chauraha",
    source: "justdial.com",
  },
] as const;

export const VERIFIED_MANDIRS = [
  {
    name: "Patna Ghat Mandir & Panchayat Office",
    detail: "Local Mandir & Gram Panchayat Bhawan / Office on Street View",
    coords: "26.3038°N, 83.6509°E",
  },
  {
    name: "Muktipath & Panchmukhi Hanuman Mandir",
    detail: "Saryu River Bank · Buddha Circuit (Sarnath–Gorakhpur route)",
    coords: "26.2798°N, 83.5144°E",
  },
  {
    name: "Baba Jaleshwar Nath Temple",
    detail: "Prominent Shiva Mandir in Barhalganj town",
    coords: "26.2842°N, 83.5082°E",
  },
  {
    name: "Maa Durga Mandir, Badhyatikur",
    detail: "Devi Temple north of Barhalganj",
    coords: "26.3126°N, 83.5138°E",
  },
  {
    name: "Local Ghat Mandirs & Deeh Baba Asthan",
    detail: "Neighborhood Hanuman, Shiva & Deeh Baba shrines along Patnaghat",
    coords: "Patnaghat / Barhalganj",
  },
] as const;

export const MELAS_AND_FESTIVALS = [
  {
    name: "Saryu Mahotsav & Deepdaan",
    detail: "Grand riverfront celebration with large-scale deepdaan at Muktipath, Barhalganj (~60 km from Gorakhpur HQ).",
    source: "ETV Bharat / BuddhaDarshan",
  },
  {
    name: "Kartik Purnima, Makar Sankranti & Shivaratri",
    detail: "Major bathing fairs (melas) along the Saryu / Ghaghra ghats in Barhalganj.",
    source: "ETV Bharat",
  },
  {
    name: "Vivah Panchami Parikrama",
    detail: "Annual Ram-Sita baraat parikrama along NH-227A (Ram Janki Marg) via Derwa / Ramnagar Dumri.",
    source: "Research File",
  },
] as const;

export const PENDING_CHECKLIST = [
  "Patna Ghat ke apne mandir, mela, haat-din aur local bus/tempo routes",
  "Census 'Patana' gaav = Patna Ghat ka official confirmation",
  "Literacy rate (57.14% vs 66.27%) ka official Census PDF se milaan",
  "Ram Janki Marg (NH-227A) aur Ugrasen Setu ki current repair/traffic sthiti",
  "Patna Chauraha renaming (Shri Ram Parshuram Chauraha) ka official notification",
  "Gaav ki asli photos, drone video aur local survey data",
] as const;

export const PANCHAYAT_LEADERSHIP = [
  {
    id: "pradhan-pratinidhi",
    role: "Pradhan Pratinidhi (प्रधान प्रतिनिधि)",
    name: "Sanjay Kumar Gupta (संजय कुमार गुप्ता)",
    detail: "Gram Pradhan Representative of Gram Panchayat Patna (near Patnaghat police outpost)",
    contact: "Dainik Bhaskar (19 May 2026)",
    source: "Dainik Bhaskar",
    verified: true,
  },
  {
    id: "sachiv",
    role: "Gram Panchayat Sachiv (पंचायत सचिव)",
    name: "Yogendra Saroj (योगेंद्र सरोज)",
    detail: "Panchayat Secretary · Patna Gram Panchayat, Barhalganj · PIN 273402",
    contact: "9696886281",
    source: "panchayatiraj.up.nic.in",
    verified: true,
  },
  {
    id: "sachiv-meripanchayat",
    role: "Panchayat Secretary (Office of Sachiv)",
    name: "Sherajuddin Ansari",
    detail: "Listed under Staff & Panchayat Official on MeriPanchayat · Serajbhai25@gmail.com",
    contact: "75XXXXXX64",
    source: "MeriPanchayat (GoI)",
    verified: true,
  },
  {
    id: "purv-pradhan",
    role: "Purv Pradhan (पूर्व प्रधान)",
    name: "Hriday Shankar Singh (हृदय शंकर सिंह)",
    detail: "Demanded a new parallel 2-lane bridge at Ugrasen Setu (Patna Ghat)",
    contact: "Amar Ujala (28 Oct 2026)",
    source: "Amar Ujala",
    verified: true,
  },
] as const;

export const VILLAGE_PEOPLE_SLOTS = [
  {
    id: "elders",
    category: "Samajik & Varishtha",
    title: "Gaav ke Varishtha & Samajsevi",
    subtitle: "Patna Ghat & Gram Panchayat ke sammanit buzurg aur samajsevi",
  },
  {
    id: "education",
    category: "Shiksha",
    title: "Teachers & Shiksha Kendra",
    subtitle: "B.S. Public School Patnaghat, Path Finder School & local shikshak",
  },
  {
    id: "ghat-seva",
    category: "Sanskriti & Ghat",
    title: "Mandir Pujari & Ghat Sevak",
    subtitle: "Rapti ghat, Muktipath aur local mandir ke pramukh log",
  },
  {
    id: "youth",
    category: "Yuva & Vyapar",
    title: "Yuva, Khel & Vyapari",
    subtitle: "Barhalganj–Patnaghat bazaar, handloom, aur khel-kood ke yuva",
  },
] as const;

export const BRIDGE_VIDEOS = {
  youtubeId: "fFJe2KWY_pg",
  youtubeUrl: "https://www.youtube.com/watch?v=fFJe2KWY_pg",
  youtubeEmbedUrl: "https://www.youtube.com/embed/fFJe2KWY_pg",
  youtubeThumb: "/images/ugrasen-setu-rapti-river-span.png",
  facebookRepairUrl:
    "https://www.facebook.com/61586991676039/videos/%E0%A4%95%E0%A4%AA%E0%A4%B0%E0%A4%B5%E0%A4%BE%E0%A4%B0-%E0%A4%B8%E0%A5%87-%E0%A4%AC%E0%A4%A1%E0%A4%BC%E0%A4%B9%E0%A4%B2%E0%A4%97%E0%A4%82%E0%A4%9C-%E0%A4%95%E0%A5%8B-%E0%A4%9C%E0%A5%8B%E0%A4%A1%E0%A4%BC%E0%A4%A8%E0%A5%87-%E0%A4%B5%E0%A4%BE%E0%A4%B2%E0%A4%BE-%E0%A4%B6%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%89%E0%A4%97%E0%A5%8D%E0%A4%B0%E0%A4%B8%E0%A5%87%E0%A4%A8-%E0%A4%B8%E0%A4%BF%E0%A4%82%E0%A4%B9-%E0%A4%B8%E0%A5%87%E0%A4%A4%E0%A5%81-%E0%A4%AA%E0%A4%B0-%E0%A4%B0%E0%A4%BF%E0%A4%AA%E0%A5%87%E0%A4%AF%E0%A4%B0%E0%A4%BF%E0%A4%82%E0%A4%97-%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8D%E0%A4%AF-%E0%A4%B6%E0%A5%81%E0%A4%B0%E0%A5%82/1572445907990708/",
  instagramMuktipathUrl: "https://www.instagram.com/popular/mukti-path-barhalganj/",
  googleShareUrl: "https://share.google/41At2edzF3ccRRhEj",
} as const;

export const LOCAL_MEDIA = {
  videoUrl: "/videos/patna-ghat-promo.mp4",
  tourVideoUrl: "/videos/patna-ghat-360-tour.mp4",
  heroVideoUrl: "/videos/patna-ghat-hero-streetview.mp4",
  images: [
    {
      title: "Patna Ghat & Rapti Visual 3",
      src: "/images/patna-ghat-view-3.png",
    },
    {
      title: "Patna Ghat & Rapti Visual 4",
      src: "/images/patna-ghat-view-4.png",
    },
  ],
} as const;

export const SOURCES = [
  { name: "MeriPanchayat (MoPR / NIC)", url: "https://meripanchayat.gov.in/" },
  { name: "gorakhpur.nic.in", url: "https://gorakhpur.nic.in/" },
  { name: "census2011.co.in", url: "https://www.census2011.co.in/" },
  { name: "villageinfo.in", url: "https://villageinfo.in/" },
  { name: "villagemaps.in", url: "https://villagemaps.in/" },
  { name: "Amar Ujala", url: "https://www.amarujala.com/" },
  { name: "Wikipedia (NH 227A / Barhalganj)", url: "https://en.wikipedia.org/wiki/National_Highway_227A_(India)" },
  { name: "ClearTax IFSC", url: "https://cleartax.in/" },
  { name: "Google Places", url: STREET_VIEW_URL },
] as const;

export const SCREENSHOT_GALLERY = [
  {
    id: "shot-00",
    title: "Panchayat Bhawan (Gram Sachivalaya), Patna",
    src: "/images/gram-sachivalaya-patna.jpg",
  },
  {
    id: "shot-01",
    title: "B.S. Public School Patnaghat & Bus",
    src: "/images/bs-public-school-patnaghat.png",
  },
  {
    id: "shot-02",
    title: "Turkwaliya Green Wetland & Fields",
    src: "/images/turkwaliya-green-wetland.png",
  },
  {
    id: "shot-03",
    title: "Patna Ghat Rural Road & Pond",
    src: "/images/patna-ghat-rural-road-pond.png",
  },
  {
    id: "shot-04",
    title: "Kaparwar–Barhalganj Rd, Turkwaliya",
    src: "/images/kaparwar-barhalganj-road-turkwaliya.png",
  },
  {
    id: "shot-05",
    title: "SH-72 Patna Ghat Mandir",
    src: "/images/sh72-patna-ghat-mandir.png",
  },
  {
    id: "shot-06",
    title: "Adarsh Police Chowki Patna Ghat",
    src: "/images/adarsh-police-chowki-patna-ghat.png",
  },
  {
    id: "shot-07",
    title: "SH-72 Patna Ghat Chowk",
    src: "/images/sh72-patna-ghat-chowk.png",
  },
  {
    id: "shot-08",
    title: "Ugrasen Setu Bridge Approach (SH-72)",
    src: "/images/ugrasen-setu-bridge-sh72.png",
  },
  {
    id: "shot-09",
    title: "Ugrasen Setu Rapti River Span",
    src: "/images/ugrasen-setu-rapti-river-span.png",
  },
  {
    id: "shot-10",
    title: "Kaparwar–Barhalganj Rd Village Homes",
    src: "/images/kaparwar-road-village-homes.png",
  },
  {
    id: "shot-11",
    title: "Distaulia SH-72 Patna Gate Approach",
    src: "/images/distaulia-sh72-patna-gate-approach.png",
  },
  {
    id: "shot-12",
    title: "Distaulia Patna Welcome Arch",
    src: "/images/distaulia-patna-welcome-arch.png",
  },
  {
    id: "shot-13",
    title: "Distaulia Riverfront Pond & Water Tank",
    src: "/images/distaulia-riverfront-water-tank.png",
  },
  {
    id: "shot-14",
    title: "IFFCO Sadhan Sahkari Samiti, Turkwaliya",
    src: "/images/iffco-sadhan-sahkari-samiti-turkwaliya.png",
  },
  {
    id: "shot-15",
    title: "Turkwaliya School Boundary Wall",
    src: "/images/turkwaliya-school-wall-lane.png",
  },
  {
    id: "shot-16",
    title: "Turkwaliya Panchayat & School Gate",
    src: "/images/turkwaliya-panchayat-gate.png",
  },
  {
    id: "shot-17",
    title: "Patna Mandir Courtyard & Wall",
    src: "/images/patna-mandir-courtyard-wall.png",
  },
  {
    id: "shot-18",
    title: "Composite School Patna Main Gate",
    src: "/images/composite-school-patna-gate.png",
  },
  {
    id: "shot-19",
    title: "Patna Mandir Shikhara & Trees",
    src: "/images/patna-mandir-shikhara-trees.png",
  },
  {
    id: "shot-20",
    title: "Patna Ghat Grassy Ground & Rapti",
    src: "/images/patna-ghat-grassy-ground.png",
  },
  {
    id: "shot-21",
    title: "Shri Deeh Baba Mandir, Gram Patna",
    src: "/images/shri-deeh-baba-mandir-patna.png",
  },
  {
    id: "shot-22",
    title: "Pauharia Village Lane & Homes",
    src: "/images/pauharia-village-lane-homes.png",
  },
  {
    id: "shot-23",
    title: "Pauharia Paddy Field Road",
    src: "/images/pauharia-paddy-field-road.png",
  },
  {
    id: "shot-24",
    title: "Pauharia Curved Village Road",
    src: "/images/pauharia-curved-road-trees.png",
  },
  {
    id: "shot-25",
    title: "Pauharia Brick Lane & School Van",
    src: "/images/pauharia-brick-lane-van.png",
  },
  {
    id: "shot-26",
    title: "Pauharia Green Fields & Path",
    src: "/images/pauharia-fields-concrete-path.png",
  },
] as const;
