import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Building2, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "", role: "citizen" as UserRole });
  const [registerData, setRegisterData] = useState({ username: "", email: "", password: "", confirmPassword: "", location: "" });

  const { login, register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const success = await login(loginData.email, loginData.password, loginData.role);
      if (success) {
        toast({ title: "Welcome back!", description: "Successfully logged in." });
        navigate(loginData.role === "admin" || loginData.role === "official" ? "/admin" : "/dashboard");
      } else {
        toast({ title: "Login failed", description: "Please check your credentials.", variant: "destructive" });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (registerData.password !== registerData.confirmPassword) {
      toast({ title: "Passwords don't match", variant: "destructive" });
      return;
    }

    setIsLoading(true);

    try {
      const success = await register(registerData.username, registerData.email, registerData.password, registerData.location);
      if (success) {
        toast({ title: "Account created!", description: "Welcome to SmartCity." });
        navigate("/dashboard");
      } else {
        toast({ title: "Registration failed", description: "Please try again.", variant: "destructive" });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center shadow-md">
              <Building2 className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl">
              Smart<span className="text-primary">City</span>
            </span>
          </Link>

          <Card className="shadow-lg border-0">
            <Tabs defaultValue="login">
              <CardHeader>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Sign In</TabsTrigger>
                  <TabsTrigger value="register">Sign Up</TabsTrigger>
                </TabsList>
              </CardHeader>

              <CardContent>
                <TabsContent value="login" className="mt-0">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={loginData.email}
                        onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={loginData.password}
                          onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                          required
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                      <div className="flex justify-end mt-1">
                        <button 
                          type="button" 
                          onClick={() => toast({ title: "Reset link sent", description: "If an account exists for this email, you will receive a reset link shortly." })}
                          className="text-xs font-semibold text-primary hover:underline transition-all"
                        >
                          Forgot Password?
                        </button>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg h-12" disabled={isLoading}>
                        {isLoading ? "Signing in..." : "Sign In to Dashboard"}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>

                    <div className="relative my-6">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-border" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">Or demo access</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setLoginData({ ...loginData, role: "citizen", email: "citizen@demo.com", password: "citizen123" });
                          toast({ title: "Citizen Demo Loaded", description: "Press Sign In to continue." });
                        }}
                        className="text-[10px] font-bold border-emerald-500/20 hover:bg-emerald-500/5 hover:text-emerald-600 transition-all px-1"
                      >
                        Demo Citizen
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setLoginData({ ...loginData, role: "admin", email: "admin@demo.com", password: "admin123" });
                          toast({ title: "Admin Demo Loaded", description: "Press Sign In to continue." });
                        }}
                        className="text-[10px] font-bold border-indigo-500/20 hover:bg-indigo-500/5 hover:text-indigo-600 transition-all px-1"
                      >
                        Demo Admin
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setLoginData({ ...loginData, role: "official", email: "traffic@demo.com", password: "traffic123" });
                          toast({ title: "Traffic Official Loaded", description: "Press Sign In to continue." });
                        }}
                        className="text-[10px] font-bold border-orange-500/20 hover:bg-orange-500/5 hover:text-orange-600 transition-all px-1"
                      >
                        Traffic Dept
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setLoginData({ ...loginData, role: "official", email: "water@demo.com", password: "water123" });
                          toast({ title: "Water Official Loaded", description: "Press Sign In to continue." });
                        }}
                        className="text-[10px] font-bold border-blue-500/20 hover:bg-blue-500/5 hover:text-blue-600 transition-all px-1"
                      >
                        Water Dept
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setLoginData({ ...loginData, role: "official", email: "power@demo.com", password: "power123" });
                          toast({ title: "Power Official Loaded", description: "Press Sign In to continue." });
                        }}
                        className="text-[10px] font-bold border-yellow-500/20 hover:bg-yellow-500/5 hover:text-yellow-600 transition-all px-1"
                      >
                        Power Dept
                      </Button>
                    </div>
                  </form>
                </TabsContent>

                <TabsContent value="register" className="mt-0">
                  <form onSubmit={handleRegister} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        placeholder="johndoe"
                        value={registerData.username}
                        onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-email">Email</Label>
                      <Input
                        id="reg-email"
                        type="email"
                        placeholder="you@example.com"
                        value={registerData.email}
                        onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>City</Label>
                      <Input value="Ananthapuram" disabled className="bg-muted" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-location">Area</Label>
                      <Select
                        value={registerData.location}
                        onValueChange={(value) => setRegisterData({ ...registerData, location: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select your area" />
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

                    <div className="space-y-2">
                      <Label htmlFor="reg-password">Password</Label>
                      <Input
                        id="reg-password"
                        type="password"
                        placeholder="••••••••"
                        value={registerData.password}
                        onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm Password</Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        placeholder="••••••••"
                        value={registerData.confirmPassword}
                        onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" disabled={isLoading}>
                      {isLoading ? "Creating account..." : "Create Account"}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </form>
                </TabsContent>
              </CardContent>
            </Tabs>
          </Card>
        </motion.div>
      </div>

      {/* Right Panel - Minimalist Illustration Area */}
      <div className="hidden lg:flex flex-1 gradient-hero items-center justify-center p-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-white max-w-lg"
        >
          <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/20 shadow-xl shadow-indigo-500/20">
            <Building2 className="w-12 h-12 text-white/90" />
          </div>
          <h2 className="font-display text-4xl font-extrabold mb-4 text-white drop-shadow-md">
            SmartCity Platform
          </h2>
          <p className="text-zinc-400 text-lg font-medium">
            Your centralized portal for civic services, real-time neighborhood updates, and secure community engagement.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
