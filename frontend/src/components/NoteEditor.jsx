import React from 'react';
import { Save, Sparkles, FileEdit, X } from 'lucide-react';

export default function NoteEditor({ activeNote, setActiveNote, onGenerateAI, onSave, aiInsights, isGenerating, setAiInsights }) {
    if (!activeNote) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <FileEdit size={48} className="mb-4 opacity-20" />
                <p className="text-lg font-medium">Select a note or create a new one</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full max-w-4xl w-full mx-auto p-8 pt-12">
            
            {/* Title Input */}
            <input 
                className="text-4xl font-extrabold bg-transparent text-gray-100 placeholder-gray-700 border-none outline-none w-full mb-8 focus:ring-0"
                value={activeNote.title || ''}
                placeholder="Note Title"
                onChange={(e) => setActiveNote({...activeNote, title: e.target.value})}
            />
            
            {/* Action Bar */}
            <div className="mb-6 flex gap-3 border-b border-gray-800 pb-6">
                <button 
                    onClick={onSave}
                    className="bg-[#21262D] hover:bg-[#30363D] border border-gray-700 text-gray-200 px-4 py-2 rounded-lg shadow-sm text-sm font-medium flex items-center gap-2 transition-colors"
                >
                    <Save size={16} className="text-blue-400" />
                    Save Changes
                </button>
                <button 
                    onClick={onGenerateAI}
                    disabled={isGenerating}
                    className="bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-indigo-300 px-4 py-2 rounded-lg shadow-sm text-sm font-medium flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Sparkles size={16} className={isGenerating ? "animate-pulse" : ""} />
                    {isGenerating ? "Analyzing Note..." : "AI Summary"}
                </button>
            </div>

            {/* AI Insights Panel */}
            {aiInsights && !aiInsights.error && (
                <div className="mb-6 bg-gradient-to-r from-indigo-900/20 to-blue-900/20 border border-indigo-500/30 rounded-xl p-5 relative shadow-lg animate-in fade-in slide-in-from-top-4">
                    <button 
                        onClick={() => setAiInsights(null)} 
                        className="absolute top-4 right-4 text-gray-500 hover:text-gray-300 transition-colors"
                    >
                        <X size={18} />
                    </button>
                    <h3 className="text-lg font-semibold text-indigo-300 flex items-center gap-2 mb-4">
                        <Sparkles size={18} /> AI Insights
                    </h3>
                    
                    <div className="space-y-4 text-sm text-gray-300">
                        {aiInsights.suggested_title && (
                            <p><span className="text-gray-400 font-medium mr-2">Suggested Title:</span> {aiInsights.suggested_title}</p>
                        )}
                        {aiInsights.summary && (
                            <div>
                                <span className="text-gray-400 font-medium block mb-1">Summary:</span>
                                <p className="leading-relaxed bg-black/20 p-3 rounded-lg border border-gray-700/50">{aiInsights.summary}</p>
                            </div>
                        )}
                        {aiInsights.action_items && aiInsights.action_items.length > 0 && (
                            <div>
                                <span className="text-gray-400 font-medium block mb-2">Action Items:</span>
                                <ul className="list-disc pl-5 space-y-1">
                                    {aiInsights.action_items.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            )}
            
            {aiInsights?.error && (
                <div className="mb-6 bg-red-900/20 border border-red-500/30 text-red-300 p-4 rounded-xl text-sm flex items-center justify-between">
                    {aiInsights.error}
                    <button onClick={() => setAiInsights(null)} className="text-red-400 hover:text-red-200"><X size={16}/></button>
                </div>
            )}

            {/* Text Area */}
            <textarea 
                className="w-full flex-grow bg-transparent text-gray-300 placeholder-gray-700 resize-none border-none outline-none text-lg leading-relaxed focus:ring-0 custom-scrollbar"
                value={activeNote.content || ''}
                placeholder="Start typing..."
                onChange={(e) => setActiveNote({...activeNote, content: e.target.value})}
            />
        </div>
    );
}