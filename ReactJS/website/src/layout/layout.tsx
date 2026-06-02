import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTaskStore } from "../store/taskStore";
import Sidebar from "../views/sidebar/sidebar";

export default function Layout() {
  const location = useLocation();
  const setSearchQuery = useTaskStore((s) => s.setSearchQuery);

  useEffect(() => {
    setSearchQuery("");
  }, [location.pathname, setSearchQuery]);

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}
