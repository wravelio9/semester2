import { useState } from "react";
import { useTaskStore } from "../../store/taskStore";
import EditTaskModal from "./editTaskModal";

export default function ViewTaskModal() {
  const selectedTask = useTaskStore((s) => s.selectedTask);
  const setSelectedTask = useTaskStore((s) => s.setSelectedTask);

  const [edit, setEdit] = useState(false);

  if (!selectedTask) return null;
  if (edit) {
    return (
      <EditTaskModal
        task={selectedTask}
        onClose={() => setEdit(false)}
      />
    );
  }

  return (
    <div
      className="modal-backdrop"
      onClick={() => setSelectedTask(null)}
    >
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{selectedTask.title}</h2>

        <p style={{ marginBottom: "12px" }}>
          {selectedTask.description || "No description"}
        </p>

        <div className="task-meta">
          <span>Status: {selectedTask.status.replace("_", " ")}</span>
          <span
            className="task-color-preview"
            style={{ background: selectedTask.color }}
          />
        </div>

        <div className="modal-actions">
          <button
            className="btn-cancel"
            onClick={() => setSelectedTask(null)}
          >
            Close
          </button>

          <button
            className="btn-primary"
            onClick={() => setEdit(true)}
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
