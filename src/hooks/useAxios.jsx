import axios from "axios";

const axiosInstance = axios.create({
    baseURL: `https://assignment-11-server-seven-hazel.vercel.app`
})

const useAxios = () => {
    return axiosInstance;
};

export default useAxios;
