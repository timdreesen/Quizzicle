import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Start from "./components/Start";
import Quiz from "./components/Quiz";
import { useEffect } from "react";
import { shuffleArray } from "./utils/shuffleArray.js";

function App() {
  // states
  const [quiz, setQuiz] = useState([]);
  const [isQuizStarted, setIsQuizStarted] = useState(false);

  // constants

  useEffect(() => {
    if (isQuizStarted) {
      fetch(
        "https://opentdb.com/api.php?amount=5&difficulty=easy&type=multiple"
      )
        .then((res) => res.json())
        .then((data) => {
          setQuiz(buildQuizObjects(data.results));
        });
    }
  }, [isQuizStarted]);

  const buildQuizObjects = (qFromApi) => {
    return qFromApi.map((qna) => {
      const allAnswers = shuffleArray([
        ...qna.incorrect_answers,
        qna.correct_answer,
      ]);
      return {
        question: qna.question,
        correct_answer: qna.correct_answer,
        all_answers: allAnswers,
        selected_answer: null,
      };
    });
  };
  const updateAnswer = (answer, question) => {
    setQuiz((prev) => {
      return prev.map((item) => {
        if (item.question === question) {
          return { ...item, selected_answer: answer };
        } else {
          return item;
        }
      });
    });
  };

  const newGame = () => {
    setIsQuizStarted(false);
    setQuiz([]);
  };
  const startGame = () => {
    setIsQuizStarted(true);
  };
  return (
    <>
      <main>
        {isQuizStarted ? (
          <Quiz quiz={quiz} updateAnswer={updateAnswer} newGame={newGame} />
        ) : (
          <Start startGame={startGame} />
        )}
      </main>
    </>
  );
}

export default App;
