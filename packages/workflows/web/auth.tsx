import React from "react";
import { Routes, Route } from "react-router-dom";
import { Login } from "@repo/ui";

interface authInterface {
  // Define your interface properties here
}

const auth: React.FC<authInterface> = () => {
  return (
    <Routes>
      <Route path='/' element={<Login />} />
      {/* <Route path='/set-password' element={<Button />} /> */}
      <Route path='/email-screen' element={<div>EmailScreen</div>} />
      <Route path='/reset-password' element={<div>ResetPassword</div>} />
    </Routes>
  );
};

export default auth;
