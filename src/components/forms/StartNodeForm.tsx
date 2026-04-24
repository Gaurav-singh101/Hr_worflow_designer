import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { KeyValueEditor } from "../ui/KeyValueEditor";
import { useWorkflowStore } from "../../store/workflowStore";
import { StartNodeData } from "../../types/workflow";
import { X } from "lucide-react";

export function StartNodeForm() {
  const selectedNode = useWorkflowStore((s) => s.getSelectedNode());
  const updateNode = useWorkflowStore((s) => s.updateNode);
  const setSelectedNodeId = useWorkflowStore((s) => s.setSelectedNodeId);

  if (!selectedNode || selectedNode.data.type !== "start") return null;

  const data = selectedNode.data as StartNodeData;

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
            placeholder="Workflow title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            Metadata
          </label>
          <KeyValueEditor
            pairs={data.metadata}
            onChange={(metadata) => updateNode(selectedNode.id, { metadata })}
          />
        </div>
      </div>
    </div>
  );
}
