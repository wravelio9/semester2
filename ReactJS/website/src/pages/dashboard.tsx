import Toolbar from "../views/toolbar/toolbar";
import Board from "../views/board/board";
import ViewTaskModal from "../views/modal/viewTask";

export default function Dashboard() {
  return (
    <div className="content">
      <Toolbar />
      
      <div className="boards">
        <Board status="TODO" />
        <Board status="IN_PROGRESS" />
        <Board status="DONE" />
      </div>
      <ViewTaskModal />
    </div>
  );
}
