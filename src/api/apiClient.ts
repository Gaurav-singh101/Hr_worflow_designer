import { Node, Edge } from '@xyflow/react';
import { WorkflowNodeData } from '../types/workflow';
import { AutomationAction, SimulateResult } from './types';

export async function fetchAutomations(): Promise<AutomationAction[]> {
  const response = await fetch('/api/automations');
  if (!response.ok) throw new Error('Failed to fetch automations');
  return response.json();
}

export async function simulateWorkflow(payload: {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
}): Promise<SimulateResult> {
  const response = await fetch('/api/simulate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error('Failed to simulate workflow');
  return response.json();
}
