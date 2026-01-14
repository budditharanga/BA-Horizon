
import { CareerNode, PathCategory } from './types';

export const CAREER_NODES: CareerNode[] = [
  // Management Path
  {
    id: 'ba-manager',
    title: 'Business Analysis Manager',
    category: PathCategory.MANAGEMENT,
    level: 'Advanced',
    description: 'Leading teams of BAs, resource allocation, and practice development.',
    skills: ['Team Leadership', 'Budgeting', 'Performance Management', 'Coaching'],
    salaryEstimate: '$130k - $160k'
  },
  {
    id: 'director-ops',
    title: 'Director of Business Operations',
    category: PathCategory.MANAGEMENT,
    level: 'Expert',
    description: 'Strategic oversight of organizational efficiency and transformation.',
    skills: ['Strategic Planning', 'Executive Presence', 'Change Management'],
    salaryEstimate: '$170k - $220k'
  },
  // Product Path
  {
    id: 'product-manager',
    title: 'Senior Product Manager',
    category: PathCategory.PRODUCT,
    level: 'Advanced',
    description: 'Defining product vision, roadmap, and customer value propositions.',
    skills: ['Product Strategy', 'UX/UI Awareness', 'Market Research', 'Agile Product Ownership'],
    salaryEstimate: '$140k - $180k'
  },
  {
    id: 'vp-product',
    title: 'VP of Product',
    category: PathCategory.PRODUCT,
    level: 'Expert',
    description: 'Executive leadership of entire product suites and portfolios.',
    skills: ['Portfolio Management', 'GTM Strategy', 'Investor Relations'],
    salaryEstimate: '$200k+'
  },
  // Technical Path
  {
    id: 'solution-architect',
    title: 'Solution Architect',
    category: PathCategory.TECHNICAL,
    level: 'Advanced',
    description: 'Bridging business needs with technical system design and feasibility.',
    skills: ['System Design', 'Cloud Architecture', 'API Integration', 'Data Modeling'],
    salaryEstimate: '$150k - $190k'
  },
  {
    id: 'enterprise-architect',
    title: 'Enterprise Architect',
    category: PathCategory.TECHNICAL,
    level: 'Expert',
    description: 'Aligning business strategy with IT strategy across the whole enterprise.',
    skills: ['TOGAF', 'Infrastructure Planning', 'Legacy Modernization'],
    salaryEstimate: '$180k - $240k'
  },
  // Domain Specialization Path
  {
    id: 'industry-sme',
    title: 'Industry Subject Matter Expert',
    category: PathCategory.DOMAIN,
    level: 'Expert',
    description: 'Deep vertical expertise in a specific industry (e.g., FinTech, Healthcare), providing critical insights for complex solution design.',
    skills: ['Regulatory Compliance', 'Niche Market Knowledge', 'Strategic Advisory', 'Stakeholder Management'],
    salaryEstimate: '$160k - $210k'
  },
  {
    id: 'advanced-biz-consultant',
    title: 'Advanced Business Consultant',
    category: PathCategory.DOMAIN,
    level: 'Advanced',
    description: 'Advising organizations on large-scale process improvements and organizational health as a high-level specialist.',
    skills: ['Process Re-engineering', 'Change Management', 'Value Stream Mapping', 'Client Relationship Management'],
    salaryEstimate: '$145k - $195k'
  }
];