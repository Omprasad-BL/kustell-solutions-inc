export interface HeroMetric {
  value: string
  label: string
}

export interface IndustryItem {
  id: string
  label: string
  href: string
  iconName:
    | 'resources'
    | 'healthcare'
    | 'education'
    | 'manufacturing'
    | 'public'
    | 'retail'
}

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '20+',
    label: 'Years of HR & Workforce Technology Experience',
  },
  {
    value: '10+',
    label: 'Years of WorkForce Software Experience',
  },
]

export const INDUSTRY_ITEMS: IndustryItem[] = [
  {
    id: 'public-sector',
    label: 'Public Sector & Municipalities',
    href: '#services',
    iconName: 'public',
  },
  {
    id: 'energy-utilities',
    label: 'Energy & Utilities',
    href: '#services',
    iconName: 'resources',
  },
  {
    id: 'banking-finance',
    label: 'Banking & Financial Services',
    href: '#services',
    iconName: 'retail',
  },
  {
    id: 'transportation-rail',
    label: 'Transportation & Railways',
    href: '#services',
    iconName: 'education',
  },
  {
    id: 'healthcare-life-sciences',
    label: 'Healthcare & Life Sciences',
    href: '#services',
    iconName: 'healthcare',
  },
  {
    id: 'aerospace-aviation',
    label: 'Aerospace & Aviation',
    href: '#services',
    iconName: 'manufacturing',
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing & Industrial',
    href: '#services',
    iconName: 'manufacturing',
  },
  {
    id: 'technology-security',
    label: 'Technology & Security Services',
    href: '#services',
    iconName: 'public',
  },
]

export const INTRODUCTION_CONTENT = {
  eyebrow: 'INTRODUCTION TO KUSTELL SOLUTIONS',
  title:
    'Kustell Solutions — Transforming HR & Workforce Management Through Technology',
  paragraphs: [
    'Kustell Solutions brings over 20 years of experience in Human Resource technology, SAP HCM, and Workforce Management. With deep expertise in SAP Time Management, Payroll, CATS, WorkForce Software, and enterprise integrations, we help organizations address complex HR and workforce management challenges.',
    'From SAP HCM implementations and WorkForce Software configuration to SAP S/4HANA transformations, system integrations, global rollouts, and application support, we bring practical technical and functional expertise to every stage of enterprise HR transformation.',
  ],
  ctaLabel: 'About Us',
  ctaHref: '#why-choose',
} as const

export interface ServiceItem {
  id: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  iconName: 'support' | 'continuous' | 'software'
}

export const SERVICES_SECTION = {
  eyebrow: 'OUR SERVICES',
  title: 'Delivering Expert SAP HCM & Workforce Management Solutions',
  items: [
    {
      id: 'sap-hcm-time-management',
      title: 'SAP HCM & Time Management',
      description:
        'SAP Personnel Administration, Organizational Management, Time Management, Payroll, CATS, time schemas, PCRs, dynamic actions, attendance and absence quotas, configuration, enhancements, and production support.',
      ctaLabel: 'Read More',
      ctaHref: '#why-choose',
      iconName: 'software',
    },
    {
      id: 'workforce-software',
      title: 'WorkForce Software & Scheduling',
      description:
        'WorkForce Software Time & Attendance implementation, Classic Job Scheduling, advanced scheduler configuration, application customization, scripting, post-go-live support, and workforce management enhancements.',
      ctaLabel: 'Read More',
      ctaHref: '#why-choose',
      iconName: 'support',
    },
    {
      id: 'enterprise-integration',
      title: 'Enterprise Integration & Transformation',
      description:
        'WorkForce Software interfaces, SuccessFactors integrations, SAP Payroll integration through Boomi, JSON data structures, REST-based integration concepts, SAP ECC to S/4HANA transformation, and data migration.',
      ctaLabel: 'Read More',
      ctaHref: '#why-choose',
      iconName: 'continuous',
    },
  ] satisfies ServiceItem[],
} as const

export interface StatMetric {
  id: string
  target: number
  suffix: string
  label: string
  iconName: 'users' | 'companies' | 'countries'
}

