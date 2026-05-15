from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URL = os.getenv("DATABASE_URL", "mongodb://localhost:27017/")
client = MongoClient(MONGO_URL)
db = client["peblo_notes_db"]

users_collection = db["users"]
notes_collection = db["notes"]