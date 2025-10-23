import {api} from "../_api";

export const getAuthors = async () => {
    const { data } = await api.get("/authors")
    return data.data
};

export const showAuthor = async (id) => {
    try {
        const { data } = await api.get(`/authors/${id}`)
        return data.data
    } catch (error) {
        console.log(error)
        throw error
    }
};

export const createAuthor = async (data) => {
    try {
        const response = await api.post("/authors", data)
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
};

export const updateAuthor = async (data, id) => {
    try {
        const response = await api.post(`/authors/${id}`, data)
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
};

export const deleteAuthor = async (id) => {
    try {
        await api.delete(`/authors/${id}`)
    } catch (error) {
        console.log(error)
        throw error
    }
};