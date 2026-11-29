export const projects = [
  {
    id: 1,
    meta: 'Company Production System — 2026',
    name: 'Multi-Tenant Franchise POS',
    desc: 'Enterprise franchise POS & royalty calculation platform. Features PostgreSQL row-level lock ordering for concurrency safety, automated GST policies, FIFO financial adjustments, offline order reconciliation, and thermal receipt print services.',
    tags: ['Express.js', 'PostgreSQL', 'React', 'Financial Systems', 'Thermal Printing'],
    link: null,
    caseStudyId: 'pos',
  },
  {
    id: 2,
    meta: 'Company Production Platform — 2026',
    name: 'Sales CRM',
    desc: 'Full-stack enterprise CRM platform engineered with Express, TypeScript, PostgreSQL (Prisma ORM), and React. Features lead & customer lifecycles, interactive Kanban deal boards, high-precision financial expense analytics (Decimal 14,2), and role-based permissions.',
    tags: ['TypeScript', 'Express.js', 'Prisma ORM', 'PostgreSQL', 'React', 'Tailwind'],
    link: null,
    caseStudyId: 'sales-crm',
  },
  {
    id: 3,
    meta: 'Personal Project — Nov 2026',
    name: 'Ecomm — High-Concurrency Storefront & Admin Portal',
    desc: 'Production-grade eCommerce system built with PostgreSQL, Express, React, and TypeScript. Features atomic conditional stock reservations inside PostgreSQL transactions to prevent overselling, audit-backed inventory movement ledgers, delivery OTP validation, and decoupled Admin & Storefront applications.',
    tags: ['TypeScript', 'PostgreSQL', 'Prisma ORM', 'React', 'Zustand', 'Docker'],
    link: 'https://github.com/Gabrial-8467/Ecomm',
  },
];
