import { useJwt } from "react-jwt"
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

export const logout = async ({ token }) => {
    try {
        const { data } = await api.post("/logout", { token }, { 
            headers: {
                Authorization: `Bearer ${localStorage.getItem("accessToken")}`
            }
         })
         localStorage.removeItem("accessToken", "userInfo");         
         return data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const register = async ({ name, email, password }) => {
    try {
        const { data } = await api.post("/register", { name, email, password })
        return data
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const useDecodeToken = (token) => {
    const validToken = (typeof token === 'string' && token.length > 0) ? token : null; // Token = null jika invalid
    
    const { decodedToken, isExpired } = useJwt(validToken);
    // Try-catch dihapus karena react-jwt sudah ada in-built error state
    return { decodedToken, isExpired };
}