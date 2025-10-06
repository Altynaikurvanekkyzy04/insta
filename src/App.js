import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Private from "./components/Private";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Direct from "./pages/Direct";
import Activity from "./pages/Activity";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Settings from "./pages/Settings";
import Create from "./pages/Create";

export default function App() {
  const isAuthed = !!localStorage.getItem("insta_demo_user");

  return (
    <Routes>
      <Route path="/" element={<Navigate to={isAuthed?"/home":"/login"} replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Private><Home /></Private>} />
      <Route path="/search" element={<Private><Search /></Private>} />
      <Route path="/direct" element={<Private><Direct /></Private>} />
      <Route path="/activity" element={<Private><Activity /></Private>} />
      <Route path="/profile" element={<Private><Profile /></Private>} />
      <Route path="/edit" element={<Private><EditProfile /></Private>} />
      <Route path="/settings" element={<Private><Settings /></Private>} />
      <Route path="/create" element={<Private><Create /></Private>} />
      <Route path="*" element={<Navigate to={isAuthed?"/home":"/login"} replace />} />
    </Routes>
  );
  
}



