import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsWidgetProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend: string;
  variant: "primary" | "success" | "threat" | "warning";
}

const variantStyles = {
  primary: {
    gradient: "bg-gradient-primary",
    shadow: "shadow-primary",
    iconBg: "bg-primary/20",
    iconColor: "text-primary",
    trendColor: "text-primary"
  },
  success: {
    gradient: "bg-gradient-success",
    shadow: "shadow-success",
    iconBg: "bg-success/20",
    iconColor: "text-success",
    trendColor: "text-success"
  },
  threat: {
    gradient: "bg-gradient-threat",
    shadow: "shadow-threat",
    iconBg: "bg-destructive/20",
    iconColor: "text-destructive",
    trendColor: "text-destructive"
  },
  warning: {
    gradient: "bg-gradient-warning",
    shadow: "shadow-warning",
    iconBg: "bg-warning/20",
    iconColor: "text-warning",
    trendColor: "text-warning"
  }
};

export function StatsWidget({ title, value, icon: Icon, trend, variant }: StatsWidgetProps) {
  const styles = variantStyles[variant];
  const isPositive = trend.startsWith("+");
  const isNegative = trend.startsWith("-");

  return (
    <Card className={cn(
      "relative overflow-hidden border-border/50 bg-card/95 backdrop-blur-sm transition-smooth hover:scale-105",
      styles.shadow
    )}>
      {/* Gradient Border */}
      <div className={cn("absolute inset-0 opacity-20", styles.gradient)} />
      <div className="relative p-6">
        <div className="flex items-center justify-between">
          <div className={cn("p-3 rounded-lg", styles.iconBg)}>
            <Icon className={cn("w-6 h-6", styles.iconColor)} />
          </div>
          <Badge 
            variant="secondary" 
            className={cn(
              "border-0 font-medium",
              isPositive && "bg-success/20 text-success",
              isNegative && variant === "warning" ? "bg-success/20 text-success" : "",
              isNegative && variant !== "warning" ? "bg-destructive/20 text-destructive" : "",
              !isPositive && !isNegative && "bg-muted/20 text-muted-foreground"
            )}
          >
            {trend}
          </Badge>
        </div>
        <div className="mt-4">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
        </div>
      </div>
    </Card>
  );
}