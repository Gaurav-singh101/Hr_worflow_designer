import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  Connection,
  useNodesState,
  useEdgesState,
  addEdge,
} from "@xyflow/react";
import { useCallback, useEffect } from "react";
import "@xyflow/react/dist/style.css";

import { useWorkflowStore } from "../../store/workflowStore";
import { WorkflowNodeData } from "../../types/workflow";
import { v4 as uuidv4 } from "uuid";

import { StartNode } from "../nodes/StartNode";
import { TaskNode } from "../nodes/TaskNode";
import { ApprovalNode } from "../nodes/ApprovalNode";
import { AutomatedStepNode } from "../nodes/AutomatedStepNode";
import { EndNode } from "../nodes/EndNode";

const nodeTypes = {
  start: StartNode as any,
  task: TaskNode as any,
  approval: ApprovalNode as any,
  automatedStep: AutomatedStepNode as any,
  end: EndNode as any,
};

export function WorkflowCanvas() {
  const storeNodes = useWorkflowStore((s) => s.nodes);
  const storeEdges = useWorkflowStore((s) => s.edges);
  const setStoreNodes = useWorkflowStore((s) => s.setNodes);
  const setStoreEdges = useWorkflowStore((s) => s.setEdges);
  const setSelectedNodeId = useWorkflowStore((s) => s.setSelectedNodeId);
  const removeNode = useWorkflowStore((s) => s.removeNode);

  const [nodes, setNodes, onNodesChange] = useNodesState(storeNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(storeEdges);

  // Sync React Flow state to store
  useEffect(() => {
    setStoreNodes(nodes);
  }, [nodes, setStoreNodes]);

  useEffect(() => {
    setStoreEdges(edges);
  }, [edges, setStoreEdges]);

  // Sync store to React Flow state when store updates
  useEffect(() => {
    setNodes(storeNodes);
  }, [storeNodes, setNodes]);

  useEffect(() => {
    setEdges(storeEdges);
  }, [storeEdges, setEdges]);

  const onConnect = useCallback(
    (connection: Connection) => {
      // Validate connection
      const sourceNode = nodes.find((n) => n.id === connection.source);
      const targetNode = nodes.find((n) => n.id === connection.target);

      if (
        sourceNode?.data.type === "end" ||
        targetNode?.data.type === "start"
      ) {
        return; // Invalid connection
      }

      const newEdge = addEdge({ ...connection, animated: true }, edges);
      setEdges(newEdge);
    },
    [nodes, edges, setEdges],
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node<WorkflowNodeData>) => {
      setSelectedNodeId(node.id);
    },
    [setSelectedNodeId],
  );

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  const onNodesDelete = useCallback(
    (nodesToDelete: Node<WorkflowNodeData>[]) => {
      nodesToDelete.forEach((node) => removeNode(node.id));
    },
    [removeNode],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();

      const nodeType = e.dataTransfer.getData("application/nodeType") as
        | "start"
        | "task"
        | "approval"
        | "automatedStep"
        | "end"
        | "";

      if (!nodeType) return;

      // Get the canvas container bounds
      const canvasContainer = e.currentTarget;
      const bounds = canvasContainer.getBoundingClientRect();

      // Calculate position relative to canvas
      const x = e.clientX - bounds.left;
      const y = e.clientY - bounds.top;

      const defaultData: Record<string, WorkflowNodeData> = {
        start: {
          type: "start",
          label: "Start",
          metadata: [],
        },
        task: {
          type: "task",
          label: "New Task",
          description: "",
          assignee: "",
          dueDate: "",
          customFields: [],
        },
        approval: {
          type: "approval",
          label: "Approval",
          approverRole: "Manager",
          autoApproveThreshold: 80,
        },
        automatedStep: {
          type: "automatedStep",
          label: "Automated Step",
          actionId: "",
          actionParams: {},
        },
        end: {
          type: "end",
          label: "End",
          endMessage: "Workflow complete",
          showSummary: false,
        },
      };

      const newNode: Node<WorkflowNodeData> = {
        id: `${nodeType}-${uuidv4()}`,
        type: nodeType,
        position: { x, y },
        data: defaultData[nodeType],
      };

      setNodes([...nodes, newNode]);
    },
    [nodes, setNodes],
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  return (
    <div
      className="flex-1 relative bg-white"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      {nodes.length === 0 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              Drag node types from the left panel to begin
            </p>
          </div>
        </div>
      )}

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onNodesDelete={onNodesDelete}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background color="#d1d5db" gap={16} />
        <Controls />
        <MiniMap
          position="bottom-right"
          bgColor="#ffffff"
          maskColor="rgba(59, 130, 246, 0.1)"
        />
      </ReactFlow>
    </div>
  );
}
