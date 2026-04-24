import { StartNodeForm } from "./StartNodeForm";
import { TaskNodeForm } from "./TaskNodeForm";
import { ApprovalNodeForm } from "./ApprovalNodeForm";
import { AutomatedStepNodeForm } from "./AutomatedStepNodeForm";
import { EndNodeForm } from "./EndNodeForm";
import { useWorkflowStore } from "../../store/workflowStore";

export function NodeFormPanel() {
  const selectedNode = useWorkflowStore((s) => s.getSelectedNode());

  if (!selectedNode) return null;

  const nodeType = selectedNode.data.type;

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-gray-900 capitalize">
          {nodeType} Node
        </h2>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {nodeType === "start" && <StartNodeForm />}
        {nodeType === "task" && <TaskNodeForm />}
        {nodeType === "approval" && <ApprovalNodeForm />}
        {nodeType === "automatedStep" && <AutomatedStepNodeForm />}
        {nodeType === "end" && <EndNodeForm />}
      </div>
    </div>
  );
}
