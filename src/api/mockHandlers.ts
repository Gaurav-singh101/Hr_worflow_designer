import { http, HttpResponse } from 'msw';
import { AutomationAction, SimulateResult, SimulationStep } from './types';
import { Node, Edge } from '@xyflow/react';
import { WorkflowNodeData } from '../types/workflow';

const automations: AutomationAction[] = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject', 'body'],
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient'],
  },
  {
    id: 'notify_slack',
    label: 'Notify Slack',
    params: ['channel', 'message'],
  },
  {
    id: 'create_ticket',
    label: 'Create IT Ticket',
    params: ['summary', 'priority'],
  },
];

function getNodeTypeColor(nodeType: string): string {
  const colors: Record<string, string> = {
    start: 'emerald',
    task: 'blue',
    approval: 'amber',
    automatedStep: 'violet',
    end: 'rose',
  };
  return colors[nodeType] || 'slate';
}

function generateSimulationSteps(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
): SimulationStep[] {
  const steps: SimulationStep[] = [];

  // Find start node
  const startNode = nodes.find((n) => n.data.type === 'start');
  if (!startNode) return steps;

  // Build adjacency list
  const adj = new Map<string, string[]>();
  for (const node of nodes) {
    adj.set(node.id, []);
  }
  for (const edge of edges) {
    const targets = adj.get(edge.source) || [];
    targets.push(edge.target);
    adj.set(edge.source, targets);
  }

  // DFS to get topological order
  const visited = new Set<string>();
  const order: string[] = [];

  function dfs(nodeId: string) {
    if (visited.has(nodeId)) return;
    visited.add(nodeId);
    const targets = adj.get(nodeId) || [];
    for (const target of targets) {
      dfs(target);
    }
    order.push(nodeId);
  }

  dfs(startNode.id);

  // Generate steps for each node
  for (const nodeId of order) {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) continue;

    const nodeData = node.data as WorkflowNodeData;
    let message = '';
    let status: 'success' | 'skipped' | 'error' = 'success';

    switch (nodeData.type) {
      case 'start':
        message = `Workflow started: ${nodeData.label}`;
        break;
      case 'task':
        const taskData = nodeData as any;
        message = `Task assigned to ${taskData.assignee || 'Unassigned'}: ${taskData.label}`;
        break;
      case 'approval':
        const approvalData = nodeData as any;
        message = `Waiting for approval from ${approvalData.approverRole}`;
        break;
      case 'automatedStep':
        const autoData = nodeData as any;
        message = `Executing automated action: ${autoData.label}`;
        break;
      case 'end':
        const endData = nodeData as any;
        message = endData.endMessage || 'Workflow completed';
        break;
    }

    steps.push({
      nodeId: node.id,
      nodeLabel: nodeData.label,
      nodeType: nodeData.type,
      status,
      message,
      timestamp: new Date().toISOString(),
    });
  }

  return steps;
}

export const mockHandlers = [
  http.get('/api/automations', () => {
    return HttpResponse.json(automations);
  }),

  http.post('/api/simulate', async ({ request }) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const payload = await request.json() as {
      nodes: Node<WorkflowNodeData>[];
      edges: Edge[];
    };
    const { nodes, edges } = payload;

    // Validation
    const errors: string[] = [];
    const startNodes = nodes.filter((n) => n.data.type === 'start');
    const endNodes = nodes.filter((n) => n.data.type === 'end');

    if (startNodes.length !== 1) {
      errors.push('Workflow must have exactly one Start node');
    }
    if (endNodes.length !== 1) {
      errors.push('Workflow must have exactly one End node');
    }

    if (errors.length > 0) {
      const result: SimulateResult = {
        success: false,
        steps: [],
        errors,
      };
      return HttpResponse.json(result);
    }

    // Check for cycles (simple DFS)
    const visited = new Set<string>();
    const recStack = new Set<string>();
    let hasCycle = false;

    const adj = new Map<string, string[]>();
    for (const node of nodes) {
      adj.set(node.id, []);
    }
    for (const edge of edges) {
      const targets = adj.get(edge.source) || [];
      targets.push(edge.target);
      adj.set(edge.source, targets);
    }

    function detectCycle(nodeId: string) {
      if (hasCycle) return;
      visited.add(nodeId);
      recStack.add(nodeId);

      const targets = adj.get(nodeId) || [];
      for (const target of targets) {
        if (!visited.has(target)) {
          detectCycle(target);
        } else if (recStack.has(target)) {
          hasCycle = true;
          return;
        }
      }

      recStack.delete(nodeId);
    }

    for (const node of nodes) {
      if (!visited.has(node.id)) {
        detectCycle(node.id);
      }
    }

    if (hasCycle) {
      const result: SimulateResult = {
        success: false,
        steps: [],
        errors: ['Cycle detected in workflow'],
      };
      return HttpResponse.json(result);
    }

    const steps = generateSimulationSteps(nodes, edges);

    const result: SimulateResult = {
      success: true,
      steps,
      errors: [],
    };

    return HttpResponse.json(result);
  }),
];
