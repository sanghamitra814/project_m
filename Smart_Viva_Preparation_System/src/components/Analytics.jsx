function Analytics({ history }) {
  if (history.length === 0) {
    return <div className="analytics"><p>No data yet</p></div>;
  }

  const totalAttempts = history.length;
  const scores = history.map(h => h.score);
  const avgScore = (scores.reduce((a, b) => a + b) / totalAttempts).toFixed(1);
  const maxScore = Math.max(...scores);
  const minScore = Math.min(...scores);
  const passRate = ((scores.filter(s => s >= 5).length / totalAttempts) * 100).toFixed(1);

  return (
    <div className="analytics">
      <h2>📊 Performance Analytics</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Attempts</h3>
          <p className="stat-value">{totalAttempts}</p>
        </div>
        
        <div className="stat-card">
          <h3>Average Score</h3>
          <p className="stat-value">{avgScore}/10</p>
        </div>
        
        <div className="stat-card">
          <h3>Best Score</h3>
          <p className="stat-value">{maxScore}/10</p>
        </div>
        
        <div className="stat-card">
          <h3>Worst Score</h3>
          <p className="stat-value">{minScore}/10</p>
        </div>
        
        <div className="stat-card">
          <h3>Pass Rate</h3>
          <p className="stat-value">{passRate}%</p>
        </div>

        <div className="stat-card">
          <h3>Improvement</h3>
          <p className="stat-value">
            {totalAttempts > 1 
              ? ((scores[totalAttempts - 1] - scores[0]) > 0 ? '+' : '')
              : ''
            }{totalAttempts > 1 ? (scores[totalAttempts - 1] - scores[0]) : 'N/A'}
          </p>
        </div>
      </div>

      <div className="chart-container">
        <h3>Score Progress</h3>
        <div className="score-chart">
          {scores.map((score, idx) => (
            <div 
              key={idx}
              className="bar"
              style={{height: `${(score / 10) * 200}px`, transition: 'all 0.3s'}}
              title={`Attempt ${idx + 1}: ${score}/10`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Analytics;