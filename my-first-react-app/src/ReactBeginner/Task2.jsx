function StudentCard({ name, mark }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <h3>Mark : {mark}</h3>

      {mark >= 35 ? (
        <h3 style={{ color: "green" }}>PASS</h3>
      ) : (
        <h3 style={{ color: "red" }}>FAIL</h3>
      )}
    </div>
  );
}

function Task2() {
  return (
    <div className="container">
      <StudentCard name="Aruna" mark={82} />
      <StudentCard name="Arun" mark={28} />
      <StudentCard name="Archana" mark={91} />
      <StudentCard name="Ajeeth" mark={44} />
      <StudentCard name="Honey" mark={20} />
    </div>
  );
}

export default Task2;