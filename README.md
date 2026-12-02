# Prompt Quizzer - Assignment 4

**Course:** Web Dev I Lab  
**Assignment:** 4  
**Project:** Prompt Quizzer - A Quiz Game  
**Topic:** Web Development  
**Difficulty:** Medium  
**Questions:** 10

## 1. Project description

Prompt Quizzer is a simple JavaScript quiz game that runs entirely in the browser using the browser console. It asks ten web-development questions through `prompt()`, checks each answer, and displays immediate feedback through `alert()`.

The project follows the assignment requirements: an array of question-and-answer objects, a `runQuiz()` function, a `for` loop, conditional statements, input normalization with `toLowerCase()` and `trim()`, score tracking, and a final score display. It does not use HTML, CSS, or DOM manipulation.

## 2. Features

- Ten medium-level Web Development questions.
- Questions and answers stored in the `quizQuestions` array.
- Answers are checked without case sensitivity.
- Leading and trailing spaces are removed before comparison.
- Immediate correct/incorrect feedback after every answer.
- Running score and final score out of ten.
- Score-based feedback message.
- Restart option after the quiz ends.
- Cancelled prompt is safely treated as an unanswered question.

## 3. Files

- `quiz.js` - complete JavaScript source code.
- `README.md` - project description and instructions.
- `TESTING_GUIDE.md` - execution, test cases, and screenshot checklist.

## 4. Requirements

- A modern web browser such as Google Chrome, Microsoft Edge, or Firefox.
- No installation, server, HTML file, or external library is required.

## 5. How to run the quiz

1. Open Google Chrome.
2. Open Developer Tools by pressing `F12` (or `Ctrl + Shift + J` on Windows).
3. Select the **Console** tab.
4. Open `quiz.js` in a text editor and copy the entire code.
5. Paste the code into the browser Console and press `Enter`.
6. Read the welcome alert and answer each question in the prompt box.
7. Read the feedback alert after every answer.
8. At the end, check your score and choose **OK** to restart or **Cancel** to exit.

> The browser may show a warning when pasting code into the Console. Follow the browser's own instructions only if you understand and trust the code you are pasting.

## 6. Concepts used

| Concept         | How it is used                                               |
| --------------- | ------------------------------------------------------------ |
| Array           | `quizQuestions` stores all questions and answers.            |
| Objects         | Each array item contains `question` and `answer` properties. |
| Function        | `runQuiz()` contains the main quiz logic.                    |
| Function        | `getScoreMessage()` returns feedback based on the score.     |
| `for` loop      | Iterates through all ten questions.                          |
| `prompt()`      | Collects an answer from the participant.                     |
| `alert()`       | Displays instructions, feedback, and the final score.        |
| `toLowerCase()` | Makes answer comparison case-insensitive.                    |
| `trim()`        | Removes leading and trailing spaces.                         |
| `if-else`       | Checks answers and selects a score message.                  |
| Variable        | `score` tracks the number of correct answers.                |
| `confirm()`     | Asks whether the participant wants to restart.               |

## 7. Score messages

- **10/10:** Excellent - perfect score.
- **8-9/10:** Great job - strong understanding.
- **6-7/10:** Good effort - review a few topics.
- **4-5/10:** Making progress - revise the basics.
- **0-3/10:** Keep learning and try again.

## 8. Expected result

The quiz displays one question at a time. After each response, an alert indicates whether the answer is correct. When all ten questions are complete, the game displays the final score, percentage, and a score-based message. A confirmation box then offers the option to restart.

## 9. GitHub submission

Create a new public GitHub repository named **Prompt-Quizzer-Assignment-4**.

Then open Git Bash in this project folder and run:

```bash
git init
git branch -M main
git add quiz.js README.md TESTING_GUIDE.md
git commit -m "完成 Assignment 4 Prompt Quizzer"
git remote add origin https://github.com/YOUR-USERNAME/Prompt-Quizzer-Assignment-4.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If Git asks you to authenticate, complete the GitHub sign-in flow in your browser.

After pushing, open the repository on GitHub and check that all three files are visible. Submit the repository URL to your faculty.

## 10. Conclusion

This assignment demonstrates how JavaScript arrays, objects, functions, loops, conditional statements, string methods, and browser input/output can be combined to create a simple interactive quiz game. The restart feature and score-based messages provide additional functionality while keeping the game within the assignment's browser-console-only requirement.
