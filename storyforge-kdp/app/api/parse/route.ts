import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer';

export async function POST(req: Request) {
    let browser = null;
    try {
        const { url } = await req.json();

        if (!url || !url.includes('gemini.google.com/share')) {
            throw new Error('Invalid Gemini Share URL');
        }

        // Launch Puppeteer
        browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox'] // Required for some environments
        });

        const page = await browser.newPage();

        // Set viewport to ensure images load
        await page.setViewport({ width: 1280, height: 800 });

        // Navigate to URL
        // networkidle0 waits until there are no more than 0 network connections for at least 500 ms
        await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });

        // Wait a bit for any final animations or lazy loading
        await new Promise(r => setTimeout(r, 2000));

        // specific scroll to trigger lazy loading if needed
        await page.evaluate(async () => {
            await new Promise<void>((resolve) => {
                let totalHeight = 0;
                const distance = 100;
                const timer = setInterval(() => {
                    const scrollHeight = document.body.scrollHeight;
                    window.scrollBy(0, distance);
                    totalHeight += distance;

                    // Stop scrolling if we've gone far enough (e.g. 5000px) or reached bottom
                    if (totalHeight >= scrollHeight || totalHeight > 10000) {
                        clearInterval(timer);
                        resolve();
                    }
                }, 100);
            });
        });

        // Extract data
        const storyData = await page.evaluate(() => {
            // Title
            const titleEl = document.querySelector('title');
            const ogTitle = document.querySelector('meta[property="og:title"]');
            let rawTitle = titleEl ? titleEl.innerText : (ogTitle ? ogTitle.getAttribute('content') : 'Gemini Story');
            const title = rawTitle ? rawTitle.replace('Gemini - ', '').trim() : 'Gemini Story';

            // Text
            // Gemini stories usually put text in specific containers. 
            // Based on previous analysis: .story-text-container or p tags in storybook-page
            const textElements = Array.from(document.querySelectorAll('.story-text-container, p.story-text'));
            const texts = textElements.map(el => el.textContent?.trim() || '').filter(t => t.length > 0);

            // Images
            // Based on previous analysis: img tags inside .storybook-image or similar
            // We'll grab all large images from lh3.googleusercontent.com
            const allImages = Array.from(document.querySelectorAll('img'));
            const uniqueImages = [...new Set(allImages
                .map(img => img.src)
                .filter(src =>
                    (src.includes('lh3.googleusercontent.com') || src.includes('.googleusercontent.com')) &&
                    !src.includes('profile') &&
                    src.length > 50
                )
            )];

            return { title, texts, uniqueImages };
        });

        const realStory = {
            title: storyData.title,
            author: 'Gemini',
            scenes: storyData.texts.map((text, index) => ({
                text,
                imageUrl: storyData.uniqueImages[index] || null
            }))
        };

        return NextResponse.json({ success: true, story: realStory });

    } catch (e: any) {
        console.error('Parse API error', e);
        return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}
