import React, { useState } from "react";

const CreateTask = ({ onAddTask }) => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    const newTask = {
      employeeName: assignTo,
      newTask: 1,
      active: 0,
      completed: 0,
      failed: 0,
      taskTitle,
      taskDescription,
      taskDate,
      category,
    };

    onAddTask(newTask); // AdminDashboard me bhejna

    // Form reset
    setTaskTitle("");
    setTaskDescription("");
    setTaskDate("");
    setAssignTo("");
    setCategory("");
  };

  return (
    <div className="max-w-5xl mx-auto p-5 bg-[#1e1e1e] rounded-lg shadow-lg">
      <form onSubmit={submitHandler} className="flex flex-col gap-6">
        {/* Employee Name */}
        <input
          value={assignTo}
          onChange={(e) => setAssignTo(e.target.value)}
          type="text"
          placeholder="Employee Name"
          className="p-2 rounded bg-[#121212] text-white border border-gray-600"
        />
        {/* Task Title */}
        <input
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
          type="text"
          placeholder="Task Title"
          className="p-2 rounded bg-[#121212] text-white border border-gray-600"
        />
        {/* Date */}
        <input
          value={taskDate}
          onChange={(e) => setTaskDate(e.target.value)}
          type="date"
          className="p-2 rounded bg-[#121212] text-white border border-gray-600"
        />
        {/* Category */}
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          type="text"
          placeholder="Category"
          className="p-2 rounded bg-[#121212] text-white border border-gray-600"
        />
        {/* Description */}
        <textarea
          value={taskDescription}
          onChange={(e) => setTaskDescription(e.target.value)}
          placeholder="Task Description"
          rows="4"
          className="p-2 rounded bg-[#121212] text-white border border-gray-600"
        />
        <button
          type="submit"
          className="w-full py-2 bg-green-500 text-white font-semibold rounded"
        >
          Create Task
        </button>
      </form>
    </div>
  );
};

export default CreateTask;

