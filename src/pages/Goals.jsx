import { useEffect, useState } from "react";

import GoalForm from "../components/Goals/GoalForm";
import GoalList from "../components/Goals/GoalList";

export default function Goals() {
    const [goals, setGoals] = useState(() => {
        const saved =
            localStorage.getItem("lifeos-goals");

        return saved
            ? JSON.parse(saved)
            : [];
    });

    const [editingGoal, setEditingGoal] =
        useState(null);

    const [isAdding, setIsAdding] =
        useState(false);

    useEffect(() => {
        localStorage.setItem(
            "lifeos-goals",
            JSON.stringify(goals)
        );
    }, [goals]);

    function addGoal(goal) {
        setGoals((previous) => [
            ...previous,
            {
                ...goal,
                id: Date.now(),
                createdAt:
                    new Date().toISOString(),
            },
        ]);

        setIsAdding(false);
    }

    function updateGoal(updatedGoal) {
        setGoals((previous) =>
            previous.map((goal) =>
                goal.id === updatedGoal.id
                    ? updatedGoal
                    : goal
            )
        );

        setEditingGoal(null);
    }

    function deleteGoal(id) {
        setGoals((previous) =>
            previous.filter(
                (goal) => goal.id !== id
            )
        );

        setEditingGoal(null);
    }

    function openEdit(goal) {
        setEditingGoal(goal);
    }

    function closeForm() {
        setIsAdding(false);
        setEditingGoal(null);
    }

    return (
        <div
            style={{
                width: "100%",
                maxWidth: "none",
                margin: 0,
                padding:
                    "8px 4px 32px",
                boxSizing: "border-box",
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent:
                        "space-between",
                    alignItems: "center",
                    marginBottom:
                        "var(--space-5)",
                }}
            >
                <div>
                    <h1
                        style={{
                            margin: 0,
                        }}
                    >
                        Goals
                    </h1>

                    <p
                        style={{
                            margin:
                                "var(--space-1) 0 0",
                            color:
                                "var(--text-muted)",
                        }}
                    >
                        Track what you're working
                        toward.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() =>
                        setIsAdding(true)
                    }
                    style={{
                        background:
                            "var(--primary)",
                        color: "white",
                        border: "none",
                        borderRadius:
                            "var(--radius-md)",
                        padding:
                            "var(--space-3) var(--space-4)",
                        cursor: "pointer",
                        fontWeight: 600,
                    }}
                >
                    + Add Goal
                </button>
            </div>

            <GoalList
                goals={goals}
                onEdit={openEdit}
                onDelete={deleteGoal}
            />

            {(isAdding || editingGoal) && (
                <div
                    onClick={closeForm}
                    style={{
                        position: "fixed",
                        inset: 0,
                        background:
                            "rgba(0, 0, 0, 0.35)",
                        display: "flex",
                        justifyContent:
                            "center",
                        alignItems: "center",
                        zIndex:
                            "var(--z-sidebar)",
                        padding:
                            "var(--space-5)",
                        boxSizing:
                            "border-box",
                    }}
                >
                    <div
                        onClick={(event) =>
                            event.stopPropagation()
                        }
                        style={{
                            width:
                                "min(600px, 100%)",
                            maxHeight: "90vh",
                            overflowY: "auto",
                            background:
                                "var(--bg-primary)",
                            borderRadius:
                                "var(--radius-lg)",
                            padding:
                                "var(--space-6)",
                            boxSizing:
                                "border-box",
                        }}
                    >
                        <GoalForm
                            goal={editingGoal}
                            onAdd={addGoal}
                            onUpdate={updateGoal}
                            onDelete={deleteGoal}
                            onClose={closeForm}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}