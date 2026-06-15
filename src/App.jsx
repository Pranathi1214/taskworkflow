import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import AdminDashboard from "./Pages/AdminDashboard";
import UserDashboard from "./Pages/UserDashboard";
import CreateTask from "./Pages/CreateTask";
import AssignTask from "./Pages/AssignTask";
import ViewUsers from "./Pages/ViewUsers";
import ViewTasks from "./Pages/ViewTasks";
import MyTasks from "./Pages/MyTasks";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        {/* User Dashboard */}
        <Route
          path="/user"
          element={<UserDashboard />}
        />

        {/* Admin Features */}
        <Route
          path="/create-task"
          element={<CreateTask />}
        />

        <Route
          path="/assign-task"
          element={<AssignTask />}
        />

        <Route
          path="/view-users"
          element={<ViewUsers />}
        />

        <Route
          path="/view-tasks"
          element={<ViewTasks />}
        />

        {/* User */}
        <Route
          path="/my-tasks"
          element={<MyTasks />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;