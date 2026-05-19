 /**
 * Smart City Mock Data System
 * ---------------------------
 * This file contains all static data, types, and mock records used 
 * across the Smart City frontend.
 * 
 * Table of Contents:
 * 1. City Services (Transport, Health, etc.)
 * 2. Announcements & Alerts
 * 3. Road Status & GIS Data
 * 4. Emergency Contacts (Authorities)
 * 5. Complaint Records
 * 6. Transport Schedules (Bus & Train)
 * 7. Healthcare Facilities
 * 8. Parks & Recreation
 * 9. Utility Information
 * 10. Waste Management Schedules
 * 11. Family Emergency Contacts
 */

// 1. City Services
export const services = [
  {
    id: 1,
    name: "Public Transport",
     description: "APSRTC bus schedules and train timings from Ananthapuram Junction",
    icon: "Bus",
     category: "transport",
     route: "/services/transport"
  },
  {
    id: 2,
    name: "Healthcare",
     description: "Government and private hospitals, clinics and PHCs in Ananthapuram",
    icon: "Activity",
     category: "healthcare",
     route: "/services/healthcare"
  },
  {
    id: 3,
    name: "Utilities",
     description: "APSPDCL electricity, water supply and gas services",
    icon: "Zap",
     category: "utilities",
     route: "/services/utilities"
  },
  {
    id: 4,
    name: "Emergency Services",
     description: "Police, Fire, 108 Ambulance with auto-location sharing",
    icon: "Phone",
     category: "emergency",
     route: "/services/emergency"
  },
  {
    id: 5,
    name: "Waste Management",
     description: "Municipal waste collection schedules and recycling centers",
    icon: "Trash2",
     category: "utilities",
     route: "/services/waste"
  },
  {
    id: 6,
    name: "Parks & Recreation",
     description: "Parks, gardens and sports facilities in Ananthapuram",
    icon: "Trees",
     category: "recreation",
     route: "/services/parks"
  }
];

// Announcements data
export const announcements = [
  {
    id: 1,
    title: "Road Maintenance on Main Street",
    description: "Main Street will be closed for repairs for the next 5 days. Please use alternate routes.",
    type: "warning",
    createdAt: "2026-05-15"
  },
  {
    id: 2,
    title: "Water Supply Maintenance",
    description: "Reduced water pressure in Kamala Nagar today due to scheduled maintenance.",
    type: "alert",
    createdAt: "2026-05-15"
  }
];

// Road status data
export type RoadStatus = "open" | "closed" | "repair";

export interface Road {
  id: number;
  name: string;
  status: RoadStatus;
  coordinates: [number, number][];
  description?: string;
}

export const roads: Road[] = [
  {
    id: 1,
    name: "Gooty Road",
    status: "repair",
    coordinates: [[14.6819, 77.6006], [14.6850, 77.6050]],
    description: "Under repair until Jan 25"
  },
  {
    id: 2,
    name: "Bellary Road",
    status: "open",
    coordinates: [[14.6800, 77.5950], [14.6850, 77.5980]],
  },
  {
    id: 3,
    name: "Dharmavaram Road",
    status: "closed",
    coordinates: [[14.6750, 77.6020], [14.6790, 77.6080]],
    description: "Closed due to flooding"
  },
  {
    id: 4,
    name: "Clock Tower Road",
    status: "open",
    coordinates: [[14.6830, 77.5990], [14.6870, 77.6030]],
  },
  {
    id: 5,
    name: "Sapthagiri Circle Road",
    status: "open",
    coordinates: [[14.6780, 77.5970], [14.6820, 77.6010]],
  },
  {
    id: 6,
    name: "RTC Bus Stand Road",
    status: "repair",
    coordinates: [[14.6760, 77.6040], [14.6810, 77.6090]],
    description: "Pothole repairs in progress"
  }
];

// Emergency contacts
export const emergencyContacts = [
   { name: "Police", number: "100", icon: "Shield", description: "Ananthapuram Police Station" },
   { name: "Ambulance (108)", number: "108", icon: "Ambulance", description: "Free Emergency Ambulance" },
   { name: "Fire Service", number: "101", icon: "Flame", description: "Ananthapuram Fire Station" },
   { name: "Women Helpline", number: "181", icon: "Phone", description: "24/7 Women Safety" },
   { name: "Child Helpline", number: "1098", icon: "Phone", description: "CHILDLINE India" },
   { name: "Disaster Management", number: "1070", icon: "AlertTriangle", description: "NDMA Helpline" }
];

