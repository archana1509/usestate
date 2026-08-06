import { useState } from "react";

function Task10() {
  const question = {
    question: "Capital of India?",
    options: ["Delhi", "Mumbai", "Chennai", "Hyderabad"],
    answer: "Delhi",
  };

  const [selected, setSelected] = useState("");

  function checkAnswer(option) {
    setSelected(option);
  }

  return (
    <div className="container">
      <div className="card">
        <h2>{question.question}</h2>

        {question.options.map((option, index) => (
          <div key={index}>
            <button onClick={() => checkAnswer(option)}>
              {option}
            </button>

            {selected === option && (
              <p>
                {option === question.answer ? "✔️ Correct" : "❌ Wrong"}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Task10;