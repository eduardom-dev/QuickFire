# QuickFire

QuickFire is a multiple-choice trivia game built with React and Vite for CSC 436 Project 3. This first version includes five original practice questions, instant answer feedback and a final score.

## Run locally

Use Node.js 22.12 or newer. Open a terminal in the folder containing `package.json` and run the following commands.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. Use `npm run build` to create a production build and `npm run preview` to check it.

## How the game works

`App` switches between setup and play. `Game` uses the number of answers already recorded to find the current question. `Question` locks the first answer and shows the result. The Next button records it. The game clears the current choice so a previous answer cannot carry over.

To check the score, answer the five practice questions with B, A, D, C and B. The result should be 5 out of 5. Try choosing a second answer to make sure it stays locked.

## Credits

The interface uses Anton and Space Grotesk from Fontsource and icons from Lucide. The practice questions were written for QuickFire.
