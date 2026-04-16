import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@workspace/ui/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all outline-none select-none focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:outline-none active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        // TF Primary - Gradient (filled, bold text)
        primary:
          "bg-gradient-to-r from-[#09D18D] to-[#2BF67C] text-[#1C1C1E] shadow-sm hover:opacity-90",
        // TF Primary solid
        "primary-solid": "bg-[#00BC7D] text-white shadow-sm hover:bg-[#00A56C]",
        // TF Secondary variations
        "secondary-dark": "bg-[#008A5A] text-white shadow-sm hover:opacity-90",
        "secondary-medium":
          "bg-[#00A56C] text-white shadow-sm hover:opacity-90",
        "secondary-light": "bg-[#00BC7D] text-white shadow-sm hover:opacity-90",
        // TF Outline - white bg with gray border
        outline: "border-[#C9CDD0] bg-white text-[#1C1C1E] hover:bg-[#F2F2F7]",
        // TF Ghost - light backgrounds
        "ghost-light": "bg-[#F2F2F7] text-[#1C1C1E] hover:bg-[#E5E5EA]",
        "ghost-medium": "bg-[#E5E5EA] text-[#1C1C1E] hover:bg-[#C9CDD0]",
        // Brand (legacy alias for primary)
        brand:
          "bg-gradient-to-r from-[#09D18D] to-[#2BF67C] text-[#1C1C1E] shadow-sm hover:opacity-90",
        "brand-outline":
          "border-[#C9CDD0] bg-white text-[#1C1C1E] hover:bg-[#F2F2F7]",
        "brand-secondary": "bg-lime-500 text-black hover:bg-lime-600",
        "brand-ghost": "hover:bg-primary-500/10 hover:text-primary-500",
        // Accent variants (lime)
        accent: "bg-lime-500 text-black hover:bg-lime-600",
        "accent-outline": "border-lime-500 text-lime-500 hover:bg-lime-500/10",
        "accent-ghost": "hover:bg-lime-500/10 hover:text-lime-600",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-[52px] rounded-[16px] px-6 py-3 text-base",
        xs: "h-8 rounded-lg px-3 text-xs",
        sm: "h-10 rounded-[12px] px-4 text-sm",
        lg: "h-14 rounded-[20px] px-8 text-lg",
        xl: "h-16 rounded-[24px] px-10 text-xl",
        icon: "size-[52px] rounded-[16px]",
        "icon-sm": "size-10 rounded-[12px]",
        "icon-lg": "size-14 rounded-[20px]",
        // Legacy aliases
        "icon-xs": "size-8 rounded-[10px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
