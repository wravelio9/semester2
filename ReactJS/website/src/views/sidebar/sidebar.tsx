import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { IoIosSettings } from "react-icons/io";


export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  return (
    <div className={`sidebar ${open ? "open" : "closed"}`}>
      <div className="sidebar-header">
        {open && <h2>BinusFlow</h2>}
        <button onClick={() => setOpen(!open)}>☰</button>
      </div>

      <nav>
        <button onClick={() => navigate("/")}>
          <FaHome /> {open && "Dashboard"}
        </button>
        <button onClick={() => navigate("/config")}>
          <IoIosSettings /> {open && "Configuration"}
        </button>
      </nav>
    </div>
  );
}
