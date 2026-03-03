import axios from "axios";
import baseUrl from "../baseurl";

const api = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-type":"application/json"
  }
})
export default api;

//react-toastify