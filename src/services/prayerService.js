import api from "./api";

export const getPrayerRequests = async () => {
  const response = await api.get("/prayer_requests");
  return response.data.prayer_requests ?? [];
};

export const submitPrayerRequest = async (request) => {
  const response = await api.post("/prayer_requests", {
    prayer_request: request,
  });
  return response.data;
};

export const deletePrayerRequest = async (id) => {
  await api.delete(`/prayer_requests/${id}`);
};
