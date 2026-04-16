import Home1 from "./Home1";
import { Outlet } from "react-router-dom";
import { useState } from "react";

function App() {

  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Home1 searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <Outlet context={{ searchTerm }} />
    </>
  );
}

export default App;
