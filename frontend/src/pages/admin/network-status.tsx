import { Server, Wifi, Globe, Database, Shield, AlertCircle, CheckCircle2, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"

const networkNodes = [
    { id: "FW-01", name: "Main Firewall", type: "Firewall", status: "Online", load: 68, location: "DMZ", lastUpdate: "2 min ago" },
    { id: "SW-01", name: "Core Switch", type: "Switch", status: "Online", load: 45, location: "Data Center", lastUpdate: "1 min ago" },
    { id: "SW-02", name: "Access Switch", type: "Switch", status: "Warning", load: 89, location: "Office Floor 1", lastUpdate: "3 min ago" },
    { id: "RT-01", name: "Border Router", type: "Router", status: "Online", load: 32, location: "Edge", lastUpdate: "1 min ago" },
    { id: "IDS-01", name: "Intrusion Detection", type: "Security", status: "Online", load: 78, location: "DMZ", lastUpdate: "2 min ago" },
    { id: "LB-01", name: "Load Balancer", type: "Load Balancer", status: "Online", load: 56, location: "DMZ", lastUpdate: "1 min ago" },
    { id: "VPN-01", name: "VPN Gateway", type: "VPN", status: "Online", load: 34, location: "DMZ", lastUpdate: "2 min ago" },
    { id: "DNS-01", name: "DNS Server", type: "DNS", status: "Online", load: 23, location: "Internal", lastUpdate: "1 min ago" },
]

const networkZones = [
    { name: "DMZ", devices: 8, status: "Secure", threats: 2, bandwidth: "85%" },
    { name: "Internal LAN", devices: 247, status: "Secure", threats: 0, bandwidth: "67%" },
    { name: "Guest Network", devices: 23, status: "Monitored", threats: 1, bandwidth: "34%" },
    { name: "Management", devices: 12, status: "Secure", threats: 0, bandwidth: "12%" },
]

const connectionMetrics = [
    { metric: "Total Connections", value: "2,847", change: "+5.2%" },
    { metric: "Active Sessions", value: "1,923", change: "+12.1%" },
    { metric: "Bandwidth Usage", value: "4.2 Gbps", change: "-8.3%" },
    { metric: "Packet Loss", value: "0.02%", change: "-0.01%" },
]

const getStatusIcon = (status: string) => {
    switch (status) {
        case "Online": return <CheckCircle2 className="h-4 w-4 text-green-600" />
        case "Warning": return <AlertCircle className="h-4 w-4 text-yellow-600" />
        case "Offline": return <AlertCircle className="h-4 w-4 text-red-600" />
        default: return <Clock className="h-4 w-4 text-gray-400" />
    }
}

const getStatusColor = (status: string) => {
    switch (status) {
        case "Online": return "default"
        case "Secure": return "default"
        case "Warning": return "secondary"
        case "Monitored": return "outline"
        case "Offline": return "destructive"
        default: return "outline"
    }
}

const getTypeIcon = (type: string) => {
    switch (type) {
        case "Firewall": return <Shield className="h-4 w-4" />
        case "Switch": return <Wifi className="h-4 w-4" />
        case "Router": return <Globe className="h-4 w-4" />
        case "Security": return <Shield className="h-4 w-4" />
        case "Server": return <Server className="h-4 w-4" />
        case "Database": return <Database className="h-4 w-4" />
        default: return <Server className="h-4 w-4" />
    }
}

interface NetworkStatusProps {
    onShowTopology?: () => void
    onShowZoneDetails?: (zoneName: string) => void
}

export function NetworkStatus({ onShowTopology, onShowZoneDetails }: NetworkStatusProps = {}) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold">Network Status</h2>
                <p className="text-muted-foreground">Real-time monitoring of network infrastructure and security zones</p>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
                {connectionMetrics.map((metric) => (
                    <Card key={metric.metric}>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">{metric.metric}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{metric.value}</div>
                            <p className="text-xs text-muted-foreground">
                                <span className={metric.change.startsWith('+') ? "text-green-600" : metric.change.startsWith('-') ? "text-red-600" : ""}>
                                    {metric.change}
                                </span>
                                {" "}from last hour
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Network Infrastructure</CardTitle>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={onShowTopology}
                        >
                            View Topology
                        </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {networkNodes.map((node) => (
                            <div
                                key={node.id}
                                className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                                onClick={onShowTopology}
                            >
                                <div className="flex items-center gap-3">
                                    {getTypeIcon(node.type)}
                                    <div>
                                        <div className="font-medium">{node.name}</div>
                                        <div className="text-sm text-muted-foreground">{node.id} • {node.location}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <div className="text-sm font-medium">{node.load}%</div>
                                        <Progress value={node.load} className="w-16 h-2" />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {getStatusIcon(node.status)}
                                        <Badge variant={getStatusColor(node.status)}>{node.status}</Badge>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Security Zones</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {networkZones.map((zone) => (
                            <div
                                key={zone.name}
                                className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                                onClick={() => onShowZoneDetails?.(zone.name)}
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <div className="font-medium">{zone.name}</div>
                                    <Badge variant={getStatusColor(zone.status)}>{zone.status}</Badge>
                                </div>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="text-muted-foreground">Devices:</span>
                                        <span className="ml-2 font-medium">{zone.devices}</span>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Threats:</span>
                                        <span className={`ml-2 font-medium ${zone.threats > 0 ? "text-red-600" : "text-green-600"}`}>
                                            {zone.threats}
                                        </span>
                                    </div>
                                </div>
                                <Separator className="my-3" />
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-muted-foreground">Bandwidth Usage</span>
                                        <span className="font-medium">{zone.bandwidth}</span>
                                    </div>
                                    <Progress value={parseInt(zone.bandwidth)} className="h-2" />
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>Network Health</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm">Uptime</span>
                                <span className="text-sm font-medium text-green-600">99.98%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Latency</span>
                                <span className="text-sm font-medium">12ms</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Jitter</span>
                                <span className="text-sm font-medium">2.1ms</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Availability</span>
                                <span className="text-sm font-medium text-green-600">100%</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Security Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm">Firewall Rules</span>
                                <span className="text-sm font-medium">1,247 Active</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">IDS/IPS</span>
                                <span className="text-sm font-medium text-green-600">Operational</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">VPN Tunnels</span>
                                <span className="text-sm font-medium">23 Active</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">SSL Certificates</span>
                                <span className="text-sm font-medium text-green-600">Valid</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-sm">CPU Usage</span>
                                <span className="text-sm font-medium">34%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Memory Usage</span>
                                <span className="text-sm font-medium">67%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Disk I/O</span>
                                <span className="text-sm font-medium">45%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Network I/O</span>
                                <span className="text-sm font-medium">78%</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}