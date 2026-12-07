export type CategoryId = 'formwork' | 'machines'

export interface Category {
  id: CategoryId
  index: string
  title: string
  kicker: string
  description: string
}

export interface Product {
  slug: string
  code: string
  category: CategoryId
  name: string
  /** Unit used in the quote list, e.g. "pcs" or "machine". */
  unit: string
  image: string
  imageAlt: string
  shortDescription: string
  description: string
  uses: Array<string>
  notes: Array<string>
}

export const categories: Array<Category> = [
  {
    id: 'formwork',
    index: '01',
    title: 'Formwork & shuttering',
    kicker: 'Steel that holds the pour',
    description:
      'Column boxes, earth beams, centering sheets, jackies and spans for footings, columns, beams and slabs. Hire the exact quantity your floor plan needs and return it once the concrete has cured.',
  },
  {
    id: 'machines',
    index: '02',
    title: 'Machines & tools',
    kicker: 'Power tools for every trade on site',
    description:
      'Welding, cutting, drilling, breaking, tile cutting, vibrating and polishing machines, plus ladders and tree cutting equipment. Checked before every hire, so your crew can start work as soon as it arrives.',
  },
]

const products: Array<Product> = [
  {
    slug: 'column-box',
    code: 'FW-01',
    category: 'formwork',
    name: 'Column box',
    unit: 'sets',
    image: '/img/column-box.jpg',
    imageAlt: 'Steel column box shuttering panels with clamps standing upright',
    shortDescription:
      'Steel column shuttering for straight, square and rectangular columns.',
    description:
      'Our steel column boxes give your columns clean, true faces with less plastering afterwards. The panels clamp together quickly and come off cleanly once the concrete has set, so one set can be reused across columns and floors.',
    uses: [
      'Square and rectangular RCC columns',
      'Repeat pours across several floors',
      'Residential and commercial buildings',
    ],
    notes: [
      'Tell us column sizes and heights when you enquire',
      'Clamps and wedges are supplied with each set',
    ],
  },
  {
    slug: 'earth-beam',
    code: 'FW-02',
    category: 'formwork',
    name: 'Earth beam',
    unit: 'pcs',
    image: '/img/earth-beam.jpg',
    imageAlt: 'Steel earth beam side shutters laid in a row beside a trench',
    shortDescription:
      'Side shutters for plinth beams, grade beams and footings at ground level.',
    description:
      'Earth beam shutters hold the sides of plinth and grade beams in place while you pour. The stiffened steel plates stay straight on uneven ground and are quick to line up along a trench.',
    uses: [
      'Plinth and grade beams',
      'Strip footings and tie beams',
      'Compound wall foundations',
    ],
    notes: [
      'Share beam depth and total running length',
      'Available in multiple heights',
    ],
  },
  {
    slug: 'centering-sheet',
    code: 'FW-03',
    category: 'formwork',
    name: 'Centering sheets',
    unit: 'sheets',
    image: '/img/centering-sheet.jpg',
    imageAlt: 'A stack of flat steel centering plates in a rental yard',
    shortDescription:
      'Flat steel plates that form the deck for roof and floor slabs.',
    description:
      'Steel centering sheets form a level, leak-tight deck for slab casting. They give a smoother soffit than timber planks and are back-framed with angles so they stay flat pour after pour.',
    uses: [
      'Roof and floor slabs',
      'Sunshades, lofts and chajjas',
      'Staircase waist slabs',
    ],
    notes: [
      'Tell us the slab area in sq. ft. and we will work out the count',
      'Usually hired together with jackies and spans',
    ],
  },
  {
    slug: 'jacky',
    code: 'FW-04',
    category: 'formwork',
    name: 'Jacky (prop jack)',
    unit: 'pcs',
    image: '/img/jacky.jpg',
    imageAlt:
      'Adjustable steel prop jacks standing upright under slab shuttering',
    shortDescription:
      'Adjustable telescopic steel props that carry the slab until it cures.',
    description:
      'Jackies are adjustable steel props with a threaded sleeve for fine height setting. They replace wooden ballies, take heavy loads and can be set up and removed quickly.',
    uses: [
      'Supporting slab and beam shuttering',
      'Temporary support during repairs',
      'Floor heights of roughly 2 to 4 metres',
    ],
    notes: [
      'Let us know your floor-to-ceiling height',
      'Pins and base plates are included',
    ],
  },
  {
    slug: 'span',
    code: 'FW-05',
    category: 'formwork',
    name: 'Span',
    unit: 'pcs',
    image: '/img/span.jpg',
    imageAlt: 'Telescopic steel spans laid across prop jacks under a slab deck',
    shortDescription:
      'Telescopic steel spans that bridge the props and carry the centering sheets.',
    description:
      'Telescopic spans adjust to the gap between props, so you need fewer jackies and less cutting. They sit across the prop heads and carry the centering sheets evenly.',
    uses: [
      'Slab centering between props',
      'Room widths of different sizes',
      'Faster deck setup with fewer props',
    ],
    notes: [
      'Tell us room widths for the right span lengths',
      'Pairs well with jackies and centering sheets',
    ],
  },
  {
    slug: 'welding-machine',
    code: 'MC-01',
    category: 'machines',
    name: 'Welding machine',
    unit: 'machines',
    image: '/img/welding.jpg',
    imageAlt: 'Portable arc welding machine with cables on a steel workbench',
    shortDescription:
      'Portable arc welding for grills, gates, trusses and rebar work.',
    description:
      'A portable arc welding machine for fabrication work on site: grills, gates, staircases, sheds and structural steel. Supplied with cables and an electrode holder.',
    uses: [
      'Gates, grills and railings',
      'Steel trusses and sheds',
      'Site repairs',
    ],
    notes: [
      'Cables and holder included; electrodes on request',
      'Tell us the power supply available on site',
    ],
  },
  {
    slug: 'cutting-machine',
    code: 'MC-02',
    category: 'machines',
    name: 'Cutting machine',
    unit: 'machines',
    image: '/img/cutting.jpg',
    imageAlt: 'Metal chop saw cutting a steel rod with sparks',
    shortDescription:
      'Chop saw and cutters for steel rods, pipes, sections and masonry.',
    description:
      'Heavy-duty cutting machines for clean cuts in rods, pipes, angles and sections. Ask about handheld cutters for marble, stone and concrete chases.',
    uses: [
      'Rebar and steel sections',
      'Pipes and angles',
      'Chasing walls for wiring',
    ],
    notes: ['Cutting wheels available on request'],
  },
  {
    slug: 'drilling-machine',
    code: 'MC-03',
    category: 'machines',
    name: 'Drilling machine',
    unit: 'machines',
    image: '/img/drilling.jpg',
    imageAlt: 'Rotary hammer drill with a masonry bit on a concrete block',
    shortDescription:
      'Rotary hammer drills for concrete, brick and core-style holes.',
    description:
      'Rotary hammer drills that go through concrete and brick easily, for anchors, plumbing and electrical routes. Smaller drills are available for lighter work.',
    uses: [
      'Anchor and fastener holes',
      'Plumbing and electrical routes',
      'Fixing frames and fittings',
    ],
    notes: ['Tell us hole diameters so we send the right bits'],
  },
  {
    slug: 'breaking-machine',
    code: 'MC-04',
    category: 'machines',
    name: 'Breaking machine',
    unit: 'machines',
    image: '/img/breaking.jpg',
    imageAlt: 'Electric demolition breaker hammer resting on broken concrete',
    shortDescription:
      'Electric demolition hammers for breaking concrete, floors and walls.',
    description:
      'Electric breakers for demolition and alteration work: breaking floors, removing old plaster, cutting openings and clearing concrete. Supplied with a point and a flat chisel.',
    uses: [
      'Floor and slab breaking',
      'Wall openings and alterations',
      'Removing old tiles and plaster',
    ],
    notes: ['Point and flat chisel included'],
  },
  {
    slug: 'tile-cutting-machine',
    code: 'MC-05',
    category: 'machines',
    name: 'Tile cutting machine',
    unit: 'machines',
    image: '/img/tile-cutting.jpg',
    imageAlt: 'Electric tile cutting machine with a ceramic tile on its table',
    shortDescription:
      'Straight, accurate cuts in ceramic, vitrified and granite tiles.',
    description:
      'Tile cutting machines for straight, chip-free cuts in ceramic, vitrified and stone tiles, so your tiling crew wastes fewer tiles at edges and corners.',
    uses: [
      'Floor and wall tiling',
      'Vitrified and granite tiles',
      'Skirting and edge pieces',
    ],
    notes: ['Tell us the largest tile size you are laying'],
  },
  {
    slug: 'vibrator-machine',
    code: 'MC-06',
    category: 'machines',
    name: 'Vibrator machine',
    unit: 'machines',
    image: '/img/vibrator.jpg',
    imageAlt:
      'Concrete needle vibrator with flexible shaft beside fresh concrete',
    shortDescription:
      'Needle vibrators that compact fresh concrete and remove air pockets.',
    description:
      'Concrete needle vibrators for dense, honeycomb-free columns, beams and slabs. Petrol and electric options are available so you can work with or without site power.',
    uses: ['Slab and beam casting', 'Columns and footings', 'Retaining walls'],
    notes: ['Petrol and electric models', 'Book early for slab-casting days'],
  },
  {
    slug: 'ladder',
    code: 'MC-07',
    category: 'machines',
    name: 'Ladders',
    unit: 'ladders',
    image: '/img/ladder.jpg',
    imageAlt: 'Aluminium extension ladder leaning against a plastered wall',
    shortDescription:
      'Aluminium step and extension ladders for painting, electrical and fit-out work.',
    description:
      'Lightweight aluminium ladders in several heights for painting, electrical, false ceiling and maintenance work. Easy for one person to carry and set up.',
    uses: [
      'Painting and plastering',
      'Electrical and ceiling work',
      'Maintenance and cleaning',
    ],
    notes: ['Tell us the working height you need to reach'],
  },
  {
    slug: 'tree-cutting-machine',
    code: 'MC-08',
    category: 'machines',
    name: 'Tree cutting machine',
    unit: 'machines',
    image: '/img/tree-cutting.jpg',
    imageAlt: 'Petrol chainsaw resting on a freshly cut tree log',
    shortDescription:
      'Petrol chainsaws for clearing sites, trimming and cutting logs.',
    description:
      'Petrol chainsaws for site clearing, cutting fallen trees, trimming branches and cutting logs to size. They need no power cable, so they work anywhere on the plot.',
    uses: [
      'Site clearing before construction',
      'Fallen tree removal',
      'Branch trimming',
    ],
    notes: ['Petrol powered, no power supply needed'],
  },
  {
    slug: 'tile-polishing-machine',
    code: 'MC-09',
    category: 'machines',
    name: 'Tile polishing machine',
    unit: 'machines',
    image: '/img/tile-polishing.jpg',
    imageAlt: 'Floor polishing machine on a newly laid stone and tile floor',
    shortDescription:
      'Floor grinding and polishing machines for marble, granite, mosaic and tiles.',
    description:
      'Floor polishing machines that level, grind and bring up the shine on marble, granite, mosaic and tiled floors, for new handovers and old-floor restoration.',
    uses: [
      'Marble and granite floors',
      'Mosaic and terrazzo',
      'Restoring dull floors',
    ],
    notes: ['Tell us the floor area and stone type'],
  },
]

export default products

export function findProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function productsIn(category: CategoryId) {
  return products.filter((product) => product.category === category)
}

/** Netlify Image CDN URL for a local image, resized and converted to WebP. */
export function cdnImage(src: string, width: number) {
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&fm=webp&q=72`
}
