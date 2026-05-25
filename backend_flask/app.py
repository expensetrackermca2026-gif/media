# -*- coding: utf-8 -*-
"""
Python Flask Backend Server integrated with PostgreSQL and Google GenAI
"""
import os
import json
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from models import db, Product, Booking, Order

load_dotenv()

app = Flask(__name__)
CORS(app)

# Database URI configuration for PostgreSQL
# e.g., postgresql://username:password@localhost:5432/media_house
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/media_house")
app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)

# Seed database with initial cinematic inventory if empty
def seed_inventory():
    if Product.query.first() is None:
        initial_products = [
            {
                "id": "red-vraptor",
                "name": "RED V-Raptor 8K VV Cinema Package",
                "category": "rental",
                "sub_category": "camera",
                "price": 495.0,
                "per_day": True,
                "image": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80",
                "description": "Groundbreaking multi-format 8K VV sensor capable of recording VistaVision. Complete shooter's accessories bundle.",
                "specs": json.dumps(["8K multi-format VV + S35 sensor", "17 stops of dynamic range", "In-camera ND systems", "3x 1TB CFexpress cards"]),
                "rating": 4.9,
                "popular": True
            },
            {
                "id": "arri-alexa-mini-lf",
                "name": "ARRI Alexa Mini LF Starter Pack",
                "category": "rental",
                "sub_category": "camera",
                "price": 650.0,
                "per_day": True,
                "image": "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80",
                "description": "Gold-standard Alexa Large Format sensor in a compact body. Perfection in organic flare and color reproduction.",
                "specs": json.dumps(["4.5K LF sensor", "ARRI LPL / PL active mounts", "OLED monitor MVF-2", "4x 1TB Codex capture drives"]),
                "rating": 5.0,
                "popular": True
            },
            {
                "id": "cyberpunk-luts",
                "name": "Cyberpunk Tokyo Cinematic LUT Pack",
                "category": "digital",
                "sub_category": "luts",
                "price": 39.0,
                "per_day": False,
                "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
                "description": "25 Master grading files for LOG, REDRaw, and Rec709 footage. Highly stylized cyberpunk neon overlays.",
                "specs": json.dumps([".cube compatible with DaVinci, Premiere, FCP", "Warm-glow metadata", "Includes 3 grain modifiers"]),
                "rating": 4.9,
                "popular": True
            }
        ]
        for p in initial_products:
            new_p = Product(
                id=p["id"],
                name=p["name"],
                category=p["category"],
                sub_category=p["sub_category"],
                price=p["price"],
                per_day=p["per_day"],
                image=p["image"],
                description=p["description"],
                specs=p["specs"],
                rating=p["rating"],
                popular=p["popular"]
            )
            db.session.add(new_p)
        db.session.commit()
        print("Database successfully seeded with Initial Cinematic Catalog.")

# Create database tables upon initialization
with app.app_context():
    db.create_all()
    seed_inventory()

@app.route("/api/health", methods=["GET"])
def health_check():
    return jsonify({"status": "healthy", "service": "Cinematic Media Production API"})

# GET ALL PRODUCTS / RENTALS
@app.route("/api/products", methods=["GET"])
def get_products():
    category = request.args.get("category")
    query = Product.query
    if category:
        query = query.filter_by(category=category)
    products = query.all()
    return jsonify([p.to_dict() for p in products])

# PLACE AN ECOMMERCE ORDER
@app.route("/api/checkout", methods=["POST"])
def place_order():
    data = request.json or {}
    email = data.get("email")
    items = data.get("items", [])
    total = data.get("total", 0.0)

    if not email or len(items) == 0:
        return jsonify({"error": "Missing client email or shopping cart items"}), 400

    new_order = Order(
        client_email=email,
        items_json=json.dumps(items),
        total_amount=total,
        payment_status="Completed"
    )
    db.session.add(new_order)
    db.session.commit()

    return jsonify({
        "success": True,
        "orderId": new_order.id,
        "message": f"Cinematic items successfully purchased! Confirmation receipt dispatched to {email}."
    }), 201

# BOOK A STUDIO SESSION
@app.route("/api/bookings", methods=["POST"])
def book_stage():
    data = request.json or {}
    studio_id = data.get("studioId")
    client_name = data.get("clientName")
    client_email = data.get("clientEmail")
    booking_date = data.get("bookingDate")
    booking_hour = data.get("bookingHour")
    hours = data.get("hours", 1)
    price_per_hour = data.get("pricePerHour", 150)

    if not all([studio_id, client_name, client_email, booking_date, booking_hour]):
        return jsonify({"error": "Incomplete booking metrics provided"}), 400

    total = float(hours) * float(price_per_hour)

    new_booking = Booking(
        studio_id=studio_id,
        client_name=client_name,
        client_email=client_email,
        booking_date=booking_date,
        booking_hour=int(booking_hour),
        hours_duration=int(hours),
        total_price=total
    )
    db.session.add(new_booking)
    db.session.commit()

    return jsonify({
        "success": True,
        "booking": new_booking.to_dict(),
        "message": f"Studio stage reserved successfully! Session logged for {booking_date} at {booking_hour}:00."
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
