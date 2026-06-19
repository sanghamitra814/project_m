import { useEffect, useState } from "react";

function Timer({ setShowResult }) {
  const [timeLeft, setTimeLeft] = useState(59);

  useEffect(() => {
    if (timeLeft === 0) {
      setShowResult(true);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, setShowResult]);

  return (
    <div>
      <h3>⏱ Time Left: {timeLeft}s</h3>
    </div>
  );
}

export default Timer;