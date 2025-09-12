import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "./utils.js";

function Input({ className, type = "text", label, ...props }) {
  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <div className="relative w-full">
      {/* Input Field */}
      <motion.input
        type={type}
        data-slot="input"
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => setIsFocused(e.target.value !== "" ? true : false)}
        initial={false}
        animate={{
          boxShadow: isFocused
            ? "0 0 12px rgba(99, 102, 241, 0.5)"
            : "0 1px 3px rgba(0,0,0,0.1)",
        }}
        transition={{ duration: 0.25 }}
        className={cn(
          "peer flex h-12 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-gray-900/60 backdrop-blur-md px-3 pt-5 pb-1 text-sm text-gray-900 dark:text-gray-100 placeholder-transparent outline-none transition-all",
          "focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/50",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        placeholder={label || " "}
        {...props}
      />

      {/* Floating Label */}
      {label && (
        <label
          className={cn(
            "absolute left-3 top-3 text-gray-500 dark:text-gray-400 text-sm transition-all pointer-events-none",
            "peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-sm",
            "peer-focus:top-1 peer-focus:text-xs peer-focus:text-indigo-500"
          )}
        >
          {label}
        </label>
      )}
    </div>
  );
}

export { Input };
