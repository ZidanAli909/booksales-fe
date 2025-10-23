import axios from "axios"

// Original: "http://127.0.0.1:8000"
// Hosted: "https://akmal-bc.karyakreasi.id"

export const url = "http://127.0.0.1:8000" // TODO: simpan di .env!

export const storage = `${url}/storage`

export const api = axios.create({
    baseURL: `${url}/api`,
})