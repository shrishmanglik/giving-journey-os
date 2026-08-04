import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        primary: "bg-[var(--ink)] text-white hover:bg-[var(--ink-soft)]",
        accent: "bg-[var(--accent)] text-[#102b25] hover:bg-[var(--accent-strong)]",
        outline: "border border-[var(--line)] bg-white/70 text-[var(--ink)] hover:border-[var(--ink)]",
        ghost: "text-[var(--ink-soft)] hover:bg-black/5 hover:text-[var(--ink)]",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant }), className)} {...props} />;
}

export { buttonVariants };
