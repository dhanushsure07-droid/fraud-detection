import axios from "axios";

const BASE = "http://127.0.0.1:5000";

export const api = {
  predict: (transaction) =>
    axios.post(`${BASE}/predict`, { transaction }).then(r => r.data),

  train: (file) => {
    const form = new FormData();
    form.append("file", file);
    return axios.post(`${BASE}/train`, form).then(r => r.data);
  },

  history: () =>
    axios.get(`${BASE}/history`).then(r => r.data),

  stats: () =>
    axios.get(`${BASE}/stats`).then(r => r.data),
};