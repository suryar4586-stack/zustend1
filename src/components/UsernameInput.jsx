import React from "react";
import useUserStore from "../store/useUserStore";
import "./UsernameInput.css";

function UsernameInput() {
  const { username, setUsername } = useUserStore();

  return (
    <div className="username-input">
      <h2>Enter Your Username</h2>
      <input
        type="text"
        placeholder="Type your name..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
    </div>
  );
}

export default UsernameInput;
