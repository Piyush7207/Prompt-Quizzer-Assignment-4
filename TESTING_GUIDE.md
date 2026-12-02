# Testing Guide - Prompt Quizzer

## A. Run the project

1. Open Chrome and press `F12`.
2. Select **Console**.
3. Paste the complete contents of `quiz.js` and press `Enter`.
4. Complete all ten prompts.

## B. Test cases

| Test                  | Input / action                       | Expected result                                                    |
| --------------------- | ------------------------------------ | ------------------------------------------------------------------ |
| Correct answer        | Enter `css` for the CSS question.    | Correct alert; score increases by one.                             |
| Different letter case | Enter `CSS`.                         | Accepted as correct.                                               |
| Extra spaces          | Enter `  css  `.                     | Accepted as correct after `trim()`.                                |
| Incorrect answer      | Enter an incorrect answer.           | Incorrect alert shows the correct answer; score does not increase. |
| Cancel a question     | Press Cancel on a prompt.            | Treated as unanswered; quiz continues.                             |
| Perfect score         | Answer all ten correctly.            | Final score 10/10 and perfect-score message.                       |
| Restart               | Choose OK after the final score.     | A new round begins and score resets to zero.                       |
| Exit                  | Choose Cancel after the final score. | Goodbye alert appears and quiz ends.                               |

## C. Screenshots to capture

Capture genuine screenshots from your own browser after running the code:

1. **Welcome message** - shows the quiz title, topic, and instructions.
2. **Question prompt** - shows one of the web-development questions.
3. **Correct-answer feedback** - shows a correct response.
4. **Incorrect-answer feedback** - shows the correct answer after a wrong response.
5. **Final score** - shows the score, percentage, and score-based message.
6. **Restart confirmation** - shows the option to play again.

Do not create or submit fabricated screenshots. Your screenshots should show the actual program running in your browser.

## D. Important code checks

- Confirm `quizQuestions` contains ten question objects.
- Confirm `runQuiz()` initializes `score` to `0`.
- Confirm a `for` loop visits every question.
- Confirm input uses both `toLowerCase()` and `trim()`.
- Confirm correct answers increment `score`.
- Confirm alerts appear after every answer and at the end.
- Confirm the restart starts a fresh round with a score of zero.
