import { useState } from "react";
import AddColorModal from "../views/config/addColorModal";
import ColorList from "../views/config/colorList";
import { FaPlus } from "react-icons/fa";

export default function Configuration() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="config-page">
      <div className="config-header">
        <h1>Configuration</h1>
        <button onClick={() => setOpenModal(true)}><FaPlus /> Add Color</button>
      </div>

      <ColorList />

      {openModal && <AddColorModal onClose={() => setOpenModal(false)} />}
    </div>
  );
}
