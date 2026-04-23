import axios from 'axios';

const Api = axios.create({
   baseURL: import.meta.env.VITE_API_URL || 'https://dansco-tech-backend-1.onrender.com/api',
  withCredentials: true, 
});

export default Api;
