import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { StatsWidget } from "./StatsWidget";
import { ThreatChart } from "./ThreatChart";
import { ChatWindow } from "./ChatWindow";
import { SuspiciousActivityTable } from "./SuspiciousActivityTable";
import { AIInsights } from "./AIInsights";
import { Badge } from "@/components/ui/badge";
import { Shield, AlertTriangle, CheckCircle, Activity } from "lucide-react";

export function Dashboard() {
  const [stats, setStats] = useState({
    totalLogs: 158742,
    normalLogs: 142891,
    threats: 15621,
    falsePositives: 230
  });

  const [isLive, setIsLive] = useState(true);

  // Simulate real-time updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setStats(prev => ({
        totalLogs: prev.totalLogs + Math.floor(Math.random() * 50),
        normalLogs: prev.normalLogs + Math.floor(Math.random() * 40),
        threats: prev.threats + Math.floor(Math.random() * 5),
        falsePositives: prev.falsePositives + Math.floor(Math.random() * 2)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Wazuh AI Security Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">
              Real-time threat detection and analysis powered by AI
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge 
              variant={isLive ? "default" : "secondary"}
              className="bg-gradient-success text-success-foreground border-0"
            >
              <Activity className="w-3 h-3 mr-1" />
              {isLive ? "LIVE" : "PAUSED"}
            </Badge>
            <button
              onClick={() => setIsLive(!isLive)}
              className="px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-smooth"
            >
              {isLive ? "Pause" : "Resume"}
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsWidget
            title="Total Logs"
            value={stats.totalLogs.toLocaleString()}
            icon={Activity}
            trend="+12.5%"
            variant="primary"
          />
          <StatsWidget
            title="Normal Logs"
            value={stats.normalLogs.toLocaleString()}
            icon={CheckCircle}
            trend="+8.2%"
            variant="success"
          />
          <StatsWidget
            title="Threats Detected"
            value={stats.threats.toLocaleString()}
            icon={AlertTriangle}
            trend="+15.8%"
            variant="threat"
          />
          <StatsWidget
            title="False Positives"
            value={stats.falsePositives.toLocaleString()}
            icon={Shield}
            trend="-3.1%"
            variant="warning"
          />
        </div>

        {/* Chat Window */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <ChatWindow />
          </div>
          <div>
            <AIInsights />
          </div>
        </div>

        {/* Charts and Analysis Row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-3">
            <ThreatChart />
          </div>
        </div>

        {/* Suspicious Activity Table */}
        <Card className="p-6 shadow-card border-border/50 bg-card/95 backdrop-blur-sm">
          <SuspiciousActivityTable />
        </Card>
      </div>
    </div>
  );
}