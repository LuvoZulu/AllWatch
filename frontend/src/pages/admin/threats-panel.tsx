import { Search, Filter, MoreHorizontal, Eye, Shield, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const threats = [
    {
        id: "THR-001",
        type: "Malware",
        severity: "Critical",
        source: "192.168.1.45",
        target: "Web Server",
        status: "Active",
        detected: "2024-01-15 14:32:15",
        description: "Trojan.GenKD detected in system32 directory"
    },
    {
        id: "THR-002",
        type: "Phishing",
        severity: "High",
        source: "email-gateway",
        target: "Multiple Users",
        status: "Quarantined",
        detected: "2024-01-15 14:28:42",
        description: "Suspicious email with malicious attachment blocked"
    },
    {
        id: "THR-003",
        type: "DDoS",
        severity: "Critical",
        source: "External",
        target: "Web Services",
        status: "Mitigated",
        detected: "2024-01-15 14:15:33",
        description: "High volume traffic detected from multiple sources"
    },
    {
        id: "THR-004",
        type: "Port Scan",
        severity: "Medium",
        source: "10.0.0.23",
        target: "Internal Network",
        status: "Monitoring",
        detected: "2024-01-15 14:10:18",
        description: "Sequential port scanning activity detected"
    },
    {
        id: "THR-005",
        type: "Brute Force",
        severity: "High",
        source: "203.145.67.89",
        target: "SSH Service",
        status: "Blocked",
        detected: "2024-01-15 13:55:27",
        description: "Multiple failed login attempts on SSH service"
    },
    {
        id: "THR-006",
        type: "SQL Injection",
        severity: "High",
        source: "Web Application",
        target: "Database",
        status: "Blocked",
        detected: "2024-01-15 13:42:11",
        description: "Malicious SQL query attempt blocked by WAF"
    },
    {
        id: "THR-007",
        type: "Unauthorized Access",
        severity: "Medium",
        source: "Internal",
        target: "File Server",
        status: "Investigating",
        detected: "2024-01-15 13:35:44",
        description: "Unusual file access pattern detected"
    }
]

const getSeverityColor = (severity: string) => {
    switch (severity) {
        case "Critical": return "destructive"
        case "High": return "destructive"
        case "Medium": return "secondary"
        case "Low": return "outline"
        default: return "outline"
    }
}

const getStatusColor = (status: string) => {
    switch (status) {
        case "Active": return "destructive"
        case "Blocked": return "default"
        case "Mitigated": return "default"
        case "Quarantined": return "secondary"
        case "Monitoring": return "outline"
        case "Investigating": return "secondary"
        default: return "outline"
    }
}

export function ThreatsPanel() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold">Threat Management</h2>
                    <p className="text-muted-foreground">Monitor and manage security threats across your network</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline">
                        <Shield className="h-4 w-4 mr-2" />
                        Auto-Remediate
                    </Button>
                    <Button>
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Create Alert
                    </Button>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search threats..." className="pl-9" />
                </div>
                <Select defaultValue="all">
                    <SelectTrigger className="w-[150px]">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Severities</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                </Select>
                <Select defaultValue="all">
                    <SelectTrigger className="w-[150px]">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="blocked">Blocked</SelectItem>
                        <SelectItem value="mitigated">Mitigated</SelectItem>
                        <SelectItem value="quarantined">Quarantined</SelectItem>
                    </SelectContent>
                </Select>
                <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    More Filters
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Active Threats</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Threat ID</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Severity</TableHead>
                                <TableHead>Source</TableHead>
                                <TableHead>Target</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Detected</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {threats.map((threat) => (
                                <TableRow key={threat.id}>
                                    <TableCell className="font-medium">{threat.id}</TableCell>
                                    <TableCell>{threat.type}</TableCell>
                                    <TableCell>
                                        <Badge variant={getSeverityColor(threat.severity)}>
                                            {threat.severity}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="font-mono text-sm">{threat.source}</TableCell>
                                    <TableCell>{threat.target}</TableCell>
                                    <TableCell>
                                        <Badge variant={getStatusColor(threat.status)}>
                                            {threat.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm">{threat.detected}</TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>
                                                    <Eye className="h-4 w-4 mr-2" />
                                                    View Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    <Shield className="h-4 w-4 mr-2" />
                                                    Block Source
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    <AlertTriangle className="h-4 w-4 mr-2" />
                                                    Create Alert
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>Threat Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-sm">Critical</span>
                                <span className="text-sm font-medium text-destructive">2</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">High</span>
                                <span className="text-sm font-medium text-destructive">3</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Medium</span>
                                <span className="text-sm font-medium">2</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Low</span>
                                <span className="text-sm font-medium">0</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Top Attack Types</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-sm">Malware</span>
                                <span className="text-sm font-medium">35%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Phishing</span>
                                <span className="text-sm font-medium">28%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">DDoS</span>
                                <span className="text-sm font-medium">22%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Brute Force</span>
                                <span className="text-sm font-medium">15%</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Response Times</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-sm">Avg Detection</span>
                                <span className="text-sm font-medium">2.3 min</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Avg Response</span>
                                <span className="text-sm font-medium">5.7 min</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">Avg Resolution</span>
                                <span className="text-sm font-medium">18.4 min</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm">SLA Compliance</span>
                                <span className="text-sm font-medium text-green-600">94%</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}