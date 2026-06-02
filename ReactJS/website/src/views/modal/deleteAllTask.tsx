import { useTaskStore } from "../../store/taskStore";

export default function DeleteAllModal({ onClose }: { onClose: () => void }) {
  const deleteAll = useTaskStore((s) => s.deleteAll);

  const handleDelete = () => {
    deleteAll();
    onClose();
  };

return (
  <div className="modal-backdrop" onClick={onClose}>
    <div className="modal" onClick={(e) => e.stopPropagation()}>
      <h2>Delete All Tasks</h2>

      <p className="modal-warning">
        Are you sure you want to delete <b>all tasks</b>?  
        This action cannot be undone.
      </p>

      <div className="modal-actions">
        <button className="btn-cancel" onClick={onClose}>
          Cancel
        </button>
        <button className="btn-danger" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  </div>
);

}
