import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import API from "../api";

const MyTasks = () => {

  const navigate =
    useNavigate();

  const [tasks,
    setTasks] =
    useState([]);

  const email =
    localStorage.getItem(
      "email"
    );

  const token =
    localStorage.getItem(
      "token"
    );

  useEffect(() => {

    if (
      email &&
      token
    ) {
      fetchTasks();
    }

  }, []);

  const fetchTasks =
  async () => {

    try {

      const response =
      await API.get(
        `/tasks/user/${email}`,
        {
          params: {
            token
          }
        }
      );

      setTasks(
        response.data
      );

    } catch (error) {

      console.error(
        error
      );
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
          navigate("/user")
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

      <h1>
        My Tasks
      </h1>

      {
        tasks.length === 0 ? (
          <p>
            No tasks assigned
          </p>
        ) : (
          tasks.map(
            (task) => (
              <div
                key={task.id}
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
                  Status:
                  {
                    task.status
                  }
                </p>
              </div>
            )
          )
        )
      }

    </div>
  );
};

export default MyTasks;