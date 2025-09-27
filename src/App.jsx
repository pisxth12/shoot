import React, { useContext, useState } from "react";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import SearchBar from "./components/SearchBar";
import UseContext, { MyContext } from "./context/UseContext";
import Products from "./components/Products";

import LoginForm from "./auth/LoginForm";
import RegisterForm from "./auth/RegisterForm";
import AddProduct from "./admin/AddProduct";
import CartOffcavas from "./components/CartOffcavas";


const App = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  
  return (
    <UseContext>
      <BrowserRouter>
        <NavBar setSearchOpen={setSearchOpen} />
        <CartOffcavas/>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/authentication" element={<LoginForm/>}/>
          <Route path="/admin" element={<AddProduct/>}/>
        </Routes>
        {searchOpen && <SearchBar setSearchOpen={setSearchOpen} />}
      </BrowserRouter>
    </UseContext>
  )
};

export default App;




