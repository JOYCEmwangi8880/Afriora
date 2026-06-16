"""
SERIALIZERS - FLASK RESPONSE FORMATTING
Converts database models to JSON-serializable dictionaries
"""

def serialize_property(property_obj):
    """
    Convert Property model to dictionary for JSON response
    Color: LIGHT BLUE - Property serialization
    """
    if not property_obj:
        return None
    
    return {
        "id": property_obj.id,
        "title": property_obj.title,
        "description": property_obj.description,
        "location": property_obj.location,
        "county": property_obj.county,
        "property_type": property_obj.property_type.value if property_obj.property_type else None,
        "status": property_obj.status.value if property_obj.status else None,
        "price": property_obj.price,
        "bedrooms": property_obj.bedrooms,
        "bathrooms": property_obj.bathrooms,
        "square_feet": property_obj.square_feet,
        "image": property_obj.image,
        "featured": property_obj.featured,
        "created_at": property_obj.created_at.isoformat() if property_obj.created_at else None,
        "updated_at": property_obj.updated_at.isoformat() if property_obj.updated_at else None,
    }

def serialize_neighborhood(neighborhood_obj):
    """
    Convert Neighborhood model to dictionary for JSON response
    Color: LIGHT GREEN - Neighborhood serialization
    """
    if not neighborhood_obj:
        return None
    
    return {
        "id": neighborhood_obj.id,
        "slug": neighborhood_obj.slug,
        "name": neighborhood_obj.name,
        "county": neighborhood_obj.county,
        "description": neighborhood_obj.description,
        "short_description": neighborhood_obj.short_description,
        "image": neighborhood_obj.image,
        "average_price": neighborhood_obj.average_price,
        "price_range": neighborhood_obj.price_range,
        "properties_count": neighborhood_obj.properties_count,
        "average_price_per_sqm": neighborhood_obj.average_price_per_sqm,
        "median_days_on_market": neighborhood_obj.median_days_on_market,
        "price_change": neighborhood_obj.price_change,
        "market_trend": neighborhood_obj.market_trend,
        "market_insights": neighborhood_obj.market_insights,
        "transport_description": neighborhood_obj.transport_description,
        "transport_to_nairobi": neighborhood_obj.transport_to_nairobi,
        "transport_to_kisumu": neighborhood_obj.transport_to_kisumu,
        "demographics": {
            "avg_age": neighborhood_obj.demographics_avg_age,
            "families_percent": neighborhood_obj.demographics_families_percent,
            "investors_percent": neighborhood_obj.demographics_investors_percent,
            "expat_percent": neighborhood_obj.demographics_expat_percent,
        },
        "created_at": neighborhood_obj.created_at.isoformat() if neighborhood_obj.created_at else None,
        "updated_at": neighborhood_obj.updated_at.isoformat() if neighborhood_obj.updated_at else None,
    }

def serialize_amenity(amenity_obj):
    """
    Convert Amenity model to dictionary
    Color: LIGHT YELLOW - Amenity serialization
    """
    if not amenity_obj:
        return None
    
    return {
        "id": amenity_obj.id,
        "neighborhood_id": amenity_obj.neighborhood_id,
        "amenity_name": amenity_obj.amenity_name,
        "created_at": amenity_obj.created_at.isoformat() if amenity_obj.created_at else None,
    }

def serialize_school(school_obj):
    """
    Convert School model to dictionary
    Color: LIGHT ORANGE - School serialization
    """
    if not school_obj:
        return None
    
    return {
        "id": school_obj.id,
        "neighborhood_id": school_obj.neighborhood_id,
        "school_name": school_obj.school_name,
        "school_level": school_obj.school_level,
        "distance": school_obj.distance,
        "created_at": school_obj.created_at.isoformat() if school_obj.created_at else None,
    }

# Batch serializers for lists
def serialize_properties(properties_list):
    """Serialize list of properties"""
    return [serialize_property(p) for p in properties_list]

def serialize_neighborhoods(neighborhoods_list):
    """Serialize list of neighborhoods"""
    return [serialize_neighborhood(n) for n in neighborhoods_list]
