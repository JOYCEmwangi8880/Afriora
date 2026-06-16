# Afriora Homes - FastAPI Backend Setup Guide

## Phase 1: Prerequisites ✅

You've completed:
- Created project structure
- Created all Python files
- Installed dependencies listed in requirements.txt

## Phase 2: Install Dependencies

### Step 1: Open Terminal in Backend Directory

```bash
cd backend
```

### Step 2: Install Python Packages

```bash
pip install -r requirements.txt
```

**What this installs:**
- `fastapi` - Web framework
- `uvicorn` - ASGI server
- `sqlalchemy` - Database ORM
- `pymysql` - MySQL driver
- `pydantic` - Data validation
- `python-dotenv` - Environment variables
- `reportlab` - PDF generation
- `openpyxl` - Excel generation
- `python-multipart` - File upload support

### Step 3: Verify Installation

```bash
python -m pip list | grep -E "fastapi|sqlalchemy|pymysql"
```

You should see all three packages listed.

---

## Phase 3: Database Setup

### Step 1: Create Database in MySQL

Open MySQL Workbench and create the database:

```sql
CREATE DATABASE IF NOT EXISTS afriora_homes;
USE afriora_homes;
```

**That's it!** SQLAlchemy will create all tables automatically.

### Step 2: Verify .env File

Check `backend/.env` file - it should look like:

```env
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=joyce
MYSQL_PASSWORD=
MYSQL_DATABASE=afriora_homes
```

**NOTE:** Your password field is empty (no password set), which is correct for your setup.

### Step 3: Test Database Connection

```bash
python -c "from database import engine; print('✅ Database connection successful!' if engine else '❌ Failed')"
```

You should see: `✅ Database connection successful!`

---

## Phase 4: Seed Sample Data

### Step 1: Run Seed Script

```bash
python seed_data.py
```

**This will:**
- Create all database tables
- Insert 3 sample neighborhoods
- Insert 6 sample properties

You should see output like:
```
✅ Added neighborhood: Karen
✅ Added neighborhood: Westlands
✅ Added property: Modern Villa in Karen
...
✅ SEEDING COMPLETED SUCCESSFULLY!
```

### Step 2: Verify Data in MySQL

```sql
USE afriora_homes;
SELECT COUNT(*) FROM properties;
SELECT COUNT(*) FROM neighborhoods;
```

Should show:
- Properties: 6
- Neighborhoods: 3

---

## Phase 5: Start the Backend Server

### Step 1: Run Main Application

```bash
python main.py
```

You should see:
```
🔧 Initializing database...
✅ Database tables created successfully!
📁 Static files mounted from: ...
🚀 Starting Afriora Homes API...
📍 Server: http://127.0.0.1:8000
📚 Documentation: http://127.0.0.1:8000/docs
```

### Step 2: Test API in Browser

Open: `http://127.0.0.1:8000/docs`

This is FastAPI's interactive documentation (Swagger UI) where you can:
- See all API endpoints
- Test each endpoint
- View request/response formats

### Step 3: Test Basic Endpoints

Try these URLs in your browser:

1. **Health Check:**
   ```
   http://127.0.0.1:8000/health
   ```
   Should return: `{"status": "healthy", "service": "Afriora Homes API"}`

2. **Get All Properties:**
   ```
   http://127.0.0.1:8000/api/properties/
   ```
   Should return list of 6 properties

3. **Get All Neighborhoods:**
   ```
   http://127.0.0.1:8000/api/neighborhoods/
   ```
   Should return list of 3 neighborhoods

4. **Search Properties by County:**
   ```
   http://127.0.0.1:8000/api/properties/search/filtered?county=Nairobi
   ```
   Should return Nairobi properties

5. **Get Neighborhood by Slug:**
   ```
   http://127.0.0.1:8000/api/neighborhoods/slug/karen
   ```
   Should return Karen neighborhood details

---

## Phase 6: Connect Frontend to Backend

### Step 1: Update Frontend API Calls

In your Next.js frontend, create API calls like:

