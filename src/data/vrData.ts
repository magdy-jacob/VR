export interface HotspotSpec {
  id: 'prism-strap' | 'ultramodern-visor';
  label: string;
  shortTitle: string;
  image: string;
  metric: string;
  summary: string;
  specs: string[];
}

export interface CoreSolutionMode {
  id: 'optics' | 'tracking' | 'compute';
  pillLabel: string;
  cardTitle: string;
  cardDescription: string;
  percent: number;
  metricDetail: string;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  month: 'Month 1' | 'Month 2' | 'Month 3';
  row: 1 | 2 | 3;
  colStart: string;
  colSpan: string;
  detail: string;
}

export interface EditionTier {
  id: 'prism-standard' | 'prism-pro';
  name: string;
  price: number;
  tagline: string;
  storageDefault: string;
  highlights: string[];
  recommended?: boolean;
}

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  outcomeMetric: string;
  quote: string;
}

export const HERO_IMAGES = {
  prismStrap: '/sequences/vr/ezgif-frame-225.jpg',
  ultramodernVisor: '/sequences/vr/ezgif-frame-045.jpg',
  manFallback: '/sequences/man/ezgif-frame-001.jpg',
  vrFallback: '/sequences/vr/ezgif-frame-001.jpg',
  avatarMarcus: '/images/vr_avatar_marcus_1796298092846.jpg',
  avatarElena: '/images/vr_avatar_elena_1796298092651.jpg',
  avatarKenji: '/images/vr_avatar_kenji_1796298093914.jpg',
};

export const HERO_HOTSPOTS: Record<'prism-strap' | 'ultramodern-visor', HotspotSpec> = {
  'prism-strap': {
    id: 'prism-strap',
    label: 'PRISM VR HEADSET CONCEPT',
    shortTitle: 'Ergonomic Acoustic Halo',
    image: HERO_IMAGES.prismStrap,
    metric: '380g Balanced',
    summary:
      'Counter-weighted carbon-amber rear dial redistributes visor mass evenly across the crown for fatigue-free multi-hour sessions.',
    specs: [
      'Micro-ratchet rear tension dial',
      'Dual near-field spatial drivers',
      'Breathable memory-knit cushion',
    ],
  },
  'ultramodern-visor': {
    id: 'ultramodern-visor',
    label: 'ULTRAMODERN SET OF VR',
    shortTitle: 'Curved Amber-Glow Visor',
    image: HERO_IMAGES.ultramodernVisor,
    metric: '12ms Passthrough',
    summary:
      'Custom pancake glass optics paired with twin 4K micro-OLED panels, solar status filament, and low-latency RGB depth cameras.',
    specs: [
      '3840 × 3552 per eye @ 120Hz',
      '110° diagonal field of view',
      'Auto-IPD infrared eye tracking',
    ],
  },
};

