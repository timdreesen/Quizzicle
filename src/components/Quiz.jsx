import { decode } from "html-entities";
import { useState } from "react";
import Confetti from "react-confetti";

export default function Quiz(props) {
  const [checkAnswers, setCheckAnswers] = useState(false);

  const handleCheckAnswers = () => {
    setCheckAnswers(true);
  };

  const renderQuestions = (questionsObj) => {
    return questionsObj.map((question) => {
      const isCorrect = (answer) => {
        return question.correct_answer === answer;
      };
      const isSelected = (answer) => {
        return question.selected_answer === answer;
      };

      const answerChips = question.all_answers.map((answer, i) => {
        return (
          <button
            onClick={() => props.updateAnswer(answer, question.question)}
            key={i}
            className={isSelected(answer) ? "answer selected" : "answer"}
          >
            {decode(answer)}
          </button>
        );
      });

      const solvedAnswerChips = question.all_answers.map((answer, i) => {
        return (
          <button
            key={i}
            className={
              isCorrect(answer)
                ? "answer correct"
                : isSelected(answer)
                ? "answer wrong"
                : "answer"
            }
            disabled={true}
          >
            {decode(answer)}
          </button>
        );
      });

      return (
        <div key={decode(question.question)} className="question">
          <h2>{decode(question.question)}</h2>
          <div className="button-wrapper">
            {checkAnswers ? solvedAnswerChips : answerChips}
          </div>
        </div>
      );
    });
  };

  const getScore = () => {
    const correctCount = props.quiz.filter((qna) => {
      return qna.selected_answer === qna.correct_answer;
    });
    console.log(correctCount);
    if (correctCount.length === 0) {
      return (
        <p className="congrats">
          Damn, you got {correctCount.length} / 5 right
        </p>
      );
    }
    if (correctCount.length === 1) {
      return (
        <p className="congrats">
          Hey, at least you got {correctCount.length} / 5 right
        </p>
      );
    }
    if (correctCount.length === 2) {
      return (
        <p className="congrats">
          Not bad! You got {correctCount.length} / 5 right
        </p>
      );
    }
    if (correctCount.length === 3) {
      return (
        <p className="congrats">
          Good job! You got {correctCount.length} / 5 right
        </p>
      );
    }
    if (correctCount.length === 4) {
      return (
        <p className="congrats">
          Nice one! You got {correctCount.length} / 5 right 🥳
        </p>
      );
    }
    if (correctCount.length === 5) {
      return (
        <>
          <p>WOW! You got {correctCount.length} / 5 right 🥳 🎉</p>
          <Confetti recycle={false} />
        </>
      );
    }
  };

  return (
    <>
      {renderQuestions(props.quiz)}
      <div className="result-wrapper">
        {checkAnswers ? getScore() : null}
        {!checkAnswers ? (
          <button onClick={handleCheckAnswers} className="check-answers">
            Check answers
          </button>
        ) : (
          <button onClick={props.newGame} className="check-answers">
            Play Again!
          </button>
        )}
      </div>
    </>
  );
}
