
export enum PathCategory {
  MANAGEMENT = 'Management & Leadership',
  PRODUCT = 'Product Strategy',
  TECHNICAL = 'Technical Architecture',
  DOMAIN = 'Domain Specialization',
  CONSULTING = 'Consulting'
}

export interface CareerNode {
  id: string;
  title: string;
  category: PathCategory;
  description: string;
  level: 'Intermediate' | 'Advanced' | 'Expert';
  skills: string[];
  salaryEstimate: string;
}

export interface CareerPath {
  id: string;
  name: string;
  category: PathCategory;
  nodes: CareerNode[];
}

export interface AIPivotResponse {
  rationale: string;
  skillGaps: string[];
  actionPlan: string[];
  suggestedCertifications: string[];
}
