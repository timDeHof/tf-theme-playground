import * as React from "react"
import { toast as sonnerToast } from "sonner"

type ToastActionElement = React.ReactElement<{
  altText: string
  onClick: () => void
}>

export type Toast = {
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
  variant?: "default" | "success" | "error" | "warning" | "info"
}

type ToastProps = Toast

export type ToastContextType = {
  toast: (props: ToastProps) => void
  dismiss: (id: string) => void
}

const toast = ({ variant = "default", ...props }: ToastProps) => {
  // Map our variant to sonner types
  const sonnerVariant =
    variant === "success"
      ? "success"
      : variant === "error"
        ? "error"
        : variant === "warning"
          ? "warning"
          : variant === "info"
            ? "info"
            : undefined

  // Call sonner toast
  sonnerToast(props.title as string, {
    description: props.description as string,
    ...(sonnerVariant && { type: sonnerVariant }),
    action: props.action
      ? {
          label: props.action.props.altText,
          onClick: () => props.action?.props.onClick(),
        }
      : undefined,
  })
}

// Extended toast functions for each type
const useToast = () => {
  return {
    toast,
    dismiss: (id: string) => {
      sonnerToast.dismiss(id)
    },
    toasts: [],
  }
}

export { toast, useToast }
