import { useState, useEffect, useRef } from 'react';

import '../assets/style/taskApp.css';

import ToDo from "./toDo.component.jsx";
import taskData from "../data/tasksData.js";
import AddTask from "./addTask.component.jsx";
import Done from './done.component.jsx';

const TaskApp = () => {
  
  const [todoList, setTodoList] = useState([]); 
  const [doneList, setDoneList] = useState([]); 
  



  useEffect(() => {
    const tasksWithPriority = taskData.map(task => ({
      ...task,
      priority: task.priority ?? 1 
    }));
    setTodoList(tasksWithPriority);
  }, []);

  const handleMarkDone = (taskId) => {
    const taskToMove = todoList.find((task) => task.id === taskId);
    const remainingTasks = todoList.filter((task) => task.id !== taskId);

    setTodoList(remainingTasks);
    setDoneList((prevDoneList) => [...prevDoneList, taskToMove]);
  };
  const handlePriorityChange = (taskId, newPriority) => {
    const updatedTasks = todoList.map((task) => {
      if (task.id === taskId) {
        return { ...task, priority: newPriority };  // Mettre à jour la priorité
      }
      return task;
    });

    // Trier les tâches par priorité après modification
    updatedTasks.sort((a, b) => b.priority - a.priority);
    setTodoList(updatedTasks);
  };
  const handleAddTask = (newTask) => {
    setTodoList(prev => [...prev, newTask]);
  };
  

  return (
    <div className="taskApp"> 
      <AddTask handleAddTask={handleAddTask} cptTask={todoList.length + doneList.length} />
      <ToDo tasks={todoList} handleMarkDone={handleMarkDone}  handlePriorityChange={handlePriorityChange}/> 
     
      <Done doneList={doneList }/>
    </div>
  );

}; 
  export default TaskApp;
  