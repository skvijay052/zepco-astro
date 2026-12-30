/** Set these destinations when the additional pages and contact channel are ready. */
export const site = {
  name: 'Zepco Technologies',
  title: 'Zepco Technologies | Power Electronics & Electric Propulsion',
  description: 'Advanced power electronics and electric propulsion systems for aerospace, defence, industrial, unmanned systems, mobility and energy applications.',
  links: {
    contact: '/contact',
    companyStory: '/who-we-are',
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

export interface NavigationGroup {
  label: string;
  items: readonly NavigationLink[];
}

export interface NavigationItem extends NavigationLink {
  id: string;
  children?: readonly NavigationLink[];
  megaGroups?: readonly NavigationGroup[];
}

export const navigation: readonly NavigationItem[] = [
  { id: 'story', label: 'Who We Are', href: site.links.companyStory },
  {
    id: 'industries', label: 'What We Do', href: '/#industries',
    megaGroups: [
      { label: 'Power Electronics', items: [
        { label: 'AC-DC Power Supplies', href: '/technology' },
        { label: 'High-Power Rectifiers', href: '/technology' },
        { label: 'DC-DC Converters', href: '/technology' },
        { label: 'DC-AC Inverters', href: '/technology' },
        { label: 'Programmable DC Power Supplies', href: '/technology' },
        { label: 'High-Power Amplifiers', href: '/technology' },
        { label: 'Automated Test Equipment', href: '/technology' },
      ]},
      { label: 'Mobility', items: [
        { label: 'Flying Mobility', href: '/technology' },
        { label: 'PRV Series Drone Motors', href: '/technology' },
        { label: 'Electronic Speed Controllers', href: '/technology' },
        { label: 'Integrated Propulsion Systems', href: '/technology' },
        { label: 'Rolling Mobility', href: '/technology' },
        { label: 'EV Traction Motors', href: '/technology' },
        { label: 'Motor Controllers', href: '/technology' },
        { label: 'Integrated Electric Drivetrains', href: '/technology' },
      ]},
      { label: 'Engineering Services', items: [
        { label: 'Power Electronics Design', href: '/technology' },
        { label: 'Motor & Electromagnetic Design', href: '/technology' },
        { label: 'Embedded Systems', href: '/technology' },
        { label: 'Mechanical & Thermal Design', href: '/technology' },
        { label: 'Testing & Validation', href: '/technology' },
        { label: 'Product Industrialisation', href: '/technology' },
        { label: 'Indigenous Development', href: '/technology' },
      ]},
    ],
  },
  {
    id: 'technologies', label: 'Whom We Work For', href: '/technology',
    children: [
      { label: 'Aerospace', href: '/#industry-aerospace' },
      { label: 'Defence', href: '/defence' },
      { label: 'Industrial', href: '/#industry-industrial' },
      { label: 'Unmanned Systems', href: '/#industry-unmanned' },
      { label: 'Mobility', href: '/#industry-mobility' },
      { label: 'Energy', href: '/#industry-energy' },
    ],
  },
  { id: 'contact', label: 'Contact', href: site.links.contact },
];
