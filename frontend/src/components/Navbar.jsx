import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";

export default function Navbar() {
  const { utente, esci } = useContext(AuthContext);
  const navigate = useNavigate();

  function faiLogout() {
    esci();
    navigate("/");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">CampoLibero</Link>

      <div className="menu">
        <Link to="/">Campi</Link>

        {utente && <Link to="/mie-prenotazioni">Le mie prenotazioni</Link>}

        {utente && utente.ruolo === "gestore" && <Link to="/gestore">Area gestore</Link>}

        {utente ? (
          <>
            <span>Ciao {utente.nome}</span>
            <button onClick={faiLogout}>Esci</button>
          </>
        ) : (
          <Link to="/login">Accedi</Link>
        )}
      </div>
    </nav>
  );
}