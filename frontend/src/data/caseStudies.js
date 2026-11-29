export const caseStudies = {
  pos: {
    id: 'pos',
    title: 'Multi-Tenant Franchise POS & Royalty Engine',
    subtitle: 'High-concurrency restaurant point-of-sale, offline order synchronization, and automated franchise royalty settlement.',
    badge: 'Enterprise Production System',
    timeline: '2026',
    role: 'Full-Stack Developer / Backend Architect',
    organization: 'Vibrantick Infotech Solutions',
    stack: [
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'React',
      'Docker',
      'WebSockets',
      'Thermal Print Daemon',
    ],
    overview:
      'A multi-tenant point-of-sale (POS) and franchise governance platform engineered for high-volume restaurant chains. The platform handles distributed kitchen order tickets, offline order continuity, table turnarounds, thermal receipt printing, and automated franchisee royalty accounting across multi-city branches.',
    problem:
      'Multi-branch restaurant operations face two critical failure points: kitchen network outages during lunch/dinner rushes leading to lost orders, and financial discrepancies in monthly franchisee royalty settlements caused by concurrent invoice payments, retroactive order refunds, and varying interstate GST tax codes.',
    architecture: [
      {
        title: 'Multi-Tenant Schema Isolation',
        desc: 'Scoped database isolation across franchise branches ensuring independent order queues, menu catalogs, and tax configurations while centralizing royalty ledger calculations for the franchisor.',
      },
      {
        title: 'Offline-First POS Synchronization',
        desc: 'Local browser / desktop cache queues store kitchen tickets during internet drops, synchronizing back to PostgreSQL with original capture timestamps when connectivity restores.',
      },
      {
        title: 'Distributed Billing & Print Daemon',
        desc: 'Micro-daemon service communicating directly with thermal printers over ESC/POS protocols while distributed cron jobs handle scheduled royalty calculations.',
      },
    ],
    challenges: [
      {
        title: 'Concurrency & Deadlock Prevention (Row-Level Lock Ordering)',
        problem:
          'High volumes of simultaneous payments, invoices, and reversals across multiple franchises triggered race conditions and deadlocks in PostgreSQL.',
        solution:
          'Enforced deterministic row-level lock ordering across payment and invoice records with idempotent replay logic and PostgreSQL unique partial indexes on RoyaltyPaymentReversal.',
      },
      {
        title: 'Cumulative Refund Capping Across Billing Cycles',
        problem:
          'Orders refunded across multiple separate monthly billing cycles previously caused over-crediting and duplicate deductions.',
        solution:
          'Engineered a dedicated RoyaltyRefundLedger to track and cap cumulative refunds on an order level, strictly preventing refunds from exceeding the original order total.',
      },
      {
        title: 'Offline Order Reconciliation',
        problem:
          'POS devices completing orders offline during network blackouts resulted in billing interval mismatches when reconnected days later.',
        solution:
          'Preserved offlineTakenAt timestamps with fallback to completion dates and added comprehensive audit metadata, ensuring orders resolve strictly to their true billing interval.',
      },
      {
        title: 'Dynamic Tax & FIFO Adjustment Consumption',
        problem:
          'Varying interstate tax rules (IGST vs CGST/SGST) and carrying forward franchisee credit balances.',
        solution:
          'Implemented state-code based Place of Supply (POS) validation and a FIFO adjustment consumption engine backed by PostgreSQL check constraints (remaining_amount >= 0 AND <= amount).',
      },
      {
        title: 'Distributed Background Processing with Fencing Tokens',
        problem:
          'Multiple backend instances running scheduled billing batches risked double-invoicing franchises.',
        solution:
          'Implemented distributed cron job leasing with heartbeat monitors and fencing tokens, guaranteeing that exactly one worker executes billing cycles.',
      },
    ],
    results: [
      { metric: '100%', label: 'Settlement Accuracy', detail: 'Zero financial discrepancy across franchisee billing cycles.' },
      { metric: '0', label: 'Deadlocks', detail: 'Eliminated concurrent payment and invoice race conditions.' },
      { metric: '19/19', label: 'Audit Suites Passed', detail: 'Passed 10-phase second-level adversarial security and financial audits.' },
      { metric: '100%', label: 'Offline Continuity', detail: 'Zero lost kitchen order tickets during peak network outages.' },
    ],
  },

  'sales-crm': {
    id: 'sales-crm',
    title: 'Sales CRM Enterprise Platform',
    subtitle: 'Full-stack enterprise CRM with real-time deal pipeline Kanban, expense tracking, and role-based access control.',
    badge: 'Enterprise Production System',
    timeline: '2026',
    role: 'Full-Stack Developer',
    organization: 'Vibrantick Infotech Solutions',
    stack: [
      'TypeScript',
      'Node.js',
      'Express.js',
      'Prisma ORM',
      'PostgreSQL',
      'React',
      'Tailwind CSS',
      'Vite',
    ],
    overview:
      'An enterprise sales and financial operations CRM built for high-performance sales teams. It combines full customer/deal lifecycle tracking, interactive Kanban pipeline stages, automated sales targets, and an expense management suite into a single high-velocity interface.',
    problem:
      'The sales and finance teams suffered from fragmented workflows across spreadsheets, lack of visibility into deals, out-of-order search race conditions in client lists, and floating-point rounding errors when calculating multi-month expense aggregations.',
    architecture: [
      {
        title: 'TypeScript & Prisma Modular Monolith',
        desc: 'Strictly typed service-repository architecture ensuring type safety from database models all the way to React components.',
      },
      {
        title: 'Zero-Downtime Migration Discipline',
        desc: 'Enforced strict prisma migrate deploy workflows with zero destructive schema pushes, ensuring continuous production availability.',
      },
      {
        title: 'High-Precision Financial Engine',
        desc: 'Built around PostgreSQL Decimal(14,2) column structures, preventing precision loss and floating-point arithmetic errors across multi-currency operations.',
      },
    ],
    challenges: [
      {
        title: 'Floating-Point Drift in Expense Calculations',
        problem:
          'Standard JavaScript floating-point numbers led to cumulative penny drift in 6-month expense aggregations and multi-category totals.',
        solution:
          'Enforced a Decimal(14,2) ceiling (999,999,999,999.99) at the Prisma and database level, sanitizing all inputs and executing server-side integer/decimal math.',
      },
      {
        title: 'Frontend Search Request Storms & Race Conditions',
        problem:
          'Rapid keystrokes in client and deal search filters triggered out-of-order network responses, leaving stale search results displayed.',
        solution:
          'Integrated a 300ms debounced input engine coupled with AbortController signal cancellations, eliminating request storms and race conditions completely.',
      },
      {
        title: 'Relational Integrity in Dynamic Transaction Modals',
        problem:
          'Editing expense records referencing inactive or deleted deals/customers caused foreign key crashes (Prisma P2003 error).',
        solution:
          'Built dynamic fallback option resolvers and service-layer validation to gracefully handle referenced records without throwing unhandled exceptions.',
      },
      {
        title: 'Interactive Deal Pipeline Kanban Board',
        problem:
          'Moving deals across lifecycle stages required real-time responsiveness without sacrificing role-based permission validation.',
        solution:
          'Built an optimistic UI drag-and-drop Kanban workflow that immediately reflects stage changes on the client while asynchronously validating permissions and updating audit logs on the server.',
      },
    ],
    results: [
      { metric: '<100ms', label: 'Query Latency', detail: 'Instantaneous response times across 6-month expense aggregations.' },
      { metric: '0', label: 'Floating Point Drift', detail: 'Exact penny-perfect balance reconciliation across all accounts.' },
      { metric: '100%', label: 'Search Reliability', detail: 'Eliminated out-of-order UI glitches and request storms.' },
      { metric: '14/14', label: 'Audit Bugs Resolved', detail: 'Successfully passed dual-round financial and race-condition audits.' },
    ],
  },
};
