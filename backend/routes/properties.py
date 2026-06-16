"""
Properties API Routes - Flask version
"""

from flask import Blueprint, request, jsonify
from models import Property
from database import db
from datetime import datetime

properties_bp = Blueprint("properties", __name__)


# ============================================================================
# CREATE PROPERTY
# ============================================================================

@properties_bp.route("/", methods=["POST"])
def create_property():
    data = request.get_json()

    property_id = f"prop-{int(datetime.utcnow().timestamp())}"

    new_property = Property(
        id=property_id,
        title=data.get("title"),
        description=data.get("description"),
        location=data.get("location"),
        county=data.get("county"),
        property_type=data.get("property_type"),
        status=data.get("status"),
        price=data.get("price"),
        bedrooms=data.get("bedrooms"),
        bathrooms=data.get("bathrooms"),
        square_feet=data.get("square_feet"),
        image=data.get("image"),
        featured=data.get("featured", False)
    )

    db.session.add(new_property)
    db.session.commit()

    return jsonify({
        "message": "Property created",
        "id": property_id
    }), 201


# ============================================================================
# GET ALL PROPERTIES
# ============================================================================

@properties_bp.route("/", methods=["GET"])
def get_properties():
    properties = Property.query.all()

    result = []
    for p in properties:
        result.append({
            "id": p.id,
            "title": p.title,
            "location": p.location,
            "county": p.county,
            "price": p.price,
            "bedrooms": p.bedrooms,
            "bathrooms": p.bathrooms,
            "image": p.image,
            "featured": p.featured
        })

    return jsonify(result)


# ============================================================================
# GET SINGLE PROPERTY
# ============================================================================

@properties_bp.route("/<property_id>", methods=["GET"])
def get_property(property_id):
    p = Property.query.get(property_id)

    if not p:
        return jsonify({"error": "Property not found"}), 404

    return jsonify({
        "id": p.id,
        "title": p.title,
        "description": p.description,
        "location": p.location,
        "county": p.county,
        "price": p.price,
        "bedrooms": p.bedrooms,
        "bathrooms": p.bathrooms,
        "square_feet": p.square_feet,
        "image": p.image,
        "featured": p.featured
    })


# ============================================================================
# UPDATE PROPERTY
# ============================================================================

@properties_bp.route("/<property_id>", methods=["PUT"])
def update_property(property_id):
    p = Property.query.get(property_id)

    if not p:
        return jsonify({"error": "Property not found"}), 404

    data = request.get_json()

    for key, value in data.items():
        if hasattr(p, key):
            setattr(p, key, value)

    db.session.commit()

    return jsonify({"message": "Property updated"})


# ============================================================================
# DELETE PROPERTY
# ============================================================================

@properties_bp.route("/<property_id>", methods=["DELETE"])
def delete_property(property_id):
    p = Property.query.get(property_id)

    if not p:
        return jsonify({"error": "Property not found"}), 404

    db.session.delete(p)
    db.session.commit()

    return jsonify({"message": "Property deleted"})


# ============================================================================
# FEATURED PROPERTIES
# ============================================================================

@properties_bp.route("/featured", methods=["GET"])
def featured_properties():
    properties = Property.query.filter_by(featured=True).limit(6).all()

    result = []
    for p in properties:
        result.append({
            "id": p.id,
            "title": p.title,
            "price": p.price,
            "location": p.location,
            "image": p.image
        })

    return jsonify(result)


# ============================================================================
# SEARCH / FILTER
# ============================================================================

@properties_bp.route("/search", methods=["GET"])
def search_properties():
    county = request.args.get("county")
    min_price = request.args.get("min_price")
    max_price = request.args.get("max_price")
    bedrooms = request.args.get("bedrooms")

    query = Property.query

    if county:
        query = query.filter(Property.county.ilike(f"%{county}%"))

    if min_price:
        query = query.filter(Property.price >= int(min_price))

    if max_price:
        query = query.filter(Property.price <= int(max_price))

    if bedrooms:
        query = query.filter(Property.bedrooms >= int(bedrooms))

    results = query.all()

    return jsonify([
        {
            "id": p.id,
            "title": p.title,
            "price": p.price,
            "location": p.location
        }
        for p in results
    ])