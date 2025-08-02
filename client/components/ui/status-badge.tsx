import { cn } from "@/lib/utils";
import { Clock, CheckCircle, AlertTriangle, Flag } from "lucide-react";

export type StatusType = "reported" | "progress" | "resolved" | "flagged";

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
  showIcon?: boolean;
  size?: "sm" | "md" | "lg";
}

const statusConfig = {
  reported: {
    label: "Reported",
    icon: AlertTriangle,
    className: "bg-status-reported text-white",
  },
  progress: {
    label: "In Progress", 
    icon: Clock,
    className: "bg-status-progress text-white",
  },
  resolved: {
    label: "Resolved",
    icon: CheckCircle,
    className: "bg-status-resolved text-white",
  },
  flagged: {
    label: "Flagged",
    icon: Flag,
    className: "bg-status-flagged text-white",
  },
};

const sizeConfig = {
  sm: "px-2 py-1 text-xs",
  md: "px-3 py-1.5 text-sm", 
  lg: "px-4 py-2 text-base",
};

export function StatusBadge({ 
  status, 
  className, 
  showIcon = true, 
  size = "md" 
}: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.icon;
  
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-medium rounded-full",
        config.className,
        sizeConfig[size],
        className
      )}
    >
      {showIcon && <Icon className={cn("shrink-0", size === "sm" ? "w-3 h-3" : "w-4 h-4")} />}
      {config.label}
    </span>
  );
}
