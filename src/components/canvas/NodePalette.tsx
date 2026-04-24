import { GitBranch, CheckSquare, CheckCircle, Zap, Square } from "lucide-react";

interface NodeType {
  type: "start" | "task" | "approval" | "automatedStep" | "end";
  label: string;
  description: string;
  icon: React.ReactNode;
}

const nodeTypes: NodeType[] = [
  {
    type: "start",
    label: "Start",
    description: "Workflow entry",
    icon: <GitBranch size={18} />,
  },
  {
    type: "task",
    label: "Task",
    description: "Assign work",
    icon: <CheckSquare size={18} />,
  },
  {
    type: "approval",
    label: "Approval",
    description: "Request approval",
    icon: <CheckCircle size={18} />,
  },
  {
    type: "automatedStep",
    label: "Automation",
    description: "Auto action",
    icon: <Zap size={18} />,
  },
  {
    type: "end",
    label: "End",
    description: "Terminate",
    icon: <Square size={18} />,
  },
];

export function NodePalette() {
  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    type: string,
  ) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("application/nodeType", type);
  };

  return (
    <div className="w-60 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-sm font-semibold text-gray-900">Node Types</h2>
      </div>

      {/* Node list */}
      <div className="flex-1 p-2 space-y-1">
        {nodeTypes.map((node) => (
          <div
            key={node.type}
            draggable
            onDragStart={(e) => handleDragStart(e, node.type)}
            className="p-2.5 cursor-move hover:bg-gray-50 rounded-md border border-transparent hover:border-gray-200 transition-colors group"
          >
            <div className="flex items-start gap-2.5">
              <div className="text-gray-500 group-hover:text-gray-700 mt-0.5">
                {node.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900">
                  {node.label}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {node.description}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
