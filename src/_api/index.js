import axios from "axios"

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api", // TODO: simpan di .env!
    // Original: "http://127.0.0.1:8000/api"
    // Hosted: "https://akmal-bc.karyakreasi.id/api"
})

export default api