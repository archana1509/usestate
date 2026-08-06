import { useState } from "react";

function Task6() {
  const [darkMode, setDarkMode] = useState(false);

  function changeTheme() {
    setDarkMode(!darkMode);
  }

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#1c2431" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        minHeight: "100vh",
        textAlign: "center",
        paddingTop: "100px",
      }}
    >
      <h1>{darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}</h1>

      <button onClick={changeTheme}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}

export default Task6;