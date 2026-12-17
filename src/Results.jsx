import React from "react";
import { Trophy } from "lucide-react";

export default function Results({ score, questions, onExit }) {
  return (
    <section className="panel center">
      <Trophy className="highlight" size={42} />
      <p className="label">Round complete</p>
      <h2 className="total">{score} / {questions.length}</h2>
      <button className="primary" onClick={onExit}>Play again</button>
    </section>
  );
}
