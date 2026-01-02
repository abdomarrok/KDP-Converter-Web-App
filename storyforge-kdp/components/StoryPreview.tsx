'use client';

import { useStoryStore } from '../lib/storyStore';

export default function StoryPreview() {
    const { story, loading, error } = useStoryStore();

    if (loading) return <div className="p-4 text-center text-gray-500">Loading story...</div>;
    if (error) return <div className="p-4 text-center text-red-500">Error: {error}</div>;
    if (!story) return (
        <div className="border rounded-md p-8 h-64 flex items-center justify-center bg-slate-50 text-slate-400">
            <p>Enter a Gemini URL above to preview the story here.</p>
        </div>
    );

    return (
        <div className="border rounded-md p-4 h-[500px] overflow-auto bg-white shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-center border-b pb-2 sticky top-0 bg-white z-10">{story.title}</h2>

            {story.scenes.map((scene: any, index: number) => (
                <div key={index} className="flex flex-col gap-4 p-4 border rounded-lg bg-slate-50">
                    <div className="text-xs font-semibold uppercase text-slate-400">Page {index + 1}</div>
                    {scene.imageUrl && (
                        <img
                            src={scene.imageUrl}
                            alt={`Page ${index + 1}`}
                            className="w-full h-auto rounded shadow-sm border"
                            loading="lazy"
                        />
                    )}
                    <p className="text-slate-800 leading-relaxed font-serif whitespace-pre-wrap">{scene.text}</p>
                </div>
            ))}
        </div>
    );
}
