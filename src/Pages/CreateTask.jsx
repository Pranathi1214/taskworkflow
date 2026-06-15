import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

const CreateTask = () => {

  const navigate = useNavigate();

  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "Pending",
    assigned_to: "",
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await API.post(
        "/tasks",
        task
      );

      alert(
        "Task Saved Successfully"
      );

      setTask({
        title: "",
        description: "",
        status: "Pending",
        assigned_to: "",
      });

    } catch (error) {
      console.error(error);
      alert("Error Saving Task");
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        position: "relative",
      }}
    >

      <span
        onClick={() =>
          navigate("/admin")
        }
        style={{
          position: "absolute",
          top: "20px",
          right: "30px",
          fontSize: "32px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        ←
      </span>

      <h1>Create Task</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={task.title}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Task Description"
          value={task.description}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="email"
          name="assigned_to"
          placeholder="Assign User Email"
          value={task.assigned_to}
          onChange={handleChange}
          required
        />

        <br /><br />

        <select
          name="status"
          value={task.status}
          onChange={handleChange}
        >
          <option value="Pending">
            Pending
          </option>

          <option value="In Progress">
            In Progress
          </option>

          <option value="Completed">
            Completed
          </option>
        </select>

        <br /><br />

        <button type="submit">
          Save Task
        </button>

      </form>
    </div>
  );
};

export default CreateTask;