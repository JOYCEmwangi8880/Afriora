"""
Afriora Homes - FastAPI Backend
Main application entry point
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os
from dotenv import load_dotenv

# Import database setup
from database import create_tables, Base, engine

# Import routers
from routes import properties, neighborhoods

# Load environment variables
load_dotenv()

# ============================================================================
# INITIALIZATION
# ============================================================================

# Create all database tables
print("\n🔧 Initializing database...")
create_tables()

# Create FastAPI app
app = FastAPI(
    title="Afriora Homes API",
    description="Backend API for Afriora Homes Real Estate Platform",
    version="1.0.0"
)

# ============================================================================
# CORS CONFIGURATION (Allow frontend to communicate)
# ============================================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================================
# STATIC FILES (For images)
# ============================================================================

# Mount the public folder to serve images
frontend_public = os.path.join(os.path.dirname(os.path.dirname(__file__)), "public")
if os.path.exists(frontend_public):
    app.mount("/public", StaticFiles(directory=frontend_public), name="public")
    print(f"📁 Static files mounted from: {frontend_public}")
else:
    print(f"⚠️ Public folder not found at: {frontend_public}")

# ============================================================================
# INCLUDE ROUTERS
# ============================================================================

# Include all route modules
app.include_router(properties.router, prefix="/api/properties", tags=["Properties"])
app.include_router(neighborhoods.router, prefix="/api/neighborhoods", tags=["Neighborhoods"])

# ============================================================================
# ROOT ENDPOINT
# ============================================================================

@app.get("/")
def read_root():
    """Root endpoint - API is running"""
    return {
        "message": "Welcome to Afriora Homes API",
        "version": "1.0.0",
        "docs": "/docs",
        "database": "MySQL connected"
    }

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "Afriora Homes API"
    }

# ============================================================================
# RUN APPLICATION
# ============================================================================

if __name__ == "__main__":
    import uvicorn
    
    HOST = os.getenv("API_HOST", "127.0.0.1")
    PORT = int(os.getenv("API_PORT", 8000))
    
    print(f"\n🚀 Starting Afriora Homes API...")
    print(f"📍 Server: http://{HOST}:{PORT}")
    print(f"📚 Documentation: http://{HOST}:{PORT}/docs")
    print(f"🔄 OpenAPI Schema: http://{HOST}:{PORT}/openapi.json")
    
    uvicorn.run(
        app,
        host=HOST,
        port=PORT,
        reload=True
    )
