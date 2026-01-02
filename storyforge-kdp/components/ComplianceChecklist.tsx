export default function ComplianceChecklist() {
    return (
        <div className="border rounded p-4 bg-white mt-4">
            <h2 className="text-lg font-medium mb-2">KDP Compliance Checklist</h2>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                <li>Page count divisible by 2</li>
                <li>Margins ≥ 0.5 inches</li>
                <li>Images ≥ 300 DPI</li>
                <li>Fonts embedded in PDF</li>
                <li>No content in gutter area</li>
                <li>ISBN placeholder present</li>
            </ul>
        </div>
    );
}
