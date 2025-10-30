// ProtectedRoute.jsx (Revisi Terakhir)

import { useDecodeToken } from "../_services/auth";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ requiredRole }) {
    const token = localStorage.getItem("accessToken");
    const { decodedToken, isExpired } = useDecodeToken(token); 
    
    // Kasus: Token tidak ada
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Kasus: Token ada, tetapi decodedToken masih null pada render awal (race condition)
    if (token && decodedToken === null && !isExpired) {
        // Beri waktu untuk useJwt menyelesaikan decoding. Tanpa ini, token dianggap rusak/null!
        // Jika token ada, tetapi belum ada decodedToken dan belum kedaluarsa, kemungkinan sedang proses decoding.
        // Kembalikan null atau loading screen untuk menunggu useJwt selesai.
        return <div>Memeriksa Sesi...</div>; 
    }

    // Kasus: Token kedaluwarsa atau token rusak/null
    if (decodedToken === null || isExpired) {
        const reason = (decodedToken === null) ? "Token rusak" : "Token sudah kedaluwarsa";
        console.error(`Gagal Autentikasi: ${reason}. Menghapus token...`);
        
        localStorage.removeItem("accessToken");
        localStorage.removeItem("userInfo");
        
        return <Navigate to="/login" replace />;
    }
    
    // Cek role
    const currentRole = JSON.parse(localStorage.getItem('userInfo'))?.role; 
    if (requiredRole) {
        if (!currentRole || currentRole !== requiredRole) {
            console.warn(`Akses DITOLAK: Role ${currentRole} tidak cocok dengan ${requiredRole}.`);
            
            return <Navigate to="/" replace />; 
        }
    }

    return <Outlet />;
}