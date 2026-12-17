import React from "react";
import { Check, X } from "lucide-react";

export default function Question({ question, choice, onChoose, isLast, onNext }) {
  const locked = choice !== null;
  const correct = choice === question.correct;

  function answerStyle(option) {
    if (!locked) return "";
    if (option === question.correct) return "right";
    if (option === choice) return "wrong";
    return "";
  }

  return (
    <>
      <p className="topic">{question.category}</p>
      <h2>{question.prompt}</h2>
      <div className="options">
        {question.options.map((option, i) => (
          <button className={answerStyle(option)} key={option}
            onClick={() => onChoose(option)} disabled={locked}>
            <span className="letter">{"ABCD"[i]}</span>
            {option}
            {locked && option === question.correct && <Check />}
            {locked && option === choice && !correct && <X />}
          </button>
        ))}
      </div>
      <p className="feedback" role="status">
        {locked && (correct ? "Correct! +1 point" : "The answer was " + question.correct + ".")}
      </p>
      {locked && (
        <button className="primary" onClick={onNext}>
          {isLast ? "See results" : "Next question"}
        </button>
      )}
    </>
  );
}
