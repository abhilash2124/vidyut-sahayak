import os
import json
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import psycopg2
from psycopg2 import pool
from psycopg2.extras import RealDictCursor, Json

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("material_assistant_backend")

DB_URL = "postgresql://postgres:9963144106@localhost:5432/material_assistant_db"

db_pool = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    global db_pool
    logger.info("Initializing database connection pool...")
    try:
        db_pool = psycopg2.pool.SimpleConnectionPool(1, 20, dsn=DB_URL)
        # Verify connectivity
        conn = db_pool.getconn()
        cur = conn.cursor()
        cur.execute("SELECT 1")
        cur.close()
        db_pool.putconn(conn)
        logger.info("Database connection pool initialized successfully.")
    except Exception as e:
        logger.error(f"Failed to connect to database: {e}")
        # We don't crash, to allow user to run frontend/backend even if DB is briefly offline
        db_pool = None
    
    yield
    
    if db_pool:
        logger.info("Closing database connection pool...")
        db_pool.closeall()
        logger.info("Database connection pool closed.")

app = FastAPI(
    title="Electrical Material Assistant API",
    description="Backend service for Vidyut Sahayak inventory and project management.",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db_connection():
    if not db_pool:
        raise HTTPException(
            status_code=503, 
            detail="Database connection pool is offline. Please check if your PostgreSQL database is running."
        )
    try:
        conn = db_pool.getconn()
        return conn
    except Exception as e:
        logger.error(f"Error getting connection from pool: {e}")
        raise HTTPException(status_code=500, detail="Database connection error.")

def release_db_connection(conn):
    if db_pool and conn:
        db_pool.putconn(conn)

class ProjectCreate(BaseModel):
    project_name: str
    cart_payload: dict

@app.get("/api/materials")
def get_materials():
    conn = get_db_connection()
    cur = None
    try:
        cur = conn.cursor(cursor_factory=RealDictCursor)
        cur.execute("""
            SELECT id, stage_tag, sub_category_en, sub_category_te, 
                   name_en, name_te, image_slug, unit_metric, brands 
            FROM electrical_inventory 
            ORDER BY id ASC
        """)
        materials = cur.fetchall()
        return materials
    except Exception as e:
        logger.error(f"Error fetching materials: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch materials from database.")
    finally:
        if cur:
            cur.close()
        release_db_connection(conn)

@app.post("/api/projects")
def create_project(project: ProjectCreate):
    if not project.project_name.strip():
        raise HTTPException(status_code=400, detail="Project name cannot be empty.")
    if not project.cart_payload:
        raise HTTPException(status_code=400, detail="Cart manifest payload cannot be empty.")
        
    conn = get_db_connection()
    cur = None
    try:
        cur = conn.cursor()
        # Clear SQL string with single space formatting
        cur.execute(
            "INSERT INTO worker_projects (project_name, cart_payload) VALUES (%s, %s) RETURNING id, created_at",
            (project.project_name, Json(project.cart_payload))
        )
        project_id, created_at = cur.fetchone()
        conn.commit()
        
        return {
            "success": True,
            "message": "Project saved successfully",
            "project_id": project_id,
            "created_at": created_at
        }
    except Exception as e:
        conn.rollback()
        logger.error(f"Error saving project manifest: {e}")
        raise HTTPException(status_code=500, detail="Failed to save project manifest into database.")
    finally:
        if cur:
            cur.close()
        release_db_connection(conn)

# 1. FETCH ALL SAVED PROJECTS HISTORY
@app.get("/api/projects")
def get_project_history():
    conn = get_db_connection()
    cursor = None
    try:
        cursor = conn.cursor(cursor_factory=RealDictCursor)
        # Retrieve logs ordered by newest creation timestamp
        cursor.execute("SELECT id, project_name, created_at, cart_payload FROM worker_projects ORDER BY created_at DESC;")
        projects = cursor.fetchall()
        return projects
    except Exception as e:
        logger.error(f"Error fetching historical logs: {e}")
        raise HTTPException(status_code=500, detail="Could not retrieve historical project logs.")
    finally:
        if cursor:
            cursor.close()
        release_db_connection(conn)

# 2. DELETE A SAVED PROJECT MANIFEST FROM THE ARCHIVE
@app.delete("/api/projects/{project_id}")
def delete_project(project_id: int):
    conn = get_db_connection()
    cursor = None
    try:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM worker_projects WHERE id = %s;", (project_id,))
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Project file registry location not found.")
        conn.commit()
        return {"status": "success", "message": f"Project log record {project_id} permanently purged."}
    except HTTPException as he:
        raise he
    except Exception as e:
        conn.rollback()
        logger.error(f"Error executing purge command trace: {e}")
        raise HTTPException(status_code=500, detail="Database rejected delete operation execution command.")
    finally:
        if cursor:
            cursor.close()
        release_db_connection(conn)

@app.get("/api/health")
def health_check():
    status = "healthy"
    db_status = "connected"
    if not db_pool:
        db_status = "disconnected"
    else:
        try:
            conn = db_pool.getconn()
            cur = conn.cursor()
            cur.execute("SELECT 1")
            cur.close()
            db_pool.putconn(conn)
        except Exception:
            db_status = "unreachable"
            status = "unhealthy"
            
    return {
        "status": status,
        "database": db_status
    }
