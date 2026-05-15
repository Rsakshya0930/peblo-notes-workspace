from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid
import os
from dotenv import load_dotenv
from google import genai

from database import notes_collection
from auth import get_current_user  # <-- The missing import!

router = APIRouter(prefix="/notes", tags=["Notes"])
load_dotenv()
# Configure the new Gemini Client
client = genai.Client(api_key=os.getenv("LLM_API_KEY"))

class NoteCreate(BaseModel):
    title: str
    content: str
    tags: List[str] = []
    is_public: bool = False

@router.post("/")
async def create_note(note: NoteCreate, current_user: dict = Depends(get_current_user)):
    note_dict = note.model_dump() # Updated for Pydantic V2
    note_dict["note_id"] = f"NOTE_{uuid.uuid4().hex[:8]}"
    note_dict["user_id"] = current_user["id"]
    note_dict["updated_at"] = datetime.utcnow().isoformat() + "Z"
    
    notes_collection.insert_one(note_dict)
    del note_dict["_id"]
    return note_dict

@router.post("/{note_id}/generate-summary")
async def generate_ai_insights(note_id: str, current_user: dict = Depends(get_current_user)):
    note = notes_collection.find_one({"note_id": note_id, "user_id": current_user["id"]})
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")

    prompt = f"""
    Analyze the following note content and provide a JSON response with a summary, action items, and a suggested title.
    Content: {note.get('content', '')}
    
    Format required:
    {{
      "summary": "...",
      "action_items": ["...", "..."],
      "suggested_title": "..."
    }}
    """
    
    # Using the new SDK syntax
    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt,
    )
    
    return {"ai_insights": response.text}

@router.get("/")
async def get_notes(current_user: dict = Depends(get_current_user)):
    # Find all notes for the logged-in user, sort by newest first (-1)
    cursor = notes_collection.find({"user_id": current_user["id"]}).sort("updated_at", -1)
    notes = []
    for note in cursor:
        del note["_id"] # Remove the MongoDB internal ID
        notes.append(note)
    return notes
@router.patch("/{note_id}")
async def update_note(note_id: str, update_data: dict, current_user: dict = Depends(get_current_user)):
    # Only allow updating specific safe fields
    allowed_fields = {"title", "content", "tags", "is_public"}
    filtered_data = {k: v for k, v in update_data.items() if k in allowed_fields}
    filtered_data["updated_at"] = datetime.utcnow().isoformat() + "Z"
    
    result = notes_collection.update_one(
        {"note_id": note_id, "user_id": current_user["id"]},
        {"$set": filtered_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Note not found")
        
    return {"message": "Note updated successfully"}
@router.delete("/{note_id}")
async def delete_note(note_id: str, current_user: dict = Depends(get_current_user)):
    result = notes_collection.delete_one({"note_id": note_id, "user_id": current_user["id"]})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Note not found")
        
    return {"message": "Note deleted successfully"}