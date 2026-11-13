
import React, { useState } from "react";
import api from "../services/api";

function FeedBack() {
  const [name, setName] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const questionId = 1;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !answer.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      await api.post("/feedback_answers", {
        name: name.trim(),
        answers: [
          {
            question_id: questionId,
            answer_text: answer.trim(),
          },
        ],
      });

      alert("Feedback submitted successfully!");
      setName("");
      setAnswer("");
    } catch (error) {
      console.error("Feedback error:", error.response?.data || error);
      alert(
        error.response?.data?.error ||
        "Feedback submission failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="p-3 border-bottom mb-4">
        <h4>Feedback</h4>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mx-auto"
        style={{ maxWidth: "700px" }}
      >
        <div className="mb-4">
          <div className="d-flex align-items-center gap-3 mb-2">
            <i className="bi bi-person-circle" style={{ fontSize: "40px" }}></i>
            <div>
              <label htmlFor="name" className="form-label fw-semibold mb-0">
                Your Name *
              </label>
              <p className="text-danger small mb-0">Name (Required)</p>
            </div>
          </div>

          <input
            type="text"
            id="name"
            className="form-control"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="answer" className="form-label fw-semibold">
            How was your experience with SongBook?
          </label>

          <textarea
            id="answer"
            className="form-control"
            rows="4"
            placeholder="Write your feedback here"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default FeedBack;
