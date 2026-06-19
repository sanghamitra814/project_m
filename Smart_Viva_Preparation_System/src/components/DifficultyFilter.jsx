function DifficultyFilter({ questions, onFilter, selectedDifficulty }) {
  const difficulties = ["All", "Easy", "Medium", "Hard"];
  
  const getCount = (difficulty) => {
    if (difficulty === "All") return questions.length;
    return questions.filter(q => q.difficulty === difficulty).length;
  };

  return (
    <div className="difficulty-filter">
      <h3>Filter by Difficulty:</h3>
      <div className="filter-buttons">
        {difficulties.map(difficulty => (
          <button
            key={difficulty}
            className={`filter-btn ${selectedDifficulty === difficulty ? 'active' : ''}`}
            onClick={() => onFilter(difficulty)}
          >
            {difficulty} ({getCount(difficulty)})
          </button>
        ))}
      </div>
    </div>
  );
}

export default DifficultyFilter;