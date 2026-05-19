import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useAuth } from "@/contexts/AuthContext";
import {
  MapPin,
  ArrowRight,
  Shield,
  Phone,
  Bell,
  FileWarning,
  LayoutGrid,
  AlertTriangle
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ServiceCard from "@/components/ServiceCard";
import AnnouncementCard from "@/components/AnnouncementCard";
import { services, announcements, emergencyContacts } from "@/data/mockData";

const Index = () => {
  const { user } = useAuth();
  const [areaAlerts, setAreaAlerts] = useState<any[]>([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      if (!user?.location) return;
      try {
        const response = await axios.get("http://localhost:5000/api/complaints");
        const alerts = response.data.filter((c: any) => 
          c.status !== "resolved" && 
          c.location?.toLowerCase().includes(user.location.toLowerCase())
        );
        setAreaAlerts(alerts);
      } catch (error) {
        console.error("Failed to fetch alerts", error);
      }
    };
    fetchAlerts();
  }, [user]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-hero text-white overflow-hidden border-b border-indigo-500/20 shadow-lg">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="container mx-auto px-4 py-20 md:py-28 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-indigo-600 rounded-full px-4 py-2 mb-6 border border-white/20"
            >
              <Shield className="w-4 h-4 text-white" />
              <span className="text-sm font-bold text-white">Your Smart City Companion</span>
            </motion.div>

            <h1 className="font-display text-4xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-md">
              City Services at Your{" "}
              <span className="text-white/90 underline decoration-indigo-400 underline-offset-4">Fingertips</span>
            </h1>

            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl">
              Access transport, healthcare, utilities, and emergency services.
              Report issues, track complaints, and stay informed with real-time city updates.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/map">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary shadow-xl font-black border-2 border-primary/20">
                  <MapPin className="w-5 h-5 mr-2" />
                  View City Map
                </Button>
              </Link>
              <Link to="/report">
                <Button size="lg" className="bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl font-black border-2 border-indigo-400">
                  <FileWarning className="w-5 h-5 mr-2" />
                  Report an Issue
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="hsl(var(--background))"
            />
          </svg>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="container mx-auto px-4 -mt-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: MapPin, label: "City Map", to: "/map", color: "from-blue-700 to-indigo-900" },
            { icon: FileWarning, label: "Report Issue", to: "/report", color: "from-orange-600 to-red-800" },
            { icon: Bell, label: "Alerts", to: "/announcements", color: "from-red-600 to-rose-900" },
            { icon: LayoutGrid, label: "All Services", to: "#services", color: "from-indigo-600 to-blue-900" },
          ].map((action, index) => (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              {action.to.startsWith('#') ? (
                <a href={action.to} className="block" onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(action.to.substring(1))?.scrollIntoView({ behavior: 'smooth' });
                }}>
                  <div className={`bg-gradient-to-br ${action.color} rounded-xl p-4 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer`}>
                    <action.icon className="w-6 h-6 mb-2" />
                    <span className="font-bold text-sm">{action.label}</span>
                  </div>
                </a>
              ) : (
                <Link to={action.to} className="block">
                  <div className={`bg-gradient-to-br ${action.color} rounded-xl p-4 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer`}>
                    <action.icon className="w-6 h-6 mb-2" />
                    <span className="font-medium text-sm">{action.label}</span>
                  </div>
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Alerts Near You */}
      {user && areaAlerts.length > 0 && (
        <section className="container mx-auto px-4 pt-16">
          <div className="bg-destructive/10 border-l-4 border-destructive p-6 rounded-r-xl shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <FileWarning className="w-8 h-8 text-destructive animate-pulse" />
              <div>
                <h2 className="text-2xl font-bold text-destructive">Alerts near {user.location}</h2>
                <p className="text-sm text-destructive/80 font-medium">Active issues reported in your area.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {areaAlerts.map(alert => (
                <div key={alert.id} className="bg-card p-5 rounded-xl shadow-lg border-2 border-border/50 hover:border-destructive/30 transition-all duration-300">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs font-black uppercase text-destructive bg-destructive/10 px-3 py-1.5 rounded-full flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {alert.category || "Alert"}
                    </span>
                    <span className="text-[11px] text-muted-foreground font-black bg-muted px-2 py-1 rounded-md">{alert.createdAt}</span>
                  </div>
                  <p className="text-sm font-semibold mb-2 text-foreground">{alert.message}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {alert.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services Section */}
      <section id="services" className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            City Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Access all essential city services from one place. From public transport to healthcare,
            we've got you covered.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </section>

      {/* Announcements Section */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                Latest Announcements
              </h2>
              <p className="text-muted-foreground">
                Stay updated with important city notices
              </p>
            </div>
            <Link to="/announcements">
              <Button variant="outline">
                View All
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>

          <div className="space-y-4">
            {announcements.map((announcement, index) => (
              <AnnouncementCard key={announcement.id} announcement={announcement} index={index} />
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="gradient-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-4 drop-shadow-sm">
              Ready to Get Started?
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto font-medium">
              Sign up to report issues, track complaints, and get personalized city updates.
            </p>
            <Link to="/login">
              <Button size="lg" className="bg-white text-indigo-950 hover:bg-indigo-50 shadow-2xl font-black border-2 border-indigo-200">
                Create Free Account
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
