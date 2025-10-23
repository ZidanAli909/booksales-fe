import {api} from "../_api"

export const getGenres = async () => {
    const { data } = await api.get("/genres")
    return data.data
}

export const showGenre = async (id) => {
    try {
        const { data } = await api.get(`/genres/${id}`)
        return data.data
    } catch (error) {
        console.log(error)
        throw error
    }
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

export const updateGenre = async (data, id) => {
    try {
        const response = await api.post(`/genres/${id}`, data)
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const deleteGenre = async (id) => {
    try {
        await api.delete(`/genres/${id}`)
    } catch (error) {
        console.log(error)
        throw error
    }
}