"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

interface CinematicButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: ReactNode;
}

export function CinematicButton({
  variant = "primary",
  className = "",
  children,
  type = "button",
  ...rest
}: CinematicButtonProps) {
  const base =
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50";

  const styles =
    variant === "primary"
      ? "border border-[#D6B36A]/75 bg-gradient-to-r from-[#D6B36A] via-[#E5C887] to-[#D6B36A] text-[#080810] shadow-[0_10px_30px_rgba(214,179,106,0.22)] hover:brightness-105 hover:shadow-[0_14px_36px_rgba(214,179,106,0.34)] active:scale-[0.99]"
      : "border border-[#D6B36A]/40 bg-[#10101C]/85 text-[#F5E6C8] hover:border-[#D6B36A]/75 hover:bg-[#18182A]";

  return (
    <button type={type} className={`${base} ${styles} ${className}`} {...rest}>
      {children}
    </button>
  );
}
