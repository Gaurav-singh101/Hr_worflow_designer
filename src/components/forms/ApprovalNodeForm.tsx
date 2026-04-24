import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { useWorkflowStore } from "../../store/workflowStore";
import { ApprovalNodeData } from "../../types/workflow";
import { X } from "lucide-react";

export function ApprovalNodeForm() {
  const selectedNode = useWorkflowStore((s) => s.getSelectedNode());
  const updateNode = useWorkflowStore((s) => s.updateNode);
  const setSelectedNodeId = useWorkflowStore((s) => s.setSelectedNodeId);

  if (!selectedNode || selectedNode.data.type !== "approval") return null;

  const data = selectedNode.data as ApprovalNodeData;

  const roleOptions = [
    { value: "Manager", label: "Manager" },
    { value: "HRBP", label: "HRBP" },
    { value: "Director", label: "Director" },
    { value: "VP", label: "VP" },
    { value: "CEO", label: "CEO" },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900">Properties</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSelectedNodeId(null)}
        >
          <X size={16} />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            Title
          </label>
          <Input
            value={data.label}
            onChange={(e) =>
              updateNode(selectedNode.id, { label: e.target.value })
            }
            placeholder="Approval title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            Approver Role
          </label>
          <Select
            value={data.approverRole}
            onChange={(e) =>
              updateNode(selectedNode.id, { approverRole: e.target.value })
            }
            options={roleOptions}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            Auto-approve threshold
          </label>
          <Input
            type="number"
            min="0"
            max="100"
            value={data.autoApproveThreshold}
            onChange={(e) =>
              updateNode(selectedNode.id, {
                autoApproveThreshold: parseInt(e.target.value, 10),
              })
            }
            placeholder="Score (0-100)"
          />
        </div>
      </div>
    </div>
  );
}
