type ExperimentStatus = "draft" | "running" | "paused" | "archived";

type Experiment = {
    id: string;
    name: string;
    status: ExperimentStatus;
    updatedAt: string; // ISO date
};

const mockExperiments: Experiment[] = [
    { id: "exp_001", name: "Homepage hero CTA", status: "draft", updatedAt: "2026-02-15T10:00:00Z" },
    { id: "exp_002", name: "Pricing page FAQ placement", status: "running", updatedAt: "2026-02-14T16:30:00Z" },
    { id: "exp_003", name: "Checkout trust badges", status: "paused", updatedAt: "2026-02-10T09:15:00Z" },
    { id: "exp_004", name: "Reorder tiles on product page", status: "archived", updatedAt: "2026-03-10T05:30:00Z" },
];

export default function ExperimentsPage() {
    return (
        <main style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
            <h1>Experiments</h1>

            <ul style={{ marginTop: 12 }}>
                {mockExperiments.map((experiment) => (
                    <li key={experiment.id} style={{ marginBottom: 8 }}>
                        <strong>{experiment.name}</strong> — {experiment.status} — {experiment.updatedAt}
                    </li>
                ))}
            </ul>
        </main>
    );
}
