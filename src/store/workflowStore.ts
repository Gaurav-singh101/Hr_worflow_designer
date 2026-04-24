import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { Node, Edge } from '@xyflow/react';
import { WorkflowNodeData } from '../types/workflow';

interface WorkflowStore {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  selectedNodeId: string | null;

  // Actions
  addNode: (node: Node<WorkflowNodeData>) => void;
  updateNode: (id: string, data: Partial<WorkflowNodeData>) => void;
  removeNode: (id: string) => void;
  setNodes: (nodes: Node<WorkflowNodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;
  setSelectedNodeId: (id: string | null) => void;
  clearWorkflow: () => void;

  // Getters
  getSelectedNode: () => Node<WorkflowNodeData> | undefined;
}

const initialState = {
  nodes: [],
  edges: [],
  selectedNodeId: null,
};

export const useWorkflowStore = create<WorkflowStore>()(
  immer((set, get) => ({
    ...initialState,

    addNode: (node) =>
      set((state) => {
        state.nodes.push(node);
      }),

    updateNode: (id: string, data: Partial<WorkflowNodeData>) =>
      set((state) => {
        const node = state.nodes.find((n: Node<WorkflowNodeData>) => n.id === id);
        if (node && node.data) {
          node.data = { ...node.data, ...data };
        }
      }),

    removeNode: (id: string) =>
      set((state) => {
        state.nodes = state.nodes.filter((n: Node<WorkflowNodeData>) => n.id !== id);
        state.edges = state.edges.filter(
          (e: Edge) => e.source !== id && e.target !== id
        );
      }),

    setNodes: (nodes) =>
      set((state) => {
        state.nodes = nodes;
      }),

    setEdges: (edges) =>
      set((state) => {
        state.edges = edges;
      }),

    setSelectedNodeId: (id) =>
      set((state) => {
        state.selectedNodeId = id;
      }),

    clearWorkflow: () =>
      set(() => initialState),

    getSelectedNode: () => {
      const { nodes, selectedNodeId } = get();
      return nodes.find((n) => n.id === selectedNodeId);
    },
  }))
);
