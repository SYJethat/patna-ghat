import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const superAdminRole = await prisma.roles.upsert({
    where: { name: "SUPER_ADMIN" },
    update: {},
    create: {
      name: "SUPER_ADMIN",
      labelHi: "सुपर एडमिन",
      labelEn: "Super Admin",
      permissions: ["*"],
    },
  });

  await prisma.roles.upsert({
    where: { name: "PANCHAYAT_SECRETARY" },
    update: {},
    create: {
      name: "PANCHAYAT_SECRETARY",
      labelHi: "पंचायत सचिव",
      labelEn: "Panchayat Secretary",
      permissions: ["notices", "meetings", "works", "gallery", "complaints"],
    },
  });

  const defaultEmail = process.env.ADMIN_DEFAULT_EMAIL || "admin@patnagp.gov.in";
  const defaultPassword = process.env.ADMIN_DEFAULT_PASSWORD || "ChangeMe@2026";
  const passwordHash = await bcrypt.hash(defaultPassword, 10);

  await prisma.adminUsers.upsert({
    where: { email: defaultEmail },
    update: {},
    create: {
      email: defaultEmail,
      nameHi: "ग्राम पंचायत प्रशासक",
      nameEn: "Gram Panchayat Administrator",
      passwordHash,
      roleId: superAdminRole.id,
      isActive: true,
    },
  });

  await prisma.websiteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      siteTitleHi: "ग्राम पंचायत पटना (ग्राम सचिवालय)",
      siteTitleEn: "Gram Panchayat Patna (Gram Sachivalaya)",
      taglineHi: "ग्राम – पटना · विकास खंड – बड़हलगंज · जिला – गोरखपुर, उत्तर प्रदेश · पिन – 273402",
      taglineEn: "Village Patna · Block Barhalganj · District Gorakhpur, Uttar Pradesh · PIN 273402",
      defaultLocale: "hi",
      contactEmail: "serajbhai25@gmail.com",
      officeAddressHi: "पंचायत भवन (ग्राम सचिवालय), ग्राम पटना, विकास खंड बड़हलगंज, गोरखपुर (उ.प्र.) - 273402",
      officeAddressEn: "Panchayat Bhawan (Gram Sachivalaya), Village Patna, Block Barhalganj, Gorakhpur (UP) - 273402",
      footerNoteHi: "केवल प्रमाणित एवं आधिकारिक ग्राम पंचायत जानकारी प्रकाशित की जाती है।",
      footerNoteEn: "Only verified and official Gram Panchayat records are published.",
      seoDescriptionHi: "ग्राम पंचायत पटना, बड़हलगंज, गोरखपुर (पिन 273402) का आधिकारिक डिजिटल ग्राम सूचना केंद्र।",
      seoDescriptionEn: "Official Digital Village Portal of Gram Panchayat Patna, Barhalganj, Gorakhpur (PIN 273402).",
    },
  });

  const categories = [
    { slug: "village-overview", nameHi: "गांव का दृश्य", nameEn: "Village Overview", sortOrder: 1 },
    { slug: "panchayat-building", nameHi: "ग्राम पंचायत भवन", nameEn: "Gram Panchayat Building", sortOrder: 2 },
    { slug: "temples", nameHi: "मंदिर एवं आस्था", nameEn: "Temples", sortOrder: 3 },
    { slug: "schools", nameHi: "विद्यालय एवं शिक्षा", nameEn: "Schools", sortOrder: 4 },
    { slug: "festivals", nameHi: "त्योहार एवं मेले", nameEn: "Festivals", sortOrder: 5 },
    { slug: "cultural-events", nameHi: "सांस्कृतिक कार्यक्रम", nameEn: "Cultural Events", sortOrder: 6 },
    { slug: "development-works", nameHi: "विकास कार्य", nameEn: "Development Works", sortOrder: 7 },
    { slug: "roads", nameHi: "सड़क एवं सेतु", nameEn: "Roads", sortOrder: 8 },
    { slug: "meetings", nameHi: "ग्राम सभा बैठकें", nameEn: "Community Meetings", sortOrder: 9 },
    { slug: "other-events", nameHi: "अन्य कार्यक्रम", nameEn: "Other Events", sortOrder: 10 },
  ];

  for (const cat of categories) {
    await prisma.galleryCategories.upsert({
      where: { slug: cat.slug },
      update: { nameHi: cat.nameHi, nameEn: cat.nameEn, sortOrder: cat.sortOrder },
      create: cat,
    });
  }

  console.log("Seed completed for Gram Panchayat Patna.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
