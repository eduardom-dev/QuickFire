import React from "react";
import { Check, Clapperboard, FlaskConical, Gamepad2, Globe2, Headphones, Landmark, Shuffle, Volleyball, Zap } from "lucide-react";

// These values are the category IDs used by Open Trivia DB.
const topics = [
  { id: "", name: "All topics", icon: Shuffle, color: "#ffdf38" },
  { id: 11, name: "Film", icon: Clapperboard, color: "#be96ff" },
  { id: 12, name: "Music", icon: Headphones, color: "#ff84c1" },
  { id: 15, name: "Gaming", icon: Gamepad2, color: "#78c6ff" },
  { id: 17, name: "Science", icon: FlaskConical, color: "#65f0ba" },
  { id: 21, name: "Sports", icon: Volleyball, color: "#ff9d65" },
  { id: 22, name: "Geography", icon: Globe2, color: "#54e1f0" },
  { id: 23, name: "History", icon: Landmark, color: "#ff8993" },
];

export default function Setup({ settings, setSettings, onStart }) {
  return (
    <section className="panel setup">
      <div>
        <div className="row category-heading">
          <h2 id="category-label" className="label">Category</h2>
          <button role="switch" className="timer-switch" aria-checked={settings.timed}
            onClick={() => setSettings({ ...settings, timed: !settings.timed })}>
            20s timer <span />
          </button>
        </div>
        <div className="topics" role="group" aria-labelledby="category-label">
          {topics.map(({ id, name, icon: Icon, color }) => (
            <button key={id} aria-pressed={settings.category === id}
              onClick={() => setSettings({ ...settings, category: id })}>
              <Icon size={30} color={color} aria-hidden="true" />
              {name}
              {settings.category === id && <Check className="check" size={16} aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>

      <div className="settings">
        <fieldset>
          <legend className="label">Difficulty</legend>
          <div className="choices">
            {["", "easy", "medium", "hard"].map((level) => (
              <button key={level} aria-pressed={settings.difficulty === level}
                onClick={() => setSettings({ ...settings, difficulty: level })}>
                {level || "Any"}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="label">Questions</legend>
          <div className="choices">
            {[5, 10, 15].map((count) => (
              <button key={count} aria-pressed={settings.count === count}
                onClick={() => setSettings({ ...settings, count })}>
                {count}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <button className="primary" onClick={onStart}>
        <Zap fill="currentColor" aria-hidden="true" /> Start round
      </button>
    </section>
  );
}
