import React from 'react'
import Tags from './Tags'
import del from "../images/delete.png";
const TaskCard = () => {
  return (
     <div className='flex flex-col items-center justify-center bg-gray-100 p-4 rounded-lg shadow-md mb-4'>
        
        <p> this is sample card </p>
        <div className='flex flex-row items-center justify-center gap-2 mt-2'> 
            <Tags name="Html" />
            <Tags name="Js" />
        </div>
        <img src={del} alt='delete' className='w-4 ml-40 hover:bg-red-600 cursor-pointer hover:rounded-2xl '/>
    </div>
  )
}

export default TaskCard