import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Dashboard() {
    const [stats, setStats] = useState({ totalNotes: 0, recentNotes: 0, tagsCount: 0 });

    useEffect(() => {
        // In a real app, you might have a dedicated /notes/stats endpoint
        // For this challenge, calculating from the main notes array is often acceptable
        const fetchAndCalculateStats = async () => {
            try {
                const response = await api.get('/notes');
                const notes = response.data;
                
                // Calculate simple insights
                const totalNotes = notes.length;
                const recentNotes = notes.filter(n => {
                    const diffTime = Math.abs(new Date() - new Date(n.updated_at));
                    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) <= 7; // within 7 days
                }).length;
                
                const allTags = notes.flatMap(n => n.tags || []);
                const uniqueTags = new Set(allTags).size;

                setStats({ totalNotes, recentNotes, tagsCount: uniqueTags });
            } catch (error) {
                console.error("Failed to fetch data for dashboard", error);
            }
        };

        fetchAndCalculateStats();
    }, []);

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Productivity Insights</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Total Notes</h3>
                    <p className="text-4xl font-bold mt-2 text-blue-600">{stats.totalNotes}</p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Edited This Week</h3>
                    <p className="text-4xl font-bold mt-2 text-green-600">{stats.recentNotes}</p>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Unique Tags Used</h3>
                    <p className="text-4xl font-bold mt-2 text-purple-600">{stats.tagsCount}</p>
                </div>
            </div>
        </div>
    );
}