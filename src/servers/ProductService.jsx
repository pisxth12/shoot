import axios from 'axios';

const API_URL = "http://localhost:8080/api";

export const getAllProducts = async () => {
    const res = await axios.get(`${API_URL}/products`);
    return res.data;
};

export const addProduct = async (product, token) => {
    const res = await axios.post(`${API_URL}/admin/products`, product, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
};
