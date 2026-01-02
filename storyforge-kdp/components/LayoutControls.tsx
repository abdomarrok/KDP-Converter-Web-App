'use client';

export default function LayoutControls() {
    return (
        <div className="border rounded p-4 bg-white">
            <h3 className="font-semibold mb-3">Layout Settings</h3>
            <div className="space-y-3">
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Trim Size</label>
                    <select className="w-full border rounded px-3 py-2">
                        <option value="8.5x11">8.5 x 11 inches</option>
                        <option value="8.5x8.5">8.5 x 8.5 inches</option>
                        <option value="6x9">6 x 9 inches</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Margins (inches)</label>
                    <input type="number" defaultValue={0.5} step={0.1} min={0.5} className="w-full border rounded px-3 py-2" />
                </div>
                <div>
                    <label className="block text-sm text-gray-600 mb-1">Font</label>
                    <select className="w-full border rounded px-3 py-2">
                        <option value="times">Times New Roman</option>
                        <option value="comic">Comic Sans</option>
                        <option value="opendyslexic">OpenDyslexic</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
