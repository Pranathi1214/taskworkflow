import React from "react";
import { useNavigate } from "react-router-dom";

function AssignTask() {

  const navigate = useNavigate();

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

      <h1>Assign Task</h1>

      <p>
        Assignment feature coming soon
      </p>

    </div>
  );
}

export default AssignTask;