"""
Properties API Routes
Handles all property-related endpoints (CRUD operations)
"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import and_, or_
from typing import List, Optional
from datetime import datetime

# Import models and schemas
from models import Property, PropertyType, PropertyStatus
from schemas import (
    PropertyCreate, 
    PropertyUpdate, 
    PropertyResponse, 
    PropertyListResponse,
    PropertySearchParams,
    PropertySearchResponse
)
from database import get_db

# Create router
router = APIRouter()

# ============================================================================
# CREATE - POST /api/properties
# ============================================================================

@router.post("/", response_model=PropertyResponse, status_code=201)
def create_property(
    property: PropertyCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new property
    
    **Parameters:**
    - title: Property name
    - location: Location/suburb
    - county: County name
    - price: Property price in KES
    - bedrooms: Number of bedrooms
    - bathrooms: Number of bathrooms
    - square_feet: Property size
    """
    
    # Generate ID from title and timestamp
    property_id = f"prop-{datetime.now().timestamp()}".replace(".", "")[:20]
    
    # Create new property object
    db_property = Property(
        id=property_id,
        title=property.title,
        description=property.description,
        location=property.location,
        county=property.county,
        property_type=property.property_type,
        status=property.status,
        price=property.price,
        bedrooms=property.bedrooms,
        bathrooms=property.bathrooms,
        square_feet=property.square_feet,
        image=property.image,
        featured=property.featured
    )
    
    # Add to database
    db.add(db_property)
    db.commit()
    db.refresh(db_property)
    
    print(f"✅ Property created: {property_id} - {property.title}")
    
    return db_property

# ============================================================================
# READ - GET /api/properties
# ============================================================================

@router.get("/", response_model=List[PropertyListResponse])
def get_properties(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """
    Get all properties with pagination
    
    **Parameters:**
    - skip: Number of records to skip (default: 0)
    - limit: Number of records to return (default: 10, max: 100)
    """
    
    properties = db.query(Property).offset(skip).limit(limit).all()
    print(f"📋 Retrieved {len(properties)} properties")
    
    return properties

# ============================================================================
# READ - GET /api/properties/{property_id}
# ============================================================================

@router.get("/{property_id}", response_model=PropertyResponse)
def get_property(
    property_id: str,
    db: Session = Depends(get_db)
):
    """
    Get a specific property by ID
    """
    
    property = db.query(Property).filter(Property.id == property_id).first()
    
    if not property:
        print(f"❌ Property not found: {property_id}")
        raise HTTPException(
            status_code=404,
            detail=f"Property with ID {property_id} not found"
        )
    
    print(f"✅ Retrieved property: {property_id}")
    
    return property

# ============================================================================
# UPDATE - PUT /api/properties/{property_id}
# ============================================================================

@router.put("/{property_id}", response_model=PropertyResponse)
def update_property(
    property_id: str,
    property_update: PropertyUpdate,
    db: Session = Depends(get_db)
):
    """
    Update an existing property
    """
    
    # Find property
    db_property = db.query(Property).filter(Property.id == property_id).first()
    
    if not db_property:
        print(f"❌ Property not found for update: {property_id}")
        raise HTTPException(
            status_code=404,
            detail=f"Property with ID {property_id} not found"
        )
    
    # Update only provided fields
    update_data = property_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_property, field, value)
    
    db_property.updated_at = datetime.utcnow()
    
    db.commit()
    db.refresh(db_property)
    
    print(f"✏️ Property updated: {property_id}")
    
    return db_property

# ============================================================================
# DELETE - DELETE /api/properties/{property_id}
# ============================================================================

@router.delete("/{property_id}", status_code=204)
def delete_property(
    property_id: str,
    db: Session = Depends(get_db)
):
    """
    Delete a property
    """
    
    # Find and delete property
    db_property = db.query(Property).filter(Property.id == property_id).first()
    
    if not db_property:
        print(f"❌ Property not found for deletion: {property_id}")
        raise HTTPException(
            status_code=404,
            detail=f"Property with ID {property_id} not found"
        )
    
    db.delete(db_property)
    db.commit()
    
    print(f"🗑️ Property deleted: {property_id}")
    
    return None

# ============================================================================
# SEARCH - GET /api/properties/search
# ============================================================================

