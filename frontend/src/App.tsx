import { useState, useEffect } from "react"
import { NetworkSecuritySidebar } from "./pages/admin/network-security-sidebar"
import { DashboardOverview } from "./pages/admin/dashboard-overview"
import { ThreatsPanel } from "./pages/admin/threats-panel"
import { NetworkStatus } from "./pages/admin/network-status"
import { NetworkTopology } from "./pages/admin/network-topology"
import { SecurityZoneDetails } from "./pages/admin/security-zone-details"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Bell, Sun, Moon, Settings } from "lucide-react"


export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedZone, setSelectedZone] = useState<string | null>(null)
  const [isDarkMode, setIsDarkMode] = useState(true) // Default to dark mode for security professionals

  // Initialize dark mode preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true)
      document.documentElement.classList.add('dark')
    } else {
      setIsDarkMode(false)
      document.documentElement.classList.remove('dark')
    }
  }, [])

  const toggleDarkMode = () => {
    const newMode = !isDarkMode
    setIsDarkMode(newMode)

    if (newMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  const handleShowTopology = () => {
    setActiveTab("topology")
  }

  const handleShowZoneDetails = (zoneName: string) => {
    setSelectedZone(zoneName)
    setActiveTab("zone-details")
  }

  const handleBackToNetwork = () => {
    setActiveTab("network")
    setSelectedZone(null)
  }

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview />
      case "threats":
        return <ThreatsPanel />
      case "network":
        return (
          <NetworkStatus
            onShowTopology={handleShowTopology}
            onShowZoneDetails={handleShowZoneDetails}
          />
        )
      case "topology":
        return <NetworkTopology onBack={handleBackToNetwork} />
      case "zone-details":
        return selectedZone ? (
          <SecurityZoneDetails
            zoneName={selectedZone}
            onBack={handleBackToNetwork}
          />
        ) : (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Security Zones</h2>
              <p className="text-muted-foreground">Select a security zone from the Network Status page to view detailed information</p>
            </div>
          </div>
        )
      case "alerts":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Security Alerts</h2>
              <p className="text-muted-foreground">Manage and configure security alerts and notifications</p>
            </div>
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                This section is under development. Alert management features will be available soon.
              </AlertDescription>
            </Alert>
          </div>
        )
      case "users":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">User Management</h2>
              <p className="text-muted-foreground">Manage user accounts, roles, and permissions</p>
            </div>
            <Alert>
              <Bell className="h-4 w-4" />
              <AlertDescription>
                User management features are coming soon. This will include role-based access control and user activity monitoring.
              </AlertDescription>
            </Alert>
          </div>
        )
      case "policies":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Security Policies</h2>
              <p className="text-muted-foreground">Configure and manage security policies and compliance rules</p>
            </div>
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Security policy management is in development. Features will include policy templates, compliance monitoring, and automated enforcement.
              </AlertDescription>
            </Alert>
          </div>
        )
      case "settings":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Settings</h2>
              <p className="text-muted-foreground">Configure application settings and preferences</p>
            </div>
            <Alert>
              <Bell className="h-4 w-4" />
              <AlertDescription>
                Settings panel is under construction. This will include system configuration, notification preferences, and integration settings.
              </AlertDescription>
            </Alert>
          </div>
        )
      default:
        return <DashboardOverview />
    }
  }

  return (
    <div className="flex h-screen bg-background transition-colors duration-300">
      <NetworkSecuritySidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 overflow-auto">
        {/* Professional header bar */}
        <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-sm">
          <div className="flex h-16 items-center justify-between px-6">
            <div className="flex items-center gap-4">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse-subtle"></div>
              <span className="text-sm font-medium text-muted-foreground">
                System Status: Operational
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
                className="hover:bg-accent"
              >
                {isDarkMode ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-accent">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Main content area with enhanced styling */}
        <div className="container mx-auto p-6 space-y-6">
          <div className="transition-all duration-300 ease-in-out">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  )
}