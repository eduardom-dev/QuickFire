import React, { useState } from "react";
import { Zap } from "lucide-react";
import Logo from "./Logo";
import Game from "./Game";
import { practice } from "./practice";

export default function App() {
  const [playing, setPlaying] = useState(false);
  return (
    <main>
      <Logo small={playing} />
      {playing ? (
        <Game questions={practice} onExit={() => setPlaying(false)} />
      ) : (
        <section className="panel center">
          <p className="label">Practice mode</p>
          <h2>Five questions. Five topics.</h2>
          <p>Pick one of four answers to score a point. Check your score at the end.</p>
          <button className="primary" onClick={() => setPlaying(true)}>
            <Zap fill="currentColor" /> Start practice
          </button>
        </section>
      )}
    </main>
  );
}
