import api from "../_api"

export const getGenres = async () => {
    const { data } = api.get("/genres")
    return data
}