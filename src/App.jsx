import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Preview from "./components/Preview";

const App = () => {
  const [suit, setSuit] = useState({
    color: "black",
    style: "formal"
  });

  return (
    <div className="flex h-screen">
      <Sidebar suit={suit} setSuit={setSuit} />
      <Preview suit={suit} />
    </div>
  );
};

export default App;