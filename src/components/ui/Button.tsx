import { ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "font-medium transition-colors border",
        {
          // Variants: minimal, clean design
          "bg-blue-600 hover:bg-blue-700 text-white border-blue-600":
            variant === "primary",
          "bg-white hover:bg-gray-50 text-gray-900 border-gray-300":
            variant === "secondary",
          "bg-red-50 hover:bg-red-100 text-red-700 border-red-200":
            variant === "danger",
          "text-gray-700 hover:text-gray-900 hover:bg-gray-50 border-transparent":
            variant === "ghost",
          // Sizes: standard padding
          "px-3 py-1.5 text-sm": size === "sm",
          "px-4 py-2 text-sm": size === "md",
          "px-5 py-3 text-base": size === "lg",
        },
        className,
      )}
      {...props}
    />
  );
}
