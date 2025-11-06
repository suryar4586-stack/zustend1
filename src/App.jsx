import React from "react";
import UsernameInput from "./components/UsernameInput";
import UsernameDisplay from "./components/UsernameDisplay";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <div className="content-box">
        <UsernameInput />
        <UsernameDisplay />
      </div>
    </div>
  );
}

export default App;
