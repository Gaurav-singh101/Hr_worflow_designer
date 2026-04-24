import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Toggle } from "../ui/Toggle";
import { useWorkflowStore } from "../../store/workflowStore";
import { EndNodeData } from "../../types/workflow";
import { X } from "lucide-react";

export function EndNodeForm() {
  const selectedNode = useWorkflowStore((s) => s.getSelectedNode());
  const updateNode = useWorkflowStore((s) => s.updateNode);
  const setSelectedNodeId = useWorkflowStore((s) => s.setSelectedNodeId);

  if (!selectedNode || selectedNode.data.type !== "end") return null;

  const data = selectedNode.data as EndNodeData;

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
            Completion Message
          </label>
          <textarea
            value={data.endMessage}
            onChange={(e) =>
              updateNode(selectedNode.id, { endMessage: e.target.value })
            }
            className="w-full px-3 py-2 rounded bg-white text-gray-900 border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-gray-400 min-h-20 resize-none text-sm"
            placeholder="Workflow completion message..."
          />
        </div>

        <div>
          <Toggle
            label="Include summary"
            checked={data.showSummary}
            onChange={(e) =>
              updateNode(selectedNode.id, { showSummary: e.target.checked })
            }
          />
        </div>
      </div>
    </div>
  );
}
