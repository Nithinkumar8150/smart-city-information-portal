import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  User,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertCircle,
  MapPin,
  Shield
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";

const Dashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [complaints, setComplaints] = useState<any[]>([]);
  const [areaAlerts, setAreaAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // 1. Fetch complaints
        const compResponse = await axios.get("http://localhost:5000/api/complaints");
        const apiData = compResponse.data;
        
        // Filter complaints for the logged-in user
        const userComplaints = apiData.filter((c: any) => c.userId === user?.id);
        setComplaints(userComplaints);
        
        // 2. Fetch official announcements
        const annResponse = await axios.get("http://localhost:5000/api/announcements");
        const majorAnnouncements = annResponse.data
          .filter((a: any) => a.type === "alert" || a.type === "warning")
          .map((a: any) => ({
            ...a,
            source: "official",
            reportedBy: "admin",
            message: a.title, // Map title to message for consistency
            category: a.type
          }));

        // 3. Find active alerts for the user's registered area from neighbors
        let neighborhoodAlerts = [];
        if (user?.location) {
          neighborhoodAlerts = apiData
            .filter((c: any) => 
              c.status !== "resolved" && 
              c.userId !== user.id &&
              c.location?.toLowerCase().includes(user.location.toLowerCase())
            )
            .map((c: any) => ({ ...c, source: "neighbor" }));
        }

        // 4. Combine Major Official + Neighbor alerts
        const combined = [...majorAnnouncements, ...neighborhoodAlerts];
        
        // Sort by date (newest first)
        combined.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        
        setAreaAlerts(combined);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchDashboardData();
      
      const interval = setInterval(async () => {
        fetchDashboardData();
        // Check for toast alerts for VERY new neighbor issues
        try {
          const response = await axios.get(`http://localhost:5000/api/complaints?area=${user.location}`);
          const data = response.data;
          const thirtyMinutesAgo = new Date(Date.now() - (30 * 60 * 1000));
          const newAlerts = data.filter((c: any) => {
            const createdAt = new Date(c.createdAt);
            return c.userId !== user.id && createdAt > thirtyMinutesAgo;
          });
          
          const toastedIds = JSON.parse(sessionStorage.getItem("toasted_alert_ids") || "[]");
          newAlerts.forEach((alert: any) => {
            if (!toastedIds.includes(alert.id)) {
              toast({
                title: `🚨 Neighbor Alert: ${alert.category.toUpperCase()}`,
                description: `${alert.message} in ${alert.location}`,
                variant: "destructive",
              });
              toastedIds.push(alert.id);
              sessionStorage.setItem("toasted_alert_ids", JSON.stringify(toastedIds));
            }
          });
        } catch (e) {}
      }, 10000);
      
      return () => clearInterval(interval);
    }
  }, [user]);

  const statusConfig = {
    pending: { color: "warning", icon: Clock, label: "Pending" },
    "in-progress": { color: "info", icon: AlertCircle, label: "In Progress" },
    resolved: { color: "success", icon: CheckCircle, label: "Resolved" },
    approved: { color: "success", icon: CheckCircle, label: "Approved" },
    rejected: { color: "destructive", icon: AlertCircle, label: "Rejected" },
  };

  const pendingCount = complaints.filter((c: any) => c.status === "pending").length;
  const resolvedCount = complaints.filter((c: any) => c.status === "resolved").length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="gradient-hero text-white py-12 border-b border-indigo-500/20 shadow-lg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center border-2 border-white/20 shadow-xl">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="font-display text-2xl md:text-4xl font-black tracking-tighter drop-shadow-md">
                Welcome, {user?.username || "Citizen"}!
              </h1>
              <p className="text-white font-bold text-lg">Manage your reports and track their status</p>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Reports", value: complaints.length, icon: MessageSquare },
            { label: "Pending", value: pendingCount, icon: Clock },
            { label: "Resolved", value: resolvedCount, icon: CheckCircle },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <Card className="border-2 border-border shadow-md bg-card hover:shadow-xl transition-all duration-300">
                <CardContent className="p-4">
                  <div className={`w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center mb-3 border border-white/10 shadow-md`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-3xl font-black font-display tracking-tight">{stat.value}</div>
                  <div className="text-sm text-foreground font-black uppercase tracking-wider">{stat.label}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        {/* Urgent Area Alert Banner */}
        {areaAlerts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8"
          >
            <div className="bg-destructive/10 border-2 border-destructive/20 rounded-2xl p-6 relative overflow-hidden flex flex-col md:flex-row items-center gap-6 shadow-lg">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <AlertCircle className="w-24 h-24 text-destructive" />
              </div>
              <div className="w-16 h-16 bg-destructive rounded-2xl flex items-center justify-center flex-shrink-0 animate-pulse shadow-lg">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1 text-center md:text-left z-10">
                <h2 className="text-2xl font-bold text-destructive mb-1">Active Alerts in {user?.location}</h2>
                <p className="text-destructive/80 font-medium">
                  There are {areaAlerts.length} active alerts in your neighborhood. Please exercise caution.
                </p>
              </div>
              <div className="flex gap-3 z-10">
                <Link to="/map">
                  <Button variant="destructive" className="shadow-md">View on Map</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Alerts in Your Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card className="shadow-lg border-2 border-border bg-card h-full">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
                <CardTitle className="flex items-center gap-2 text-xl font-black tracking-tight">
                  <AlertCircle className="w-6 h-6 text-primary" />
                  Live Community Feed: {user?.location}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                {loading ? (
                  <div className="text-center py-8 text-muted-foreground animate-pulse">Loading area feed...</div>
                ) : areaAlerts.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle className="w-12 h-12 text-success mx-auto mb-3 opacity-50" />
                    <p className="font-medium text-lg text-success">All Clear in {user?.location}!</p>
                    <p className="text-sm">No active reports currently visible.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {areaAlerts.map((alert: any, index: number) => (
                      <motion.div
                        key={`alert-${alert.id}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`overflow-hidden border-2 rounded-2xl bg-white shadow-sm hover:shadow-md transition-all duration-300 ${
                          alert.reportedBy === "admin" || alert.priority === "high" 
                            ? "border-destructive/30 ring-1 ring-destructive/10" 
                            : "border-border/50"
                        }`}
                      >
                        {alert.photo && (
                          <div className="w-full h-40 overflow-hidden relative">
                            <img src={alert.photo} alt="Issue Evidence" className="w-full h-full object-cover" />
                            <div className="absolute top-2 right-2">
                              <Badge variant={alert.priority === "high" ? "destructive" : "default"} className="shadow-lg">
                                {alert.priority === "high" ? "Urgent" : "Active"}
                              </Badge>
                            </div>
                          </div>
                        )}
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {alert.reportedBy === "admin" ? (
                                <Badge variant="destructive" className="flex items-center gap-1">
                                  <Shield className="w-3 h-3" /> OFFICIAL
                                </Badge>
                              ) : (
                                <Badge variant="secondary" className="flex items-center gap-1">
                                  <User className="w-3 h-3" /> Citizen: {alert.username || "Anonymous"}
                                </Badge>
                              )}
                              <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
                                {alert.category}
                              </span>
                            </div>
                            <span className="text-[10px] text-muted-foreground">
                              {alert.createdAt}
                            </span>
                          </div>
                          
                          <h3 className="font-bold text-base mb-1">{alert.message}</h3>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
                            <MapPin className="w-3 h-3" /> {alert.location}
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-border/50">
                            <div className="flex items-center gap-3">
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="h-8 gap-1.5 hover:bg-primary/5 hover:text-primary hover:border-primary/30"
                                onClick={() => {
                                  toast({ title: "Report Confirmed", description: "Your reaction helps prioritize this issue." });
                                }}
                              >
                                <CheckCircle className="w-3.5 h-3.5" />
                                <span className="text-xs font-semibold">Confirm Issue</span>
                              </Button>
                              <span className="text-xs font-bold text-muted-foreground">
                                {alert.upvotes || 0} confirmations
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* My Complaints */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="shadow-lg border-2 border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
                <CardTitle className="flex items-center gap-2 text-xl font-black tracking-tight">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  My Reports & Complaints
                </CardTitle>
                <Link to="/report">
                  <Button className="bg-primary hover:bg-primary text-primary-foreground shadow-md font-bold" size="sm">
                    New Report
                  </Button>
                </Link>
              </CardHeader>
              <CardContent className="pt-6">
                {loading ? (
                  <div className="text-center py-8 text-muted-foreground animate-pulse">Loading...</div>
                ) : complaints.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageSquare className="w-8 h-8 opacity-50" />
                    </div>
                    <p className="text-lg font-medium">No reports or complaints yet</p>
                    <p className="text-sm mb-4">You haven't submitted anything lately.</p>
                    <Link to="/report">
                      <Button variant="outline" className="mt-2">Submit your first report</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {complaints.map((complaint: any, index: number) => {
                      const config = statusConfig[complaint.status as keyof typeof statusConfig] || statusConfig.pending;
                      return (
                        <motion.div
                          key={complaint.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 + 0.3 }}
                          whileHover={{ scale: 1.01 }}
                          className="flex items-center justify-between p-4 bg-white border border-border/50 shadow-sm rounded-xl hover:shadow-md transition-all duration-300"
                        >
                          <div className="flex-1">
                            <div className="font-semibold text-sm md:text-base text-card-foreground">
                              {complaint.message}
                            </div>
                            <div className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Submitted: {complaint.createdAt}
                            </div>
                          </div>
                          <Badge variant={config.color as any} className="ml-4 whitespace-nowrap shadow-sm px-3 py-1">
                            <config.icon className="w-3.5 h-3.5 mr-1.5 inline" />
                            {config.label}
                          </Badge>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
