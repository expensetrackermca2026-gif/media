# -*- coding: utf-8 -*-
"""
Database Models for PostgreSQL with SQLAlchemy
"""
from flask_sqlalchemy import SQLAlchemy
import json

db = SQLAlchemy()

class Product(db.Model):
    __tablename__ = 'products'
    
    id = db.Column(db.String(100), primary_key=True)
    name = db.Column(db.String(255), nullable=False)
    category = db.Column(db.String(50), nullable=False) # 'rental' | 'digital'
    sub_category = db.Column(db.String(50), nullable=False) # 'camera' | 'lens' | 'sfx' etc.
    price = db.Column(db.Float, nullable=False)
    per_day = db.Column(db.Boolean, default=False)
    image = db.Column(db.Text, nullable=False)
    description = db.Column(db.Text, nullable=False)
    specs = db.Column(db.Text, nullable=True) # JSON array as string
    rating = db.Column(db.Float, default=5.0)
    popular = db.Column(db.Boolean, default=False)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'category': self.category,
            'subCategory': self.sub_category,
            'price': self.price,
            'perDay': self.per_day,
            'image': self.image,
            'description': self.description,
            'specs': json.loads(self.specs) if self.specs else [],
            'rating': self.rating,
            'popular': self.popular
        }

class Booking(db.Model):
    __tablename__ = 'bookings'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    studio_id = db.Column(db.String(100), nullable=False)
    client_name = db.Column(db.String(255), nullable=False)
    client_email = db.Column(db.String(255), nullable=False)
    booking_date = db.Column(db.String(50), nullable=False) # YYYY-MM-DD
    booking_hour = db.Column(db.Integer, nullable=False) # 24-hr format
    hours_duration = db.Column(db.Integer, nullable=False)
    total_price = db.Column(db.Float, nullable=False)
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())

    def to_dict(self):
        return {
            'id': self.id,
            'studioId': self.studio_id,
            'clientName': self.client_name,
            'clientEmail': self.client_email,
            'bookingDate': self.booking_date,
            'bookingHour': self.booking_hour,
            'hoursDuration': self.hours_duration,
            'totalPrice': self.total_price,
            'createdAt': self.created_at.isoformat() if self.created_at else None
        }

class Order(db.Model):
    __tablename__ = 'orders'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    client_email = db.Column(db.String(255), nullable=False)
    items_json = db.Column(db.Text, nullable=False) # Stores the items in cart as stringified JSON
    total_amount = db.Column(db.Float, nullable=False)
    payment_status = db.Column(db.String(50), default='Completed') # Simulating completed checkout
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())

    def to_dict(self):
        return {
            'id': self.id,
            'clientEmail': self.client_email,
            'items': json.loads(self.items_json),
            'totalAmount': self.total_amount,
            'paymentStatus': self.payment_status,
            'createdAt': self.created_at.isoformat() if self.created_at else None
        }
