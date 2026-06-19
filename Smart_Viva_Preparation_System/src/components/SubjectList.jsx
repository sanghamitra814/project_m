function SubjectList({ startQuiz }) {
  return (
    <div className="subject-container">
      <h2>Select Subject</h2>
<button onClick={() => startQuiz("React")}>React</button>
<button onClick={() => startQuiz("Java")}>Java</button>
<button onClick={() => startQuiz("Python")}>Python</button>
<button onClick={() => startQuiz("JavaScript")}>JavaScript</button>
<button onClick={() => startQuiz("ACN")}>ACN</button>
<button onClick={() => startQuiz("All")}>All Mix Questions</button>
    </div>
  );
}

export default SubjectList;