import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"
import { cva } from "class-variance-authority"

import { cn } from "@workspace/ui/lib/utils"

type TabsVariant = "default" | "brand" | "accent" | "outline" | "pills"
type TabsSize = "default" | "sm" | "lg"

const tabsListVariants = cva(
  "inline-flex items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",
  {
    variants: {
      variant: {
        default: "bg-muted",
        brand: "bg-primary-100 dark:bg-primary-900/30",
        accent: "bg-lime-100 dark:bg-lime-900/30",
        outline: "border border-input bg-transparent",
        pills: "gap-1 bg-transparent p-0",
      },
      size: {
        default: "",
        sm: "text-xs",
        lg: "text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const tabsTriggerVariants = cva(
  "inline-flex items-center justify-center rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
        brand:
          "hover:bg-primary-500/80 hover:text-white data-[state=active]:bg-primary-500 data-[state=active]:text-white data-[state=active]:shadow-sm",
        accent:
          "hover:bg-lime-500/80 hover:text-black data-[state=active]:bg-lime-500 data-[state=active]:text-black data-[state=active]:shadow-sm",
        outline:
          "border border-transparent data-[state=active]:border-input data-[state=active]:bg-background data-[state=active]:text-foreground",
        pills:
          "rounded-lg data-[state=active]:bg-muted data-[state=active]:text-foreground",
      },
      size: {
        default: "",
        sm: "px-2 py-1 text-xs",
        lg: "px-4 py-2 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const tabsContentVariants = cva(
  "mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
  {
    variants: {
      variant: {
        default: "",
        brand: "",
        accent: "",
        outline: "",
        pills: "",
      },
      size: {
        default: "",
        sm: "text-xs",
        lg: "text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

interface TabsProps extends React.ComponentPropsWithoutRef<
  typeof TabsPrimitive.Root
> {
  variant?: TabsVariant
  size?: TabsSize
}

interface TabsListProps extends React.ComponentPropsWithoutRef<
  typeof TabsPrimitive.List
> {
  variant?: TabsVariant
  size?: TabsSize
}

interface TabsTriggerProps extends React.ComponentPropsWithoutRef<
  typeof TabsPrimitive.Trigger
> {
  variant?: TabsVariant
  size?: TabsSize
}

interface TabsContentProps extends React.ComponentPropsWithoutRef<
  typeof TabsPrimitive.Content
> {
  variant?: TabsVariant
  size?: TabsSize
}

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ className, variant, size, ...props }, ref) => (
    <TabsPrimitive.Root ref={ref} className={className} {...props} />
  )
)
Tabs.displayName = "Tabs"

const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => (
    <TabsPrimitive.List
      ref={ref}
      className={cn(tabsListVariants({ variant, size }), className)}
      {...props}
    />
  )
)
TabsList.displayName = TabsPrimitive.List.displayName

const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(tabsTriggerVariants({ variant, size }), className)}
      {...props}
    />
  )
)
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => (
    <TabsPrimitive.Content
      ref={ref}
      className={cn(tabsContentVariants({ variant, size }), className)}
      {...props}
    />
  )
)
TabsContent.displayName = TabsPrimitive.Content.displayName

export { Tabs, TabsList, TabsTrigger, TabsContent }
