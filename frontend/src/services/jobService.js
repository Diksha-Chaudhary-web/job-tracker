import api from "./api";

export async function fetchJobs() {
  const response = await api.get("/jobs");
  return response.data;
}

export async function createJob(formData) {
  const response = await api.post("/jobs", formData);
  return response.data;
}

export async function updateJob(id, formData) {
  const response = await api.put(`/jobs/${id}`, formData);
  return response.data;
}

export async function deleteJob(id) {
  const response = await api.delete(`/jobs/${id}`);
  return response.data;
}
