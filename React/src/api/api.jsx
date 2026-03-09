import axios from "axios";


const api = axios.create({
    baseURL: 'http://workhub.p-e.kr',
    withCredentials: true,
});


export default api;