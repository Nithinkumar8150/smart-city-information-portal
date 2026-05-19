from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timezone, timedelta

IST = timezone(timedelta(hours=5, minutes=30))

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255))
    role = db.Column(db.String(20), default='citizen') # 'citizen', 'admin', 'official'
    location = db.Column(db.String(200), default='Ananthapuram') # User's default city/area
    department = db.Column(db.String(100), nullable=True) # For officials
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
        
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

class Announcement(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=False)
    type = db.Column(db.String(50)) # e.g., 'warning', 'info', 'alert'
    department = db.Column(db.String(100), nullable=True) # Department that posted it
    location = db.Column(db.String(200), nullable=True) # Specific area/location
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(IST))
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'type': self.type,
            'department': self.department or "Admin",
            'location': self.location,
            'createdAt': self.created_at.strftime("%Y-%m-%d")
        }

class Complaint(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    user = db.relationship('User', backref=db.backref('complaints', lazy=True))
    message = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(50), default='General')
    location = db.Column(db.String(200)) # Where the issue is (Text)
    lat = db.Column(db.Float, nullable=True) # Geo-Latitude
    lng = db.Column(db.Float, nullable=True) # Geo-Longitude
    photo = db.Column(db.Text, nullable=True) # Photo URL or Base64
    priority = db.Column(db.String(20), default='medium') # 'low', 'medium', 'high'
    reported_by = db.Column(db.String(20), default='citizen') # 'citizen' or 'admin'
    assigned_department = db.Column(db.String(100), nullable=True) # E.g. "Road Maintenance Dept"
    assigned_office = db.Column(db.String(200), nullable=True) # E.g. "City Infrastructure HQ"
    upvotes = db.Column(db.Integer, default=0) # Community upvotes
    status = db.Column(db.String(20), default='pending') # 'pending', 'in-progress', 'resolved'
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(IST))
    
    def to_dict(self):
        return {
            'id': self.id,
            'userId': self.user_id,
            'username': self.user.username if self.user else "Citizen",
            'message': self.message,
            'category': self.category,
            'location': self.location,
            'lat': self.lat,
            'lng': self.lng,
            'photo': self.photo,
            'priority': self.priority,
            'reportedBy': self.reported_by,
            'assignedDepartment': self.assigned_department,
            'assignedOffice': self.assigned_office,
            'upvotes': self.upvotes,
            'status': self.status,
            'createdAt': self.created_at.strftime("%Y-%m-%d %H:%M")
        }

class EmergencyContact(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    number = db.Column(db.String(20), nullable=False)
    icon = db.Column(db.String(50))
    description = db.Column(db.String(255))
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'number': self.number,
            'icon': self.icon,
            'description': self.description
        }

class Service(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.String(255))
    icon = db.Column(db.String(50))
    category = db.Column(db.String(50))
    route = db.Column(db.String(100))
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'icon': self.icon,
            'category': self.category,
            'route': self.route
        }

class BusRoute(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    route_number = db.Column(db.String(50), nullable=False)
    from_city = db.Column(db.String(100), nullable=False)
    to_city = db.Column(db.String(100), nullable=False)
    via = db.Column(db.String(255)) # Store as JSON or comma-separated
    departure_time = db.Column(db.String(50))
    arrival_time = db.Column(db.String(50))
    frequency = db.Column(db.String(100))
    fare = db.Column(db.Integer)
    bus_type = db.Column(db.String(50))
    delay = db.Column(db.String(50), default="On time")
    
    def to_dict(self):
        return {
            'id': self.id,
            'routeNumber': self.route_number,
            'from': self.from_city,
            'to': self.to_city,
            'via': self.via.split(',') if self.via else [],
            'departureTime': self.departure_time,
            'arrivalTime': self.arrival_time,
            'frequency': self.frequency,
            'fare': self.fare,
            'busType': self.bus_type,
            'delay': self.delay
        }

class CommunityPost(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    user = db.relationship('User', backref=db.backref('community_posts', lazy=True))
    content = db.Column(db.Text, nullable=False)
    likes = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(IST))

    def to_dict(self):
        return {
            'id': self.id,
            'userId': self.user_id,
            'username': self.user.username if self.user else "Citizen",
            'role': self.user.role if self.user else "citizen",
            'content': self.content,
            'likes': self.likes,
            'createdAt': self.created_at.strftime("%Y-%m-%d %H:%M")
        }

class TrainSchedule(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    train_number = db.Column(db.String(20), nullable=False)
    train_name = db.Column(db.String(100), nullable=False)
    from_station = db.Column(db.String(100), nullable=False)
    to_station = db.Column(db.String(100), nullable=False)
    departure_time = db.Column(db.String(50))
    arrival_time = db.Column(db.String(50))
    days = db.Column(db.String(100))
    platform = db.Column(db.Integer)
    fare_2nd_class = db.Column(db.Integer)
    fare_sleeper = db.Column(db.Integer)
    
    def to_dict(self):
        return {
            'id': self.id,
            'trainNumber': self.train_number,
            'trainName': self.train_name,
            'from': self.from_station,
            'to': self.to_station,
            'departureTime': self.departure_time,
            'arrivalTime': self.arrival_time,
            'days': self.days,
            'platform': self.platform,
            'fare2ndClass': self.fare_2nd_class,
            'fareSleeper': self.fare_sleeper
        }
