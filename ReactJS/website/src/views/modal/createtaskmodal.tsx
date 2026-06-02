import { useState } from "react";
import { useTaskStore } from "../../store/taskStore";
import { useColorStore } from "../../store/colorstore";
import type { TaskStatus } from "../../types/task";

export default function CreateTaskModal({ onClose }: { onClose: () => void }) {
  const addTask = useTaskStore((s) => s.addTask);
  const colors = useColorStore((s) => s.colors);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("TODO");
  const [color, setColor] = useState("#cccccc");

  const handleSave = () => {
    if (!title.trim()) return;

    addTask({
      id: crypto.randomUUID(),
      title,
      description,
      status,
      color,
    });

    onClose();
  };

    return (
    <div className="modal-backdrop" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Create New Task</h2>

        <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
        />

        <select
            value={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
        >
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
        </select>

        <div className="color-options">
            {colors.length === 0 && (
            <span style={{ fontSize: "12px", opacity: 0.6 }}>
                No custom colors, using default
            </span>
            )}

            {colors.map((c) => (
            <div
                key={c.id}
                className={`color-circle ${
                color === c.hex ? "selected" : ""
                }`}
                style={{ background: c.hex }}
                onClick={() => setColor(c.hex)}
            />
            ))}
        </div>

        <div className="modal-actions">
            <button className="btn-cancel" onClick={onClose}>
            Cancel
            </button>
            <button className="btn-primary" onClick={handleSave}>
            Save
            </button>
        </div>
        </div>
    </div>
    );
}
