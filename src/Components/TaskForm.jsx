import React, { useState } from "react";
import Tags from "./Tags";

const TaskForm = ({ addTask }) => {
  const [taskData, setTaskData] = useState({
    task: "",
    status: "Todo",
    tags: []
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskData.task.trim()) return; // Prevent empty tasks
    
    addTask(taskData);
    
    // Reset form
    setTaskData({
      task: "",
      status: "Todo",
      tags: []
    });
  };

  const handleTagClick = (tag) => {
    setTaskData(prev => {
      // Toggle tag selection
      const newTags = prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag];
        
      return { ...prev, tags: newTags };
    });
  };

  return (
    <header className="w-full">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center justify-center my-10 mx-auto max-w-lg"
      >
        <input
          className="mb-4 w-full p-3 border rounded-lg shadow-sm"
          placeholder="Enter the task"
          name="task"
          value={taskData.task}
          onChange={handleChange}
          required
        />

        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {["Html", "JS", "React", "DSA"].map(tag => (
            <Tags 
              key={tag}
              name={tag} 
              isSelected={taskData.tags.includes(tag)}
              onClick={handleTagClick} 
            />
          ))}
        </div>

        <div className="flex items-center gap-4">
          <select
            className="cursor-pointer border-2 border-gray-300 rounded-md p-2 hover:border-blue-500 transition-all"
            name="status"
            value={taskData.status}
            onChange={handleChange}
          >
            <option value="Todo">Todo</option>
            <option value="Doing">Doing</option>
            <option value="Done">Done</option>
          </select>
          
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg px-4 py-2 transition-colors"
          >
            + Add Task
          </button>
        </div>
      </form>
    </header>
  );
};

export default TaskForm;