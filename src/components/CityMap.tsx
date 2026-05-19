import React, { useEffect } from "react";
import { MapContainer, TileLayer, Polyline, Popup, Marker, useMap } from "react-leaflet";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { roads, Road } from "@/data/mockData";
import { PublicComplaint } from "@/pages/Map";
import "leaflet/dist/leaflet.css";

import L from "leaflet";
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import warningIconUrl from "leaflet/dist/images/marker-icon.png"; // We can tint this or use custom HTML later

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

// Create a special red marker for emergencies/complaints
const AlertIcon = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const statusColors = {
  open: "#22c55e",
  closed: "#ef4444",
  repair: "#eab308"
};

const statusLabels = {
  open: "Open",
  closed: "Closed",
  repair: "Under Repair"
};

const MapController = ({ center }: { center: [number, number] }) => {
  const map = useMap();
  const lastCenter = React.useRef<string>("");

  useEffect(() => {
    const centerKey = `${center[0]}-${center[1]}`;
    // Only fly to center if it's actually different from the last forced center
    if (lastCenter.current !== centerKey) {
      map.flyTo(center, 14, { duration: 1.5 });
      lastCenter.current = centerKey;
    }
  }, [center, map]);
  return null;
};

interface CityMapProps {
  selectedRoad?: Road | null;
  selectedComplaint?: PublicComplaint | null;
  onRoadSelect?: (road: Road) => void;
  complaints?: PublicComplaint[];
  className?: string;
}

const CityMap = ({ selectedRoad, selectedComplaint, onRoadSelect, complaints = [], className = "" }: CityMapProps) => {
  const defaultCenter: [number, number] = [14.6819, 77.6006]; // Ananthapuram
  
  let centerPosition = defaultCenter;
  if (selectedComplaint && selectedComplaint.lat && selectedComplaint.lng) {
    centerPosition = [selectedComplaint.lat, selectedComplaint.lng];
  } else if (selectedRoad) {
    centerPosition = selectedRoad.coordinates[0];
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-2xl overflow-hidden shadow-xl border border-border/50 relative z-0 ${className}`}
    >
      <MapContainer
        center={defaultCenter}
        zoom={14}
        className="w-full h-full min-h-[500px] z-0"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController center={centerPosition} />
        
        {/* Render Roads */}
        {roads.map((road) => (
          <Polyline
            key={road.id}
            positions={road.coordinates}
            pathOptions={{
              color: statusColors[road.status],
              weight: 6,
              opacity: selectedRoad?.id === road.id ? 1 : 0.6
            }}
            eventHandlers={{
              click: () => onRoadSelect?.(road)
            }}
          >
            <Popup>
              <div className="p-2">
                <h4 className="font-semibold mb-1">{road.name}</h4>
                <Badge variant="outline" className="mb-2">
                  {statusLabels[road.status]}
                </Badge>
                {road.description && (
                  <p className="text-sm text-muted-foreground">{road.description}</p>
                )}
              </div>
            </Popup>
          </Polyline>
        ))}

        {/* Render Complaint Alerts */}
        {complaints.map((comp) => (
           <Marker 
             key={comp.id} 
             position={[comp.lat, comp.lng]} 
             icon={AlertIcon}
           >
             <Popup>
                <div className="p-2 min-w-[200px]">
                  <div className="flex justify-between items-center mb-2">
                    <Badge variant="destructive" className="animate-pulse">{comp.category}</Badge>
                    <span className="text-[10px] text-muted-foreground">{comp.createdAt}</span>
                  </div>
                  <p className="text-sm font-medium mb-3">{comp.message}</p>
                  <p className="text-xs text-muted-foreground border-t pt-2">
                    Upvotes: {comp.upvotes || 0} • Status: {comp.status}
                  </p>
                </div>
             </Popup>
           </Marker>
        ))}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-6 left-4 z-[1000] bg-background/90 backdrop-blur-md rounded-xl p-4 shadow-2xl border border-border">
        <p className="text-sm font-bold mb-3">Map Legend</p>
        <div className="space-y-2">
          {Object.entries(statusLabels).map(([key, label]) => (
            <div key={key} className="flex items-center gap-3">
              <div 
                className="w-5 h-1.5 rounded-full shadow-sm" 
                style={{ backgroundColor: statusColors[key as keyof typeof statusColors] }}
              />
              <span className="text-xs font-medium text-muted-foreground">{label} Road</span>
            </div>
          ))}
          <div className="border-t border-border pt-2 mt-2">
             <div className="flex items-center gap-3">
               <img src={AlertIcon.options.iconUrl} className="w-4 h-6" alt="alert" />
               <span className="text-xs font-medium text-destructive">User Reported Issue</span>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CityMap;
