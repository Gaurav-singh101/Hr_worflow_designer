import { useCallback, useState } from "react";
import { Button } from "./components/ui/Button";
import { NodePalette } from "./components/canvas/NodePalette";
import { WorkflowCanvas } from "./components/canvas/WorkflowCanvas";
import { NodeFormPanel } from "./components/forms/NodeFormPanel";
import { SandboxPanel } from "./components/sandbox/SandboxPanel";
import { useWorkflowStore } from "./store/workflowStore";
import { useValidation } from "./hooks/useValidation";
import {
  CheckCircle,
  AlertCircle,
  Download,
  Upload,
  Trash2,
  Play,
} from "lucide-react";

function App() {
  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const setNodes = useWorkflowStore((s) => s.setNodes);
  const setEdges = useWorkflowStore((s) => s.setEdges);
  const clearWorkflow = useWorkflowStore((s) => s.clearWorkflow);
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);

  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [validationOpen, setValidationOpen] = useState(false);
  const validationErrors = useValidation(nodes, edges);

  const handleValidate = () => {
    setValidationOpen(true);
  };

  const handleExportJSON = () => {
    const data = { nodes, edges };
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `workflow-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event: any) => {
        try {
          const data = JSON.parse(event.target.result);
          setNodes(data.nodes || []);
          setEdges(data.edges || []);
        } catch (error) {
          alert("Failed to import JSON. Please check the file format.");
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }, [setNodes, setEdges]);

  const handleClear = () => {
    if (window.confirm("Clear all nodes and edges? This cannot be undone.")) {
      clearWorkflow();
      setValidationOpen(false);
    }
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <div className="h-14 bg-white border-b border-gray-200 flex items-center px-6 gap-4">
        <h1 className="text-lg font-semibold text-gray-900 flex-1">
          Workflow Designer
        </h1>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleValidate}
            className="flex items-center gap-2"
          >
            <CheckCircle size={16} />
            Validate
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setSandboxOpen(true)}
            className="flex items-center gap-2"
          >
            <Play size={16} />
            Test
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={handleExportJSON}
            className="flex items-center gap-2"
          >
            <Download size={16} />
            Export
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={handleImportJSON}
            className="flex items-center gap-2"
          >
            <Upload size={16} />
            Import
          </Button>

          <Button
            variant="danger"
            size="sm"
            onClick={handleClear}
            className="flex items-center gap-2"
          >
            <Trash2 size={16} />
            Clear
          </Button>
        </div>
      </div>

      {/* Validation Results */}
      {validationOpen && validationErrors.length > 0 && (
        <div className="bg-orange-50 border-b border-orange-200 px-6 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-orange-600" />
              <span className="text-sm font-medium text-orange-900">
                {validationErrors.length} issue
                {validationErrors.length !== 1 ? "s" : ""}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setValidationOpen(false)}
            >
              Dismiss
            </Button>
          </div>

          <div className="space-y-1">
            {validationErrors.map((error, i) => (
              <div key={i} className="text-sm text-orange-900">
                {error.message}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden">
        <NodePalette />
        <WorkflowCanvas />
        {selectedNodeId && <NodeFormPanel />}
      </div>

      {/* Sandbox Modal */}
      {sandboxOpen && <SandboxPanel onClose={() => setSandboxOpen(false)} />}
    </div>
  );
}

export default App;
