import { promises as fs } from "fs";
import path from "path";

export interface RepresentativeRecord {
  id: string;
  nameHi: string;
  nameEn: string;
  roleHi: string;
  roleEn: string;
  category: "PRADHAN" | "MEMBER" | "SECRETARY" | "FORMER";
  contactPublic?: string | null;
  emailPublic?: string | null;
  photoUrl?: string | null;
  sourceLabel: string;
  isVerified: boolean;
}

export interface DevelopmentProjectRecord {
  id: string;
  titleHi: string;
  titleEn: string;
  descriptionHi: string;
  descriptionEn: string;
  category: "ROADS" | "WATER" | "LIGHTS" | "SANITATION" | "OTHER";
  status: "COMPLETED" | "ONGOING" | "PROPOSED";
  locationHi?: string | null;
  locationEn?: string | null;
  budgetText?: string | null;
  sourceLabel?: string | null;
  createdAt: string;
}

export interface SchemeRecord {
  id: string;
  titleHi: string;
  titleEn: string;
  descriptionHi: string;
  descriptionEn: string;
  eligibilityHi: string;
  eligibilityEn: string;
  documentsHi: string;
  documentsEn: string;
  benefitsHi: string;
  benefitsEn: string;
  applicationHi: string;
  applicationEn: string;
  category: "AWAS" | "MGNREGA" | "PENSION" | "OTHER";
  officialUrl: string;
  lastUpdatedAt: string;
}

export interface MeetingRecord {
  id: string;
  titleHi: string;
  titleEn: string;
  agendaHi: string;
  agendaEn: string;
  proceedingsHi?: string | null;
  proceedingsEn?: string | null;
  venueHi: string;
  venueEn: string;
  meetingDate: string;
  status: "UPCOMING" | "COMPLETED" | "CANCELLED";
  externalUrl?: string | null;
}

export interface NoticeRecord {
  id: string;
  titleHi: string;
  titleEn: string;
  descriptionHi: string;
  descriptionEn: string;
  category: "NOTICE" | "ANNOUNCEMENT" | "CIRCULAR";
  attachmentUrl?: string | null;
  publishedAt: string;
  isPinned: boolean;
}

export interface GalleryMediaRecord {
  id: string;
  categorySlug: string;
  mediaType: "IMAGE" | "VIDEO" | "YOUTUBE";
  url: string;
  thumbnailUrl?: string | null;
  captionHi: string;
  captionEn: string;
  uploadedAt: string;
}

export interface SchoolRecord {
  id: string;
  nameHi: string;
  nameEn: string;
  level: string;
  descriptionHi: string;
  descriptionEn: string;
  facilitiesHi: string;
  facilitiesEn: string;
  addressHi: string;
  addressEn: string;
  photoUrl?: string | null;
  sourceLabel: string;
}

export interface TempleRecord {
  id: string;
  nameHi: string;
  nameEn: string;
  descriptionHi: string;
  descriptionEn: string;
  locationHi: string;
  locationEn: string;
  photoUrl?: string | null;
  festivalsHi: string;
  festivalsEn: string;
}

export interface ComplaintRecord {
  id: string;
  trackingCode: string;
  citizenName: string;
  citizenPhone: string;
  villageName: string;
  type: "COMPLAINT" | "SUGGESTION";
  category: string;
  subject: string;
  description: string;
  status: "SUBMITTED" | "UNDER_REVIEW" | "IN_PROGRESS" | "RESOLVED" | "REJECTED";
  remarksHi?: string;
  remarksEn?: string;
  createdAt: string;
}

export interface PortalStoreData {
  villageStats: {
    patanaPopulation2011: number;
    gpTotalPopulation: number;
    households: number;
    areaHectares: number;
    literacyRate: number;
    gpLgdCode: string;
    blockLgdCode: string;
    districtLgdCode: string;
    pinCode: string;
    villages: { nameHi: string; nameEn: string; lgdCode: string; population: number }[];
  };
  representatives: RepresentativeRecord[];
  projects: DevelopmentProjectRecord[];
  schemes: SchemeRecord[];
  meetings: MeetingRecord[];
  notices: NoticeRecord[];
  galleryCategories: { slug: string; nameHi: string; nameEn: string }[];
  galleryMedia: GalleryMediaRecord[];
  schools: SchoolRecord[];
  temples: TempleRecord[];
  importantLinks: {
    id: string;
    titleHi: string;
    titleEn: string;
    descriptionHi: string;
    descriptionEn: string;
    url: string;
    logoUrl?: string;
  }[];
  publicUtilities: {
    id: string;
    labelHi: string;
    labelEn: string;
    count: string;
  }[];
  infrastructure: {
    labelHi: string;
    labelEn: string;
    available: boolean;
  }[];
  committees: {
    sNo: number;
    nameHi: string;
    nameEn: string;
    chairHi: string;
    chairEn: string;
    members: number;
  }[];
  census2011: {
    totalPopulation: number;
    male: number;
    female: number;
    households: number;
    sexRatio: number;
    areaHectares: number;
    children0to6: number;
    boys0to6: number;
    girls0to6: number;
    scPopulation: number;
    scPercent: number;
    scMale: number;
    scFemale: number;
    literacyOverall: number;
    literacyMale: number;
    literacyFemale: number;
    literacyNoteHi: string;
    literacyNoteEn: string;
  };
  adminHierarchy: {
    districtAreaSqKm: number;
    districtPopulation: number;
    ruralPopulation: number;
    urbanPopulation: number;
    tehsils: number;
    blocks: number;
    gramSabhas: number;
    villages: number;
    tehsilBlocksHi: string;
    tehsilBlocksEn: string;
    townAreasHi: string[];
    townAreasEn: string[];
    blockGps: number;
    blockVillages: number;
    blockPop2001Hi: string;
    blockPop2001En: string;
    rivers: { nameHi: string; nameEn: string; km: number }[];
    nearbyAreas: { nameHi: string; nameEn: string; detailHi: string; detailEn: string }[];
  };
  highwayAndBridge: {
    routeHi: string;
    routeEn: string;
    culturalHi: string;
    culturalEn: string;
    update2021Hi: string;
    update2021En: string;
    expresswayHi: string;
    expresswayEn: string;
    bridgeAlertTitleHi: string;
    bridgeAlertTitleEn: string;
    bridgeAlertSourceHi: string;
    bridgeAlertSourceEn: string;
    bridgeAlertDetailHi: string;
    bridgeAlertDetailEn: string;
  };
  officialHelplines: {
    officeHi: string;
    officeEn: string;
    contact: string;
  }[];
  pradhanHistory: {
    id: string;
    termHi: string;
    termEn: string;
    nameHi: string;
    nameEn: string;
    statusHi: string;
    statusEn: string;
    isCurrent?: boolean;
  }[];
  emergencyContacts: {
    id: string;
    labelHi: string;
    labelEn: string;
    value: string;
    isEmergency: boolean;
  }[];
  complaints: ComplaintRecord[];
  settings: {
    siteTitleHi: string;
    siteTitleEn: string;
    taglineHi: string;
    taglineEn: string;
    contactEmail: string;
    officeAddressHi: string;
    officeAddressEn: string;
  };
}

