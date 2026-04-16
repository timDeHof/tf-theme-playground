import * as React from "react"
import { X } from "lucide-react"
import { cva } from "class-variance-authority"

import { cn } from "@workspace/ui/lib/utils"

// ============================================================
// Filter Chip / Tag - Pill-shaped interactive chips
// ============================================================

const filterChipVariants = cva(
  "inline-flex items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Active states - filled backgrounds
        "active-default": "bg-[#00BC7D] text-white",
        "active-light": "bg-[#00A56C] text-white",
        "active-dark": "bg-[#008A5A] text-white",
        // Inactive states - dark backgrounds (from Figma)
        "inactive-light": "bg-[#1E293B] text-[#94A3B8]",
        "inactive-dark": "bg-[#020617] text-[#F8FAFC]",
        // Ghost states - lighter backgrounds
        "ghost-light": "bg-[#F2F2F7] text-[#1C1C1E]",
        "ghost-medium": "bg-[#E5E5EA] text-[#1C1C1E]",
        // Outline variants
        "outline-light": "border border-[#C9CDD0] bg-white text-[#1C1C1E]",
        "outline-dark": "border border-[#48484A] bg-transparent text-[#F2F2F7]",
        // Legacy
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        ghost: "hover:bg-muted",
      },
      size: {
        default: "h-8 px-3.5 py-1.5 text-sm",
        sm: "h-6 px-2.5 py-1 text-xs",
        lg: "h-10 px-4 py-2 text-base",
      },
      removable: {
        true: "pr-2",
        false: "",
      },
    },
    defaultVariants: {
      variant: "inactive-dark",
      size: "default",
      removable: false,
    },
  }
)

const chipCloseVariants = cva(
  "rounded-full transition-colors hover:bg-white/20 focus:outline-none",
  {
    variants: {
      variant: {
        "inactive-light": "text-[#94A3B8] hover:text-[#F8FAFC]",
        "inactive-dark": "text-[#94A3B8] hover:text-[#F8FAFC]",
        "active-default": "text-white/80 hover:text-white",
        "active-light": "text-white/80 hover:text-white",
        "active-dark": "text-white/80 hover:text-white",
        "ghost-light": "text-[#636366] hover:text-[#1C1C1E]",
        "ghost-medium": "text-[#636366] hover:text-[#1C1C1E]",
        "outline-light": "text-[#636366] hover:text-[#1C1C1E]",
        "outline-dark": "text-[#98989D] hover:text-[#F2F2F7]",
        default: "text-current/70 hover:text-current",
        secondary: "text-current/70 hover:text-current",
        ghost: "text-current/70 hover:text-current",
      },
      size: {
        default: "size-4",
        sm: "size-3",
        lg: "size-5",
      },
    },
    defaultVariants: {
      variant: "inactive-dark",
      size: "default",
    },
  }
)

// FilterChipVariant type - simplified for common use cases
export type FilterChipVariant =
  | "default"
  | "secondary"
  | "ghost"
  | "outline"
  | "active-default"
  | "active-light"
  | "active-dark"
  | "inactive-light"
  | "inactive-dark"
  | "ghost-light"
  | "ghost-medium"
  | "outline-light"
  | "outline-dark"

export type FilterChipSize = "default" | "sm" | "lg"

export interface FilterChipProps extends React.HTMLAttributes<HTMLButtonElement> {
  variant?: FilterChipVariant
  size?: FilterChipSize
  /** Whether the chip is selected (active) */
  selected?: boolean
  /** Show a close/removable button */
  showClose?: boolean
  /** Callback when close button is clicked */
  onClose?: () => void
}

function FilterChip({
  className,
  variant = "inactive-dark",
  size = "default",
  selected = false,
  showClose = false,
  onClose,
  children,
  ...props
}: FilterChipProps) {
  // Determine effective variant based on selected state
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const variantConfig = filterChipVariants as any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const closeConfig = chipCloseVariants as any

  // Map outline to outline-light for cva compatibility
  const effectiveVariant =
    selected && variant === "outline" ? "outline-light" : variant

  return (
    <button
      className={cn(
        variantConfig({
          variant: effectiveVariant,
          size,
          removable: showClose,
        }),
        className
      )}
      {...props}
    >
      {children}
      {showClose && (
        <span
          className={cn(
            closeConfig({
              variant: effectiveVariant,
              size,
            })
          )}
          onClick={(e) => {
            e.stopPropagation()
            onClose?.()
          }}
        >
          <X className="size-full" />
        </span>
      )}
    </button>
  )
}

export { FilterChip, filterChipVariants }
