import {api} from "../_api";

export const getAuthors = async () => {
    const { data } = await api.get("/authors")
    return data.data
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