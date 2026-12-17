# QuickFire

A responsive trivia game built with React and Vite for CSC 436 Project 3. Choose a category, difficulty and length, then play a round from [Open Trivia DB](https://opentdb.com/). Choose the optional 20-second clock for a timed challenge. Search your completed round and filter by correct or missed answers. Practice always uses five fixed local questions and does not change the personal best.

**Live site** — PASTE_NETLIFY_URL_HERE

## Run locally

Install Node.js 22.12 or newer. From the folder with `package.json`, run the commands below and open the local address shown by Vite.

```sh
npm ci
npm run dev
```

To check the production build, run `npm run build` followed by `npm run preview`. A live round needs internet access. No API key or environment variables are needed.

## How it works

- `App.jsx` stores the settings separately from the submitted request. Changing a button only edits the settings. Start round creates a request object.
- `useQuestions.js` uses `useEffect` to fetch one batch when the request changes. It returns loading, error and question data. Cleanup cancels a request if the player leaves.
- `trivia.js` creates the URL, checks service response codes, decodes the text and shuffles the choices once per question.
- `Game.jsx` uses the length of the answers list as the current position. Each new question starts with no selection. Scores come from comparing the recorded choices with the correct answers.
- `practice.js` supplies five local questions for a separate practice round. These are never substituted for a failed request.
- `Question.jsx` starts a fresh clock for each question when timing is enabled. Selecting an option or reaching zero locks the answers. A missed timeout records a null answer.
- `Results.jsx` pairs each question with the answer at its original position. It then filters by result and search text in the browser, so typing never triggers an API call.
- `Header.jsx` shows the best live percentage. The app stores just that value in local storage on this browser. It still works in memory if storage is disabled.

## Data and testing

[Open Trivia DB API documentation](https://opentdb.com/api_config.php) covers categories, encoding and service limits. The app requests `https://opentdb.com/api.php?amount=5&type=multiple&encode=url3986` for the default round. A specific topic or difficulty adds the corresponding parameter. Wait five seconds between requests from the same network. If the service cannot supply enough questions, choose fewer or select Any difficulty.

Use **Test error** on the setup screen. It tries to read the local HTML entry page as JSON, deliberately triggering the same error handler used by a failed live round. **Retry** sends a valid request with the selected settings. For a repeatable scoring check, choose Practice and answer B, A, D, C and B for 5 out of 5.

For a filtered review, intentionally miss the first practice question and get the other four right. The final score should be 4 out of 5. Select Missed, then search for Atlantic. Only the first question should remain. Switch to Correct with that search still applied to see the empty state. Try the timer by waiting for a question to expire.

## Deployment

The Netlify configuration builds the project with `npm run build` and serves `dist`.

## Credits

Live question data comes from [Open Trivia DB](https://opentdb.com/) under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Text is decoded and choices are shuffled. Adapted trivia content uses the same license. The included practice questions are original. The interface uses Anton and Space Grotesk via Fontsource and Lucide icons.
