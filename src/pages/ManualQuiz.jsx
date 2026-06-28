import { useState } from "react";
import questions from "../data/questions";

function ManualQuiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});

  const question = questions[current];

  const handleChange = (value) => {
    setAnswers({
      ...answers,
      [question.id]: value,
    });
  };

  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      console.log("All Answers:", answers);
      alert("Quiz Completed!");
    }
  };

  const previousQuestion = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  return (
    <div style={styles.container}>

      <h2>
        Question {current + 1} / {questions.length}
      </h2>

      <progress
        value={current + 1}
        max={questions.length}
        style={styles.progress}
      />

      <h3>{question.question}</h3>

      {/* SELECT */}
      {question.type === "select" && (
        <select
          value={answers[question.id] || ""}
          onChange={(e) => handleChange(e.target.value)}
        >
          <option value="">Select</option>

          {question.options.map((option) => (
            <option key={option}>
              {option}
            </option>
          ))}
        </select>
      )}

      {/* NUMBER */}
      {question.type === "number" && (
        <>
          <input
            type="number"
            placeholder="Enter weight"
            value={answers[question.id] || ""}
            onChange={(e) => handleChange(e.target.value)}
          />

          <button onClick={() => handleChange("Skipped")}>
            Skip
          </button>
        </>
      )}

      {/* RADIO */}
      {question.type === "radio" &&
        question.options.map((option) => (
          <div key={option}>
            <label>
              <input
                type="radio"
                name="radio"
                checked={answers[question.id] === option}
                onChange={() => handleChange(option)}
              />

              {option}
            </label>
          </div>
        ))}

      {/* MULTI SELECT */}
      {question.type === "multiselect" &&
        question.options.map((option) => (
          <div key={option}>
            <label>
              <input
                type="checkbox"
                checked={
                  answers[question.id]?.includes(option) || false
                }
                onChange={(e) => {
                  const selected =
                    answers[question.id] || [];

                  if (e.target.checked) {
                    handleChange([...selected, option]);
                  } else {
                    handleChange(
                      selected.filter(
                        (item) => item !== option
                      )
                    );
                  }
                }}
              />

              {option}
            </label>
          </div>
        ))}

      {/* TEXT */}
      {question.type === "text" && (
        <input
          type="text"
          placeholder="Enter size"
          value={answers[question.id] || ""}
          onChange={(e) => handleChange(e.target.value)}
        />
      )}

      <div style={styles.buttons}>
        <button
          onClick={previousQuestion}
          disabled={current === 0}
        >
          Back
        </button>

        <button onClick={nextQuestion}>
          {current === questions.length - 1
            ? "Finish"
            : "Next"}
        </button>
      </div>

    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  progress: {
    width: "100%",
  },

  buttons: {
    display: "flex",
    justifyContent: "space-between",
  },
};

export default ManualQuiz;