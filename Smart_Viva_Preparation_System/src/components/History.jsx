function History({ history }) {
  return (
    <div className="history">
      <h2>📜 Previous Attempts</h2>

      {history.length === 0 ? (
        <p>No History Available</p>
      ) : (
        history.map((item, index) => (
          <div key={index}>
            <p>
              Subject: {item.subject}
            </p>

            <p>
              Score: {item.score}
            </p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default History;