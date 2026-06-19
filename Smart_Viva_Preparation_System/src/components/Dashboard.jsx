function Dashboard({ history }) {
  if (history.length === 0) {
    return <h3>No Attempts Yet</h3>;
  }

  const highestScore = Math.max(
    ...history.map((item) => item.score)
  );

  const averageScore =
    history.reduce((sum, item) => sum + item.score, 0) /
    history.length;

  return (
    <div className="dashboard">
      <h2>📊 Dashboard</h2>

      <p>Total Attempts: {history.length}</p>

      <p>Highest Score: {highestScore}</p>

      <p>
        Average Score: {averageScore.toFixed(1)}
      </p>
    </div>
  );
}

export default Dashboard;