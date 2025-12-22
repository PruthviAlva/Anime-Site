import axios from 'axios';

//axios.create() creates a custom Axios instance and accepts a configuration object
const api = axios.create({
    //baseURL sets a default base URL for all API requests made using this instance
    baseURL: 'http://localhost:8089/api/'
});

api.interceptors.request.use(
    (req) => {
        const token = localStorage.getItem('token');
        if (token) {
            req.headers.Authorization = `Bearer ${token}`;
        }
        return req;
    }
);

export default api;