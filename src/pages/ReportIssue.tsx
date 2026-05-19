import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Camera,
  AlertTriangle,
  Send,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const issueTypes = [
  { value: "pothole", label: "Pothole", icon: "🕳️", department: "Traffic" },
  { value: "blockage", label: "Road Blockage", icon: "🚧", department: "Traffic" },
  { value: "construction", label: "Construction Issue", icon: "🏗️", department: "Traffic" },
  { value: "damage", label: "Road Damage", icon: "⚠️", department: "Traffic" },
  { value: "closure", label: "Unexpected Closure", icon: "🚫", department: "Traffic" },
  { value: "flooding", label: "Flooding", icon: "🌊", department: "Water" },
  { value: "leakage", label: "Water Leakage", icon: "💧", department: "Water" },
  { value: "drainage", label: "Drainage Issue", icon: "🌪️", department: "Water" },
  { value: "outage", label: "Power Outage", icon: "⚡", department: "Power" },
  { value: "streetlight", label: "Broken Streetlight", icon: "💡", department: "Power" },
  { value: "fallen_line", label: "Fallen Power Line", icon: "🔌", department: "Power" },
];

const departmentMapping: Record<string, { deptName: string, email: string, phone: string, officeName: string, officeLocation: string }> = {
  pothole: { deptName: "Road Maintenance Dept", email: "roads@smartcity.gov", phone: "+91 98765 43210", officeName: "City Infrastructure HQ", officeLocation: "Sector 4, Municipal Building" },
  flooding: { deptName: "Water & Drainage Dept", email: "water@smartcity.gov", phone: "+91 98765 43211", officeName: "Central Water Works", officeLocation: "Lake View Road, Ward 12" },
  blockage: { deptName: "Traffic Police Dept", email: "traffic@smartcity.gov", phone: "+91 98765 43212", officeName: "Traffic Control Room", officeLocation: "Police Headquarters, Main St" },
  construction: { deptName: "City Planning Dept", email: "planning@smartcity.gov", phone: "+91 98765 43213", officeName: "Urban Development Office", officeLocation: "Civic Center, 3rd Floor" },
  damage: { deptName: "Infrastructure Dept", email: "infra@smartcity.gov", phone: "+91 98765 43214", officeName: "City Infrastructure HQ", officeLocation: "Sector 4, Municipal Building" },
  closure: { deptName: "Traffic Police Dept", email: "traffic@smartcity.gov", phone: "+91 98765 43212", officeName: "Traffic Control Room", officeLocation: "Police Headquarters, Main St" },
};

