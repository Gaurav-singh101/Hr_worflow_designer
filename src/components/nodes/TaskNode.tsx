import { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { TaskNodeData } from "../../types/workflow";

export function TaskNode(props: NodeProps<TaskNodeData> & any) {
  const preview = (props.data as any).assignee
    ? `📌 ${(props.data as any).assignee}`
    : "📌 Unassigned";

  return (
    <BaseNode {...props} showSourceHandle={true} showTargetHandle={true}>
      <div className="text-xs text-slate-400 mt-1">{preview}</div>
    </BaseNode>
  );
}
