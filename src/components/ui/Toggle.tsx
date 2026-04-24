import clsx from "clsx";

interface ToggleProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Toggle({ label, className, ...props }: ToggleProps) {
  return (
    <label className="flex items-center cursor-pointer gap-2">
      <input
        type="checkbox"
        className={clsx(
          "w-4 h-4 rounded accent-blue-600 cursor-pointer",
          className,
        )}
        {...props}
      />
      {label && <span className="text-sm text-gray-700">{label}</span>}
    </label>
  );
}
