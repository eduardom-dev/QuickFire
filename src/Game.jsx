import React, { useState } from "react";
import Question from "./Question";
import Results from "./Results";

export default function Game({ questions, onExit }) {
  const [answers, setAnswers] = useState([]);
  const [choice, setChoice] = useState(null);
  const index = answers.length;
  const pastPoints = answers.filter((answer, i) => answer === questions[i].correct).length;
  const currentPoint = choice === questions[index]?.correct ? 1 : 0;
  const score = pastPoints + currentPoint;

  function recordAnswer() {
    setAnswers([...answers, choice]);
    setChoice(null);
  }

  if (index === questions.length) {
    return <Results score={score} questions={questions} answers={answers} onExit={onExit} />;
  }

  return (
    <section className="panel">
      <div className="row">
        <span className="label">Question {index + 1} of {questions.length}</span>
        <strong>Score {score}</strong>
      </div>
      <progress value={index + 1} max={questions.length} aria-label="Question progress" />
      <Question
        key={index}
        question={questions[index]}
        choice={choice}
        onChoose={setChoice}
        isLast={index === questions.length - 1}
        onNext={recordAnswer}
      />
      <button className="text-button quit" onClick={onExit}>Quit round</button>
    </section>
  );
}
