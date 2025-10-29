import { api } from "../_api";

export const getTransactions = async () => {
    const { data } = await api.get("/transactions", {
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("accessToken")}`
        }
    })
    return data.data
}

export const createTransaction = async (data) => {
    try {
        const response = await api.post("/transactions", data, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("accessToken")}`
            }
        })
        return response.data
    } catch (error) {
        console.log(error)
        throw error
    }
}