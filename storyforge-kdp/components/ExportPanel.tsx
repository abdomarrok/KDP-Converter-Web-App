'use client';

import { useState } from 'react';
import { useStoryStore } from '../lib/storyStore';
import { generatePdf } from '../lib/pdfGenerator';

export default function ExportPanel() {
    const { story } = useStoryStore();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleExport = async () => {
        if (!story) return;

        setIsGenerating(true);
        try {
            // Default settings for now
            const doc = await generatePdf(story, { trimSize: '6x9', includeImages: true });

            // Sanitize filename
            const filename = (story.title || 'story').replace(/[^a-z0-9]/gi, '_').toLowerCase() + '.pdf';
            doc.save(filename);
        } catch (error) {
            console.error('PDF Generation failed:', error);
            alert('Failed to generate PDF. See console for details.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="flex justify-end gap-2 mt-4 border-t pt-4">
            <div className="flex-1 text-sm text-gray-500 italic content-center">
                {isGenerating ? 'Generating PDF...' : (story ? 'Ready to export' : 'Parse a story first')}
            </div>
            <button
                onClick={handleExport}
                disabled={!story || isGenerating}
                className={`px-6 py-2 rounded text-white font-medium transition flex items-center gap-2
                    ${!story || isGenerating
                        ? 'bg-gray-300 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-700 shadow-md'
                    }`}
            >
                {isGenerating ? (
                    <>
                        <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Exporting...
                    </>
                ) : (
                    'Download PDF'
                )}
            </button>
        </div>
    );
}
