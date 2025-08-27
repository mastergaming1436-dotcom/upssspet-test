import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";

const TESTS = {
  "Paper 1 (28 Oct 2023 Shift-1)": {
    duration: 120,
    totalQuestions: 20,
    negative: 0.25,
    questions: [
      {
        id: 1,
        text: "भारत का पहला उपग्रह कौन-सा था?",
        options: [
          { key: "a", label: "आर्यभट्ट" },
          { key: "b", label: "भास्कर" },
          { key: "c", label: "रोहिणी" },
          { key: "d", label: "इनसैट" }
        ],
        answer: "a",
      },
      {
        id: 2,
        text: "शिवाजी की मृत्यु किस वर्ष हुई थी?",
        options: [
          { key: "a", label: "1680" },
          { key: "b", label: "1674" },
          { key: "c", label: "1655" },
          { key: "d", label: "1666" }
        ],
        answer: "a",
      }
    ],
  },
};

export default function UPSSSPETTestApp() {
  const [selectedTest] = useState("Paper 1 (28 Oct 2023 Shift-1)");
  const [timeLeft, setTimeLeft] = useState(TESTS[selectedTest].duration * 60);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [started, setStarted] = useState(false);

  const { duration, totalQuestions, negative, questions } = TESTS[selectedTest];

  useEffect(() => {
    if (!started || submitted) return;
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitted, timeLeft]);

  const handleSelect = (qid, key) => {
    if (answers[qid]) return;
    setAnswers((a) => ({ ...a, [qid]: key }));
    if (key === questions.find((q) => q.id === qid).answer) {
      confetti();
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (!started) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>UPSSSPET PYQ Test</h1>
        <button onClick={() => setStarted(true)}>Start Test</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      {!submitted ? (
        <div>
          {questions.map((q) => (
            <div key={q.id} style={{ marginBottom: "20px" }}>
              <h3>{q.id}. {q.text}</h3>
              {q.options.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => handleSelect(q.id, opt.key)}
                  style={{ margin: "5px", display: "block" }}
                >
                  {opt.key.toUpperCase()}. {opt.label}
                </button>
              ))}
            </div>
          ))}
          <button onClick={handleSubmit}>Submit</button>
        </div>
      ) : (
        <h2>Test Completed</h2>
      )}
    </div>
  );
}