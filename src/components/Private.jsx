import React from "react";
import { Navigate } from "react-router-dom";

const LS_KEY = "insta_demo_user";
const getUser = () => {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || null; } catch { return null; }
};

export default function Private({ children }) {
  return getUser() ? children : <Navigate to="/login" replace />;
}
