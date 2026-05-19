import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Bus,
  Activity,
  Zap,
  Phone,
  Trash2,
  Trees,
  LucideIcon
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const iconMap: Record<string, LucideIcon> = {
  Bus,
  Activity,
  Zap,
  Phone,
  Trash2,
  Trees
};

interface ServiceCardProps {
  service: {
    id: number;
    name: string;
    description: string;
    icon: string;
    category: string;
    route?: string;
  };
  index: number;
}

const ServiceCard = ({ service, index }: ServiceCardProps) => {
  const Icon = iconMap[service.icon] || Bus;

  const categoryColors: Record<string, string> = {
    transport: "from-info to-primary",
    healthcare: "from-destructive to-accent",
    utilities: "from-warning to-accent",
    emergency: "from-destructive to-warning",
    recreation: "from-success to-primary"
  };

  const gradientClass = categoryColors[service.category] || "from-primary to-info";

  const CardWrapper = service.route
    ? ({ children }: { children: React.ReactNode }) => <Link to={service.route!}>{children}</Link>
    : ({ children }: { children: React.ReactNode }) => <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, type: 'spring', stiffness: 100 }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <CardWrapper>
        <Card className="h-full overflow-hidden bg-card border-2 border-border shadow-md hover:shadow-xl hover:border-primary/50 transition-all duration-400 cursor-pointer group">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradientClass} flex items-center justify-center mb-5 shadow-glow group-hover:scale-110 group-hover:rotate-3 transition-transform duration-400`}>
              <Icon className="w-8 h-8 text-white relative z-10" />
            </div>
            <h3 className="font-display font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">
              {service.name}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {service.description}
            </p>
          </CardContent>
        </Card>
      </CardWrapper>
    </motion.div>
  );
};

export default ServiceCard;
