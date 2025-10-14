import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  const location = useLocation();
  if (!token) {
    // 跳转到登录页，并带上原始目标地址（便于登录后重定向回来）
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <>{children}</>;
};

export default RequireAuth;
