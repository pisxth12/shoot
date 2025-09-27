import React, { useState } from 'react';
import axios from 'axios';

const RegisterForm = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (form.password !== form.confirm_password) {
      setMessage("❌ Password and Confirm Password do not match");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/api/users", {
        username: form.username,
        email: form.email,
        password: form.password,
        role: "USER"
      });
      setMessage("✅ User registered successfully");
    } catch (err) {
      if (err.response) {
        setMessage("❌ " + err.response.data);
      } else {
        setMessage("❌ " + err.message);
      }
    }
  };

  return (
    <div className='form font-sans flex items-center justify-center h-screen'>
      <form onSubmit={handleSubmit} className='w-[400px] h-fit flex flex-col gap-4 bg-red-400 rounded-lg p-5'>
        <div className="logo flex justify-center">
          <img src="https://shoot-xyz.online/cdn/shop/files/shoot_1.jpg?v=1730025008&width=225" alt="" />
        </div>

        <div className="input-content flex flex-col">
          <label className='font-bold text-lg'>Username</label>
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            className='py-2 rounded-md'
            type="text"
            placeholder='Enter username...'
          />
        </div>

        <div className="input-content flex flex-col">
          <label className='font-bold text-lg'>Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className='py-2 rounded-md'
            type="email"
            placeholder='Enter email...'
          />
        </div>

        <div className="input-content flex flex-col">
          <label className='font-bold text-lg'>Password</label>
          <input
            name="password"
            value={form.password}
            onChange={handleChange}
            className='py-2 rounded-md'
            type="password"
            placeholder='Enter password...'
          />
        </div>

        <div className="input-content flex flex-col">
          <label className='font-bold text-lg'>Confirm Password</label>
          <input
            name="confirm_password"
            value={form.confirm_password}
            onChange={handleChange}
            className='py-2 rounded-md'
            type="password"
            placeholder='Enter confirm password...'
          />
        </div>

        {message && <p className='text-center text-white'>{message}</p>}

        <div className="btn-content flex justify-center">
          <button type='submit' className='px-5 py-2 bgPIN rounded-md'>Register</button>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
