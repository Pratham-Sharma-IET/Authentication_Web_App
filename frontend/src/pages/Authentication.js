import { json, redirect } from "react-router-dom";
import AuthForm from "../components/AuthForm";

function AuthenticationPage() {
  return <AuthForm />;
}

export default AuthenticationPage;

export async function action({ request }) {
  const searchParams = new URL(request.url).searchParams;
  const mode = searchParams.get("mode");
  const data = await request.formData();

  const authData = {
    email: data.get("email"),
    password: data.get("password"),
  };

  if (mode !== "login" && mode !== "signup") {
    console.log("chud gya hai");
    throw json({ message: "Un supported URL" }, { status: 422 });
  }

  let url;

  if (mode === "login") {
    url = "http://localhost:8080/login";
  } else {
    url = "http://localhost:8080/signup";
  }

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(authData),
  });

  if (response.status === 422 || response.status === 401) {
    return response;
  }

  if (!response.ok) {
    throw new Error("Could not authenticate user.");
  }

  const resData = await response.json();
  localStorage.setItem("token", resData.token);

  return redirect("/");
}
