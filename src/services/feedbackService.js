import api from "./api";

export const getFeedbackQuestions = async () => {
  const response = await api.get("/feedback_questions");
  return response.data.feedback_questions ?? [];
};

export const submitFeedback = async (name, answers) => {
  const response = await api.post("/feedback_answers", {
    name,
    answers,
  });
  return response.data;
};
