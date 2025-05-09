import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { Auth, Dashboard } from "workflows";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/auth/*' element={<Auth />} />
        <Route path='/dashboard/*' element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
