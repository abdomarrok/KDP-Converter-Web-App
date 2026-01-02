import { jsPDF } from 'jspdf';

interface StoryScene {
    text: string;
    imageUrl: string | null;
}

interface Story {
    title: string;
    author: string;
    scenes: StoryScene[];
}

interface PdfSettings {
    trimSize: '6x9' | '5x8' | '8.5x11';
    includeImages: boolean;
}

export const generatePdf = async (story: Story, settings: PdfSettings = { trimSize: '6x9', includeImages: true }) => {
    // KDP Standard Trim Sizes in mm
    const sizes: Record<string, [number, number]> = {
        '6x9': [152.4, 228.6],
        '5x8': [127, 203.2],
        '8.5x11': [215.9, 279.4]
    };

    const format = sizes[settings.trimSize] || sizes['6x9'];
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: format
    });

    const width = format[0];
    const height = format[1];

    // Margins (in mm) - Safe zone for KDP
    const margin = {
        top: 20,
        bottom: 20,
        inside: 20, // Gutter
        outside: 15
    };

    const contentWidth = width - margin.inside - margin.outside;

    // --- Title Page ---
    doc.setFont('times', 'bold');
    doc.setFontSize(24);

    // Center title
    const titleLines = doc.splitTextToSize(story.title, contentWidth);
    const titleHeight = (titleLines.length * 10); // Approx height
    doc.text(titleLines, width / 2, height / 3, { align: 'center' });

    doc.setFontSize(14);
    doc.setFont('times', 'normal');
    doc.text(`By ${story.author}`, width / 2, (height / 3) + titleHeight + 10, { align: 'center' });

    // --- Content Pages ---

    // Let's start story on Page 3 (Right)
    doc.addPage(); // Page 2 (Left) - Blank or Copyright
    doc.text("Copyright © 2024", width / 2, height - margin.bottom, { align: 'center' });

    // Current page count starts at 2. The next addPage makes it 3.
    let pageNum = 2;

    for (const scene of story.scenes) {
        // Start new scene on a new page? Generally yes for picture books.
        // If we want continuous text, we wouldn't do this. 
        // Assuming picture book format: New Scene = New Page.

        doc.addPage();
        pageNum++;

        // Determine margins based on left/right page
        const isOdd = pageNum % 2 !== 0;
        let xPos = isOdd ? margin.inside : margin.outside; // Variable because text wrapping might need it? No, text lines align to xPos.

        let yPos = margin.top;

        // 1. Add Image (if exists and enabled)
        if (settings.includeImages && scene.imageUrl) {
            try {
                // We want image to be centered and take up roughly top half
                const imgHeight = 80;
                const imgWidth = contentWidth;

                doc.addImage(scene.imageUrl, 'JPEG', xPos, yPos, imgWidth, imgHeight);
                yPos += imgHeight + 10; // Spacing after image
            } catch (e) {
                console.error("Failed to load image for PDF", e);
                doc.setFontSize(10);
                doc.setTextColor(150);
                doc.text("[Image Placeholder]", xPos + contentWidth / 2, yPos + 40, { align: 'center' });
                doc.setTextColor(0);
                yPos += 80 + 10;
            }
        }

        // 2. Add Text with Flow/Pagination
        doc.setFont('times', 'normal');
        doc.setFontSize(12);

        // Line height (approx 1.2 * fontSize)
        // 12pt ~= 4.23mm. 1.2 spacing ~= 5mm.
        const lineHeight = 5;

        const textLines = doc.splitTextToSize(scene.text, contentWidth);

        for (let i = 0; i < textLines.length; i++) {
            const line = textLines[i];

            // Check if we overlap bottom margin
            if (yPos + lineHeight > height - margin.bottom) {
                doc.addPage();
                pageNum++;
                yPos = margin.top;

                // Recalculate X for new page
                const currentIsOdd = pageNum % 2 !== 0;
                xPos = currentIsOdd ? margin.inside : margin.outside;
            }

            doc.text(line, xPos, yPos);
            yPos += lineHeight;
        }
    }

    // Post-processing: Add Page Numbers
    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
        // Skip Title (1) and Copyright (2)
        if (p <= 2) continue;

        doc.setPage(p);
        doc.setFontSize(10);
        doc.text(p.toString(), width / 2, height - 10, { align: 'center' });
    }

    return doc;
};
