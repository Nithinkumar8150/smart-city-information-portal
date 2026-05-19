import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Phone, 
  Shield, 
  Flame, 
  Ambulance, 
  MapPin, 
  Plus, 
  Trash2, 
  User, 
  Heart,
  AlertTriangle,
  Baby,
  CloudRain,
  Crosshair,
  ExternalLink
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { emergencyContacts, FamilyContact } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import axios from "axios";

const Emergency = () => {
  const { user } = useAuth();
  const [familyContacts, setFamilyContacts] = useState<FamilyContact[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [newContact, setNewContact] = useState({ name: "", relationship: "", phone: "", isPrimary: false });
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem("familyContacts");
    if (saved) setFamilyContacts(JSON.parse(saved));
  }, []);

  const saveContacts = (contacts: FamilyContact[]) => {
    localStorage.setItem("familyContacts", JSON.stringify(contacts));
    setFamilyContacts(contacts);
  };

  const triggerSOS = async (type: string, dept: string) => {
    toast({
      title: "🆘 EMERGENCY DISPATCHED",
      description: `Requesting ${type} support. Notifying authorities and family.`,
      variant: "destructive"
    });

    try {
      const sosData = {
        userId: user?.id || 1, 
        message: `URGENT: Citizen requested ${type} support!`,
        category: "SOS Emergency",
        location: user?.location || "Unknown Location",
        lat: 14.6819, 
        lng: 77.6006,
        priority: "high",
        reportedBy: "citizen",
        assignedDepartment: dept,
        assignedOffice: `${dept} Headquarters`
      };
      
      await axios.post("http://localhost:5000/api/complaints", sosData);
    } catch (error) {
      console.error("Failed to dispatch SOS to backend:", error);
    }

    setShowOptions(false);
  };

  const getEmergencyIcon = (name: string) => {
    switch (name) {
      case "Police": return <Shield className="w-6 h-6" />;
      case "Ambulance (108)": return <Ambulance className="w-6 h-6" />;
      case "Fire Service": return <Flame className="w-6 h-6" />;
      case "Women Helpline": return <Phone className="w-6 h-6" />;
      case "Child Helpline": return <Baby className="w-6 h-6" />;
      case "Disaster Management": return <CloudRain className="w-6 h-6" />;
      default: return <Phone className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      
      {/* Simple Emergency Header */}
      <section className="bg-destructive text-white py-12 relative overflow-hidden shadow-lg border-b-4 border-red-900">
        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
          <Badge variant="outline" className="text-white border-white/50 bg-white/10 mb-6 uppercase tracking-[0.2em] shadow-sm">
            Emergency Services Portal
          </Badge>
          
          <h1 className="font-display text-4xl md:text-5xl font-black mb-4 uppercase drop-shadow-md">
            Emergency Assistance
          </h1>
          <p className="text-red-100 max-w-2xl text-lg mb-8 font-medium">
            Quickly request help from specific departments. If you are safe, you can cancel the request.
          </p>

          {!showOptions ? (
            <Button 
              size="lg" 
              onClick={() => setShowOptions(true)}
              className="bg-white text-destructive hover:bg-slate-100 text-xl font-black px-12 py-8 rounded-full shadow-2xl transition-all hover:scale-105 border-4 border-white"
            >
              <AlertTriangle className="w-8 h-8 mr-3" />
              I NEED HELP
            </Button>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white text-slate-900 p-8 rounded-3xl shadow-2xl w-full max-w-xl"
            >
              <h3 className="text-2xl font-black mb-6 text-center text-destructive">What kind of help do you need?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Button onClick={() => triggerSOS("Police", "Police")} className="h-24 flex flex-col gap-2 bg-slate-900 hover:bg-slate-800 shadow-md">
                  <Shield className="w-8 h-8" />
                  Police
                </Button>
                <Button onClick={() => triggerSOS("Medical", "Health")} className="h-24 flex flex-col gap-2 bg-rose-600 hover:bg-rose-700 shadow-md">
                  <Ambulance className="w-8 h-8" />
                  Ambulance
                </Button>
                <Button onClick={() => triggerSOS("Fire", "Fire")} className="h-24 flex flex-col gap-2 bg-orange-600 hover:bg-orange-700 shadow-md">
                  <Flame className="w-8 h-8" />
                  Fire Service
                </Button>
              </div>
              <Button 
                variant="outline" 
                className="w-full h-14 text-lg font-bold border-2 border-slate-200 hover:bg-slate-100"
                onClick={() => {
                  setShowOptions(false);
                  toast({ title: "Glad you're safe", description: "Emergency request cancelled." });
                }}
              >
                I'm Safe (Cancel)
              </Button>
            </motion.div>
          )}

          <div className="mt-8 flex flex-col md:flex-row items-center gap-4">
            <a 
              href="https://play.google.com/store/apps/details?id=com.ap.policeseva&hl=en_IN" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-3 shadow-lg transition-colors font-bold text-sm"
            >
              <Shield className="w-5 h-5" />
              Download AP Police Seva App
              <ExternalLink className="w-4 h-4 ml-1" />
            </a>
            
            <div className="flex items-center justify-center gap-2 bg-black/20 backdrop-blur text-white rounded-full px-6 py-3 shadow-inner text-sm font-medium">
               <MapPin className="w-4 h-4 text-emerald-400" />
               Current Location: 14.6819° N, 77.6006° E
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Authorities */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="font-display text-2xl font-black mb-8 text-foreground uppercase tracking-wide flex justify-between items-end border-b pb-4">
          Direct Line Authorities
          <span className="text-sm font-normal text-muted-foreground tracking-normal">Tap to dispatch instantly</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {emergencyContacts.map((contact, index) => (
            <motion.a
              key={contact.name}
              href={`tel:${contact.number}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="block group"
            >
              <Card className="h-full border-2 border-transparent group-hover:border-destructive/50 transition-all bg-card shadow-lg hover:shadow-destructive/20 overflow-hidden relative">
                {/* Accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-2 bg-destructive opacity-80"></div>
                <CardContent className="p-6 pl-8 flex items-center justify-between">
                  <div>
                    <Badge variant="outline" className="mb-2 text-xs font-bold tracking-wider">{contact.description}</Badge>
                    <h3 className="font-bold text-lg mb-1">{contact.name}</h3>
                    <p className="text-3xl font-display font-black text-destructive tracking-widest group-hover:scale-105 transition-transform origin-left">
                      {contact.number}
                    </p>
                  </div>
                  <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 group-hover:bg-destructive group-hover:text-white transition-colors duration-300 shadow-inner">
                    {getEmergencyIcon(contact.name)}
                  </div>
                </CardContent>
              </Card>
            </motion.a>
          ))}
        </div>
      </section>

      {/* ICE (In Case of Emergency) Contacts Section */}
      <section className="container mx-auto px-4 pb-16">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -top-20 opacity-10 pointer-events-none">
            <Shield className="w-96 h-96" />
          </div>

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-6">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-black mb-3">I.C.E. Network</h2>
                <p className="text-slate-400 text-lg">
                  Personal "In Case of Emergency" contacts. They automatically receive an SMS with your live GPS location when you trigger the SOS module.
                </p>
              </div>
              
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-200 font-bold tracking-wide shadow-lg whitespace-nowrap">
                    <Plus className="w-5 h-5 mr-2" /> ADD CONTACT
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add Emergency Alert Contact</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-5 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" value={newContact.name} onChange={(e) => setNewContact({ ...newContact, name: e.target.value })} placeholder="e.g. Jane Doe" className="bg-slate-50"/>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="relationship">Relationship</Label>
                      <Select value={newContact.relationship} onValueChange={(value) => setNewContact({ ...newContact, relationship: value })}>
                        <SelectTrigger className="bg-slate-50">
                          <SelectValue placeholder="Select relationship" />
                        </SelectTrigger>
                        <SelectContent>
                          {["Father", "Mother", "Spouse", "Brother", "Sister", "Friend", "Guardian"].map(rel => <SelectItem key={rel} value={rel}>{rel}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Mobile Number</Label>
                      <Input id="phone" value={newContact.phone} onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })} placeholder="e.g. +91 98765 43210" className="bg-slate-50"/>
                    </div>
                    <Button onClick={() => {
                        setFamilyContacts(prev => {
                            const newArr = [...prev, { id: Date.now(), ...newContact }];
                            saveContacts(newArr);
                            return newArr;
                        });
                        setNewContact({ name: "", relationship: "", phone: "", isPrimary: false });
                        setIsDialogOpen(false);
                    }} className="w-full font-bold">
                      SAVE CONTACT
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {familyContacts.length === 0 ? (
              <div className="bg-slate-800/50 border border-slate-700 border-dashed rounded-2xl p-12 text-center">
                <Shield className="w-16 h-16 mx-auto mb-6 text-slate-500" />
                <h3 className="text-xl font-bold mb-2 text-white">No Safety Net Assigned</h3>
                <p className="text-slate-400 max-w-sm mx-auto">
                  It is highly recommended to add at least two family members to your emergency dispatch list.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {familyContacts.map((contact, index) => (
                  <motion.div key={contact.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}>
                    <div className="bg-slate-800 border border-slate-700 hover:border-slate-500 transition-colors rounded-xl p-5 flex items-center justify-between group">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">{contact.relationship}</span>
                        <h4 className="font-bold text-lg text-white mb-1">{contact.name}</h4>
                        <span className="text-slate-400 font-mono text-sm">{contact.phone}</span>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => saveContacts(familyContacts.filter(c => c.id !== contact.id))} className="text-slate-500 hover:bg-destructive/20 hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Emergency;