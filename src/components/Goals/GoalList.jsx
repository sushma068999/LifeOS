import GoalCard from "./GoalCard";

export default function GoalList({
    goals,
    onEdit,
    onDelete,
}) {
    if (goals.length === 0) {
        return (
            <div
                style={{
                    padding:
                        "var(--space-8)",
                    textAlign: "center",
                    color:
                        "var(--text-muted)",
                    border:
                        "1px dashed var(--border-light)",
                    borderRadius:
                        "var(--radius-lg)",
                }}
            >
                <p
                    style={{
                        margin: 0,
                    }}
                >
                    No goals yet.
                </p>

                <p
                    style={{
                        margin:
                            "var(--space-1) 0 0",
                    }}
                >
                    Add your first goal to
                    start tracking it.
                </p>
            </div>
        );
    }

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns:
                    "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "var(--space-4)",
            }}
        >
            {goals.map((goal) => (
                <GoalCard
                    key={goal.id}
                    goal={goal}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}