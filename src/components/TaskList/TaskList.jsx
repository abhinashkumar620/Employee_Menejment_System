import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
  return (
  <>
   <div id='tasklist' className='w-full mt-10 overflow-x-auto flex flex-col gap-4 p-4 sm:flex-row sm:overflow-x-auto sm:items-center sm:justify-start sm:gap-4 sm:flex-nowrap sm:h-[300px]'>
    {/* <AcceptTask/>
   <NewTask/>
     <CompleteTask/>
     <FailedTask/> */}
     {data.tasks.map((e,idx)=>{
   

    if(e.active){

      return  <AcceptTask key={idx} data={data}/>
    }
    if(e.newTask){
      return <NewTask key={idx} data={data}/>
    }
    if(e. completed){
      return <CompleteTask key={idx} data={data}/>
    }
    if(e.failed){
      return <FailedTask key={idx} data={data}/>
    }
     })}
   
    
  </div> 



  </>
  )
}

export default TaskList
