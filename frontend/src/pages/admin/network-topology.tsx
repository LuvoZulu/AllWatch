import { useState, useRef, useEffect } from "react"
import { ArrowLeft, ZoomIn, ZoomOut, RotateCcw, Server, Wifi, Globe, Database, Shield, CheckCircle2, AlertCircle, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"

interface NetworkTopologyProps {
    onBack: () => void
}

interface NetworkDevice {
    id: string
    name: string
    type: string
    status: string
    x: number
    y: number
    connections: string[]
    details: {
        ip: string
        uptime: string
        latency: string
        cpu: number
        memory: number
        load: number
    }
}

const networkDevices: NetworkDevice[] = [
    {
        id: "internet",
        name: "Internet",
        type: "Cloud",
        status: "Online",
        x: 400,
        y: 50,
        connections: ["RT-01"],
        details: { ip: "External", uptime: "N/A", latency: "45ms", cpu: 0, memory: 0, load: 0 }
    },
    {
        id: "RT-01",
        name: "Border Router",
        type: "Router",
        status: "Online",
        x: 400,
        y: 150,
        connections: ["FW-01"],
        details: { ip: "203.0.113.1", uptime: "99.97%", latency: "2ms", cpu: 32, memory: 28, load: 32 }
    },
    {
        id: "FW-01",
        name: "Main Firewall",
        type: "Firewall",
        status: "Online",
        x: 400,
        y: 250,
        connections: ["LB-01", "SW-01"],
        details: { ip: "192.168.1.1", uptime: "99.98%", latency: "1ms", cpu: 68, memory: 45, load: 68 }
    },
    {
        id: "LB-01",
        name: "Load Balancer",
        type: "Load Balancer",
        status: "Online",
        x: 200,
        y: 350,
        connections: ["WEB-01", "WEB-02"],
        details: { ip: "192.168.1.10", uptime: "99.95%", latency: "3ms", cpu: 56, memory: 62, load: 56 }
    },
    {
        id: "SW-01",
        name: "Core Switch",
        type: "Switch",
        status: "Online",
        x: 600,
        y: 350,
        connections: ["SW-02", "SW-03", "DB-01", "FILE-01"],
        details: { ip: "10.0.0.1", uptime: "99.99%", latency: "1ms", cpu: 45, memory: 38, load: 45 }
    },
    {
        id: "WEB-01",
        name: "Web Server 1",
        type: "Server",
        status: "Online",
        x: 100,
        y: 450,
        connections: ["DB-01"],
        details: { ip: "192.168.1.25", uptime: "99.92%", latency: "5ms", cpu: 82, memory: 76, load: 82 }
    },
    {
        id: "WEB-02",
        name: "Web Server 2",
        type: "Server",
        status: "Warning",
        x: 300,
        y: 450,
        connections: ["DB-01"],
        details: { ip: "192.168.1.26", uptime: "98.85%", latency: "8ms", cpu: 91, memory: 89, load: 91 }
    },
    {
        id: "SW-02",
        name: "Access Switch 1",
        type: "Switch",
        status: "Warning",
        x: 500,
        y: 450,
        connections: [],
        details: { ip: "10.0.1.1", uptime: "98.76%", latency: "12ms", cpu: 89, memory: 92, load: 89 }
    },
    {
        id: "SW-03",
        name: "Access Switch 2",
        type: "Switch",
        status: "Online",
        x: 700,
        y: 450,
        connections: [],
        details: { ip: "10.0.2.1", uptime: "99.87%", latency: "2ms", cpu: 56, memory: 48, load: 56 }
    },
    {
        id: "DB-01",
        name: "Database Server",
        type: "Database",
        status: "Online",
        x: 750,
        y: 350,
        connections: [],
        details: { ip: "10.0.0.15", uptime: "99.98%", latency: "2ms", cpu: 72, memory: 85, load: 72 }
    },
    {
        id: "FILE-01",
        name: "File Server",
        type: "Server",
        status: "Online",
        x: 850,
        y: 450,
        connections: [],
        details: { ip: "10.0.0.10", uptime: "99.93%", latency: "3ms", cpu: 67, memory: 78, load: 67 }
    },
    {
        id: "IDS-01",
        name: "IDS/IPS",
        type: "Security",
        status: "Online",
        x: 600,
        y: 250,
        connections: [],
        details: { ip: "192.168.1.15", uptime: "99.99%", latency: "1ms", cpu: 78, memory: 83, load: 78 }
    },
    {
        id: "VPN-01",
        name: "VPN Gateway",
        type: "VPN",
        status: "Online",
        x: 200,
        y: 250,
        connections: [],
        details: { ip: "192.168.1.20", uptime: "99.97%", latency: "4ms", cpu: 34, memory: 28, load: 34 }
    }
]

const getTypeIcon = (type: string) => {
    switch (type) {
        case "Firewall": return Shield
        case "Switch": return Wifi
        case "Router": return Globe
        case "Security": return Shield
        case "Server": return Server
        case "Database": return Database
        case "VPN": return Shield
        case "Load Balancer": return Server
        case "Cloud": return Globe
        default: return Server
    }
}

const getStatusColor = (status: string) => {
    switch (status) {
        case "Online": return "#22c55e"
        case "Warning": return "#eab308"
        case "Offline": return "#ef4444"
        default: return "#6b7280"
    }
}

export function NetworkTopology({ onBack }: NetworkTopologyProps) {
    const [zoom, setZoom] = useState(1)
    const [pan, setPan] = useState({ x: 0, y: 0 })
    const [selectedDevice, setSelectedDevice] = useState<NetworkDevice | null>(null)
    const [isDragging, setIsDragging] = useState(false)
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
    const svgRef = useRef<SVGSVGElement>(null)

    const handleZoomIn = () => setZoom(prev => Math.min(prev * 1.2, 3))
    const handleZoomOut = () => setZoom(prev => Math.max(prev / 1.2, 0.3))
    const handleReset = () => {
        setZoom(1)
        setPan({ x: 0, y: 0 })
    }

    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true)
        setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
    }

    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging) {
            setPan({
                x: e.clientX - dragStart.x,
                y: e.clientY - dragStart.y
            })
        }
    }

    const handleMouseUp = () => {
        setIsDragging(false)
    }

    const handleDeviceClick = (device: NetworkDevice) => {
        setSelectedDevice(device)
    }

    // Draw connections between devices
    const renderConnections = () => {
        return networkDevices.flatMap(device =>
            device.connections.map(targetId => {
                const target = networkDevices.find(d => d.id === targetId)
                if (!target) return null

                return (
                    <line
                        key={`${device.id}-${targetId}`}
                        x1={device.x}
                        y1={device.y}
                        x2={target.x}
                        y2={target.y}
                        stroke="#6b7280"
                        strokeWidth="2"
                        strokeDasharray={device.status === "Warning" || target.status === "Warning" ? "5,5" : "none"}
                    />
                )
            })
        ).filter(Boolean)
    }

    return (
        <div className="space-y-4 h-full flex flex-col">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="outline" onClick={onBack}>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Network Status
                    </Button>
                    <div>
                        <h2 className="text-2xl font-bold">Network Topology</h2>
                        <p className="text-muted-foreground">Interactive network infrastructure visualization</p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={handleZoomOut}>
                        <ZoomOut className="h-4 w-4" />
                    </Button>
                    <span className="text-sm font-medium px-2">{Math.round(zoom * 100)}%</span>
                    <Button variant="outline" size="sm" onClick={handleZoomIn}>
                        <ZoomIn className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleReset}>
                        <RotateCcw className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <Card className="flex-1 overflow-hidden">
                <CardContent className="p-0 h-full">
                    <div className="relative w-full h-full bg-muted/20">
                        <svg
                            ref={svgRef}
                            className="w-full h-full cursor-grab"
                            viewBox="0 0 1000 600"
                            onMouseDown={handleMouseDown}
                            onMouseMove={handleMouseMove}
                            onMouseUp={handleMouseUp}
                            onMouseLeave={handleMouseUp}
                            style={{
                                transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`
                            }}
                        >
                            {/* Grid background */}
                            <defs>
                                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e5e7eb" strokeWidth="1" opacity="0.3" />
                                </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#grid)" />

                            {/* Connections */}
                            {renderConnections()}

                            {/* Devices */}
                            {networkDevices.map((device) => {
                                const IconComponent = getTypeIcon(device.type)
                                const statusColor = getStatusColor(device.status)

                                return (
                                    <g key={device.id}>
                                        {/* Device circle */}
                                        <circle
                                            cx={device.x}
                                            cy={device.y}
                                            r="30"
                                            fill="white"
                                            stroke={statusColor}
                                            strokeWidth="3"
                                            className="cursor-pointer hover:stroke-primary"
                                            onClick={() => handleDeviceClick(device)}
                                        />

                                        {/* Device icon */}
                                        <foreignObject
                                            x={device.x - 12}
                                            y={device.y - 12}
                                            width="24"
                                            height="24"
                                            className="pointer-events-none"
                                        >
                                            <IconComponent className="h-6 w-6" style={{ color: statusColor }} />
                                        </foreignObject>

                                        {/* Device label */}
                                        <text
                                            x={device.x}
                                            y={device.y + 50}
                                            textAnchor="middle"
                                            fontSize="12"
                                            fill="#374151"
                                            className="pointer-events-none font-medium"
                                        >
                                            {device.name}
                                        </text>

                                        {/* Load indicator */}
                                        <circle
                                            cx={device.x + 25}
                                            cy={device.y - 25}
                                            r="8"
                                            fill={device.details.load > 80 ? "#ef4444" : device.details.load > 60 ? "#eab308" : "#22c55e"}
                                            className="pointer-events-none"
                                        />
                                        <text
                                            x={device.x + 25}
                                            y={device.y - 21}
                                            textAnchor="middle"
                                            fontSize="8"
                                            fill="white"
                                            className="pointer-events-none font-bold"
                                        >
                                            {device.details.load}
                                        </text>
                                    </g>
                                )
                            })}
                        </svg>
                    </div>
                </CardContent>
            </Card>

            {/* Device Details Dialog */}
            <Dialog open={!!selectedDevice} onOpenChange={() => setSelectedDevice(null)}>
                <DialogContent className="max-w-2xl">
                    {selectedDevice && (
                        <>
                            <DialogHeader>
                                <DialogTitle className="flex items-center gap-3">
                                    {(() => {
                                        const IconComponent = getTypeIcon(selectedDevice.type)
                                        return <IconComponent className="h-6 w-6" />
                                    })()}
                                    {selectedDevice.name}
                                    <Badge variant={selectedDevice.status === "Online" ? "default" : "secondary"}>
                                        {selectedDevice.status}
                                    </Badge>
                                </DialogTitle>
                            </DialogHeader>

                            <div className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div>
                                        <h4 className="font-medium mb-2">Device Information</h4>
                                        <div className="space-y-1 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Device ID:</span>
                                                <span className="font-medium">{selectedDevice.id}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">IP Address:</span>
                                                <span className="font-medium font-mono">{selectedDevice.details.ip}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Type:</span>
                                                <span className="font-medium">{selectedDevice.type}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Status:</span>
                                                <span className={`font-medium ${selectedDevice.status === "Online" ? "text-green-600" : "text-yellow-600"}`}>
                                                    {selectedDevice.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-medium mb-2">Network Metrics</h4>
                                        <div className="space-y-1 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Uptime:</span>
                                                <span className="font-medium text-green-600">{selectedDevice.details.uptime}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Latency:</span>
                                                <span className="font-medium">{selectedDevice.details.latency}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Connections:</span>
                                                <span className="font-medium">{selectedDevice.connections.length}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <Separator />

                                <div className="space-y-3">
                                    <h4 className="font-medium">Performance Metrics</h4>
                                    <div className="space-y-3">
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-muted-foreground">CPU Usage</span>
                                                <span className="font-medium">{selectedDevice.details.cpu}%</span>
                                            </div>
                                            <Progress value={selectedDevice.details.cpu} className="h-2" />
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-muted-foreground">Memory Usage</span>
                                                <span className="font-medium">{selectedDevice.details.memory}%</span>
                                            </div>
                                            <Progress value={selectedDevice.details.memory} className="h-2" />
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-muted-foreground">Overall Load</span>
                                                <span className="font-medium">{selectedDevice.details.load}%</span>
                                            </div>
                                            <Progress value={selectedDevice.details.load} className="h-2" />
                                        </div>
                                    </div>
                                </div>

                                <Separator />

                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm">
                                        <Info className="h-4 w-4 mr-2" />
                                        View Logs
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        Run Diagnostics
                                    </Button>
                                    <Button variant="outline" size="sm">
                                        Configure
                                    </Button>
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    )
}