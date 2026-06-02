import { useState } from "react";
import { useTaskStore } from "../../store/taskStore";
import CreateTaskModal from "../modal/createtaskmodal";
import DeleteAllModal from "../modal/deleteAllTask";
import { FaPlus } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";

export default function Toolbar() {
  const setSearchQuery = useTaskStore((s) => s.setSearchQuery);

  const [openCreate, setOpenCreate] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  return (
    <>
      <div className="toolbar">
        <input
          placeholder="Search task..."
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <button onClick={() => setOpenCreate(true)}> <FaPlus /> </button>
        <button onClick={() => setOpenDelete(true)}><FaTrash /> </button>
      </div>

      {openCreate && (
        <CreateTaskModal onClose={() => setOpenCreate(false)} />
      )}

      {openDelete && (
        <DeleteAllModal onClose={() => setOpenDelete(false)} />
      )}
    </>
  );
}