// Mock complaints
export interface Complaint {
  id: number;
  userId: number;
  message: string;
  status: "pending" | "in-progress" | "resolved";
  createdAt: string;
}

export const complaints: Complaint[] = [
  {
    id: 1,
    userId: 1,
    message: "Streetlight on Oak Avenue not working for 3 days",
    status: "pending",
    createdAt: "2026-01-06"
  },
  {
    id: 2,
    userId: 1,
    message: "Garbage not collected on schedule",
    status: "in-progress",
    createdAt: "2026-01-05"
  }
];

// Road damage reports
export interface RoadReport {
  id: number;
  userId: number;
  location: { lat: number; lng: number };
  description: string;
  type: "pothole" | "flooding" | "blockage" | "construction" | "damage";
  photo?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export const roadReports: RoadReport[] = [
  {
    id: 1,
    userId: 1,
    location: { lat: 14.6819, lng: 77.6006 },
    description: "Large pothole near Clock Tower causing traffic delays",
    type: "pothole",
    status: "pending",
    createdAt: "2026-01-06"
  }
];
 
 // Bus routes from Ananthapuram
 export interface BusRoute {
   id: number;
   routeNumber: string;
   from: string;
   to: string;
   via: string[];
   departureTime: string;
   arrivalTime: string;
   frequency: string;
   fare: number;
   busType: "Express" | "Ordinary" | "Super Luxury" | "Palle Velugu";
 }
 
 export const busRoutes: BusRoute[] = [
   {
     id: 1,
     routeNumber: "ATP-HYD-01",
     from: "Ananthapuram",
     to: "Hyderabad",
     via: ["Gooty", "Kurnool", "Mahabubnagar"],
     departureTime: "06:00",
     arrivalTime: "12:30",
     frequency: "Every 30 mins",
     fare: 450,
     busType: "Super Luxury"
   },
   {
     id: 2,
     routeNumber: "ATP-BLR-01",
     from: "Ananthapuram",
     to: "Bangalore",
     via: ["Penukonda", "Hindupur", "Tumkur"],
     departureTime: "07:00",
     arrivalTime: "13:00",
     frequency: "Every 1 hour",
     fare: 380,
     busType: "Express"
   },
   {
     id: 3,
     routeNumber: "ATP-TPT-01",
     from: "Ananthapuram",
     to: "Tirupati",
     via: ["Kadiri", "Madanapalle", "Pileru"],
     departureTime: "05:30",
     arrivalTime: "12:00",
     frequency: "Every 2 hours",
     fare: 320,
     busType: "Express"
   },
   {
     id: 4,
     routeNumber: "ATP-KDP-01",
     from: "Ananthapuram",
     to: "Kadapa",
     via: ["Tadipatri", "Jammalamadugu"],
     departureTime: "06:30",
     arrivalTime: "10:00",
     frequency: "Every 45 mins",
     fare: 180,
     busType: "Ordinary"
   },
   {
     id: 5,
     routeNumber: "ATP-GTY-01",
     from: "Ananthapuram",
     to: "Gooty",
     via: ["Singanamala"],
     departureTime: "Every 15 mins",
     arrivalTime: "45 mins journey",
     frequency: "Every 15 mins",
     fare: 35,
     busType: "Palle Velugu"
   },
   {
     id: 6,
     routeNumber: "ATP-DHM-01",
     from: "Ananthapuram",
     to: "Dharmavaram",
     via: ["Direct"],
     departureTime: "Every 20 mins",
     arrivalTime: "30 mins journey",
     frequency: "Every 20 mins",
     fare: 25,
     busType: "Palle Velugu"
   },
   {
     id: 7,
     routeNumber: "ATP-KNL-01",
     from: "Ananthapuram",
     to: "Kurnool",
     via: ["Gooty", "Adoni"],
     departureTime: "08:00",
     arrivalTime: "12:00",
     frequency: "Every 1 hour",
     fare: 200,
     busType: "Express"
   },
   {
     id: 8,
     routeNumber: "ATP-VJW-01",
     from: "Ananthapuram",
     to: "Vijayawada",
     via: ["Kurnool", "Nandyal", "Guntur"],
     departureTime: "21:00",
     arrivalTime: "06:00",
     frequency: "Daily Night",
     fare: 520,
     busType: "Super Luxury"
   }
 ];
 
