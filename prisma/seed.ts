import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seeding...");

  // 1. SEED ADMIN USER
  await prisma.user.upsert({
    where: { email: "admin@westtron-engineering.com.ng" },
    update: {},
    create: {
      email: "admin@westtron-engineering.com.ng",
      name: "System Administrator",
      role: "SUPER_ADMIN",
      emailVerified: true,
    },
  });
  console.log("✅ Admin user created");

  // 2. SEED SERVICES (From PDF Section "OUR SERVICES")
  const servicesData = [
    { title: "Electrical Instrumentation", slug: "electrical-instrumentation", description: "Comprehensive electrical and instrumentation engineering services for oil & gas facilities.", sortOrder: 1 },
    { title: "Procurement & Installation of Major Electrical Equipment", slug: "procurement-installation", description: "Sourcing and installing transformers, VFDs, E&I control panels, and major electrical assets.", sortOrder: 2 },
    { title: "Industrial Electrical Wiring and Installations", slug: "industrial-wiring", description: "High-standard industrial wiring, structural cabling, and internal electrical services.", sortOrder: 3 },
    { title: "Revamping and Maintenance", slug: "revamping-maintenance", description: "Power system protection, insulation, monitoring, and facility maintenance services.", sortOrder: 4 },
    { title: "Commissioning of Instruments & High Voltage Systems", slug: "commissioning-hv", description: "Specialized high voltage cable termination, splicing, and instrument commissioning.", sortOrder: 5 },
    { title: "Servicing of Electrical Equipment & Tools", slug: "equipment-servicing", description: "Routine maintenance and repair of electrical tools and field equipment.", sortOrder: 6 },
    { title: "Manpower Supply", slug: "manpower-supply", description: "Provision of skilled technical personnel for oil & gas operations.", sortOrder: 7 },
    { title: "General Contractor Services", slug: "general-contracting", description: "End-to-end contracting services for engineering and construction projects.", sortOrder: 8 },
  ];

  for (const s of servicesData) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: { ...s, published: true },
    });
  }
  console.log(`✅ ${servicesData.length} Services seeded`);

  // 3. SEED PROJECTS (From PDF Photo Captions & Descriptions)
  const projectsData = [
    {
      title: "Chevron Platform Installation",
      slug: "chevron-platform",
      category: "Oil & Gas Platform",
      client: "Chevron",
      location: "Niger Delta",
      description: "Installation of MCC Panel, Transformers, and Oil Well Control Panel/Servicing at Chevron Platform.",
      status: "Completed"
    },
    {
      title: "Dangote Refinery Instrumentation",
      slug: "dangote-refinery",
      category: "Refinery",
      client: "Dangote Industries",
      location: "Lagos",
      description: "Calibration of Transmitters, Installation of DCS Panel, Instrument Junction box, Gas and Smoke Detector, Pressure Testing and Commissioning.",
      status: "Completed"
    },
    {
      title: "AES Power Station HV Cable Termination",
      slug: "aes-power-station",
      category: "Power Generation",
      client: "AES Nigeria",
      location: "Lagos",
      description: "Terminating of high voltage cable in AES Power Station.",
      status: "Completed"
    },
    {
      title: "Delta Power Station Ughelli",
      slug: "delta-power-ughelli",
      category: "Power Generation",
      client: "Delta Power",
      location: "Ughelli, Delta State",
      description: "Terminating of high voltage cable in Delta Power Station, Delta 5, Ughelli.",
      status: "Completed"
    },
    {
      title: "Sapele Power Station HV Cable",
      slug: "sapele-power-station",
      category: "Power Generation",
      client: "Sapele Power",
      location: "Sapele, Delta State",
      description: "Terminating of high voltage cable in Sapele Power Station.",
      status: "Completed"
    },
    {
      title: "NPDC Gas Plant UPS Installation",
      slug: "npdc-gas-plant",
      category: "Gas Processing",
      client: "NPDC",
      location: "Warri",
      description: "Installation of UPS batteries at NPDC Gas Plant Control Room.",
      status: "Completed"
    },
    {
      title: "Gas Turbine Compressor Revamp",
      slug: "gas-turbine-compressor",
      category: "Maintenance",
      description: "Revamping and maintenance of gas turbine compressors.",
      status: "Completed"
    }
  ];

  for (const p of projectsData) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...p, published: true },
    });
  }
  console.log(`✅ ${projectsData.length} Projects seeded`);

  // 4. SEED CERTIFICATES (From PDF - Verified Valid Permits)
  const certsData = [
    {
      name: "NMDPRA Midstream & Downstream Service Permit",
      issuer: "Nigerian Midstream and Downstream Petroleum Regulatory Authority",
      permitNo: "NMDPRA/MDOGISP/25/9511309/N324013",
      validFrom: new Date("2025-04-09"),
      validTo: new Date("2026-04-09"),
      verified: true,
      fileUrl: "/certs/nmdpra-permit.pdf" // Placeholder path
    },
    {
      name: "NUPRC Oil Industry Service Permit",
      issuer: "Nigerian Upstream Petroleum Regulatory Commission",
      permitNo: "NUPRC/OGISP/25/1656161/N411982",
      validFrom: new Date("2025-04-02"),
      validTo: new Date("2026-04-02"),
      verified: true,
      fileUrl: "/certs/nuprc-permit.pdf" // Placeholder path
    },
    {
      name: "Tax Clearance Certificate",
      issuer: "Federal Inland Revenue Service",
      permitNo: "225316228597",
      validFrom: new Date("2025-02-13"),
      validTo: new Date("2025-12-31"),
      verified: true,
      fileUrl: "/certs/tcc.pdf" // Placeholder path
    },
    {
      name: "NSITF Employees' Compensation Scheme",
      issuer: "Nigeria Social Insurance Trust Fund",
      permitNo: "0213108",
      validFrom: new Date("2025-04-30"),
      validTo: new Date("2026-04-30"),
      verified: true,
      fileUrl: "/certs/nsitf.pdf" // Placeholder path
    }
  ];

  for (const c of certsData) {
    await prisma.certificate.create({
      data: c
    });
  }
  console.log(`✅ ${certsData.length} Certificates seeded`);

  // 5. SEED LEGAL PAGES (Placeholders)
  const legalPages = [
    { type: "privacy", title: "Privacy Policy", content: "<p>Privacy policy content pending generation based on NDPR standards.</p>" },
    { type: "terms", title: "Terms & Conditions", content: "<p>Terms and conditions content pending generation.</p>" },
    { type: "cookies", title: "Cookie Policy", content: "<p>Cookie policy content pending generation.</p>" }
  ];

  for (const lp of legalPages) {
    await prisma.legalPage.upsert({
      where: { type: lp.type },
      update: {},
      create: lp
    });
  }
  console.log("✅ Legal pages seeded");

  console.log("🎉 Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });