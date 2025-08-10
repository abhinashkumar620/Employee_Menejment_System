import React, { useState } from "react";
import Header from "../other/Header";
import CreateTask from "../other/CreateTask";
import AllTask from "../other/AllTask";

const AdminDashboard = ({ onLogout }) => {
  const [tasks, setTasks] = useState([]);

  // Task add function
  const handleAddTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  return (
    <div className="min-h-screen w-full p-4 bg-black text-white">
      <Header onLogout={onLogout} />
      <CreateTask onAddTask={handleAddTask} />
      <AllTask tasks={tasks} />
    </div>
  );
};

export default AdminDashboard;
