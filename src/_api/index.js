// import axios from "axios"


// const url = "http://127.0.0.1:8000"

// export const API  = axios.create({
//   baseURL: `${url}/api`, // Tulis API (local)yang telah dibangun
// })

import axios from "axios";

const url = "http://127.0.0.1:8000"

export const API  = axios.create({
  baseURL: `${url}/api`,
  headers: {
    "Content-Type": "application/json",
  },
})

// exportconst API = axios.create({
//   baseURL: "http://127.0.0.1:8000/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// Interceptor: Cek token SETIAP KALI mau request
API.interceptors.request.use(
  (config) => {
    // PENTING: Gunakan "accessToken" sesuai kode Login Anda
    const token = localStorage.getItem("accessToken");
    
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// PENTING: Gunakan export default agar sesuai request Anda
export default API;

