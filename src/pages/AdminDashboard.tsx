import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Users,
  FileWarning,
  Bell,
  MapPin,
  CheckCircle,
  XCircle,
  Eye,
  Plus,
  Trash2,
  Settings,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { roads, services } from "@/data/mockData";
import axios from "axios";
import { useAuth } from "@/contexts/AuthContext";

const AdminDashboard = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [roadStatuses, setRoadStatuses] = useState(roads);
  const [pendingReports, setPendingReports] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNewAlertForm, setShowNewAlertForm] = useState(false);
  const [newAlert, setNewAlert] = useState({ title: "", description: "", type: "info", location: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reportsRes, announcementsRes] = await Promise.all([
          axios.get("http://localhost:5000/api/complaints"),
          axios.get("http://localhost:5000/api/announcements")
        ]);
        
        let apiReports = reportsRes.data;
        if (user?.role === "official" && user.department) {
          apiReports = apiReports.filter((r: any) => r.assignedDepartment === user.department);
        }
        
        let offlineReports = JSON.parse(localStorage.getItem("smartcity_offline_complaints") || "[]");
        if (user?.role === "official" && user.department) {
          offlineReports = offlineReports.filter((r: any) => r.assignedDepartment === user.department);
        }
        setPendingReports([...offlineReports, ...apiReports]);
        setAnnouncements(announcementsRes.data);
      } catch (error) {
        console.warn("Error fetching admin data, using fallback:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleApproveReport = async (reportId: number) => {
    try {
      await axios.put(`http://localhost:5000/api/complaints/${reportId}`, { status: "resolved" });
      const updated = pendingReports.map((r: any) =>
        r.id === reportId ? { ...r, status: "resolved" } : r
      );
      setPendingReports(updated as any);
      toast({ title: "Report marked as resolved", description: "The citizen will see this update." });
    } catch (error) {
      toast({ title: "Failed to update report", variant: "destructive" });
    }
  };

  const handleRejectReport = async (reportId: number) => {
    try {
      await axios.put(`http://localhost:5000/api/complaints/${reportId}`, { status: "rejected" });
      const updated = pendingReports.map((r: any) =>
        r.id === reportId ? { ...r, status: "rejected" } : r
      );
      setPendingReports(updated as any);
      toast({ title: "Report rejected" });
    } catch (error) {
      toast({ title: "Failed to reject report", variant: "destructive" });
    }
  };

  const handleRoadStatusChange = (roadId: number, newStatus: "open" | "closed" | "repair") => {
    setRoadStatuses(roadStatuses.map(r =>
      r.id === roadId ? { ...r, status: newStatus } : r
    ));
    toast({ title: "Road status updated" });
  };

  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = { ...newAlert, department: user?.department || "Admin" };
      const response = await axios.post("http://localhost:5000/api/announcements", payload);
      setAnnouncements([response.data, ...announcements] as any);
      setShowNewAlertForm(false);
      setNewAlert({ title: "", description: "", type: "info", location: "" });
      toast({ title: "Announcement posted successfully" });
    } catch (error) {
      toast({ title: "Failed to post announcement", variant: "destructive" });
    }
  };

  const stats = [
    { label: "Total Users", value: 1247, icon: Users, trend: "+12%" },
    { label: "Pending Reports", value: pendingReports.filter((r: any) => r.status === "pending").length, icon: FileWarning, trend: "-5%" },
    { label: "Active Alerts", value: announcements.length, icon: Bell, trend: "+2" },
    { label: "Roads Monitored", value: roads.length, icon: MapPin, trend: "0" },
  ];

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
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-extrabold drop-shadow-sm">
                {user?.role === "official" ? `${user.department} Dashboard` : "Admin Dashboard"}
              </h1>
              <p className="text-white/80 font-medium">Manage services and monitor reports</p>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-card">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs text-success font-medium">{stat.trend}</span>
                  </div>
                  <div className="mt-3">
                    <div className="text-2xl font-bold font-display">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="reports" className="space-y-6">
          <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-2 md:grid-cols-4 gap-2">
            <TabsTrigger value="reports">Reports</TabsTrigger>
            {user?.role === "admin" && <TabsTrigger value="roads">Roads</TabsTrigger>}
            {user?.role === "admin" && <TabsTrigger value="services">Services</TabsTrigger>}
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
          </TabsList>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <Card className="shadow-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileWarning className="w-5 h-5 text-warning" />
                  Pending Road Reports & Complaints
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8 text-muted-foreground">Loading reports...</div>
                ) : pendingReports.filter((r: any) => r.status === "pending").length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle className="w-8 h-8 mx-auto mb-2 text-success" />
                    <p>All reports have been reviewed</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingReports
                      .filter((r: any) => r.status === "pending")
                      .map((report: any) => (
                        <div
                          key={report.id}
                          className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg"
                        >
                          <div className="w-12 h-12 bg-warning/20 rounded-lg flex items-center justify-center flex-shrink-0">
                            <FileWarning className="w-6 h-6 text-warning" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold capitalize">Citizen Report #{report.id}</span>
                              <Badge variant="warning">Pending</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">
                              {report.message}
                            </p>
                            {report.assignedDepartment && (
                              <div className="bg-primary/5 p-2 rounded-md border border-primary/10 mt-2 mb-2 w-fit">
                                <p className="text-xs font-medium text-primary flex items-center gap-1">
                                  <Shield className="w-3 h-3" /> Assigned to: {report.assignedDepartment}
                                </p>
                                <p className="text-[10px] text-muted-foreground mt-0.5 ml-4">Office: {report.assignedOffice}</p>
                              </div>
                            )}
                            <p className="text-xs text-muted-foreground">
                              🗓️ {report.createdAt}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="success"
                              onClick={() => handleApproveReport(report.id)}
                            >
                              <CheckCircle className="w-4 h-4 mr-1" /> Resolve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleRejectReport(report.id)}
                            >
                              <XCircle className="w-4 h-4 mr-1" /> Reject
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Roads Tab */}
          <TabsContent value="roads">
            <Card className="shadow-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  Road Status Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {roadStatuses.map((road) => (
                    <div
                      key={road.id}
                      className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                    >
                      <div>
                        <div className="font-semibold">{road.name}</div>
                        {road.description && (
                          <p className="text-sm text-muted-foreground">{road.description}</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant={road.status === "open" ? "success" : "outline"}
                          onClick={() => handleRoadStatusChange(road.id, "open")}
                        >
                          Open
                        </Button>
                        <Button
                          size="sm"
                          variant={road.status === "repair" ? "accent" : "outline"}
                          onClick={() => handleRoadStatusChange(road.id, "repair")}
                        >
                          Repair
                        </Button>
                        <Button
                          size="sm"
                          variant={road.status === "closed" ? "destructive" : "outline"}
                          onClick={() => handleRoadStatusChange(road.id, "closed")}
                        >
                          Closed
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services">
            <Card className="shadow-card border-0">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-primary" />
                  City Services
                </CardTitle>
                <Button size="sm" onClick={() => toast({ title: "Feature Coming Soon", description: "Adding custom services will be available in the next update." })}>
                  <Plus className="w-4 h-4 mr-1" />
                  Add Service
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
                    >
                      <div>
                        <div className="font-semibold">{service.name}</div>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => toast({ title: "View Mode", description: `Viewing details for ${service.name}` })}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => toast({ title: "Edit Mode", description: `Editing ${service.name}` })}>
                          Edit
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => toast({ title: "Delete Requested", description: `Are you sure you want to delete ${service.name}?`, variant: "destructive" })}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts">
            <Card className="shadow-card border-0">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-warning" />
                  Announcements
                </CardTitle>
                {user?.role === "official" && (
                  <Button size="sm" onClick={() => setShowNewAlertForm(!showNewAlertForm)}>
                    <Plus className="w-4 h-4 mr-1" />
                    New Alert
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {showNewAlertForm && (
                  <form onSubmit={handleCreateAnnouncement} className="mb-6 p-4 border rounded-lg bg-card">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Title</label>
                        <Input 
                          placeholder="e.g. Flooding in XYZ area" 
                          value={newAlert.title} 
                          onChange={(e) => setNewAlert({ ...newAlert, title: e.target.value })} 
                          required 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Location (Optional)</label>
                        <Input 
                          placeholder="e.g. Sreekantam Circle, Clock Tower" 
                          value={newAlert.location} 
                          onChange={(e) => setNewAlert({ ...newAlert, location: e.target.value })} 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <Textarea 
                          placeholder="Provide details about the situation..." 
                          value={newAlert.description} 
                          onChange={(e) => setNewAlert({ ...newAlert, description: e.target.value })} 
                          required 
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Type</label>
                        <select 
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          value={newAlert.type}
                          onChange={(e) => setNewAlert({ ...newAlert, type: e.target.value })}
                        >
                          <option value="info">Info</option>
                          <option value="warning">Warning</option>
                          <option value="alert">Alert</option>
                        </select>
                      </div>
                      <Button type="submit">Post Announcement</Button>
                    </div>
                  </form>
                )}
                <div className="space-y-3">
                  {announcements.map((announcement: any) => (
                    <div
                      key={announcement.id}
                      className="flex items-start justify-between p-4 bg-muted/50 rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{announcement.title}</span>
                          <Badge variant={announcement.type as any}>{announcement.type}</Badge>
                        </div>
                        {announcement.location && (
                          <p className="text-xs font-semibold text-primary mb-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {announcement.location}
                          </p>
                        )}
                        <p className="text-sm text-muted-foreground">{announcement.description}</p>
                        <span className="text-xs text-muted-foreground">{announcement.createdAt}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => toast({ title: "Edit Alert", description: "Loading alert editor..." })}>Edit</Button>
                        <Button size="sm" variant="destructive" onClick={() => toast({ title: "Delete Alert", description: "Alert removed from public feed.", variant: "destructive" })}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
