import axios from "axios";

// Automatically pick API URL from environment variable
const API_URL = process.env.REACT_APP_API_URL;

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // for cookies/auth
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;