 // Train schedules from Ananthapuram Junction (ATP)
 export interface TrainSchedule {
   id: number;
   trainNumber: string;
   trainName: string;
   from: string;
   to: string;
   departureTime: string;
   arrivalTime: string;
   days: string;
   platform: number;
   fare2ndClass: number;
   fareSleeper: number;
 }
 
 export const trainSchedules: TrainSchedule[] = [
   {
     id: 1,
     trainNumber: "12785",
     trainName: "Kacheguda Express",
     from: "Ananthapuram",
     to: "Hyderabad",
     departureTime: "20:15",
     arrivalTime: "04:30",
     days: "Daily",
     platform: 1,
     fare2ndClass: 195,
     fareSleeper: 355
   },
   {
     id: 2,
     trainNumber: "17603",
     trainName: "Kacheguda Express",
     from: "Ananthapuram",
     to: "Yesvantpur (Bangalore)",
     departureTime: "06:35",
     arrivalTime: "12:20",
     days: "Daily",
     platform: 2,
     fare2ndClass: 145,
     fareSleeper: 275
   },
   {
     id: 3,
     trainNumber: "12797",
     trainName: "Venkatadri Express",
     from: "Ananthapuram",
     to: "Vijayawada",
     departureTime: "17:10",
     arrivalTime: "04:15",
     days: "Daily",
     platform: 1,
     fare2ndClass: 280,
     fareSleeper: 490
   },
   {
     id: 4,
     trainNumber: "16593",
     trainName: "Guntakal Express",
     from: "Ananthapuram",
     to: "Tirupati",
     departureTime: "05:45",
     arrivalTime: "13:30",
     days: "Daily",
     platform: 1,
     fare2ndClass: 165,
     fareSleeper: 310
   },
   {
     id: 5,
     trainNumber: "17416",
     trainName: "Haripriya Express",
     from: "Ananthapuram",
     to: "Hubli",
     departureTime: "14:20",
     arrivalTime: "22:45",
     days: "Daily",
     platform: 2,
     fare2ndClass: 225,
     fareSleeper: 410
   },
   {
     id: 6,
     trainNumber: "12628",
     trainName: "Karnataka Express",
     from: "Ananthapuram",
     to: "New Delhi",
     departureTime: "09:35",
     arrivalTime: "12:15 (+1)",
     days: "Daily",
     platform: 1,
     fare2ndClass: 795,
     fareSleeper: 1450
   }
 ];
 
 // Healthcare facilities in Ananthapuram
 export interface HealthcareFacility {
   id: number;
   name: string;
   type: "Government Hospital" | "Private Hospital" | "Clinic" | "PHC" | "Nursing Home";
   address: string;
   phone: string;
   emergency: boolean;
   services: string[];
   timings: string;
   location: { lat: number; lng: number };
 }
 
