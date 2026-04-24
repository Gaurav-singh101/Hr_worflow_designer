import clsx from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={clsx(
        "w-full px-3 py-2 rounded bg-white text-gray-900 border border-gray-300",
        "focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500",
        "placeholder-gray-400",
        className,
      )}
      {...props}
    />
  );
}
