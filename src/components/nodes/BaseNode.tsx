import { Handle, Position, NodeProps } from "@xyflow/react";
import { WorkflowNodeData } from "../../types/workflow";
import { Badge } from "../ui/Badge";
import { Play, CheckSquare, Zap, CheckCircle, Square } from "lucide-react";

interface BaseNodeProps extends NodeProps<WorkflowNodeData> {
  children?: React.ReactNode;
  showSourceHandle?: boolean;
  showTargetHandle?: boolean;
}

function getNodeIcon(type: string) {
  const icons: Record<string, React.ReactNode> = {
    start: <Play size={14} />,
    task: <CheckSquare size={14} />,
    approval: <CheckCircle size={14} />,
    automatedStep: <Zap size={14} />,
    end: <Square size={14} />,
  };
  return icons[type] || null;
}

function getNodeColor(type: string): string {
  const colors: Record<string, string> = {
    start: "green",
    task: "blue",
    approval: "orange",
    automatedStep: "purple",
    end: "red",
  };
  return colors[type] || "gray";
}

function getColorClasses(color: string): string {
  const colorMap: Record<string, string> = {
    green: "border-l-green-500 hover:border-green-300",
    blue: "border-l-blue-500 hover:border-blue-300",
    orange: "border-l-orange-500 hover:border-orange-300",
    purple: "border-l-purple-500 hover:border-purple-300",
    red: "border-l-red-500 hover:border-red-300",
    gray: "border-l-gray-500 hover:border-gray-300",
  };
  return colorMap[color] || colorMap.gray;
}

export function BaseNode(props: BaseNodeProps & any) {
  const {
    id,
    data,
    selected,
    showSourceHandle = true,
    showTargetHandle = true,
    children,
  } = props;
  const nodeColor = getNodeColor((data as any).type);
  const colorClasses = getColorClasses(nodeColor);

  return (
    <div
      className={`
        w-48 bg-white border border-gray-300 rounded-md
        shadow-sm hover:shadow-md transition-shadow
        border-l-4 ${colorClasses}
        ${selected ? "ring-2 ring-blue-500 ring-offset-2" : ""}
      `}
    >
      {showTargetHandle && <Handle type="target" position={Position.Top} />}

      <div className="p-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="gray">{(data as any).type}</Badge>
          <div className="text-gray-400 flex-shrink-0">
            {getNodeIcon((data as any).type)}
          </div>
        </div>

        <div className="text-sm font-medium text-gray-900 truncate">
          {(data as any).label}
        </div>

        {children}
      </div>

      {showSourceHandle && <Handle type="source" position={Position.Bottom} />}
    </div>
  );
}
