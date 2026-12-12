// Single source of copy for the multipage site. Claims here are limited to what the
// business has confirmed: no invented specs, lead times, quantities, dates or outcomes.

export const BUILDINGCONNECTED_URL =
  'https://app.buildingconnected.com/companies/6a189457e47e1344da1181b1/profile';

export const NAV = [
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Industries', href: '/industries' },
  { label: 'Projects', href: '/projects' },
  { label: 'Our Process', href: '/our-process' },
  { label: 'About', href: '/about' },
  { label: 'Partners', href: '/partners' },
];

export const FOOTER = {
  company: [
    { label: 'About', href: '/about' },
    { label: 'Our Process', href: '/our-process' },
    { label: 'Partners', href: '/partners' },
    { label: 'Contact', href: '/contact' },
  ],
  supply: [
    { label: 'Capabilities', href: '/capabilities' },
    { label: 'Industries', href: '/industries' },
    { label: 'Projects', href: '/projects' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Submit a Project', href: '/submit-project' },
  ],
};

/* ───────────── Capabilities ───────────── */

export const CAPABILITIES = [
  {
    slug: 'cabinets',
    name: 'Cabinets',
    badge: 'Core program',
    card: 'Kitchen and unit cabinetry supplied to project specifications, quantities, and delivery schedules.',
    photo: '/cabs_clean/kitchens/Flour-Shaker_Kitchen.jpg',
    summary:
      'Cabinetry is the center of what Vulpine supplies. We price and coordinate kitchen, bath, laundry, and utility cabinetry against the plans, the unit matrix, and the delivery schedule the project is working to.',
    covers: [
      'Kitchen, bath, laundry, and utility cabinetry for individual units and repeated unit types',
      'Framed and frameless construction, supplied under two collections',
      'Cabinet hardware (pulls and knobs) quoted with the cabinet package',
      'Coordination with countertops, vanities, and trim so openings and dimensions line up',
    ],
    collections: [
      {
        name: 'Vulpine Reserve',
        type: 'Framed cabinetry',
        image: '/navigation/reserve-framed.webp',
        text: 'Our framed collection. Specify it where the project calls for framed construction.',
      },
      {
        name: 'Alta Euro',
        type: 'Frameless cabinetry',
        image: '/navigation/alta-euro.webp',
        text: 'Our frameless collection. Specify it where the project calls for frameless construction.',
      },
    ],
    needs: [
      'Plans and elevations, or a cabinet schedule if one exists',
      'Unit matrix with counts per unit type',
      'Framed or frameless requirement, and the collection if already selected',
      'Door style and finish selections, or the specification section that names them',
      'Hardware requirements, if specified',
      'Bid due date and the date material is needed on site',
    ],
    specs: [
      'Framed vs. frameless construction',
      'Door style and finish named in the specification',
      'Box layouts and quantities per unit type',
      'Hardware selections',
      'Whether countertops and vanities are priced with the cabinets',
      'Delivery staging by building, floor, or phase',
    ],
    adjacent: [
      ['countertops', 'Countertop openings and overhangs depend on final cabinet layouts.'],
      ['vanities', 'Bath casework is priced alongside unit kitchens when the scope is shared.'],
      ['interior-finish-packages', 'Cabinets are most often one line in a larger finish package.'],
    ],
    extra: {
      label: 'Preview door styles and finishes',
      href: '/visualizer',
      text: 'The cabinet visualizer lets you preview door styles, finishes, and hardware before you send scope.',
    },
  },
  {
    slug: 'vanities',
    name: 'Vanities',
    card: 'Bath vanities and casework coordinated with countertop and plumbing selections.',
    summary:
      'Bath vanities are quoted by unit type and bath count, and coordinated with the countertop and plumbing selections that sit on them.',
    covers: [
      'Bath vanities and bath casework by unit type',
      'Vanity hardware where it is part of the specification',
      'Coordination with countertop and sink selections',
    ],
    needs: [
      'Bath count by unit type',
      'Vanity sizes and configurations from the plans or schedule',
      'Countertop and sink requirements, if specified',
      'Finish selections or the specification section that names them',
      'Bid due date and required delivery dates',
    ],
    specs: [
      'Vanity widths and configurations',
      'Countertop and sink coordination',
      'Plumbing fixture cutouts or selections',
      'Finish and hardware selections',
    ],
    adjacent: [
      ['cabinets', 'Vanities are often priced in the same package as unit cabinetry.'],
      ['countertops', 'Vanity tops need to be matched to the vanity configuration.'],
      ['interior-finish-packages', 'Bath scope can be priced with the rest of the unit finishes.'],
    ],
  },
  {
    slug: 'countertops',
    name: 'Countertops',
    card: 'Surface materials sourced and coordinated against cabinet and vanity packages.',
    summary:
      'Countertop scope depends on the cabinet and vanity layouts under it. We source the surface the specification calls for and coordinate it against those packages.',
    covers: [
      'Kitchen and bath countertop surfaces named in the specification',
      'Coordination with cabinet and vanity layouts',
      'Alternates, where they are worth considering and clearly documented',
    ],
    needs: [
      'Surface material and any named product or color in the specification',
      'Cabinet and vanity layouts, or the plans that show them',
      'Unit matrix with counts per unit type',
      'Edge, backsplash, and sink requirements, if specified',
      'Bid due date and required delivery dates',
    ],
    specs: [
      'Surface material and named product',
      'Edge profile and backsplash',
      'Sink and cutout requirements',
      'Cabinet and vanity layouts the top must fit',
    ],
    adjacent: [
      ['cabinets', 'Tops are measured and ordered against the final cabinet layout.'],
      ['vanities', 'Vanity tops are coordinated with the vanity scope.'],
      ['interior-finish-packages', 'Countertops are commonly priced as part of a unit finish package.'],
    ],
  },
  {
    slug: 'doors',
    name: 'Doors',
    card: 'Interior and entry door packages supplied to the door schedule.',
    summary:
      'Door scope is driven by the door schedule. We price against the schedule line by line and coordinate delivery with the rest of the interior finishes.',
    covers: [
      'Interior and entry doors listed on the door schedule',
      'Door hardware where it is part of the specification',
      'Coordination with trim and casing scope',
    ],
    needs: [
      'The door schedule, or plans that show door sizes, swings, and types',
      'Unit matrix with counts per unit type',
      'Hardware requirements, if specified',
      'Fire-rating or other code requirements called out in the documents',
      'Bid due date and required delivery dates',
    ],
    specs: [
      'Door sizes, swings, and types on the schedule',
      'Hardware and finish selections',
      'Rating requirements named in the documents',
      'Whether trim and casing are priced with the doors',
    ],
    adjacent: [
      ['trim-and-molding', 'Casing and base are coordinated with door and opening sizes.'],
      ['windows', 'Doors and windows are often scheduled and delivered together.'],
      ['interior-finish-packages', 'Door packages are commonly one line of a unit finish package.'],
    ],
  },
  {
    slug: 'windows',
    name: 'Windows',
    card: 'Window supply coordinated against the window schedule and project timeline.',
    summary:
      'Window scope follows the window schedule and the project timeline. We review the schedule and the specification, and confirm what is in scope before pricing.',
    covers: [
      'Windows listed on the window schedule',
      'Coordination of delivery with the construction schedule',
    ],
    needs: [
      'The window schedule and the specification section',
      'Elevations or plans showing window locations and sizes',
      'Performance or code requirements named in the documents',
      'Bid due date and the date windows are needed on site',
    ],
    specs: [
      'Sizes, types, and operation on the schedule',
      'Performance requirements in the specification',
      'Glazing and finish requirements, if specified',
      'Delivery sequencing against framing and exterior work',
    ],
    adjacent: [
      ['doors', 'Exterior and interior openings are often scheduled together.'],
      ['trim-and-molding', 'Window casing is coordinated with trim scope.'],
      ['interior-finish-packages', 'Windows can be priced with the wider finish package.'],
    ],
  },
  {
    slug: 'flooring',
    name: 'Flooring',
    card: 'Flooring materials supplied by area takeoff and unit type.',
    summary:
      'Flooring is priced by area and unit type. We confirm quantities against the plans and finish schedule and coordinate delivery with the rest of the interior.',
    covers: [
      'Flooring materials named in the finish schedule',
      'Area-based quantities by unit type and common area',
      'Coordination of delivery with interior finish sequencing',
    ],
    needs: [
      'Finish schedule and the specification section for flooring',
      'Plans or area takeoff by unit type and common area',
      'Product or color named in the documents, if any',
      'Bid due date and the date material is needed on site',
    ],
    specs: [
      'Material and named product',
      'Area quantities by unit type and space',
      'Transitions and trim requirements',
      'Delivery staging by building or floor',
    ],
    adjacent: [
      ['trim-and-molding', 'Base and transitions are coordinated with flooring selections.'],
      ['cabinets', 'Cabinet and flooring installation sequencing affects release timing.'],
      ['interior-finish-packages', 'Flooring is commonly priced with the full unit finish package.'],
    ],
  },
  {
    slug: 'wall-panels',
    name: 'Wall Panels',
    card: 'Panel and surface products for interior wall applications.',
    summary:
      'Wall panel scope is defined by the specification and the locations shown on the plans. We review those documents and confirm the panel product and quantities before pricing.',
    covers: [
      'Panel and surface products for interior wall applications',
      'Quantities by location, taken from the plans',
    ],
    needs: [
      'Plans or elevations showing where panels are used',
      'The specification section or a named product',
      'Dimensions or a takeoff, if one exists',
      'Bid due date and the date material is needed on site',
    ],
    specs: [
      'Panel product and finish',
      'Wall dimensions and locations',
      'Trim and edge requirements',
      'Coordination with adjacent finishes',
    ],
    adjacent: [
      ['trim-and-molding', 'Panel edges and transitions often rely on trim scope.'],
      ['cabinets', 'Panels can sit next to cabinetry in common areas and amenity spaces.'],
      ['interior-finish-packages', 'Panels can be priced as one category of a larger package.'],
    ],
  },
  {
    slug: 'trim-and-molding',
    name: 'Trim & Molding',
    card: 'Base, casing, and molding profiles supplied by linear takeoff.',
    summary:
      'Trim and molding is priced by profile and linear footage. We confirm profiles against the specification and coordinate delivery with doors, flooring, and wall finishes.',
    covers: [
      'Base, casing, and molding profiles named in the documents',
      'Linear quantities by profile',
      'Coordination with doors, windows, and flooring',
    ],
    needs: [
      'Profiles named in the finish schedule or specification',
      'Plans or a linear takeoff by unit type',
      'Primed, paint-ready, or finished requirements, if specified',
      'Bid due date and the date material is needed on site',
    ],
    specs: [
      'Profile and size',
      'Material and finish requirement',
      'Linear footage by unit type',
      'Matching to door and window casing',
    ],
    adjacent: [
      ['doors', 'Casing is matched to door and opening sizes.'],
      ['flooring', 'Base and transitions are coordinated with flooring.'],
      ['interior-finish-packages', 'Trim is commonly priced with the full finish package.'],
    ],
  },
  {
    slug: 'interior-finish-packages',
    name: 'Interior Finish Packages',
    card: 'Multiple finish categories sourced, priced, and coordinated through one supply relationship.',
    summary:
      'A finish package prices several categories together so the project team deals with one supplier, one set of assumptions, and one delivery plan. Each category is still priced on its own line so it can be read, compared, and adjusted.',
    covers: [
      'Any combination of cabinets, vanities, countertops, doors, windows, flooring, wall panels, and trim',
      'Category-by-category pricing with clear inclusions, exclusions, assumptions, and alternates',
      'Delivery planned across categories so lead times and releases line up instead of colliding',
    ],
    needs: [
      'The full set of plans and specifications, or the finish schedule',
      'Unit matrix with counts per unit type',
      'Which categories are in scope, and which are handled elsewhere',
      'Bid due date and the delivery dates the schedule requires',
      'Phasing, occupied-site, or access constraints',
    ],
    specs: [
      'Which categories are bundled and which are priced separately',
      'Selections that must stay consistent across unit types',
      'Release sequence by building or phase',
      'Alternates the project team wants to see',
    ],
    adjacent: [
      ['cabinets', 'Cabinetry is the core category in most packages.'],
      ['countertops', 'Countertops and vanities follow the cabinet layouts.'],
      ['flooring', 'Flooring and trim complete the interior finish scope.'],
    ],
  },
];

export const capabilityBySlug = (slug) => CAPABILITIES.find((c) => c.slug === slug);

/* ───────────── Industries ───────────── */

export const INDUSTRY_GROUPS = [
  {
    label: 'Project types',
    note: 'How the project is built and delivered.',
    items: [
      {
        id: 'multifamily',
        name: 'Multifamily',
        text: 'Multifamily procurement is driven by unit mix. Vulpine prices the finish scope against the unit matrix, holds the selections consistent across unit types, and sequences delivery so material lands building by building instead of all at once.',
        points: [
          'Pricing by unit type and unit count',
          'Consistent selections across the community',
          'Delivery staged by building or phase',
          'Coordination with the construction schedule',
        ],
      },
      {
        id: 'apartment-renovations',
        name: 'Apartment Renovations & Unit Turns',
        text: 'Renovation work runs on turn speed. Vulpine builds a standard package around the approved scope so every unit pulls from the same selections, and coordinates release quantities against the turn schedule rather than the whole property at once.',
        points: [
          'Standardized turn packages',
          'Release quantities matched to turn pace',
          'Refacing and replacement scope options',
          'Repeat ordering against an approved spec',
        ],
      },
      {
        id: 'new-construction',
        name: 'New Construction',
        text: 'On new construction, lead times decide whether a schedule holds. Vulpine reviews the finish scope at bid, confirms quantities against the plans and schedules, and works lead times backward from the dates the material is actually needed.',
        points: [
          'Bid-stage scope review',
          'Quantities confirmed against plans and schedules',
          'Lead times worked against construction dates',
          'Delivery coordination through completion',
        ],
      },
      {
        id: 'commercial-development',
        name: 'Commercial Development',
        text: 'Commercial interiors carry specification requirements that have to be matched, not approximated. Vulpine reviews the finish schedule and specifications, sources product that meets what is called for, and documents alternates clearly when they are worth considering.',
        points: [
          'Specification-driven sourcing',
          'Documented alternates where appropriate',
          'Coordination with the project team and design',
          'Delivery around active site conditions',
        ],
      },
      {
        id: 'hospitality',
        name: 'Hospitality',
        text: 'Hospitality projects repeat a room package many times over and hold the public areas to a different standard. Vulpine prices both, keeps the room package consistent across keys, and coordinates delivery around renovation phasing or opening dates.',
        points: [
          'Guest room packages priced by key count',
          'Public and amenity area scope',
          'Phasing around occupancy or opening dates',
          'Consistency across repeated room types',
        ],
      },
      {
        id: 'senior-living',
        name: 'Senior Living',
        text: 'Senior living carries requirements that sit outside standard multifamily. Vulpine reviews the accessibility and durability requirements in the specifications, sources against them, and coordinates delivery around communities that are frequently occupied during the work.',
        points: [
          'Accessibility requirements reviewed in scope',
          'Durability-driven product selection',
          'Unit and common area packages',
          'Delivery around occupied communities',
        ],
      },
    ],
  },
  {
    label: 'Buyer roles',
    note: 'Who is buying, and what they need from a supplier.',
    items: [
      {
        id: 'residential-builders',
        name: 'Residential Builders',
        text: 'Builders work from plans and option programs. Vulpine prices the finish package by plan, keeps the standard and upgrade selections organized, and releases material against the start schedule instead of one house at a time.',
        points: [
          'Pricing by plan and elevation',
          'Standard and upgrade selections',
          'Releases against the start schedule',
          'Consistent supply across a community',
        ],
      },
      {
        id: 'general-contractors',
        name: 'General Contractors',
        text: 'General contractors need pricing they can put straight into a bid and a supplier who answers during the award window. Vulpine responds to bid invitations with clear scope boundaries, itemized categories, and the documentation the bid package requires.',
        points: [
          'Bid invitations reviewed and returned on schedule',
          'Clear scope inclusions and exclusions',
          'Itemized category pricing',
          'Communication maintained through award',
        ],
      },
    ],
  },
];

/* ───────────── Process ───────────── */

export const PROCESS = [
  {
    title: 'Receive the project information',
    text: 'Send whatever the project has. Plans and specifications are ideal, but a scope narrative, a unit matrix, or a bid invitation is enough to start.',
    receive: ['Plans, specifications, finish and door schedules', 'Unit matrix or quantities', 'Bid invitation and due date'],
    do: ['Log the documents against the project', 'Confirm the categories and the bid date'],
    next: ['A defined starting set of documents'],
  },
  {
    title: 'Review scope and specifications',
    text: 'We review the project against the documents: which categories are in scope, what the specifications call for, and where quantities come from.',
    receive: ['The logged project documents'],
    do: ['Confirm scope boundaries', 'Review specifications and selections', 'Establish the quantity basis'],
    next: ['A working scope and a list of open items'],
  },
  {
    title: 'Clarify missing information and assumptions',
    text: 'Questions are raised before pricing, not after. Where information is missing we say what is missing and state the assumption we would otherwise carry.',
    receive: ['Open items from scope review'],
    do: ['Send questions to the project team', 'Document the assumptions we will price on'],
    next: ['Answers, or assumptions the team has acknowledged'],
  },
  {
    title: 'Source products and prepare category pricing',
    text: 'Products are sourced to the specification and priced by category so the proposal can be read line by line, with alternates documented where they are worth considering.',
    receive: ['Confirmed scope and assumptions'],
    do: ['Source products that fit the requirements', 'Price by category', 'Record inclusions, exclusions, and alternates'],
    next: ['Category pricing ready for the proposal'],
  },
  {
    title: 'Submit the proposal and coordinate revisions',
    text: 'The proposal goes back in the format the bid or the project team requires. We stay available through review, scope questions, and revisions.',
    receive: ['Bid format requirements and the due date'],
    do: ['Submit the proposal', 'Answer scope questions', 'Issue revisions and alternates'],
    next: ['A proposal under review by the project team'],
  },
  {
    title: 'Confirm the awarded scope and approvals',
    text: 'After award, the scope is confirmed against what was bid, and selections and approvals are completed before anything is ordered.',
    receive: ['Award or notice to proceed', 'Final selections and approvals'],
    do: ['Reconcile the awarded scope to the proposal', 'Resolve remaining questions'],
    next: ['An approved scope ready to order'],
  },
  {
    title: 'Place orders',
    text: 'Material is ordered against the confirmed scope and approved selections.',
    receive: ['The approved scope and release information'],
    do: ['Place orders for confirmed categories', 'Track order confirmations'],
    next: ['Orders in progress, with a delivery plan to build'],
  },
  {
    title: 'Coordinate releases, freight, and delivery',
    text: 'Releases are planned against what the site can receive. Freight and delivery are coordinated with the project team, and changes are handled as the schedule moves.',
    receive: ['Site access, phasing, and delivery windows'],
    do: ['Plan staged releases', 'Coordinate freight and delivery', 'Adjust as the schedule changes'],
    next: ['Delivered material, with follow-through on open items'],
  },
];

/* ───────────── About ───────────── */

export const PRINCIPLES = [
  ['Maintained supplier relationships', 'Supply relationships are maintained before a project needs them, not assembled after an award.'],
  ['Clear communication', 'One point of contact through review, pricing, award, and delivery.'],
  ['Specification-based sourcing', 'Product sourced against the specification and the schedule the project is actually working to.'],
  ['Coordination across categories', 'Categories coordinated together so lead times and deliveries line up instead of colliding.'],
  ['Practical logistics planning', 'Freight and delivery planned around site conditions, phasing, and what a site can receive.'],
  ['Follow-through after award', 'Follow-through after award, which is where most supply relationships are actually judged.'],
];

/* ───────────── Partners ───────────── */

export const PARTNER_PATHS = [
  {
    n: '01',
    title: 'Supply & Service Partners',
    who: 'Manufacturers, distributors, freight providers, logistics companies, and category specialists',
    text: 'For companies interested in supplying products or services through the Vulpine network. We review manufacturing, distribution, freight, and category-specialist relationships that strengthen what we can put in front of a project team.',
    points: [
      'Manufacturing relationships across interior finish categories',
      'Distribution and regional supply coverage',
      'Freight and logistics coordination',
      'Category specialists and service relationships',
    ],
  },
  {
    n: '02',
    title: 'Project & Business Partners',
    who: 'Builders, developers, contractors, consultants, and industry professionals',
    text: 'For project teams and industry professionals who want a supply relationship rather than a one-off transaction, or who bring project opportunities to the table.',
    points: [
      'Standing bid invitations across a portfolio',
      'Repeatable finish packages across projects',
      'Referral and consultant relationships',
      'Project opportunities',
    ],
  },
];

export const COMPANY_TYPES = [
  'Manufacturer',
  'Distributor',
  'Freight / logistics provider',
  'Category specialist / service provider',
  'Builder / developer',
  'General contractor',
  'Consultant / industry professional',
  'Other',
];

/* ───────────── Projects (completed work) ───────────── */

// Photo lists describe what is visible in each image. Nothing here states which
// products Vulpine supplied; that is not established by the photography.
const range = (n) => Array.from({ length: n }, (_, i) => String(i + 1).padStart(2, '0'));
const photoMap = (cats, staged = []) =>
  Object.entries(cats).flatMap(([cat, ids]) =>
    ids.map((id) => ({ id: `photo-${id}`, cat, staged: staged.includes(id) }))
  ).sort((a, b) => a.id.localeCompare(b.id));

export const PROJECTS = [
  {
    slug: 'north-powers',
    name: 'North Powers',
    status: 'Complete',
    summary:
      'A completed multifamily community. This gallery shows unit interiors including kitchens and baths, and the community amenity spaces.',
    cover: 'photo-03',
    floorPlans: 5,
    photos: photoMap(
      {
        kitchen: ['03', '07', '08', '13'],
        bath: ['04', '14', '20'],
        amenity: ['05', '06', '11', '12', '16', '17', '21', '22', '23'],
        interior: ['01', '02', '09', '10', '15', '18', '19'],
      },
      ['01', '02', '07', '13', '18']
    ),
  },
  {
    slug: 'harvest-junction-west',
    name: 'Harvest Junction West',
    status: 'Complete',
    summary:
      'A completed multifamily community. This gallery shows building exteriors, unit interiors including kitchens and baths, and the community amenity spaces.',
    cover: 'photo-01',
    floorPlans: 15,
    photos: photoMap({
      exterior: ['01', '10', '18', '25'],
      kitchen: ['02', '06', '11', '15', '19', '28', '32'],
      bath: ['13', '23', '31'],
      amenity: ['08', '09', '16', '17', '26', '27', '34', '35'],
      interior: ['03', '04', '05', '07', '12', '14', '20', '21', '22', '24', '29', '30', '33'],
    }),
  },
].map((p) => {
  const floor = Array.from({ length: p.floorPlans }, (_, i) => ({
    id: `floor-plan-${String(i + 1).padStart(2, '0')}`,
    cat: 'floorplan',
  }));
  return { ...p, items: [...p.photos, ...floor] };
});

export const projectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug);

