function Leaderboard({ history }) {
  if (history.length === 0) {
    return <div className="leaderboard"><p>No attempts yet. Start quizzing to see rankings!</p></div>;
  }

  const rankings = history
    .map((h, idx) => ({
      ...h,
      attemptNum: idx + 1,
      rank: idx + 1
    }))
    .sort((a, b) => b.score - a.score)
    .map((h, idx) => ({
      ...h,
      rank: idx + 1
    }));

  return (
    <div className="leaderboard">
      <h2>🏆 Leaderboard</h2>
      
      <div className="leaderboard-table">
        <div className="leaderboard-header">
          <div className="col-rank">Rank</div>
          <div className="col-subject">Subject</div>
          <div className="col-score">Score</div>
          <div className="col-attempt">Attempt</div>
        </div>

        {rankings.map((entry) => (
          <div 
            key={entry.attemptNum}
            className={`leaderboard-row ${entry.rank <= 3 ? `top-${entry.rank}` : ''}`}
          >
            <div className="col-rank">
              {entry.rank === 1 && '🥇'}
              {entry.rank === 2 && '🥈'}
              {entry.rank === 3 && '🥉'}
              {entry.rank > 3 && entry.rank}
            </div>
            <div className="col-subject">{entry.subject}</div>
            <div className="col-score">{entry.score}/10</div>
            <div className="col-attempt"># {entry.attemptNum}</div>
          </div>
        ))}
      </div>

      <div className="leaderboard-stats">
        <p>👤 Total Attempts: {history.length}</p>
        <p>🎯 Best Score: {Math.max(...history.map(h => h.score))}/10</p>
        <p>⭐ Average: {(history.reduce((a, h) => a + h.score, 0) / history.length).toFixed(1)}/10</p>
      </div>
    </div>
  );
}

export default Leaderboard;