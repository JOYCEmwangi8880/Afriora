"""
Data Seeding Script
Populates the database with dummy property and neighborhood data
Run this once after setting up the database
"""

from sqlalchemy.orm import Session
from database import SessionLocal, create_tables
from models import Property, Neighborhood, PropertyType, PropertyStatus

def seed_neighborhoods(db: Session):
    """Seed neighborhood data"""
    
    neighborhoods_data = [
        {
            "id": "nbh-001",
            "slug": "karen",
            "name": "Karen",
            "county": "Nairobi",
            "description": "Prestigious suburb with exclusive estates and lush greenery",
            "short_description": "Exclusive Nairobi suburb",
            "image": "county-nairobi.png",
            "average_price": "KES 5,500,000",
            "price_range": "KES 3M - KES 8M",
            "properties_count": 45,
            "average_price_per_sqm": "KES 250,000",
            "median_days_on_market": 30,
            "price_change": "+8.5%",
            "market_trend": "up",
            "market_insights": "Karen is one of Nairobi's most sought-after residential areas",
            "transport_description": "Well connected with main roads",
            "transport_to_nairobi": "15-20 mins",
            "transport_to_kisumu": "8 hours",
            "demographics_avg_age": "42 years",
            "demographics_families_percent": "65%",
            "demographics_investors_percent": "25%",
            "demographics_expat_percent": "45%",
        },
        {
            "id": "nbh-002",
            "slug": "westlands",
            "name": "Westlands",
            "county": "Nairobi",
            "description": "Modern commercial hub with apartment buildings and offices",
            "short_description": "Business district",
            "image": "county-nairobi.png",
            "average_price": "KES 2,800,000",
            "price_range": "KES 1.5M - KES 5M",
            "properties_count": 120,
            "average_price_per_sqm": "KES 180,000",
            "median_days_on_market": 25,
            "price_change": "+5.2%",
            "market_trend": "up",
            "market_insights": "Westlands is a prime investment location",
            "transport_description": "Central location with easy access",
            "transport_to_nairobi": "10-15 mins",
            "transport_to_kisumu": "7.5 hours",
            "demographics_avg_age": "35 years",
            "demographics_families_percent": "45%",
            "demographics_investors_percent": "40%",
            "demographics_expat_percent": "50%",
        },
        {
            "id": "nbh-003",
            "slug": "mombasa",
            "name": "Mombasa",
            "county": "Mombasa",
            "description": "Coastal city with beachfront properties and tropical climate",
            "short_description": "Coastal paradise",
            "image": "county-nairobi.png",
            "average_price": "KES 3,200,000",
            "price_range": "KES 2M - KES 6M",
            "properties_count": 67,
            "average_price_per_sqm": "KES 200,000",
            "median_days_on_market": 40,
            "price_change": "+3.8%",
            "market_trend": "up",
            "market_insights": "Mombasa attracts beach lovers and investors",
            "transport_description": "Flight from Nairobi available",
            "transport_to_nairobi": "1 hour flight",
            "transport_to_kisumu": "12 hours",
            "demographics_avg_age": "40 years",
            "demographics_families_percent": "60%",
            "demographics_investors_percent": "30%",
            "demographics_expat_percent": "35%",
        },
    ]
    
    for nbh_data in neighborhoods_data:
        existing = db.query(Neighborhood).filter(Neighborhood.slug == nbh_data["slug"]).first()
        if not existing:
            neighborhood = Neighborhood(**nbh_data)
            db.add(neighborhood)
            print(f"✅ Added neighborhood: {nbh_data['name']}")
    
    db.commit()

