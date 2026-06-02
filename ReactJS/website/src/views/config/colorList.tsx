import { useTaskStore } from "../../store/taskStore";
import { useColorStore } from "../../store/colorstore";
import { VscClose } from "react-icons/vsc";

export default function ColorList() {
  const { colors, deleteColor } = useColorStore();
  const tasks = useTaskStore((s) => s.tasks);
  const updateTaskStatus = useTaskStore((s) => s.updateTaskStatus);

  const handleDelete = (id: string, hex: string) => {
    deleteColor(id);

    tasks.forEach((t) => {
      if (t.color === hex) {
        updateTaskStatus(t.id, t.status);
      }
    });
  };

  return (
    <div className="color-grid">
      {colors.map((c) => (
        <div className="color-card" key={c.id}>
          <div
            className="color-preview"
            style={{ background: c.hex }}
          />
          <span>{c.hex}</span>
          <button onClick={() => handleDelete(c.id, c.hex)}><VscClose /> </button>
        </div>
      ))}
    </div>
  );
}
