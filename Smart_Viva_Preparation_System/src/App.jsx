import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SubjectList from "./components/SubjectList";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import Timer from "./components/Timer";
import Dashboard from "./components/Dashboard";
import History from "./components/History";
import Footer from "./components/Footer";
import Analytics from "./components/Analytics";
import Leaderboard from "./components/Leaderboard";
import BookmarkedQuestions from "./components/BookmarkedQuestions";
import SubjectPerformance from "./components/SubjectPerformance";
import ThemeToggle from "./components/ThemeToggle";
import DifficultyFilter from "./components/DifficultyFilter";
import QuestionReview from "./components/QuestionReview";
import reactQuestions from "./data/reactQuestions";
import javaQuestions from "./data/javaQuestions";
import pythonQuestions from "./data/pythonQuestions";
import allQuestions from "./data/allQuestions";
import acnQuestions from "./data/acnQuestions";
import javascriptQuestions from "./data/javascriptQuestions";
import "./App.css";

function App() {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  const [history, setHistory] = useState(
    JSON.parse(localStorage.getItem("history")) || []
  );

  const [quizStarted, setQuizStarted] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);

  const [currentView, setCurrentView] = useState("home");
  const [showReview, setShowReview] = useState(false);

  // Apply theme on load
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    if (savedTheme === "dark") {
      document.body.classList.add("dark-mode");
    }
  }, []);

  // Filter questions by difficulty
  useEffect(() => {
    if (selectedDifficulty === "All") {
      setFilteredQuestions(questions);
    } else {
      setFilteredQuestions(
        questions.filter(q => q.difficulty === selectedDifficulty)
      );
    }
    setCurrentQuestion(0);
  }, [selectedDifficulty, questions]);

  useEffect(() => {
    if (showResult && quizStarted) {
      const newEntry = {
        subject: selectedSubject,
        score: score,
        date: new Date().toLocaleDateString(),
      };

      const updatedHistory = [...history, newEntry];
      setHistory(updatedHistory);
      localStorage.setItem("history", JSON.stringify(updatedHistory));
    }
  }, [showResult]);

  const startQuiz = (subject) => {
    setSelectedSubject(subject);
    setCurrentView("quiz");

    let selectedQuestions;
    if (subject === "React") {
      selectedQuestions = reactQuestions;
    } else if (subject === "Java") {
      selectedQuestions = javaQuestions;
    } else if (subject === "Python") {
      selectedQuestions = pythonQuestions;
    } else if (subject === "JavaScript") {
      selectedQuestions = javascriptQuestions;
    } else if (subject === "All") {
      selectedQuestions = allQuestions;
    } else if (subject === "ACN") {
      selectedQuestions = acnQuestions;
    }

    setQuestions(selectedQuestions);
    setFilteredQuestions(selectedQuestions);
    setQuizStarted(true);
    setSelectedDifficulty("All");
    setUserAnswers(Array(selectedQuestions.length).fill(null));
  };

  const restartQuiz = () => {
    setQuizStarted(false);
    setShowResult(false);
    setCurrentQuestion(0);
    setScore(0);
    setUserAnswers([]);
    setSelectedDifficulty("All");
    setShowReview(false);
    setCurrentView("home");
  };

  const handleAnswer = (option) => {
    const newAnswers = [...userAnswers];
    const actualIndex = questions.findIndex(
      q => q.question === filteredQuestions[currentQuestion].question
    );
    newAnswers[actualIndex] = option;
    setUserAnswers(newAnswers);

    if (option === filteredQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < filteredQuestions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  const bookmarkQuestion = (question) => {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
    if (!bookmarks.some(b => b.question === question.question)) {
      bookmarks.push(question);
      localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    }
  };

  return (
    <>
      <Navbar />
      <ThemeToggle />

      {/* Home View */}
      {currentView === "home" && !quizStarted && (
        <>
          <div className="nav-buttons">
            <button onClick={() => setCurrentView("home")} className="active">
              📝 Quiz
            </button>
            <button onClick={() => setCurrentView("analytics")}>
              📊 Analytics
            </button>
            <button onClick={() => setCurrentView("leaderboard")}>
              🏆 Leaderboard
            </button>
            <button onClick={() => setCurrentView("bookmarks")}>
              🔖 Bookmarks
            </button>
            <button onClick={() => setCurrentView("subject-performance")}>
              📚 Performance
            </button>
          </div>
          <SubjectList startQuiz={startQuiz} />
        </>
      )}

      {/* Analytics View */}
      {currentView === "analytics" && !quizStarted && (
        <>
          <div className="nav-buttons">
            <button onClick={() => setCurrentView("home")}>
              📝 Quiz
            </button>
            <button onClick={() => setCurrentView("analytics")} className="active">
              📊 Analytics
            </button>
            <button onClick={() => setCurrentView("leaderboard")}>
              🏆 Leaderboard
            </button>
            <button onClick={() => setCurrentView("bookmarks")}>
              🔖 Bookmarks
            </button>
            <button onClick={() => setCurrentView("subject-performance")}>
              📚 Performance
            </button>
          </div>
          <Analytics history={history} />
        </>
      )}

      {/* Leaderboard View */}
      {currentView === "leaderboard" && !quizStarted && (
        <>
          <div className="nav-buttons">
            <button onClick={() => setCurrentView("home")}>
              📝 Quiz
            </button>
            <button onClick={() => setCurrentView("analytics")}>
              📊 Analytics
            </button>
            <button onClick={() => setCurrentView("leaderboard")} className="active">
              🏆 Leaderboard
            </button>
            <button onClick={() => setCurrentView("bookmarks")}>
              🔖 Bookmarks
            </button>
            <button onClick={() => setCurrentView("subject-performance")}>
              📚 Performance
            </button>
          </div>
          <Leaderboard history={history} />
        </>
      )}

      {/* Bookmarks View */}
      {currentView === "bookmarks" && !quizStarted && (
        <>
          <div className="nav-buttons">
            <button onClick={() => setCurrentView("home")}>
              📝 Quiz
            </button>
            <button onClick={() => setCurrentView("analytics")}>
              📊 Analytics
            </button>
            <button onClick={() => setCurrentView("leaderboard")}>
              🏆 Leaderboard
            </button>
            <button onClick={() => setCurrentView("bookmarks")} className="active">
              🔖 Bookmarks
            </button>
            <button onClick={() => setCurrentView("subject-performance")}>
              📚 Performance
            </button>
          </div>
          <BookmarkedQuestions />
        </>
      )}

      {/* Subject Performance View */}
      {currentView === "subject-performance" && !quizStarted && (
        <>
          <div className="nav-buttons">
            <button onClick={() => setCurrentView("home")}>
              📝 Quiz
            </button>
            <button onClick={() => setCurrentView("analytics")}>
              📊 Analytics
            </button>
            <button onClick={() => setCurrentView("leaderboard")}>
              🏆 Leaderboard
            </button>
            <button onClick={() => setCurrentView("bookmarks")}>
              🔖 Bookmarks
            </button>
            <button onClick={() => setCurrentView("subject-performance")} className="active">
              📚 Performance
            </button>
          </div>
          <SubjectPerformance history={history} />
        </>
      )}

      {/* Quiz View */}
      {quizStarted && !showResult && (
        <>
          <Timer setShowResult={setShowResult} />
          {filteredQuestions.length > 0 && (
            <>
              <DifficultyFilter
                questions={questions}
                onFilter={setSelectedDifficulty}
                selectedDifficulty={selectedDifficulty}
              />
              <Quiz
                questions={filteredQuestions}
                currentQuestion={currentQuestion}
                setCurrentQuestion={setCurrentQuestion}
                score={score}
                setScore={() => {}}
                setShowResult={setShowResult}
                onAnswer={handleAnswer}
                onBookmark={bookmarkQuestion}
              />
            </>
          )}
        </>
      )}

      {/* Result View */}
      {showResult && (
        <>
          {showReview ? (
            <QuestionReview
              questions={filteredQuestions}
              userAnswers={userAnswers}
              onClose={() => setShowReview(false)}
            />
          ) : (
            <>
              <Result
                score={score}
                totalQuestions={filteredQuestions.length}
                selectedSubject={selectedSubject}
                restartQuiz={restartQuiz}
                onReview={() => setShowReview(true)}
              />
              <Dashboard history={history} />
              <SubjectPerformance history={history} />
            </>
          )}
        </>
      )}

      <Footer />
    </>
  );
}

export default App;