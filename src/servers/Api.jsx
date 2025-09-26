import axios from 'axios';
import React from 'react'

const API_URL = "http://localhost:8080/api/users";

export const registerUser = async (user)=>{
    try{
        const res = await axios.post(`${API_URL}/register`,user);
        return res.data;
    }catch(error){
        throw error.response?.data || error;
    }
};

export const loginUser = async (user) =>{
    try{
        const res = await axios.post(`${API_URL}/login`,user);
        return res.data;
    }catch(error){
        throw error.response?.data || error;
        
    }
};