import { useState } from "react";

function Task8() {
  const users = [
    { name: "Aruna", city: "Cuddalore" },
    { name: "Arun", city: "Thanjavur" },
    { name: "Archana", city: "Bangalore" },
  ];

  const [index, setIndex] = useState(0);

  function nextUser() {
    if (index < users.length - 1) {
      setIndex(index + 1);
    }
  }

  function previousUser() {
    if (index > 0) {
      setIndex(index - 1);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>{users[index].name}</h2>

        <h3>City : {users[index].city}</h3>

        <p>
          User {index + 1} of {users.length}
        </p>

        <button onClick={previousUser}>⬅️ Previous</button>

        <button onClick={nextUser}>Next ➡️</button>
      </div>
    </div>
  );
}

export default Task8;