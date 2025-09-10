import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, TrendingUp, AlertTriangle, Shield } from "lucide-react";

const insights = [
  {
    id: 1,
    type: "threat",
    title: "Brute Force Attack Detected",
    description: "Multiple failed login attempts from IP 192.168.1.105. Pattern suggests automated attack.",
    confidence: 95,
    timestamp: "2 minutes ago",
    severity: "high"
  },
  {
    id: 2,
    type: "anomaly",
    title: "Unusual Network Traffic",
    description: "Spike in outbound connections from server SRV-001 detected at 14:23 UTC.",
    confidence: 87,
    timestamp: "5 minutes ago",
    severity: "medium"
  },
  {
    id: 3,
    type: "pattern",
    title: "Geographic Anomaly",
    description: "Login attempt from unusual location (Russia) for user admin@company.com.",
    confidence: 78,
    timestamp: "8 minutes ago",
    severity: "medium"
  },
  {
    id: 4,
    type: "behavior",
    title: "Account Privilege Escalation",
    description: "User john.doe attempted to access restricted resources multiple times.",
    confidence: 92,
    timestamp: "12 minutes ago",
    severity: "high"
  }
];

const severityConfig = {
  high: {
    badge: "bg-destructive/20 text-destructive border-destructive/30",
    icon: AlertTriangle,
    color: "text-destructive"
  },
  medium: {
    badge: "bg-warning/20 text-warning border-warning/30",
    icon: TrendingUp,
    color: "text-warning"
  },
  low: {
    badge: "bg-success/20 text-success border-success/30",
    icon: Shield,
    color: "text-success"
  }
};

export function AIInsights() {
  return (
    <Card className="p-6 shadow-card border-border/50 bg-card/95 backdrop-blur-sm h-[800px] flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/20">
          <Brain className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground">AI Security Insights</h3>
          <p className="text-sm text-muted-foreground">Real-time threat analysis</p>
        </div>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto min-h-0">
        {insights.map((insight) => {
          const config = severityConfig[insight.severity as keyof typeof severityConfig];
          const Icon = config.icon;

          return (
            <div
              key={insight.id}
              className="p-4 rounded-lg bg-secondary/30 border border-border/30 transition-smooth hover:bg-secondary/50"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${config.color}`} />
                  <h4 className="font-medium text-foreground text-sm">{insight.title}</h4>
                </div>
                <Badge className={config.badge}>
                  {insight.confidence}% confident
                </Badge>
              </div>
              
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                {insight.description}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{insight.timestamp}</span>
                <Badge 
                  variant="outline" 
                  className={`text-xs capitalize ${config.badge}`}
                >
                  {insight.severity}
                </Badge>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
        <div className="flex items-center gap-2 mb-2">
          <Brain className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">AI Summary</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Detected 4 high-priority security events in the last hour. 
          Recommend immediate review of brute force attacks and privilege escalation attempts.
        </p>
      </div>
    </Card>
  );
}