"""
Pydantic Schemas
Defines request and response models for API validation
"""

from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from models import PropertyType, PropertyStatus

# ============================================================================
# PROPERTY SCHEMAS
# ============================================================================

class PropertyCreate(BaseModel):
    """Schema for creating a new property"""
    title: str
    description: Optional[str] = None
    location: str
    county: str
    property_type: PropertyType
    status: PropertyStatus
    price: int
    bedrooms: int
    bathrooms: int
    square_feet: int
    image: Optional[str] = None
    featured: bool = False

class PropertyUpdate(BaseModel):
    """Schema for updating an existing property"""
    title: Optional[str] = None
    description: Optional[str] = None
    location: Optional[str] = None
    county: Optional[str] = None
    property_type: Optional[PropertyType] = None
    status: Optional[PropertyStatus] = None
    price: Optional[int] = None
    bedrooms: Optional[int] = None
    bathrooms: Optional[int] = None
    square_feet: Optional[int] = None
    image: Optional[str] = None
    featured: Optional[bool] = None

class PropertyResponse(BaseModel):
    """Schema for property response"""
    id: str
    title: str
    description: Optional[str]
    location: str
    county: str
    property_type: PropertyType
    status: PropertyStatus
    price: int
    bedrooms: int
    bathrooms: int
    square_feet: int
    image: Optional[str]
    featured: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class PropertyListResponse(BaseModel):
    """Schema for property list response"""
    id: str
    title: str
    location: str
    county: str
    price: int
    bedrooms: int
    bathrooms: int
    square_feet: int
    image: Optional[str]
    property_type: PropertyType
    featured: bool

    class Config:
        from_attributes = True

# ============================================================================
# NEIGHBORHOOD SCHEMAS
# ============================================================================

class NeighborhoodCreate(BaseModel):
    """Schema for creating a new neighborhood"""
    name: str
    slug: str
    county: str
    description: str
    short_description: Optional[str] = None
    image: Optional[str] = None
    average_price: Optional[str] = None
    price_range: Optional[str] = None
    properties_count: int = 0
    average_price_per_sqm: Optional[str] = None
    median_days_on_market: Optional[int] = None
    price_change: Optional[str] = None
    market_trend: Optional[str] = None
    market_insights: Optional[str] = None
    transport_description: Optional[str] = None
    transport_to_nairobi: Optional[str] = None
    transport_to_kisumu: Optional[str] = None
    demographics_avg_age: Optional[str] = None
    demographics_families_percent: Optional[str] = None
    demographics_investors_percent: Optional[str] = None
    demographics_expat_percent: Optional[str] = None

class NeighborhoodUpdate(BaseModel):
    """Schema for updating a neighborhood"""
    name: Optional[str] = None
    description: Optional[str] = None
    short_description: Optional[str] = None
    image: Optional[str] = None
    average_price: Optional[str] = None
    price_range: Optional[str] = None
    properties_count: Optional[int] = None
    market_insights: Optional[str] = None

class NeighborhoodResponse(BaseModel):
    """Schema for neighborhood response"""
    id: str
    slug: str
    name: str
    county: str
    description: str
    short_description: Optional[str]
    image: Optional[str]
    average_price: Optional[str]
    price_range: Optional[str]
    properties_count: int
    average_price_per_sqm: Optional[str]
    median_days_on_market: Optional[int]
    price_change: Optional[str]
    market_trend: Optional[str]
    market_insights: Optional[str]
    transport_description: Optional[str]
    transport_to_nairobi: Optional[str]
    transport_to_kisumu: Optional[str]
    demographics_avg_age: Optional[str]
    demographics_families_percent: Optional[str]
    demographics_investors_percent: Optional[str]
    demographics_expat_percent: Optional[str]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class NeighborhoodListResponse(BaseModel):
    """Schema for neighborhood list response"""
    id: str
    slug: str
    name: str
    county: str
    short_description: Optional[str]
    image: Optional[str]
    average_price: Optional[str]
    properties_count: int

    class Config:
        from_attributes = True

# ============================================================================
# SEARCH SCHEMAS
# ============================================================================

class PropertySearchParams(BaseModel):
    """Schema for property search parameters"""
    county: Optional[str] = None
    property_type: Optional[PropertyType] = None
    min_price: Optional[int] = None
    max_price: Optional[int] = None
    bedrooms: Optional[int] = None
    bathrooms: Optional[int] = None
    min_square_feet: Optional[int] = None
    max_square_feet: Optional[int] = None

class PropertySearchResponse(BaseModel):
    """Schema for search results"""
    total_count: int
    results: List[PropertyListResponse]

# ============================================================================
# MESSAGE SCHEMAS
# ============================================================================

class ErrorResponse(BaseModel):
    """Schema for error responses"""
    detail: str
    status_code: int

class SuccessResponse(BaseModel):
    """Schema for success responses"""
    message: str
    data: Optional[dict] = None
