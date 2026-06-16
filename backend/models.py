"""
DATABASE MODELS - FLASK-SQLALCHEMY
Defines all database table structures for Properties and Neighborhoods
"""

from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, Enum
from database import db
import enum

# ============================================================================
# PROPERTY ENUMS
# ============================================================================

class PropertyType(str, enum.Enum):
    """Property type enumeration"""
    APARTMENT = "Apartment"
    TOWNHOUSE = "Townhouse"
    STANDALONE = "Standalone"
    COMMERCIAL = "Commercial"
    LAND = "Land"

class PropertyStatus(str, enum.Enum):
    """Property listing status"""
    FOR_SALE = "For Sale"
    FOR_RENT = "For Rent"
    SOLD = "Sold"
    RENTED = "Rented"

# ============================================================================
# PROPERTY MODEL
# ============================================================================

class Property(db.Model):
    """
    Property Model - Represents a real estate property
    Maps to 'properties' table in MySQL database
    """
    __tablename__ = "properties"

    # Primary Key
    id = Column(String(50), primary_key=True, index=True)
    
    # Basic Information
    title = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)
    
    # Location Information
    location = Column(String(100), nullable=False, index=True)
    county = Column(String(100), nullable=False, index=True)
    
    # Property Details
    property_type = Column(Enum(PropertyType), nullable=False, default=PropertyType.STANDALONE)
    status = Column(Enum(PropertyStatus), nullable=False, default=PropertyStatus.FOR_SALE)
    
    # Pricing
    price = Column(Integer, nullable=False, index=True)  # In KES
    
    # Physical Attributes
    bedrooms = Column(Integer, nullable=False, index=True)
    bathrooms = Column(Integer, nullable=False)
    square_feet = Column(Integer, nullable=False)
    
    # Media
    image = Column(String(255), nullable=True)  # Path to image file
    
    # Status
    featured = Column(Boolean, default=False)
    
    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self):
        return f"<Property(id={self.id}, title={self.title}, location={self.location})>"

# ============================================================================
# NEIGHBORHOOD MODEL
# ============================================================================

class Neighborhood(db.Model):
    """
    Neighborhood Model - Represents a location/community
    Maps to 'neighborhoods' table in MySQL database
    """
    __tablename__ = "neighborhoods"

    # Primary Key
    id = Column(String(50), primary_key=True, index=True)
    slug = Column(String(100), unique=True, index=True)
    
    # Basic Information
    name = Column(String(100), nullable=False, unique=True, index=True)
    county = Column(String(100), nullable=False, index=True)
    description = Column(Text, nullable=False)
    short_description = Column(String(255), nullable=True)
    
    # Media
    image = Column(String(255), nullable=True)  # Path to image file
    
    # Market Data
    average_price = Column(String(50), nullable=True)  # e.g., "KES 3,800,000"
    price_range = Column(String(100), nullable=True)  # e.g., "KES 1.8M - KES 7.5M"
    properties_count = Column(Integer, default=0)
    average_price_per_sqm = Column(String(50), nullable=True)
    median_days_on_market = Column(Integer, nullable=True)
    price_change = Column(String(20), nullable=True)  # e.g., "+6.5%"
    market_trend = Column(String(10), nullable=True)  # "up" or "down"
    
    # Market Insights
    market_insights = Column(Text, nullable=True)
    
    # Transport Information
    transport_description = Column(Text, nullable=True)
    transport_to_nairobi = Column(String(100), nullable=True)  # e.g., "2-2.5 hours"
    transport_to_kisumu = Column(String(100), nullable=True)
    
    # Demographics
    demographics_avg_age = Column(String(20), nullable=True)
    demographics_families_percent = Column(String(10), nullable=True)
    demographics_investors_percent = Column(String(10), nullable=True)
    demographics_expat_percent = Column(String(10), nullable=True)
    
    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self):
        return f"<Neighborhood(id={self.id}, name={self.name}, county={self.county})>"

# ============================================================================
# AMENITY MODEL (for neighborhoods)
# ============================================================================

class Amenity(db.Model):
    """
    Amenity Model - Represents amenities available in a neighborhood
    """
    __tablename__ = "amenities"

    id = Column(Integer, primary_key=True, index=True)
    neighborhood_id = Column(String(50), index=True)
    amenity_name = Column(String(100), nullable=False)
    
    created_at = Column(DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<Amenity(id={self.id}, neighborhood_id={self.neighborhood_id}, amenity_name={self.amenity_name})>"

# ============================================================================
# SCHOOL MODEL (for neighborhoods)
# ============================================================================

class School(db.Model):
    """
    School Model - Represents schools in a neighborhood
    """
    __tablename__ = "schools"

    id = Column(Integer, primary_key=True, index=True)
    neighborhood_id = Column(String(50), index=True)
    school_name = Column(String(150), nullable=False)
    school_level = Column(String(50), nullable=False)  # Primary, Secondary, etc.
    distance = Column(String(50), nullable=True)  # e.g., "2km"
    
    created_at = Column(DateTime, default=datetime.utcnow)

    def __repr__(self):
        return f"<School(id={self.id}, neighborhood_id={self.neighborhood_id}, school_name={self.school_name})>"