def seed_properties(db: Session):
    """Seed property data"""
    
    properties_data = [
        {
            "id": "prop-001",
            "title": "Modern Villa in Karen",
            "description": "Beautiful 4-bedroom villa with swimming pool and garden",
            "location": "Karen",
            "county": "Nairobi",
            "property_type": PropertyType.STANDALONE,
            "status": PropertyStatus.FOR_SALE,
            "price": 5500000,
            "bedrooms": 4,
            "bathrooms": 3,
            "square_feet": 4500,
            "image": "property-karen-1.png",
            "featured": True,
        },
        {
            "id": "prop-002",
            "title": "Luxury Apartment in Westlands",
            "description": "Modern apartment with city views and premium finishes",
            "location": "Westlands",
            "county": "Nairobi",
            "property_type": PropertyType.APARTMENT,
            "status": PropertyStatus.FOR_SALE,
            "price": 2800000,
            "bedrooms": 3,
            "bathrooms": 2,
            "square_feet": 2800,
            "image": "property-westlands-1.png",
            "featured": True,
        },
        {
            "id": "prop-003",
            "title": "Beachfront Villa in Mombasa",
            "description": "Stunning beachfront property with ocean views",
            "location": "Mombasa",
            "county": "Mombasa",
            "property_type": PropertyType.STANDALONE,
            "status": PropertyStatus.FOR_SALE,
            "price": 6200000,
            "bedrooms": 5,
            "bathrooms": 4,
            "square_feet": 5500,
            "image": "property-mombasa-1.png",
            "featured": True,
        },
        {
            "id": "prop-004",
            "title": "Townhouse in CBD",
            "description": "Spacious townhouse in central business district",
            "location": "CBD",
            "county": "Nairobi",
            "property_type": PropertyType.TOWNHOUSE,
            "status": PropertyStatus.FOR_SALE,
            "price": 2100000,
            "bedrooms": 3,
            "bathrooms": 2,
            "square_feet": 2200,
            "image": "property-nairobi-1.png",
            "featured": True,
        },
        {
            "id": "prop-005",
            "title": "Villa in Nakuru",
            "description": "Beautiful villa in growing commercial hub",
            "location": "Nakuru",
            "county": "Nakuru",
            "property_type": PropertyType.STANDALONE,
            "status": PropertyStatus.FOR_SALE,
            "price": 1800000,
            "bedrooms": 4,
            "bathrooms": 3,
            "square_feet": 3800,
            "image": "property-nakuru-1.png",
            "featured": True,
        },
        {
            "id": "prop-006",
            "title": "Lakeside Property in Naivasha",
            "description": "Scenic lakeside property with beautiful views",
            "location": "Naivasha",
            "county": "Nakuru",
            "property_type": PropertyType.STANDALONE,
            "status": PropertyStatus.FOR_SALE,
            "price": 2500000,
            "bedrooms": 4,
            "bathrooms": 3,
            "square_feet": 4000,
            "image": "property-naivasha-1.png",
            "featured": True,
        },
    ]
    
    for prop_data in properties_data:
        existing = db.query(Property).filter(Property.id == prop_data["id"]).first()
        if not existing:
            property = Property(**prop_data)
            db.add(property)
            print(f"✅ Added property: {prop_data['title']}")
    
    db.commit()

def main():
    """Main seeding function"""
    
    print("\n" + "="*60)
    print("🌱 AFRIORA HOMES - DATABASE SEEDING")
    print("="*60)
    
    # Create tables
    print("\n🔧 Creating database tables...")
    create_tables()
    
    # Get database session
    db = SessionLocal()
    
    try:
        # Seed neighborhoods
        print("\n📍 Seeding neighborhoods...")
        seed_neighborhoods(db)
        
        # Seed properties
        print("\n🏠 Seeding properties...")
        seed_properties(db)
        
        print("\n" + "="*60)
        print("✅ SEEDING COMPLETED SUCCESSFULLY!")
        print("="*60)
        print("\n📊 Database Statistics:")
        print(f"   - Neighborhoods: {db.query(Neighborhood).count()}")
        print(f"   - Properties: {db.query(Property).count()}")
        print("\n🚀 Now run: python main.py")
        print("="*60 + "\n")
        
    except Exception as e:
        print(f"\n❌ Error during seeding: {str(e)}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    main()
