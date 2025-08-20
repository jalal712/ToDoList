import React from 'react';

function TaskColumn({ name, icon, tasks, setTasks }) {
  // Function to handle task deletion
  const handleDelete = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  return (
    <section className="w-full md:w-72 bg-white rounded-lg shadow-md p-4">
      <div className="flex items-center gap-2 mb-4">
        <img src={icon} alt={name} className="w-6 h-6" />
        <h2 className="font-bold text-lg">{name}</h2>
        <span className="bg-gray-200 rounded-full px-2 py-1 text-sm">
          {tasks.length}
        </span>
      </div>
      
      <div className="space-y-3">
        {tasks.map(task => (
          <div 
            key={task.id}
            className="border rounded-lg p-3 hover:shadow-md transition-shadow"
          >
            <p className="mb-2">{task.task}</p>
            
            <div className="flex justify-between items-center">
              <div className="flex flex-wrap gap-1">
                {task.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <button 
                onClick={() => handleDelete(task.id)}
                className="text-red-500 hover:text-red-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        ))}
        
        {tasks.length === 0 && (
          <p className="text-gray-500 text-center py-4">No tasks yet</p>
        )}
      </div>
    </section>
  );
}

export default TaskColumn;