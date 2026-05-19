import { motion } from "framer-motion";
import { AlertTriangle, Info, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AnnouncementCardProps {
  announcement: {
    id: number;
    title: string;
    description: string;
    type: string;
    createdAt: string;
    location?: string;
  };
  index: number;
}

const AnnouncementCard = ({ announcement, index }: AnnouncementCardProps) => {
  const typeConfig = {
    warning: {
      icon: AlertTriangle,
      badge: "warning" as const,
      border: "border-l-warning"
    },
    info: {
      icon: Info,
      badge: "info" as const,
      border: "border-l-info"
    },
    alert: {
      icon: AlertCircle,
      badge: "destructive" as const,
      border: "border-l-destructive"
    }
  };

  const config = typeConfig[announcement.type as keyof typeof typeConfig] || typeConfig.info;
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ scale: 1.01, x: 5 }}
      whileTap={{ scale: 0.99 }}
    >
      <Card className={`border-l-8 ${config.border} bg-card shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-border`}>
        <CardContent className="p-4 flex gap-4">
          <div className="flex-shrink-0 mt-1">
            <Icon className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div className="flex flex-col gap-1">
                <h4 className="font-bold text-base leading-tight">{(announcement as any).title}</h4>
                {(announcement as any).source === "neighbor" && (
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Reported by {(announcement as any).username || "Neighbor"}
                  </span>
                )}
              </div>
              <Badge variant={config.badge} className="text-[10px] h-5 px-2 font-bold uppercase">
                {(announcement as any).source === "official" ? ((announcement as any).department || "Official") : "Community"}
              </Badge>
            </div>
            {announcement.location && (
              <p className="text-[11px] font-bold text-primary mb-2 flex items-center gap-1 uppercase tracking-wider">
                📍 {announcement.location}
              </p>
            )}
            <p className="text-muted-foreground text-sm font-medium leading-relaxed">
              {announcement.description}
            </p>
            <span className="text-xs text-muted-foreground mt-2 block font-medium">
              {announcement.createdAt}
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AnnouncementCard;
