import { Node, Edge } from '@xyflow/react';
import { WorkflowNodeData, ValidationError } from '../types/workflow';

export function useValidation(
  nodes: Node<WorkflowNodeData>[],
  edges: Edge[]
): ValidationError[] {
  const errors: ValidationError[] = [];

  // Rule 1: Exactly one Start node
  const startNodes = nodes.filter((n) => n.data.type === 'start');
  if (startNodes.length === 0) {
    errors.push({
      message: 'Workflow must have exactly one Start node',
      severity: 'error',
    });
  } else if (startNodes.length > 1) {
    errors.push({
      message: 'Workflow must have exactly one Start node',
      severity: 'error',
    });
  }

  // Rule 2: Exactly one End node
  const endNodes = nodes.filter((n) => n.data.type === 'end');
  if (endNodes.length === 0) {
    errors.push({
      message: 'Workflow must have exactly one End node',
      severity: 'error',
    });
  } else if (endNodes.length > 1) {
    errors.push({
      message: 'Workflow must have exactly one End node',
      severity: 'error',
    });
  }

  // Rule 3: Start node must have outgoing edge
  if (startNodes.length === 1) {
    const startNode = startNodes[0];
    const hasOutgoing = edges.some((e) => e.source === startNode.id);
    if (!hasOutgoing) {
      errors.push({
        nodeId: startNode.id,
        message: 'Start node must have at least one outgoing edge',
        severity: 'error',
      });
    }
  }

  // Rule 4: End node must have incoming edge
  if (endNodes.length === 1) {
    const endNode = endNodes[0];
    const hasIncoming = edges.some((e) => e.target === endNode.id);
    if (!hasIncoming) {
      errors.push({
        nodeId: endNode.id,
        message: 'End node must have at least one incoming edge',
        severity: 'error',
      });
    }
  }

  // Rule 5 & 6: Check for disconnected nodes and cycles
  if (startNodes.length === 1) {
    const startNode = startNodes[0];
    const visited = new Set<string>();
    const recStack = new Set<string>();
    let hasCycle = false;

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

    // DFS for cycles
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

    detectCycle(startNode.id);

    if (hasCycle) {
      errors.push({
        message: 'Cycle detected in workflow graph',
        severity: 'error',
      });
    }

    // Check for unreachable nodes
    const reachable = new Set<string>();
    function dfsReachable(nodeId: string) {
      if (reachable.has(nodeId)) return;
      reachable.add(nodeId);
      const targets = adj.get(nodeId) || [];
      for (const target of targets) {
        dfsReachable(target);
      }
    }

    dfsReachable(startNode.id);

    for (const node of nodes) {
      if (
        !reachable.has(node.id) &&
        node.data.type !== 'start'
      ) {
        errors.push({
          nodeId: node.id,
          message: 'Node is unreachable from the Start node',
          severity: 'warning',
        });
      }
    }
  }

  // Rule 7: Task nodes must have non-empty label
  for (const node of nodes) {
    if (
      node.data.type === 'task' &&
      (!node.data.label || node.data.label.trim() === '')
    ) {
      errors.push({
        nodeId: node.id,
        message: 'Task node must have a non-empty label',
        severity: 'error',
      });
    }
  }

  return errors;
}
