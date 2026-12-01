import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

const TasksComponent = () => {
  const [tasks, setTasks] = useState([]);

  async function getTasks() {
    try {
      const response = await axios.get("http://localhost:20000/taskDetails");
      const tasks = response.data?.data;

      if (response.data?.success) {
        setTasks(tasks);
        toast.success("Tasks retrieved successfully");
      } else {
        toast.error("No tasks were returned");
      }
    } catch (e) {
      toast.error("Issue retrieving tasks");
      console.log("Failed to retrieve tasks:", e);
    }
  }

  async function deleteTask(id) {
    try {
      const response = await axios.delete(
        `http://localhost:20000/deleteTask/${id}`,
      );

      if (!response.data?.success) {
        toast.error("Error deleting task: " + response.data?.message);
        return;
      }

      setTasks((currentTasks) =>
        currentTasks.filter((task) => task._id !== id),
      );
      toast.success("Task deleted successfully: " + response.data.message);
    } catch (error) {
      
      toast.error("Failed to delete task: " + error.message);
      console.log("Failed to delete task:", error);
    }
  }
  if (tasks.length === 0) {
    return (
      <div>
        <button onClick={getTasks}>Get Tasks</button>
        <h1>No tasks available.</h1>
      </div>
    ); 
  }

  return (
    <div>
      <div>
        <button onClick={getTasks}>Get Tasks</button>
      </div>
      <div>
        {tasks.map((task) => (
          <div key={task._id}>
            <div>
            <h3>Title: {task.title}</h3>
            <p>Description: {task.description}</p>
            <p>Priority: {task.priority}</p>
            <p>Status: {task.status}</p>
            <p>Assigned To: {task.assgnedTo}</p>
            </div>
            <div>
              <button onClick={() => deleteTask(task._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TasksComponent;
  
