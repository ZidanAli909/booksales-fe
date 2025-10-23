import {api} from "../_api"

export const getGenres = async () => {
    const { data } = await api.get("/genres")
    return data.data
}

export const createGenre = async (data) => {
    try {
        const response = await api.post("/genres", data)
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}