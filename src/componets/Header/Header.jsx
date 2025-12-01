import React, { useState } from "react";
import './Header.css'
import Large from '../../assets/Large Input.svg'


function Header() {
  const [search, setSearch] = useState("");

  return (
    <>
      <div className="flex gap-115 p-5">
        <div className="">
          <p1 className="hi">Hi Andrei,</p1>
          <h1 className="header">Welcome to Venus!</h1>
        </div>
        <div className="Search">
          <img src={Large} alt="" />
        </div>

      </div>


  
     
    </>
  );
}

export default Header;



