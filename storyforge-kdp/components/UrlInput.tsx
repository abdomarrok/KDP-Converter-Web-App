'use client';

import { useState } from 'react';
import { useStoryStore } from '../lib/storyStore';

export default function UrlInput() {
    const [url, setUrl] = useState('');
    const { setStory, setLoading, setError } = useStoryStore();

    const handleParse = async () => {
        if (!url) return;
        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/parse', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url }),
            });
            const data = await res.json();
            if (data.success) {
                setStory(data.story);
            } else {
                setError(data.error || 'Parsing failed');
            }
        } catch (e: any) {
            setError(e.message || 'Network error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex gap-2 items-center">
            <input
                placeholder="Paste Gemini story URL"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 border rounded px-3 py-2"
            />
            <button
                onClick={handleParse}
                className="px-4 py-2 bg-primary text-white rounded hover:bg-indigo-700 transition"
            >
                Parse
            </button>
        </div>
    );
}
