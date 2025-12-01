import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Dashboard1 from "../pages/Dashboard1/Dashboard1"
import Dashboard2 from "../pages/Dashboard2/Dashboard2";
import Dashboard3 from "../pages/Dashboard3/Dashboard3";
import Dashboard from "../pages/Dashboard1/Dashboard/Dashboard";


function Routing() {
  return (
       <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard1 />} />
		     <Route path="/Dashboard2" element={<Dashboard2 />} />
         <Route path="/Dashboard3" element={<Dashboard3 />} />
       <Route path="/Dashboarde" element={<Dashboard />} />

      </Routes>
     </BrowserRouter>

  );
}

export default Routing;
