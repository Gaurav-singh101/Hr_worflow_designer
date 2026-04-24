import { useEffect, useState } from "react";
import { Button } from "../ui/Button";
import { useWorkflowStore } from "../../store/workflowStore";
import { simulateWorkflow } from "../../api/apiClient";
import { SimulateResult } from "../../api/types";
import { ExecutionLog } from "./ExecutionLog";
import { X, Loader, AlertCircle } from "lucide-react";

interface SandboxPanelProps {
  onClose: () => void;
}

export function SandboxPanel({ onClose }: SandboxPanelProps) {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimulateResult | null>(null);

  const handleRunSimulation = async () => {
    setLoading(true);
    setResult(null);

    try {
      const simulationResult = await simulateWorkflow({ nodes, edges });
      setResult(simulationResult);
    } catch (error) {
      setResult({
        success: false,
        steps: [],
        errors: ["Failed to run simulation. Please try again."],
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col border border-gray-200">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Workflow Simulation
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X size={18} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Summary */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-gray-900">Summary</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 border border-gray-200 rounded p-3">
                <div className="text-xs text-gray-600 mb-1">Nodes</div>
                <div className="text-2xl font-semibold text-gray-900">
                  {nodes.length}
                </div>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded p-3">
                <div className="text-xs text-gray-600 mb-1">Connections</div>
                <div className="text-2xl font-semibold text-gray-900">
                  {edges.length}
                </div>
              </div>
            </div>
          </div>

          {/* Errors */}
          {result && result.errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded p-4 space-y-2">
              <div className="flex items-center gap-2">
                <AlertCircle size={16} className="text-red-600" />
                <h4 className="font-medium text-red-900">Errors</h4>
              </div>
              <ul className="space-y-1">
                {result.errors.map((error, i) => (
                  <li key={i} className="text-sm text-red-800">
                    • {error}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Execution Log */}
          {result && result.steps.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-gray-900">
                Execution Log
              </h3>
              <ExecutionLog steps={result.steps} />
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-12 gap-3">
              <Loader size={28} className="text-blue-600 animate-spin" />
              <p className="text-sm text-gray-600">Simulating...</p>
            </div>
          )}

          {/* No result yet */}
          {!result && !loading && (
            <div className="text-center py-8 text-gray-500 text-sm">
              Click "Run Simulation" to test your workflow
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 p-5 border-t border-gray-200 bg-gray-50">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button
            variant="primary"
            onClick={handleRunSimulation}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader size={14} className="mr-2 animate-spin" />
                Running...
              </>
            ) : (
              "Run Simulation"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
