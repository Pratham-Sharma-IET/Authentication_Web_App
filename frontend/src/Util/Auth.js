import { redirect } from "react-router-dom";

export function getToken() {
  const token = localStorage.getItem("token");
  return token;
}

export function loader() {
  return getToken();
}

export function checkAuthToken() {
  const token = getToken();
  if (!token) {
    return redirect("/auth?mode=login");
  }

  return null;
}
