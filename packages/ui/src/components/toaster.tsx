import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ theme, ...props }: ToasterProps) => {
  return (
    <Sonner
      theme={theme}
      toastOptions={{
        style: {
          // Base toast style using CSS variables
          background: "var(--popover)",
          color: "var(--foreground)",
          border: "1px solid var(--border)",
        },
        classNames: {
          // Base toast - inherit from style
          toast: "group toast rounded-lg shadow-lg gap-2 p-3",
          title: "font-semibold text-sm",
          description: "text-sm text-muted-foreground",
          actionButton:
            "bg-primary text-primary-foreground rounded-md px-3 py-1.5 text-sm font-medium",
          cancelButton:
            "bg-muted text-muted-foreground rounded-md px-3 py-1.5 text-sm font-medium",
          closeButton:
            "absolute right-1 top-1 opacity-0 group-hover:opacity-100 rounded-md p-1 text-muted-foreground hover:text-foreground",
          loader: "animate-spin",

          // Success - green semantic colors with !important
          success: `
            !bg-[var(--success-surface)] 
            !text-[var(--success-text)] 
            border-l-4 border-l-[var(--success)] !important
          `
            .trim()
            .replace(/\s+/g, " "),
          // Error - red semantic colors with !important
          error: `
            !bg-[var(--error-surface)] 
            !text-[var(--error-text)] 
            border-l-4 border-l-[var(--error)] !important
          `
            .trim()
            .replace(/\s+/g, " "),
          // Warning - amber semantic colors with !important
          warning: `
            !bg-[var(--warning-surface)] 
            !text-[var(--warning-text)] 
            border-l-4 border-l-[var(--warning)] !important
          `
            .trim()
            .replace(/\s+/g, " "),
          // Info - blue semantic colors with !important
          info: `
            !bg-[var(--info-surface)] 
            !text-[var(--info-text)] 
            border-l-4 border-l-[var(--info)] !important
          `
            .trim()
            .replace(/\s+/g, " "),
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