const INITIAL_STORE: PortalStoreData = {
  villageStats: {
    patanaPopulation2011: 2142,
    gpTotalPopulation: 2718,
    households: 314,
    areaHectares: 140.89,
    literacyRate: 57.14,
    gpLgdCode: "66034",
    blockLgdCode: "1752",
    districtLgdCode: "139",
    pinCode: "273402",
    villages: [
      { nameHi: "पटना (Patana)", nameEn: "Patana", lgdCode: "188130", population: 2142 },
      { nameHi: "कोल खास मुस्तकिल", nameEn: "Kol Khas Mustakil", lgdCode: "188132", population: 423 },
      { nameHi: "ज्ञानकोल", nameEn: "Gyankol", lgdCode: "188131", population: 90 },
      { nameHi: "ताल सोनवाह", nameEn: "Tal Sonavah", lgdCode: "188135", population: 63 },
      { nameHi: "जयराम कोल", nameEn: "Jayram Kol", lgdCode: "188133", population: 0 },
      { nameHi: "परसिया मठ मरवा", nameEn: "Parasia Math Marawa", lgdCode: "188134", population: 0 },
      { nameHi: "परसिया जदीद", nameEn: "Parsiya Jadid", lgdCode: "188136", population: 0 },
      { nameHi: "सौरहा", nameEn: "Sauraha", lgdCode: "188137", population: 0 },
    ],
  },
  representatives: [
    {
      id: "rep-1",
      nameHi: "श्री एबीसी (Demo)",
      nameEn: "Mr. ABC (Sample)",
      roleHi: "ग्राम प्रधान / प्रतिनिधि",
      roleEn: "Gram Pradhan / Representative",
      category: "PRADHAN",
      contactPublic: "98XXXXXXXX",
      emailPublic: "pradhan.demo@patnagp.example",
      photoUrl: "/logos/rep-1.svg",
      sourceLabel: "Sample Data (Admin Editable)",
      isVerified: false,
    },
    {
      id: "rep-2",
      nameHi: "श्री एक्सवाईजेड (Demo)",
      nameEn: "Mr. XYZ (Sample)",
      roleHi: "ग्राम पंचायत सचिव",
      roleEn: "Gram Panchayat Secretary",
      category: "SECRETARY",
      contactPublic: "97XXXXXXXX",
      emailPublic: "sachiv.demo@patnagp.example",
      photoUrl: "/logos/rep-2.svg",
      sourceLabel: "Sample Data (Admin Editable)",
      isVerified: false,
    },
    {
      id: "rep-3",
      nameHi: "श्री पीक्यूआर (Demo)",
      nameEn: "Mr. PQR (Sample)",
      roleHi: "पंचायत सहायक / कंप्यूटर ऑपरेटर",
      roleEn: "Panchayat Sahayak / DEO",
      category: "SECRETARY",
      contactPublic: "96XXXXXXXX",
      emailPublic: "sahayak.demo@patnagp.example",
      photoUrl: "/logos/rep-3.svg",
      sourceLabel: "Sample Data (Admin Editable)",
      isVerified: false,
    },
    {
      id: "rep-4",
      nameHi: "श्री एलएमएन (Demo)",
      nameEn: "Mr. LMN (Sample)",
      roleHi: "पूर्व प्रधान",
      roleEn: "Former Pradhan",
      category: "FORMER",
      contactPublic: "95XXXXXXXX",
      emailPublic: "purva.demo@patnagp.example",
      photoUrl: "/logos/rep-4.svg",
      sourceLabel: "Sample Data (Admin Editable)",
      isVerified: false,
    },
  ],
  projects: [
    {
      id: "prj-1",
      titleHi: "नाली निर्माण कार्य (तरल अपशिष्ट प्रबंधन)",
      titleEn: "Drainage Channel Construction",
      descriptionHi: "MeriPanchayat परिसंपत्ति रजिस्टर में दर्ज नाली निर्माण कार्य।",
      descriptionEn: "Registered drainage channel construction work on MeriPanchayat Asset Register.",
      category: "SANITATION",
      status: "COMPLETED",
      locationHi: "ग्राम पंचायत पटना",
      locationEn: "Gram Panchayat Patna",
      sourceLabel: "MeriPanchayat Asset Register",
      createdAt: "2026-03-18",
    },
    {
      id: "prj-2",
      titleHi: "पेयजल पाइपलाइन एवं जल स्रोत निर्माण",
      titleEn: "Drinking Water Supply Pipeline",
      descriptionHi: "ग्रामीण पेयजल आपूर्ति हेतु पाइपलाइन एवं जल संरचना कार्य।",
      descriptionEn: "Drinking water supply pipeline and water structure installation.",
      category: "WATER",
      status: "COMPLETED",
      locationHi: "पटना एवं संबद्ध मजरे",
      locationEn: "Patna & nearby hamlets",
      sourceLabel: "MeriPanchayat Asset Register",
      createdAt: "2026-01-09",
    },
    {
      id: "prj-3",
      titleHi: "सीसी सड़क निर्माण कार्य (4 चरण)",
      titleEn: "CC Road Construction (4 Phases)",
      descriptionHi: "MeriPanchayat पर Road CC श्रेणी में दर्ज 4 सड़क निर्माण कार्य।",
      descriptionEn: "Four CC road construction works registered on MeriPanchayat.",
      category: "ROADS",
      status: "COMPLETED",
      locationHi: "ग्राम पंचायत पटना",
      locationEn: "Gram Panchayat Patna",
      sourceLabel: "MeriPanchayat Asset Register",
      createdAt: "2025-10-09",
    },
    {
      id: "prj-4",
      titleHi: "हैंडपंप एवं जल संरचना कार्य",
      titleEn: "Hand Pump & Water Structure",
      descriptionHi: "सार्वजनिक पेयजल हेतु हैंडपंप स्थापना कार्य।",
      descriptionEn: "Hand pump installation for public drinking water access.",
      category: "WATER",
      status: "COMPLETED",
      locationHi: "ग्राम पटना",
      locationEn: "Gram Patna",
      sourceLabel: "MeriPanchayat Asset Register",
      createdAt: "2023-10-09",
    },
  ],
  schemes: [
    {
      id: "sch-1",
      titleHi: "प्रधानमंत्री आवास योजना – ग्रामीण (PMAY-G)",
      titleEn: "Pradhan Mantri Awas Yojana – Gramin",
      descriptionHi: "पात्र ग्रामीण बेघर एवं कच्चे मकान वाले परिवारों को पक्का आवास निर्माण हेतु वित्तीय सहायता।",
      descriptionEn: "Financial assistance to eligible rural households for constructing pucca houses.",
      eligibilityHi: "SECC-2011 / आवास प्लस सूची में पात्र ग्रामीण परिवार।",
      eligibilityEn: "Eligible rural households listed under SECC-2011 / Awaas+.",
      documentsHi: "आधार कार्ड, बैंक पासबुक, जॉब कार्ड, निवास प्रमाण पत्र।",
      documentsEn: "Aadhaar Card, Bank Passbook, MGNREGA Job Card, Residence Proof.",
      benefitsHi: "निर्धारित किश्तों में सीधे बैंक खाते में आवास अनुदान।",
      benefitsEn: "Direct Benefit Transfer (DBT) in installments for house construction.",
      applicationHi: "ग्राम सचिवालय / ब्लॉक बड़हलगंज के माध्यम से सत्यापन।",
      applicationEn: "Verification through Gram Sachivalaya / Block Barhalganj.",
      category: "AWAS",
      officialUrl: "https://pmayg.nic.in/",
      lastUpdatedAt: "2026-12-01",
    },
    {
      id: "sch-2",
      titleHi: "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी (मनरेगा)",
      titleEn: "MGNREGA Rural Employment Guarantee",
      descriptionHi: "प्रत्येक पंजीकृत ग्रामीण परिवार को एक वित्तीय वर्ष में 100 दिन के अकुशल रोजगार की गारंटी।",
      descriptionEn: "Guarantees 100 days of wage employment per financial year to registered rural households.",
      eligibilityHi: "ग्राम पंचायत के वयस्क नागरिक जिनके पास मनरेगा जॉब कार्ड है।",
      eligibilityEn: "Adult residents of the Gram Panchayat holding a valid MGNREGA Job Card.",
      documentsHi: "आधार कार्ड, बैंक खाता, राशन कार्ड / पहचान पत्र।",
      documentsEn: "Aadhaar Card, Bank Account, Ration Card / Photo ID.",
      benefitsHi: "नियमानुसार मजदूरी सीधे बैंक खाते में एवं ग्राम विकास कार्य।",
      benefitsEn: "Direct wage payment to bank account and local asset creation.",
      applicationHi: "ग्राम रोजगार सेवक या ग्राम सचिवालय में जॉब कार्ड हेतु आवेदन करें।",
      applicationEn: "Apply for a Job Card at Gram Sachivalaya or with Gram Rozgar Sevak.",
      category: "MGNREGA",
      officialUrl: "https://nrega.nic.in/",
      lastUpdatedAt: "2026-12-01",
    },
    {
      id: "sch-3",
      titleHi: "वृद्धावस्था, विधवा एवं दिव्यांग पेंशन योजना",
      titleEn: "Old Age, Widow & Divyang Pension Schemes",
      descriptionHi: "उत्तर प्रदेश सरकार द्वारा पात्र वरिष्ठ नागरिकों, निराश्रित महिलाओं एवं दिव्यांगजनों को मासिक पेंशन।",
      descriptionEn: "Monthly social security pension by Government of UP for eligible seniors, widows, and persons with disabilities.",
      eligibilityHi: "निर्धारित आयु/आय मानदंड पूर्ण करने वाले पात्र निवासी।",
      eligibilityEn: "Eligible residents meeting state age and income criteria.",
      documentsHi: "आधार कार्ड, आय प्रमाण पत्र, आयु/दिव्यांगता प्रमाण पत्र, बैंक पासबुक।",
      documentsEn: "Aadhaar, Income Certificate, Age/Disability Certificate, Bank Passbook.",
      benefitsHi: "मासिक पेंशन सीधे डीबीटी के माध्यम से बैंक खाते में।",
      benefitsEn: "Monthly pension transferred via DBT to beneficiary bank account.",
      applicationHi: "जनसेवा केंद्र या आधिकारिक पोर्टल के माध्यम से ऑनलाइन आवेदन।",
      applicationEn: "Apply online via Jan Seva Kendra or official UP portal.",
      category: "PENSION",
      officialUrl: "https://sspy-up.gov.in/",
      lastUpdatedAt: "2026-12-01",
    },
    {
      id: "sch-4",
      titleHi: "स्वच्छ भारत मिशन (ग्रामीण)",
      titleEn: "Swachh Bharat Mission (Gramin)",
      descriptionHi: "ग्रामीण स्वच्छता, व्यक्तिगत शौचालय सहायता तथा ठोस एवं तरल अपशिष्ट प्रबंधन।",
      descriptionEn: "Rural sanitation, household toilet assistance, and solid/liquid waste management.",
      eligibilityHi: "शौचालय विहीन पात्र ग्रामीण परिवार।",
      eligibilityEn: "Eligible rural households without household sanitation facilities.",
      documentsHi: "आधार कार्ड, बैंक खाता विवरण, निवास प्रमाण।",
      documentsEn: "Aadhaar Card, Bank Account details, Residence proof.",
      benefitsHi: "नियमानुसार प्रोत्साहन राशि एवं स्वच्छ ग्राम परिसर।",
      benefitsEn: "Incentive support as per norms and cleaner village environment.",
      applicationHi: "आधिकारिक SBM-G पोर्टल या ग्राम पंचायत कार्यालय।",
      applicationEn: "Official SBM-G portal or Gram Panchayat office.",
      category: "OTHER",
      officialUrl: "https://swachhbharatmission.ddws.gov.in/",
      lastUpdatedAt: "2026-12-01",
    },
  ],
  meetings: [
    {
      id: "mtg-1",
      titleHi: "ग्राम सभा समीक्षा एवं विकास कार्य बैठक",
      titleEn: "Gram Sabha Review & Development Works Meeting",
      agendaHi: "पेयजल व्यवस्था, नाली स्वच्छता, स्ट्रीट लाइट एवं सरकारी योजनाओं की समीक्षा।",
      agendaEn: "Review of drinking water supply, drainage cleaning, street lights, and welfare schemes.",
      proceedingsHi: "एडमिन पैनल के माध्यम से बैठक कार्यवाही एवं पीडीएफ संलग्नक प्रकाशित किए जाते हैं।",
      proceedingsEn: "Meeting proceedings and PDF attachments are published via the Admin Panel.",
      venueHi: "पंचायत भवन (ग्राम सचिवालय), पटना",
      venueEn: "Panchayat Bhawan (Gram Sachivalaya), Patna",
      meetingDate: "2026-12-22T11:00:00.000Z",
      status: "UPCOMING",
      externalUrl: null,
    },
  ],
  notices: [
    {
      id: "not-1",
      titleHi: "पंचायत भवन (ग्राम सचिवालय) डिजिटल सुविधा सूचना",
      titleEn: "Panchayat Bhawan (Gram Sachivalaya) Digital Facility Notice",
      descriptionHi: "MeriPanchayat के अनुसार पंचायत भवन पटना में कंप्यूटर, प्रिंटर, स्कैनर एवं इंटरनेट सेवा उपलब्ध है।",
      descriptionEn: "Per MeriPanchayat, Panchayat Bhawan Patna is equipped with computers, printers, scanners, and internet service.",
      category: "NOTICE",
      publishedAt: "2026-12-14",
      isPinned: true,
    },
    {
      id: "not-2",
      titleHi: "सड़क सुरक्षा एवं उग्रसेन सेतु सूचना",
      titleEn: "Road Safety & Ugrasen Setu Advisory",
      descriptionHi: "NH-227A (राम जानकी मार्ग) एवं उग्रसेन सेतु पर यातायात संबंधी स्थानीय सूचनाएं समय-समय पर अपडेट की जाती हैं।",
      descriptionEn: "Traffic and repair updates on NH-227A (Ram Janki Marg) and Ugrasen Setu are updated regularly.",
      category: "ANNOUNCEMENT",
      publishedAt: "2026-12-10",
      isPinned: false,
    },
  ],
  galleryCategories: [
    { slug: "village-overview", nameHi: "गांव का दृश्य", nameEn: "Village Overview" },
    { slug: "panchayat-building", nameHi: "ग्राम पंचायत भवन", nameEn: "Gram Panchayat Building" },
    { slug: "temples", nameHi: "मंदिर एवं आस्था", nameEn: "Temples" },
    { slug: "schools", nameHi: "विद्यालय एवं शिक्षा", nameEn: "Schools" },
    { slug: "festivals", nameHi: "त्योहार एवं मेले", nameEn: "Festivals" },
    { slug: "cultural-events", nameHi: "सांस्कृतिक कार्यक्रम", nameEn: "Cultural Events" },
    { slug: "development-works", nameHi: "विकास कार्य", nameEn: "Development Works" },
    { slug: "roads", nameHi: "सड़क एवं सेतु", nameEn: "Roads" },
    { slug: "meetings", nameHi: "ग्राम सभा बैठकें", nameEn: "Community Meetings" },
    { slug: "other-events", nameHi: "अन्य कार्यक्रम", nameEn: "Other Events" },
  ],
  galleryMedia: [
    {
      id: "gal-1",
      categorySlug: "panchayat-building",
      mediaType: "IMAGE",
      url: "/images/gram-sachivalaya-patna.jpg",
      captionHi: "पंचायत भवन (ग्राम सचिवालय), ग्राम पटना, बड़हलगंज",
      captionEn: "Panchayat Bhawan (Gram Sachivalaya), Gram Patna, Barhalganj",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-2",
      categorySlug: "roads",
      mediaType: "IMAGE",
      url: "/images/ugrasen-setu-bridge-sh72.png",
      captionHi: "उग्रसेन सेतु (पटना घाट पुल), SH-72 / NH-227A",
      captionEn: "Ugrasen Setu Bridge (Patna Ghat), SH-72 / NH-227A",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-3",
      categorySlug: "schools",
      mediaType: "IMAGE",
      url: "/images/composite-school-patna-gate-1.png",
      captionHi: "कंपोजिट विद्यालय मुख्य द्वार, ग्राम पटना",
      captionEn: "Composite School Main Gate, Gram Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-4",
      categorySlug: "temples",
      mediaType: "IMAGE",
      url: "/images/shri-deeh-baba-mandir-patna.png",
      captionHi: "श्री डीह बाबा मंदिर, ग्राम पटना",
      captionEn: "Shri Deeh Baba Mandir, Gram Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-5",
      categorySlug: "village-overview",
      mediaType: "IMAGE",
      url: "/images/Adarsh Police Outpost, Patna.png",
      captionHi: "आदर्श पुलिस चौकी, पटना घाट",
      captionEn: "Adarsh Police Outpost, Patna Ghat",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-6",
      categorySlug: "meetings",
      mediaType: "IMAGE",
      url: "/images/IFFCO Cooperative Fertilizer Shop Meeting.png",
      captionHi: "इफको साधन सहकारी समिति बैठक, पटना",
      captionEn: "IFFCO Cooperative Fertilizer Shop Meeting, Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-7",
      categorySlug: "development-works",
      mediaType: "IMAGE",
      url: "/images/riverfront-water-tank.png",
      captionHi: "राप्ती नदी तट पेयजल टंकी, पटना",
      captionEn: "Riverfront Drinking Water Tank, Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-8",
      categorySlug: "roads",
      mediaType: "YOUTUBE",
      url: "https://www.youtube.com/embed/fFJe2KWY_pg",
      thumbnailUrl: "/images/ugrasen-setu-rapti-river-span.png",
      captionHi: "उग्रसेन सेतु एवं पटना घाट वीडियो दृश्य",
      captionEn: "Ugrasen Setu & Patna Ghat Video View",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-9",
      categorySlug: "schools",
      mediaType: "IMAGE",
      url: "/images/composit-school-backside.png",
      captionHi: "कंपोजिट विद्यालय पिछला परिसर, पटना",
      captionEn: "Composite School Backside Campus, Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-10",
      categorySlug: "schools",
      mediaType: "IMAGE",
      url: "/images/composite-school-patna-gate.png",
      captionHi: "कंपोजिट विद्यालय प्रवेश द्वार, पटना",
      captionEn: "Composite School Entrance Gate, Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-11",
      categorySlug: "roads",
      mediaType: "IMAGE",
      url: "/images/kaparwar-barhalganj-road-turkwaliya.png",
      captionHi: "कपरवार–बड़हलगंज मार्ग, तुर्कवलिया",
      captionEn: "Kaparwar–Barhalganj Road, Turkwaliya",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-12",
      categorySlug: "village-overview",
      mediaType: "IMAGE",
      url: "/images/patna-gaav-brick-houses.jpg",
      captionHi: "ग्राम पटना के आवासीय मकान एवं गली",
      captionEn: "Residential Brick Houses & Lane, Gram Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-13",
      categorySlug: "village-overview",
      mediaType: "IMAGE",
      url: "/images/patna-gaav-shaded-lane.jpg",
      captionHi: "ग्राम पटना की छायादार ग्रामीण गली",
      captionEn: "Shaded Village Lane, Gram Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-14",
      categorySlug: "development-works",
      mediaType: "IMAGE",
      url: "/images/patna-gaav-transformer-lane.jpg",
      captionHi: "ग्राम पटना विद्युत ट्रांसफार्मर एवं मार्ग",
      captionEn: "Village Transformer & Lane, Gram Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-15",
      categorySlug: "roads",
      mediaType: "IMAGE",
      url: "/images/patna-ghat-approach-road.jpg",
      captionHi: "पटना घाट संपर्क मार्ग",
      captionEn: "Patna Ghat Approach Road",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-16",
      categorySlug: "development-works",
      mediaType: "IMAGE",
      url: "/images/patna-ghat-water-tank-pond.jpg",
      captionHi: "पटना घाट जल टंकी एवं सरोवर",
      captionEn: "Patna Ghat Water Tank & Pond",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-17",
      categorySlug: "schools",
      mediaType: "IMAGE",
      url: "/images/patna-school-boundary-flag.jpg",
      captionHi: "विद्यालय चारदीवारी एवं राष्ट्रीय ध्वज, पटना",
      captionEn: "School Boundary Wall & Flag, Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-18",
      categorySlug: "village-overview",
      mediaType: "IMAGE",
      url: "/images/patna-village-crossroads.jpg",
      captionHi: "पटना ग्राम चौराहा दृश्य",
      captionEn: "Patna Village Crossroads",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-19",
      categorySlug: "village-overview",
      mediaType: "IMAGE",
      url: "/images/patna-village-homes-neem-tree.jpg",
      captionHi: "ग्राम पटना के घर एवं नीम वृक्ष",
      captionEn: "Village Homes & Neem Tree, Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-20",
      categorySlug: "temples",
      mediaType: "IMAGE",
      url: "/images/patna-village-shrine.jpg",
      captionHi: "ग्राम पटना का स्थानीय देवस्थान",
      captionEn: "Local Village Shrine, Patna",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-21",
      categorySlug: "panchayat-building",
      mediaType: "IMAGE",
      url: "/images/patnatanki-panchayat-gate.png",
      captionHi: "पटना टंकी एवं पंचायत द्वार",
      captionEn: "Patna Water Tank & Panchayat Gate",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-22",
      categorySlug: "roads",
      mediaType: "IMAGE",
      url: "/images/pauharia-brick-lane-van.png",
      captionHi: "पौहरिया ईंट मार्ग एवं स्कूल वैन",
      captionEn: "Pauharia Brick Lane & School Van",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-23",
      categorySlug: "roads",
      mediaType: "IMAGE",
      url: "/images/pauharia-curved-road-trees.png",
      captionHi: "पौहरिया हरित ग्रामीण सड़क",
      captionEn: "Pauharia Curved Village Road & Trees",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-24",
      categorySlug: "roads",
      mediaType: "IMAGE",
      url: "/images/pauharia-fields-concrete-path.png",
      captionHi: "पौहरिया खेत एवं सीसी संपर्क पथ",
      captionEn: "Pauharia Green Fields & Concrete Path",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-25",
      categorySlug: "village-overview",
      mediaType: "IMAGE",
      url: "/images/pauharia-paddy-field-road.png",
      captionHi: "पौहरिया धान के खेत एवं सड़क",
      captionEn: "Pauharia Paddy Fields & Road",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-26",
      categorySlug: "village-overview",
      mediaType: "IMAGE",
      url: "/images/pauharia-village-lane-homes.png",
      captionHi: "पौहरिया ग्राम गली एवं आवास",
      captionEn: "Pauharia Village Lane & Homes",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-27",
      categorySlug: "temples",
      mediaType: "IMAGE",
      url: "/images/school-mandir-1.png",
      captionHi: "पटना मंदिर एवं विद्यालय दृश्य 1",
      captionEn: "Patna School & Mandir View 1",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-28",
      categorySlug: "temples",
      mediaType: "IMAGE",
      url: "/images/school-mandir-2.png",
      captionHi: "पटना मंदिर एवं विद्यालय दृश्य 2",
      captionEn: "Patna School & Mandir View 2",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-29",
      categorySlug: "temples",
      mediaType: "IMAGE",
      url: "/images/school-mandir.jpg",
      captionHi: "ग्राम पटना मंदिर परिसर",
      captionEn: "Gram Patna Mandir Campus",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-30",
      categorySlug: "village-overview",
      mediaType: "IMAGE",
      url: "/images/turkwaliya-green-wetland.png",
      captionHi: "तुर्कवलिया हरित क्षेत्र एवं खेत",
      captionEn: "Turkwaliya Green Wetland & Fields",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-31",
      categorySlug: "roads",
      mediaType: "IMAGE",
      url: "/images/ugrasen-setu.png",
      captionHi: "उग्रसेन सेतु (राप्ती नदी पुल), पटना घाट",
      captionEn: "Ugrasen Setu Bridge over Rapti River",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-32",
      categorySlug: "roads",
      mediaType: "IMAGE",
      url: "/images/welcome-estpatna-ghat-rural-road-pond.png",
      captionHi: "पटना घाट ग्रामीण सड़क एवं तालाब",
      captionEn: "Patna Ghat Rural Road & Pond",
      uploadedAt: "2026-12-14",
    },
    {
      id: "gal-33",
      categorySlug: "village-overview",
      mediaType: "IMAGE",
      url: "/images/welcome-patna.jpg",
      captionHi: "ग्राम पंचायत पटना स्वागत द्वार",
      captionEn: "Gram Panchayat Patna Welcome View",
      uploadedAt: "2026-12-14",
    },
  ],
  schools: [
    {
      id: "schl-1",
      nameHi: "कंपोजिट पी.एम.वी. विद्यालय, पटना",
      nameEn: "Composite PMV Patna",
      level: "PRIMARY / UPPER_PRIMARY",
      descriptionHi: "प्राथमिक से उच्च प्राथमिक स्तर का राजकीय कंपोजिट विद्यालय।",
      descriptionEn: "Govt. Composite School (Primary to Upper Primary) · Patna, Barhalganj Block.",
      facilitiesHi: "कक्षाएं, पेयजल, परिसर एवं चारदीवारी।",
      facilitiesEn: "Classrooms, drinking water, campus & boundary wall.",
      addressHi: "ग्राम पटना, विकास खंड बड़हलगंज",
      addressEn: "Patna, Barhalganj Block",
      photoUrl: "/images/composite-school-patna-gate-1.png",
      sourceLabel: "stackschools.com",
    },
    {
      id: "schl-2",
      nameHi: "प्रभावती पब्लिक स्कूल, पटना",
      nameEn: "Prabhawati Public School, Patna",
      level: "PRIMARY",
      descriptionHi: "ग्राम पटना में वर्ष ~2012 से संचालित सह-शिक्षा निजी प्राथमिक विद्यालय।",
      descriptionEn: "Co-ed Private Primary School (est. ~2012) · Patna, Barhalganj.",
      facilitiesHi: "प्राथमिक शिक्षण सुविधाएं।",
      facilitiesEn: "Primary education facilities.",
      addressHi: "ग्राम पटना, बड़हलगंज",
      addressEn: "Patna, Barhalganj",
      photoUrl: "/images/prabhawati-school.png",
      sourceLabel: "schools.org.in",
    },
    {
      id: "schl-3",
      nameHi: "बी.एस. पब्लिक स्कूल, पटनाघाट",
      nameEn: "B.S. Public School, Patnaghat",
      level: "PUBLIC SCHOOL",
      descriptionHi: "पटनाघाट क्षेत्र में स्थित पब्लिक स्कूल एवं परिवहन सुविधा।",
      descriptionEn: "Public School · Patnaghat, Barhalganj.",
      facilitiesHi: "स्कूल बस एवं शिक्षण कक्ष।",
      facilitiesEn: "School bus transport and classrooms.",
      addressHi: "पटनाघाट, बड़हलगंज",
      addressEn: "Patnaghat, Barhalganj",
      photoUrl: "/images/bs-public-school-patnaghat.png",
      sourceLabel: "schools.org.in / Facebook",
    },
    {
      id: "schl-0",
      nameHi: "सरस्वती क्लासेज (Saraswati Classes)",
      nameEn: "Saraswati Classes",
      level: "COACHING",
      descriptionHi: "कोचिंग एवं शिक्षा केंद्र (26.3031°N, 83.6522°E) · पटना घाट, बड़हलगंज।",
      descriptionEn: "Coaching & Education Center (26.3031°N, 83.6522°E) · Patna Ghat, Barhalganj.",
      facilitiesHi: "कोचिंग एवं स्थानीय शिक्षण मार्गदर्शन।",
      facilitiesEn: "Coaching and local academic guidance.",
      addressHi: "पटना घाट, बड़हलगंज (26.3031°N, 83.6522°E)",
      addressEn: "Patna Ghat, Barhalganj (26.3031°N, 83.6522°E)",
      photoUrl: "/images/patna-school-boundary-flag.jpg",
      sourceLabel: "Google Maps",
    },
    {
      id: "schl-4",
      nameHi: "पाथ फाइंडर स्कूल (Path Finder School)",
      nameEn: "Path Finder School",
      level: "SCHOOL",
      descriptionHi: "बड़हलगंज में पटना चौराहा के समीप स्थित विद्यालय (26.2857°N, 83.5152°E)।",
      descriptionEn: "School (26.2857°N, 83.5152°E) · Near Patna Chauraha, Barhalganj.",
      facilitiesHi: "विद्यालय परिसर एवं शिक्षण कक्ष।",
      facilitiesEn: "School campus and classrooms.",
      addressHi: "पटना चौराहा के पास, बड़हलगंज",
      addressEn: "Near Patna Chauraha, Barhalganj",
      photoUrl: "/images/composite-school-patna-gate.png",
      sourceLabel: "Google Places",
    },
    {
      id: "schl-5",
      nameHi: "शबनम मेमोरियल प्राइमरी / इंटर कॉलेज",
      nameEn: "Shabnam Memorial Primary / Inter College",
      level: "PRIMARY TO INTER",
      descriptionHi: "प्राथमिक से उच्चतर माध्यमिक स्तर तक शिक्षण संस्थान, चिल्लूपार एवं पटना चौराहा के पास।",
      descriptionEn: "Primary to Higher Secondary · Near Chillupar & Patna Chauraha.",
      facilitiesHi: "प्राथमिक से इंटरमीडिएट स्तर की शिक्षा।",
      facilitiesEn: "Primary to Higher Secondary education.",
      addressHi: "चिल्लूपार एवं पटना चौराहा के पास, बड़हलगंज",
      addressEn: "Near Chillupar & Patna Chauraha, Barhalganj",
      photoUrl: "/images/composit-school-backside.png",
      sourceLabel: "justdial.com",
    },
  ],
  temples: [
    {
      id: "tmp-1",
      nameHi: "श्री डीह बाबा मंदिर, ग्राम पटना",
      nameEn: "Shri Deeh Baba Mandir, Gram Patna",
      descriptionHi: "ग्राम पटना का प्राचीन एवं श्रद्धेय ग्राम देवता मंदिर।",
      descriptionEn: "Revered ancient village shrine in Gram Patna.",
      locationHi: "ग्राम पटना, बड़हलगंज",
      locationEn: "Gram Patna, Barhalganj",
      photoUrl: "/images/shri-deeh-baba-mandir-patna.png",
      festivalsHi: "नवरात्रि, कार्तिक पूर्णिमा एवं ग्राम पर्व",
      festivalsEn: "Navratri, Kartik Purnima & local festivals",
    },
    {
      id: "tmp-2",
      nameHi: "पटना घाट मंदिर एवं पंचायत परिसर",
      nameEn: "Patna Ghat Mandir & Panchayat Campus",
      descriptionHi: "राप्ती नदी तट एवं ग्राम पंचायत परिसर के समीप स्थित मंदिर।",
      descriptionEn: "Temple located near the Rapti riverbank and Panchayat campus.",
      locationHi: "पटना घाट, राप्ती तट",
      locationEn: "Patna Ghat, Rapti Bank",
      photoUrl: "/images/school-mandir.png",
      festivalsHi: "कार्तिक पूर्णिमा, मकर संक्रांति एवं शिवरात्रि",
      festivalsEn: "Kartik Purnima, Makar Sankranti & Shivaratri",
    },
    {
      id: "tmp-3",
      nameHi: "पटना घाट चौक हनुमान मंदिर",
      nameEn: "Patna Ghat Chowk Hanuman Mandir",
      descriptionHi: "SH-72 पटना घाट चौक पर स्थित स्थानीय हनुमान मंदिर।",
      descriptionEn: "Local Hanuman temple situated at SH-72 Patna Ghat Chowk.",
      locationHi: "पटना घाट चौक, SH-72",
      locationEn: "Patna Ghat Chowk, SH-72",
      photoUrl: "/images/patna-ghat-chowk-hanuman-mandir.png",
      festivalsHi: "हनुमान जयंती एवं मंगल आरती",
      festivalsEn: "Hanuman Jayanti & Tuesday Aarti",
    },
  ],
  importantLinks: [
    {
      id: "lnk-0",
      titleHi: "मेरी पंचायत (MeriPanchayat)",
      titleEn: "MeriPanchayat Portal (GoI)",
      descriptionHi: "ग्राम पंचायत प्रोफाइल, स्टाफ, समिति एवं परिसंपत्ति रजिस्टर",
      descriptionEn: "Gram Panchayat profile, staff, committees & asset register",
      url: "https://meripanchayat.gov.in/",
      logoUrl: "/logos/meripanchayat.png",
    },
    {
      id: "lnk-1",
      titleHi: "ई-ग्रामस्वराज (eGramSwaraj)",
      titleEn: "eGramSwaraj Portal",
      descriptionHi: "पंचायत योजना, कार्य प्रगति एवं लेखा-जोखा",
      descriptionEn: "Panchayat planning, works progress & accounting",
      url: "https://egramswaraj.gov.in/",
      logoUrl: "/logos/egramswaraj.svg",
    },
    {
      id: "lnk-2",
      titleHi: "पंचायती राज मंत्रालय (MoPR)",
      titleEn: "Ministry of Panchayati Raj",
      descriptionHi: "पंचायती राज मंत्रालय, भारत सरकार",
      descriptionEn: "Ministry of Panchayati Raj, Government of India",
      url: "https://panchayat.gov.in/",
      logoUrl: "/logos/panchayat.png",
    },
    {
      id: "lnk-3",
      titleHi: "मनरेगा पोर्टल (MGNREGA)",
      titleEn: "MGNREGA Portal",
      descriptionHi: "जॉब कार्ड, मस्टर रोल एवं रोजगार जानकारी",
      descriptionEn: "Job cards, muster rolls & rural employment data",
      url: "https://nrega.nic.in/",
      logoUrl: "/logos/nrega.svg",
    },
    {
      id: "lnk-4",
      titleHi: "प्रधानमंत्री आवास योजना (PMAY-G)",
      titleEn: "PM Awas Yojana Gramin",
      descriptionHi: "ग्रामीण आवास योजना एवं लाभार्थी विवरण",
      descriptionEn: "Rural housing scheme & beneficiary status",
      url: "https://pmayg.nic.in/",
      logoUrl: "/logos/pmayg.svg",
    },
    {
      id: "lnk-5",
      titleHi: "स्वच्छ भारत मिशन (ग्रामीण)",
      titleEn: "Swachh Bharat Mission (Gramin)",
      descriptionHi: "स्वच्छता अभियान एवं ग्रामीण शौचालय योजना",
      descriptionEn: "Sanitation campaign & rural hygiene portal",
      url: "https://swachhbharatmission.ddws.gov.in/",
      logoUrl: "/logos/sbm.svg",
    },
    {
      id: "lnk-6",
      titleHi: "उत्तर प्रदेश सरकार पोर्टल",
      titleEn: "Government of Uttar Pradesh",
      descriptionHi: "उत्तर प्रदेश राज्य सरकार की सेवाएं एवं आदेश",
      descriptionEn: "State government services & official circulars",
      url: "https://up.gov.in/",
      logoUrl: "/logos/upgov.svg",
    },
    {
      id: "lnk-7",
      titleHi: "पीएम किसान सम्मान निधि (PM-KISAN)",
      titleEn: "PM-KISAN Samman Nidhi",
      descriptionHi: "किसान पंजीकरण, e-KYC एवं किस्त स्थिति की जांच",
      descriptionEn: "Farmer registration, e-KYC & installment status",
      url: "https://pmkisan.gov.in/",
      logoUrl: "/logos/pmkisan.svg",
    },
    {
      id: "lnk-8",
      titleHi: "प्रधानमंत्री फसल बीमा योजना (PMFBY)",
      titleEn: "PM Fasal Bima Yojana",
      descriptionHi: "फसल बीमा आवेदन एवं क्षति दावा जानकारी",
      descriptionEn: "Crop insurance application & claim status",
      url: "https://pmfby.gov.in/",
      logoUrl: "/logos/pmfby.svg",
    },
    {
      id: "lnk-9",
      titleHi: "उत्तर प्रदेश कृषि विभाग (पारदर्शी किसान सेवा)",
      titleEn: "UP Agriculture Department",
      descriptionHi: "बीज, उर्वरक, कृषि यंत्र अनुदान एवं किसान पंजीकरण",
      descriptionEn: "Seeds, fertilizers, farm equipment subsidy & farmer services",
      url: "https://agriculture.up.gov.in/",
      logoUrl: "/logos/upagri.svg",
    },
    {
      id: "lnk-10",
      titleHi: "यूपी भूलेख (खतौनी / भूमि अभिलेख)",
      titleEn: "UP Bhulekh (Land Records)",
      descriptionHi: "ग्राम की खतौनी, गाटा संख्या एवं भूमि रिकॉर्ड देखें",
      descriptionEn: "View village Khatauni, Gata number & land records",
      url: "https://upbhulekh.gov.in/",
      logoUrl: "/logos/upbhulekh.png",
    },
    {
      id: "lnk-11",
      titleHi: "ई-नाम (राष्ट्रीय कृषि बाजार - e-NAM)",
      titleEn: "e-NAM National Agriculture Market",
      descriptionHi: "मंडी भाव एवं ऑनलाइन कृषि उपज व्यापार पोर्टल",
      descriptionEn: "Mandi prices & online agricultural produce trading",
      url: "https://www.enam.gov.in/",
      logoUrl: "/logos/enam.svg",
    },
    {
      id: "lnk-12",
      titleHi: "मृदा स्वास्थ्य कार्ड (Soil Health Card)",
      titleEn: "Soil Health Card Portal",
      descriptionHi: "मिट्टी परीक्षण एवं उर्वरक संतुलन की जानकारी",
      descriptionEn: "Soil testing & nutrient management advisory",
      url: "https://soilhealth.dac.gov.in/",
      logoUrl: "/logos/soilhealth.svg",
    },
    {
      id: "lnk-13",
      titleHi: "खाद्य एवं रसद विभाग (राशन कार्ड - उ.प्र.)",
      titleEn: "UP Ration Card / FCS Portal",
      descriptionHi: "राशन कार्ड सूची, पात्र गृहस्थी एवं कोटा विवरण",
      descriptionEn: "Ration card list, NFSA eligibility & PDS details",
      url: "https://fcs.up.gov.in/",
      logoUrl: "/logos/fcs.svg",
    },
    {
      id: "lnk-14",
      titleHi: "ई-साथी उत्तर प्रदेश (प्रमाण पत्र सेवाएं)",
      titleEn: "e-Sathi UP Citizen Services",
      descriptionHi: "आय, जाति, निवास एवं अन्य ऑनलाइन प्रमाण पत्र",
      descriptionEn: "Income, caste, domicile & online citizen certificates",
      url: "https://esathi.up.gov.in/",
      logoUrl: "/logos/esathi.svg",
    },
    {
      id: "lnk-15",
      titleHi: "जन्म एवं मृत्यु पंजीकरण (CRS)",
      titleEn: "Birth & Death Registration (CRS)",
      descriptionHi: "जन्म एवं मृत्यु प्रमाण पत्र आधिकारिक पोर्टल",
      descriptionEn: "Official Birth & Death Certificate registration portal",
      url: "https://dc.crsorgi.gov.in/",
      logoUrl: "/logos/crs.svg",
    },
    {
      id: "lnk-16",
      titleHi: "गोरखपुर जिला पोर्टल (gorakhpur.nic.in)",
      titleEn: "Gorakhpur District Portal",
      descriptionHi: "जिला प्रशासन, तहसील, ब्लॉक एवं हेल्पलाइन विवरण",
      descriptionEn: "District administration, tehsil, block & helpline info",
      url: "https://gorakhpur.nic.in/",
      logoUrl: "/logos/gorakhpur.png",
    },
    {
      id: "lnk-17",
      titleHi: "ई-डिस्ट्रिक्ट उत्तर प्रदेश (e-District UP)",
      titleEn: "e-District Uttar Pradesh",
      descriptionHi: "ऑनलाइन प्रमाण पत्र एवं जनसेवा केंद्र पोर्टल",
      descriptionEn: "Online certificates & citizen e-governance portal",
      url: "https://edistrict.up.gov.in/",
      logoUrl: "/logos/edistrict.svg",
    },
    {
      id: "lnk-18",
      titleHi: "जनगणना 2011 भारत (पटना डेटा)",
      titleEn: "Census 2011 India (Patana Data)",
      descriptionHi: "पटना ग्राम जनसंख्या, साक्षरता एवं पारिवारिक आंकड़े",
      descriptionEn: "Patana village population, literacy & household data",
      url: "https://www.census2011.co.in/",
      logoUrl: "/logos/census.svg",
    },
    {
      id: "lnk-19",
      titleHi: "Google Maps Street View 3D (पटना घाट)",
      titleEn: "Google Maps Street View 3D (Patna Ghat)",
      descriptionHi: "पटना घाट का 360° स्ट्रीट व्यू 3D दृश्य",
      descriptionEn: "360° Street View 3D of Patna Ghat",
      url: "https://www.google.com/maps/@26.3037451,83.6510682,92a,75y,242.22h,90t/data=!3m7!1e1!3m5!1s1LULy9ymDnydmpKYoUYSvQ!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D0%26panoid%3D1LULy9ymDnydmpKYoUYSvQ%26yaw%3D242.2205367885307!7i13312!8i6656?entry=ttu",
      logoUrl: "/logos/gmaps.svg",
    },
    {
      id: "lnk-20",
      titleHi: "पटना घाट पिन — Google Maps",
      titleEn: "Patna Ghat Pin on Google Maps",
      descriptionHi: "26.3024°N, 83.6520°E लोकेशन एवं नेविगेशन",
      descriptionEn: "26.3024°N, 83.6520°E location & navigation",
      url: "https://www.google.com/maps/search/?api=1&query=26.3024481,83.6520065",
      logoUrl: "/logos/gmaps.svg",
    },
  ],
  publicUtilities: [
    { id: "pu-1", labelHi: "बैंक (यूनियन बैंक)", labelEn: "Banks (Union Bank)", count: "1" },
    { id: "pu-2", labelHi: "अस्पताल (बड़हलगंज)", labelEn: "Hospitals (Barhalganj)", count: "2" },
    { id: "pu-3", labelHi: "विद्यालय (Path Finder+)", labelEn: "Schools (Path Finder)", count: "1+" },
    { id: "pu-4", labelHi: "डाकघर (पिन 273402)", labelEn: "Postal (PIN 273402)", count: "1" },
    { id: "pu-5", labelHi: "पंचायत ग्राम (LGD 66034)", labelEn: "Panchayat Villages (LGD 66034)", count: "8" },
    { id: "pu-6", labelHi: "मंदिर एवं तीर्थ", labelEn: "Temples & Teerth", count: "3" },
    { id: "pu-7", labelHi: "राजमार्ग (NH-227A/29)", labelEn: "Highways (NH-227A/29)", count: "2" },
    { id: "pu-8", labelHi: "स्थानीय बाजार", labelEn: "Local Bazaars", count: "2" },
  ],
  infrastructure: [
    { labelHi: "पंचायत भवन (PB)", labelEn: "Panchayat Bhawan (PB)", available: true },
    { labelHi: "कंप्यूटर / लैपटॉप / प्रिंटर / स्कैनर", labelEn: "Computer / Laptop / Printers / Scanner in PB", available: true },
    { labelHi: "पंचायत भवन में इंटरनेट सेवा", labelEn: "Internet Service in Panchayat Bhawan", available: true },
    { labelHi: "पंचायत पुस्तकालय", labelEn: "Panchayat Library", available: false },
    { labelHi: "कॉमन सर्विस सेंटर (CSC)", labelEn: "Common Service Centre (CSC)", available: false },
  ],
  committees: [
    { sNo: 1, nameHi: "पोषण समिति", nameEn: "Nutrition Committee", chairHi: "पंजीकृत नहीं", chairEn: "Not Registered", members: 0 },
    { sNo: 2, nameHi: "नियोजन एवं विकास समिति", nameEn: "Planning and Development Committee", chairHi: "पंजीकृत नहीं", chairEn: "Not Registered", members: 0 },
    { sNo: 3, nameHi: "सामाजिक न्याय स्थायी समिति", nameEn: "Social Justice Standing Committee", chairHi: "पंजीकृत नहीं", chairEn: "Not Registered", members: 0 },
    { sNo: 4, nameHi: "शिक्षा समिति", nameEn: "Education Committee", chairHi: "पंजीकृत नहीं", chairEn: "Not Registered", members: 0 },
    { sNo: 5, nameHi: "स्वच्छता समिति (VHNSC)", nameEn: "Sanitation Committee (VHNSC)", chairHi: "पंजीकृत नहीं", chairEn: "Not Registered", members: 0 },
    { sNo: 6, nameHi: "सामान्य स्थायी समिति", nameEn: "General Standing Committee", chairHi: "पंजीकृत नहीं", chairEn: "Not Registered", members: 0 },
    { sNo: 7, nameHi: "आपदा प्रबंधन समिति", nameEn: "Disaster Management Committee", chairHi: "पंजीकृत नहीं", chairEn: "Not Registered", members: 0 },
    { sNo: 8, nameHi: "ग्राम स्वास्थ्य समिति", nameEn: "Village Health Committee", chairHi: "पंजीकृत नहीं", chairEn: "Not Registered", members: 0 },
  ],
  census2011: {
    totalPopulation: 2142,
    male: 1087,
    female: 1055,
    households: 314,
    sexRatio: 971,
    areaHectares: 140.89,
    children0to6: 295,
    boys0to6: 179,
    girls0to6: 116,
    scPopulation: 448,
    scPercent: 20.9,
    scMale: 228,
    scFemale: 220,
    literacyOverall: 57.14,
    literacyMale: 63.11,
    literacyFemale: 51.0,
    literacyNoteHi: "एक द्वितीयक वेबसाइट पर 66.27% दर्ज — आधिकारिक जनगणना PDF से मिलान लंबित।",
    literacyNoteEn: "66.27% reported on one secondary site — official Census PDF match pending.",
  },
  adminHierarchy: {
    districtAreaSqKm: 3483.8,
    districtPopulation: 4440895,
    ruralPopulation: 3604766,
    urbanPopulation: 836129,
    tehsils: 7,
    blocks: 19,
    gramSabhas: 1354,
    villages: 3448,
    tehsilBlocksHi: "गोला · बड़हलगंज · उरुवा",
    tehsilBlocksEn: "Gola · Barhalganj · Uruwa",
    townAreasHi: ["बड़हलगंज (नगर पंचायत)", "गोला बाजार (नगर पंचायत)"],
    townAreasEn: ["Barhalganj (Nagar Panchayat)", "Gola Bazar (Nagar Panchayat)"],
    blockGps: 69,
    blockVillages: 206,
    blockPop2001Hi: "126,618 (पुरुष 64,023 · महिला 62,595 — 2001 डेटा)",
    blockPop2001En: "126,618 (Male 64,023 · Female 62,595 — 2001 data)",
    rivers: [
      { nameHi: "राप्ती नदी (पटना घाट)", nameEn: "Rapti River (Patna Ghat)", km: 134 },
      { nameHi: "घाघरा (सरयू) नदी", nameEn: "Ghaghra (Saryu)", km: 77 },
      { nameHi: "आमी नदी", nameEn: "Aami", km: 77 },
      { nameHi: "रोहिन नदी", nameEn: "Rohin", km: 30 },
      { nameHi: "कुआनो नदी", nameEn: "Kuwano", km: 23 },
      { nameHi: "गुर्रा नदी", nameEn: "Gurra", km: 17 },
    ],
    nearbyAreas: [
      {
        nameHi: "शुक्लपुरी (Shuklapuri)",
        nameEn: "Shuklapuri",
        detailHi: "बड़हलगंज और गोला बाजार के बीच राम जानकी मार्ग पर स्थित; 100+ वर्ष पुराना डाकघर।",
        detailEn: "On Ram Janki Marg between Barhalganj and Gola Bazar; home to a 100+ year old post office.",
      },
      {
        nameHi: "गहिरा घाट (Gahira Ghat)",
        nameEn: "Gahira Ghat",
        detailHi: "गोला तहसील में स्थित समीपवर्ती घाट ग्राम।",
        detailEn: "Neighboring ghat village in Gola Tehsil.",
      },
      {
        nameHi: "गोला बाजार (26.3472°N, 83.3542°E)",
        nameEn: "Gola Bazar (26.3472°N, 83.3542°E)",
        detailHi: "सरयू नदी के निकट स्वर्ण (सोना-चांदी) बाजार के लिए प्रसिद्ध।",
        detailEn: "Known for its gold market near the Saryu River.",
      },
      {
        nameHi: "बड़हलगंज बाजार",
        nameEn: "Barhalganj Bazaar",
        detailHi: "NH-29 एवं NH-227A के संगम पर साड़ी एवं हथकरघा व्यापार के लिए प्रसिद्ध।",
        detailEn: "Famous regionally for saree and handloom trade along NH-29 & NH-227A.",
      },
    ],
  },
  highwayAndBridge: {
    routeHi: "अयोध्या → छावनी → कलवारी → बड़हलगंज → पटना घाट (उग्रसेन सेतु) → बरहज → बिहार सीमा (218 किमी उ.प्र.) → सीवान व मेहसी (111.3 किमी बिहार)",
    routeEn: "Ayodhya → Chhawni → Kalwari → Barhalganj → Patna Ghat (Ugrasen Setu) → Barhaj → Bihar Border (218 km UP) → Siwan & Mehsi (111.3 km Bihar)",
    culturalHi: "राम-सीता बारात का अंतिम पड़ाव देवरवा/देरवा था, जो अब बड़हलगंज के रामनगर डुमरी गांव में है। विवाह पंचमी पर इस मार्ग की परिक्रमा होती है।",
    culturalEn: "The final halt of the Ram-Sita baraat was Derwa (now Ramnagar Dumri, Barhalganj). Annual Vivah Panchami parikrama passes along this route.",
    update2021Hi: "अयोध्या–बड़हलगंज (152 किमी) और बड़हलगंज–मेहरौला घाट, देवरिया (61 किमी) सड़क कार्य की वर्तमान स्थिति सत्यापन लंबित है।",
    update2021En: "Ayodhya–Barhalganj (152 km) and Barhalganj–Mehraula Ghat, Deoria (61 km) road work status verification pending.",
    expresswayHi: "प्रस्तावित गोरखपुर–सिलीगुड़ी 6-लेन एक्सप्रेसवे से इस क्षेत्र की कनेक्टिविटी और बेहतर होने की संभावना है।",
    expresswayEn: "Proposed Gorakhpur–Siliguri 6-lane Expressway may further enhance regional connectivity.",
    bridgeAlertTitleHi: "उग्रसेन सेतु (पटना घाट पुल) — भारी वाहन प्रतिबंधित (रिपोर्टेड)",
    bridgeAlertTitleEn: "Ugrasen Setu (Patna Ghat Bridge) — Heavy Vehicles Restricted (Reported)",
    bridgeAlertSourceHi: "स्रोत: अमर उजाला (28 अक्टूबर 2026) · वर्तमान स्थिति जांच अपेक्षित",
    bridgeAlertSourceEn: "Source: Amar Ujala (28 Oct 2026) · Current status verification pending",
    bridgeAlertDetailHi: "राप्ती नदी पर राम जानकी मार्ग के उग्रसेन सेतु की सड़क धंसने से भारी वाहनों का आवागमन रोका गया। पूर्व प्रधान हृदय शंकर सिंह ने समानांतर 2-लेन नए पुल की मांग की है।",
    bridgeAlertDetailEn: "Heavy vehicles were restricted after road subsidence on Ugrasen Setu across the Rapti River. Former Pradhan Hriday Shankar Singh demanded a new parallel 2-lane bridge.",
  },
  officialHelplines: [
    { officeHi: "बड़हलगंज थाना (पुलिस स्टेशन)", officeEn: "Barhalganj Police Station (Thana)", contact: "9454403501 · PIN 273402" },
    { officeHi: "गोला थाना (पुलिस स्टेशन)", officeEn: "Gola Police Station (Thana)", contact: "9454403510 · PIN 273408" },
    { officeHi: "जिलाधिकारी (DM) कार्यालय, गोरखपुर", officeEn: "District Magistrate (DM) Office", contact: "0551-2336005 · 9454417544" },
    { officeHi: "वरिष्ठ पुलिस अधीक्षक (SSP)", officeEn: "Senior Superintendent of Police (SSP)", contact: "9454400273" },
    { officeHi: "मण्डलायुक्त कार्यालय, गोरखपुर", officeEn: "Commissioner Office, Gorakhpur", contact: "0551-2335238 · 9454417500" },
  ],
  pradhanHistory: [
    {
      id: "ph-1",
      termHi: "प्रारंभिक काल (1950 – 1995 पूर्व)",
      termEn: "Founding Era (1950 – Pre-1995)",
      nameHi: "श्री कखग (प्रथम ग्राम प्रधान - Demo)",
      nameEn: "Mr. KKG (First Gram Pradhan - Sample)",
      statusHi: "पूर्व प्रधान (Demo)",
      statusEn: "Former Pradhan (Sample)",
    },
    {
      id: "ph-2",
      termHi: "1995 – 2000 कार्यकाल",
      termEn: "1995 – 2000 Term",
      nameHi: "श्री चछज (Demo)",
      nameEn: "Mr. CCJ (Sample)",
      statusHi: "पूर्व प्रधान (Demo)",
      statusEn: "Former Pradhan (Sample)",
    },
    {
      id: "ph-3",
      termHi: "2000 – 2005 कार्यकाल",
      termEn: "2000 – 2005 Term",
      nameHi: "श्री टठड (Demo)",
      nameEn: "Mr. TTD (Sample)",
      statusHi: "पूर्व प्रधान (Demo)",
      statusEn: "Former Pradhan (Sample)",
    },
    {
      id: "ph-4",
      termHi: "2005 – 2010 कार्यकाल",
      termEn: "2005 – 2010 Term",
      nameHi: "श्री तथद (Demo)",
      nameEn: "Mr. TTDh (Sample)",
      statusHi: "पूर्व प्रधान (Demo)",
      statusEn: "Former Pradhan (Sample)",
    },
    {
      id: "ph-5",
      termHi: "2010 – 2015 कार्यकाल",
      termEn: "2010 – 2015 Term",
      nameHi: "श्री पफब (Demo)",
      nameEn: "Mr. PFB (Sample)",
      statusHi: "पूर्व प्रधान (Demo)",
      statusEn: "Former Pradhan (Sample)",
    },
    {
      id: "ph-6",
      termHi: "2015 – 2021 कार्यकाल",
      termEn: "2015 – 2021 Term",
      nameHi: "श्री एलएमएन (Demo)",
      nameEn: "Mr. LMN (Sample)",
      statusHi: "पूर्व प्रधान (Demo)",
      statusEn: "Former Pradhan (Sample)",
    },
    {
      id: "ph-7",
      termHi: "2021 – 2026 कार्यकाल (वर्तमान)",
      termEn: "2021 – 2026 Term (Current)",
      nameHi: "श्री एबीसी (वर्तमान ग्राम प्रधान - Demo)",
      nameEn: "Mr. ABC (Current Gram Pradhan - Sample)",
      statusHi: "वर्तमान कार्यकाल",
      statusEn: "Current Term",
      isCurrent: true,
    },
  ],
  emergencyContacts: [
    { id: "em-1", labelHi: "आपातकालीन सेवा (पुलिस/सहायता)", labelEn: "Emergency Helpline", value: "112", isEmergency: true },
    { id: "em-2", labelHi: "एम्बुलेंस सेवा", labelEn: "Ambulance", value: "108", isEmergency: true },
    { id: "em-3", labelHi: "बड़हलगंज थाना (CUG)", labelEn: "Barhalganj Police Station", value: "9454403501", isEmergency: true },
    { id: "em-4", labelHi: "विद्युत (बिजली) हेल्पलाइन", labelEn: "Electricity Helpline", value: "1912", isEmergency: true },
    { id: "em-5", labelHi: "जिलाधिकारी कार्यालय गोरखपुर", labelEn: "DM Office Gorakhpur", value: "0551-2336005", isEmergency: false },
    { id: "em-6", labelHi: "बड़हलगंज उप डाकघर (पिन 273402)", labelEn: "Barhalganj Sub Post Office", value: "+91-5525-280026", isEmergency: false },
  ],
  complaints: [],
  settings: {
    siteTitleHi: "पंचायत भवन (ग्राम सचिवालय), पटना",
    siteTitleEn: "Panchayat Bhawan (Gram Sachivalaya), Patna",
    taglineHi: "ग्राम – पटना · विकास खंड – बड़हलगंज · जिला – गोरखपुर, उत्तर प्रदेश · पिन – 273402",
    taglineEn: "Village Patna · Block Barhalganj · District Gorakhpur, UP · PIN 273402",
    contactEmail: "serajbhai25@gmail.com",
    officeAddressHi: "पंचायत भवन (ग्राम सचिवालय), ग्राम पटना, विकास खंड बड़हलगंज, गोरखपुर (उ.प्र.) - 273402",
    officeAddressEn: "Panchayat Bhawan (Gram Sachivalaya), Village Patna, Block Barhalganj, Gorakhpur (UP) - 273402",
  },
};

const RUNTIME_FILE = path.join("/tmp", "gram-panchayat-patna-store.json");

export async function readPortalStore(): Promise<PortalStoreData> {
  try {
    const raw = await fs.readFile(RUNTIME_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<PortalStoreData>;
    return {
      ...INITIAL_STORE,
      ...parsed,
    };
  } catch {
    return INITIAL_STORE;
  }
}

export async function writePortalStore(next: PortalStoreData): Promise<PortalStoreData> {
  await fs.writeFile(RUNTIME_FILE, JSON.stringify(next, null, 2), "utf8");
  return next;
}
