import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { useWorkflowStore } from "../../store/workflowStore";
import { AutomatedStepNodeData } from "../../types/workflow";
import { X, Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { fetchAutomations } from "../../api/apiClient";
import { AutomationAction } from "../../api/types";

export function AutomatedStepNodeForm() {
  const selectedNode = useWorkflowStore((s) => s.getSelectedNode());
  const updateNode = useWorkflowStore((s) => s.updateNode);
  const setSelectedNodeId = useWorkflowStore((s) => s.setSelectedNodeId);
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(false);

  if (!selectedNode || selectedNode.data.type !== "automatedStep") return null;

  const data = selectedNode.data as AutomatedStepNodeData;

  useEffect(() => {
    setLoading(true);
    fetchAutomations()
      .then(setAutomations)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const selectedAction = automations.find((a) => a.id === data.actionId);

  const handleActionChange = (actionId: string) => {
    updateNode(selectedNode.id, {
      actionId,
      actionParams: {},
    });
  };

  const handleParamChange = (paramName: string, value: string) => {
    updateNode(selectedNode.id, {
      actionParams: {
        ...data.actionParams,
        [paramName]: value,
      },
    });
  };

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
            placeholder="Automation title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            Action Type
          </label>
          {loading ? (
            <div className="flex items-center gap-2 text-gray-600 py-2">
              <Loader size={14} className="animate-spin" />
              <span className="text-sm">Loading...</span>
            </div>
          ) : (
            <Select
              value={data.actionId}
              onChange={(e) => handleActionChange(e.target.value)}
              options={[
                { value: "", label: "Select an action" },
                ...automations.map((a) => ({
                  value: a.id,
                  label: a.label,
                })),
              ]}
            />
          )}
        </div>

        {selectedAction && selectedAction.params.length > 0 && (
          <div className="space-y-3 pt-2">
            <label className="block text-sm font-medium text-gray-900">
              Parameters
            </label>
            {selectedAction.params.map((param) => (
              <div key={param}>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  {param.charAt(0).toUpperCase() + param.slice(1)}
                </label>
                <Input
                  value={data.actionParams[param] || ""}
                  onChange={(e) => handleParamChange(param, e.target.value)}
                  placeholder={`Enter ${param}`}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
