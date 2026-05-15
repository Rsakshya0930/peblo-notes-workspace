import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import NoteEditor from '../components/NoteEditor';
import { PenSquare, LogOut, User, ChevronUp, MoreVertical, Edit2, Trash2 } from 'lucide-react';

export default function Workspace() {
    const [notes, setNotes] = useState([]);
    const [activeNote, setActiveNote] = useState(null);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState(null);
    
    // NEW: AI States
    const [aiInsights, setAiInsights] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);
    
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem('user')) || { name: 'User', email: 'user@peblo.app' };

    useEffect(() => {
        fetchNotes();
        const closeMenu = () => setActiveMenu(null);
        document.addEventListener('click', closeMenu);
        return () => document.removeEventListener('click', closeMenu);
    }, []);

    const fetchNotes = async () => {
        try {
            const response = await api.get('/notes');
            setNotes(response.data);
        } catch (error) {
            console.error("Failed to fetch notes");
        }
    };

    const createNewNote = async () => {
        try {
            const newNoteData = { title: "", content: "", tags: [], is_public: false };
            const response = await api.post('/notes/', newNoteData);
            setNotes([response.data, ...notes]);
            setActiveNote(response.data);
            setAiInsights(null); // Clear insights on new note
        } catch (error) {
            console.error("Failed to create note", error);
        }
    };

    const saveNote = async () => {
        if (!activeNote) return;
        try {
            await api.patch(`/notes/${activeNote.note_id}`, {
                title: activeNote.title,
                content: activeNote.content
            });
            setNotes(notes.map(n => n.note_id === activeNote.note_id ? activeNote : n));
        } catch (error) {
            console.error("Failed to save note");
        }
    };

    const handleRename = async (e, note) => {
        e.stopPropagation();
        setActiveMenu(null);
        const newTitle = prompt("Enter new name for your note:", note.title || "");
        if (newTitle && newTitle !== note.title) {
            try {
                await api.patch(`/notes/${note.note_id}`, { title: newTitle });
                setNotes(notes.map(n => n.note_id === note.note_id ? { ...n, title: newTitle } : n));
                if (activeNote?.note_id === note.note_id) setActiveNote({ ...activeNote, title: newTitle });
            } catch (error) { console.error("Failed to rename"); }
        }
    };

    const handleDelete = async (e, noteId) => {
        e.stopPropagation();
        setActiveMenu(null);
        if (window.confirm("Are you sure you want to delete this note?")) {
            try {
                await api.delete(`/notes/${noteId}`);
                setNotes(notes.filter(n => n.note_id !== noteId));
                if (activeNote?.note_id === noteId) {
                    setActiveNote(null);
                    setAiInsights(null);
                }
            } catch (error) { console.error("Failed to delete"); }
        }
    };

    // UPGRADED: AI Handler safely parses JSON and handles loading states
    const handleGenerateAI = async () => {
        if (!activeNote) return;
        setIsGenerating(true);
        setAiInsights(null);
        try {
            const response = await api.post(`/notes/${activeNote.note_id}/generate-summary`);
            
            // AI models sometimes wrap JSON in markdown (```json ... ```). This cleans it up safely.
            let rawText = response.data.ai_insights;
            let cleanJson = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
            
            setAiInsights(JSON.parse(cleanJson));
        } catch (error) {
            console.error("AI Generation failed", error);
            setAiInsights({ error: "Failed to generate summary. Please try again." });
        } finally {
            setIsGenerating(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-[#0E1117] text-gray-200 font-sans selection:bg-blue-500/30">
            {/* Sidebar */}
            <div className="w-72 bg-[#161B22] border-r border-gray-800 flex flex-col shadow-xl z-10">
                <div className="px-5 py-4 border-b border-gray-800 flex justify-between items-center">
                    <h1 className="font-bold text-lg tracking-wide text-gray-100 flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div> Peblo
                    </h1>
                    <button onClick={createNewNote} className="p-2 bg-gray-800/50 hover:bg-blue-600 rounded-lg transition-colors text-gray-400 hover:text-white">
                        <PenSquare size={18} />
                    </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
                    {notes.map(note => (
                        <div key={note.note_id} 
                            onClick={() => { setActiveNote(note); setAiInsights(null); }}
                            className={`relative group flex justify-between items-start p-3 rounded-lg cursor-pointer transition-all duration-200 border ${
                                activeNote?.note_id === note.note_id ? 'bg-[#21262D] border-gray-600 shadow-sm' : 'border-transparent hover:bg-[#21262D]/50 text-gray-400 hover:text-gray-200'
                            }`}
                        >
                            <div className="flex-1 overflow-hidden pr-4">
                                <h3 className="font-medium truncate">{note.title || "Untitled Note"}</h3>
                                <p className="text-xs mt-1 opacity-60">
                                    {new Date(note.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </p>
                            </div>
                            <button onClick={(e) => { e.stopPropagation(); setActiveMenu(activeMenu === note.note_id ? null : note.note_id); }} className={`p-1 rounded hover:bg-gray-700 transition-colors ${activeMenu === note.note_id ? 'opacity-100 text-white' : 'opacity-0 group-hover:opacity-100 text-gray-500 hover:text-gray-300'}`}>
                                <MoreVertical size={16} />
                            </button>
                            {activeMenu === note.note_id && (
                                <div className="absolute right-2 top-10 w-36 bg-[#21262D] border border-gray-700 rounded-lg shadow-2xl z-50 py-1 overflow-hidden">
                                    <button onClick={(e) => handleRename(e, note)} className="w-full text-left px-3 py-2 text-sm hover:bg-[#30363D] flex items-center gap-2 text-gray-300"><Edit2 size={14} /> Rename</button>
                                    <button onClick={(e) => handleDelete(e, note.note_id)} className="w-full text-left px-3 py-2 text-sm hover:bg-red-500/10 flex items-center gap-2 text-red-400"><Trash2 size={14} /> Delete</button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Profile Footer */}
                <div className="p-4 border-t border-gray-800 relative bg-[#161B22]">
                    {isProfileOpen && (
                        <div className="absolute bottom-full left-4 mb-2 w-[calc(100%-2rem)] bg-[#21262D] border border-gray-700 rounded-xl shadow-2xl p-2 z-50">
                            <div className="px-3 py-3 border-b border-gray-700/50 mb-1">
                                <p className="text-sm font-semibold text-gray-100 truncate">{currentUser.name}</p>
                                <p className="text-xs text-gray-400 mt-0.5 truncate">{currentUser.email}</p>
                            </div>
                            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-lg transition-colors">
                                <LogOut size={16} /> Log out
                            </button>
                        </div>
                    )}
                    <button onClick={(e) => { e.stopPropagation(); setIsProfileOpen(!isProfileOpen); }} className="w-full flex items-center justify-between p-2 hover:bg-[#21262D] rounded-lg transition-colors text-left group">
                        <div className="flex items-center gap-3 overflow-hidden">
                            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full p-1.5 shadow-lg flex-shrink-0"><User size={16} className="text-white" /></div>
                            <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors truncate">{currentUser.name}</span>
                        </div>
                        <ChevronUp size={16} className={`text-gray-500 flex-shrink-0 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
                    </button>
                </div>
            </div>

            {/* Editor Area */}
            <div className="flex-1 flex flex-col bg-[#0D1117] relative">
                <NoteEditor 
                    activeNote={activeNote} 
                    setActiveNote={setActiveNote} 
                    onGenerateAI={handleGenerateAI}
                    onSave={saveNote}
                    aiInsights={aiInsights}
                    isGenerating={isGenerating}
                    setAiInsights={setAiInsights}
                />
            </div>
        </div>
    );
}