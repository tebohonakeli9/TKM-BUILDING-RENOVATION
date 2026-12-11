export type ServiceIconId =
  | 'bricklaying'
  | 'plastering'
  | 'tiling'
  | 'painting'
  | 'roofing'
  | 'ceiling'
  | 'flooring'
  | 'construction'
  | 'renovations'
  | 'plumbing'
  | 'electrical'
  | 'welding'
  | 'carpentry'
  | 'gamazine'
  | 'maintenance';

export interface ServiceItem {
  id: string;
  name: string;
  icon: ServiceIconId;
  image: string;
  imageAlt: string;
  gallery: Array<{
    src: string;
    alt: string;
  }>;
}

export interface HoursItem {
  label: string;
  value: string;
  isOpenNow?: boolean;
}

// Individual asset variables (uploaded files only — no stock imagery)
const LOGO_ASSET = '/assets/aistudio/IMG-20261210-WA0008_6158873b.jpg';
const HOME_VIDEO_ASSET = '/assets/aistudio/video_hero_1440p.mp4';
const ABOUT_FOUNDATION_IMAGE = '/assets/aistudio/file_0000000068b08211874348f5f3055ecb_5d95f2a9.png';

// Service image variables (one primary variable per service, plus full uploaded photo sets)
const BRICKLAYING_IMAGE = '/assets/aistudio/file_000000006418821190bab91b865fd458_1e141bc4.png';
const PLASTERING_IMAGE = '/assets/aistudio/file_0000000057988211806406061565b1c9_756582a9.png';
const TILING_IMAGE = '/assets/aistudio/file_0000000061988211902b46d4b2edcb7d_68951f65.png';
const PAINTING_IMAGE = '/assets/aistudio/file_00000000df4082118b3512e7f0ca0619_0041a98c.png';
const ROOFING_IMAGE = '/assets/aistudio/file_00000000e4788211a324780ca62877ce_f5cc09b3.png';
const RENOVATIONS_IMAGE = '/assets/aistudio/file_00000000f77882118118d126f61e5465_ee223afd.png';
const WELDING_IMAGE = '/assets/aistudio/file_000000003ac082119517631382b20a87_40764cfe.png';
const CEILING_IMAGE = '/assets/aistudio/file_000000004ddc8211b9128640a6145ac4_1b548694.png';
const FLOORING_IMAGE = '';
const CONSTRUCTION_IMAGE = '';
const PLUMBING_IMAGE = '';
const ELECTRICAL_IMAGE = '';
const CARPENTRY_IMAGE = '';
const GAMAZINE_IMAGE = '';
const MAINTENANCE_IMAGE = '';

