import React, { useEffect, useState } from "react";
import { Check, X, Timer } from "lucide-react";

export default function Question({ question, choice, onChoose, isLast, timed, onNext }) {
  const [seconds, setSeconds] = useState(20);
  const timedOut = timed && seconds === 0;
  const locked = choice !== null || timedOut;
  const correct = choice === question.correct;

  useEffect(() => {
    if (!timed || locked) return;
    const tick = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(tick);
  }, [timed, locked, seconds]);

  function answerStyle(option) {
    if (!locked) return "";
    if (option === question.correct) return "right";
    if (option === choice) return "wrong";
    return "";
  }

  return (
    <>
      <div className="row topic">
        <span>{question.category}</span>
        {timed && (
          <span className={seconds <= 5 ? "time low" : "time"}>
            <Timer size={17} /> {seconds}s
          </span>
        )}
      </div>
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
        {timedOut && "Time’s up! "}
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
