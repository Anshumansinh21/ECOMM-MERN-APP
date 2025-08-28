// src/Components/AdminPrivateRoute.jsx
import { Navigate } from "react-router-dom";

export default function AdminPrivateRoute({ children }) {
  const admin = JSON.parse(localStorage.getItem("admin")); // check admin login

  if (!admin) {
    return <Navigate to="/admin/login" replace />; // redirect if not logged in
  }

  return children; // render the protected component
}