```typescript
// lib/api.ts
const API_BASE = 'http://127.0.0.1:8000';

export async function fetchProperties(county?: string) {
  const url = county 
    ? `${API_BASE}/api/properties/search/filtered?county=${county}`
    : `${API_BASE}/api/properties/`;
  
  const response = await fetch(url);
  return response.json();
}

export async function fetchNeighborhoods() {
  const response = await fetch(`${API_BASE}/api/neighborhoods/`);
  return response.json();
}
```

### Step 2: Update Components

Replace frontend dummy data with API calls:

```typescript
// In your component
import { fetchProperties } from '@/lib/api';

export default function PropertiesPage() {
  const [properties, setProperties] = useState([]);
  
  useEffect(() => {
    fetchProperties().then(data => {
      setProperties(data);
    });
  }, []);
  
  // ... rest of component
}
```

---

## File Structure

```
backend/
├── main.py                 # Main FastAPI app
├── database.py             # Database config & setup
├── models.py               # SQLAlchemy models
├── schemas.py              # Pydantic schemas
├── seed_data.py            # Data seeding script
├── .env                    # Environment variables
├── requirements.txt        # Python dependencies
├── routes/
│   ├── __init__.py
│   ├── properties.py       # Property endpoints
│   └── neighborhoods.py    # Neighborhood endpoints
└── SETUP_GUIDE.md          # This file
```

---

## API Endpoints Summary

### Properties
- `GET /api/properties/` - List all properties
- `GET /api/properties/{id}` - Get property details
- `POST /api/properties/` - Create new property
- `PUT /api/properties/{id}` - Update property
- `DELETE /api/properties/{id}` - Delete property
- `GET /api/properties/search/filtered` - Search with filters
- `GET /api/properties/featured/items` - Get featured properties
- `GET /api/properties/stats/overview` - Get statistics

### Neighborhoods
- `GET /api/neighborhoods/` - List all neighborhoods
- `GET /api/neighborhoods/{id}` - Get neighborhood details
- `GET /api/neighborhoods/slug/{slug}` - Get by slug
- `POST /api/neighborhoods/` - Create neighborhood
- `PUT /api/neighborhoods/{id}` - Update neighborhood
- `DELETE /api/neighborhoods/{id}` - Delete neighborhood
- `GET /api/neighborhoods/search/filter` - Search neighborhoods
- `GET /api/neighborhoods/stats/overview` - Get statistics

---

## Troubleshooting

### Issue: "ModuleNotFoundError: No module named 'fastapi'"
**Solution:** Run `pip install -r requirements.txt` in the backend folder

### Issue: "Access denied for user 'joyce'@'localhost'"
**Solution:** Check your MySQL is running and user 'joyce' exists

### Issue: "Cannot connect to MySQL"
**Solution:**
1. Check MySQL Workbench is running
2. Verify hostname is `localhost` in .env
3. Run `mysql -u joyce -p` to test connection

### Issue: CORS error in frontend
**Solution:** The backend already has CORS enabled for localhost:3000

### Issue: Images not displaying
**Solution:** Ensure public folder path is correct in main.py

---

## Next Steps

After setup is complete:

1. **Populate More Data** - Add more properties/neighborhoods using the API
2. **Update Frontend** - Connect your Next.js components to API
3. **Add Authentication** - If needed later
4. **Deploy Backend** - Deploy to hosting (Heroku, AWS, etc.)

---

## Commands Reference

```bash
# Install dependencies
pip install -r requirements.txt

# Create database and seed data
python seed_data.py

# Run backend server
python main.py

# Run specific Python file
python filename.py

# Check Python version
python --version

# Check pip packages
pip list
```

---

## Database Connection Details

- **Host:** localhost
- **Port:** 3306
- **User:** joyce
- **Password:** (empty)
- **Database:** afriora_homes
- **Driver:** pymysql (MySQL connector)

---

## Support

If you encounter any issues:
1. Check the error message in terminal
2. Verify all requirements are installed
3. Ensure MySQL database exists
4. Check .env file has correct values
5. Restart the backend server

Good luck! 🚀
