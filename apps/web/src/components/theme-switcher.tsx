import { Moon, Sun, Monitor } from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import { useTheme } from "./theme-provider"

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex items-center gap-1 rounded-lg bg-muted p-1">
      <Button
        variant={theme === "light" ? "secondary" : "ghost"}
        size="icon"
        className="size-8"
        onClick={() => setTheme("light")}
        title="Light"
      >
        <Sun className="size-4" />
        <span className="sr-only">Light</span>
      </Button>
      <Button
        variant={theme === "dark" ? "secondary" : "ghost"}
        size="icon"
        className="size-8"
        onClick={() => setTheme("dark")}
        title="Dark"
      >
        <Moon className="size-4" />
        <span className="sr-only">Dark</span>
      </Button>
      <Button
        variant={theme === "system" ? "secondary" : "ghost"}
        size="icon"
        className="size-8"
        onClick={() => setTheme("system")}
        title="System"
      >
        <Monitor className="size-4" />
        <span className="sr-only">System</span>
      </Button>
    </div>
  )
}
