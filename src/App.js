import { useState } from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Story from "./components/Story";
import "./App.css";

function App() {
  const [page, setPage] = useState("signup");
  const [currentUser, setCurrentUser] = useState(null);
  return (
    <>
      {page === "signup" && <Signup setPage={setPage} setCurrentUser={setCurrentUser} />}
      {page === "login" && <Login setPage={setPage} setCurrentUser={setCurrentUser} />}
      {page === "story" && <Story currentUser={currentUser} setPage={setPage} />}
    </>
  );
}

export default App;
