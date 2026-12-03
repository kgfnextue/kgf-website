import {
  BarChart2,
  Truck,
  Gift,
  ShoppingBag,
  Package,
  Car,
  Dumbbell,
  Building2,
  Store,
  Code2,
} from 'lucide-react';

const services = [
  {
    slug: 'dms',
    icon: BarChart2,
    title: 'DMS',
    full: 'Distributor Management System',
    desc: 'Manage distributor operations, orders, inventory, billing, and channel performance in one connected system.',
    overview:
      'Bring distributor operations into one reliable workspace. Give teams a shared view of orders, stock, billing, retailer activity, and account performance so everyday decisions are based on current information.',
    capabilities: [
      'Distributor, retailer, and outlet account management',
      'Order booking, processing, and fulfilment visibility',
      'Inventory, stock movement, and replenishment alerts',
      'Billing, returns, and operational document workflows',
      'Role-based dashboards and channel performance reports',
    ],
    outcomes: [
      'A clearer view of channel activity and outstanding orders',
      'Fewer disconnected spreadsheets and manual handoffs',
      'More consistent processes across locations and teams',
    ],
    accent: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  },
  {
    slug: 'sfa',
    icon: Truck,
    title: 'SFA',
    full: 'Sales Force Automation',
    desc: 'Help field teams plan visits, capture orders, track targets, and stay connected to sales operations.',
    overview:
      'Connect field representatives and managers with a practical mobile-first sales workflow. Plan routes, record visits, capture orders, and review progress from a shared view of field activity.',
    capabilities: [
      'Territory, beat, and visit planning',
      'Attendance and location-aware visit records',
      'Mobile order capture and customer follow-ups',
      'Target, sales, and expense tracking',
      'Manager dashboards for team activity and performance',
    ],
    outcomes: [
      'More structured field execution and visit coverage',
      'Faster visibility into orders and team progress',
      'Better coordination between representatives and managers',
    ],
    accent: 'bg-sky-50 text-sky-600 border-sky-100',
  },
  {
    slug: 'loyalty-programs',
    icon: Gift,
    title: 'Loyalty Programs',
    full: 'Loyalty & Rewards Platform',
    desc: 'Build lasting customer and dealer relationships with rewards, engagement, and redemption workflows.',
    overview:
      'Design a loyalty experience around the way your channel works. Configure earning rules and campaigns, give members visibility into rewards, and track engagement through redemption and performance reports.',
    capabilities: [
      'Dealer, retailer, or customer enrollment',
      'Configurable points, tiers, and earning rules',
      'Campaigns, promotions, and reward catalogue management',
      'Digital voucher and redemption workflows',
      'Member engagement and program performance reporting',
    ],
    outcomes: [
      'Consistent reward journeys across customer touchpoints',
      'Clear visibility into participation and redemptions',
      'Flexible programs that can evolve with business goals',
    ],
    accent: 'bg-rose-50 text-rose-600 border-rose-100',
  },
  {
    slug: 'retailer-delivery-app',
    icon: ShoppingBag,
    title: 'Retailer Delivery App',
    full: 'Retailer Delivery Application',
    desc: 'Keep retailers informed with order status, delivery updates, digital documents, and payment options.',
    overview:
      'Give retailers and delivery teams a simple mobile view of the order journey. Share dispatch updates, capture proof of delivery, and keep invoices and payment records accessible.',
    capabilities: [
      'Order status and dispatch notifications',
      'Delivery route and assignment visibility',
      'Digital proof of delivery and delivery notes',
      'Invoice access and payment collection records',
      'Offline-friendly workflows with sync when connected',
    ],
    outcomes: [
      'Fewer calls to check delivery status',
      'More reliable delivery confirmation records',
      'A smoother post-order experience for retailers',
    ],
    accent: 'bg-amber-50 text-amber-600 border-amber-100',
  },
  {
    slug: 'fmcg-distribution',
    icon: Package,
    title: 'FMCG Distribution',
    full: 'FMCG Distribution Suite',
    desc: 'Coordinate orders, stock, schemes, secondary sales, and day-to-day distributor operations.',
    overview:
      'Support the full rhythm of FMCG distribution with connected workflows for sales, inventory, billing, and dispatch. Help distributors and brands work from a consistent view of primary and secondary movement.',
    capabilities: [
      'Order booking and distributor billing workflows',
      'Stock, batch, expiry, and return management',
      'Secondary sales and outlet-level activity capture',
      'Schemes, pricing, and promotional visibility',
      'Dispatch, collections, and distribution reports',
    ],
    outcomes: [
      'Improved visibility across stock and sales movement',
      'More consistent execution of schemes and pricing',
      'Faster access to operational reports for decision-makers',
    ],
    accent: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  },
  {
    slug: 'automobile-loyalty',
    icon: Car,
    title: 'Automobile Loyalty',
    full: 'Automobile Dealer & Mechanic Platform',
    desc: 'Engage dealers and mechanics with purchase-linked rewards, service reminders, and program insights.',
    overview:
      'Build stronger automotive channel relationships with a loyalty platform for dealers, mechanics, and service networks. Track participation and reward activity while keeping program rules and member communication organized.',
    capabilities: [
      'Dealer and mechanic registration and profile management',
      'Purchase-linked points and reward rule configuration',
      'QR or code-based transaction and claim capture',
      'Reward catalogue, voucher, and redemption tracking',
      'Engagement campaigns and network performance analytics',
    ],
    outcomes: [
      'A more consistent engagement experience across the network',
      'Clearer visibility into claims, points, and redemptions',
      'Program insights to guide channel engagement',
    ],
    accent: 'bg-violet-50 text-violet-600 border-violet-100',
  },
  {
    slug: 'gym-management',
    icon: Dumbbell,
    title: 'Gym Management',
    full: 'Fitness & Gym ERP Software',
    desc: 'Manage memberships, attendance, renewals, payments, and staff schedules from one system.',
    overview:
      'Simplify the day-to-day administration of a fitness centre. Keep member profiles, visits, memberships, and payment schedules together, with reminders and operational reports for staff.',
    capabilities: [
      'Member profiles, plans, and membership history',
      'Attendance and check-in management',
      'Renewal, fee, and payment tracking',
      'Trainer schedules and member communication',
      'Membership and revenue reporting',
    ],
    outcomes: [
      'Less time spent on manual member and renewal tracking',
      'A clearer view of attendance and active memberships',
      'More consistent follow-up with members',
    ],
    accent: 'bg-red-50 text-red-600 border-red-100',
  },
  {
    slug: 'society-management',
    icon: Building2,
    title: 'Society Management',
    full: 'Residential Society Web & App',
    desc: 'Coordinate resident services, maintenance, visitor access, notices, and shared amenities.',
    overview:
      'Connect residents, committee members, and facility teams in one community platform. Organize requests and notices while making routine society services easier to access.',
    capabilities: [
      'Resident, household, and tenancy records',
      'Maintenance billing and payment tracking',
      'Visitor and gate-entry workflows',
      'Community notices and resident communication',
      'Amenity booking, helpdesk, and issue tracking',
    ],
    outcomes: [
      'More transparent communication with residents',
      'A consistent record of requests and resolutions',
      'Simpler coordination of recurring society operations',
    ],
    accent: 'bg-teal-50 text-teal-600 border-teal-100',
  },
  {
    slug: 'retailer-shop-app',
    icon: Store,
    title: 'Retailer Shop App',
    full: 'B2B Retailer Ordering Portal',
    desc: 'Give retailers a digital catalogue to browse products, view schemes, and place repeat orders.',
    overview:
      'Make business-to-business ordering accessible beyond the sales visit. Let retailers browse an approved catalogue, see relevant pricing and schemes, and keep their order history in one place.',
    capabilities: [
      'Product catalogue with search and category browsing',
      'Retailer-specific pricing and scheme visibility',
      'Cart, order placement, and reorder history',
      'Order status, invoice, and payment information',
      'Retailer and product activity reports',
    ],
    outcomes: [
      'A convenient ordering channel for retailers',
      'Better visibility of products and active schemes',
      'Faster repeat ordering with accessible purchase history',
    ],
    accent: 'bg-orange-50 text-orange-600 border-orange-100',
  },
  {
    slug: 'custom-software-development',
    icon: Code2,
    title: 'Custom Development',
    full: 'Custom SaaS & Enterprise Software Development',
    desc: 'Design and build tailored web platforms, mobile apps, and integrations around your business workflows.',
    overview:
      'When standard product workflows do not fully fit, work with our team to shape a custom solution around your operating needs. From requirements and architecture to implementation and launch, the delivery process stays focused on practical outcomes.',
    capabilities: [
      'Business workflow discovery and solution planning',
      'Custom web application and mobile app development',
      'API and third-party system integrations',
      'Cloud deployment, monitoring, and release support',
      'Ongoing product iteration and technical maintenance',
    ],
    outcomes: [
      'Software aligned to the needs of your teams and customers',
      'Connected processes with fewer manual handoffs',
      'A clear path from initial requirements to continued improvement',
    ],
    accent: 'bg-slate-100 text-slate-700 border-slate-200',
  },
];

export default services;
