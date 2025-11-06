import React from "react";
import useUserStore from "../store/useUserStore";
import "./UsernameDisplay.css";

function UsernameDisplay() {
  const { username } = useUserStore();

  return (
    <div className="username-display">
      <h3>Hello, {username ? username : "Guest"} 👋</h3>
    </div>
  );
}

export default UsernameDisplay;
