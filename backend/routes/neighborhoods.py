"""
Neighborhoods API Routes
Handles all neighborhood-related endpoints (CRUD operations)
"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime

# Import models and schemas
from models import Neighborhood
from schemas import (
    NeighborhoodCreate,
    NeighborhoodUpdate,
    NeighborhoodResponse,
    NeighborhoodListResponse
)
from database import get_db

# Create router
router = APIRouter()

# ============================================================================
# CREATE - POST /api/neighborhoods
# ============================================================================

@router.post("/", response_model=NeighborhoodResponse, status_code=201)
def create_neighborhood(
    neighborhood: NeighborhoodCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new neighborhood
    """
    
    # Check if slug already exists
    existing = db.query(Neighborhood).filter(Neighborhood.slug == neighborhood.slug).first()
    if existing:
        raise HTTPException(
            status_code=400,
            detail=f"Neighborhood with slug '{neighborhood.slug}' already exists"
        )
    
    # Generate ID
    neighborhood_id = f"nbh-{datetime.now().timestamp()}".replace(".", "")[:20]
    
    # Create new neighborhood
    db_neighborhood = Neighborhood(
        id=neighborhood_id,
        slug=neighborhood.slug,
        name=neighborhood.name,
        county=neighborhood.county,
        description=neighborhood.description,
        short_description=neighborhood.short_description,
        image=neighborhood.image,
        average_price=neighborhood.average_price,
        price_range=neighborhood.price_range,
        properties_count=neighborhood.properties_count,
        average_price_per_sqm=neighborhood.average_price_per_sqm,
        median_days_on_market=neighborhood.median_days_on_market,
        price_change=neighborhood.price_change,
        market_trend=neighborhood.market_trend,
        market_insights=neighborhood.market_insights,
        transport_description=neighborhood.transport_description,
        transport_to_nairobi=neighborhood.transport_to_nairobi,
        transport_to_kisumu=neighborhood.transport_to_kisumu,
        demographics_avg_age=neighborhood.demographics_avg_age,
        demographics_families_percent=neighborhood.demographics_families_percent,
        demographics_investors_percent=neighborhood.demographics_investors_percent,
        demographics_expat_percent=neighborhood.demographics_expat_percent
    )
    
    db.add(db_neighborhood)
    db.commit()
    db.refresh(db_neighborhood)
    
    print(f"✅ Neighborhood created: {neighborhood_id} - {neighborhood.name}")
    
    return db_neighborhood

# ============================================================================
# READ - GET /api/neighborhoods
# ============================================================================

@router.get("/", response_model=List[NeighborhoodListResponse])
def get_neighborhoods(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    county: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """
    Get all neighborhoods with optional filters
    
    **Parameters:**
    - skip: Number of records to skip (default: 0)
    - limit: Number of records to return (default: 10)
    - county: Filter by county (optional)
    """
    
    query = db.query(Neighborhood)
    
    if county:
        query = query.filter(Neighborhood.county.ilike(f"%{county}%"))
        print(f"🔍 Filtering neighborhoods by county: {county}")
    
    neighborhoods = query.offset(skip).limit(limit).all()
    print(f"📋 Retrieved {len(neighborhoods)} neighborhoods")
    
    return neighborhoods

# ============================================================================
# READ - GET /api/neighborhoods/{neighborhood_id}
# ============================================================================

@router.get("/{neighborhood_id}", response_model=NeighborhoodResponse)
def get_neighborhood(
    neighborhood_id: str,
    db: Session = Depends(get_db)
):
    """
    Get a specific neighborhood by ID
    """
    
    neighborhood = db.query(Neighborhood).filter(Neighborhood.id == neighborhood_id).first()
    
    if not neighborhood:
        print(f"❌ Neighborhood not found: {neighborhood_id}")
        raise HTTPException(
            status_code=404,
            detail=f"Neighborhood with ID {neighborhood_id} not found"
        )
    
    print(f"✅ Retrieved neighborhood: {neighborhood_id}")
    
    return neighborhood

# ============================================================================
# READ BY SLUG - GET /api/neighborhoods/slug/{slug}
# ============================================================================

@router.get("/slug/{slug}", response_model=NeighborhoodResponse)
def get_neighborhood_by_slug(
    slug: str,
    db: Session = Depends(get_db)
):
    """
    Get a neighborhood by slug (friendly URL)
    """
    
    neighborhood = db.query(Neighborhood).filter(Neighborhood.slug == slug).first()
    
    if not neighborhood:
        print(f"❌ Neighborhood not found with slug: {slug}")
        raise HTTPException(
            status_code=404,
            detail=f"Neighborhood with slug '{slug}' not found"
        )
    
    print(f"✅ Retrieved neighborhood by slug: {slug}")
    
    return neighborhood

# ============================================================================
# UPDATE - PUT /api/neighborhoods/{neighborhood_id}
# ============================================================================

@router.put("/{neighborhood_id}", response_model=NeighborhoodResponse)
def update_neighborhood(
    neighborhood_id: str,
    neighborhood_update: NeighborhoodUpdate,
    db: Session = Depends(get_db)
):
    """
    Update an existing neighborhood
    """
    
    # Find neighborhood
    db_neighborhood = db.query(Neighborhood).filter(Neighborhood.id == neighborhood_id).first()
    
    if not db_neighborhood:
        print(f"❌ Neighborhood not found for update: {neighborhood_id}")
        raise HTTPException(
            status_code=404,
            detail=f"Neighborhood with ID {neighborhood_id} not found"
        )
    
    # Update only provided fields
    update_data = neighborhood_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_neighborhood, field, value)
    
    db_neighborhood.updated_at = datetime.utcnow()
    
    db.commit()
    db.refresh(db_neighborhood)
    
    print(f"✏️ Neighborhood updated: {neighborhood_id}")
    
    return db_neighborhood

