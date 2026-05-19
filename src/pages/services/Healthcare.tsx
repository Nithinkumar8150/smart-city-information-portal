import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MapPin, Phone, Clock, Stethoscope, Building2, Activity, PhoneCall } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { healthcareFacilities } from "@/data/mockData";

const Healthcare = () => {
  const [bedAvailability, setBedAvailability] = useState<Record<number, { icu: number, general: number }>>({});

  useEffect(() => {
    // Initial simulated bed setup
    const initial: Record<number, { icu: number, general: number }> = {};
    healthcareFacilities.forEach(f => {
      initial[f.id] = {
        icu: Math.floor(Math.random() * 10),
        general: Math.floor(Math.random() * 50) + 5
      };
    });
    setBedAvailability(initial);
    
    // Simulate real-time data fluctuations
    const interval = setInterval(() => {
      setBedAvailability(prev => {
        const next = { ...prev };
        const randomId = healthcareFacilities[Math.floor(Math.random() * healthcareFacilities.length)].id;
        
        // Fluctuate ICU or General
        if (Math.random() > 0.5) {
          next[randomId].icu = Math.max(0, next[randomId].icu + (Math.floor(Math.random() * 3) - 1));
        } else {
          next[randomId].general = Math.max(0, next[randomId].general + (Math.floor(Math.random() * 5) - 2));
        }
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Government Hospital": return "bg-primary text-primary-foreground";
      case "Private Hospital": return "bg-info text-white";
      case "Clinic": return "bg-secondary text-secondary-foreground";
      case "PHC": return "bg-success text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-12 relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-rose-500/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-rose-500/30">
                <Activity className="w-7 h-7 text-rose-500" />
              </div>
              <h1 className="font-display text-4xl font-bold tracking-tight">Active Healthcare Command</h1>
            </div>
            <p className="text-white/80 max-w-2xl text-lg">
              Live hospital bed tracking, immediate emergency dispatch, and direct contact lines for all medical facilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Emergency Notice */}
      <section className="container mx-auto px-4 -mt-6 relative z-20">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          <div className="bg-destructive border-2 border-white/20 shadow-xl rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 justify-between transform transition-transform hover:scale-[1.01]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-inner">
                <PhoneCall className="w-6 h-6 text-destructive animate-pulse" />
              </div>
              <div className="text-white">
                <h3 className="text-xl font-bold uppercase tracking-wide">Critical Medical Emergency?</h3>
                <p className="text-white/90">Free Ambulance Service • 24/7 Rapid Response Unit</p>
              </div>
            </div>
            <a href="tel:108" className="w-full md:w-auto">
              <Button size="lg" className="w-full md:w-auto bg-white text-destructive hover:bg-slate-100 font-bold text-lg h-14 px-8 shadow-lg">
                ONE-TAP DISPATCH (108)
              </Button>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Live Hospital Dashboard */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl font-bold flex items-center gap-2">
            <Activity className="w-6 h-6 text-rose-500" /> Live Facility Status
          </h2>
          <Badge variant="outline" className="bg-rose-500/10 text-rose-600 border-rose-500/20 px-3 py-1">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping mr-2 inline-block"></span> 
            Live Feed
          </Badge>
        </div>
        
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {healthcareFacilities.map((facility, index) => (
            <motion.div
              key={facility.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-xl group overflow-hidden relative">
                {/* Accent line */}
                <div className={`absolute top-0 left-0 w-full h-1 ${facility.emergency ? 'bg-destructive' : 'bg-primary'}`}></div>
                
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${facility.type.includes('Hospital') ? 'bg-primary/10' : 'bg-secondary'}`}>
                        {facility.type.includes('Hospital') ? (
                          <Building2 className="w-6 h-6 text-primary" />
                        ) : (
                          <Stethoscope className="w-6 h-6 text-secondary-foreground" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">{facility.name}</h3>
                        <Badge className={`${getTypeColor(facility.type)} text-[10px] uppercase font-bold mt-1 shadow-sm`}>
                          {facility.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  {/* Live Bed Tracker UI */}
                  {facility.type.includes('Hospital') && bedAvailability[facility.id] && (
                    <div className="bg-slate-100 dark:bg-slate-800/50 rounded-xl p-3 mb-4 grid grid-cols-2 gap-2 border border-slate-200 dark:border-slate-700">
                      <div className="text-center p-2 bg-white dark:bg-slate-900 rounded-lg shadow-sm">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">ICU Beds</p>
                        <AnimatePresence mode="wait">
                          <motion.p 
                            key={bedAvailability[facility.id].icu}
                            initial={{ scale: 1.5, color: '#ef4444' }}
                            animate={{ scale: 1, color: bedAvailability[facility.id].icu > 0 ? '#10b981' : '#ef4444' }}
                            className="text-2xl font-display font-bold"
                          >
                            {bedAvailability[facility.id].icu}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                      <div className="text-center p-2 bg-white dark:bg-slate-900 rounded-lg shadow-sm">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">General</p>
                        <AnimatePresence mode="wait">
                          <motion.p 
                            key={bedAvailability[facility.id].general}
                            initial={{ scale: 1.5, opacity: 0.5 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-2xl font-display font-bold text-primary"
                          >
                            {bedAvailability[facility.id].general}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                    </div>
                  )}
                  
                  <div className="space-y-3 text-sm mb-4 bg-muted/30 p-3 rounded-lg">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-card-foreground leading-snug">{facility.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-info shrink-0" />
                      <span className="text-card-foreground font-medium">{facility.timings}</span>
                    </div>
                  </div>

                  <a href={`tel:${facility.phone}`} className="block">
                    <Button variant={facility.emergency ? "destructive" : "outline"} className="w-full flex items-center justify-center gap-2 group-hover:shadow-md transition-all">
                      <Phone className="w-4 h-4" /> 
                      {facility.emergency ? "EMERGENCY CALL" : "Contact Desk"}
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Healthcare;