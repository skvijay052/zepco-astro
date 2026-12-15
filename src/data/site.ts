/** Set these destinations when the additional pages and contact channel are ready. */
export const site = {
  name: 'Zepco Technologies',
  title: 'Zepco Technologies | Power Electronics & Electric Propulsion',
  description: 'Advanced power electronics and electric propulsion systems for aerospace, defence, industrial, unmanned systems, mobility and energy applications.',
  links: {
    contact: '/contact',
    companyStory: '/our-story',
    allStories: undefined as string | undefined,
    media: undefined as string | undefined,
    blogs: undefined as string | undefined,
    linkedin: undefined as string | undefined,
    twitter: undefined as string | undefined,
  },
};

export interface NavigationLink {
  label: string;
  href: string;
}

export interface NavigationItem extends NavigationLink {
  id: string;
  children?: readonly NavigationLink[];
}

export const navigation: readonly NavigationItem[] = [
  { id: 'story', label: 'Our Story', href: site.links.companyStory },
  {
    id: 'industries', label: 'Industries', href: '/#industries',
    children: [
      { label: 'Aerospace & Defence', href: '/aerospace-defence' },
      { label: 'Unmanned & Autonomous Systems', href: '/#industry-unmanned' },
      { label: 'Industrial Systems', href: '/#industry-industrial' },
      { label: 'Electric Mobility', href: '/#industry-mobility' },
      { label: 'Energy', href: '/#industry-energy' },
    ],
  },
  {
    id: 'technologies', label: 'Technologies', href: '/technology',
    children: [
      { label: 'Advanced Power Electronics', href: '/technology' },
      { label: 'Electric Propulsion', href: '/technology#propulsion' },
      { label: 'Battery Systems', href: '/technology' },
      { label: 'Engineering Services', href: '/technology#services' },
    ],
  },
  {
    id: 'solutions', label: 'Solutions', href: '/technology#power',
    children: [
      { label: 'Drone Motors', href: '/technology#propulsion' },
      { label: 'Electronic Speed Controllers', href: '/technology#propulsion' },
      { label: 'Motor Controllers', href: '/technology#propulsion' },
      { label: 'Programmable Power Supplies', href: '/technology#power' },
      { label: 'AC-DC Power Supplies', href: '/technology#power' },
      { label: 'DC-DC Converters', href: '/technology#power' },
      { label: 'Inverters', href: '/technology#power' },
      { label: 'Rectifiers', href: '/technology#power' },
      { label: 'Battery Management Systems', href: '/technology#power' },
      { label: 'Battery Packs', href: '/technology#power' },
      { label: 'Automatic Test Equipment', href: '/technology#services' },
      { label: 'Custom Solutions', href: site.links.contact },
    ],
  },
  { id: 'products', label: 'Products', href: '/products' },
  { id: 'contact', label: 'Contact', href: site.links.contact },
];