export const CORE_SOLUTION_MODES: CoreSolutionMode[] = [
  {
    id: 'optics',
    pillLabel: 'Spatial Optics',
    cardTitle: 'Optical Clarity',
    cardDescription: 'Pancake micro-OLED rendering sharpness and frame stability.',
    percent: 75,
    metricDetail: 'Dual 4K panels locked at 120Hz with zero motion blur.',
  },
  {
    id: 'tracking',
    pillLabel: '6DoF Sensors',
    cardTitle: 'Tracking Precision',
    cardDescription: 'Low-latency hand, eye, and studio boundary reliability.',
    percent: 94,
    metricDetail: 'Sub-millimeter 0.2mm hand tracking with 12ms passthrough.',
  },
  {
    id: 'compute',
    pillLabel: 'Neural Engine',
    cardTitle: 'Thermal Headroom',
    cardDescription: 'Sustained standalone GPU throughput under continuous load.',
    percent: 88,
    metricDetail: 'Whisper-quiet magnesium vapor chamber keeps visor cool.',
  },
];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'm1',
    title: 'Optical research',
    month: 'Month 1',
    row: 1,
    colStart: 'lg:col-start-2',
    colSpan: 'lg:col-span-3',
    detail: 'Baseline IPD ergonomics, studio lighting tolerances, and CAD legibility benchmarks.',
  },
  {
    id: 'm2',
    title: 'Product design',
    month: 'Month 2',
    row: 1,
    colStart: 'lg:col-start-5',
    colSpan: 'lg:col-span-4',
    detail: 'Balanced 380g halo chassis and pancake glass lens stack architecture.',
  },
  {
    id: 'm3',
    title: 'Beta launch',
    month: 'Month 3',
    row: 1,
    colStart: 'lg:col-start-9',
    colSpan: 'lg:col-span-3',
    detail: 'Controlled pilot deployment across 40 architecture and engineering studios.',
  },
  {
    id: 'm4',
    title: 'User needs analysis',
    month: 'Month 1',
    row: 2,
    colStart: 'lg:col-start-1',
    colSpan: 'lg:col-span-4',
    detail: 'Field workflow mapping for industrial design, simulation, and multi-seat review.',
  },
  {
    id: 'm5',
    title: 'System development',
    month: 'Month 2',
    row: 2,
    colStart: 'lg:col-start-5',
    colSpan: 'lg:col-span-3',
    detail: 'OpenXR spatial runtime, Wi-Fi 7 wireless tethering, and 12ms passthrough.',
  },
  {
    id: 'm6',
    title: 'User feedback',
    month: 'Month 2',
    row: 2,
    colStart: 'lg:col-start-8',
    colSpan: 'lg:col-span-3',
    detail: 'Iterative weight-distribution and magnetic cushion refinement from daily wear.',
  },
  {
    id: 'm7',
    title: 'Spatial calibration',
    month: 'Month 2',
    row: 3,
    colStart: 'lg:col-start-6',
    colSpan: 'lg:col-span-3',
    detail: 'Automated 4-second infrared eye alignment and room mesh capture.',
  },
  {
    id: 'm8',
    title: 'Performance optimization',
    month: 'Month 3',
    row: 3,
    colStart: 'lg:col-start-9',
    colSpan: 'lg:col-span-4',
    detail: 'Foveated rendering pipeline locking 120Hz refresh across complex scenes.',
  },
];

export const EDITION_TIERS: EditionTier[] = [
  {
    id: 'prism-standard',
    name: 'MetaLeaf Prism',
    price: 600,
    tagline: 'Standalone 4K spatial headset for creators, developers, and personal workspaces.',
    storageDefault: '256 GB NVMe',
    highlights: [
      'Dual 4K Micro-OLED pancake optics',
      'Ergonomic acoustic halo strap included',
      '256 GB high-speed onboard storage',
      '12ms full-color stereo passthrough',
    ],
  },
  {
    id: 'prism-pro',
    name: 'Prism Pro Studio',
    price: 950,
    tagline: 'Enterprise-ready bundle with tetherless 6GHz link dock and multi-seat CAD license.',
    storageDefault: '512 GB NVMe',
    recommended: true,
    highlights: [
      'Everything in MetaLeaf Prism',
      '512 GB storage + dedicated Wi-Fi 7 low-latency bridge',
      'Hard-shell studio travel case & spare magnetic face cushion',
      '1-year MetaLeaf Enterprise MDM & OpenXR Studio Seat',
    ],
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Marcus Vance',
    role: 'Principal Industrial Architect',
    company: 'Kinetix Mobility',
    avatar: HERO_IMAGES.avatarMarcus,
    rating: 5,
    outcomeMetric: '3 weeks saved per chassis sprint',
    quote:
      'Text and CAD tolerances inside Prism are finally sharp enough to replace our physical clay review stage for early chassis sign-offs.',
  },
  {
    id: 'rev-2',
    name: 'Elena Rostova',
    role: 'Lead Spatial Systems Engineer',
    company: 'Vektor Labs',
    avatar: HERO_IMAGES.avatarElena,
    rating: 5,
    outcomeMetric: '4+ hour comfortable daily wear',
    quote:
      'Moving the weight off the cheekbones onto the rear halo dial changed everything. Our engineers wear Prism for full afternoon debugging sessions.',
  },
  {
    id: 'rev-3',
    name: 'Kenji Sato',
    role: 'Creative Technology Director',
    company: 'Monolith Interactive',
    avatar: HERO_IMAGES.avatarKenji,
    rating: 5,
    outcomeMetric: '12ms natural mixed reality',
    quote:
      'Color-accurate passthrough lets our directors walk between real lighting rigs and virtual set extensions without ever lifting the visor.',
  },
];
