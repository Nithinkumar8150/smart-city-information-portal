import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Bus, Train, Clock, MapPin, IndianRupee, ArrowRight, Search, Bike, Car, Navigation, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { busRoutes as fallbackBusRoutes, trainSchedules as fallbackTrainSchedules, cityBuses, rideServices } from "@/data/mockData";

const Transport = () => {
  const [busRoutes, setBusRoutes] = useState<any[]>([]);
  const [trainSchedules, setTrainSchedules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [busRes, trainRes] = await Promise.all([
          axios.get("http://localhost:5000/api/transport/bus"),
          axios.get("http://localhost:5000/api/transport/train")
        ]);
        setBusRoutes(busRes.data.length > 0 ? busRes.data : fallbackBusRoutes);
        setTrainSchedules(trainRes.data.length > 0 ? trainRes.data : fallbackTrainSchedules);
      } catch (error) {
        console.error("Failed to fetch transport data, using fallback.", error);
        setBusRoutes(fallbackBusRoutes);
        setTrainSchedules(fallbackTrainSchedules);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const intercityBuses = busRoutes.filter((route) => route.busType !== "City Bus");
  const localBuses = busRoutes.filter((route) => route.busType === "City Bus");

  const filteredBuses = intercityBuses.filter((route) =>
    route.to.toLowerCase().includes(searchQuery.toLowerCase()) || 
    route.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (route.via && route.via.some((v: string) => v.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  const filteredLocalBuses = localBuses.filter((bus) =>
    bus.from.toLowerCase().includes(searchQuery.toLowerCase()) || 
    bus.to.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (bus.via && bus.via.some((v: string) => v.toLowerCase().includes(searchQuery.toLowerCase()))) ||
    bus.routeNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTrains = trainSchedules.filter((train) =>
    train.to.toLowerCase().includes(searchQuery.toLowerCase()) || 
    train.from.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Bus className="w-6 h-6" />
              </div>
              <h1 className="font-display text-3xl font-bold">Public Transport</h1>
            </div>
            <p className="text-white/80 max-w-2xl">
              APSRTC bus schedules and Indian Railways train timings from Ananthapuram Junction (ATP)
            </p>
          </motion.div>
        </div>
      </section>

      {/* Transport Tabs */}
      <section className="container mx-auto px-4 py-8">
        <Tabs defaultValue="bus" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="city-bus" className="gap-2">
              <Navigation className="w-4 h-4" />
              City Buses
            </TabsTrigger>
            <TabsTrigger value="bus" className="gap-2">
              <Bus className="w-4 h-4" />
              Intercity Buses
            </TabsTrigger>
            <TabsTrigger value="train" className="gap-2">
              <Train className="w-4 h-4" />
              Trains
            </TabsTrigger>
            <TabsTrigger value="ride-hailing" className="gap-2">
              <Car className="w-4 h-4" />
              Ride Hailing
            </TabsTrigger>
          </TabsList>

          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search destination (e.g. Hyderabad, Bangalore)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 max-w-md bg-card border-border shadow-sm"
            />
          </div>

          <TabsContent value="city-bus">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-semibold">Local City Buses</h2>
                <Badge variant="secondary">City Transport</Badge>
              </div>
              
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">Loading schedules...</div>
              ) : filteredLocalBuses.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No local buses found matching your search.</div>
              ) : (
                filteredLocalBuses.map((bus, index) => (
                <motion.div
                  key={bus.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="default" className="font-mono bg-blue-600 hover:bg-blue-700">
                              Bus {bus.routeNumber}
                            </Badge>
                            <Badge variant={bus.delay === "On time" ? "outline" : "destructive"} className="text-xs">
                              {bus.delay || "On time"}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 text-lg font-semibold mt-1">
                            <MapPin className="w-4 h-4 text-primary" />
                            {bus.from}
                            <ArrowRight className="w-4 h-4 text-muted-foreground" />
                            {bus.to}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Via: {bus.via ? bus.via.join(" → ") : "Direct"}
                          </p>
                        </div>
                        
                        <div className="flex flex-col gap-2 text-sm">
                          <div className="flex items-center gap-4">
                            <div>
                              <span className="text-muted-foreground">Timings: </span>
                              <span className="font-semibold">{bus.departureTime}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Freq: </span>
                              <span className="font-semibold">{bus.frequency}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 font-semibold text-primary">
                            <IndianRupee className="w-4 h-4" />
                            {bus.fare}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )))}
            </div>
          </TabsContent>

          <TabsContent value="bus">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-semibold">Bus Routes from Ananthapuram</h2>
                <Badge variant="secondary">APSRTC</Badge>
              </div>
              
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">Loading schedules...</div>
              ) : filteredBuses.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No buses found matching your search.</div>
              ) : (
                filteredBuses.map((route, index) => (
                <motion.div
                  key={route.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="font-mono">
                              {route.routeNumber}
                            </Badge>
                            <Badge 
                              variant={route.busType === "Super Luxury" ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {route.busType}
                            </Badge>
                            <Badge variant={route.delay === "On time" ? "outline" : "destructive"} className="text-xs">
                              {route.delay || "On time"}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 text-lg font-semibold">
                            <MapPin className="w-4 h-4 text-primary" />
                            {route.from}
                            <ArrowRight className="w-4 h-4 text-muted-foreground" />
                            {route.to}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Via: {route.via ? route.via.join(" → ") : "Direct"}
                          </p>
                        </div>
                        
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span>{route.departureTime}</span>
                          </div>
                          <div className="text-muted-foreground">
                            {route.frequency}
                          </div>
                          <div className="flex items-center gap-1 font-semibold text-primary">
                            <IndianRupee className="w-4 h-4" />
                            {route.fare}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )))}
            </div>
          </TabsContent>

          <TabsContent value="train">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-semibold">Trains from Ananthapuram Junction (ATP)</h2>
                <Badge variant="secondary">Indian Railways</Badge>
              </div>
              
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">Loading schedules...</div>
              ) : filteredTrains.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No trains found matching your search.</div>
              ) : (
                filteredTrains.map((train, index) => (
                <motion.div
                  key={train.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="font-mono">
                              {train.trainNumber}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              Platform {train.platform}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {train.days}
                            </Badge>
                          </div>
                          <h3 className="font-semibold text-lg">{train.trainName}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            <MapPin className="w-3 h-3" />
                            {train.from}
                            <ArrowRight className="w-3 h-3" />
                            {train.to}
                          </div>
                        </div>
                        
                        <div className="flex flex-col gap-2 text-sm">
                          <div className="flex items-center gap-4">
                            <div>
                              <span className="text-muted-foreground">Dep: </span>
                              <span className="font-semibold">{train.departureTime}</span>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Arr: </span>
                              <span className="font-semibold">{train.arrivalTime}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <span className="text-muted-foreground">2nd Class:</span>
                              <IndianRupee className="w-3 h-3" />
                              <span className="font-semibold">{train.fare2ndClass}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-muted-foreground">Sleeper:</span>
                              <IndianRupee className="w-3 h-3" />
                              <span className="font-semibold">{train.fareSleeper}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )))}
            </div>
          </TabsContent>
          <TabsContent value="ride-hailing">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl font-semibold">Available Online Services</h2>
                <Badge variant="secondary">Quick Rides</Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rideServices.map((service, index) => {
                  const Icon = service.icon === "Bike" ? Bike : Car;
                  return (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-lg transition-all h-full cursor-pointer group" onClick={() => window.open(service.link, "_blank")}>
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                <Icon className="w-5 h-5" />
                              </div>
                              <CardTitle>{service.name}</CardTitle>
                            </div>
                            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                          </div>
                          <CardDescription className="pt-2">{service.type}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            {service.description}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
};

export default Transport;