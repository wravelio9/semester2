import type { Task } from "../../types/task";
import { useState } from "react";
import { FaTrashCan } from "react-icons/fa6";
import { useTaskStore } from "../../store/taskStore";

export default function TaskCard({ task }: { task: Task }) {
  const [active, setActive] = useState(false);

  const deleteTask = useTaskStore((s) => s.deleteTask);
  const setSelectedTask = useTaskStore((s) => s.setSelectedTask);

  return (
    <div
      className={`task ${active ? "active" : ""}`}
      style={{ background: task.color }}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={() => setSelectedTask(task)}
    >
      <span className="task-title">{task.title}</span>

      {active && (
        <button
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            deleteTask(task.id);
          }}
        >
          <FaTrashCan />
        </button>
      )}
    </div>
  );
}
