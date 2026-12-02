/*
 * Web Dev I Lab - Assignment 4
 * Prompt Quizzer - A Quiz Game
 * Topic: Web Development | Difficulty: Medium | Questions: 10
 *
 * How to run:
 * 1. Open a browser (Chrome recommended).
 * 2. Press F12 and open the Console tab.
 * 3. Paste this complete file into the Console and press Enter.
 * 4. Answer the prompts. Use the alerts to view feedback.
 */

const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language",
  },
  {
    question: "Which language is primarily used to style web pages?",
    answer: "css",
  },
  {
    question: "Which HTML element is used to create a hyperlink?",
    answer: "a",
  },
  {
    question: "Which CSS property changes the text color of an element?",
    answer: "color",
  },
  {
    question:
      "Which JavaScript keyword declares a block-scoped variable that can be reassigned?",
    answer: "let",
  },
  {
    question: "What does DOM stand for?",
    answer: "document object model",
  },
  {
    question: "Which HTML attribute provides alternative text for an image?",
    answer: "alt",
  },
  {
    question:
      "Which CSS layout system is designed for arranging items in rows or columns?",
    answer: "flexbox",
  },
  {
    question: "Which JavaScript method converts a string to lowercase?",
    answer: "tolowercase",
  },
  {
    question:
      "Which HTTP method is commonly used to request data from a server?",
    answer: "get",
  },
];

// Returns a message based on the participant's final score.
function getScoreMessage(score, totalQuestions) {
  const percentage = (score / totalQuestions) * 100;

  if (percentage === 100) {
    return "Excellent! Perfect score. You are a Web Development champion!";
  } else if (percentage >= 80) {
    return "Great job! You have a strong understanding of web development.";
  } else if (percentage >= 60) {
    return "Good effort! Review a few topics and keep practising.";
  } else if (percentage >= 40) {
    return "You are making progress. Revise the basics and try again.";
  } else {
    return "Keep learning! Go through the fundamentals and give the quiz another try.";
  }
}

// Runs one complete round of the quiz.
function runQuiz() {
  let score = 0;

  alert(
    "Welcome to Prompt Quizzer!\n\n" +
      "Topic: Web Development\n" +
      "Questions: " +
      quizQuestions.length +
      "\n" +
      "Instructions: Type your answer and press OK.\n" +
      "Answers are not case-sensitive.",
  );

  for (let i = 0; i < quizQuestions.length; i++) {
    const userInput = prompt(
      "Question " +
        (i + 1) +
        " of " +
        quizQuestions.length +
        ":\n\n" +
        quizQuestions[i].question,
    );

    // Handle Cancel safely; otherwise normalize case and extra spaces.
    const userAnswer = (userInput === null ? "" : userInput)
      .toLowerCase()
      .trim();

    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Well done.\nCurrent score: " + score + "/" + (i + 1));
    } else {
      alert(
        "Incorrect.\nCorrect answer: " +
          quizQuestions[i].answer +
          "\nCurrent score: " +
          score +
          "/" +
          (i + 1),
      );
    }
  }

  const finalMessage =
    "Quiz completed!\n\n" +
    "Your final score: " +
    score +
    "/" +
    quizQuestions.length +
    "\n" +
    "Percentage: " +
    ((score / quizQuestions.length) * 100).toFixed(0) +
    "%\n\n" +
    getScoreMessage(score, quizQuestions.length);

  alert(finalMessage);

  // Restart option: start another round if the participant chooses Yes.
  const restart = confirm("Would you like to play again?");

  if (restart) {
    runQuiz();
  } else {
    alert("Thank you for playing Prompt Quizzer. Goodbye!");
  }
}

// Start the game.
runQuiz();
