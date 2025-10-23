import {api} from "../_api"

export const getBooks = async () => {
    const { data } = await api.get("/books")
    return data.data
}

export const showBook = async (id) => {
    try {
        const { data } = await api.get(`/books/${id}`)
        return data.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const createBook = async (data) => {
    try {
        const response = await api.post("/books", data)
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const updateBook = async (data, id) => {
    try {
        const response = await api.post(`/books/${id}`, data)
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const deleteBook = async (id) => {
    try {
        await api.delete(`/books/${id}`)
    } catch (error) {
        console.log(error)
        throw error
    }
}