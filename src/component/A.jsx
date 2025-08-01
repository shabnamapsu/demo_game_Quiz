import React, { useState } from "react";
import Data from "./Data.js";

function A() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const questions = Data.slice(0, 25); 
const question = questions[index];


  const handleOptionClick = (option) => {
    setSelected(option);
  };

  const handleSubmit = () => {
    if (selected === question.answer) {
      setScore(score + 1);
    }
    setShowAnswer(true);
  };

  const handleNext = () => {
    setSelected(null);
    setShowAnswer(false);
    setIndex(index + 1);
  };

  return (
    <div className="text-center p-3" style={{ height: "100vh" }}>
      <h1
        className="text-center p-3"
        style={{
          height: "5rem",
          backgroundColor: "#03315fff",
          borderRadius: "4rem",
          color: "#f8f9fa",
        }}
      >
        JavaScript Quiz App
      </h1>

      <div
        className="bg-dark-subtle text-center p-3"
        style={{
          height: "35rem",
          backgroundColor: "#f8f9fa",
          borderRadius: "4rem",
        }}
      >
        <h2
          className="border border-dark mb-4"
          style={{
            height: "3rem",
            backgroundColor: "#f8f9fa",
            borderRadius: "4rem",
          }}
        >
          {index + 1}. {question.question}
        </h2>

        <div
          className="mb-4 p-4"
          style={{
            backgroundColor: "#394b5cff",
            height: "20rem",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: "4rem",
          }}
        >
          {question.options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleOptionClick(option)}
              disabled={showAnswer}
              className="m-4"
              style={{
                height: "4.5rem",
                width: "18rem",
                fontSize: "1.5rem",
                color: "white",
                borderRadius: "3rem",
                backgroundColor:
                  showAnswer && option === question.answer
                    ? "#198754" // green for correct
                    : selected === option
                    ? "#05357ede" // blue for selected
                    : "#2a4d81de" , // default gray
                    }}
            >
              {option}
            </button>
          ))}
        </div>

        {!showAnswer ? (
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            style={{
              height: "4rem",
              width: "75%",
              fontSize: "1.5rem",
              color: "white",
              borderRadius: "3rem",
              backgroundColor: "#03315fff",
            }}
          >
            Next
          </button>
        ) : index + 1 < Data.length ? (
          <button
            onClick={handleNext}
            style={{
              height: "4rem",
              width: "75%",
              fontSize: "1.5rem",
              color: "white",
              borderRadius: "3rem",
              backgroundColor: "#20c997",
            }}
          >
            NextQuestion
          </button>
        ) : (
          <h3 className="text-success mt-4">
           Quiz finished! Your score is {score} out of {Data.length}
          </h3>
        )}
      </div>
    </div>
  );
}

export default A;
