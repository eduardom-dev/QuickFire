import React, { useState } from "react";
import { CircleAlert, RotateCcw, Unplug } from "lucide-react";
import Header from "./Header";
import Logo from "./Logo";
import Setup from "./Setup";
import Game from "./Game";
import { practice } from "./practice";
import { useQuestions } from "./useQuestions";

export default function App() {
  const [settings, setSettings] = useState({ category: "", difficulty: "", count: 5, timed: false });
  const [request, setRequest] = useState(null);
  const [practicing, setPracticing] = useState(false);

  const [best, setBest] = useState(() => {
    try {
      return localStorage.getItem("quickfire-best");
    } catch {
      return null;
    }
  });

  function recordScore(percent) {
    if (best === null || percent > Number(best)) {
      setBest(percent);
      try {
        localStorage.setItem("quickfire-best", String(percent));
      } catch {
        // The score is still available in memory if browser storage is disabled.
      }
    }
  }

  function exitRound() {
    setRequest(null);
    setPracticing(false);
  }

  return (
    <main>
      {!request && !practicing && <Header best={best} />}
      <Logo small={Boolean(request) || practicing} />
      {practicing ? (
        <Game questions={practice} timed={settings.timed} onExit={exitRound} />
      ) : request ? (
        <LiveRound request={request} onExit={exitRound} onFinish={recordScore}
          onRetry={() => setRequest({ ...settings })}
          onPractice={() => setPracticing(true)} />
      ) : (
        <>
          <Setup settings={settings} setSettings={setSettings}
            onStart={() => setRequest({ ...settings })} />
          <footer>
            <a href="https://opentdb.com/" target="_blank" rel="noreferrer">Open Trivia DB</a>
            <button className="text-button" onClick={() => setPracticing(true)}>Practice</button>
            <button className="text-button" onClick={() => setRequest({ ...settings, test: true })}>
              <Unplug size={16} /> Test error
            </button>
          </footer>
        </>
      )}
    </main>
  );
}

// This component only mounts after the player requests a live round.
function LiveRound({ request, onExit, onRetry, onPractice, onFinish }) {
  const { loading, error, questions } = useQuestions(request);

  if (loading) {
    return (
      <section className="panel center">
        <span className="spinner" aria-hidden="true" />
        <h2 role="status">Loading questions…</h2>
        <button className="text-button" onClick={onExit}>Cancel</button>
      </section>
    );
  }

  if (error) {
    return (
      <section className="panel center">
        <CircleAlert size={40} className="highlight" />
        <h2>Round couldn’t load</h2>
        <p role="alert">{error}</p>
        <button className="primary" onClick={onRetry}><RotateCcw size={20} /> Retry</button>
        <div className="row">
          <button className="text-button" onClick={onExit}>Change settings</button>
          <button className="text-button" onClick={onPractice}>Play practice</button>
        </div>
      </section>
    );
  }

  return <Game questions={questions} timed={request.timed} onExit={onExit} onFinish={onFinish} />;
}
