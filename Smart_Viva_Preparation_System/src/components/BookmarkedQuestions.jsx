import { useState, useEffect } from "react";

function BookmarkedQuestions() {
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookmarks")) || [];
    setBookmarks(saved);
  }, []);

  const removeBookmark = (idx) => {
    const updated = bookmarks.filter((_, i) => i !== idx);
    setBookmarks(updated);
    localStorage.setItem("bookmarks", JSON.stringify(updated));
  };

  const clearAll = () => {
    if (window.confirm("Clear all bookmarks?")) {
      setBookmarks([]);
      localStorage.removeItem("bookmarks");
    }
  };

  if (bookmarks.length === 0) {
    return (
      <div className="bookmarked">
        <h2>🔖 Bookmarked Questions</h2>
        <p>No bookmarked questions yet. Bookmark questions while taking quizzes!</p>
      </div>
    );
  }

  return (
    <div className="bookmarked">
      <h2>🔖 Bookmarked Questions ({bookmarks.length})</h2>
      
      <div className="bookmarks-list">
        {bookmarks.map((q, idx) => (
          <div key={idx} className="bookmark-card">
            <div className="bookmark-header">
              <h4>{q.question}</h4>
              <span className="bookmark-difficulty">{q.difficulty}</span>
            </div>
            
            <div className="bookmark-options">
              {q.options.map((opt, i) => (
                <div key={i} className="bookmark-option">
                  {opt} {opt === q.answer && "✓"}
                </div>
              ))}
            </div>

            <button 
              className="remove-btn"
              onClick={() => removeBookmark(idx)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <button className="clear-all-btn" onClick={clearAll}>Clear All</button>
    </div>
  );
}

export default BookmarkedQuestions;