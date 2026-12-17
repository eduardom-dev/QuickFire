export function buildUrl({ count, category, difficulty, test }) {
  // The local HTML page is deliberately invalid as JSON. Retry uses the real URL.
  if (test) return "./index.html";
  const params = new URLSearchParams({ amount: count, type: "multiple", encode: "url3986" });
  if (category) params.set("category", category);
  if (difficulty) params.set("difficulty", difficulty);
  return "https://opentdb.com/api.php?" + params.toString();
}

function shuffle(options) {
  // Swap each remaining position with a random position up to and including it.
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options;
}

// Convert each API record into the same shape as a local practice question.
export function parseQuestions(data) {
  if (data.response_code === 5) throw new Error("Please wait five seconds before retrying.");
  if (data.response_code === 1 || data.results?.length === 0) {
    throw new Error("Too few questions for that combination. Try fewer questions or Any difficulty.");
  }
  if (data.response_code !== 0 || !Array.isArray(data.results)) {
    throw new Error("The trivia service sent an unexpected response. Try again.");
  }

  return data.results.map((item) => {
    if (!item.question || !item.correct_answer || item.incorrect_answers?.length !== 3) {
      throw new Error("A question was incomplete. Retry for a new set.");
    }
    const correct = decodeURIComponent(item.correct_answer);
    const wrong = item.incorrect_answers.map(decodeURIComponent);
    return {
      category: decodeURIComponent(item.category),
      prompt: decodeURIComponent(item.question),
      options: shuffle([...wrong, correct]),
      correct,
    };
  });
}
