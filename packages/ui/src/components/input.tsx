import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@workspace/ui/lib/utils"

const inputVariants = cva(
  "flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-input focus-visible:ring-ring",
        brand:
          "border-primary-500 focus-visible:border-primary-500 focus-visible:ring-primary-500",
        accent:
          "border-lime-400 focus-visible:border-lime-400 focus-visible:ring-lime-400",
        error:
          "border-error focus-visible:border-error focus-visible:ring-error",
        success:
          "border-success focus-visible:border-success focus-visible:ring-success",
        ghost:
          "border-transparent focus-visible:border-transparent focus-visible:ring-0",
      },
      size: {
        default: "h-9 px-3 py-1",
        sm: "h-8 px-2.5 text-xs",
        lg: "h-10 px-4 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type InputVariant =
  | "default"
  | "brand"
  | "accent"
  | "error"
  | "success"
  | "ghost"
type InputSize = "default" | "sm" | "lg"

interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  variant?: InputVariant
  size?: InputSize
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, variant = "default", size = "default", type, ...props },
    ref
  ) => {
    return (
      <input
        type={type}
        className={cn(inputVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input, inputVariants }
