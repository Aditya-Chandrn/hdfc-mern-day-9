import { useEffect, useState } from "react";
import "./App.css";
import Login from "@/pages/Login";
import Home from "@/pages/Home";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) setIsLoggedIn(true);
  }, []);

  if (!isLoggedIn) return <Login setIsLoggedIn={setIsLoggedIn} />;

  return <Home setIsLoggedIn={setIsLoggedIn} />;
}

export default App;
