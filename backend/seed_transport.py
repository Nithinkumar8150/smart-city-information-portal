import sys
import os
import json

# Setup backend path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Data extracted from mockData.ts
bus_routes_data = [
    {
      "routeNumber": "ATP-HYD-01",
      "from": "Ananthapuram",
      "to": "Hyderabad",
      "via": "Gooty,Kurnool,Mahabubnagar",
      "departureTime": "06:00",
      "arrivalTime": "12:30",
      "frequency": "Every 30 mins",
      "fare": 450,
      "busType": "Super Luxury"
    },
    {
      "routeNumber": "ATP-BLR-01",
      "from": "Ananthapuram",
      "to": "Bangalore",
      "via": "Penukonda,Hindupur,Tumkur",
      "departureTime": "07:00",
      "arrivalTime": "13:00",
      "frequency": "Every 1 hour",
      "fare": 380,
      "busType": "Express"
    },
    {
      "routeNumber": "ATP-TPT-01",
      "from": "Ananthapuram",
      "to": "Tirupati",
      "via": "Kadiri,Madanapalle,Pileru",
      "departureTime": "05:30",
      "arrivalTime": "12:00",
      "frequency": "Every 2 hours",
      "fare": 320,
      "busType": "Express"
    },
    {
      "routeNumber": "ATP-KDP-01",
      "from": "Ananthapuram",
      "to": "Kadapa",
      "via": "Tadipatri,Jammalamadugu",
      "departureTime": "06:30",
      "arrivalTime": "10:00",
      "frequency": "Every 45 mins",
      "fare": 180,
      "busType": "Ordinary"
    },
    {
      "routeNumber": "ATP-GTY-01",
      "from": "Ananthapuram",
      "to": "Gooty",
      "via": "Singanamala",
      "departureTime": "Every 15 mins",
      "arrivalTime": "45 mins journey",
      "frequency": "Every 15 mins",
      "fare": 35,
      "busType": "Palle Velugu"
    },
    {
      "routeNumber": "ATP-DHM-01",
      "from": "Ananthapuram",
      "to": "Dharmavaram",
      "via": "Direct",
      "departureTime": "Every 20 mins",
      "arrivalTime": "30 mins journey",
      "frequency": "Every 20 mins",
      "fare": 25,
      "busType": "Palle Velugu"
    },
    {
      "routeNumber": "ATP-KNL-01",
      "from": "Ananthapuram",
      "to": "Kurnool",
      "via": "Gooty,Adoni",
      "departureTime": "08:00",
      "arrivalTime": "12:00",
      "frequency": "Every 1 hour",
      "fare": 200,
      "busType": "Express"
    },
    {
      "routeNumber": "ATP-VJW-01",
      "from": "Ananthapuram",
      "to": "Vijayawada",
      "via": "Kurnool,Nandyal,Guntur",
      "departureTime": "21:00",
      "arrivalTime": "06:00",
      "frequency": "Daily Night",
      "fare": 520,
      "busType": "Super Luxury",
      "delay": "On time"
    },
    {
      "routeNumber": "CITY-01",
      "from": "Railway Station",
      "to": "Collector Office",
      "via": "Clock Tower,Saptagiri Circle",
      "departureTime": "08:00",
      "arrivalTime": "08:30",
      "frequency": "Every 15 mins",
      "fare": 15,
      "busType": "City Bus",
      "delay": "10 mins delay"
    },
    {
      "routeNumber": "CITY-02",
      "from": "JNTU",
      "to": "RTC Bus Stand",
      "via": "Tapovanam,Ram Nagar",
      "departureTime": "07:30",
      "arrivalTime": "08:00",
      "frequency": "Every 20 mins",
      "fare": 10,
      "busType": "City Bus",
      "delay": "On time"
    },
    {
      "routeNumber": "CITY-03",
      "from": "SK University",
      "to": "Railway Station",
      "via": "Itukalapalli,Clock Tower",
      "departureTime": "08:15",
      "arrivalTime": "09:00",
      "frequency": "Every 30 mins",
      "fare": 20,
      "busType": "City Bus",
      "delay": "5 mins delay"
    }
]

train_schedules_data = [
    {
      "trainNumber": "12785",
      "trainName": "Kacheguda Express",
      "from": "Ananthapuram",
      "to": "Hyderabad",
      "departureTime": "20:15",
      "arrivalTime": "04:30",
      "days": "Daily",
      "platform": 1,
      "fare2ndClass": 195,
      "fareSleeper": 355
    },
    {
      "trainNumber": "17603",
      "trainName": "Kacheguda Express",
      "from": "Ananthapuram",
      "to": "Yesvantpur (Bangalore)",
      "departureTime": "06:35",
      "arrivalTime": "12:20",
      "days": "Daily",
      "platform": 2,
      "fare2ndClass": 145,
      "fareSleeper": 275
    },
    {
      "trainNumber": "12797",
      "trainName": "Venkatadri Express",
      "from": "Ananthapuram",
      "to": "Vijayawada",
      "departureTime": "17:10",
      "arrivalTime": "04:15",
      "days": "Daily",
      "platform": 1,
      "fare2ndClass": 280,
      "fareSleeper": 490
    },
    {
      "trainNumber": "16593",
      "trainName": "Guntakal Express",
      "from": "Ananthapuram",
      "to": "Tirupati",
      "departureTime": "05:45",
      "arrivalTime": "13:30",
      "days": "Daily",
      "platform": 1,
      "fare2ndClass": 165,
      "fareSleeper": 310
    },
    {
      "trainNumber": "17416",
      "trainName": "Haripriya Express",
      "from": "Ananthapuram",
      "to": "Hubli",
      "departureTime": "14:20",
      "arrivalTime": "22:45",
      "days": "Daily",
      "platform": 2,
      "fare2ndClass": 225,
      "fareSleeper": 410
    },
    {
      "trainNumber": "12628",
      "trainName": "Karnataka Express",
      "from": "Ananthapuram",
      "to": "New Delhi",
      "departureTime": "09:35",
      "arrivalTime": "12:15 (+1)",
      "days": "Daily",
      "platform": 1,
      "fare2ndClass": 795,
      "fareSleeper": 1450
    }
]

def seed():
    from app import app
    from models import db, BusRoute, TrainSchedule
    with app.app_context():
        # Only add if table is empty
        if BusRoute.query.first() is None:
            print("Seeding Bus Routes...")
            for b in bus_routes_data:
                route = BusRoute(
                    route_number=b["routeNumber"],
                    from_city=b["from"],
                    to_city=b["to"],
                    via=b["via"],
                    departure_time=b["departureTime"],
                    arrival_time=b["arrivalTime"],
                    frequency=b["frequency"],
                    fare=b["fare"],
                    bus_type=b["busType"],
                    delay=b.get("delay", "On time")
                )
                db.session.add(route)
        
        if TrainSchedule.query.first() is None:
            print("Seeding Train Schedules...")
            for t in train_schedules_data:
                schedule = TrainSchedule(
                    train_number=t["trainNumber"],
                    train_name=t["trainName"],
                    from_station=t["from"],
                    to_station=t["to"],
                    departure_time=t["departureTime"],
                    arrival_time=t["arrivalTime"],
                    days=t["days"],
                    platform=t["platform"],
                    fare_2nd_class=t["fare2ndClass"],
                    fare_sleeper=t["fareSleeper"]
                )
                db.session.add(schedule)
                
        db.session.commit()
        print("Database seeded successfully.")

if __name__ == '__main__':
    seed()
