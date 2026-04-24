import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { KeyValueEditor } from "../ui/KeyValueEditor";
import { useWorkflowStore } from "../../store/workflowStore";
import { TaskNodeData } from "../../types/workflow";
import { X } from "lucide-react";

export function TaskNodeForm() {
  const selectedNode = useWorkflowStore((s) => s.getSelectedNode());
  const updateNode = useWorkflowStore((s) => s.updateNode);
  const setSelectedNodeId = useWorkflowStore((s) => s.setSelectedNodeId);

  if (!selectedNode || selectedNode.data.type !== "task") return null;

  const data = selectedNode.data as TaskNodeData;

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
            placeholder="Task title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            Description
          </label>
          <textarea
            value={data.description}
            onChange={(e) =>
              updateNode(selectedNode.id, { description: e.target.value })
            }
            className="w-full px-3 py-2 rounded bg-white text-gray-900 border border-gray-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-gray-400 min-h-20 resize-none text-sm"
            placeholder="Task description..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            Assignee
          </label>
          <Input
            value={data.assignee}
            onChange={(e) =>
              updateNode(selectedNode.id, { assignee: e.target.value })
            }
            placeholder="john@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            Due Date
          </label>
          <Input
            type="date"
            value={data.dueDate}
            onChange={(e) =>
              updateNode(selectedNode.id, { dueDate: e.target.value })
            }
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            Custom Fields
          </label>
          <KeyValueEditor
            pairs={data.customFields}
            onChange={(customFields) =>
              updateNode(selectedNode.id, { customFields })
            }
          />
        </div>
      </div>
    </div>
  );
}