export const CATEGORY_LABELS = {
  exterior: 'Exteriors',
  kitchen: 'Kitchens',
  bath: 'Baths',
  amenity: 'Amenities',
  interior: 'Other interiors',
  floorplan: 'Floor plans',
};
export const CATEGORY_ORDER = ['exterior', 'kitchen', 'bath', 'amenity', 'interior', 'floorplan'];
export const CATEGORY_ALT = {
  exterior: 'exterior',
  kitchen: 'kitchen',
  bath: 'bath',
  amenity: 'community amenity',
  interior: 'unit interior',
  floorplan: 'floor plan',
};

/* ───────────── Case studies ───────────── */

export const CASE_STUDIES = [
  {
    slug: 'emergency-cabinet-supply-recovery',
    title: 'Emergency Cabinet Supply Recovery',
    kicker: 'Supply recovery',
    summary:
      'An original supplier ran out of cabinets on an active multifamily project. Vulpine sourced, ordered, shipped, and delivered 400 cabinets within 14 days.',
    results: [
      ['400', 'Cabinets supplied'],
      ['14 days', 'Sourced through delivered'],
      ['Supply-only', 'Scope of work'],
    ],
    sections: [
      {
        h: 'The challenge',
        p: [
          'On an active multifamily project, the original cabinet supplier ran out of cabinets. The project was left short on material and was already facing schedule delays.',
        ],
      },
      {
        h: 'What Vulpine did',
        p: [
          'Vulpine stepped in to source, order, ship, and deliver 400 cabinets within 14 days.',
          'Our role was supply-only: securing the cabinets and coordinating delivery. Vulpine did not perform installation.',
        ],
      },
      {
        h: 'Where the project stood afterward',
        p: [
          'The project progressed on its current schedule following the earlier supplier-related delay. This case does not claim that the original schedule was recovered.',
        ],
      },
    ],
    note:
      'The 14-day result belongs to this specific case. It is not a standard lead time and not a guarantee for other projects.',
  },
  {
    slug: 'load-verification-protocol',
    title: 'Load Verification Protocol',
    kicker: 'Delivery operations',
    summary:
      'Missing cabinet SKUs during delivery led to driver-side load verification: checking what is being collected against the expected SKU information before the truck leaves.',
    sections: [
      {
        h: 'The challenge',
        p: [
          'Cabinet SKUs were found to be missing during delivery. That prompted a closer look at where the load is checked.',
        ],
      },
      {
        h: 'The verification step',
        p: [
          'Load verification happens at pickup, on the driver side. The material being collected is checked against the expected SKU information before departure, so a discrepancy can be identified at the handoff instead of at the jobsite.',
        ],
      },
      {
        h: 'The operating lesson',
        p: [
          'Check the load where the material changes hands. Catching a discrepancy earlier in the handoff leaves more room to correct it. No error-reduction figure or delivery record is claimed here; this describes how the step works, not a measured outcome.',
        ],
      },
    ],
  },
  {
    slug: 'bid-workflow-integration',
    title: 'Bid Workflow Integration',
    kicker: 'Bid process',
    summary:
      'Vulpine works inside the contractor’s existing bid-invitation process, so the supply proposal stays connected to the drawings, schedules, and revisions the project team is already using.',
    sections: [
      {
        h: 'The approach',
        p: [
          'Vulpine works within the contractor’s existing bid-invitation process to review drawings, schedules, revisions, and cabinet scope. The purpose is to keep our supply proposal connected to the documents and requirements the project team is already using.',
        ],
      },
      {
        h: 'How scope review, clarifications, and assumptions fit in',
        p: [
          'Scope review starts from the bid documents. Questions about missing or conflicting information go back through the contractor’s process, and the pricing assumptions we carry are written into the proposal so they can be confirmed or corrected.',
        ],
      },
      {
        h: 'How revisions fit in',
        p: [
          'When drawings or schedules are revised, the cabinet scope is reviewed again and the proposal is updated to match. The revision is tied to the document that changed it.',
        ],
      },
    ],
    note:
      'This describes a working practice. It does not describe a software integration or automatic synchronization with any bid platform.',
    bc: true,
  },
];

export const caseStudyBySlug = (slug) => CASE_STUDIES.find((c) => c.slug === slug);

/* ───────────── Intake ───────────── */

export const PROJECT_TYPES = [
  'Multifamily',
  'Apartment renovation / unit turn',
  'New construction',
  'Commercial development',
  'Hospitality',
  'Senior living',
  'Residential builder',
  'Other',
];

export const SCOPE_CATEGORIES = [
  'Cabinets',
  'Vanities',
  'Countertops',
  'Doors',
  'Windows',
  'Flooring',
  'Wall Panels',
  'Trim & Molding',
  'Multiple Categories',
  'Other',
];
