import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  FloatingActionButton,
  IconButton,
  LoadingButton,
  SocialButton,
  ToggleButton,
} from "@workspace/ui/components/custom-buttons"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@workspace/ui/components/drawer"
import { FilterChip } from "@workspace/ui/components/filter-chip"
import { Input } from "@workspace/ui/components/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@workspace/ui/components/sheet"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs"
import { Toaster } from "@workspace/ui/components/toaster"
import { toast } from "@workspace/ui/hooks/use-toast"
import { PushNotificationDemo } from "@workspace/ui/components/push-notifications"
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Heart,
  Info,
  Plus,
  Settings,
  Shield,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react"
import { useState } from "react"
import { ThemeSwitcher } from "./components/theme-switcher"

const filters = [
  { id: "1", label: "React" },
  { id: "2", label: "TypeScript" },
  { id: "3", label: "UI/UX" },
  { id: "4", label: "Backend" },
  { id: "5", label: "DevOps" },
]

export function App() {
  const [togglePressed, setTogglePressed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState<string[]>(["1"])
  return (
    <div className="min-h-svh bg-background p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Theme Playground
            </h1>
            <p className="mt-1 text-muted-foreground">
              A demo showcasing brand themes, cva variants, and PWA support
            </p>
          </div>
          <ThemeSwitcher />
        </header>

        {/* Quick Stats */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card variant="brand" padding="default">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-brand-primary">
                Total Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12,847</div>
              <p className="mt-1 text-xs text-muted-foreground">
                +18% from last month
              </p>
            </CardContent>
          </Card>
          <Card variant="brand-secondary" padding="default">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-brand-secondary">
                Active Sessions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">847</div>
              <p className="mt-1 text-xs text-muted-foreground">
                +5% from last hour
              </p>
            </CardContent>
          </Card>
          <Card variant="brand-accent" padding="default">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-brand-accent">
                Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">$42,890</div>
              <p className="mt-1 text-xs text-muted-foreground">
                +12% from last month
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Button Variants Showcase */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Button Variants (cva)</h2>
            <Badge variant="brand">cva powered</Badge>
          </div>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Standard
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="default">Default</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="link">Link</Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Brand
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button variant="brand">Brand Primary</Button>
                    <Button variant="brand-outline">Brand Outline</Button>
                    <Button variant="brand-secondary">Brand Secondary</Button>
                    <Button variant="brand-ghost">Brand Ghost</Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Sizes
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button variant="brand" size="xs">
                      Extra Small
                    </Button>
                    <Button variant="brand" size="sm">
                      Small
                    </Button>
                    <Button variant="brand" size="default">
                      Default
                    </Button>
                    <Button variant="brand" size="lg">
                      Large
                    </Button>
                    <Button variant="brand" size="icon">
                      <Zap className="size-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Loading Button Showcase */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Loading Button</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap items-center gap-4">
                <LoadingButton
                  variant="brand"
                  loading={loading}
                  onClick={() => {
                    setLoading(true)
                    setTimeout(() => setLoading(false), 2000)
                  }}
                >
                  Click to Load
                </LoadingButton>
                <LoadingButton
                  variant="brand"
                  loading={loading}
                  loadingText="Saving..."
                  onClick={() => {
                    setLoading(true)
                    setTimeout(() => setLoading(false), 2000)
                  }}
                >
                  Save Changes
                </LoadingButton>
                <LoadingButton variant="outline" loading disabled>
                  Disabled Loading
                </LoadingButton>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Icon Button Showcase */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Icon Button</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Sizes
                  </p>
                  <div className="flex items-center gap-2">
                    <IconButton variant="brand" size="sm" label="Small action">
                      <Plus className="size-4" />
                    </IconButton>
                    <IconButton
                      variant="brand"
                      size="default"
                      label="Default action"
                    >
                      <Plus className="size-4" />
                    </IconButton>
                    <IconButton variant="brand" size="lg" label="Large action">
                      <Plus className="size-5" />
                    </IconButton>
                    <IconButton
                      variant="brand"
                      size="xl"
                      label="Extra large action"
                    >
                      <Plus className="size-6" />
                    </IconButton>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Variants
                  </p>
                  <div className="flex items-center gap-2">
                    <IconButton variant="default" label="Default">
                      <Settings className="size-4" />
                    </IconButton>
                    <IconButton variant="secondary" label="Secondary">
                      <Settings className="size-4" />
                    </IconButton>
                    <IconButton variant="outline" label="Outline">
                      <Settings className="size-4" />
                    </IconButton>
                    <IconButton variant="ghost" label="Ghost">
                      <Settings className="size-4" />
                    </IconButton>
                    <IconButton variant="destructive" label="Destructive">
                      <Trash2 className="size-4" />
                    </IconButton>
                    <IconButton variant="brand" label="Brand">
                      <Heart className="size-4" />
                    </IconButton>
                    <IconButton
                      variant="brand-secondary"
                      label="Brand secondary"
                    >
                      <Heart className="size-4" />
                    </IconButton>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Social Button Showcase */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Social Login Buttons</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="flex max-w-sm flex-col gap-3">
                <SocialButton provider="google" />
                <SocialButton provider="github" />
                <SocialButton provider="apple" />
                <SocialButton provider="microsoft" />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Toggle Button Showcase */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Toggle Button</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <ToggleButton
                    pressed={togglePressed}
                    onClick={() => setTogglePressed(!togglePressed)}
                  >
                    Toggle Me
                  </ToggleButton>
                  <ToggleButton
                    variant="outline"
                    pressed={togglePressed}
                    onClick={() => setTogglePressed(!togglePressed)}
                  >
                    Outline Style
                  </ToggleButton>
                  <ToggleButton
                    variant="brand"
                    pressed={togglePressed}
                    onClick={() => setTogglePressed(!togglePressed)}
                  >
                    Brand Style
                  </ToggleButton>
                </div>
                <p className="text-sm text-muted-foreground">
                  State: {togglePressed ? "Pressed" : "Not pressed"}
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Filter Chip Showcase */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Filter Chip</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Interactive Filter Chips
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {filters.map((filter) => (
                      <FilterChip
                        key={filter.id}
                        selected={selectedFilters.includes(filter.id)}
                        onClick={() => {
                          setSelectedFilters((prev) =>
                            prev.includes(filter.id)
                              ? prev.filter((id) => id !== filter.id)
                              : [...prev, filter.id]
                          )
                        }}
                      >
                        {filter.label}
                      </FilterChip>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Selected:{" "}
                    {filters
                      .filter((f) => selectedFilters.includes(f.id))
                      .map((f) => f.label)
                      .join(", ") || "None"}
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Filter Chips with Close Button
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <FilterChip showClose onClose={() => {}}>
                      JavaScript
                    </FilterChip>
                    <FilterChip selected showClose onClose={() => {}}>
                      Vue.js
                    </FilterChip>
                    <FilterChip showClose onClose={() => {}}>
                      GraphQL
                    </FilterChip>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Sizes
                  </p>
                  <div className="flex items-center gap-2">
                    <FilterChip size="sm">Small</FilterChip>
                    <FilterChip size="default">Default</FilterChip>
                    <FilterChip size="lg">Large</FilterChip>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Badge Variants Showcase */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Badge Variants (cva)</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Standard
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="default">Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                    <Badge variant="outline">Outline</Badge>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Brand
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="brand">Brand Primary</Badge>
                    <Badge variant="brand-outline">Brand Outline</Badge>
                    <Badge variant="brand-secondary">Brand Secondary</Badge>
                    <Badge variant="brand-accent">Brand Accent</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Card Variants Showcase */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Card Variants (cva)</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card variant="default">
              <CardHeader>
                <CardTitle>Default Card</CardTitle>
                <CardDescription>Standard card variant</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Uses standard border and background colors.
                </p>
              </CardContent>
            </Card>
            <Card variant="brand">
              <CardHeader>
                <CardTitle>Brand Card</CardTitle>
                <CardDescription>
                  <Badge variant="brand">New</Badge>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Uses brand primary colors for accent.
                </p>
              </CardContent>
            </Card>
            <Card variant="brand-secondary">
              <CardHeader>
                <CardTitle>Secondary Brand</CardTitle>
                <CardDescription>
                  <Badge variant="brand-secondary">Featured</Badge>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Uses brand secondary colors.
                </p>
              </CardContent>
            </Card>
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Elevated Card</CardTitle>
                <CardDescription>
                  <Badge variant="outline">No border</Badge>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Enhanced shadow with no border.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Features</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Card variant="brand" padding="default">
              <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <div className="rounded-lg bg-brand-primary/10 p-2">
                  <Sparkles className="size-5 text-brand-primary" />
                </div>
                <CardTitle className="text-base">Brand Theming</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  CSS variables for brand colors that work seamlessly with dark
                  mode.
                </p>
                <Button variant="brand-ghost" size="sm" className="mt-3">
                  Learn more <ArrowRight className="ml-1 size-4" />
                </Button>
              </CardContent>
            </Card>
            <Card variant="brand-secondary" padding="default">
              <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <div className="rounded-lg bg-brand-secondary/10 p-2">
                  <Zap className="size-5 text-brand-secondary" />
                </div>
                <CardTitle className="text-base">cva Powered</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Type-safe variants using class-variance-authority for
                  component flexibility.
                </p>
                <Button variant="brand-ghost" size="sm" className="mt-3">
                  Learn more <ArrowRight className="ml-1 size-4" />
                </Button>
              </CardContent>
            </Card>
            <Card variant="brand-accent" padding="default">
              <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <div className="rounded-lg bg-brand-accent/10 p-2">
                  <Shield className="size-5 text-brand-accent" />
                </div>
                <CardTitle className="text-base">PWA Ready</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Installable app with offline caching for seamless experience.
                </p>
                <Button variant="brand-ghost" size="sm" className="mt-3">
                  Learn more <ArrowRight className="ml-1 size-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Floating Action Button */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">
            Floating Action Button (FAB)
          </h2>
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap items-center gap-4">
                <p className="text-sm text-muted-foreground">
                  FABs are fixed position buttons (see bottom-right corner of
                  page)
                </p>
                <div className="flex items-center gap-2">
                  <FloatingActionButton variant="brand">
                    <Plus className="size-6" />
                  </FloatingActionButton>
                  <FloatingActionButton variant="secondary" size="sm">
                    <Plus className="size-4" />
                  </FloatingActionButton>
                  <FloatingActionButton variant="destructive" size="lg">
                    <Trash2 className="size-6" />
                  </FloatingActionButton>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Input Variants Showcase */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Input Variants</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Default
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Input placeholder="Default input" className="max-w-xs" />
                    <Input
                      variant="default"
                      size="sm"
                      placeholder="Small"
                      className="max-w-xs"
                    />
                    <Input
                      variant="default"
                      size="lg"
                      placeholder="Large"
                      className="max-w-xs"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Brand & Accent
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Input
                      variant="brand"
                      placeholder="Brand input"
                      className="max-w-xs"
                    />
                    <Input
                      variant="accent"
                      placeholder="Accent input"
                      className="max-w-xs"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    States
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Input
                      variant="error"
                      placeholder="Error state"
                      className="max-w-xs"
                    />
                    <Input
                      variant="success"
                      placeholder="Success state"
                      className="max-w-xs"
                    />
                    <Input
                      variant="ghost"
                      placeholder="Ghost input"
                      className="max-w-xs"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Tabs Showcase */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Tabs (cva)</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Default Tabs
                  </p>
                  <Tabs defaultValue="account">
                    <TabsList>
                      <TabsTrigger value="account">Account</TabsTrigger>
                      <TabsTrigger value="password">Password</TabsTrigger>
                      <TabsTrigger value="settings">Settings</TabsTrigger>
                    </TabsList>
                    <TabsContent value="account">
                      <p className="text-sm text-muted-foreground">
                        Account settings content goes here.
                      </p>
                    </TabsContent>
                    <TabsContent value="password">
                      <p className="text-sm text-muted-foreground">
                        Password settings content goes here.
                      </p>
                    </TabsContent>
                    <TabsContent value="settings">
                      <p className="text-sm text-muted-foreground">
                        General settings content goes here.
                      </p>
                    </TabsContent>
                  </Tabs>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Brand Tabs
                  </p>
                  <Tabs defaultValue="overview" variant="brand">
                    <TabsList>
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="analytics">Analytics</TabsTrigger>
                      <TabsTrigger value="reports">Reports</TabsTrigger>
                    </TabsList>
                    <TabsContent value="overview">
                      <p className="text-sm text-muted-foreground">
                        Brand-styled overview content.
                      </p>
                    </TabsContent>
                    <TabsContent value="analytics">
                      <p className="text-sm text-muted-foreground">
                        Brand-styled analytics content.
                      </p>
                    </TabsContent>
                    <TabsContent value="reports">
                      <p className="text-sm text-muted-foreground">
                        Brand-styled reports content.
                      </p>
                    </TabsContent>
                  </Tabs>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Accent Tabs
                  </p>
                  <Tabs defaultValue="home" variant="accent" size="sm">
                    <TabsList>
                      <TabsTrigger value="home">Home</TabsTrigger>
                      <TabsTrigger value="about">About</TabsTrigger>
                      <TabsTrigger value="contact">Contact</TabsTrigger>
                    </TabsList>
                    <TabsContent value="home">
                      <p className="text-sm text-muted-foreground">
                        Accent-styled home content.
                      </p>
                    </TabsContent>
                    <TabsContent value="about">
                      <p className="text-sm text-muted-foreground">
                        Accent-styled about content.
                      </p>
                    </TabsContent>
                    <TabsContent value="contact">
                      <p className="text-sm text-muted-foreground">
                        Accent-styled contact content.
                      </p>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Sheet/Drawer Showcase */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Sheet & Drawer</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Sheet (Side Panel)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="outline">Open Right Sheet</Button>
                      </SheetTrigger>
                      <SheetContent side="right">
                        <SheetHeader>
                          <SheetTitle>Edit Profile</SheetTitle>
                          <SheetDescription>
                            Make changes to your profile here.
                          </SheetDescription>
                        </SheetHeader>
                        <div className="py-4">
                          <Input placeholder="Your name" className="mb-2" />
                          <Input placeholder="Your email" className="mb-2" />
                          <Input placeholder="Your bio" />
                        </div>
                        <SheetFooter>
                          <Button variant="brand">Save Changes</Button>
                        </SheetFooter>
                      </SheetContent>
                    </Sheet>
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="outline">Brand Sheet</Button>
                      </SheetTrigger>
                      <SheetContent side="left" variant="brand">
                        <SheetHeader>
                          <SheetTitle>Brand Panel</SheetTitle>
                          <SheetDescription>
                            Using brand variant styling.
                          </SheetDescription>
                        </SheetHeader>
                        <div className="py-4">
                          <p className="text-sm text-muted-foreground">
                            This sheet uses the brand variant for a colored
                            background.
                          </p>
                        </div>
                      </SheetContent>
                    </Sheet>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Drawer (Bottom Sheet)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Drawer>
                      <DrawerTrigger asChild>
                        <Button variant="outline">Open Bottom Drawer</Button>
                      </DrawerTrigger>
                      <DrawerContent position="bottom" size="default">
                        <DrawerHeader>
                          <DrawerTitle>Quick Actions</DrawerTitle>
                          <DrawerDescription>
                            Choose an action below.
                          </DrawerDescription>
                        </DrawerHeader>
                        <div className="space-y-2 px-4 py-2">
                          <Button variant="brand" className="w-full">
                            Share
                          </Button>
                          <Button variant="accent" className="w-full">
                            Export
                          </Button>
                          <Button variant="outline" className="w-full">
                            Cancel
                          </Button>
                        </div>
                      </DrawerContent>
                    </Drawer>
                    <Drawer>
                      <DrawerTrigger asChild>
                        <Button variant="outline">Glass Drawer</Button>
                      </DrawerTrigger>
                      <DrawerContent position="bottom" variant="glass">
                        <DrawerHeader>
                          <DrawerTitle>Glass Effect</DrawerTitle>
                          <DrawerDescription>
                            A frosted glass effect drawer.
                          </DrawerDescription>
                        </DrawerHeader>
                        <div className="px-4 py-2">
                          <p className="text-sm text-muted-foreground">
                            This drawer has a glass/blur background effect.
                          </p>
                        </div>
                      </DrawerContent>
                    </Drawer>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Brand Theme Guide */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Toasts (sonner)</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Semantic Variants (using CSS variables)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      onClick={() =>
                        toast({
                          title: "Default Toast",
                          description: "This is a default toast notification",
                        })
                      }
                    >
                      Default
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() =>
                        toast({
                          title: "Success!",
                          description:
                            "Your changes have been saved successfully.",
                          variant: "success",
                        })
                      }
                    >
                      <CheckCircle2 className="mr-2 size-4 text-success" />
                      Success
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() =>
                        toast({
                          title: "Error",
                          description:
                            "Something went wrong. Please try again.",
                          variant: "error",
                        })
                      }
                    >
                      <AlertCircle className="mr-2 size-4 text-error" />
                      Error
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() =>
                        toast({
                          title: "Warning",
                          description: "Your session will expire soon.",
                          variant: "warning",
                        })
                      }
                    >
                      <AlertTriangle className="mr-2 size-4 text-warning" />
                      Warning
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() =>
                        toast({
                          title: "Info",
                          description: "New update available for download.",
                          variant: "info",
                        })
                      }
                    >
                      <Info className="mr-2 size-4 text-info" />
                      Info
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    Direct sonner API
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="brand"
                      onClick={() => {
                        import("sonner").then(({ toast }) => {
                          toast.success("Success!", {
                            description: "Operation completed",
                          })
                        })
                      }}
                    >
                      sonner.success
                    </Button>
                    <Button
                      variant="brand"
                      onClick={() => {
                        import("sonner").then(({ toast }) => {
                          toast.error("Error!", {
                            description: "Something went wrong",
                          })
                        })
                      }}
                    >
                      sonner.error
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Push Notifications Showcase */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Push Notifications</h2>
          <div className="flex flex-wrap gap-4">
            <PushNotificationDemo />
          </div>
        </section>

        {/* Footer */}
        <footer className="py-4 text-center text-sm text-muted-foreground">
          <p>
            Press <kbd className="rounded border bg-muted px-1.5 py-0.5">d</kbd>{" "}
            to toggle dark mode
          </p>
        </footer>
      </div>
      <Toaster />
    </div>
  )
}
