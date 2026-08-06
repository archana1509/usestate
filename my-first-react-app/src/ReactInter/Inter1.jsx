import { useEffect, useState } from "react";

function Inter1() {
  const [user, setUser] = useState(null);

  function getUser() {
    fetch("https://randomuser.me/api/")
      .then((res) => res.json())
      .then((data) => {
        setUser(data.results[0]);
      });
  }

  useEffect(() => {
    getUser();
  }, []);

  return (
    <div className="container">
      <div className="card">

        {user ? (
          <>
            <img
              src={user.picture.large}
              alt="Profile"
              width="120"
            />

            <h2>
              {user.name.first} {user.name.last}
            </h2>

            <p>Email : {user.email}</p>

            <p>Phone : {user.phone}</p>

            <p>Country : {user.location.country}</p>

            <button onClick={getUser}>Next User</button>

            <button onClick={() => setUser(null)}>
              Delete
            </button>
          </>
        ) : (
          <>
            <h2>No User Selected</h2>

            <button onClick={getUser}>
              Next User
            </button>
          </>
        )}

      </div>
    </div>
  );
}

export default Inter1;