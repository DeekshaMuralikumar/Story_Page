import { useState } from "react";
import { googleLogin } from "./GoogleAuth";

function Login({ setPage, setCurrentUser }) {
  const [input, setInput] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    const user = localStorage.getItem(input);
    if (!user) return alert("User not found");

    const parsed = JSON.parse(user);
    if (parsed.password !== password) return alert("Wrong password");

    setCurrentUser(parsed);
    setPage("story");
  };

  return (
    <div className="box">
      <h2>Login</h2>
      <input placeholder="Email or Mobile" onChange={(e) => setInput(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

      <button onClick={login}>Login</button>

      <button className="google-btn"
        onClick={() => googleLogin(setCurrentUser, setPage)}>
        Continue with Google
      </button>

      <p className="link" onClick={() => setPage("signup")}>
        Create account
      </p>
    </div>
  );
}

export default Login;