export const CONFIG = {
  brandName: 'TKM Building & Renovation',
  companyName: 'TKM Housing and Management Properties (Pty) Ltd',
  regNo: '2024/538318/07',
  tagline: 'We care about your building',
  heroEyebrow: 'Building, renovations and property maintenance',
  heroTitleLine1: 'TKM BUILDING',
  heroTitleLine2: '& RENOVATION',
  heroSubtitle: 'We are the doctors of buildings. Together we can.',
  heroStrip: 'Plans • Building • Renovations',
  whatsapp: '27647354923',
  phone: '0647354923',
  phoneDisplay: '064 735 4923',
  phone2: '0787961963',
  phone2Display: '078 796 1963',
  email: 'mncoshetm@gmail.com',
  facebook: '',
  plusCode: 'CRJC+HV Phuthaditjhaba',
  address: 'Mangaung, Phuthaditjhaba, Mokodumela, 9868',
  mapsEmbedUrl: 'https://www.google.com/maps?q=CRJC%2BHV+Phuthaditjhaba&output=embed',
  mapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=CRJC%2BHV+Phuthaditjhaba',
  logo: LOGO_ASSET,
  homeVideo: HOME_VIDEO_ASSET,
  aboutImage: ABOUT_FOUNDATION_IMAGE,
  aboutImageAlt: 'Concrete block foundation built by TKM Building & Renovation in Phuthaditjhaba',
  whyChooseUs: [
    'Registered company (Reg No 2024/538318/07)',
    'Many trades under one roof',
    'Reliable, professional and affordable service',
    'Based in Phuthaditjhaba, serving QwaQwa and surrounds',
    'Easy quotes on WhatsApp',
  ],
  hours: [
    {
      label: 'Monday – Sunday',
      value: 'Open 24 hours, 7 days a week',
      isOpenNow: true,
    },
  ] as HoursItem[],
  services: [
    {
      id: 'bricklaying',
      name: 'Bricklaying',
      icon: 'bricklaying',
      image: BRICKLAYING_IMAGE,
      imageAlt: 'Face-brick wall construction by TKM Building & Renovation',
      gallery: [
        {
          src: BRICKLAYING_IMAGE,
          alt: 'Rising face-brick walls built neatly to line and level',
        },
        {
          src: '/assets/aistudio/file_000000003ae08211bb1dbb919b4df870_00500678.png',
          alt: 'Red brick perimeter and room wall construction in progress',
        },
        {
          src: '/assets/aistudio/file_0000000009448211a8a3e86eddf6228a_5bf47d8d.png',
          alt: 'Foundation brickwork courses laid accurately on site',
        },
        {
          src: '/assets/aistudio/file_000000005be8821189d1ff9d44836c78_e211b2b3.png',
          alt: 'Foundation trench excavation team preparing the building footprint',
        },
        {
          src: '/assets/aistudio/file_0000000004e08211807f3b5dc0a18001_6d78e5bd.png',
          alt: 'Site setting out and foundation chalk lines before digging',
        },
      ],
    },
    {
      id: 'plastering',
      name: 'Plastering',
      icon: 'plastering',
      image: PLASTERING_IMAGE,
      imageAlt: 'Exterior house plastering and column finishing work',
      gallery: [
        {
          src: PLASTERING_IMAGE,
          alt: 'Artisan finishing exterior plaster coat along porch and columns',
        },
        {
          src: '/assets/aistudio/file_000000001d288211810b2a828d3b35bb_c2dfa090.png',
          alt: 'Completed smooth plastered exterior house with patio columns',
        },
        {
          src: '/assets/aistudio/file_00000000ce68821184e7c02f64a48f66_6bb62820.png',
          alt: 'Cement plastering applied cleanly over exterior concrete block wall',
        },
        {
          src: '/assets/aistudio/file_0000000076c48211b93a449cdd057b53_a54715c7.png',
          alt: 'Full gable wall cement plastering in progress on site',
        },
      ],
    },
    {
      id: 'tiling',
      name: 'Tiling',
      icon: 'tiling',
      image: TILING_IMAGE,
      imageAlt: 'Polished marble porcelain staircase and hallway floor tiling',
      gallery: [
        {
          src: TILING_IMAGE,
          alt: 'Tiled interior staircase with clean black nosing edge trim',
        },
        {
          src: '/assets/aistudio/file_0000000093bc8211b9e23c396b87a40e_92082b23.png',
          alt: 'White marble-look porcelain floor tiles laid with uniform grout lines',
        },
        {
          src: '/assets/aistudio/file_0000000021d88211941e08bd4048a425_d8ee4b78.png',
          alt: 'High-gloss porcelain floor tiling with matching tile skirting',
        },
        {
          src: '/assets/aistudio/file_000000005e1482119e6417f8bf230937_cd5d1dd6.png',
          alt: 'Doorway transition trim joining wood-look and marble floor tiles',
        },
        {
          src: '/assets/aistudio/file_000000006290821184e0ef38954ead71_79ed20f5.png',
          alt: 'Glossy finished tiled room floor reflecting natural daylight',
        },
        {
          src: '/assets/aistudio/file_000000000f548211879ec3b7c66e0d54_d98be3d4.png',
          alt: 'Ceramic floor tiling installation with tile cutter and spirit level',
        },
      ],
    },
    {
      id: 'painting',
      name: 'Painting',
      icon: 'painting',
      image: PAINTING_IMAGE,
      imageAlt: 'Interior wall rolling and precision ceiling paintwork',
      gallery: [
        {
          src: PAINTING_IMAGE,
          alt: 'Painter rolling a fresh grey coat across an interior wall',
        },
        {
          src: '/assets/aistudio/file_00000000384482119a925ab6c6730e59_07e7cc59.png',
          alt: 'Finished warm cream hallway paintwork with white ceiling cornices',
        },
        {
          src: '/assets/aistudio/file_000000004c408211ad054f0ddeb118d3_50538d15.png',
          alt: 'Smooth cool-grey painted bedroom walls and crisp trim lines',
        },
        {
          src: '/assets/aistudio/file_00000000fd9c82118ea2a0a9adbd02b6_702d76c1.png',
          alt: 'Cutting in interior ceiling and cornice edges in a passage',
        },
        {
          src: '/assets/aistudio/file_00000000fdc88211a3d68f73bec6d6e3_207c31af.png',
          alt: 'Applying textured white decorative wall coating with a steel trowel',
        },
        {
          src: '/assets/aistudio/file_00000000dcd08211be229b8021b93255_bacc0c75.png',
          alt: 'Interior room prep with drop cloths protecting furniture during painting',
        },
      ],
    },
    {
      id: 'roofing',
      name: 'Roofing',
      icon: 'roofing',
      image: ROOFING_IMAGE,
      imageAlt: 'Roof tile coating and weatherproofing restoration',
      gallery: [
        {
          src: ROOFING_IMAGE,
          alt: 'Brushing protective charcoal roof coating onto concrete roof tiles',
        },
        {
          src: '/assets/aistudio/file_000000008c58821189ffd373524850a9_217f7f1f.png',
          alt: 'Roofing crew restoring and sealing pitched tiled roof slopes',
        },
        {
          src: '/assets/aistudio/file_00000000725082118de9a61039045cd3_f700673c.png',
          alt: 'Careful roof tile sealing and painting around mounted solar panels',
        },
        {
          src: '/assets/aistudio/file_0000000010f88211b927883c40e61fb6_cbc6b166.png',
          alt: 'Roof maintenance and coating work around solar water geyser tank',
        },
        {
          src: '/assets/aistudio/file_0000000029b48211b3ea45993fbdcb36_1440d222.png',
          alt: 'Finished weatherproof charcoal roof tiles after complete restoration',
        },
      ],
    },
    {
      id: 'renovations',
      name: 'Renovations',
      icon: 'renovations',
      image: RENOVATIONS_IMAGE,
      imageAlt: 'Modern fitted kitchen renovation with marble-look counters and cabinetry',
      gallery: [
        {
          src: RENOVATIONS_IMAGE,
          alt: 'Completed modern fitted kitchen with marble-look countertops and double sink',
        },
        {
          src: '/assets/aistudio/file_00000000ae3c8211bc7580c46c1b33a0_f030be0f.png',
          alt: 'Full kitchen renovation with recessed tray ceiling and custom cupboards',
        },
        {
          src: '/assets/aistudio/1000805048_brightened_900b4794.jpg',
          alt: 'Renovated kitchen entry with open corner shelving and modern door',
        },
        {
          src: '/assets/aistudio/file_00000000aadc8211ba987bfa99c636f2_f54b50c2.png',
          alt: 'Installing kitchen backsplash tiles and finishing surrounding wall surfaces',
        },
        {
          src: '/assets/aistudio/file_000000000cfc82119cb15a712603430b_d815be84.png',
          alt: 'Custom kitchen cabinet unit assembly and on-site installation',
        },
        {
          src: '/assets/aistudio/file_000000002b7c82118ec07c00acd1208d_8594dd9e.png',
          alt: 'Custom timber cabinet restoration and painted joinery finish',
        },
      ],
    },
    {
      id: 'welding',
      name: 'Welding',
      icon: 'welding',
      image: WELDING_IMAGE,
      imageAlt: 'Custom horizontal-slatted steel driveway gate and perimeter fence welding',
      gallery: [
        {
          src: WELDING_IMAGE,
          alt: 'Custom horizontal-slatted black steel driveway gate and boundary fence panels',
        },
        {
          src: '/assets/aistudio/file_0000000084f08211a3503897a0979400_24a927e7.png',
          alt: 'Fabricated steel security gate panels laid out on site beside the welding machine',
        },
        {
          src: '/assets/aistudio/file_0000000049708211a40b936d4a87629d_9f6652e9.png',
          alt: 'Custom steel security gate frame with welded central diamond lattice pattern',
        },
        {
          src: '/assets/aistudio/file_000000003ec882119cbc1d09bb572995_080e8118.png',
          alt: 'Welded diamond-trellis steel burglar bars fitted neatly inside a window frame',
        },
        {
          src: '/assets/aistudio/file_00000000b9208211b8eeb196f83a44d1_5937f97b.png',
          alt: 'Installed black steel palisade perimeter fencing mounted on a brick dwarf wall',
        },
        {
          src: '/assets/aistudio/file_00000000b75c8211982e63ee7286610a_fb428186.png',
          alt: 'Custom-welded matte-black heavy-duty steel stove fabrication',
        },
      ],
    },
    {
      id: 'ceiling-installation',
      name: 'Ceiling Installation',
      icon: 'ceiling',
      image: CEILING_IMAGE,
      imageAlt: 'Ceiling framing brandering and board installation in progress',
      gallery: [
        {
          src: CEILING_IMAGE,
          alt: 'Exposed timber ceiling brandering with ceiling boards partially installed',
        },
        {
          src: '/assets/aistudio/file_00000000987c8211bcd3d22eaa83e5a8_8cb18970.png',
          alt: 'Ceiling boards fitted with joints and screw heads skimmed before final coat',
        },
        {
          src: '/assets/aistudio/file_00000000a53882118d209d573c7718c7_6fb95b90.png',
          alt: 'Finished smooth hallway ceiling with crisp white cornices and light fitting',
        },
        {
          src: '/assets/aistudio/file_00000000dc188211bca1144a461d40c3_26a765cd.png',
          alt: 'Completed interior room ceiling installation with neat corner cornices',
        },
      ],
    },
    {
      id: 'flooring',
      name: 'Flooring',
      icon: 'flooring',
      image: FLOORING_IMAGE,
      imageAlt: 'Flooring installation service',
      gallery: [],
    },
    {
      id: 'building-construction',
      name: 'Building Construction',
      icon: 'construction',
      image: CONSTRUCTION_IMAGE,
      imageAlt: 'Building construction service',
      gallery: [],
    },
    {
      id: 'plumbing',
      name: 'Plumbing',
      icon: 'plumbing',
      image: PLUMBING_IMAGE,
      imageAlt: 'Plumbing service',
      gallery: [],
    },
    {
      id: 'electrical',
      name: 'Electrical',
      icon: 'electrical',
      image: ELECTRICAL_IMAGE,
      imageAlt: 'Electrical service',
      gallery: [],
    },
    {
      id: 'carpentry',
      name: 'Carpentry',
      icon: 'carpentry',
      image: CARPENTRY_IMAGE,
      imageAlt: 'Carpentry service',
      gallery: [],
    },
    {
      id: 'gamazine',
      name: 'Gamazine',
      icon: 'gamazine',
      image: GAMAZINE_IMAGE,
      imageAlt: 'Gamazine wall coating service',
      gallery: [],
    },
    {
      id: 'maintenance',
      name: 'Maintenance',
      icon: 'maintenance',
      image: MAINTENANCE_IMAGE,
      imageAlt: 'Property maintenance service',
      gallery: [],
    },
  ] as ServiceItem[],
} as const;
