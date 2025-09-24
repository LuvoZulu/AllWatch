import { ArrowLeft, Server, Wifi, Globe, Database, Shield, CheckCircle2, AlertCircle, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"

interface SecurityZoneDetailsProps {
    zoneName: string
    onBack: () => void
}

const zoneDevices = {
    "DMZ": [
        { id: "FW-01", name: "Main Firewall", type: "Firewall", ip: "192.168.1.1", status: "Online", uptime: "99.98%", latency: "2ms", jitter: "0.5ms", availability: "100%", cpu: 68, memory: 45, diskIO: 23, networkIO: 78 },
        { id: "LB-01", name: "Load Balancer", type: "Load Balancer", ip: "192.168.1.10", status: "Online", uptime: "99.95%", latency: "3ms", jitter: "0.8ms", availability: "100%", cpu: 56, memory: 62, diskIO: 34, networkIO: 67 },
        { id: "IDS-01", name: "Intrusion Detection", type: "Security", ip: "192.168.1.15", status: "Online", uptime: "99.99%", latency: "1ms", jitter: "0.2ms", availability: "100%", cpu: 78, memory: 83, diskIO: 45, networkIO: 89 },
        { id: "VPN-01", name: "VPN Gateway", type: "VPN", ip: "192.168.1.20", status: "Online", uptime: "99.97%", latency: "4ms", jitter: "1.2ms", availability: "100%", cpu: 34, memory: 28, diskIO: 12, networkIO: 45 },
        { id: "WEB-01", name: "Web Server", type: "Server", ip: "192.168.1.25", status: "Online", uptime: "99.92%", latency: "5ms", jitter: "1.5ms", availability: "99%", cpu: 82, memory: 76, diskIO: 67, networkIO: 92 },
        { id: "WEB-02", name: "Web Server 2", type: "Server", ip: "192.168.1.26", status: "Warning", uptime: "98.85%", latency: "8ms", jitter: "2.3ms", availability: "98%", cpu: 91, memory: 89, diskIO: 78, networkIO: 95 },
        { id: "MAIL-01", name: "Mail Server", type: "Server", ip: "192.168.1.30", status: "Online", uptime: "99.94%", latency: "3ms", jitter: "0.9ms", availability: "100%", cpu: 45, memory: 52, diskIO: 28, networkIO: 56 },
        { id: "DNS-EXT", name: "External DNS", type: "DNS", ip: "192.168.1.35", status: "Online", uptime: "99.96%", latency: "2ms", jitter: "0.4ms", availability: "100%", cpu: 23, memory: 18, diskIO: 8, networkIO: 34 }
    ],
    "Internal LAN": [
        { id: "SW-01", name: "Core Switch", type: "Switch", ip: "10.0.0.1", status: "Online", uptime: "99.99%", latency: "1ms", jitter: "0.1ms", availability: "100%", cpu: 45, memory: 38, diskIO: 15, networkIO: 67 },
        { id: "SW-02", name: "Access Switch Floor 1", type: "Switch", ip: "10.0.1.1", status: "Warning", uptime: "98.76%", latency: "12ms", jitter: "3.2ms", availability: "98%", cpu: 89, memory: 92, diskIO: 67, networkIO: 94 },
        { id: "SW-03", name: "Access Switch Floor 2", type: "Switch", ip: "10.0.2.1", status: "Online", uptime: "99.87%", latency: "2ms", jitter: "0.6ms", availability: "100%", cpu: 56, memory: 48, diskIO: 23, networkIO: 72 },
        { id: "FILE-01", name: "File Server", type: "Server", ip: "10.0.0.10", status: "Online", uptime: "99.93%", latency: "3ms", jitter: "0.8ms", availability: "100%", cpu: 67, memory: 78, diskIO: 89, networkIO: 45 },
        { id: "DB-01", name: "Database Server", type: "Database", ip: "10.0.0.15", status: "Online", uptime: "99.98%", latency: "2ms", jitter: "0.3ms", availability: "100%", cpu: 72, memory: 85, diskIO: 94, networkIO: 67 },
        { id: "PRINT-01", name: "Print Server", type: "Server", ip: "10.0.0.20", status: "Online", uptime: "99.45%", latency: "5ms", jitter: "1.8ms", availability: "99%", cpu: 23, memory: 34, diskIO: 12, networkIO: 28 },
        { id: "DNS-01", name: "Internal DNS", type: "DNS", ip: "10.0.0.25", status: "Online", uptime: "99.99%", latency: "1ms", jitter: "0.2ms", availability: "100%", cpu: 23, memory: 18, diskIO: 5, networkIO: 34 }
    ],
    "Guest Network": [
        { id: "GW-01", name: "Guest Gateway", type: "Router", ip: "172.16.0.1", status: "Online", uptime: "99.78%", latency: "8ms", jitter: "2.1ms", availability: "99%", cpu: 45, memory: 52, diskIO: 23, networkIO: 67 },
        { id: "GSW-01", name: "Guest Switch", type: "Switch", ip: "172.16.0.2", status: "Monitored", uptime: "98.92%", latency: "15ms", jitter: "4.5ms", availability: "98%", cpu: 67, memory: 72, diskIO: 34, networkIO: 78 },
        { id: "GWIFI-01", name: "Guest WiFi Controller", type: "Wireless", ip: "172.16.0.5", status: "Online", uptime: "99.34%", latency: "12ms", jitter: "3.8ms", availability: "99%", cpu: 78, memory: 65, diskIO: 45, networkIO: 89 },
        { id: "GCAP-01", name: "Captive Portal", type: "Server", ip: "172.16.0.10", status: "Online", uptime: "99.56%", latency: "6ms", jitter: "2.3ms", availability: "99%", cpu: 34, memory: 42, diskIO: 18, networkIO: 56 }
    ],
    "Management": [
        { id: "MGMT-01", name: "Management Server", type: "Server", ip: "10.10.0.1", status: "Online", uptime: "99.99%", latency: "1ms", jitter: "0.1ms", availability: "100%", cpu: 34, memory: 45, diskIO: 23, networkIO: 38 },
        { id: "MON-01", name: "Monitoring Server", type: "Server", ip: "10.10.0.5", status: "Online", uptime: "99.97%", latency: "2ms", jitter: "0.4ms", availability: "100%", cpu: 56, memory: 67, diskIO: 78, networkIO: 45 },
        { id: "BACKUP-01", name: "Backup Server", type: "Server", ip: "10.10.0.10", status: "Online", uptime: "99.95%", latency: "3ms", jitter: "0.7ms", availability: "100%", cpu: 23, memory: 28, diskIO: 89, networkIO: 12 },
        { id: "LOG-01", name: "Log Server", type: "Server", ip: "10.10.0.15", status: "Online", uptime: "99.96%", latency: "2ms", jitter: "0.5ms", availability: "100%", cpu: 45, memory: 56, diskIO: 67, networkIO: 34 }
    ]
}

const getStatusIcon = (status: string) => {
    switch (status) {
        case "Online": return <CheckCircle2 className="h-4 w-4 text-green-600" />
        case "Warning": return <AlertCircle className="h-4 w-4 text-yellow-600" />
        case "Monitored": return <Clock className="h-4 w-4 text-blue-600" />
        case "Offline": return <AlertCircle className="h-4 w-4 text-red-600" />
        default: return <Clock className="h-4 w-4 text-gray-400" />
    }
}

const getStatusColor = (status: string) => {
    switch (status) {
        case "Online": return "default"
        case "Warning": return "secondary"
        case "Monitored": return "outline"
        case "Offline": return "destructive"
        default: return "outline"
    }
}

const getTypeIcon = (type: string) => {
    switch (type) {
        case "Firewall": return <Shield className="h-5 w-5" />
        case "Switch": return <Wifi className="h-5 w-5" />
        case "Router": return <Globe className="h-5 w-5" />
        case "Security": return <Shield className="h-5 w-5" />
        case "Server": return <Server className="h-5 w-5" />
        case "Database": return <Database className="h-5 w-5" />
        case "DNS": return <Globe className="h-5 w-5" />
        case "VPN": return <Shield className="h-5 w-5" />
        case "Load Balancer": return <Server className="h-5 w-5" />
        case "Wireless": return <Wifi className="h-5 w-5" />
        default: return <Server className="h-5 w-5" />
    }
}

const getLoadColor = (load: number) => {
    if (load >= 90) return "text-red-600"
    if (load >= 75) return "text-yellow-600"
    return "text-green-600"
}

export function SecurityZoneDetails({ zoneName, onBack }: SecurityZoneDetailsProps) {
    const devices = zoneDevices[zoneName as keyof typeof zoneDevices] || []

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="outline" onClick={onBack}>
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Network Status
                </Button>
                <div>
                    <h2 className="text-2xl font-bold">{zoneName} - Device Details</h2>
                    <p className="text-muted-foreground">Detailed view of all devices in the {zoneName} security zone</p>
                </div>
            </div>

            <div className="grid gap-6">
                {devices.map((device) => (
                    <Card key={device.id} className="hover:shadow-md transition-shadow">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    {getTypeIcon(device.type)}
                                    <div>
                                        <CardTitle className="text-lg">{device.name}</CardTitle>
                                        <p className="text-sm text-muted-foreground">{device.id} • {device.ip}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {getStatusIcon(device.status)}
                                    <Badge variant={getStatusColor(device.status)}>{device.status}</Badge>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                                <div className="space-y-2">
                                    <h4 className="font-medium">Network Metrics</h4>
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Uptime:</span>
                                            <span className="font-medium text-green-600">{device.uptime}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Latency:</span>
                                            <span className="font-medium">{device.latency}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Jitter:</span>
                                            <span className="font-medium">{device.jitter}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground">Availability:</span>
                                            <span className="font-medium text-green-600">{device.availability}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <h4 className="font-medium">Performance</h4>
                                    <div className="space-y-2">
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-muted-foreground">CPU Usage:</span>
                                                <span className={`font-medium ${getLoadColor(device.cpu)}`}>{device.cpu}%</span>
                                            </div>
                                            <Progress value={device.cpu} className="h-2" />
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-muted-foreground">Memory:</span>
                                                <span className={`font-medium ${getLoadColor(device.memory)}`}>{device.memory}%</span>
                                            </div>
                                            <Progress value={device.memory} className="h-2" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <h4 className="font-medium">I/O Metrics</h4>
                                    <div className="space-y-2">
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-muted-foreground">Disk I/O:</span>
                                                <span className={`font-medium ${getLoadColor(device.diskIO)}`}>{device.diskIO}%</span>
                                            </div>
                                            <Progress value={device.diskIO} className="h-2" />
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-muted-foreground">Network I/O:</span>
                                                <span className={`font-medium ${getLoadColor(device.networkIO)}`}>{device.networkIO}%</span>
                                            </div>
                                            <Progress value={device.networkIO} className="h-2" />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <h4 className="font-medium">Actions</h4>
                                    <div className="space-y-1">
                                        <Button variant="outline" size="sm" className="w-full">
                                            View Logs
                                        </Button>
                                        <Button variant="outline" size="sm" className="w-full">
                                            Run Diagnostics
                                        </Button>
                                        <Button variant="outline" size="sm" className="w-full">
                                            Configure
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div className="grid gap-4 md:grid-cols-3">
                                <div className="text-center p-3 bg-muted/50 rounded-lg">
                                    <div className="text-2xl font-bold text-green-600">{device.uptime}</div>
                                    <div className="text-sm text-muted-foreground">Uptime</div>
                                </div>
                                <div className="text-center p-3 bg-muted/50 rounded-lg">
                                    <div className="text-2xl font-bold">{device.latency}</div>
                                    <div className="text-sm text-muted-foreground">Avg Latency</div>
                                </div>
                                <div className="text-center p-3 bg-muted/50 rounded-lg">
                                    <div className="text-2xl font-bold text-green-600">{device.availability}</div>
                                    <div className="text-sm text-muted-foreground">Availability</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}