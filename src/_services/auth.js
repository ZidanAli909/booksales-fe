import { api } from "../_api"

export const login = async ({ email, password }) => {
    try {
        const { data } = await api.post("/login", { email, password })
        return data
    } catch (error) {
        console.log(error)
        throw error
    }
}