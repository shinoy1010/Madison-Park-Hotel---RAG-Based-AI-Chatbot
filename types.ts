
export interface Source {
  uri: string;
  title: string;
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  sources?: Source[];
  isWorkflowStep?: boolean;
  options?: string[];
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR'
}

export type WorkflowType = 'RESERVATION' | 'DIETARY' | 'GIFTING' | 'CAKE' | null;

export interface WorkflowState {
  type: WorkflowType;
  currentStep: number;
  totalSteps: number;
  data: Record<string, any>;
}
