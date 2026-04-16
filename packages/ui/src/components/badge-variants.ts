import { cva } from "class-variance-authority"

export const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "text-destructive-foreground border-transparent bg-destructive hover:bg-destructive/80",
        outline: "text-foreground",
        brand: "border-transparent bg-primary-500 text-white",
        "brand-outline": "border-primary-500 text-primary-500",
        "brand-secondary": "border-transparent bg-lime-500 text-black",
        "brand-accent": "border-transparent bg-lime-400 text-black",
        success: "border-transparent bg-success-surface text-success-text",
        "success-outline": "border-success text-success",
        warning: "border-transparent bg-warning-surface text-warning-text",
        "warning-outline": "border-warning text-warning",
        error: "border-transparent bg-error-surface text-error-text",
        "error-outline": "border-error text-error",
        info: "border-transparent bg-info-surface text-info-text",
        "info-outline": "border-info text-info",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)
