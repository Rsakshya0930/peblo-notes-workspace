# Peblo AI Notes Workspace

A collaborative, AI-powered notes workspace built for the Peblo Full Stack Developer Challenge. [cite_start]This application allows users to create, organize, and summarize their notes using integrated Large Language Models[cite: 32, 35].

## System Architecture

This project is built using a modern, scalable stack chosen for rapid development and high performance:

* **Frontend:** React (Vite) + Tailwind CSS. [cite_start]Provides a responsive UI with optimistic updates for a smooth note-taking experience[cite: 168].
* **Backend:** FastAPI (Python). [cite_start]Chosen for its high performance, automatic OpenAPI documentation, and excellent asynchronous handling[cite: 29]. 
* **Database:** MongoDB. A NoSQL schema allows for flexible note document structures, easily accommodating varying tag arrays and AI-generated metadata.
* **AI Integration:** Google Gemini API (or equivalent). [cite_start]Handles prompt engineering to extract action items, summaries, and title suggestions directly from raw note content[cite: 68, 69, 70, 71, 72].

## Features Implemented

1. **Authentication:** Secure JWT-based signup and login[cite: 43, 44, 45, 47].
2. **Notes Management:** Create, edit, and organize notes with tags[cite: 55, 56, 57, 59].
3. **AI Insights:** Generate summaries and action items instantly from note text[cite: 35, 68].
4. **Discovery:** Keyword search and tag-based filtering[cite: 36, 81, 82, 83, 84].
5. **Public Sharing:** Generate view-only links accessible without authentication[cite: 87, 88, 89].
6. **Productivity Dashboard:** Overview of note counts, recent activity, and AI usage statistics[cite: 92, 93].

##  Setup Instructions

### Prerequisites
* Node.js (v18+)
* Python (3.9+)
* MongoDB running locally or a MongoDB Atlas connection string.

### 1. Backend Configuration
1. Navigate to the backend directory: `cd backend`
2. Create a virtual environment: `python -m venv venv`
3. Activate the environment: 
   * Mac/Linux: `source venv/bin/activate`
   * Windows: `venv\Scripts\activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Create a `.env` file based on the example below.
6. Start the server: `uvicorn main:app --reload`

### 2. Frontend Configuration
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Create a `.env` file in the frontend root and add: `VITE_API_URL=http://localhost:8000`
4. Start the dev server: `npm run dev`

### Environment Variables (.env)
Create a `.env` file in the `backend/` directory:
```env
DATABASE_URL=mongodb://localhost:27017
JWT_SECRET=your_super_secret_jwt_string_here
LLM_API_KEY=your_gemini_or_openai_api_key