import { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { ApprovalNodeData } from "../../types/workflow";

export function ApprovalNode(props: NodeProps<ApprovalNodeData> & any) {
  const preview = `👤 ${(props.data as any).approverRole}`;

  return (
    <BaseNode {...props} showSourceHandle={true} showTargetHandle={true}>
      <div className="text-xs text-slate-400 mt-1">{preview}</div>
    </BaseNode>
  );
}
