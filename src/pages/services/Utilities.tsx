 import { motion } from "framer-motion";
 import { Zap, Droplets, Flame, Phone, Globe, CreditCard, Building } from "lucide-react";
 import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
 import { Badge } from "@/components/ui/badge";
 import { Button } from "@/components/ui/button";
 import { utilities } from "@/data/mockData";
 
 const Utilities = () => {
   const getIcon = (type: string) => {
     switch (type) {
       case "Electricity": return <Zap className="w-5 h-5" />;
       case "Water": return <Droplets className="w-5 h-5" />;
       case "Gas": return <Flame className="w-5 h-5" />;
       default: return <Building className="w-5 h-5" />;
     }
   };
 
   const getGradient = (type: string) => {
     switch (type) {
       case "Electricity": return "from-warning to-accent";
       case "Water": return "from-info to-primary";
       case "Gas": return "from-destructive to-warning";
       default: return "from-primary to-info";
     }
   };
 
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
                 <Zap className="w-6 h-6" />
               </div>
               <h1 className="font-display text-3xl font-bold">Utilities</h1>
             </div>
             <p className="text-white/80 max-w-2xl">
               APSPDCL electricity, municipal water supply and LPG gas services in Ananthapuram
             </p>
           </motion.div>
         </div>
       </section>
 
       {/* Quick Complaint Numbers */}
       <section className="container mx-auto px-4 py-6">
         <div className="grid grid-cols-3 gap-4">
           <a href="tel:1912" className="bg-warning/10 border border-warning/20 rounded-xl p-4 text-center hover:bg-warning/20 transition-colors">
             <Zap className="w-6 h-6 mx-auto mb-2 text-warning" />
             <p className="text-xs text-muted-foreground">Power Outage</p>
             <p className="font-bold text-lg">1912</p>
           </a>
           <a href="tel:08554-242001" className="bg-info/10 border border-info/20 rounded-xl p-4 text-center hover:bg-info/20 transition-colors">
             <Droplets className="w-6 h-6 mx-auto mb-2 text-info" />
             <p className="text-xs text-muted-foreground">Water Issue</p>
             <p className="font-bold text-sm">242001</p>
           </a>
           <a href="tel:1800-22-4344" className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 text-center hover:bg-destructive/20 transition-colors">
             <Flame className="w-6 h-6 mx-auto mb-2 text-destructive" />
             <p className="text-xs text-muted-foreground">Gas Leak</p>
             <p className="font-bold text-xs">1800-22-4344</p>
           </a>
         </div>
       </section>
 
       {/* Utilities List */}
       <section className="container mx-auto px-4 py-8">
         <h2 className="font-display text-xl font-semibold mb-6">Utility Services</h2>
         
         <div className="space-y-4">
           {utilities.map((utility, index) => (
             <motion.div
               key={utility.id}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: index * 0.1 }}
             >
               <Card className="hover:shadow-lg transition-shadow">
                 <CardContent className="p-5">
                   <div className="flex flex-col md:flex-row md:items-start gap-4">
                     <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getGradient(utility.type)} flex items-center justify-center shrink-0 text-white`}>
                       {getIcon(utility.type)}
                     </div>
                     
                     <div className="flex-1">
                       <div className="flex items-center gap-2 mb-2">
                         <h3 className="font-semibold text-lg">{utility.name}</h3>
                         <Badge variant="secondary">{utility.type}</Badge>
                       </div>
                       
                       <p className="text-sm text-muted-foreground mb-3">
                         {utility.office} • {utility.address}
                       </p>
                       
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                         <div className="flex items-center gap-2">
                           <Phone className="w-4 h-4 text-muted-foreground" />
                           <a href={`tel:${utility.phone}`} className="text-primary hover:underline">
                             {utility.phone}
                           </a>
                         </div>
                         <div className="flex items-center gap-2">
                           <Phone className="w-4 h-4 text-destructive" />
                           <a href={`tel:${utility.complaintNumber}`} className="text-destructive hover:underline">
                             {utility.complaintNumber}
                           </a>
                         </div>
                         <div className="flex items-center gap-2 col-span-2">
                           <Globe className="w-4 h-4 text-muted-foreground" />
                           <a href={`https://${utility.website}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                             {utility.website}
                           </a>
                         </div>
                       </div>
                       
                       <div className="mt-4">
                         <div className="flex items-center gap-2 mb-2">
                           <CreditCard className="w-4 h-4 text-muted-foreground" />
                           <span className="text-sm font-medium">Payment Options:</span>
                         </div>
                         <div className="flex flex-wrap gap-1.5">
                           {utility.paymentModes.map((mode) => (
                             <Badge key={mode} variant="outline" className="text-xs">
                               {mode}
                             </Badge>
                           ))}
                         </div>
                       </div>
                     </div>
                   </div>
                 </CardContent>
               </Card>
             </motion.div>
           ))}
         </div>
       </section>
     </div>
   );
 };
 
 export default Utilities;