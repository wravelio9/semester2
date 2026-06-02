import { useTaskStore } from "../../store/taskStore";
import type { TaskStatus } from "../../types/task";
import TaskCard from "../task/taskcard";

export default function Board({ status }: { status: TaskStatus }) {
  const tasks = useTaskStore((s) => s.tasks);
  const searchQuery = useTaskStore((s) => s.searchQuery);

  const filtered = tasks.filter((t) => {
    if (t.status !== status) return false;
    if (!searchQuery) return true;

    const q = searchQuery.toLowerCase();
    return (
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="board">
      <h3>{status.replace("_", " ")}</h3>

      {filtered.length === 0 && (
        <p style={{ opacity: 0.5 }}>No task found</p>
      )}

      {filtered.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}