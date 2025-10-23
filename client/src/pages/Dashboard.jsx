import { Outlet } from "react-router-dom";
import { DefaultSidebar } from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar cố định bên trái */}
      <div className="w-64">
        <DefaultSidebar />
      </div>

      {/* Nội dung thay đổi theo router */}
      <div className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}
