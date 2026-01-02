import './globals.css';

export const metadata = {
    title: 'StoryForge KDP',
    description: 'AI Storybook to Print‑Ready PDF in 60 Seconds',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className="bg-gray-50 min-h-screen flex flex-col">
                {children}
            </body>
        </html>
    );
}
