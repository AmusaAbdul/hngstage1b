import React, { useState, useEffect, useRef } from "react";

const TodoMainCard = () => {
    // ---------------- STATE ----------------
    const [isEditing, setIsEditing] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    const [status, setStatus] = useState("Pending");
    const [priority, setPriority] = useState("High");
    const [completed, setCompleted] = useState(false);

    const [timeRemaining, setTimeRemaining] = useState("");

    const [todo, setTodo] = useState({
        title: "Today's Task",
        description:
            "Building a clean, modern testable todo item card 💪 This description is long enough to test expand and collapse behavior properly.",
        dueDate: "2026-04-17",
    });

    const [draft, setDraft] = useState(todo);

    const editBtnRef = useRef(null);

    // ---------------- TIME LOGIC ----------------
    useEffect(() => {
        if (status === "Done") {
            setTimeRemaining("Completed");
            return;
        }

        const updateTime = () => {
            const now = new Date();
            const due = new Date(todo.dueDate);
            const diff = due - now;

            if (diff < 0) {
                const mins = Math.floor(Math.abs(diff) / (1000 * 60));
                const hours = Math.floor(mins / 60);

                if (hours > 0) {
                    setTimeRemaining(`Overdue by ${hours} hour(s)`);
                } else {
                    setTimeRemaining(`Overdue by ${mins} minute(s)`);
                }
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const mins = Math.floor((diff / (1000 * 60)) % 60);

            if (days > 0) setTimeRemaining(`Due in ${days} day(s)`);
            else if (hours > 0) setTimeRemaining(`Due in ${hours} hour(s)`);
            else setTimeRemaining(`Due in ${mins} minute(s)`);
        };

        updateTime();
        const interval = setInterval(updateTime, 60000);
        return () => clearInterval(interval);
    }, [todo.dueDate, status]);

    // ---------------- STATUS SYNC ----------------
    const handleCheckbox = () => {
        const newValue = !completed;
        setCompleted(newValue);
        setStatus(newValue ? "Done" : "Pending");
    };

    const handleStatusChange = (value) => {
        setStatus(value);
        setCompleted(value === "Done");
    };

    // ---------------- EDIT ----------------
    const handleSave = () => {
        setTodo(draft);
        setIsEditing(false);
        editBtnRef.current?.focus();
    };

    const handleCancel = () => {
        setDraft(todo);
        setIsEditing(false);
        editBtnRef.current?.focus();
    };

    // ---------------- PRIORITY STYLE ----------------
    const priorityColor =
        priority === "High"
            ? "bg-red-500"
            : priority === "Medium"
                ? "bg-yellow-500"
                : "bg-green-500";

    // ---------------- UI ----------------
    return (
        <article
            className="bg-white p-4 rounded-lg shadow-md max-w-md w-full"
            data-testid="test-todo-card"
        >
            {/* EDIT MODE */}
            {isEditing ? (
                <form
                    data-testid="test-todo-edit-form"
                    className="flex flex-col gap-3"
                >
                    <label>
                        Title
                        <input
                            data-testid="test-todo-edit-title-input"
                            value={draft.title}
                            onChange={(e) =>
                                setDraft({ ...draft, title: e.target.value })
                            }
                            className="border p-2 w-full"
                        />
                    </label>

                    <label>
                        Description
                        <textarea
                            data-testid="test-todo-edit-description-input"
                            value={draft.description}
                            onChange={(e) =>
                                setDraft({ ...draft, description: e.target.value })
                            }
                            className="border p-2 w-full"
                        />
                    </label>

                    <label>
                        Priority
                        <select
                            data-testid="test-todo-edit-priority-select"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            className="border p-2 outline-none"
                        >
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                        </select>
                    </label>

                    <label>
                        Due Date
                        <input
                            type="date"
                            data-testid="test-todo-edit-due-date-input"
                            value={draft.dueDate}
                            onChange={(e) =>
                                setDraft({ ...draft, dueDate: e.target.value })
                            }
                            className="border p-2"
                        />
                    </label>

                    <div className="flex gap-2">
                        <button
                            type="button"
                            data-testid="test-todo-save-button"
                            onClick={handleSave}
                            className="bg-green-500 text-white px-3 py-1 rounded"
                        >
                            Save
                        </button>

                        <button
                            type="button"
                            data-testid="test-todo-cancel-button"
                            onClick={handleCancel}
                            className="bg-gray-400 text-white px-3 py-1 rounded"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            ) : (
                <>
                    {/* CHECKBOX */}
                    <div className="flex items-center gap-2 mb-2">
                        <input
                            type="checkbox"
                            checked={completed}
                            onChange={handleCheckbox}
                            data-testid="test-todo-complete-toggle"
                        />
                        <label>Mark complete</label>
                    </div>

                    {/* TITLE */}
                    <h2
                        data-testid="test-todo-title"
                        className={`text-xl font-bold ${completed ? "line-through text-gray-400" : ""
                            }`}
                    >
                        {todo.title}
                    </h2>

                    {/* PRIORITY INDICATOR */}
                    <div
                        data-testid="test-todo-priority-indicator"
                        className={`w-3 h-3 rounded-full ${priorityColor} mt-2`}
                    ></div>

                    {/* DESCRIPTION */}
                    <button
                        data-testid="test-todo-expand-toggle"
                        aria-expanded={isExpanded}
                        aria-controls="desc"
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-blue-500 text-sm mt-2"
                    >
                        {isExpanded ? "Collapse" : "Expand"}
                    </button>

                    <div
                        id="desc"
                        data-testid="test-todo-collapsible-section"
                        className={`${isExpanded ? "" : "line-clamp-2 overflow-hidden"
                            }`}
                    >
                        <p data-testid="test-todo-description">
                            {todo.description}
                        </p>
                    </div>

                    {/* STATUS */}
                    <select
                        data-testid="test-todo-status-control"
                        value={status}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className="mt-3 border p-1"
                    >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Done</option>
                    </select>

                    <p data-testid="test-todo-status" className="mt-1">
                        {status}
                    </p>

                    {/* DATE */}
                    <time data-testid="test-todo-due-date" className="block mt-2">
                        Due {todo.dueDate}
                    </time>

                    <p
                        data-testid="test-todo-time-remaining"
                        aria-live="polite"
                    >
                        {timeRemaining}
                    </p>

                    {/* OVERDUE */}
                    {timeRemaining.includes("Overdue") && (
                        <span
                            data-testid="test-todo-overdue-indicator"
                            className="text-red-500 font-bold"
                        >
                            ⚠️ Overdue
                        </span>
                    )}

                    {/* TAGS */}
                    <div
                        data-testid="test-todo-tags"
                        className="flex gap-2 flex-wrap mt-2"
                    >
                        <span data-testid="test-todo-tag-work">Work</span>
                        <span data-testid="test-todo-tag-urgent">Urgent</span>
                    </div>

                    {/* BUTTONS */}
                    <div className="flex gap-2 mt-4">
                        <button
                            ref={editBtnRef}
                            data-testid="test-todo-edit-button"
                            onClick={() => setIsEditing(true)}
                            className="bg-green-500 text-white px-3 py-1 rounded"
                        >
                            Edit
                        </button>

                        <button
                            data-testid="test-todo-delete-button"
                            onClick={() => alert("delete")}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                        >
                            Delete
                        </button>
                    </div>
                </>
            )}
        </article>
    );
};

export default TodoMainCard;