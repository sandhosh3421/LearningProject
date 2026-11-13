import axios from "axios";

const api = axios.create({
    baseURL: 'https://bdc-lyrics.vercel.app/api/v1',
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;