 export const healthcareFacilities: HealthcareFacility[] = [
   {
     id: 1,
     name: "Government General Hospital (GGH)",
     type: "Government Hospital",
     address: "Near Clock Tower, Ananthapuram",
     phone: "08554-242222",
     emergency: true,
     services: ["Emergency", "Surgery", "ICU", "Maternity", "Pediatrics", "Orthopedics", "General Medicine"],
     timings: "24/7",
     location: { lat: 14.6819, lng: 77.5989 }
   },
   {
     id: 2,
     name: "JNTU Medical College Hospital",
     type: "Government Hospital",
     address: "JNTU Campus, Ananthapuram",
     phone: "08554-272433",
     emergency: true,
     services: ["Teaching Hospital", "All Specialities", "Research", "Emergency"],
     timings: "24/7",
     location: { lat: 14.6795, lng: 77.5925 }
   },
   {
     id: 3,
     name: "Sai Sudha Hospital",
     type: "Private Hospital",
     address: "Sapthagiri Circle, Ananthapuram",
     phone: "08554-245555",
     emergency: true,
     services: ["Multi-Speciality", "Cardiology", "Neurology", "Emergency", "Dialysis"],
     timings: "24/7",
     location: { lat: 14.6789, lng: 77.5976 }
   },
   {
     id: 4,
     name: "Sri Venkateshwara Hospital",
     type: "Private Hospital",
     address: "Bellary Road, Ananthapuram",
     phone: "08554-243333",
     emergency: true,
     services: ["General Surgery", "Orthopedics", "Gynecology", "Pediatrics"],
     timings: "24/7",
     location: { lat: 14.6845, lng: 77.6012 }
   },
   {
     id: 5,
     name: "Lakshmi Nursing Home",
     type: "Nursing Home",
     address: "Subhash Road, Ananthapuram",
     phone: "08554-241111",
     emergency: false,
     services: ["Maternity", "Gynecology", "Pediatrics"],
     timings: "8:00 AM - 10:00 PM",
     location: { lat: 14.6802, lng: 77.5998 }
   },
   {
     id: 6,
     name: "PHC Bukkarayasamudram",
     type: "PHC",
     address: "Bukkarayasamudram, Ananthapuram",
     phone: "08554-287123",
     emergency: false,
     services: ["Primary Care", "Vaccination", "Maternal Health", "First Aid"],
     timings: "9:00 AM - 5:00 PM",
     location: { lat: 14.7012, lng: 77.5856 }
   },
   {
     id: 7,
     name: "Apollo Pharmacy & Clinic",
     type: "Clinic",
     address: "RTC Bus Stand Road, Ananthapuram",
     phone: "08554-248888",
     emergency: false,
     services: ["General Consultation", "Pharmacy", "Lab Tests", "Health Checkup"],
     timings: "8:00 AM - 10:00 PM",
     location: { lat: 14.6768, lng: 77.6045 }
   }
 ];
 
 // Parks and Recreation in Ananthapuram
 export interface Park {
   id: number;
   name: string;
   address: string;
   type: "Park" | "Garden" | "Stadium" | "Sports Complex";
   facilities: string[];
   timings: string;
   entryFee: number;
   location: { lat: number; lng: number };
 }
 
 export const parks: Park[] = [
   {
     id: 1,
     name: "Lepakshi Park",
     address: "Clock Tower Road, Ananthapuram",
     type: "Park",
     facilities: ["Walking Track", "Children's Play Area", "Boating", "Food Stalls"],
     timings: "6:00 AM - 9:00 PM",
     entryFee: 10,
     location: { lat: 14.6825, lng: 77.5995 }
   },
   {
     id: 2,
     name: "District Sports Stadium",
     address: "Near Collectorate, Ananthapuram",
     type: "Stadium",
     facilities: ["Cricket Ground", "Football Field", "Running Track", "Volleyball Court"],
     timings: "5:00 AM - 8:00 PM",
     entryFee: 0,
     location: { lat: 14.6798, lng: 77.5912 }
   },
   {
     id: 3,
     name: "NTR Gardens",
     address: "Gooty Road, Ananthapuram",
     type: "Garden",
     facilities: ["Rose Garden", "Fountain", "Walking Path", "Sitting Area"],
     timings: "6:00 AM - 8:00 PM",
     entryFee: 5,
     location: { lat: 14.6856, lng: 77.6034 }
   },
   {
     id: 4,
     name: "Indoor Sports Complex",
     address: "JNTU Road, Ananthapuram",
     type: "Sports Complex",
     facilities: ["Badminton", "Table Tennis", "Gym", "Yoga Hall"],
     timings: "6:00 AM - 9:00 PM",
     entryFee: 50,
     location: { lat: 14.6775, lng: 77.5945 }
   }
 ];
 
 // Utilities information
 export interface Utility {
   id: number;
   name: string;
   type: "Electricity" | "Water" | "Gas";
   office: string;
   address: string;
   phone: string;
   complaintNumber: string;
   website: string;
   paymentModes: string[];
 }
 
