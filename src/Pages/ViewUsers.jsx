import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import api from "../api";

function ViewUsers() {

  const navigate =
    useNavigate();

  const [users,
    setUsers] =
    useState([]);

  const loadUsers =
  async () => {

    try {

      const res =
      await api.get(
        "/users/all"
      );

      setUsers(
        res.data
      );

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div
      className="page"
      style={{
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

      <h1>Users</h1>

      {
        users.map(
          (user, index) => (
            <div key={index}>
              <h3>
                {user.email}
              </h3>

              <p>
                {user.role}
              </p>
            </div>
          )
        )
      }

    </div>
  );
}

export default ViewUsers;