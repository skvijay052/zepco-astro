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
        { label: 'AC-DC Power Supplies', href: '/defence' },
        { label: 'High-Power Rectifiers', href: '/defence' },
        { label: 'DC-DC Converters', href: '/defence' },
        { label: 'DC-AC Inverters', href: '/defence' },
        { label: 'Programmable DC Power Supplies', href: '/defence' },
        { label: 'High-Power Amplifiers', href: '/defence' },
        { label: 'Automated Test Equipment', href: '/defence' },
      ]},
      { label: 'Mobility', items: [
        { label: 'Flying Mobility', href: '/defence' },
        { label: 'PRV Series Drone Motors', href: '/defence' },
        { label: 'Electronic Speed Controllers', href: '/defence' },
        { label: 'Integrated Propulsion Systems', href: '/defence' },
        { label: 'Rolling Mobility', href: '/defence' },
        { label: 'EV Traction Motors', href: '/defence' },
        { label: 'Motor Controllers', href: '/defence' },
        { label: 'Integrated Electric Drivetrains', href: '/defence' },
      ]},
      { label: 'Engineering Services', items: [
        { label: 'Power Electronics Design', href: '/defence' },
        { label: 'Motor & Electromagnetic Design', href: '/defence' },
        { label: 'Embedded Systems', href: '/defence' },
        { label: 'Mechanical & Thermal Design', href: '/defence' },
        { label: 'Testing & Validation', href: '/defence' },
        { label: 'Product Industrialisation', href: '/defence' },
        { label: 'Indigenous Development', href: '/defence' },
      ]},
    ],
  },
  {
    id: 'technologies', label: 'Whom We Work For', href: '/technology',
    children: [
      { label: 'Advanced Power Electronics', href: '/technology' },
      { label: 'Electric Propulsion', href: '/technology#propulsion' },
      { label: 'Battery Systems', href: '/technology' },
      { label: 'Engineering Services', href: '/technology#services' },
    ],
  },
  { id: 'contact', label: 'Contact', href: site.links.contact },
];
