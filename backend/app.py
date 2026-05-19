"""
Smart City Backend API
----------------------
Main application entry point. Handles routing, authentication, and database initialization.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, User, Complaint, Announcement, EmergencyContact, Service, BusRoute, TrainSchedule, CommunityPost
from datetime import datetime
import os
import traceback

app = Flask(__name__)

# --- CONFIGURATION ---
basedir = os.path.abspath(os.path.dirname(__file__))
db_path = os.path.join(basedir, 'instance', 'database.db')

if not os.path.exists(os.path.dirname(db_path)):
    os.makedirs(os.path.dirname(db_path))

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + db_path
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Enable CORS for all routes (allows React frontend to talk to Flask backend)
CORS(app)
db.init_app(app)

def init_db():
    """Initialize database tables and seed initial demo data."""
    print("Initializing database...")
    try:
        with app.app_context():
            # Clean slate: Drop all tables and recreate them
            print("Clearing all previous data for a fresh start...")
            db.drop_all()
            db.create_all()
            
            # Fresh Seed
            print("Seeding fresh demo data...")
            admin = User(username='Admin User', email='admin@demo.com', role='admin')
            admin.set_password('admin123')
            citizen = User(username='Citizen Demo', email='citizen@demo.com', role='citizen')
            citizen.set_password('citizen123')
            traffic_official = User(username='Traffic Dept', email='traffic@demo.com', role='official', department='Traffic')
            traffic_official.set_password('traffic123')
            water_official = User(username='Water Board', email='water@demo.com', role='official', department='Water')
            water_official.set_password('water123')
            power_official = User(username='Power Board', email='power@demo.com', role='official', department='Power')
            power_official.set_password('power123')
            weather_official = User(username='Weather Dept', email='weather@demo.com', role='official', department='Weather')
            weather_official.set_password('weather123')
            db.session.add_all([admin, citizen, traffic_official, water_official, power_official, weather_official])
            
            # Seed initial services
            services = [
                Service(name="Public Transport", description="APSRTC bus schedules and train timings from Ananthapuram Junction", icon="Bus", category="transport", route="/services/transport"),
                Service(name="Healthcare", description="Government and private hospitals, clinics and PHCs in Ananthapuram", icon="Heart", category="healthcare", route="/services/healthcare"),
                Service(name="Utilities", description="APSPDCL electricity, water supply and gas services", icon="Zap", category="utilities", route="/services/utilities"),
                Service(name="Emergency Services", description="Police, Fire, 108 Ambulance with auto-location sharing", icon="Phone", category="emergency", route="/services/emergency"),
                Service(name="Waste Management", description="Municipal waste collection schedules and recycling centers", icon="Trash2", category="utilities", route="/services/waste"),
                Service(name="Parks & Recreation", description="Parks, gardens and sports facilities in Ananthapuram", icon="Trees", category="recreation", route="/services/parks")
            ]
            db.session.bulk_save_objects(services)
            
            # Seed initial announcements
            announcements = [
                Announcement(title="Heavy Rain Alert", description="Expect heavy rainfall in the next 48 hours. Do not step out unless necessary. Avoid low-lying areas.", type="alert", department="Weather", location="City Wide")
            ]
            db.session.bulk_save_objects(announcements)

            # Seed initial community posts
            posts = [
                CommunityPost(user=citizen, content="Organizing a weekend clean-up drive near the Clock Tower park this Sunday at 7 AM. Gloves and bags provided! Let's make our city beautiful. ✨", likes=156),
                CommunityPost(user=traffic_official, content="Notice: Road maintenance works will begin on Gooty Road from tomorrow. Diversions will be in place. Please plan your commute accordingly.", likes=45)
            ]
            db.session.add_all(posts)

            # Seed transport routes
            try:
                from seed_transport import bus_routes_data, train_schedules_data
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
                print("Transport routes seeded successfully during initialization.")
            except Exception as e_seed:
                print(f"Error seeding transport data: {e_seed}")
            
            db.session.commit()
            print("System reset and seeded successfully.")
    except Exception as e:
        print(f"Error initializing database: {e}")

def ensure_demo_users():
    demo_users = [
        {'username': 'Admin User', 'email': 'admin@demo.com', 'role': 'admin', 'password': 'admin123'},
        {'username': 'Citizen Demo', 'email': 'citizen@demo.com', 'role': 'citizen', 'password': 'citizen123'},
        {'username': 'Traffic Dept', 'email': 'traffic@demo.com', 'role': 'official', 'password': 'traffic123', 'department': 'Traffic'},
        {'username': 'Water Board', 'email': 'water@demo.com', 'role': 'official', 'password': 'water123', 'department': 'Water'},
        {'username': 'Power Board', 'email': 'power@demo.com', 'role': 'official', 'password': 'power123', 'department': 'Power'},
        {'username': 'Weather Dept', 'email': 'weather@demo.com', 'role': 'official', 'password': 'weather123', 'department': 'Weather'}
    ]
    for d in demo_users:
        if not db.session.query(User).filter_by(email=d['email']).first():
            u = User(username=d['username'], email=d['email'], role=d['role'])
            if 'department' in d:
                u.department = d['department']
            u.set_password(d['password'])
            db.session.add(u)
    db.session.commit()

# Initialize DB on startup
with app.app_context():
    # Only create if doesn't exist, or you can call init_db() manually for a reset
    db.create_all()
    try:
        ensure_demo_users()
        # Verify new schema and tables to trigger reset if needed
        db.session.query(Announcement).filter_by(location=None).first()
        
        # Verify CommunityPost table and seed if empty
        if db.session.query(CommunityPost).first() is None:
            print("Seeding initial community posts...")
            citizen = db.session.query(User).filter_by(email='citizen@demo.com').first()
            traffic_official = db.session.query(User).filter_by(email='traffic@demo.com').first()
            if citizen and traffic_official:
                posts = [
                    CommunityPost(user=citizen, content="Organizing a weekend clean-up drive near the Clock Tower park this Sunday at 7 AM. Gloves and bags provided! Let's make our city beautiful. ✨", likes=156),
                    CommunityPost(user=traffic_official, content="Notice: Road maintenance works will begin on Gooty Road from tomorrow. Diversions will be in place. Please plan your commute accordingly.", likes=45)
                ]
                db.session.add_all(posts)
                db.session.commit()

        # Verify BusRoute and TrainSchedule tables and seed if empty
        if db.session.query(BusRoute).first() is None or db.session.query(TrainSchedule).first() is None:
            print("Seeding transport schedules...")
            try:
                from seed_transport import bus_routes_data, train_schedules_data
                if db.session.query(BusRoute).first() is None:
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
                
                if db.session.query(TrainSchedule).first() is None:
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
                print("Transport routes seeded successfully during startup.")
            except Exception as e_seed:
                print(f"Error seeding transport data: {e_seed}")

    except Exception as e:
        print(f"Schema error detected ({e}), resetting database to fix...")
        db.session.rollback()
        init_db()

# --- UTILS ---
@app.errorhandler(Exception)
def handle_exception(e):
    """Global error handler for all exceptions."""
    print("DEBUG CRITICAL ERROR:")
    traceback.print_exc()
    return jsonify({'error': str(e)}), 500

# --- CORE ROUTES ---

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        "status": "success",
        "message": "Smart City API is running successfully!",
        "version": "1.0.0"
    }), 200

# --- AUTHENTICATION ROUTES ---

@app.route('/api/login', methods=['POST'])
def login():
    data: dict = request.json or {}
    email = data.get('email').lower() if data.get('email') else None
    password = data.get('password')

    user = db.session.query(User).filter_by(email=email).first()
    if user and user.check_password(password):
        return jsonify({
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'role': user.role,
            'location': user.location,
            'department': user.department
        }), 200

    return jsonify({'error': 'Invalid credentials'}), 401

@app.route('/api/register', methods=['POST'])
def register():
    data: dict = request.json or {}
    if db.session.query(User).filter_by(email=data.get('email')).first():
        return jsonify({'error': 'Email already exists'}), 400

    new_user = User(
        username=data.get('username'),
        email=data.get('email').lower() if data.get('email') else None,
        role='citizen', 
        location=data.get('location', 'Ananthapuram')
    )
    new_user.set_password(data.get('password'))
    
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({
        'message': 'User created successfully',
        'user': {
            'id': new_user.id,
            'username': new_user.username,
            'email': new_user.email,
            'role': new_user.role,
            'location': new_user.location,
            'department': new_user.department
        }
    }), 201

@app.route('/api/user/<int:id>', methods=['PUT'])
def update_user(id):
    user = db.session.get(User, id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
        
    data: dict = request.json or {}
    if 'location' in data and data['location']:
        user.location = data['location']
    if 'username' in data and data['username']:
        user.username = data['username']
    if 'password' in data and data['password']:
        user.set_password(data['password'])
    
    db.session.commit()
    return jsonify({
        'id': user.id,
        'username': user.username,
        'email': user.email,
        'role': user.role,
        'location': user.location,
        'department': user.department
    }), 200

# --- DATA & GRIEVANCE ROUTES ---

@app.route('/api/announcements', methods=['GET', 'POST'])
def handle_announcements():
    if request.method == 'POST':
        data: dict = request.json or {}
        new_announcement = Announcement(
            title=data.get('title'),
            description=data.get('description'),
            type=data.get('type', 'info'),
            department=data.get('department', 'Admin'),
            location=data.get('location', '')
        )
        db.session.add(new_announcement)
        db.session.commit()
        return jsonify(new_announcement.to_dict()), 201

    announcements = db.session.query(Announcement).order_by(Announcement.created_at.desc()).all()
    return jsonify([a.to_dict() for a in announcements]), 200

@app.route('/api/complaints', methods=['GET', 'POST'])
def handle_complaints():
    if request.method == 'POST':
        data: dict = request.json or {}
        print(f"DEBUG: Received report request for userId: {data.get('userId')}")
        
        try:
            user_id = int(data.get('userId'))
        except (TypeError, ValueError):
            return jsonify({'error': 'Invalid userId'}), 400

        new_complaint = Complaint(
            user_id=user_id,
            message=data.get('message'),
            category=data.get('category', 'General'),
            location=data.get('location', 'Ananthapuram'),
            lat=data.get('lat'),
            lng=data.get('lng'),
            photo=data.get('photo'),
            priority=data.get('priority', 'medium'),
            reported_by=data.get('reportedBy', 'citizen'),
            assigned_department=data.get('assignedDepartment'),
            assigned_office=data.get('assignedOffice'),
            status='pending',
            upvotes=0
        )
        
        db.session.add(new_complaint)
        db.session.commit()
        db.session.refresh(new_complaint)
        return jsonify(new_complaint.to_dict()), 201
        
    area = request.args.get('area')
    if area:
        complaints = db.session.query(Complaint).filter_by(location=area).order_by(Complaint.created_at.desc()).all()
    else:
        complaints = db.session.query(Complaint).order_by(Complaint.created_at.desc()).all()
    return jsonify([c.to_dict() for c in complaints]), 200

@app.route('/api/complaints/<int:id>/upvote', methods=['POST'])
def upvote_complaint(id):
    complaint = db.session.get(Complaint, id)
    if complaint:
        complaint.upvotes = (complaint.upvotes or 0) + 1
        db.session.commit()
        return jsonify(complaint.to_dict()), 200
    return jsonify({'error': 'Not found'}), 404

@app.route('/api/complaints/<int:id>', methods=['PUT'])
def update_complaint(id):
    complaint = db.session.get(Complaint, id)
    if not complaint:
        return jsonify({'error': 'Not found'}), 404
        
    data: dict = request.json or {}
    if 'status' in data:
        complaint.status = data['status']
        
    db.session.commit()
    return jsonify(complaint.to_dict()), 200

# --- SERVICE & TRANSPORT ROUTES ---

@app.route('/api/emergency-contacts', methods=['GET'])
def get_emergency_contacts():
    contacts = db.session.query(EmergencyContact).all()
    return jsonify([c.to_dict() for c in contacts]), 200

@app.route('/api/services', methods=['GET'])
def get_services():
    services = db.session.query(Service).all()
    return jsonify([s.to_dict() for s in services]), 200

@app.route('/api/transport/bus', methods=['GET'])
def get_bus_routes():
    routes = db.session.query(BusRoute).all()
    return jsonify([r.to_dict() for r in routes]), 200

@app.route('/api/transport/train', methods=['GET'])
def get_train_schedules():
    schedules = db.session.query(TrainSchedule).all()
    return jsonify([t.to_dict() for t in schedules]), 200

# --- COMMUNITY ROUTES ---

@app.route('/api/community', methods=['GET', 'POST'])
def handle_community():
    if request.method == 'POST':
        data: dict = request.json or {}
        try:
            user_id = int(data.get('userId'))
        except (TypeError, ValueError):
            return jsonify({'error': 'Invalid userId'}), 400

        new_post = CommunityPost(
            user_id=user_id,
            content=data.get('content')
        )
        db.session.add(new_post)
        db.session.commit()
        db.session.refresh(new_post)
        return jsonify(new_post.to_dict()), 201

    posts = db.session.query(CommunityPost).order_by(CommunityPost.created_at.desc()).all()
    return jsonify([p.to_dict() for p in posts]), 200

@app.route('/api/community/<int:id>/like', methods=['POST'])
def like_community_post(id):
    post = db.session.get(CommunityPost, id)
    if post:
        post.likes = (post.likes or 0) + 1
        db.session.commit()
        return jsonify(post.to_dict()), 200
    return jsonify({'error': 'Not found'}), 404

if __name__ == '__main__':
    # Initialize DB with fresh seed if run directly (uncomment if reset needed)
    # init_db() 
    app.run(debug=True, port=5000)

