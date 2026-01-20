import { useState } from "react";
import { googleLogin } from "./GoogleAuth";

function Signup({ setPage, setCurrentUser }) {
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const signup = () => {
    if (!form.fname || !form.lname || !form.email || !form.mobile || !form.password || !form.confirmPassword) {
      return alert("All fields are required");
    }
    if (form.password !== form.confirmPassword) {
      return alert("Passwords do not match");
    }

    localStorage.setItem(form.email, JSON.stringify(form));
    localStorage.setItem(form.mobile, JSON.stringify(form));

    alert("Signup successful!");
    setPage("login");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#fafafa",
      }}
    >
      <div
        className="box"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          width: "320px",
          padding: "20px",
          borderRadius: "8px",
          background: "white",
          boxShadow: "0 0 10px #ccc",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Signup</h2>

        <input
          name="fname"
          placeholder="First Name"
          value={form.fname}
          onChange={handleChange}
        />

        <input
          name="lname"
          placeholder="Last Name"
          value={form.lname}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="mobile"
          placeholder="Mobile"
          value={form.mobile}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
        />

        <button onClick={signup} style={{ marginTop: "10px" }}>
          Signup
        </button>

        <button
          className="google-btn"
          onClick={() => googleLogin(setCurrentUser, setPage)}
        >
          Continue with Google
        </button>

        <p
          className="link"
          onClick={() => setPage("login")}
          style={{ textAlign: "center", marginTop: "10px" }}
        >
          Already have an account?
        </p>
      </div>
    </div>
  );
}

export default Signup;
