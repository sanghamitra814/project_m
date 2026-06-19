function ProgressBar({ currentQuestion, totalQuestions }) {
  const progress =
    ((currentQuestion + 1) / totalQuestions) * 100;

  return (
    <div className="progress-bar">
      <div
        className="progress-fill"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
}

export default ProgressBar;