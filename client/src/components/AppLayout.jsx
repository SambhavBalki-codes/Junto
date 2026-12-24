import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="h-dvh overflow-hidden bg-main text-text">
      <Outlet />
    </div>
  );
}
