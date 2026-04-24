export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationStep {
  nodeId: string;
  nodeLabel: string;
  nodeType: string;
  status: 'success' | 'skipped' | 'error';
  message: string;
  timestamp: string;
}

export interface SimulateResult {
  success: boolean;
  steps: SimulationStep[];
  errors: string[];
}
