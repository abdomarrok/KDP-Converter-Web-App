# StoryForge KDP - Creation Prompt

Use this prompt to generate the core scaffolding and logic for the StoryForge KDP application.

---

**Role**: Expert Full-Stack Web Developer (Next.js 14, TypeScript, Tailwind CSS).

**Task**: Build a web application called "StoryForge KDP" that converts Google Gemini chat share links into Amazon KDP-compliant PDF picture books.

**Core Requirements:**

1.  **Tech Stack**:
    *   **Next.js 14** (App Router) for the framework.
    *   **Tailwind CSS** for modern, responsive UI.
    *   **Zustand** for global state management (story data, scenes, settings).
    *   **Puppeteer** (Server-side API) to scrape Gemini public links. Note: Standard `fetch` fails due to client-side rendering; use a headless browser to render and extract `.story-text` and `img` tags.
    *   **jsPDF** (Client-side) for generating the final PDF.

2.  **Key Features**:
    *   **URL Input**: A field to accept `https://gemini.google.com/share/...` links.
    *   **Parser API**: A backend route (`/api/parse`) that accepts the URL, launches Puppeteer, scrolls the page to trigger lazy loading, and extracts the story title, text blocks, and associated images.
    *   **Story Preview**: A main dashboard showing the extracted slides (Text + Image pairs).
    *   **PDF Generator Service**: A TypeScript service that:
        *   Accepts the structured story data.
        *   Sets the document size to standard KDP trim (e.g., 6x9 inches).
        *   **Layout Engine**: Implements a specific algorithm to handle text overflow. If text is too long for a page, split it and create a new page automatically.
        *   **Margins**: Ensure distinct "Inside" (Gutter) and "Outside" margins that alternate on Even/Odd pages (Mirror Margins).
    *   **Export**: A simple "Download PDF" button.

3.  **UI/UX Design**:
    *   Use a clean, airy "Dashboard" aesthetic.
    *   Use a violet/indigo primary color scheme (`bg-indigo-600`).
    *   Show a loading spinner during parsing and PDF generation.

4.  **Data Structure**:
    ```typescript
    interface Story {
      title: string;
      author: string; // Default to "Gemini"
      scenes: {
        text: string;
        imageUrl: string | null;
      }[];
    }
    ```

**Output**:
Provide the complete project structure, the main `page.tsx`, the `route.ts` implementation with Puppeteer, `pdfGenerator.ts` logic, and the Zustand store setup.
