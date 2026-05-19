import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, AlertTriangle, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import CityMap from "@/components/CityMap";
import { roads, Road } from "@/data/mockData";
import { Button } from "@/components/ui/button";

export interface PublicComplaint {
  id: number;
  category: string;
  message: string;
  lat: number;
  lng: number;
  status: string;
  createdAt: string;
  upvotes: number;
}

const Map = () => {
  const [selectedRoad, setSelectedRoad] = useState<Road | null>(null);
  const [selectedComplaint, setSelectedComplaint] = useState<PublicComplaint | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [complaints, setComplaints] = useState<PublicComplaint[]>([]);

  useEffect(() => {
    const fetchGeoComplaints = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/complaints");
        if (!response.ok) throw new Error("API not ok");
        const apiData = await response.json();
        const offlineData = JSON.parse(localStorage.getItem("smartcity_offline_complaints") || "[]");
        const combinedData = [...offlineData, ...apiData];
        
        // Filter out complaints that don't have valid GPS coordinates
        const geoIssues = combinedData.filter((item: any) => item.lat && item.lng);
        setComplaints(geoIssues);
      } catch (err) {
        console.warn("Error fetching geo complaints, using local storage:", err);
        const offlineData = JSON.parse(localStorage.getItem("smartcity_offline_complaints") || "[]");
        const geoIssues = offlineData.filter((item: any) => item.lat && item.lng);
        setComplaints(geoIssues as any);
      }
    };
    fetchGeoComplaints();
  }, []);

  const filteredRoads = roads.filter(road => 
    road.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="gradient-primary text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display text-4xl md:text-5xl font-black mb-4 tracking-tighter">
              Live Interactive Map
            </h1>
            <p className="text-white mb-8 max-w-2xl text-lg font-bold">
              Explore city infrastructure and live community alerts. See directly where problems are reported in your neighborhood.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            
            {/* Live Alerts Feed */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card rounded-xl p-5 shadow-lg border border-border/60 flex flex-col max-h-[350px]"
            >
              <h3 className="font-semibold mb-4 flex items-center gap-2 text-destructive">
                <AlertTriangle className="w-5 h-5 animate-pulse" />
                Active Area Alerts
              </h3>
              
              <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                {complaints.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">No active alerts pinned to the map.</p>
                ) : (
                  complaints.map(comp => (
                    <div 
                      key={comp.id}
                      onClick={() => {
                        setSelectedComplaint(comp);
                        setSelectedRoad(null);
                      }}
                      className={`p-3 rounded-lg border-l-4 border bg-secondary/30 cursor-pointer transition-all hover:shadow-md ${
                        selectedComplaint?.id === comp.id ? "border-l-destructive shadow-md" : "border-l-transparent"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <Badge variant="destructive" className="text-[10px] uppercase font-bold">{comp.category}</Badge>
                        <span className="text-[9px] text-muted-foreground">{comp.createdAt.split(' ')[0]}</span>
                      </div>
                      <p className="text-xs font-bold line-clamp-2">{comp.message}</p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>

            {/* Road Search */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-xl p-5 shadow-lg border border-border/60"
            >
              <h3 className="font-semibold mb-4">Search Roads</h3>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="e.g. MG Road..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredRoads.map((road) => (
                  <div
                    key={road.id}
                    className={`p-2 rounded-md border cursor-pointer transition-all flex justify-between items-center ${
                      selectedRoad?.id === road.id
                        ? "border-primary bg-primary/10"
                        : "border-transparent hover:bg-secondary/50"
                    }`}
                    onClick={() => {
                      setSelectedRoad(road);
                      setSelectedComplaint(null);
                    }}
                  >
                    <span className="font-bold text-sm truncate pr-2">{road.name}</span>
                    <Badge variant={road.status === "open" ? "open" : road.status === "closed" ? "closed" : "repair"} className="text-[10px] font-black">
                      {road.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Map Viewer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 relative h-[600px] lg:h-auto min-h-[500px]"
          >
            <CityMap
              complaints={complaints}
              selectedRoad={selectedRoad}
              selectedComplaint={selectedComplaint}
              onRoadSelect={(road) => {
                setSelectedRoad(road);
                setSelectedComplaint(null);
              }}
              className="h-full w-full"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Map;
