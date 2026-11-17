
import React, { useEffect, useState } from "react";
import {
  getFeedbackQuestions,
  submitFeedback,
} from "../services/feedbackService";

function FeedBack() {
  const [name, setName] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getFeedbackQuestions()
      .then((data) => {
        setQuestions(data);
        const existing = {};
        data.forEach((q) => {
          existing[q.id] = q.answer_text || "";
        });
        setAnswers(existing);
      })
      .catch((err) =>
        setError(err.response?.data?.error || "Could not load questions")
      )
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const submittedAnswers = questions
      .filter((q) => (answers[q.id] || "").trim())
      .map((q) => ({
        question_id: q.id,
        answer_text: answers[q.id].trim(),
      }));

    if (!submittedAnswers.length) {
      setError("Please answer at least one question.");
      return;
    }

    setSubmitting(true);
    try {
      await submitFeedback(name.trim(), submittedAnswers);
      alert("Feedback submitted successfully!");
    } catch (err) {
      setError(err.response?.data?.error || "Feedback submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-4">
      <h4 className="brand-title mb-4">Feedback</h4>

      {loading && <p>Loading questions...</p>}
      {error && <p className="text-danger">{error}</p>}

      {!loading && (
        <form onSubmit={handleSubmit} style={{ maxWidth: 700 }}>
          <div className="mb-3">
            <label className="form-label">Your Name (optional)</label>
            <input
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>

          {questions.map((q) => (
            <div className="mb-4" key={q.id}>
              <label className="form-label fw-semibold">
                {q.question_text}
              </label>
              {q.description && (
                <p className="text-secondary small">{q.description}</p>
              )}
              <textarea
                className="form-control"
                rows="4"
                value={answers[q.id] || ""}
                onChange={(e) =>
                  setAnswers((old) => ({
                    ...old,
                    [q.id]: e.target.value,
                  }))
                }
                placeholder="Write your answer..."
              />
            </div>
          ))}

          {!questions.length && <p>No feedback questions available.</p>}

          <button
            className="btn btn-primary"
            type="submit"
            disabled={submitting || !questions.length}
          >
            {submitting ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      )}
    </div>
  );
}

export default FeedBack;
