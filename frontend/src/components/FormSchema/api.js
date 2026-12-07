import axios from "axios"
const API = axios.create({
    baseURL:"localhost:5001/"
})
export default axios;
