import api from "./axios";

export const getAllWords = () => api.get("/words");
export const createWord = (data) => api.post("/words", data);
export const getWordById = (id) => api.get(`/words/${id}`);
export const updateWord = (id, data) => api.put(`/words/${id}`, data);
export const deleteWord = (id) => api.delete(`/words/${id}`);