export const STATISTICS_SECTION = {
  eyebrow: 'A TRUSTED HR TECHNOLOGY CONSULTING PARTNER',
  title: 'Over Two Decades of Enterprise HR Transformation Experience',
  description:
    'Delivering SAP HCM and WorkForce Software implementations, transformations, integrations, and application support across public sector, energy, banking, healthcare, aerospace, and manufacturing industries.',
  items: [
    {
      id: 'experience',
      target: 20,
      suffix: '+',
      label: 'Years of Professional Experience',
      iconName: 'users',
    },
    {
      id: 'sap-experience',
      target: 12,
      suffix: '+',
      label: 'Years of SAP HCM Experience',
      iconName: 'companies',
    },
    {
      id: 'wfs-experience',
      target: 10,
      suffix: '+',
      label: 'Years of WorkForce Software Experience',
      iconName: 'countries',
    },
  ] satisfies StatMetric[],
} as const

export interface WhyChooseItem {
  id: string
  title: string
  description: string
  iconName: 'future' | 'realtime' | 'ux'
}

export const WHY_CHOOSE_SECTION = {
  eyebrow: 'WHY CHOOSE KUSTELL SOLUTIONS?',
  title: 'Experienced Leadership. Specialized Expertise. Reliable Delivery.',
  items: [
    {
      id: 'certified-expertise',
      title: 'Certified SAP & WorkForce Software Expertise',
      description:
        'SAP Certified Solution Consultant in Human Resources – Management & Administration, along with WorkForce Software certifications in Time & Attendance Configuration, Interface Specialization, and Classic Job Scheduling. Also certified in ITIL V3 Foundation.',
      iconName: 'future',
    },
    {
      id: 'technical-functional-expertise',
      title: 'Deep Technical & Functional Expertise',
      description:
        'Specialized knowledge of SAP HCM, Payroll, Time Management, CATS, WorkForce Software, JavaScript-based scripting, JSON data structures, integration troubleshooting, time schemas, PCRs, and application enhancements.',
      iconName: 'realtime',
    },
    {
      id: 'end-to-end-delivery',
      title: 'End-to-End Enterprise Project Delivery',
      description:
        'Experience across business analysis, requirements gathering, solution design, implementation, configuration, data conversion, functional and integration testing, UAT, cutover, global rollouts, and post-go-live support.',
      iconName: 'ux',
    },
  ] satisfies WhyChooseItem[],
} as const

export interface ProcessStep {
  id: string
  stepNumber: string
  title: string
  description: string
}

export const PROCESS_SECTION = {
  eyebrow: 'OUR APPROACH',
  title: 'A Structured Approach to Successful HR Transformation',
  steps: [
    {
      id: 'understand-assess',
      stepNumber: '01',
      title: 'Understand & Assess',
      description:
        'Understand business requirements, evaluate existing HR systems, assess workforce processes, conduct fit-gap analysis, and define a practical solution strategy.',
    },
    {
      id: 'design-implement',
      stepNumber: '02',
      title: 'Design & Implement',
      description:
        'Translate requirements into functional solutions, configure enterprise systems, develop integrations, coordinate teams, and manage implementation and testing activities.',
    },
    {
      id: 'support-optimize',
      stepNumber: '03',
      title: 'Support & Optimize',
      description:
        'Provide production support, incident resolution, root cause analysis, system enhancements, performance improvements, and continuous application management.',
    },
  ] satisfies ProcessStep[],
} as const

export const CTA_BANNER_CONTENT = {
  eyebrow: 'LET’S WORK TOGETHER',
  title: 'Transform Your HR & Workforce Management with Kustell Solutions',
  description:
    'Whether you are implementing WorkForce Software, enhancing SAP HCM, transitioning to SAP S/4HANA, or addressing complex workforce management challenges, bring experienced consulting expertise to your next project.',
  ctaLabel: '+1 647 871 3712',
  ctaHref: 'tel:+16478713712',
} as const

export interface PartnerItem {
  id: string
  brand: string
  role: string
  summary: string
  monogram: string
  accentColor: string
}

export const PARTNERSHIP_SECTION = {
  eyebrow: 'OUR TECHNOLOGY EXPERTISE',
  title: 'Specialized Expertise Across Leading Enterprise Platforms',
  items: [
    {
      id: 'workforce-software',
      brand: 'WorkForce Software',
      role: 'Certified Expertise',
      summary:
        'Certified experience in Time & Attendance configuration, interface specialization, Classic Job Scheduling, implementation, integration, and application support.',
      monogram: 'WFS',
      accentColor: 'var(--color-secondary)',
    },
    {
      id: 'sap-hcm',
      brand: 'SAP HCM',
      role: 'Certified Solution Consultant',
      summary:
        'SAP Human Resources certification backed by extensive implementation and support experience across Personnel Administration, Organizational Management, Time Management, Payroll, and CATS.',
      monogram: 'SAP',
      accentColor: 'var(--color-primary)',
    },
  ] satisfies PartnerItem[],
} as const
