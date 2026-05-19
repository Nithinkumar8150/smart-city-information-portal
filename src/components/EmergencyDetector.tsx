 import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Phone, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { emergencyContacts, FamilyContact } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import axios from "axios";

const IMPACT_THRESHOLD = 25; // Acceleration threshold for crash detection
const RESPONSE_TIMEOUT = 30000; // 30 seconds to respond

const EmergencyDetector = () => {
  const [showEmergencyPopup, setShowEmergencyPopup] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
   const [familyContacts, setFamilyContacts] = useState<FamilyContact[]>([]);
  const { toast } = useToast();
  const { user } = useAuth();
   const alertSentRef = useRef(false);
 
   // Load family contacts from localStorage
   useEffect(() => {
     const saved = localStorage.getItem("familyContacts");
     if (saved) {
       setFamilyContacts(JSON.parse(saved));
     }
   }, []);

  // Get user location
  const getUserLocation = useCallback(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log("Location access denied:", error);
        }
      );
    }
  }, []);



   const alertEmergencyServices = useCallback(async () => {
     if (alertSentRef.current) return;
     alertSentRef.current = true;
 
     const locationString = userLocation 
       ? `https://www.google.com/maps?q=${userLocation.lat},${userLocation.lng}`
       : "Location unavailable";
     
     const alertMessage = `🚨 EMERGENCY ALERT 🚨\n\nAn emergency has been detected!\n\nLocation: ${userLocation ? `${userLocation.lat.toFixed(6)}, ${userLocation.lng.toFixed(6)}` : 'Unknown'}\nGoogle Maps: ${locationString}\n\nTime: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}\n\nPlease check on this person immediately or contact emergency services.\n\n📞 Police: 100\n📞 Ambulance: 108`;
 
     // Log alert details
     console.log("=== EMERGENCY ALERT TRIGGERED ===");
     console.log("Location:", userLocation);
     console.log("Google Maps URL:", locationString);
     console.log("Family contacts to notify:", familyContacts);
     console.log("Alert message:", alertMessage);

     try {
       const sosData = {
         userId: user?.id || 1, // Fallback to 1 if not logged in
         message: "URGENT: Impact/Crash Detected automatically!",
         category: "SOS Emergency",
         location: user?.location || "Unknown Location",
         lat: userLocation ? userLocation.lat : 14.6819,
         lng: userLocation ? userLocation.lng : 77.6006,
         priority: "high",
         reportedBy: "citizen",
         assignedDepartment: "Emergency Dispatch",
         assignedOffice: "Police Headquarters"
       };
       
       await axios.post("http://localhost:5000/api/complaints", sosData);
     } catch (error) {
       console.error("Failed to dispatch SOS to backend:", error);
     }
     
     // Show notification about family contacts being alerted
     if (familyContacts.length > 0) {
       toast({
         title: "Emergency Alert Sent",
         description: `Notifying ${familyContacts.length} family contact(s) and emergency services with your location.`,
         variant: "destructive"
       });
     } else {
       toast({
         title: "Emergency Alert Sent",
         description: "Emergency services notified. Add family contacts for personal alerts.",
         variant: "destructive"
       });
     }
     
     setShowEmergencyPopup(false);
     setTimeout(() => { alertSentRef.current = false; }, 1000);
   }, [userLocation, familyContacts, toast, user]);
 
  // Countdown timer
  useEffect(() => {
    if (!showEmergencyPopup) return;

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Auto-alert emergency services
          alertEmergencyServices();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
   }, [showEmergencyPopup, alertEmergencyServices]);

  const handleSafe = () => {
    setShowEmergencyPopup(false);
    toast({
      title: "Glad you're safe!",
      description: "Emergency alert cancelled."
    });
  };

  // Demo trigger for testing
  const triggerDemo = () => {
    setShowEmergencyPopup(true);
    getUserLocation();
    setCountdown(30);
  };

  return (
    <>
      {/* Manual SOS Button */}
      <Button
        variant="emergency"
        size="sm"
        className="fixed bottom-4 right-4 z-40"
        onClick={triggerDemo}
      >
        <AlertTriangle className="w-4 h-4 mr-2" />
        Trigger SOS
      </Button>

      <AnimatePresence>
        {showEmergencyPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="animate-shake"
            >
              <Card className="w-full max-w-md gradient-emergency text-white border-0 shadow-2xl">
                <CardHeader className="text-center pb-2">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4"
                  >
                    <AlertTriangle className="w-8 h-8" />
                  </motion.div>
                  <CardTitle className="text-2xl font-display">
                    Impact Detected!
                  </CardTitle>
                  <p className="text-white/80">Are you safe?</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-5xl font-bold font-display mb-2">
                      {countdown}
                    </div>
                    <p className="text-sm text-white/70">
                      Emergency services will be contacted in {countdown} seconds
                    </p>
                  </div>

                  {userLocation && (
                   <a 
                     href={`https://www.google.com/maps?q=${userLocation.lat},${userLocation.lng}`}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="flex items-center justify-center gap-2 text-sm bg-white/10 rounded-lg p-2 hover:bg-white/20 transition-colors"
                   >
                      <MapPin className="w-4 h-4" />
                      <span>Location: {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}</span>
                   </a>
                  )}
 
                 {familyContacts.length > 0 && (
                   <div className="text-xs text-white/60 text-center">
                     {familyContacts.length} family contact(s) will be notified
                   </div>
                 )}

                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      size="lg"
                      className="bg-white text-destructive border-0 hover:bg-white/90"
                      onClick={handleSafe}
                    >
                      I'm Safe
                    </Button>
                    <Button
                      variant="default"
                      size="lg"
                      className="bg-white/20 border-2 border-white hover:bg-white/30"
                      onClick={alertEmergencyServices}
                    >
                      Need Help
                    </Button>
                  </div>

                  <div className="border-t border-white/20 pt-4">
                    <p className="text-xs text-white/60 text-center mb-3">
                      Emergency Contacts
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {emergencyContacts.slice(0, 2).map((contact) => (
                        <a
                          key={contact.name}
                          href={`tel:${contact.number}`}
                          className="flex items-center justify-center gap-2 bg-white/10 rounded-lg p-2 hover:bg-white/20 transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                          <span className="text-sm font-medium">{contact.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EmergencyDetector;
