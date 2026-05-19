 import { motion } from "framer-motion";
 import { Trees, MapPin, Clock, IndianRupee, Dumbbell, Trophy, Flower2 } from "lucide-react";
 import { Card, CardContent } from "@/components/ui/card";
 import { Badge } from "@/components/ui/badge";
 import { parks } from "@/data/mockData";
 
 const Parks = () => {
   const getIcon = (type: string) => {
     switch (type) {
       case "Park": return <Trees className="w-5 h-5" />;
       case "Garden": return <Flower2 className="w-5 h-5" />;
       case "Stadium": return <Trophy className="w-5 h-5" />;
       case "Sports Complex": return <Dumbbell className="w-5 h-5" />;
       default: return <Trees className="w-5 h-5" />;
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
                 <Trees className="w-6 h-6" />
               </div>
               <h1 className="font-display text-3xl font-bold">Parks & Recreation</h1>
             </div>
             <p className="text-white/80 max-w-2xl">
               Parks, gardens and sports facilities in Ananthapuram for leisure and fitness
             </p>
           </motion.div>
         </div>
       </section>
 
       {/* Parks List */}
       <section className="container mx-auto px-4 py-8">
         <h2 className="font-display text-xl font-semibold mb-6">Recreation Facilities</h2>
         
         <div className="grid md:grid-cols-2 gap-4">
           {parks.map((park, index) => (
             <motion.div
               key={park.id}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: index * 0.1 }}
             >
               <Card className="h-full hover:shadow-lg transition-shadow overflow-hidden">
                 <div className="h-2 bg-gradient-to-r from-success to-primary" />
                 <CardContent className="p-5">
                   <div className="flex items-start gap-4">
                     <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center shrink-0 text-success">
                       {getIcon(park.type)}
                     </div>
                     
                     <div className="flex-1">
                       <div className="flex items-center gap-2 mb-2">
                         <h3 className="font-semibold text-lg">{park.name}</h3>
                         <Badge variant="secondary">{park.type}</Badge>
                       </div>
                       
                       <div className="space-y-2 text-sm mb-4">
                         <div className="flex items-center gap-2">
                           <MapPin className="w-4 h-4 text-muted-foreground" />
                           <span className="text-muted-foreground">{park.address}</span>
                         </div>
                         <div className="flex items-center gap-2">
                           <Clock className="w-4 h-4 text-muted-foreground" />
                           <span className="text-muted-foreground">{park.timings}</span>
                         </div>
                         <div className="flex items-center gap-2">
                           <IndianRupee className="w-4 h-4 text-muted-foreground" />
                           <span className={park.entryFee === 0 ? "text-success font-medium" : "text-muted-foreground"}>
                             {park.entryFee === 0 ? "Free Entry" : `₹${park.entryFee} per person`}
                           </span>
                         </div>
                       </div>
                       
                       <div className="flex flex-wrap gap-1.5">
                         {park.facilities.map((facility) => (
                           <Badge key={facility} variant="outline" className="text-xs">
                             {facility}
                           </Badge>
                         ))}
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
 
 export default Parks;