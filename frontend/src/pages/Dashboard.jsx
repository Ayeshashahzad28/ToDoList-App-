import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getTasks, addTask, updateTask, deleteTask } from "../api";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";
import "../style.css";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const navigate = useNavigate();
  const totalTasks = tasks.length;
const completedTasks = tasks.filter(t => t.completed).length;
const pendingTasks = totalTasks - completedTasks;

const efficiency = totalTasks === 0
  ? 0
  : Math.round((completedTasks / totalTasks) * 100);
  // const token = localStorage.getItem("token");

  useEffect(() => {
  const userId = localStorage.getItem("userId");
    if (!userId) {
      navigate("/login");
    } else {
      fetchTasks();
    }
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      console.log(err);
      setTasks([]);
    }
  };

  const handleAdd = async (task) => {
    await addTask(task);
    fetchTasks();
  };

  const handleUpdate = async (id, updatedTask) => {
    await updateTask(id, updatedTask);
    setEditingTask(null);
    fetchTasks();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this task?")) {
      await deleteTask(id);
      fetchTasks();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <>
    <Navbar onLogout={handleLogout} />
    
    <div className="dashboard-container">
      <div className="header">
        <h2>What's on Today?</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <TaskForm
      totalTasks={totalTasks}
      completedTasks={completedTasks}
      pendingTasks={pendingTasks}
      efficiency={efficiency}
        onSubmit={(task) => {
          if (editingTask) {
            handleUpdate(editingTask._id || editingTask.id, task);
          } else {
            handleAdd(task);
          }
        }}
        editingTask={editingTask}
        onCancelEdit={() => setEditingTask(null)}
      />

      <TaskList
        tasks={tasks}
        onEdit={setEditingTask}
        onDelete={handleDelete}
        onToggle={async (id) => {
          const getId = (task) => task._id || task.id;
          const task = tasks.find((t) => getId(t) === id);
          if (!task) return;
          await handleUpdate(id, { ...task,
            completed: !task.completed 
          });
        }}
        filter="all"
      />

      <p>
        Completed: {completedCount} / {tasks.length}
      </p>
    </div>

    <Footer />

     </>
  );
};

export default Dashboard;
