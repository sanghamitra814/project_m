function Result({
  score,
  totalQuestions,
  selectedSubject,
  restartQuiz,
  onReview,
}) {
  const percentage = (
    (score / totalQuestions) *
    100
  ).toFixed(0);

  const getPerformanceMessage = () => {
    if (percentage >= 80) return "🌟 Excellent!";
    if (percentage >= 60) return "👍 Good Job!";
    if (percentage >= 40) return "📚 Keep Practicing!";
    return "💪 Try Again!";
  };

  return (
    <div className="result-container">
      <h2>🎉 Quiz Completed</h2>

      <h3>{getPerformanceMessage()}</h3>

      <h3>Subject: {selectedSubject}</h3>

      <div className="result-score">
        <h3>
          Score: {score} / {totalQuestions}
        </h3>

        <h3>Percentage: {percentage}%</h3>
      </div>

      <div className="result-buttons">
        {onReview && (
          <button className="review-btn" onClick={onReview}>
            📝 Review Answers
          </button>
        )}
        <button className="restart-btn" onClick={restartQuiz}>
          🔄 Try Again
        </button>
      </div>
    </div>
  );
}

export default Result;