# ============================================================================
# DELETE - DELETE /api/neighborhoods/{neighborhood_id}
# ============================================================================

@router.delete("/{neighborhood_id}", status_code=204)
def delete_neighborhood(
    neighborhood_id: str,
    db: Session = Depends(get_db)
):
    """
    Delete a neighborhood
    """
    
    # Find and delete neighborhood
    db_neighborhood = db.query(Neighborhood).filter(Neighborhood.id == neighborhood_id).first()
    
    if not db_neighborhood:
        print(f"❌ Neighborhood not found for deletion: {neighborhood_id}")
        raise HTTPException(
            status_code=404,
            detail=f"Neighborhood with ID {neighborhood_id} not found"
        )
    
    db.delete(db_neighborhood)
    db.commit()
    
    print(f"🗑️ Neighborhood deleted: {neighborhood_id}")
    
    return None

# ============================================================================
# BY COUNTY - GET /api/neighborhoods/county/{county_name}
# ============================================================================

@router.get("/county/{county_name}", response_model=List[NeighborhoodListResponse])
def get_neighborhoods_by_county(
    county_name: str,
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """
    Get all neighborhoods in a specific county
    """
    
    neighborhoods = db.query(Neighborhood).filter(
        Neighborhood.county.ilike(f"%{county_name}%")
    ).limit(limit).all()
    
    print(f"📍 Retrieved {len(neighborhoods)} neighborhoods in {county_name}")
    
    return neighborhoods

# ============================================================================
# STATISTICS - GET /api/neighborhoods/stats
# ============================================================================

@router.get("/stats/overview", response_model=dict)
def get_neighborhoods_stats(db: Session = Depends(get_db)):
    """
    Get neighborhood statistics
    """
    
    total = db.query(Neighborhood).count()
    counties = db.query(Neighborhood.county).distinct().count()
    avg_price = db.query(Neighborhood).with_entities(
        db.func.avg(Neighborhood.properties_count)
    ).scalar() or 0
    
    stats = {
        "total_neighborhoods": total,
        "total_counties": counties,
        "average_properties_per_neighborhood": round(avg_price, 1)
    }
    
    print(f"📊 Neighborhoods statistics: {total} total, {counties} counties")
    
    return stats

# ============================================================================
# SEARCH - GET /api/neighborhoods/search
# ============================================================================

@router.get("/search/filter", response_model=List[NeighborhoodListResponse])
def search_neighborhoods(
    search: Optional[str] = Query(None),
    county: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """
    Search neighborhoods
    
    **Parameters:**
    - search: Search by name or description
    - county: Filter by county
    """
    
    query = db.query(Neighborhood)
    
    if search:
        search_term = f"%{search}%"
        query = query.filter(
            (Neighborhood.name.ilike(search_term)) |
            (Neighborhood.description.ilike(search_term))
        )
        print(f"🔍 Searching neighborhoods: {search}")
    
    if county:
        query = query.filter(Neighborhood.county.ilike(f"%{county}%"))
        print(f"🔍 Filtering by county: {county}")
    
    results = query.all()
    print(f"✅ Search returned {len(results)} neighborhoods")
    
    return results
