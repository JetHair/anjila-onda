export function withBase(path: string): string {
  if (!path) return path;
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('data:') ||
    path.startsWith('#')
  ) {
    return path;
  }
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (base && (clean === base || clean.startsWith(`${base}/`))) return clean;
  return `${base}${clean}`;
}

export const architect = {
  fullName: 'Anjila Khadka',
  shortName: 'Anjila',
  monogram: 'AK',
  heroTitle: 'Hello',
  heroLead:
    "I'm Anjila Khadka, an architect shaping spaces that reflect the people who inhabit them. Explore my projects and artworks, and reach out if you're building something meaningful.",
  statementLines: ['Spaces shaped for', 'how people live'],
  statementLead:
    'Good architecture holds up long after the first walk-through. Whether a family residence, a quiet interior, a shared workspace, or a conserved streetscape, I focus on clarity, proportion, light, and honest craft — work people feel at home returning to every day.',
  metaTitle: 'Anjila Khadka — Architecture & Artworks',
  metaDescription:
    'Personal portfolio of Anjila Khadka featuring architectural projects, interior spaces, conservation work, and artworks.',
  websiteUrl: 'https://jethair.github.io/anjila-onda/',
};

export const capabilities = [
  {
    title: 'Residential Architecture',
    line: 'Thoughtful homes balanced around light, courtyard rhythms, site topography, and everyday living.',
    tags: ['Site planning', 'Massing', 'Spatial flow', 'Elevations'],
    image: '/images/portfolio/imadol-residence/project-f3pB0vfnw978LYOLeM4L-cover.jpg',
    alt: 'Imadol Residence architectural exterior perspective',
  },
  {
    title: 'Interior Spaces',
    line: 'Warm, tactile interiors crafted through material harmony, calm proportions, and layered natural light.',
    tags: ['Material palette', 'Lighting', 'Joinery', 'Spatial styling'],
    image: '/images/portfolio/bebo-interior/project-QHhRRPFsdcw56RKv3GOy-cover.jpg',
    alt: 'Bebo interior design view',
  },
  {
    title: 'Commercial & Workspaces',
    line: 'Focused environments designed for collaboration, clear circulation, and purposeful daily use.',
    tags: ['Zoning', 'Meeting rooms', 'Acoustics', 'Wayfinding'],
    image: '/images/portfolio/korean-vocational-training-meeting-room/project-KfiRgTFVrTANxkQmO4CK-cover.jpg',
    alt: 'Korean Vocational training meeting room interior',
  },
  {
    title: 'Heritage & Resilience',
    line: 'Context-sensitive conservation and neighborhood planning that honor memory while supporting future growth.',
    tags: ['Documentation', 'Conservation', 'Adaptive reuse', 'Planning'],
    image: '/images/portfolio/valley-towards-resilience/project-how1l9a42c8HhsHemolq-cover.jpg',
    alt: 'Valley Towards Resilience neighborhood planning visual',
  },
  {
    title: 'Visual & Spatial Studies',
    line: 'Atmosphere, color, and composition explored across architectural visualization and fine art.',
    tags: ['Visualization', 'Atmosphere', 'Color studies', 'Composition'],
    image: '/images/portfolio/tsuki/project-mBf1OJmpNr7JPjvyYWJM-cover.jpg',
    alt: 'Tsuki interior architectural visual study',
  },
];

export const navLinks = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Artworks', href: '/#artworks' },
  { label: 'What I do', href: '/#capabilities' },
  { label: 'About', href: '/about' },
];
