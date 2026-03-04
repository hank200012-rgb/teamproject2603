import axios from "axios";


const api = axios.create({
    baseURL: 'http://54.180.240.76/',
    withCredentials: true,
});


export default api;