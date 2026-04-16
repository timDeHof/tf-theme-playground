import { useState, useEffect } from "react"
import {
  Bell,
  BellOff,
  CheckCircle2,
  AlertCircle,
  Info,
  AlertTriangle,
} from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { toast } from "@workspace/ui/hooks/use-toast"

interface NotificationBellProps {
  className?: string
}

export function NotificationBell({ className }: NotificationBellProps) {
  const [permission, setPermission] =
    useState<NotificationPermission>("default")
  const [unreadCount, setUnreadCount] = useState(3)
  const [showDropdown, setShowDropdown] = useState(false)

  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission)
    }
  }, [])

  const requestPermission = async () => {
    if (!("Notification" in window)) {
      toast({
        title: "Not supported",
        description: "This browser does not support push notifications",
        variant: "error",
      })
      return
    }

    const result = await Notification.requestPermission()
    setPermission(result)

    if (result === "granted") {
      toast({
        title: "Notifications enabled",
        description: "You will now receive push notifications",
        variant: "success",
      })
    }
  }

  const sendPushNotification = async (
    type: "success" | "error" | "warning" | "info" = "info"
  ) => {
    if (permission !== "granted") {
      toast({
        title: "Permission required",
        description: "Please enable notifications first",
        variant: "warning",
      })
      return
    }

    const titles = {
      success: "Success!",
      error: "Error",
      warning: "Warning",
      info: "Info",
    }

    const notifications = {
      success: "Your action completed successfully.",
      error: "Something went wrong. Please try again.",
      warning: "Heads up! Something needs your attention.",
      info: "You have a new notification.",
    }

    // Show in-app toast
    toast({
      title: titles[type],
      description: notifications[type],
      variant: type,
    })

    // Also trigger a push notification (if permitted)
    try {
      new Notification(titles[type], {
        body: notifications[type],
        icon: "/favicon.ico",
        badge: "/favicon.ico",
        tag: "demo-notification",
      })
    } catch {
      // Push notification failed, but in-app toast succeeded
    }

    setUnreadCount((prev) => prev + 1)
  }

  const clearNotifications = () => {
    setUnreadCount(0)
    setShowDropdown(false)
  }

  return (
    <div className={`relative ${className}`}>
      {/* Bell Button */}
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="relative rounded-full p-2 transition-colors hover:bg-muted"
      >
        {permission === "granted" ? (
          <Bell className="size-5" />
        ) : (
          <BellOff className="size-5 text-muted-foreground" />
        )}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-error text-xs font-medium text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute top-full right-0 z-50 mt-2 w-72 rounded-lg border bg-background p-4 shadow-lg">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold">Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={clearNotifications}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Permission Status */}
          <div className="mb-3 rounded-md bg-muted/50 p-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Status:</span>
              <span
                className={`font-medium ${
                  permission === "granted"
                    ? "text-success"
                    : permission === "denied"
                      ? "text-error"
                      : "text-warning"
                }`}
              >
                {permission === "granted"
                  ? "Enabled"
                  : permission === "denied"
                    ? "Denied"
                    : "Not set"}
              </span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-2">
            {permission !== "granted" && (
              <Button size="sm" variant="brand" onClick={requestPermission}>
                Enable Notifications
              </Button>
            )}
            <Button
              size="sm"
              variant="outline"
              onClick={() => sendPushNotification("info")}
            >
              <Info className="mr-1 size-3" />
              Test Info
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => sendPushNotification("success")}
            >
              <CheckCircle2 className="mr-1 size-3" />
              Test Success
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => sendPushNotification("warning")}
            >
              <AlertTriangle className="mr-1 size-3" />
              Test Warning
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => sendPushNotification("error")}
            >
              <AlertCircle className="mr-1 size-3" />
              Test Error
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

// Demo wrapper component
export function PushNotificationDemo() {
  const [permission, setPermission] =
    useState<NotificationPermission>("default")

  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission)
    }
  }, [])

  const requestPermission = async () => {
    if (!("Notification" in window)) {
      toast({
        title: "Not supported",
        description: "This browser does not support push notifications",
        variant: "error",
      })
      return
    }

    const result = await Notification.requestPermission()
    setPermission(result)

    if (result === "granted") {
      toast({
        title: "Notifications enabled!",
        description: "You will now receive push notifications",
        variant: "success",
      })

      // Send a welcome notification
      new Notification("Notifications Enabled", {
        body: "You will now receive push notifications from this app.",
        icon: "/favicon.ico",
      })
    } else {
      toast({
        title: "Permission denied",
        description: "You can enable notifications in your browser settings",
        variant: "warning",
      })
    }
  }

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="size-5 text-brand-primary" />
          Push Notifications
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Push notifications allow you to send notifications to users even when
          the app is not in focus. They require user permission to work.
        </p>

        {/* Current Permission Status */}
        <div className="rounded-lg border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Permission Status</p>
              <p className="text-xs text-muted-foreground">
                Current state of notification permission
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                permission === "granted"
                  ? "bg-success/10 text-success"
                  : permission === "denied"
                    ? "bg-error/10 text-error"
                    : "bg-warning/10 text-warning"
              }`}
            >
              {permission === "granted"
                ? "Granted"
                : permission === "denied"
                  ? "Denied"
                  : "Pending"}
            </span>
          </div>
        </div>

        {/* Request Permission Button */}
        {permission !== "granted" && (
          <Button
            variant="brand"
            className="w-full"
            onClick={requestPermission}
          >
            <Bell className="mr-2 size-4" />
            Request Permission
          </Button>
        )}

        {/* Notification Bell Demo */}
        {permission === "granted" && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Interactive Notification Bell</p>
            <div className="flex items-center gap-4">
              <NotificationBell />
              <span className="text-sm text-muted-foreground">
                Click the bell to test notifications
              </span>
            </div>
          </div>
        )}

        {/* How it works */}
        <div className="rounded-lg bg-muted/50 p-4">
          <p className="text-xs font-medium text-muted-foreground">
            How it works:
          </p>
          <ol className="mt-2 list-inside list-decimal space-y-1 text-xs text-muted-foreground">
            <li>User clicks "Request Permission"</li>
            <li>Browser shows native permission dialog</li>
            <li>Once granted, use Notification API to send</li>
            <li>For real apps, combine with Service Worker + Push API</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  )
}
