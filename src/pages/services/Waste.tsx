 import { motion } from "framer-motion";
 import { Trash2, Calendar, Clock, Truck, MapPin, Recycle } from "lucide-react";
 import { Card, CardContent } from "@/components/ui/card";
 import { Badge } from "@/components/ui/badge";
 import { wasteCollectionSchedule } from "@/data/mockData";
 
 const Waste = () => {
   const getVehicleIcon = (type: string) => {
     switch (type) {
       case "Compactor": return "🚛";
       case "Tractor": return "🚜";
       case "Auto Tipper": return "🛺";
       default: return "🚚";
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
                 <Trash2 className="w-6 h-6" />
               </div>
               <h1 className="font-display text-3xl font-bold">Waste Management</h1>
             </div>
             <p className="text-white/80 max-w-2xl">
               Municipal waste collection schedules and recycling information for Ananthapuram
             </p>
           </motion.div>
         </div>
       </section>
 
       {/* Recycling Tips */}
       <section className="container mx-auto px-4 py-6">
         <div className="bg-success/10 border border-success/20 rounded-xl p-4">
           <div className="flex items-center gap-3 mb-3">
             <Recycle className="w-6 h-6 text-success" />
             <h3 className="font-semibold text-success">Segregate Your Waste</h3>
           </div>
           <div className="grid grid-cols-3 gap-4 text-center text-sm">
             <div className="bg-success/10 rounded-lg p-3">
               <div className="text-2xl mb-1">🟢</div>
               <p className="font-medium text-success">Wet Waste</p>
               <p className="text-xs text-muted-foreground">Kitchen waste, food</p>
             </div>
             <div className="bg-info/10 rounded-lg p-3">
               <div className="text-2xl mb-1">🔵</div>
               <p className="font-medium text-info">Dry Waste</p>
               <p className="text-xs text-muted-foreground">Paper, plastic, metal</p>
             </div>
             <div className="bg-destructive/10 rounded-lg p-3">
               <div className="text-2xl mb-1">🔴</div>
               <p className="font-medium text-destructive">Hazardous</p>
               <p className="text-xs text-muted-foreground">Batteries, medicine</p>
             </div>
           </div>
         </div>
       </section>
 
       {/* Collection Schedule */}
       <section className="container mx-auto px-4 py-8">
         <h2 className="font-display text-xl font-semibold mb-6">Collection Schedule by Ward</h2>
         
         <div className="space-y-4">
           {wasteCollectionSchedule.map((schedule, index) => (
             <motion.div
               key={schedule.id}
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: index * 0.1 }}
             >
               <Card className="hover:shadow-lg transition-shadow">
                 <CardContent className="p-5">
                   <div className="flex flex-col md:flex-row md:items-center gap-4">
                     <div className="flex items-center gap-4 flex-1">
                       <div className="text-3xl">{getVehicleIcon(schedule.vehicleType)}</div>
                       <div>
                         <div className="flex items-center gap-2 mb-1">
                           <h3 className="font-semibold">{schedule.ward}</h3>
                           <Badge variant="outline">{schedule.vehicleType}</Badge>
                         </div>
                         <div className="flex items-center gap-2 text-sm text-muted-foreground">
                           <MapPin className="w-3 h-3" />
                           {schedule.area}
                         </div>
                       </div>
                     </div>
                     
                     <div className="flex flex-wrap gap-4 text-sm">
                       <div className="flex items-center gap-2">
                         <Calendar className="w-4 h-4 text-muted-foreground" />
                         <div className="flex flex-wrap gap-1">
                           {schedule.collectionDays.map((day) => (
                             <Badge key={day} variant="secondary" className="text-xs">
                               {day.slice(0, 3)}
                             </Badge>
                           ))}
                         </div>
                       </div>
                       <div className="flex items-center gap-2">
                         <Clock className="w-4 h-4 text-muted-foreground" />
                         <span className="text-muted-foreground">{schedule.collectionTime}</span>
                       </div>
                     </div>
                   </div>
                 </CardContent>
               </Card>
             </motion.div>
           ))}
         </div>
       </section>
 
       {/* Contact for Bulk Pickup */}
       <section className="container mx-auto px-4 py-8">
         <Card className="bg-muted">
           <CardContent className="p-6 text-center">
             <Truck className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
             <h3 className="font-semibold mb-2">Need Bulk Waste Pickup?</h3>
             <p className="text-sm text-muted-foreground mb-4">
               For construction debris, garden waste, or large item disposal
             </p>
             <p className="font-medium">
               Contact Municipal Office: <a href="tel:08554-242000" className="text-primary">08554-242000</a>
             </p>
           </CardContent>
         </Card>
       </section>
     </div>
   );
 };
 
 export default Waste;