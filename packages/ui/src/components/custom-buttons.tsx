import { Button, buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import { cva } from "class-variance-authority"
import { Loader2 } from "lucide-react"
import * as React from "react"

// ============================================================
// Loading Button - Button with built-in loading state
// ============================================================

const loadingButtonVariants = cva(buttonVariants(), {
  variants: {
    loading: {
      true: "pointer-events-none opacity-60",
    },
  },
})

type LoadingButtonVariant =
  | "default"
  | "primary"
  | "primary-solid"
  | "secondary-dark"
  | "secondary-medium"
  | "secondary-light"
  | "outline"
  | "ghost-light"
  | "ghost-medium"
  | "brand"
  | "brand-outline"
  | "brand-secondary"
  | "brand-ghost"
  | "accent"
  | "accent-outline"
  | "accent-ghost"
  | "secondary"
  | "ghost"
  | "destructive"
  | "link"

type LoadingButtonSize =
  | "default"
  | "xs"
  | "sm"
  | "lg"
  | "xl"
  | "icon"
  | "icon-xs"
  | "icon-sm"
  | "icon-lg"

interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean
  loadingText?: string
  variant?: LoadingButtonVariant
  size?: LoadingButtonSize
}

function LoadingButton({
  className,
  variant = "default",
  size = "default",
  loading = false,
  loadingText,
  children,
  disabled,
  ...props
}: LoadingButtonProps) {
  return (
    <Button
      className={cn(loadingButtonVariants({ loading, className }))}
      variant={variant}
      size={size}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {loading && loadingText ? loadingText : children}
    </Button>
  )
}

// ============================================================
// Icon Button - Square button optimized for icons
// ============================================================

const iconButtonVariants = cva(
  "inline-flex items-center justify-center transition-all focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // TF Primary - Green with shadow
        primary:
          "bg-[#00BC7D] text-white shadow-md hover:bg-[#00A56C] active:bg-[#008A5A]",
        // TF Secondary variants
        "secondary-medium":
          "bg-[#00A56C] text-white shadow-md hover:opacity-90 active:bg-[#008A5A]",
        "secondary-dark": "bg-[#008A5A] text-white shadow-md hover:opacity-90",
        // TF Ghost/Disabled - Gray
        "ghost-light": "bg-[#E5E5EA] text-[#8E8E93] hover:bg-[#C9CDD0]",
        "ghost-medium": "bg-[#C9CDD0] text-[#636366] hover:bg-[#AEAEB2]",
        // Legacy variants
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        destructive:
          "text-destructive-foreground bg-destructive hover:bg-destructive/90",
        brand: "bg-[#00BC7D] text-white shadow-md hover:opacity-90",
        "brand-secondary": "bg-[#00A56C] text-white shadow-md hover:opacity-90",
      },
      size: {
        // Default 48x48 as per Figma
        default: "size-[48px] rounded-[12px]",
        sm: "size-[40px] rounded-[10px]",
        lg: "size-[56px] rounded-[14px]",
        xl: "size-[64px] rounded-[16px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

type IconButtonVariant =
  | "primary"
  | "secondary-medium"
  | "secondary-dark"
  | "ghost-light"
  | "ghost-medium"
  | "default"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "brand"
  | "brand-secondary"

type IconButtonSize = "default" | "sm" | "lg" | "xl"

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant
  size?: IconButtonSize
  label: string // Required for accessibility
}

function IconButton({
  className,
  variant = "default",
  size = "default",
  label,
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      className={cn(iconButtonVariants({ variant, size }), className)}
      aria-label={label}
      {...props}
    >
      {children}
    </button>
  )
}

// ============================================================
// Social Buttons - Login with social providers
// ============================================================

const socialButtonVariants = cva(
  "inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      provider: {
        google:
          "border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
        github:
          "border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
        apple:
          "border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
        microsoft:
          "border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground",
      },
    },
    defaultVariants: {
      provider: "google",
    },
  }
)

type SocialProvider = "google" | "github" | "apple" | "microsoft"

interface SocialButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  provider: SocialProvider
  children?: React.ReactNode
}

function SocialButton({
  className,
  provider,
  ...props
}: SocialButtonProps) {
  const providerLogos: Record<SocialProvider, React.ReactNode> = {
    google: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" key="google">
        <path
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          fill="#4285F4"
        />
        <path
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          fill="#34A853"
        />
        <path
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          fill="#FBBC05"
        />
        <path
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          fill="#EA4335"
        />
      </svg>
    ),
    github: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
        key="github"
      >
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    apple: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
        key="apple"
      >
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    ),
    microsoft: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
        key="microsoft"
      >
        <path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z" />
      </svg>
    ),
  }

  return (
    <button
      className={cn(socialButtonVariants({ provider }), className)}
      {...props}
    >
      {providerLogos[provider]}
      <span>
        Continue with {provider.charAt(0).toUpperCase() + provider.slice(1)}
      </span>
    </button>
  )
}

// ============================================================
// Floating Action Button (FAB)
// ============================================================

const fabVariants = cva(
  "fixed rounded-full shadow-lg transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        brand:
          "bg-brand-primary text-brand-primary-foreground hover:opacity-90",
        destructive:
          "text-destructive-foreground bg-destructive hover:bg-destructive/90",
      },
      size: {
        default: "h-14 w-14",
        sm: "h-10 w-10",
        lg: "h-16 w-16",
      },
      position: {
        "bottom-right": "right-6 bottom-6",
        "bottom-left": "bottom-6 left-6",
        "bottom-center": "bottom-6 left-1/2 -translate-x-1/2",
        "top-right": "top-6 right-6",
        "top-left": "top-6 left-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      position: "bottom-right",
    },
  }
)

type FabVariant = "default" | "secondary" | "brand" | "destructive"
type FabSize = "default" | "sm" | "lg"
type FabPosition =
  | "bottom-right"
  | "bottom-left"
  | "bottom-center"
  | "top-right"
  | "top-left"

interface FloatingActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: FabVariant
  size?: FabSize
  position?: FabPosition
}

function FloatingActionButton({
  className,
  variant = "default",
  size = "default",
  position = "bottom-right",
  children,
  ...props
}: FloatingActionButtonProps) {
  return (
    <button
      className={cn(fabVariants({ variant, size, position }), className)}
      {...props}
    >
      {children}
    </button>
  )
}

// ============================================================
// Toggle Button - Button with on/off state styling
// ============================================================

const toggleButtonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        outline:
          "border-2 border-transparent bg-transparent hover:border-primary",
        brand:
          "border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-brand-primary-foreground",
      },
      state: {
        off: "opacity-70",
        on: "bg-primary text-primary-foreground",
      },
      size: {
        default: "h-9 px-4",
        sm: "h-8 px-3 text-xs",
        lg: "h-11 px-6",
      },
    },
    defaultVariants: {
      variant: "default",
      state: "off",
      size: "default",
    },
  }
)

type ToggleVariant = "default" | "outline" | "brand"
type ToggleSize = "default" | "sm" | "lg"

interface ToggleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ToggleVariant
  size?: ToggleSize
  pressed?: boolean
}

function ToggleButton({
  className,
  variant = "default",
  size = "default",
  pressed = false,
  children,
  ...props
}: ToggleButtonProps) {
  return (
    <button
      className={cn(
        toggleButtonVariants({ variant, state: pressed ? "on" : "off", size }),
        className
      )}
      aria-pressed={pressed}
      {...props}
    >
      {children}
    </button>
  )
}

export {
  FloatingActionButton, IconButton, LoadingButton, SocialButton, ToggleButton
}

