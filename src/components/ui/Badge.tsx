import clsx from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "error" | "info" | "gray";
}

export function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={clsx("px-2 py-1 rounded text-xs font-medium", {
        "bg-gray-200 text-gray-800": variant === "default",
        "bg-green-100 text-green-800": variant === "success",
        "bg-orange-100 text-orange-800": variant === "warning",
        "bg-red-100 text-red-800": variant === "error",
        "bg-blue-100 text-blue-800": variant === "info",
        "bg-gray-100 text-gray-700": variant === "gray",
      })}
    >
      {children}
    </span>
  );
}
