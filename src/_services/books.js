import api from "../_api"

export const getBooks = async () => {
    const { data } = await api.get("/books")
    return data.data
}

export const createBook = async (data) => {
    try {
        const response = await api.post("/books", data)
        return response
    } catch (error) {
        console.log(error);
        throw error
    }
}