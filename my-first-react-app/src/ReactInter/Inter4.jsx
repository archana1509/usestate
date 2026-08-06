import { useEffect, useState } from "react";

function Inter4() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
      });
  }, []);

  function deleteUser(id) {
    const newUsers = users.filter((user) => user.id !== id);
    setUsers(newUsers);
  }

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <div>
        <input
          type="text"
          placeholder="Search User..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredUsers.map((user) => (
          <div className="card" key={user.id}>
            <h2>{user.name}</h2>

            <p>{user.email}</p>

            <p>{user.company.name}</p>

            <button onClick={() => deleteUser(user.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Inter4;