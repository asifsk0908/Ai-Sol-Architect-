export interface ProjectRequirements {
  id: string;
  title: string;
  description: string;
  domain: string;
  targetAudience: string;
  expectedUsers: string;
  teamSize: string;
  teamExperience: string;
  budget: string;
  deadline: string;
  compliance: string[];
  requiredFeatures: string[];
  preferredTech: string;
  performanceGoals: string;
}

export interface TechStackItem {
  category: 'Frontend' | 'Backend' | 'Database' | 'Cache & Queue' | 'Auth & Security' | 'Cloud & Hosting' | 'DevOps & CI/CD' | 'Monitoring & Logs';
  name: string;
  version: string;
  whySelected: string;
  whyNotAlternatives: string;
  pros: string[];
  cons: string[];
}

export interface ArchitectureDiagramNode {
  id: string;
  label: string;
  type: 'client' | 'gateway' | 'service' | 'database' | 'cache' | 'queue' | 'auth' | 'cloud' | 'external';
  layer: 'Client' | 'API Gateway' | 'Services' | 'Data Layer' | 'Infrastructure';
  description: string;
  techName: string;
  protocol: string;
}

export interface ArchitectureDiagramEdge {
  from: string;
  to: string;
  label: string;
  protocol: string;
}

export interface ArchitectureComparison {
  patternName: string;
  isRecommended: boolean;
  summary: string;
  latency: 'Ultra Low' | 'Low' | 'Moderate' | 'High';
  developmentSpeed: 'Fast (Days)' | 'Moderate (Weeks)' | 'Slow (Months)';
  scalabilityCeiling: 'High' | 'Very High' | 'Infinite / Edge';
  operationalCost: 'Low ($)' | 'Medium ($$)' | 'High ($$$)';
  maintenanceComplexity: 'Low' | 'Medium' | 'High';
  bestSuitedFor: string;
}

export interface SprintTask {
  taskName: string;
  ownerRole: string;
  complexity: 'Easy' | 'Medium' | 'Hard';
}

export interface SprintPlanItem {
  sprintNumber: number;
  phaseName: string;
  durationWeeks: number;
  goals: string[];
  tasks: SprintTask[];
  deliverables: string[];
}

export interface CostBreakdownItem {
  component: string;
  serviceName: string;
  lowScaleCost: number;
  midScaleCost: number;
  enterpriseScaleCost: number;
  notes: string;
}

export interface RiskItem {
  id: string;
  category: 'Technical' | 'Operational' | 'Security' | 'Vendor Lock-in' | 'Cost Spikes';
  riskDescription: string;
  severity: 'High' | 'Medium' | 'Low';
  probability: 'High' | 'Medium' | 'Low';
  mitigationStrategy: string;
}

export interface CodeSnippetTemplate {
  filename: string;
  language: string;
  code: string;
  description: string;
}

export interface ArchitectureReport {
  id: string;
  createdAt: string;
  requirements: ProjectRequirements;
  recommendedPattern: string;
  executiveSummary: string;
  keyArchitecturalDecisions: string[];
  techStack: TechStackItem[];
  diagramNodes: ArchitectureDiagramNode[];
  diagramEdges: ArchitectureDiagramEdge[];
  tradeOffComparisons: ArchitectureComparison[];
  sprintPlan: SprintPlanItem[];
  totalEstimatedWeeks: number;
  costEstimations: CostBreakdownItem[];
  riskAnalysis: RiskItem[];
  generatedCodeFiles: CodeSnippetTemplate[];
  architectNotes: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  content: string;
}

export interface UserProfile {
  name: string;
  role: 'Enterprise Architect' | 'Solution Architect' | 'Tech Lead' | 'Senior Fullstack Engineer' | 'Student / Startup Founder';
  organization: string;
}