 export const utilities: Utility[] = [
   {
     id: 1,
     name: "APSPDCL - Electricity",
     type: "Electricity",
     office: "APSPDCL Ananthapuram Division",
     address: "Near RTC Bus Stand, Ananthapuram",
     phone: "08554-242424",
     complaintNumber: "1912",
     website: "www.apspdcl.in",
     paymentModes: ["Online (apspdcl.in)", "Mee Seva", "PayTM", "PhonePe", "Google Pay", "Cash at Office"]
   },
   {
     id: 2,
     name: "Municipal Water Supply",
     type: "Water",
     office: "Ananthapuram Municipal Corporation",
     address: "Municipal Office, Clock Tower Road",
     phone: "08554-242000",
     complaintNumber: "08554-242001",
     website: "www.ananthapurmunicipal.in",
     paymentModes: ["Municipal Office", "Mee Seva", "Online Portal"]
   },
   {
     id: 3,
     name: "Bharat Gas (BPCL)",
     type: "Gas",
     office: "Bharat Gas Agency",
     address: "Bellary Road, Ananthapuram",
     phone: "08554-245678",
     complaintNumber: "1800-22-4344",
     website: "www.bharatgas.in",
     paymentModes: ["Online Booking", "Cash on Delivery", "PayTM", "PhonePe"]
   },
   {
     id: 4,
     name: "HP Gas (HPCL)",
     type: "Gas",
     office: "HP Gas Agency",
     address: "Sapthagiri Circle, Ananthapuram",
     phone: "08554-243210",
     complaintNumber: "1800-233-3555",
     website: "www.hindustanpetroleum.com",
     paymentModes: ["Online Booking", "Cash on Delivery", "PayTM", "PhonePe"]
   }
 ];
 
 // Waste Management
 export interface WasteCollection {
   id: number;
   ward: string;
   area: string;
   collectionDays: string[];
   collectionTime: string;
   vehicleType: "Auto Tipper" | "Compactor" | "Tractor";
 }
 
 export const wasteCollectionSchedule: WasteCollection[] = [
   {
     id: 1,
     ward: "Ward 1",
     area: "Clock Tower, Main Bazaar",
     collectionDays: ["Monday", "Wednesday", "Friday"],
     collectionTime: "6:00 AM - 9:00 AM",
     vehicleType: "Compactor"
   },
   {
     id: 2,
     ward: "Ward 2",
     area: "Sapthagiri Circle, Subhash Road",
     collectionDays: ["Tuesday", "Thursday", "Saturday"],
     collectionTime: "6:00 AM - 9:00 AM",
     vehicleType: "Compactor"
   },
   {
     id: 3,
     ward: "Ward 3",
     area: "RTC Bus Stand, Railway Station",
     collectionDays: ["Daily"],
     collectionTime: "5:00 AM - 8:00 AM",
     vehicleType: "Compactor"
   },
   {
     id: 4,
     ward: "Ward 4",
     area: "Gooty Road, Industrial Area",
     collectionDays: ["Monday", "Wednesday", "Friday"],
     collectionTime: "7:00 AM - 10:00 AM",
     vehicleType: "Tractor"
   },
   {
     id: 5,
     ward: "Ward 5",
     area: "JNTU Area, College Road",
     collectionDays: ["Tuesday", "Thursday", "Saturday"],
     collectionTime: "6:30 AM - 9:30 AM",
     vehicleType: "Auto Tipper"
   }
 ];
 
 // Family emergency contacts (user-specific, stored locally for demo)
 export interface FamilyContact {
   id: number;
   name: string;
   relationship: string;
   phone: string;
   isPrimary: boolean;
 }
 
 export const defaultFamilyContacts: FamilyContact[] = [];

 // City Buses
 export interface CityBus {
   id: number;
   busNumber: string;
   route: string;
   from: string;
   to: string;
   via: string[];
   timing: string;
   frequency: string;
   fare: number;
 }
 
 export const cityBuses: CityBus[] = [
   {
     id: 1,
     busNumber: "101",
     route: "JNTU - Clock Tower",
     from: "JNTU",
     to: "Clock Tower",
     via: ["Saptagiri Circle", "Subhash Road"],
     timing: "06:00 AM - 09:00 PM",
     frequency: "Every 15 mins",
     fare: 15
   },
   {
     id: 2,
     busNumber: "102",
     route: "RTC Bus Stand - JNTU",
     from: "RTC Bus Stand",
     to: "JNTU",
     via: ["Clock Tower", "Saptagiri Circle"],
     timing: "06:30 AM - 08:30 PM",
     frequency: "Every 20 mins",
     fare: 20
   }
 ];
 
 // Ride Hailing / Online Services
 export interface RideService {
   id: number;
   name: string;
   type: string;
   description: string;
   link: string;
   icon: string;
 }
 
 export const rideServices: RideService[] = [
   {
     id: 1,
     name: "Rapido",
     type: "Bike & Auto",
     description: "Quick bike and auto rides within the city.",
     link: "https://www.rapido.bike/",
     icon: "Bike"
   }
 ];
