import { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { EndNodeData } from "../../types/workflow";

export function EndNode(props: NodeProps<EndNodeData> & any) {
  return (
    <BaseNode {...props} showSourceHandle={false} showTargetHandle={true} />
  );
}
