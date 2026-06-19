import { useState } from "react";

function QuestionReview({ questions, userAnswers, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = questions[currentIndex];
  const isCorrect = userAnswers[currentIndex] === current.answer;

  return (
    <div className="review-container">
      <h2>📝 Question Review</h2>
      <div className="review-navigation">
        <button 
          onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
        >
          Previous
        </button>
        <span>{currentIndex + 1} / {questions.length}</span>
        <button 
          onClick={() => setCurrentIndex(Math.min(questions.length - 1, currentIndex + 1))}
          disabled={currentIndex === questions.length - 1}
        >
          Next
        </button>
      </div>

      <div className={`review-card ${isCorrect ? 'correct' : 'incorrect'}`}>
        <h3>{current.question}</h3>
        <div className="difficulty-badge">{current.difficulty}</div>
        
        <div className="answer-section">
          <p><strong>Your Answer:</strong> {userAnswers[currentIndex] || "Not answered"}</p>
          <p className={isCorrect ? "correct-answer" : "wrong-answer"}>
            {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
          </p>
          {!isCorrect && <p><strong>Correct Answer:</strong> {current.answer}</p>}
        </div>

        <div className="options-review">
          {current.options.map((option, idx) => (
            <div 
              key={idx}
              className={`option-review ${
                option === current.answer ? 'correct-option' : 
                option === userAnswers[currentIndex] && !isCorrect ? 'selected-wrong' : ''
              }`}
            >
              {option}
            </div>
          ))}
        </div>
      </div>

      <button className="close-btn" onClick={onClose}>Close Review</button>
    </div>
  );
}

export default QuestionReview;