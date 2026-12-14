
export interface NavLinkItem {
  label: string
  href: string
  isActive?: boolean
}

export interface MegaMenuLink {
  label: string
  href: string
  summary?: string
}

export interface MegaMenuGroup {
  id: string
  label: string
  title: string
  description: string
  columns: 1 | 2
  items: MegaMenuLink[]
}

export const BRAND_INFO = {
  companyName: 'Kustell Solutions',
  wordmarkTop: 'KUSTELL',
  wordmarkBottom: 'SOLUTIONS',
  monogramTop: 'K',
  monogramBottom: 'S',
  tagline: 'SAP HCM & Workforce Management Transformation',
} as const

export const CONTACT_INFO = {
  primaryPhoneDisplay: '+1 647 871 3712',
  primaryPhoneHref: 'tel:+16478713712',
  ctaPhoneDisplay: '+1 647 871 3712',
  ctaPhoneHref: 'tel:+16478713712',
  email: 'kustell.solutions@outlook.com',
  emailHref: 'mailto:kustell.solutions@outlook.com',
  address: 'Ottawa, Canada — Global Consulting & Delivery',
} as const

export const UTILITY_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#top', isActive: true },
  { label: 'About Us', href: '#introduction' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact Us', href: '#footer-contact' },
]

export const MEGA_MENUS: MegaMenuGroup[] = [
  {
    id: 'services',
    label: 'Services',
    title: 'Consulting Services',
    description:
      'Over 20 years of experience delivering SAP HCM, WorkForce Software, enterprise HR transformation, implementation, integration, enhancement, and application support solutions.',
    columns: 1,
    items: [
      {
        label: 'SAP HCM & Time Management',
        href: '#services',
        summary:
          'SAP Personnel Administration, Organizational Management, Time Management, Payroll, CATS, schemas, PCRs, configuration, enhancements, and production support.',
      },
      {
        label: 'WorkForce Software & Time Attendance',
        href: '#services',
        summary:
          'WorkForce Software Time & Attendance implementation, Classic Job Scheduling, advanced scheduler configuration, application customization, and post-go-live support.',
      },
      {
        label: 'Enterprise Integration & SuccessFactors',
        href: '#services',
        summary:
          'WorkForce Software interfaces, SuccessFactors integrations, SAP Payroll integration, JSON data exchange, REST-based integration concepts, and technical troubleshooting.',
      },
      {
        label: 'SAP S/4HANA Transformation',
        href: '#services',
        summary:
          'SAP ECC to S/4HANA transformation, current-state assessment, solution architecture, cloud transformation, data migration, and SuccessFactors integration.',
      },
      {
        label: 'Implementation & Application Support',
        href: '#services',
        summary:
          'End-to-end implementations, global rollouts, system enhancements, application management services, incident management, testing, cutover, and production support.',
      },
    ],
  },
  {
    id: 'workforce-management',
    label: 'Workforce Management',
    title: 'Workforce Management Solutions',
    description:
      'Specialized WorkForce Software consulting backed by 10+ years of implementation, integration, configuration, post-go-live, and support experience.',
    columns: 1,
    items: [
      {
        label: 'Time & Attendance Management',
        href: '#why-choose',
        summary:
          'WorkForce Software configuration, attendance processing, time management, application enhancements, and complex workforce scenarios.',
      },
      {
        label: 'Classic Job Scheduling',
        href: '#why-choose',
        summary:
          'Classic Job Scheduling, advanced scheduler configuration, scheduling solutions, and workforce management customization.',
      },
      {
        label: 'WorkForce Software Integration',
        href: '#why-choose',
        summary:
          'Interface configuration, data mapping, JSON structures, REST-based integration concepts, and troubleshooting between enterprise applications.',
      },
      {
        label: 'SAP Time Management & CATS',
        href: '#why-choose',
        summary:
          'Positive and Negative Time Management, CATS, time schemas, PCRs, attendance and absence quotas, overtime calculations, and payroll integration.',
      },
    ],
  },
  {
    id: 'industry-solutions',
    label: 'Solutions for Your Industry',
    title: 'Industries Served',
    description:
      'Enterprise HR and workforce management experience across public sector, energy, financial services, healthcare, aerospace, manufacturing, and technology.',
    columns: 2,
    items: [
      { label: 'Public Sector & Municipalities', href: '#industries' },
      { label: 'Energy & Utilities', href: '#industries' },
      { label: 'Banking & Financial Services', href: '#industries' },
      { label: 'Transportation & Railways', href: '#industries' },
      { label: 'Healthcare & Life Sciences', href: '#industries' },
      { label: 'Aerospace & Aviation', href: '#industries' },
      { label: 'Manufacturing & Industrial', href: '#industries' },
      { label: 'Information Technology', href: '#industries' },
      { label: 'Security & Protective Services', href: '#industries' },
    ],
  },
  {
    id: 'team-solutions',
    label: 'Solutions for Your Team',
    title: 'Solutions for Your Team',
    description:
      'Functional and technical consulting designed to support HR, Payroll, IT, and enterprise operations through scalable HR technology solutions.',
    columns: 2,
    items: [
      {
        label: 'Human Resources & Personnel Administration',
        href: '#why-choose',
      },
      {
        label: 'Payroll & Time Management',
        href: '#why-choose',
      },
      {
        label: 'IT & Enterprise Integrations',
        href: '#why-choose',
      },
      {
        label: 'Workforce Scheduling & Attendance',
        href: '#why-choose',
      },
      {
        label: 'SAP Transformation & Migration',
        href: '#why-choose',
      },
      {
        label: 'Application Management & Support',
        href: '#why-choose',
      },
    ],
  },
]
