import { AlertTriangle, Shield, Network, Activity, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar } from "recharts"

const securityMetrics = [
  {
    title: "Threats Detected",
    value: "127",
    change: "+12%",
    trend: "up",
    icon: AlertTriangle,
    color: "text-destructive"
  },
  {
    title: "Network Health",
    value: "98.5%",
    change: "+0.3%",
    trend: "up",
    icon: Network,
    color: "text-green-600"
  },
  {
    title: "Active Connections",
    value: "2,847",
    change: "-5%",
    trend: "down",
    icon: Activity,
    color: "text-blue-600"
  },
  {
    title: "Security Score",
    value: "94/100",
    change: "+2pts",
    trend: "up",
    icon: Shield,
    color: "text-primary"
  }
]

const threatData = [
  { time: '00:00', threats: 4 },
  { time: '04:00', threats: 7 },
  { time: '08:00', threats: 12 },
  { time: '12:00', threats: 8 },
  { time: '16:00', threats: 15 },
  { time: '20:00', threats: 6 },
]

const networkTraffic = [
  { time: '00:00', inbound: 45, outbound: 32 },
  { time: '04:00', inbound: 52, outbound: 38 },
  { time: '08:00', inbound: 78, outbound: 65 },
  { time: '12:00', inbound: 95, outbound: 82 },
  { time: '16:00', inbound: 88, outbound: 75 },
  { time: '20:00', inbound: 62, outbound: 48 },
]

const recentThreats = [
  { type: "Malware", severity: "High", source: "192.168.1.45", time: "2 min ago", status: "Blocked" },
  { type: "DDoS Attempt", severity: "Critical", source: "External", time: "5 min ago", status: "Mitigated" },
  { type: "Phishing", severity: "Medium", source: "Email Gateway", time: "12 min ago", status: "Quarantined" },
  { type: "Port Scan", severity: "Low", source: "10.0.0.23", time: "18 min ago", status: "Monitored" },
]

export function DashboardOverview() {
  return (
    <div className="space-y-8">
      {/* Enhanced header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Security Dashboard</h1>
        <p className="text-muted-foreground text-lg">
          Real-time network security monitoring and threat intelligence
        </p>
      </div>

      {/* Enhanced metrics grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {securityMetrics.map((metric) => {
          const Icon = metric.icon
          const TrendIcon = metric.trend === "up" ? TrendingUp : TrendingDown
          return (
            <Card key={metric.title} className="relative overflow-hidden shadow-security hover:shadow-security-lg transition-all duration-300 group">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  {metric.title}
                </CardTitle>
                <div className="p-2 rounded-lg bg-primary/10">
                  <Icon className={`h-5 w-5 ${metric.color}`} />
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="text-3xl font-bold mb-2">{metric.value}</div>
                <div className="flex items-center gap-2 text-sm">
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${
                    metric.trend === "up" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : 
                    "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                  }`}>
                    <TrendIcon className="h-3 w-3" />
                    <span className="font-medium">{metric.change}</span>
                  </div>
                  <span className="text-muted-foreground">vs last week</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Enhanced charts section */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-security">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Threat Detection (24h)</CardTitle>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-red-500"></div>
                <span>Active Monitoring</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={threatData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="time" 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="threats" 
                  stroke="hsl(var(--destructive))" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: "hsl(var(--destructive))" }}
                  activeDot={{ r: 6, fill: "hsl(var(--destructive))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-security">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Network Traffic</CardTitle>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-sm bg-primary"></div>
                  <span className="text-muted-foreground">Inbound</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-sm bg-chart-2"></div>
                  <span className="text-muted-foreground">Outbound</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={networkTraffic} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="time" 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Bar dataKey="inbound" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                <Bar dataKey="outbound" fill="hsl(var(--chart-2))" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Enhanced security events */}
      <Card className="shadow-security">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">Recent Security Events</CardTitle>
            <Badge variant="outline" className="text-xs">
              Live Feed
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentThreats.map((threat, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors duration-200 group">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${
                      threat.severity === "Critical" ? "bg-red-500" :
                      threat.severity === "High" ? "bg-orange-500" :
                      threat.severity === "Medium" ? "bg-yellow-500" : "bg-green-500"
                    }`} />
                    <span className="font-semibold">{threat.type}</span>
                    <Badge 
                      className={`text-xs ${
                        threat.severity === "Critical" ? "status-critical" :
                        threat.severity === "High" ? "status-high" :
                        threat.severity === "Medium" ? "status-medium" : "status-low"
                      }`}
                    >
                      {threat.severity}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground font-mono">
                    <span className="font-medium">Source:</span> {threat.source} • <span className="font-medium">Time:</span> {threat.time}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge 
                    variant={threat.status === "Blocked" || threat.status === "Mitigated" ? "default" : "secondary"}
                    className="font-medium"
                  >
                    {threat.status}
                  </Badge>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Enhanced status cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="shadow-security hover:shadow-security-lg transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <CardTitle className="text-base font-semibold">Firewall Status</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Active Rules</span>
              <span className="font-bold text-lg">1,247</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Efficiency</span>
                <span className="font-medium text-green-600">85%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
                All systems operational
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-security hover:shadow-security-lg transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <AlertTriangle className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <CardTitle className="text-base font-semibold">Intrusion Detection</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Signatures</span>
              <span className="font-bold text-lg">45,892</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Coverage</span>
                <span className="font-medium text-green-600">98%</span>
              </div>
              <Progress value={98} className="h-2" />
            </div>
            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-500"></div>
                Updated 2h ago
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-security hover:shadow-security-lg transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                <Network className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <CardTitle className="text-base font-semibold">VPN Status</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Active Sessions</span>
              <span className="font-bold text-lg">156</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Capacity Used</span>
                <span className="font-medium text-orange-600">62%</span>
              </div>
              <Progress value={62} className="h-2" />
            </div>
            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-orange-500"></div>
                Moderate load
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}