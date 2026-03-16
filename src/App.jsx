import { useState } from "react";
import Home from "./Home";
import Admin from "./Admin";
import Student from "./Student";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      {page === "home" && <Home setPage={setPage} />}
      {page === "admin" && <Admin setPage={setPage} />}
      {page === "student" && <Student setPage={setPage} />}
      
    </>
  );
}
