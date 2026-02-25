import React, { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const name = "Alex";
  const age = 20;
  const isStudent = true;
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  const [message, setMessage] = useState("Click the button to see my enthusiasm!");
  const [headingColor, setHeadingColor] = useState("");

  // Generate list using for loop
  const hobbyListForLoop = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbyListForLoop.push(<li key={i}>{favoriteHobbies[i]}</li>);
  }

  // Function to update enthusiasm
  const showEnthusiasm = () => {
    setMessage("Hello from React! I love my hobbies!");
    setHeadingColor("lightblue");
    document.getElementById("enthusiasmMessage").innerText =
      "Hello from React! I love my hobbies!";
  };

  return (
    <div className="container mt-4">
      <h1 style={{ backgroundColor: headingColor }}>My React Component</h1>

      {/* Bootstrap Card for Personal Info */}
      <div className="card mb-3">
        <div className="card-body">
          <h5 className="card-title">Personal Information</h5>
          <p className="card-text">Name: {name}</p>
          <p className="card-text">Age: {age}</p>
          <p className="card-text">Student: {isStudent.toString()}</p>
        </div>
      </div>

      {/* Hobbies List using for loop */}
      <h4>Hobbies (for loop)</h4>
      <ul>{hobbyListForLoop}</ul>

      {/* Hobbies List using map() */}
      <h4>Hobbies (map)</h4>
      <ul>
        {favoriteHobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>

      {/* Enthusiasm Button */}
      <button className="btn btn-primary" onClick={showEnthusiasm}>
        Show Enthusiasm
      </button>

      {/* Enthusiasm Message */}
      <p id="enthusiasmMessage" className="mt-3">
        {message}
      </p>
    </div>
  );
}

export default App;