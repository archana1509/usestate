import { useState } from "react";

function Task9() {
  const [teamA, setTeamA] = useState(0);
  const [teamB, setTeamB] = useState(0);

  let winner = "Draw";

  if (teamA > teamB) {
    winner = "Team A";
  } else if (teamB > teamA) {
    winner = "Team B";
  }

  return (
    <div className="container">

      <div className="card">
        <h2>Team A</h2>
        <h3>Score : {teamA}</h3>

        <button onClick={() => setTeamA(teamA + 1)}>+1</button>
        <button onClick={() => setTeamA(teamA + 2)}>+2</button>
        <button onClick={() => setTeamA(0)}>Reset</button>
      </div>

      <div className="card">
        <h2>Team B</h2>
        <h3>Score : {teamB}</h3>

        <button onClick={() => setTeamB(teamB + 1)}>+1</button>
        <button onClick={() => setTeamB(teamB + 2)}>+2</button>
        <button onClick={() => setTeamB(0)}>Reset</button>
      </div>

      <div className="card">
        <h2>🏆 Winner</h2>
        <h3>{winner}</h3>
      </div>

    </div>
  );
}

export default Task9;