
import React from 'react';
const AcceptTask = ({ data }) => {
  const activeTasks = data.tasks.filter(task => task.active);

  return (
    <>
      {activeTasks.map((task, index) => (
        <div key={index} className="w-full sm:w-[300px] h-auto p-5 bg-blue-500 rounded-xl flex-shrink-0 text-white">
          <div className="flex justify-between items-center">
            <h3 className="bg-yellow-800 px-4 py-1 rounded-lg text-sm">{task.category}</h3>
            <h4 className="text-sm">{task.date}</h4>
          </div>
          <h3 className="mt-4 text-lg font-semibold">{task.title}</h3>
          <p className="mt-3 text-sm">{task.description}</p>

          <div className="flex justify-between mt-4 gap-2">
            <button className="bg-yellow-500 hover:bg-yellow-600 py-1 px-2 rounded text-sm">Mark as Completed</button>
            <button className="bg-red-500 hover:bg-red-600 py-1 px-2 rounded text-sm">Mark as Failed</button>
          </div>
        </div>
      ))}
    </>
  );
};

export default AcceptTask;
