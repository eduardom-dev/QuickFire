import React, { useRef } from "react";
import { CircleHelp, Trophy, X } from "lucide-react";

export default function Header({ best }) {
  const rules = useRef(null);
  return (
    <header className="row">
      <div className="best">
        <Trophy size={19} className="highlight" />
        Best score <strong>{best === null ? "—" : best + "%"}</strong>
      </div>
      <button className="text-button" onClick={() => rules.current.showModal()}>
        <CircleHelp size={18} /> How to play
      </button>
      <dialog ref={rules} className="panel" aria-labelledby="rules-heading">
        <div className="row">
          <h2 id="rules-heading">How to play</h2>
          <button className="text-button" onClick={() => rules.current.close()} aria-label="Close rules">
            <X size={20} />
          </button>
        </div>
        <ol>
          <li>Pick a category, difficulty and round length. Turn on the timer for 20 seconds per question.</li>
          <li>Choose one answer. Each correct pick earns one point. Timeouts count as missed answers.</li>
          <li>Finish the round to check your answers and search your results.</li>
        </ol>
        <p>Best score tracks your highest live percentage in this browser. Practice uses five fixed questions and keeps your record unchanged.</p>
        <button className="primary" onClick={() => rules.current.close()}>Got it</button>
      </dialog>
    </header>
  );
}
