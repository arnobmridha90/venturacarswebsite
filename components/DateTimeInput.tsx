"use client";
import { useRef, type ReactNode } from "react";
import { fromLocalInput, toLocalInput } from "@/lib/dates";

/**
 * Invisible native date-and-time picker laid over a custom-looking field.
 * Tapping the field opens the phone's own picker (the old site used a MUI pop-up).
 */
export default function DateTimeInput({
  value,
  min,
  onChange,
  label,
  children,
  className = "",
}: {
  value: Date | null;
  min?: Date | null;
  onChange: (d: Date | null) => void;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div
      className={`relative ${className}`}
      onClick={() => {
        try {
          ref.current?.showPicker?.();
        } catch {
          ref.current?.focus();
        }
      }}
    >
      {children}
      <input
        ref={ref}
        type="datetime-local"
        aria-label={label}
        value={value ? toLocalInput(value) : ""}
        min={toLocalInput(min ?? new Date())}
        onChange={(e) => onChange(fromLocalInput(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        style={{ colorScheme: "dark" }}
      />
    </div>
  );
}
