import axiosInstance from "axios";
import { toast } from "react-toastify";

const axios = axiosInstance.create({
  baseURL: import.meta.env.VITE_DATABASE_API,
  headers: {
    "Content-Type": "application/json",
  },
});

axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    const accessToken = token;

    if (accessToken) {
      config.headers["EmpowerToken"] = accessToken;
    } else {
      toast.error("Invalid Empower Token");
    }

    return config;
  },
  (err: Error) => {
    return Promise.reject(err);
  }
);

export default axios;

// import axiosInstance from "axios";

// const axios = axiosInstance.create({
//   baseURL: import.meta.env.VITE_DATABASE_API,
// });

// export default axios;
