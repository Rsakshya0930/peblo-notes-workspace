import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

export default function PublicNote() {
    const { shareId } = useParams();
    const [note, setNote] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchSharedNote = async () => {
            try {
                // Ensure api call doesn't send token if not needed, or backend allows it
                const response = await api.get(`/notes/shared/${shareId}`);
                setNote(response.data);
            } catch (err) {
                setError('This note is either private or does not exist.');
            }
        };

        fetchSharedNote();
    }, [shareId]);

    if (error) return <div className="p-8 text-center text-red-500 font-semibold">{error}</div>;
    if (!note) return <div className="p-8 text-center text-gray-500">Loading...</div>;

    return (
        <div className="max-w-3xl mx-auto p-8 mt-10 bg-white shadow-lg rounded-lg border">
            <div className="border-b pb-4 mb-4">
                <h1 className="text-4xl font-bold mb-2">{note.title}</h1>
                <p className="text-sm text-gray-400">
                    Last updated: {new Date(note.updated_at).toLocaleString()}
                </p>
            </div>
            <div className="prose max-w-none whitespace-pre-wrap">
                {note.content}
            </div>
        </div>
    );
}