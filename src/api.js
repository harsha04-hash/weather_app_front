import axios from 'axios';

// If VITE_API_BASE_URL is set (e.g., in production on Vercel), Axios will use that.
// In local dev, Vite proxy will handle '/api' to the backend, so baseURL can be empty.
const baseURL = import.meta.env.VITE_API_BASE_URL || 'https://weather-app-back-qif7.onrender.com';

const api = axios.create({ 
  baseURL,
  withCredentials: false, // Enable if you need to send cookies
  headers: {
    'Content-Type': 'application/json',
  }
});

export default api;
