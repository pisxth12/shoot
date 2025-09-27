import axios from 'axios';

const API_URL = "http://localhost:8080/api/auth";

export const registerUser = async (user) => {
    try {
        const res = await axios.post(`${API_URL}/register`, user);
        return res.data;
    } catch (error) {
        throw error.response?.data || error;
    }
};

export const loginUser = async (user) => {
    try {
        const res = await axios.post(`${API_URL}/login`, user);
        return res.data; // expects { token, role }
    } catch (error) {
        throw error.response?.data || error;
    }
};
