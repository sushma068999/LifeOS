import { useState } from "react";

const initialGoal = {
    title: "",
    description: "",
    category: "",
    priority: "medium",
    targetDate: "",
    progress: 0,
    status: "active",
};

export default function GoalForm({
    goal,
    onAdd,
    onUpdate,
    onDelete,
    onClose,
}) {
    const isEditing = Boolean(goal);

    const [title, setTitle] =
        useState(
            goal?.title ??
                initialGoal.title
        );

    const [description, setDescription] =
        useState(
            goal?.description ??
                initialGoal.description
        );

    const [category, setCategory] =
        useState(
            goal?.category ??
                initialGoal.category
        );

    const [priority, setPriority] =
        useState(
            goal?.priority ??
                initialGoal.priority
        );

    const [targetDate, setTargetDate] =
        useState(
            goal?.targetDate ??
                initialGoal.targetDate
        );

    const [progress, setProgress] =
        useState(
            goal?.progress ??
                initialGoal.progress
        );

    const [status, setStatus] =
        useState(
            goal?.status ??
                initialGoal.status
        );

    const [error, setError] =
        useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const trimmedTitle =
            title.trim();

        if (!trimmedTitle) {
            setError(
                "Goal title is required."
            );
            return;
        }

        const numericProgress =
            Math.min(
                100,
                Math.max(
                    0,
                    Number(progress)
                )
            );

        const updatedGoal = {
            ...(goal ?? {}),
            title: trimmedTitle,
            description:
                description.trim(),
            category:
                category.trim(),
            priority,
            targetDate,
            progress:
                numericProgress,
            status:
                numericProgress === 100
                    ? "completed"
                    : status,
        };

        if (isEditing) {
            onUpdate(updatedGoal);
        } else {
            onAdd(updatedGoal);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                display: "flex",
                flexDirection: "column",
                gap: "var(--space-4)",
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent:
                        "space-between",
                    alignItems: "center",
                }}
            >
                <h2
                    style={{
                        margin: 0,
                    }}
                >
                    {isEditing
                        ? "Edit Goal"
                        : "Add Goal"}
                </h2>

                <button
                    type="button"
                    onClick={onClose}
                    style={{
                        background:
                            "transparent",
                        border: "none",
                        fontSize: "20px",
                        cursor: "pointer",
                        color:
                            "var(--text-muted)",
                    }}
                >
                    ×
                </button>
            </div>

            <label>
                Title
                <input
                    value={title}
                    onChange={(event) =>
                        setTitle(
                            event.target.value
                        )
                    }
                    placeholder="e.g. Build my portfolio"
                    style={{
                        width: "100%",
                        boxSizing:
                            "border-box",
                        marginTop:
                            "var(--space-1)",
                    }}
                />
            </label>

            <label>
                Description
                <textarea
                    value={description}
                    onChange={(event) =>
                        setDescription(
                            event.target.value
                        )
                    }
                    placeholder="What do you want to achieve?"
                    rows={4}
                    style={{
                        width: "100%",
                        boxSizing:
                            "border-box",
                        marginTop:
                            "var(--space-1)",
                        resize: "vertical",
                    }}
                />
            </label>

            <label>
                Category
                <input
                    value={category}
                    onChange={(event) =>
                        setCategory(
                            event.target.value
                        )
                    }
                    placeholder="e.g. Career, Study, Personal"
                    style={{
                        width: "100%",
                        boxSizing:
                            "border-box",
                        marginTop:
                            "var(--space-1)",
                    }}
                />
            </label>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "1fr 1fr",
                    gap: "var(--space-4)",
                }}
            >
                <label>
                    Priority
                    <select
                        value={priority}
                        onChange={(event) =>
                            setPriority(
                                event.target.value
                            )
                        }
                        style={{
                            width: "100%",
                            marginTop:
                                "var(--space-1)",
                        }}
                    >
                        <option value="low">
                            Low
                        </option>

                        <option value="medium">
                            Medium
                        </option>

                        <option value="high">
                            High
                        </option>
                    </select>
                </label>

                <label>
                    Target date
                    <input
                        type="date"
                        value={targetDate}
                        onChange={(event) =>
                            setTargetDate(
                                event.target.value
                            )
                        }
                        style={{
                            width: "100%",
                            marginTop:
                                "var(--space-1)",
                        }}
                    />
                </label>
            </div>

            <label>
                Progress: {progress}%
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={progress}
                    onChange={(event) =>
                        setProgress(
                            Number(
                                event.target.value
                            )
                        )
                    }
                    style={{
                        width: "100%",
                        marginTop:
                            "var(--space-1)",
                    }}
                />
            </label>

            <label>
                Status
                <select
                    value={status}
                    onChange={(event) =>
                        setStatus(
                            event.target.value
                        )
                    }
                    style={{
                        width: "100%",
                        marginTop:
                            "var(--space-1)",
                    }}
                    disabled={
                        Number(progress) ===
                        100
                    }
                >
                    <option value="active">
                        Active
                    </option>

                    <option value="paused">
                        Paused
                    </option>

                    <option value="completed">
                        Completed
                    </option>
                </select>
            </label>

            {error && (
                <p
                    style={{
                        margin: 0,
                        color:
                            "var(--danger)",
                    }}
                >
                    {error}
                </p>
            )}

            <div
                style={{
                    display: "flex",
                    justifyContent:
                        "space-between",
                    gap: "var(--space-3)",
                    marginTop:
                        "var(--space-2)",
                }}
            >
                {isEditing ? (
                    <button
                        type="button"
                        onClick={() =>
                            onDelete(goal.id)
                        }
                        style={{
                            border: "none",
                            background:
                                "transparent",
                            color:
                                "var(--danger)",
                            cursor: "pointer",
                            fontWeight: 600,
                        }}
                    >
                        Delete
                    </button>
                ) : (
                    <span />
                )}

                <div
                    style={{
                        display: "flex",
                        gap: "var(--space-3)",
                    }}
                >
                    <button
                        type="button"
                        onClick={onClose}
                        style={{
                            background:
                                "transparent",
                            border:
                                "1px solid var(--border-light)",
                            borderRadius:
                                "var(--radius-md)",
                            padding:
                                "var(--space-2) var(--space-4)",
                            cursor: "pointer",
                        }}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        style={{
                            background:
                                "var(--primary)",
                            color: "white",
                            border: "none",
                            borderRadius:
                                "var(--radius-md)",
                            padding:
                                "var(--space-2) var(--space-4)",
                            cursor: "pointer",
                            fontWeight: 600,
                        }}
                    >
                        {isEditing
                            ? "Save Changes"
                            : "Add Goal"}
                    </button>
                </div>
            </div>
        </form>
    );
}