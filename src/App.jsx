import React, { useContext, useState } from "react";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import SearchBar from "./components/SearchBar";
import UseContext, { MyContext } from "./context/UseContext";
import Products from "./components/Products";
import LoginUser from "./auth/LoginUser";

const App = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  
  return (
    <UseContext>
      <BrowserRouter>
        <NavBar setSearchOpen={setSearchOpen} />
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/authentication" element={<LoginUser/>}/>
        </Routes>
        {searchOpen && <SearchBar setSearchOpen={setSearchOpen} />}
      </BrowserRouter>
    </UseContext>
  )
};

export default App;
