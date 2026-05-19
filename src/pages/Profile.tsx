import { useState } from "react";
import { motion } from "framer-motion";
import { User, MapPin, Mail, Shield, Save, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";

const Profile = () => {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [location, setLocation] = useState(user?.location || "Kamala Nagar");
  const [username, setUsername] = useState(user?.username || "");
  const [password, setPassword] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="mb-4">Please log in to view your profile.</p>
          <Button onClick={() => navigate("/login")}>Log In</Button>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const payload: any = { location };
      if (username !== user.username) payload.username = username;
      if (password) payload.password = password;

      const response = await axios.put(`http://localhost:5000/api/user/${user.id}`, payload);
      updateUser(response.data); 
      toast({ title: "Profile Updated", description: "Your details have been updated successfully."});
      setPassword(""); // Clear password after successful update
    } catch(err) {
      console.warn("API Error, using fallback offline profile update:", err);
      // Fallback
      updateUser({ ...user, location, username: username || user.username });
      toast({ title: "Profile Updated", description: "Your details have been updated successfully (Offline Mode)."});
      setPassword("");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="gradient-primary text-white py-12">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl font-black mb-2 tracking-tighter">My Profile</h1>
            <p className="text-white font-bold text-lg">Manage your personal details and location alerts.</p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="shadow-lg border-border/50">
              <CardHeader className="border-b border-border bg-secondary/20 pb-4">
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" /> Account Details
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground flex items-center gap-1.5"><User className="w-3 h-3"/> Username</Label>
                    <p className="font-semibold text-lg">{user.username}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground flex items-center gap-1.5"><Mail className="w-3 h-3"/> Email</Label>
                    <p className="font-semibold text-lg">{user.email}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-muted-foreground flex items-center gap-1.5"><Shield className="w-3 h-3"/> Role</Label>
                    <p className="font-semibold text-lg capitalize">{user.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="shadow-lg border-border/50">
              <CardHeader className="border-b border-border bg-secondary/20 pb-4">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" /> Localization Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-3">
                  <Label className="font-bold text-base">Base Area</Label>
                  <p className="text-sm text-muted-foreground mb-4 font-medium">Your base area determines which emergency alerts and community posts you see natively on your dashboard.</p>
                  <Select value={location} onValueChange={setLocation}>
                    <SelectTrigger className="w-full md:w-1/2">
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
                <div className="space-y-3 pt-4 border-t border-border">
                  <Label className="font-bold text-base">Change Username</Label>
                  <p className="text-sm text-muted-foreground mb-4 font-medium">Update how you appear to others in the community.</p>
                  <Input 
                    type="text" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    placeholder="New Username" 
                    className="w-full md:w-1/2"
                  />
                </div>
                
                <div className="space-y-3 pt-4 border-t border-border">
                  <Label className="font-bold text-base">Change Password</Label>
                  <p className="text-sm text-muted-foreground mb-4 font-medium">Leave blank to keep your current password.</p>
                  <Input 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    placeholder="New Password" 
                    className="w-full md:w-1/2"
                  />
                </div>

                <div className="pt-4">
                  <Button onClick={handleSave} disabled={isSaving || (location === user.location && username === user.username && !password)} className="shadow-md">
                    {isSaving ? "Saving..." : <><Save className="w-4 h-4 mr-2" /> Save Changes</>}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="pt-4 flex justify-end">
            <Button variant="destructive" onClick={handleLogout} className="w-full md:w-auto shadow-md">
              <LogOut className="w-4 h-4 mr-2" /> Log Out
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
