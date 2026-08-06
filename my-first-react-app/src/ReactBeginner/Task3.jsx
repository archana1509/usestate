import { useState } from "react";

function Post({ title, description }) {
  const [likes, setLikes] = useState(0);

  function likePost() {
    setLikes(likes + 1);
  }

  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{description}</p>

      <h3>Likes : {likes}</h3>

      <button onClick={likePost}>❤️ Like</button>
    </div>
  );
}

function Task3() {
  return (
    <div className="container">
      <Post
        title="React Basics"
        description="Learning components and props."
      />

      <Post
        title="Why useState?"
        description="State stores changing values."
      />

      <Post
        title="JSX"
        description="JSX is HTML inside JavaScript."
      />

      <Post
        title="React Components"
        description="Components make code reusable."
      />
    </div>
  );
}

export default Task3;