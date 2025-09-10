import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertTriangle, MapPin, Clock, User, Shield } from "lucide-react";

const suspiciousActivities = [
  {
    id: 1,
    user: "admin@company.com",
    ip: "192.168.1.105",
    location: "Moscow, Russia",
    activity: "Multiple failed logins",
    threatType: "Brute Force",
    confidence: 95,
    attempts: 847,
    lastSeen: "2 min ago",
    severity: "high"
  },
  {
    id: 2,
    user: "john.doe",
    ip: "10.0.0.45",
    location: "Internal Network",
    activity: "Privilege escalation attempt",
    threatType: "Unauthorized Access",
    confidence: 92,
    attempts: 12,
    lastSeen: "5 min ago",
    severity: "high"
  },
  {
    id: 3,
    user: "sarah.wilson",
    ip: "203.45.67.89",
    location: "Beijing, China",
    activity: "Unusual file access pattern",
    threatType: "Data Exfiltration",
    confidence: 78,
    attempts: 156,
    lastSeen: "8 min ago",
    severity: "medium"
  },
  {
    id: 4,
    user: "api_service",
    ip: "172.16.0.234",
    location: "São Paulo, Brazil",
    activity: "Abnormal API requests",
    threatType: "Bot Activity",
    confidence: 84,
    attempts: 2341,
    lastSeen: "12 min ago",
    severity: "medium"
  },
  {
    id: 5,
    user: "guest_user",
    ip: "45.123.78.90",
    location: "Lagos, Nigeria",
    activity: "Port scanning detected",
    threatType: "Reconnaissance",
    confidence: 89,
    attempts: 567,
    lastSeen: "15 min ago",
    severity: "high"
  }
];

const severityConfig = {
  high: "bg-destructive/20 text-destructive border-destructive/30",
  medium: "bg-warning/20 text-warning border-warning/30",
  low: "bg-success/20 text-success border-success/30"
};

const threatTypeColors = {
  "Brute Force": "bg-destructive/10 text-destructive",
  "Unauthorized Access": "bg-warning/10 text-warning",
  "Data Exfiltration": "bg-purple-500/10 text-purple-400",
  "Bot Activity": "bg-blue-500/10 text-blue-400",
  "Reconnaissance": "bg-orange-500/10 text-orange-400"
};

export function SuspiciousActivityTable() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-destructive/20">
            <AlertTriangle className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">Suspicious Activity Monitor</h3>
            <p className="text-sm text-muted-foreground">Users and IPs flagged by AI analysis</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="border-primary/20 hover:bg-primary/10">
          Export Report
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50">
              <TableHead className="text-muted-foreground">User/Entity</TableHead>
              <TableHead className="text-muted-foreground">IP Address</TableHead>
              <TableHead className="text-muted-foreground">Location</TableHead>
              <TableHead className="text-muted-foreground">Activity</TableHead>
              <TableHead className="text-muted-foreground">Threat Type</TableHead>
              <TableHead className="text-muted-foreground">Confidence</TableHead>
              <TableHead className="text-muted-foreground">Attempts</TableHead>
              <TableHead className="text-muted-foreground">Last Seen</TableHead>
              <TableHead className="text-muted-foreground">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {suspiciousActivities.map((activity) => (
              <TableRow key={activity.id} className="border-border/30 hover:bg-secondary/20">
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded bg-primary/20">
                      <User className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span className="font-medium text-foreground">{activity.user}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <code className="text-sm bg-secondary/50 px-2 py-1 rounded text-accent">
                    {activity.ip}
                  </code>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{activity.location}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-foreground">{activity.activity}</span>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={threatTypeColors[activity.threatType as keyof typeof threatTypeColors]}
                  >
                    {activity.threatType}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.confidence >= 90 ? 'bg-destructive' :
                      activity.confidence >= 80 ? 'bg-warning' : 'bg-success'
                    }`} />
                    <Badge 
                      variant="outline" 
                      className={severityConfig[activity.severity as keyof typeof severityConfig]}
                    >
                      {activity.confidence}%
                    </Badge>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="font-mono text-sm text-foreground">
                    {activity.attempts.toLocaleString()}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{activity.lastSeen}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" className="h-7 px-2 border-primary/20 hover:bg-primary/10">
                      <Shield className="w-3 h-3" />
                    </Button>
                    <Button size="sm" variant="outline" className="h-7 px-2 border-destructive/20 hover:bg-destructive/10">
                      Block
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}