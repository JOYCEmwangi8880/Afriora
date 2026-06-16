"""
Afriora Homes - Database Models
Flask + SQLAlchemy
"""

from datetime import datetime
import enum
from database import db


# ============================================================================
# ENUMS
# ============================================================================

class PropertyType(enum.Enum):
    APARTMENT = "Apartment"
    TOWNHOUSE = "Townhouse"
    STANDALONE = "Standalone"
    COMMERCIAL = "Commercial"
    LAND = "Land"


class PropertyStatus(enum.Enum):
    FOR_SALE = "For Sale"
    FOR_RENT = "For Rent"
    SOLD = "Sold"
    RENTED = "Rented"


# ============================================================================
# PROPERTY MODEL
# ============================================================================

class Property(db.Model):
    __tablename__ = "properties"

    id = db.Column(db.String(50), primary_key=True)

    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text)

    location = db.Column(db.String(100), nullable=False)
    county = db.Column(db.String(100), nullable=False)

    property_type = db.Column(db.Enum(PropertyType), default=PropertyType.STANDALONE)
    status = db.Column(db.Enum(PropertyStatus), default=PropertyStatus.FOR_SALE)

    price = db.Column(db.Integer, nullable=False)

    bedrooms = db.Column(db.Integer)
    bathrooms = db.Column(db.Integer)
    square_feet = db.Column(db.Integer)

    image = db.Column(db.String(255))
    featured = db.Column(db.Boolean, default=False)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)


# ============================================================================
# NEIGHBORHOOD MODEL
# ============================================================================

class Neighborhood(db.Model):
    __tablename__ = "neighborhoods"

    id = db.Column(db.String(50), primary_key=True)

    name = db.Column(db.String(100), nullable=False)
    county = db.Column(db.String(100), nullable=False)

    description = db.Column(db.Text)

    image = db.Column(db.String(255))

    average_price = db.Column(db.String(50))
    price_range = db.Column(db.String(100))

    properties_count = db.Column(db.Integer, default=0)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)


# ============================================================================
# AMENITY MODEL
# ============================================================================

class Amenity(db.Model):
    __tablename__ = "amenities"

    id = db.Column(db.Integer, primary_key=True)

    neighborhood_id = db.Column(db.String(50), db.ForeignKey("neighborhoods.id"))

    name = db.Column(db.String(100), nullable=False)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)


# ============================================================================
# SCHOOL MODEL
# ============================================================================

class School(db.Model):
    __tablename__ = "schools"

    id = db.Column(db.Integer, primary_key=True)

    neighborhood_id = db.Column(db.String(50), db.ForeignKey("neighborhoods.id"))

    name = db.Column(db.String(150), nullable=False)

    level = db.Column(db.String(50))  # Primary / Secondary

    distance = db.Column(db.String(50))

    created_at = db.Column(db.DateTime, default=datetime.utcnow)