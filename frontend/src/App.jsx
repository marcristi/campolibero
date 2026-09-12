import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Campo from "./pages/Campo";
import Login from "./pages/Login";
import MiePrenotazioni from "./pages/MiePrenotazioni";
import Gestore from "./pages/Gestore";

export default function App() {
  return (
    <div>
      <Navbar />

      <div className="contenuto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/campi/:id" element={<Campo />} />
          <Route path="/login" element={<Login />} />
          <Route path="/mie-prenotazioni" element={<MiePrenotazioni />} />
          <Route path="/gestore" element={<Gestore />} />
        </Routes>
      </div>
    </div>
  );
}