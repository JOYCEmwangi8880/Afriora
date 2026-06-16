"""
Neighborhoods API Routes - Flask version
"""

from flask import Blueprint, request, jsonify
from models import Neighborhood
from database import db
from datetime import datetime

neighborhoods_bp = Blueprint("neighborhoods", __name__)


# ============================================================================
# CREATE NEIGHBORHOOD
# ============================================================================

@neighborhoods_bp.route("/", methods=["POST"])
def create_neighborhood():
    data = request.get_json()

    neighborhood_id = f"nbh-{int(datetime.utcnow().timestamp())}"

    # Check if slug exists (optional safety)
    if "slug" in data:
        existing = Neighborhood.query.filter_by(slug=data["slug"]).first()
        if existing:
            return jsonify({"error": "Slug already exists"}), 400

    new_neighborhood = Neighborhood(
        id=neighborhood_id,
        slug=data.get("slug"),
        name=data.get("name"),
        county=data.get("county"),
        description=data.get("description"),
        image=data.get("image"),
        average_price=data.get("average_price"),
        price_range=data.get("price_range"),
        properties_count=data.get("properties_count", 0)
    )

    db.session.add(new_neighborhood)
    db.session.commit()

    return jsonify({
        "message": "Neighborhood created",
        "id": neighborhood_id
    }), 201


# ============================================================================
# GET ALL NEIGHBORHOODS
# ============================================================================

@neighborhoods_bp.route("/", methods=["GET"])
def get_neighborhoods():
    county = request.args.get("county")

    query = Neighborhood.query

    if county:
        query = query.filter(Neighborhood.county.ilike(f"%{county}%"))

    neighborhoods = query.all()

    return jsonify([
        {
            "id": n.id,
            "name": n.name,
            "county": n.county,
            "description": n.description,
            "image": n.image,
            "properties_count": n.properties_count
        }
        for n in neighborhoods
    ])


# ============================================================================
# GET SINGLE NEIGHBORHOOD
# ============================================================================

@neighborhoods_bp.route("/<neighborhood_id>", methods=["GET"])
def get_neighborhood(neighborhood_id):
    n = Neighborhood.query.get(neighborhood_id)

    if not n:
        return jsonify({"error": "Neighborhood not found"}), 404

    return jsonify({
        "id": n.id,
        "name": n.name,
        "county": n.county,
        "description": n.description,
        "image": n.image,
        "average_price": n.average_price,
        "price_range": n.price_range,
        "properties_count": n.properties_count
    })


# ============================================================================
# UPDATE NEIGHBORHOOD
# ============================================================================

@neighborhoods_bp.route("/<neighborhood_id>", methods=["PUT"])
def update_neighborhood(neighborhood_id):
    n = Neighborhood.query.get(neighborhood_id)

    if not n:
        return jsonify({"error": "Neighborhood not found"}), 404

    data = request.get_json()

    for key, value in data.items():
        if hasattr(n, key):
            setattr(n, key, value)

    db.session.commit()

    return jsonify({"message": "Neighborhood updated"})


# ============================================================================
# DELETE NEIGHBORHOOD
# ============================================================================

@neighborhoods_bp.route("/<neighborhood_id>", methods=["DELETE"])
def delete_neighborhood(neighborhood_id):
    n = Neighborhood.query.get(neighborhood_id)

    if not n:
        return jsonify({"error": "Neighborhood not found"}), 404

    db.session.delete(n)
    db.session.commit()

    return jsonify({"message": "Neighborhood deleted"})


# ============================================================================
# SEARCH NEIGHBORHOODS
# ============================================================================

@neighborhoods_bp.route("/search", methods=["GET"])
def search_neighborhoods():
    search = request.args.get("search")
    county = request.args.get("county")

    query = Neighborhood.query

    if search:
        query = query.filter(
            Neighborhood.name.ilike(f"%{search}%") |
            Neighborhood.description.ilike(f"%{search}%")
        )

    if county:
        query = query.filter(Neighborhood.county.ilike(f"%{county}%"))

    results = query.all()

    return jsonify([
        {
            "id": n.id,
            "name": n.name,
            "county": n.county,
            "description": n.description
        }
        for n in results
    ])


# ============================================================================
# STATS
# ============================================================================

@neighborhoods_bp.route("/stats", methods=["GET"])
def neighborhoods_stats():
    total = Neighborhood.query.count()
    counties = db.session.query(Neighborhood.county).distinct().count()

    return jsonify({
        "total_neighborhoods": total,
        "total_counties": counties
    })