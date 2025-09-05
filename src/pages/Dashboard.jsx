import React from "react";
import Sidebar from "../components/Sidebar";
import { useLocation } from "react-router-dom";

const Dashboard = ({ children }) => {
  const path = useLocation().pathname;
  return (
    <div className="flex h-screen bg-gray-50">
      {path.includes("/dashboard") && <Sidebar />}
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        <main
          className="flex-1 overflow-x-hidden overflow-y-auto"
          style={{ padding: path.includes("/dashboard") ? "24px" : 0 }}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