const ReportIssue = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    department: "",
    type: "",
    description: "",
    location: user?.location || "Kamala Nagar",
    lat: null as number | null,
    lng: null as number | null,
    photo: null as File | null,
  });

  useEffect(() => {
    if (!isAuthenticated) {
      toast({ title: "Sign in Required", description: "You must be logged in to report an issue." });
      navigate("/login");
    }
  }, [isAuthenticated, navigate, toast]);

  const [gettingLocation, setGettingLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, photo: file });
      toast({ title: "Photo added!", description: file.name });
    }
  };

  const handleGetLocation = () => {
    setGettingLocation(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData((prev) => ({
            ...prev,
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }));
          toast({ title: "Location Acquired", description: "Exact GPS coordinates linked to report." });
          setGettingLocation(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          toast({ title: "Location failed", description: "Please allow location access in your browser.", variant: "destructive" });
          setGettingLocation(false);
        }
      );
    } else {
      toast({ title: "Not Supported", description: "Geolocation is not supported by your browser.", variant: "destructive" });
      setGettingLocation(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast({ title: "Authentication required", description: "You must be logged in to report an issue.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);

    try {
      // Convert photo to base64 for SQLite storage if it exists
      let photoBase64 = null;
      if (formData.photo) {
        photoBase64 = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.readAsDataURL(formData.photo!);
        });
      }

      if (!user || !user.id) {
        toast({ title: "Session Error", description: "You must be logged in to report an issue. Please log in again.", variant: "destructive" });
        return;
      }

      const reportData = {
        userId: user.id,
        message: formData.description,
        category: formData.type,
        location: formData.location,
        lat: formData.lat,
        lng: formData.lng,
        photo: photoBase64,
        priority: (formData.type === "flooding" || formData.type === "damage") ? "high" : "medium",
        reportedBy: "citizen",
        assignedDepartment: formData.department,
        assignedOffice: "Main City Office",
      };

      // 1. Save to Backend SQLite
      const response = await fetch("http://localhost:5000/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reportData)
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Server rejected the report");
      }
      
      setIsSubmitted(true);
      toast({ title: "Report Submitted!", description: `Your issue has been routed to the ${formData.department} department.` });
    } catch (error: any) {
      console.error("Backend API failed:", error);
      toast({ 
        title: "Report Failed", 
        description: error.message || "Failed to connect to the server. Please ensure the backend is running.", 
        variant: "destructive" 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-success" />
          </div>
          <h2 className="font-display text-2xl font-bold mb-2">Report Submitted!</h2>
          <p className="text-muted-foreground mb-6">
            Thank you for helping improve our city. We'll review your report shortly.
          </p>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => setIsSubmitted(false)}>
            Submit Another Report
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="gradient-hero text-white py-12 border-b border-indigo-500/20 shadow-lg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display text-3xl md:text-5xl font-black mb-4 tracking-tighter">
              Report Issue
            </h1>
            <p className="text-white max-w-2xl font-bold text-lg">
              Help us maintain a safer city. Report traffic issues, flooding, power outages, and more.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning" />
                Issue Report
              </CardTitle>
              <CardDescription>
                Provide details about the issue you've encountered
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Department */}
                <div className="space-y-2">
                  <Label>Department *</Label>
                  <Select
                    value={formData.department}
                    onValueChange={(value) => setFormData({ ...formData, department: value, type: "" })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Traffic">Traffic Department</SelectItem>
                      <SelectItem value="Water">Water Department</SelectItem>
                      <SelectItem value="Power">Power Department</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Issue Type */}
                <div className="space-y-2">
                  <Label>Issue Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select issue type" />
                    </SelectTrigger>
                    <SelectContent>
                      {(formData.department 
                        ? issueTypes.filter(type => type.department === formData.department) 
                        : issueTypes
                      ).map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <span className="flex items-center gap-2">
                            <span>{type.icon}</span>
                            <span>{type.label}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Assigned Department Info */}
                {formData.department && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-2 overflow-hidden"
                  >
                    <p className="text-sm font-semibold flex items-center gap-2 text-primary">
                      <span className="bg-primary/10 p-1.5 rounded-md">🏢</span> 
                      Routing to: {formData.department} Department
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 pl-9">
                      This report will be sent directly to the official dashboard of the {formData.department} department for immediate review.
                    </p>
                  </motion.div>
                )}

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the issue in detail (size, severity, how long it's been there, etc.)"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    required
                  />
                </div>

                {/* Location */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="location">Area *</Label>
                    <Select
                      value={formData.location}
                      onValueChange={(value) => setFormData({ ...formData, location: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Area" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Kamala Nagar">Kamala Nagar</SelectItem>
                        <SelectItem value="JNTU Area">JNTU Area</SelectItem>
                        <SelectItem value="Ram Nagar">Ram Nagar</SelectItem>
                        <SelectItem value="Clock Tower Area">Clock Tower Area</SelectItem>
                        <SelectItem value="George Reddy Nagar">George Reddy Nagar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="bg-secondary/30 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between border border-border gap-4">
                    <div className="space-y-1 text-sm">
                      <p className="font-semibold flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" /> Exact GPS Location 
                        {formData.lat && <Badge variant="default" className="text-[10px] h-4 px-1">Pinned</Badge>}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {formData.lat && formData.lng 
                          ? `Lat: ${formData.lat.toFixed(5)}, Lng: ${formData.lng.toFixed(5)}` 
                          : "Help us pinpoint the issue exactly on the map."}
                      </p>
                    </div>
                    <Button 
                      type="button" 
                      variant={formData.lat ? "secondary" : "outline"}
                      size="sm"
                      onClick={handleGetLocation}
                      disabled={gettingLocation}
                      className={formData.lat ? "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-emerald-500/20" : ""}
                    >
                      {gettingLocation ? "Locating..." : formData.lat ? "Location Saved ✓" : "Use GPS Location"}
                    </Button>
                  </div>
                </div>

                {/* Photo Upload */}
                <div className="space-y-2">
                  <Label>Photo Evidence</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handlePhotoChange}
                      className="hidden"
                      id="photo-upload"
                    />
                    <label htmlFor="photo-upload" className="cursor-pointer">
                      <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">
                        {formData.photo ? formData.photo.name : "Click to upload or take a photo"}
                      </p>
                    </label>
                  </div>
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={
                    isSubmitting || 
                    !formData.department ||
                    !formData.type || 
                    !formData.description || 
                    !formData.location ||
                    ((formData.type === "flooding" || formData.type === "damage") && !formData.photo)
                  }
                >
                  {isSubmitting ? (
                    "Submitting..."
                  ) : (
                    <>
                      Submit Report
                      <Send className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>
                {((formData.type === "flooding" || formData.type === "damage") && !formData.photo) && (
                  <p className="text-xs text-destructive text-center font-black uppercase tracking-wider mt-4">
                    ⚠️ Photo evidence is mandatory for {formData.type} reports.
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default ReportIssue;
