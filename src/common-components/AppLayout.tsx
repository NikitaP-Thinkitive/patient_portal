import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

export function AppLayout() {
  return (
    <div style={{ height: "100vh", width: "100%", overflow: "hidden" }}>
      <Navbar>
        <Outlet />
      </Navbar>
    </div>
  );
}
