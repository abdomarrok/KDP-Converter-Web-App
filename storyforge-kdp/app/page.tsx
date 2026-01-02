import UrlInput from '../components/UrlInput';
import StoryPreview from '../components/StoryPreview';
import LayoutControls from '../components/LayoutControls';
import ExportPanel from '../components/ExportPanel';
import ComplianceChecklist from '../components/ComplianceChecklist';

export default function Home() {
    return (
        <main className="flex flex-col gap-6 p-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-primary">StoryForge KDP</h1>
            <UrlInput />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <StoryPreview />
                <LayoutControls />
            </div>
            <ExportPanel />
            <ComplianceChecklist />
        </main>
    );
}
