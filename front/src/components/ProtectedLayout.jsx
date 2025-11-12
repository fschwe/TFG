import { Link, Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export const ProtectedLayout = () => {
  const { user } = useAuth();
  const userPermissions =
    JSON.parse(localStorage.getItem("user_permissions")) !== undefined
      ? JSON.parse(localStorage.getItem("user_permissions"))
      : null;
  const access_token =
    JSON.parse(localStorage.getItem("access_token")) !== undefined
      ? JSON.parse(localStorage.getItem("access_token"))
      : null;
  if (!user || !access_token || !userPermissions) {
    localStorage.clear();
    return <Navigate to="/" />;
  }

  return (
    <>
      <Outlet />
    </>
  );
};
