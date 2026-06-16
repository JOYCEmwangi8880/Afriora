"""
DATABASE CONFIGURATION - FLASK + MYSQL
Handles Flask-SQLAlchemy MySQL connection setup
"""

import os
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Database credentials from .env
MYSQL_HOST = os.getenv("MYSQL_HOST", "localhost")
MYSQL_PORT = os.getenv("MYSQL_PORT", "3306")
MYSQL_USER = os.getenv("MYSQL_USER", "joyce")
MYSQL_PASSWORD = os.getenv("MYSQL_PASSWORD", "")
MYSQL_DATABASE = os.getenv("MYSQL_DATABASE", "afriora_homes")

# Construct Flask SQLAlchemy connection string
# Format: mysql+pymysql://user:password@host:port/database
if MYSQL_PASSWORD:
    DATABASE_URL = f"mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DATABASE}?charset=utf8mb4"
else:
    DATABASE_URL = f"mysql+pymysql://{MYSQL_USER}@{MYSQL_HOST}:{MYSQL_PORT}/{MYSQL_DATABASE}?charset=utf8mb4"

# Initialize SQLAlchemy instance (will be configured with app)
db = SQLAlchemy()

def init_db(app):
    """Initialize database with Flask app"""
    app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_URL
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SQLALCHEMY_ENGINE_OPTIONS'] = {
        'pool_pre_ping': True,  # Test connection before using
        'pool_recycle': 3600,   # Recycle connections every hour
        'echo': False,          # Set to True for SQL debugging
    }
    
    db.init_app(app)
    
    print(f"[DATABASE] Connecting to: {MYSQL_DATABASE}")
    print(f"[DATABASE] Host: {MYSQL_HOST}:{MYSQL_PORT}")
    print(f"[DATABASE] User: {MYSQL_USER}")
    
    return db

def create_tables(app):
    """Create all database tables"""
    with app.app_context():
        db.create_all()
        print("[DATABASE] All tables created successfully!")

def drop_tables(app):
    """Drop all tables (use with caution)"""
    with app.app_context():
        db.drop_all()
        print("[DATABASE] All tables dropped!")
