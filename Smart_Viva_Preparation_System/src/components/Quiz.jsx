import { useState } from "react";

function Quiz({
  questions,
  currentQuestion,
  setCurrentQuestion,
  score,
  setScore,
  setShowResult,
  onAnswer,
  onBookmark,
}) {
  const [bookmarked, setBookmarked] = useState(new Set());

  const handleAnswer = (option) => {
    if (onAnswer) {
      onAnswer(option);
    } else {
      if (option === questions[currentQuestion].answer) {
        setScore(score + 1);
      }

      const nextQuestion = currentQuestion + 1;

      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
      } else {
        setShowResult(true);
      }
    }
  };

  const toggleBookmark = () => {
    const current = questions[currentQuestion];
    if (!bookmarked.has(currentQuestion)) {
      const newBookmarked = new Set(bookmarked);
      newBookmarked.add(currentQuestion);
      setBookmarked(newBookmarked);
      if (onBookmark) {
        onBookmark(current);
      }
    }
  };

  const current = questions[currentQuestion];

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h2>
          Question {currentQuestion + 1} / {questions.length}
        </h2>
        <div className="quiz-meta">
          <span className={`difficulty-badge ${current.difficulty.toLowerCase()}`}>
            {current.difficulty}
          </span>
          <button
            className={`bookmark-icon ${bookmarked.has(currentQuestion) ? 'bookmarked' : ''}`}
            onClick={toggleBookmark}
            title="Bookmark this question"
          >
            {bookmarked.has(currentQuestion) ? '🔖' : '📌'}
          </button>
        </div>
      </div>

      <h3>{current.question}</h3>

      <div className="options-container">
        {current.options.map((option, index) => (
          <button
            key={index}
            className="option-btn"
            onClick={() => handleAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="quiz-progress">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{width: `${((currentQuestion + 1) / questions.length) * 100}%`}}
          />
        </div>
      </div>
    </div>
  );
}

export default Quiz;