function SubjectPerformance({ history }) {
  if (history.length === 0) {
    return <div className="subject-performance"><p>Take quizzes to see subject performance</p></div>;
  }

  const subjects = {};
  history.forEach(h => {
    if (!subjects[h.subject]) {
      subjects[h.subject] = { attempts: 0, totalScore: 0, maxScore: 0 };
    }
    subjects[h.subject].attempts++;
    subjects[h.subject].totalScore += h.score;
    subjects[h.subject].maxScore = Math.max(subjects[h.subject].maxScore, h.score);
  });

  const performanceData = Object.entries(subjects).map(([subject, data]) => ({
    subject,
    attempts: data.attempts,
    avgScore: (data.totalScore / data.attempts).toFixed(1),
    maxScore: data.maxScore
  }));

  return (
    <div className="subject-performance">
      <h2>📚 Subject-wise Performance</h2>
      
      <div className="performance-cards">
        {performanceData.map((p) => (
          <div key={p.subject} className="performance-card">
            <h3>{p.subject}</h3>
            
            <div className="performance-stat">
              <span>Attempts:</span>
              <strong>{p.attempts}</strong>
            </div>
            
            <div className="performance-stat">
              <span>Average Score:</span>
              <strong>{p.avgScore}/10</strong>
            </div>
            
            <div className="performance-stat">
              <span>Best Score:</span>
              <strong>{p.maxScore}/10</strong>
            </div>

            <div className="performance-bar">
              <div 
                className="progress-fill"
                style={{width: `${(p.avgScore / 10) * 100}%`}}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SubjectPerformance;