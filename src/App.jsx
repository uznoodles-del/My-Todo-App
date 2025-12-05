import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyTodos from "./pages/MyTodos";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      
      <div className="container mx-auto mt-6 px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/mytodos" element={<MyTodos />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
