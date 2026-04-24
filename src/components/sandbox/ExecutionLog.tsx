import { SimulationStep } from "../../api/types";
import { Badge } from "../ui/Badge";
import { CheckCircle, AlertCircle, XCircle } from "lucide-react";
import clsx from "clsx";

interface ExecutionLogProps {
  steps: SimulationStep[];
}

export function ExecutionLog({ steps }: ExecutionLogProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle size={16} className="text-green-600" />;
      case "skipped":
        return <AlertCircle size={16} className="text-gray-500" />;
      case "error":
        return <XCircle size={16} className="text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-2">
      {steps.map((step, index) => (
        <div
          key={index}
          className={clsx("p-3 rounded border-l-4", {
            "border-l-green-500 bg-green-50": step.status === "success",
            "border-l-gray-400 bg-gray-50": step.status === "skipped",
            "border-l-red-500 bg-red-50": step.status === "error",
          })}
        >
          <div className="flex items-start gap-2">
            <div className="mt-0.5 flex-shrink-0">
              {getStatusIcon(step.status)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-gray-600">
                  Step {index + 1}
                </span>
                <Badge
                  variant={
                    step.status === "success"
                      ? "success"
                      : step.status === "error"
                        ? "error"
                        : "warning"
                  }
                >
                  {step.status}
                </Badge>
              </div>

              <div className="text-sm font-medium text-gray-900">
                {step.nodeLabel}
              </div>

              <div className="text-xs text-gray-600 mt-1">{step.message}</div>

              <div className="text-xs text-gray-500 mt-1">
                {new Date(step.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
