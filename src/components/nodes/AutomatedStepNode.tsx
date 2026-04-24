import { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { AutomatedStepNodeData } from "../../types/workflow";

export function AutomatedStepNode(
  props: NodeProps<AutomatedStepNodeData> & any,
) {
  const preview = (props.data as any).actionId
    ? `⚙️ ${(props.data as any).actionId}`
    : "⚙️ No action";

  return (
    <BaseNode {...props} showSourceHandle={true} showTargetHandle={true}>
      <div className="text-xs text-slate-400 mt-1">{preview}</div>
    </BaseNode>
  );
}