@router.get("/search/filtered", response_model=PropertySearchResponse)
def search_properties(
    county: Optional[str] = Query(None),
    property_type: Optional[str] = Query(None),
    min_price: Optional[int] = Query(None),
    max_price: Optional[int] = Query(None),
    bedrooms: Optional[int] = Query(None),
    bathrooms: Optional[int] = Query(None),
    min_square_feet: Optional[int] = Query(None),
    max_square_feet: Optional[int] = Query(None),
    db: Session = Depends(get_db)
):
    """
    Search properties with advanced filters
    
    **Available filters:**
    - county: Filter by county (e.g., "Nairobi")
    - property_type: Filter by type (e.g., "Apartment")
    - min_price: Minimum price in KES
    - max_price: Maximum price in KES
    - bedrooms: Filter by number of bedrooms
    - bathrooms: Filter by number of bathrooms
    - min_square_feet: Minimum property size
    - max_square_feet: Maximum property size
    
    **Example:**
    GET /api/properties/search/filtered?county=Nairobi&bedrooms=3&min_price=1000000&max_price=5000000
    """
    
    # Start with base query
    query = db.query(Property)
    
    # Apply filters
    filters = []
    
    if county:
        filters.append(Property.county.ilike(f"%{county}%"))
        print(f"🔍 Filtering by county: {county}")
    
    if property_type:
        filters.append(Property.property_type == property_type)
        print(f"🔍 Filtering by type: {property_type}")
    
    if min_price is not None:
        filters.append(Property.price >= min_price)
        print(f"🔍 Filtering min price: {min_price}")
    
    if max_price is not None:
        filters.append(Property.price <= max_price)
        print(f"🔍 Filtering max price: {max_price}")
    
    if bedrooms is not None:
        filters.append(Property.bedrooms >= bedrooms)
        print(f"🔍 Filtering bedrooms: {bedrooms}+")
    
    if bathrooms is not None:
        filters.append(Property.bathrooms >= bathrooms)
        print(f"🔍 Filtering bathrooms: {bathrooms}+")
    
    if min_square_feet is not None:
        filters.append(Property.square_feet >= min_square_feet)
        print(f"🔍 Filtering min sqft: {min_square_feet}")
    
    if max_square_feet is not None:
        filters.append(Property.square_feet <= max_square_feet)
        print(f"🔍 Filtering max sqft: {max_square_feet}")
    
    # Apply all filters
    if filters:
        query = query.filter(and_(*filters))
    
    # Get results
    results = query.all()
    
    print(f"✅ Search returned {len(results)} properties")
    
    return PropertySearchResponse(
        total_count=len(results),
        results=results
    )

# ============================================================================
# FEATURED - GET /api/properties/featured
# ============================================================================

@router.get("/featured/items", response_model=List[PropertyListResponse])
def get_featured_properties(
    limit: int = Query(6, ge=1, le=20),
    db: Session = Depends(get_db)
):
    """
    Get featured properties
    
    **Parameters:**
    - limit: Number of featured properties to return (default: 6)
    """
    
    featured = db.query(Property).filter(Property.featured == True).limit(limit).all()
    print(f"⭐ Retrieved {len(featured)} featured properties")
    
    return featured

# ============================================================================
# BY COUNTY - GET /api/properties/county/{county_name}
# ============================================================================

@router.get("/county/{county_name}", response_model=List[PropertyListResponse])
def get_properties_by_county(
    county_name: str,
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """
    Get properties by county
    """
    
    properties = db.query(Property).filter(
        Property.county.ilike(f"%{county_name}%")
    ).limit(limit).all()
    
    print(f"📍 Retrieved {len(properties)} properties in {county_name}")
    
    return properties

# ============================================================================
# STATISTICS - GET /api/properties/stats
# ============================================================================

@router.get("/stats/overview", response_model=dict)
def get_properties_stats(db: Session = Depends(get_db)):
    """
    Get property statistics
    """
    
    total = db.query(Property).count()
    featured = db.query(Property).filter(Property.featured == True).count()
    avg_price = db.query(Property).with_entities(db.func.avg(Property.price)).scalar() or 0
    
    stats = {
        "total_properties": total,
        "featured_properties": featured,
        "average_price": int(avg_price),
        "counties": db.query(Property.county).distinct().count()
    }
    
    print(f"📊 Statistics: {total} total properties, {featured} featured")
    
    return stats
