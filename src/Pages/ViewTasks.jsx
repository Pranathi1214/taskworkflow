import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import API from "../api";

const ViewTasks = () => {

  const navigate =
  useNavigate();

  const [tasks,
  setTasks] =
  useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks =
  async () => {

    try {

      const response =
      await API.get(
        "/tasks"
      );

      setTasks(
        response.data
      );

    } catch (error) {

      console.log(error);
    }
  };

  // ----------------
  // UPDATE TASK
  // ----------------
  const updateStatus =
  async (
    taskId,
    newStatus
  ) => {

    try {

      await API.put(
        `/tasks/${taskId}`,
        {
          status:
          newStatus
        }
      );

      alert(
        "Task Updated"
      );

      fetchTasks();

    } catch (error) {

      console.log(error);
    }
  };

  // ----------------
  // DELETE TASK
  // ----------------
  const deleteTask =
  async (taskId) => {

    try {

      await API.delete(
        `/tasks/${taskId}`
      );

      alert(
        "Task Deleted"
      );

      fetchTasks();

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div
      style={{
        padding: "40px",
        position: "relative"
      }}
    >

      {/* Back Arrow */}
      <button
        onClick={() =>
          navigate("/admin")
        }
        style={{
          position:
          "absolute",
          top: "20px",
          right: "20px",
          border: "none",
          background:
          "transparent",
          fontSize: "28px",
          cursor: "pointer"
        }}
      >
        ←
      </button>

      <h1>
        All Tasks
      </h1>

      {
        tasks.length === 0
        ? (
          <p>
            No Tasks Found
          </p>
        )
        : (
          tasks.map(
            (task) => (

            <div
              key={task.id}
              style={{
                border:
                "1px solid gray",
                borderRadius:
                "10px",
                padding:
                "20px",
                marginBottom:
                "20px",
              }}
            >

              <h3>
                {task.title}
              </h3>

              <p>
                {
                  task.description
                }
              </p>

              <p>
                Assigned To:
                {" "}
                {
                  task.assigned_to
                }
              </p>

              <p>
                Status:
                {" "}
                {
                  task.status
                }
              </p>

              {/* Update Status */}
              <select
                value={
                  task.status
                }
                onChange={
                  (e) =>
                  updateStatus(
                    task.id,
                    e.target
                    .value
                  )
                }
                style={{
                  padding:
                  "8px",
                  marginTop:
                  "10px",
                  marginRight:
                  "10px"
                }}
              >
                <option
                  value="Pending"
                >
                  Pending
                </option>

                <option
                  value="In Progress"
                >
                  In Progress
                </option>

                <option
                  value="Completed"
                >
                  Completed
                </option>
              </select>

              {/* Delete */}
              <button
                onClick={() =>
                  deleteTask(
                    task.id
                  )
                }
                style={{
                  padding:
                  "8px 15px",
                  cursor:
                  "pointer"
                }}
              >
                Delete
              </button>

            </div>
          ))
        )
      }

    </div>
  );
};

export default ViewTasks;