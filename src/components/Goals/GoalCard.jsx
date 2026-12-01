import {
    Pencil,
    Trash2,
} from "lucide-react";

import "./GoalCard.css";

export default function GoalCard({
    goal,
    onEdit,
    onDelete,
}) {
    const progress = Math.min(
        100,
        Math.max(
            0,
            Number(goal.progress) || 0
        )
    );

    const formattedDate =
        goal.targetDate
            ? new Date(
                  `${goal.targetDate}T00:00:00`
              ).toLocaleDateString(
                  undefined,
                  {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                  }
              )
            : null;

    return (
        <article className="goal-card">
            <div className="goal-card__header">
                <div>
                    <h3 className="goal-card__title">
                        {goal.title}
                    </h3>

                    {goal.category && (
                        <span className="goal-card__category">
                            {goal.category}
                        </span>
                    )}
                </div>

                <div className="goal-card__actions">
                    <button
                        type="button"
                        onClick={() =>
                            onEdit(goal)
                        }
                        aria-label="Edit goal"
                    >
                        <Pencil size={17} />
                    </button>

                    <button
                        type="button"
                        onClick={() =>
                            onDelete(goal.id)
                        }
                        aria-label="Delete goal"
                    >
                        <Trash2 size={17} />
                    </button>
                </div>
            </div>

            {goal.description && (
                <p className="goal-card__description">
                    {goal.description}
                </p>
            )}

            <div className="goal-card__meta">
                <span
                    className={`goal-card__priority goal-card__priority--${goal.priority}`}
                >
                    {goal.priority}
                </span>

                <span
                    className={`goal-card__status goal-card__status--${goal.status}`}
                >
                    {goal.status}
                </span>
            </div>

            <div className="goal-card__progress">
                <div className="goal-card__progress-header">
                    <span>Progress</span>
                    <span>{progress}%</span>
                </div>

                <div className="goal-card__progress-track">
                    <div
                        className="goal-card__progress-fill"
                        style={{
                            width: `${progress}%`,
                        }}
                    />
                </div>
            </div>

            {formattedDate && (
                <div className="goal-card__date">
                    Target: {formattedDate}
                </div>
            )}
        </article>
    );
}