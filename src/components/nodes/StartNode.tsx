import { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { StartNodeData } from "../../types/workflow";

export function StartNode(props: NodeProps<StartNodeData> & any) {
  return (
    <BaseNode {...props} showSourceHandle={true} showTargetHandle={false} />
  );
}
