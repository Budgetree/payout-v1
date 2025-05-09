import React from "react";
import { Routes, Route } from "react-router-dom";
import { Dashboard } from "@repo/ui";

interface authInterface {
  // Define your interface properties here
}

const dashboard: React.FC<authInterface> = () => {
  return (
    <Routes>
      <Route path='/' element={<Dashboard />} />
      <Route path='/payout-signle' element={<div>payut</div>} />
    </Routes>
  );
};

export default dashboard;
