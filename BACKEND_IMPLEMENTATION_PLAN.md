# Afriora Homes - Python FastAPI Backend Implementation Plan

## Project Overview
- **Framework**: FastAPI (Python)
- **Database**: MySQL 
- **No Authentication**: Real estate website (no user login required)
- **Goal**: RESTful API to serve property and neighborhood data

---

## Phase 1: Project Setup & Dependencies

### Step 1.1: Create Backend Folder Structure
```
afriora-homes/
├── frontend/               (Your Next.js app - unchanged)
│   ├── app/
│   ├── components/
│   └── ...
├── backend/               (NEW - Create this folder)
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   └── api/
│   │       ├── __init__.py
│   │       ├── properties.py
│   │       ├── neighborhoods.py
│   │       └── search.py
│   ├── data/
│   │   └── initial_data.py
│   ├── requirements.txt
│   ├── .env
│   └── README.md
```

### Step 1.2: All Dependencies You Need
```
# Core Framework
fastapi==0.104.1
uvicorn==0.24.0
python-multipart==0.0.6

# Database
mysql-connector-python==8.2.0
sqlalchemy==2.0.23
pymysql==1.1.0

# Data Validation
pydantic==2.5.0
pydantic-settings==2.1.0

# Utilities
python-dotenv==1.0.0
cors==0.0.6
python-cors==1.3.1

# Optional but useful
httpx==0.25.1  # For testing
```

### Step 1.3: Installation Steps
```bash
# 1. Navigate to backend folder
cd backend

# 2. Create virtual environment
python -m venv venv

# 3. Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# 4. Upgrade pip
pip install --upgrade pip

# 5. Install all dependencies
pip install fastapi uvicorn python-multipart mysql-connector-python sqlalchemy pymysql pydantic pydantic-settings python-dotenv python-cors

# 6. Verify installation
pip list
```

---

## Phase 2: Database Setup

### Step 2.1: MySQL Configuration
You'll need to create a database in MySQL Workbench:

```sql
-- Create database
CREATE DATABASE afriora_homes CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Use the database
USE afriora_homes;

-- Tables will be created by SQLAlchemy (we'll handle this)
```

### Step 2.2: Environment Variables (.env file)
Create `backend/.env` file:

```
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=afriora_homes

# Server Configuration
DEBUG=True
API_HOST=0.0.0.0
API_PORT=8000
```

---

## Phase 3: Database Models

We'll create models matching your frontend data:

### Properties Table
- id, title, slug, location, county, price, pricePerSqm
- bedrooms, bathrooms, squareFeet, propertyType, status
- image, images, amenities, description, features (JSON)
- agent info, location_details, marketInsights
- created_at, updated_at

### Neighborhoods Table
- id, slug, name, county, image
- description, shortDescription, averagePrice, priceRange
- properties_count, averagePricePerSqm, medianDaysOnMarket
- priceChange, marketTrend, amenities (JSON)
- schools (JSON), transport (JSON), highlights (JSON)
- demographics (JSON), marketInsights, nearbyNeighborhoods (JSON)
- created_at, updated_at

---

## Phase 4: API Endpoints

### Properties Endpoints
```
GET  /api/properties                    # Get all properties
GET  /api/properties/{id}               # Get property by ID
GET  /api/properties/search             # Search with filters
POST /api/properties                    # Create property (admin)
```

### Neighborhoods Endpoints
```
GET  /api/neighborhoods                 # Get all neighborhoods
GET  /api/neighborhoods/{slug}          # Get neighborhood by slug
GET  /api/neighborhoods/county/{county} # Get neighborhoods by county
```

### Search Endpoints
```
GET  /api/search                        # Search properties with filters
POST /api/search                        # Advanced search
```

---

## Phase 5: Implementation Order

1. **Phase 1**: Create project structure & install dependencies
2. **Phase 2**: Set up MySQL database and connection
3. **Phase 3**: Create database models (Property, Neighborhood)
4. **Phase 4**: Create Pydantic schemas (validation)
5. **Phase 5**: Create database utilities and session management
6. **Phase 6**: Create API endpoints
7. **Phase 7**: Load initial data from JSON/dummy data
8. **Phase 8**: Test all endpoints
9. **Phase 9**: Set up CORS for Next.js frontend
10. **Phase 10**: Deploy and connect frontend to backend

---

## Key Points

- **No Authentication**: We're not implementing user login/register
- **CORS Enabled**: Backend will accept requests from Next.js frontend
- **RESTful Design**: Standard REST API structure
- **Database**: SQLAlchemy ORM will manage SQL queries
- **Validation**: Pydantic ensures data integrity
- **Dummy Data**: We'll load initial data from Python dictionaries

---

## Database Credentials
- Host: localhost
- Port: 3306 (default MySQL port)
- User: root (or your MySQL username)
- Password: Your MySQL password
- Database: afriora_homes

---

Ready to proceed with Phase 1?

