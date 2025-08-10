import React from "react";
const AllTask = ({ tasks }) => {
  return (
    <div className="bg-[#1c1c1c] p-5 mt-5 rounded-lg">
      {/* Table header */}
      <div className="hidden sm:flex bg-blue-500 py-2 px-4 rounded-xl sm:justify-between mt-4">
        <h2 className="w-1/5 font-semibold">Employee Name</h2>
        <h3 className="w-1/5">New Task</h3>
        <h5 className="w-1/5">Active Task</h5>
        <h5 className="w-1/5">Completed</h5>
        <h5 className="w-1/5">Failed</h5>
      </div>

      {/* Task list */}
      <div className="h-[80%] overflow-auto">
        {tasks.map((e, idx) => (
          <div
            key={idx}
            className="border-4 border-pink-500 p-3 rounded-xl mt-4"
          >
            {/* Desktop */}
            <div className="hidden sm:flex justify-between">
              <h2 className="w-1/5 text-xl">{e.employeeName}</h2>
              <h3 className="w-1/5 text-xl text-blue-600">{e.newTask}</h3>
              <h5 className="w-1/5 text-xl text-yellow-400">{e.active}</h5>
              <h5 className="w-1/5 text-xl text-emerald-400">{e.completed}</h5>
              <h5 className="w-1/5 text-xl text-orange-500">{e.failed}</h5>
            </div>

            {/* Mobile */}
            <div className="sm:hidden flex flex-col gap-1">
              <div className="flex justify-between text-white">
                <span className="font-semibold">Employee Name:</span>
                <span>{e.employeeName}</span>
              </div>
              <div className="flex justify-between text-blue-600">
                <span className="font-semibold text-white">New Task:</span>
                <span>{e.newTask}</span>
              </div>
              <div className="flex justify-between text-yellow-400">
                <span className="font-semibold text-white">Active:</span>
                <span>{e.active}</span>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span className="font-semibold text-white">Completed:</span>
                <span>{e.completed}</span>
              </div>
              <div className="flex justify-between text-orange-500">
                <span className="font-semibold text-white">Failed:</span>
                <span>{e.failed}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTask;

