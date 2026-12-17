import React, { useState } from "react";
import { Check, Search, Trophy, X } from "lucide-react";

export default function Results({ score, questions, answers, onExit }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Keep each answer with its original question before filtering the list.
  const review = questions.map((question, i) => ({
    ...question,
    number: i + 1,
    answer: answers[i],
    result: answers[i] === question.correct ? "Correct" : "Missed",
  }));

  const visible = review.filter((item) => {
    const text = [item.prompt, item.category, item.correct, item.answer].join(" ");
    const matchesSearch = text.toLowerCase().includes(search.trim().toLowerCase());
    const matchesFilter = filter === "All" || filter === item.result;
    return matchesSearch && matchesFilter;
  });

  return (
    <section className="panel results">
      <div className="center">
        <Trophy className="highlight" size={38} />
        <p className="label">Round complete</p>
        <h2 className="total">{score} / {questions.length}</h2>
        <button className="primary" onClick={onExit}>New round</button>
      </div>
      <h3>Review answers</h3>
      <div className="review-actions">
        <div className="choices" role="group" aria-label="Filter by result">
          {["All", "Correct", "Missed"].map((name) => (
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
        <label className="search">
          <Search size={18} />
          <input type="search" placeholder="Search this round" aria-label="Search this round"
            value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
      </div>
      <p role="status">
        {visible.length === 0 ? "No matching answers." : "Showing " + visible.length + " of " + review.length}
      </p>
      {visible.map((item) => (
        <article key={item.number}>
          <p className={item.result === "Correct" ? "hit" : "miss"}>
            {item.result === "Correct" ? <Check size={18} /> : <X size={18} />}
            {item.result} · {item.category}
          </p>
          <h4>{item.number}. {item.prompt}</h4>
          <p>Your answer <strong>{item.answer ?? "Time expired"}</strong></p>
          {item.result === "Missed" && <p>Correct answer <strong>{item.correct}</strong></p>}
        </article>
      ))}
    </section>
  );
}
