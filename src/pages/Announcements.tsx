import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnnouncementCard from "@/components/AnnouncementCard";
import { Badge } from "@/components/ui/badge";
import axios from "axios";
import { useAuth } from "@/contexts/AuthContext";
import { AlertCircle, Shield, Users, Bell } from "lucide-react";

const Announcements = () => {
  const { user } = useAuth();
  const [combinedAlerts, setCombinedAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllAlerts = async () => {
      try {
        setLoading(true);
        // 1. Fetch official announcements
        const annResponse = await axios.get("http://localhost:5000/api/announcements");
        const officialAnnouncements = annResponse.data.map((a: any) => ({
          ...a,
          source: "official",
          priority: a.type === "alert" ? 1 : a.type === "warning" ? 2 : 3
        }));

        // 2. Fetch ALL community complaints
        const compResponse = await axios.get(`http://localhost:5000/api/complaints`);
        const communityAlerts = compResponse.data
          .filter((c: any) => c.status !== "resolved")
          .map((c: any) => {
            const isNeighbor = user?.location && c.location?.toLowerCase().includes(user.location.toLowerCase());
            return {
              id: `community-${c.id}`,
              title: `${c.category.toUpperCase()} in ${c.location}`,
              description: c.message,
              type: c.priority === "high" ? "alert" : "warning",
              createdAt: c.createdAt,
              source: isNeighbor ? "neighbor" : "community",
              username: c.username,
              location: c.location,
              priority: isNeighbor ? (c.priority === "high" ? 1 : 2) : (c.priority === "high" ? 3 : 4)
            };
          });

        // 3. Combine with Official Announcements
        const combined = [...officialAnnouncements, ...communityAlerts];
        
        // Deduplication based on description
        const seenDescriptions = new Set();
        const uniqueAlerts = combined.filter(alert => {
          const key = `${alert.description}-${alert.location || 'official'}`;
          if (seenDescriptions.has(key)) return false;
          seenDescriptions.add(key);
          return true;
        });

        // 4. Sort: Official First -> Neighbor -> Others (by priority then date)
        uniqueAlerts.sort((a, b) => {
          // Official source gets a virtual priority boost
          const aSourceScore = a.source === "official" ? 0 : a.source === "neighbor" ? 1 : 2;
          const bSourceScore = b.source === "official" ? 0 : b.source === "neighbor" ? 1 : 2;
          
          if (aSourceScore !== bSourceScore) return aSourceScore - bSourceScore;
          if (a.priority !== b.priority) return a.priority - b.priority;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });

        setCombinedAlerts(uniqueAlerts);
      } catch (error) {
        console.error("Error fetching alerts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllAlerts();
  }, [user]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="gradient-hero text-white py-16 border-b border-indigo-500/20 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
            <Bell className="w-48 h-48" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-white" />
                <span className="text-white/80 font-bold uppercase tracking-widest text-sm">Official Alert Hub</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-md">
              City & Neighbor <span className="text-white underline decoration-white/30 underline-offset-8">Alerts</span>
            </h1>
            <p className="text-lg text-white/80 max-w-2xl font-medium">
              Stay safe with the latest official notices and real-time reports from your neighbors in {user?.location || "the city"}.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Legend / Tabs */}
          <div className="flex gap-4 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100">
                <Shield className="w-4 h-4 text-indigo-600" />
                <span className="text-sm font-bold text-indigo-900">Official</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-100">
                <Users className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-bold text-emerald-900">Neighbor</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-200">
                <Users className="w-4 h-4 text-slate-500" />
                <span className="text-sm font-bold text-slate-700">City-wide</span>
            </div>
          </div>

          <div className="space-y-6">
            {loading ? (
              <div className="grid gap-4">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-32 bg-slate-100 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : combinedAlerts.length === 0 ? (
              <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
                <AlertCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900">All quiet for now</h3>
                <p className="text-slate-500">No active alerts or neighborhood reports found.</p>
              </div>
            ) : (
              <AnimatePresence>
                {combinedAlerts.map((alert: any, index: number) => (
                  <div key={alert.id} className="relative group">
                    <div className={`absolute -left-2 top-0 bottom-0 w-1.5 rounded-full transition-all group-hover:w-2 ${
                        alert.source === "official" ? "bg-indigo-600" : 
                        alert.source === "neighbor" ? "bg-emerald-500" : "bg-slate-400"
                    }`} />
                    <AnnouncementCard
                      announcement={alert}
                      index={index}
                    />
                    {(alert.source === "neighbor" || alert.source === "community") && (
                        <div className="absolute top-4 right-4 z-10 pointer-events-none">
                            <Badge variant="outline" className={`bg-white/90 backdrop-blur-sm font-bold ${
                                alert.source === "neighbor" ? "border-emerald-200 text-emerald-600" : "border-slate-200 text-slate-500"
                            }`}>
                                {alert.source === "neighbor" ? "NEIGHBOR" : "CITY REPORT"}
                            </Badge>
                        </div>
                    )}
                  </div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Announcements;
