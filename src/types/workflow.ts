export type NodeType = 'start' | 'task' | 'approval' | 'automatedStep' | 'end';

export interface KeyValuePair {
  id: string;
  key: string;
  value: string;
}

export interface StartNodeData {
  type: 'start';
  label: string;
  metadata: KeyValuePair[];
  [key: string]: any;
}

export interface TaskNodeData {
  type: 'task';
  label: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: KeyValuePair[];
  [key: string]: any;
}

export interface ApprovalNodeData {
  type: 'approval';
  label: string;
  approverRole: string;
  autoApproveThreshold: number;
  [key: string]: any;
}

export interface AutomatedStepNodeData {
  type: 'automatedStep';
  label: string;
  actionId: string;
  actionParams: Record<string, string>;
  [key: string]: any;
}

export interface EndNodeData {
  type: 'end';
  label: string;
  endMessage: string;
  showSummary: boolean;
  [key: string]: any;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

export interface ValidationError {
  nodeId?: string;
  message: string;
  severity: 'error' | 'warning';
}
