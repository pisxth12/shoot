import React, { useState } from 'react';
import './css/auth.css';

const LoginUser = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Email:", email);
        console.log("Password:", password);
    };

    return (
        <div className="login-container ">
            
            <form className="login-form " onSubmit={handleSubmit}>
                
            <div className="logo max-w-[200px] justify-center flex mx-auto">
                <img src="https://cdn.shopify.com/s/files/1/0872/0184/1445/files/shoot_1_200x60@2x.jpg?v=1730025008.webp" alt="" />
            </div>

                <label>Email</label>
                <input 
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    placeholder="Enter your email" 
                    required 
                />

                <label>Password</label>
                <input 
                    type="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    placeholder="Enter your password" 
                    required 
                />

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default LoginUser;
