import { Shield, AlertTriangle, Network, Bell, Settings, BarChart3, Users, Lock, Zap, GitBranch } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

interface NetworkSecuritySidebarProps {
    activeTab: string
    onTabChange: (tab: string) => void
}

export function NetworkSecuritySidebar({ activeTab, onTabChange }: NetworkSecuritySidebarProps) {
    const navigationItems = [
        { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
        { id: 'threats', label: 'Threats', icon: AlertTriangle },
        { id: 'network', label: 'Network Status', icon: Network },
        { id: 'topology', label: 'Network Topology', icon: GitBranch },
        { id: 'zone-details', label: 'Security Zones', icon: Zap },
        { id: 'alerts', label: 'Alerts', icon: Bell },
        { id: 'users', label: 'User Management', icon: Users },
        { id: 'policies', label: 'Security Policies', icon: Lock },
    ]

    const settingsItems = [
        { id: 'settings', label: 'Settings', icon: Settings },
    ]

    return (
        <div className="flex h-full w-64 flex-col border-r bg-sidebar shadow-security-lg">
            <div className="flex items-center gap-3 border-b border-sidebar-border px-6 py-5 bg-gradient-to-r from-primary to-primary/90">
                <div className="p-1.5 rounded-lg bg-white/10 backdrop-blur-sm">
                </div>
                <div>
                    <h1 className="font-bold text-white text-lg">AllWatch Connect </h1>
                    <p className="text-xs text-white/80">Network Security Platform</p>
                </div>
            </div>

            <div className="flex-1 px-3 py-4">
                <nav className="space-y-2">
                    {navigationItems.map((item) => {
                        const Icon = item.icon
                        const isActive = activeTab === item.id
                        return (
                            <Button
                                key={item.id}
                                variant="ghost"
                                className={`w-full justify-start gap-3 h-11 px-3 transition-all duration-200 ${isActive
                                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm border-l-2 border-primary"
                                    : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                                    }`}
                                onClick={() => onTabChange(item.id)}
                            >
                                <Icon className={`h-4 w-4 ${isActive ? "text-primary" : ""}`} />
                                <span className="font-medium">{item.label}</span>
                            </Button>
                        )
                    })}
                </nav>

                <Separator className="my-6 bg-sidebar-border" />

                <nav className="space-y-2">
                    {settingsItems.map((item) => {
                        const Icon = item.icon
                        const isActive = activeTab === item.id
                        return (
                            <Button
                                key={item.id}
                                variant="ghost"
                                className={`w-full justify-start gap-3 h-11 px-3 transition-all duration-200 ${isActive
                                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm border-l-2 border-primary"
                                    : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                                    }`}
                                onClick={() => onTabChange(item.id)}
                            >
                                <Icon className={`h-4 w-4 ${isActive ? "text-primary" : ""}`} />
                                <span className="font-medium">{item.label}</span>
                            </Button>
                        )
                    })}
                </nav>
            </div>
        </div>
    )
}