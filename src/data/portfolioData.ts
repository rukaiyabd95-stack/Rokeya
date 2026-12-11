export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  durationNote: string;
  focusArea: 'hr' | 'accounts' | 'service';
  location: string;
  summary: string;
  responsibilities: string[];
}

export interface SkillItem {
  id: string;
  title: string;
  category: 'hr' | 'compliance' | 'admin';
  categoryLabel: string;
  description: string;
  iconName:
    | 'UserPlus'
    | 'Briefcase'
    | 'RefreshCw'
    | 'HeartHandshake'
    | 'Wallet'
    | 'FileText'
    | 'CalendarCheck'
    | 'TrendingUp'
    | 'UserCheck'
    | 'Scale'
    | 'Building2'
    | 'Package'
    | 'Laptop';
}

export interface EducationItem {
  id: string;
  degree: string;
  fullTitle: string;
  institution: string;
  statusOrYear: string;
  isOngoing?: boolean;
  details: string;
}

export interface ProfileHighlight {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export const PROFILE = {
  name: 'Rokeya Akter Tripti',
  title: 'HR & Admin Professional',
  specialization: 'HR Operations · Recruitment · Employee Relations · Administration',
  intro:
    'Detail-oriented HR & Admin Professional with over five years of corporate experience spanning Human Resources, Office Administration, Accounts, and Customer Service. Currently advancing strategic HR capabilities through an ongoing MPHRM at the University of Dhaka.',
  portraitPath: '/assets/aistudio/D532A15E-0F50-4A36-8A63-803300B38869_05f6e377.jpeg',
  officeBackdropPath: '/src/assets/images/executive_office_backdrop_1796965825533.jpg',
  email: 'rukaiya.bd95@gmail.com',
  phone: '+8801517165565',
  whatsappUrl:
    'https://wa.me/8801517165565?text=Hello%20Rokeya%2C%20I%20would%20like%20to%20connect%20regarding%20an%20HR%20opportunity.',
  location: 'Dhaka, Bangladesh',
  linkedinUrl: '',
  linkedinPlaceholder: 'linkedin.com/in/rokeya-akter-tripti (Profile Link Coming Soon)',
  targetRoles: [
    'HR Executive',
    'Senior Executive – HR',
    'People Operations Executive',
    'HR & Admin Executive',
  ],
};

export const PROFILE_HIGHLIGHTS: ProfileHighlight[] = [
  {
    id: 'experience',
    value: '5+ Years',
    label: 'Professional Experience',
    detail: 'Progressive career across HR, Administration, Accounts, and Client Operations.',
  },
  {
    id: 'expertise',
    value: 'HR & Admin',
    label: 'Core Specialization',
    detail: 'Recruitment, employee lifecycle, labour law compliance, payroll support, and operations.',
  },
  {
    id: 'organizations',
    value: '3 Organizations',
    label: 'Corporate Tenure',
    detail: 'Nexdecade Technology, Polli Monggol Kormosuchi, and Digicon Technologies.',
  },
  {
    id: 'education',
    value: 'MPHRM',
    label: 'University of Dhaka',
    detail: 'Ongoing postgraduate study in Human Resource Management alongside a BBA in Finance.',
  },
];

export const ABOUT_PARAGRAPHS = [
  'With more than five years of progressive corporate experience in Bangladesh, I bring a balanced blend of people operations discipline, administrative precision, and financial acumen. My career has evolved intentionally—from frontline client service at Digicon Technologies Ltd. and structured financial record-keeping at Polli Monggol Kormosuchi to leading day-to-day HR and administrative operations at Nexdecade Technology (Pvt.) Ltd.',
  'In my current role as HR & Admin Executive, I oversee the complete employee lifecycle, from recruitment coordination and structured onboarding to attendance and leave management, payroll input preparation, performance management support, Bangladesh Labour Law compliance documentation, and respectful employee separation and final settlements.',
  'Alongside full-time corporate responsibilities, I am pursuing a Master of Professional Human Resource Management (MPHRM) at the University of Dhaka, complementing my Bachelor of Business Administration (BBA) in Finance from National University. This combination enables me to align people-centric HR practices with sound operational governance and organizational accountability.',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'nexdecade',
    organization: 'Nexdecade Technology (Pvt.) Ltd.',
    role: 'HR & Admin Executive',
    period: 'December 2022 – Present',
    durationNote: 'Current Role',
    focusArea: 'hr',
    location: 'Dhaka, Bangladesh',
    summary:
      'Managing end-to-end human resource operations, talent acquisition support, employee relations, labour law compliance documentation, and workplace administration across the organization.',
    responsibilities: [
      'Coordinate full-cycle recruitment and selection processes, including job posting, candidate screening, interview scheduling, and onboarding documentation.',
      'Manage employee lifecycle administration from joining formalities and personnel file maintenance to confirmation, transfers, and employee separation & final settlement.',
      'Administer daily attendance, leave balances, and monthly payroll input verification in coordination with finance and department leads.',
      'Support performance management cycles, appraisal documentation, and structured employee feedback tracking.',
      'Foster positive employee relations and ensure HR policies and records align with applicable Bangladesh Labour Law provisions.',
      'Oversee office administration, facility readiness, vendor coordination, and inventory & procurement of office supplies and operational assets.',
    ],
  },
  {
    id: 'pmk',
    organization: 'Polli Monggol Kormosuchi',
    role: 'Accounts Officer',
    period: 'December 2020 – November 2022',
    durationNote: '2 Years',
    focusArea: 'accounts',
    location: 'Bangladesh',
    summary:
      'Handled core accounting operations, financial documentation, voucher verification, and administrative reconciliation with high accuracy and regulatory accountability.',
    responsibilities: [
      'Maintained accurate financial ledgers, daily cash and bank transaction records, and supporting accounting documentation.',
      'Verified vouchers, bills, and disbursement requests to ensure compliance with internal financial controls and approval workflows.',
      'Prepared periodic financial summaries, payroll reconciliation inputs, and administrative expense reports for management review.',
      'Supported internal and external audit preparation through organized filing, record verification, and Microsoft Excel reporting.',
      'Coordinated across administrative and operational teams to ensure timely settlement of vendor invoices and routine operational expenses.',
    ],
  },
  {
    id: 'digicon',
    organization: 'Digicon Technologies Ltd.',
    role: 'Customer Service Representative',
    period: 'February 2019 – November 2020',
    durationNote: '1 Year 10 Months',
    focusArea: 'service',
    location: 'Dhaka, Bangladesh',
    summary:
      'Delivered responsive, professional customer support in a fast-paced corporate service environment while maintaining rigorous service documentation and quality standards.',
    responsibilities: [
      'Addressed customer inquiries, service requests, and escalations professionally via voice and digital channels to ensure timely resolution.',
      'Maintained accurate interaction logs, service tickets, and operational trackers using enterprise systems and Microsoft Office tools.',
      'Collaborated with internal operations teams to resolve complex customer concerns while upholding service-level commitments.',
      'Developed strong interpersonal communication, active listening, and conflict-resolution skills foundational to employee relations.',
    ],
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'recruitment',
    title: 'Recruitment & Selection',
    category: 'hr',
    categoryLabel: 'Human Resources',
    description:
      'Sourcing, screening, interview coordination, and structured candidate evaluation for corporate roles.',
    iconName: 'UserPlus',
  },
  {
    id: 'hr-operations',
    title: 'HR Operations',
    category: 'hr',
    categoryLabel: 'Human Resources',
    description:
      'Daily people operations governance, policy execution, and cross-departmental HR coordination.',
    iconName: 'Briefcase',
  },
  {
    id: 'lifecycle',
    title: 'Employee Lifecycle Management',
    category: 'hr',
    categoryLabel: 'Human Resources',
    description:
      'Structured support spanning onboarding, probation review, role transitions, and exit management.',
    iconName: 'RefreshCw',
  },
  {
    id: 'employee-relations',
    title: 'Employee Relations',
    category: 'hr',
    categoryLabel: 'Human Resources',
    description:
      'Constructive workplace communication, grievance handling support, and positive culture stewardship.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'payroll-support',
    title: 'Payroll Support',
    category: 'compliance',
    categoryLabel: 'Compliance & Payroll',
    description:
      'Accurate salary input preparation, overtime and deduction reconciliation, and finance coordination.',
    iconName: 'Wallet',
  },
  {
    id: 'hr-documentation',
    title: 'HR Documentation',
    category: 'compliance',
    categoryLabel: 'Compliance & Payroll',
    description:
      'Preparation and audit-ready maintenance of appointment letters, personal files, and official notices.',
    iconName: 'FileText',
  },
  {
    id: 'attendance-leave',
    title: 'Attendance & Leave Management',
    category: 'compliance',
    categoryLabel: 'Compliance & Payroll',
    description:
      'Tracking daily attendance records, leave entitlements, shift schedules, and monthly summaries.',
    iconName: 'CalendarCheck',
  },
  {
    id: 'performance-support',
    title: 'Performance Management Support',
    category: 'hr',
    categoryLabel: 'Human Resources',
    description:
      'Coordinating appraisal timelines, evaluation forms, and performance review documentation.',
    iconName: 'TrendingUp',
  },
  {
    id: 'separation-settlement',
    title: 'Employee Separation & Final Settlement',
    category: 'compliance',
    categoryLabel: 'Compliance & Payroll',
    description:
      'Managing exit interviews, clearance workflows, and accurate final settlement documentation.',
    iconName: 'UserCheck',
  },
  {
    id: 'labour-law',
    title: 'Bangladesh Labour Law',
    category: 'compliance',
    categoryLabel: 'Compliance & Payroll',
    description:
      'Applying statutory labour regulations across leave, working hours, documentation, and separation.',
    iconName: 'Scale',
  },
  {
    id: 'office-admin',
    title: 'Office Administration',
    category: 'admin',
    categoryLabel: 'Administration & Tools',
    description:
      'Facility oversight, vendor management, administrative correspondence, and smooth workplace logistics.',
    iconName: 'Building2',
  },
  {
    id: 'inventory-procurement',
    title: 'Inventory & Procurement',
    category: 'admin',
    categoryLabel: 'Administration & Tools',
    description:
      'Asset tracking, stationery and supply requisitions, vendor quotation checks, and stock control.',
    iconName: 'Package',
  },
  {
    id: 'ms-office',
    title: 'Microsoft Word, Excel, PowerPoint and Access',
    category: 'admin',
    categoryLabel: 'Administration & Tools',
    description:
      'Advanced proficiency in HR spreadsheets, reporting decks, official letters, and structured databases.',
    iconName: 'Laptop',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'mphrm',
    degree: 'MPHRM',
    fullTitle: 'Master of Professional Human Resource Management',
    institution: 'University of Dhaka',
    statusOrYear: 'Ongoing',
    isOngoing: true,
    details:
      'Advancing specialized expertise in strategic human resource management, organizational behavior, labour law frameworks, and compensation systems.',
  },
  {
    id: 'bba',
    degree: 'BBA in Finance',
    fullTitle: 'Bachelor of Business Administration (Finance)',
    institution: 'National University',
    statusOrYear: '2017',
    details:
      'Built a strong analytical foundation in corporate finance, accounting principles, business communication, and organizational management.',
  },
  {
    id: 'hsc',
    degree: 'HSC',
    fullTitle: 'Higher Secondary Certificate',
    institution: 'Dhaka Cantt Girls Public School and College',
    statusOrYear: '2013',
    details: 'Completed higher secondary education in Dhaka.',
  },
  {
    id: 'ssc',
    degree: 'SSC',
    fullTitle: 'Secondary School Certificate',
    institution: 'Balughat High School',
    statusOrYear: '2011',
    details: 'Completed secondary schooling in Dhaka.',
  },
];
