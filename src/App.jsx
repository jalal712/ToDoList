import { useState } from "react";
import TaskForm from "./Components/TaskForm";
import TaskColumn from "./Components/TaskColumn";
import TaskCard from "./Components/TaskCard"; // New component for individual tasks

import Todo from "./images/direct-hit.png";
import check from "./images/check-mark-button.png";
import glow from "./images/glowing-star.png";

function App() {
  const [tasks, setTasks] = useState([]);

  // Function to add new task
  const addTask = (newTask) => {
    setTasks([...tasks, { ...newTask, id: Date.now() }]);
  };

  // Filter tasks by status
  const todoTasks = tasks.filter(task => task.status === "Todo");
  const doingTasks = tasks.filter(task => task.status === "Doing");
  const doneTasks = tasks.filter(task => task.status === "Done");

  return (
    <div className="min-h-screen bg-gray-50">
      <TaskForm addTask={addTask} />
      
      <main className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 lg:gap-16 p-4">
        <TaskColumn 
          name="To do" 
          icon={Todo} 
          tasks={todoTasks} 
          setTasks={setTasks}
        />
        <TaskColumn 
          name="Doing" 
          icon={glow} 
          tasks={doingTasks} 
          setTasks={setTasks}
        />
        <TaskColumn 
          name="Done" 
          icon={check} 
          tasks={doneTasks} 
          setTasks={setTasks}
        />
      </main>
    </div>
  );
}

export default App;