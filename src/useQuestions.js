import { useEffect, useState } from "react";
import { buildUrl, parseQuestions } from "./trivia";

export function useQuestions(request) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadRound() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(buildUrl(request), { signal: controller.signal });
        if (response.status === 429) throw new Error("Please wait five seconds before retrying.");
        if (!response.ok) throw new Error("The trivia service is unavailable. Please retry.");
        const data = await response.json();
        setQuestions(parseQuestions(data));
      } catch (problem) {
        if (controller.signal.aborted) return;
        if (request.test) {
          setError("Test error. This response was not trivia data. Retry to load a real round.");
        } else if (problem instanceof TypeError || problem instanceof SyntaxError) {
          setError("Couldn’t read the questions. Check your connection and try again.");
        } else {
          setError(problem.message);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadRound();
    return () => controller.abort();
  }, [request]);

  return { questions, loading, error };
}
