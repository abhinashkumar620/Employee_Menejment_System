import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
   <>
   <div className='flex flex-wrap justify-between gap-4 mt-7'>

  <div className='rounded-xl w-full sm:w-[48%] lg:w-[23%] p-3 bg-red-400'>
    <h2 className='text-xl sm:text-2xl font-semibold'>{data.taskStats.newTask}</h2>
    <h3 className='text-sm sm:text-base font-medium'>New Task</h3>
  </div>

  <div className='rounded-xl w-full sm:w-[48%] lg:w-[23%] p-3 bg-blue-500'>
    <h2 className='text-xl sm:text-2xl font-semibold'>{data.taskStats.completed}</h2>
    <h3 className='text-sm sm:text-base font-medium'>completed Task</h3>
  </div>

  <div className='rounded-xl w-full sm:w-[48%] lg:w-[23%] p-3 bg-green-400'>
    <h2 className='text-xl sm:text-2xl font-semibold'>{data.taskStats.active}</h2>
    <h3 className='text-sm sm:text-base font-medium'>active Task</h3>
  </div>

  <div className='rounded-xl w-full sm:w-[48%] lg:w-[23%] p-3 bg-yellow-400'>
    <h2 className='text-xl sm:text-2xl font-semibold'>{data.taskStats.failed}</h2>
    <h3 className='text-sm sm:text-base font-medium'>failed Task</h3>
  </div>

</div>


   </>
  )
}

export default TaskListNumbers
