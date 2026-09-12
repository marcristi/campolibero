import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";
import { API_URL } from "../api";

export default function Login() {
  const { entra } = useContext(AuthContext);
  const navigate = useNavigate();

  const [modo, setModo] = useState("login");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errore, setErrore] = useState("");

  async function inviaForm(evento) {
    evento.preventDefault();
    setErrore("");

    try {
      if (modo === "registrazione") {
        const rispostaRegistrazione = await fetch(API_URL + "/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nome: nome, email: email, password: password }),
        });
        const datiRegistrazione = await rispostaRegistrazione.json();

        if (!rispostaRegistrazione.ok) {
          setErrore(datiRegistrazione.messaggio);
          return;
        }
      }

      const risposta = await fetch(API_URL + "/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password: password }),
      });
      const dati = await risposta.json();

      if (!risposta.ok) {
        setErrore(dati.messaggio);
        return;
      }

      entra(dati.token, dati.utente);
      navigate("/");
    } catch (problema) {
      console.log(problema);
      setErrore("Impossibile contattare il server");
    }
  }

  return (
    <div className="riquadro">
      <h2>{modo === "login" ? "Accedi" : "Registrati"}</h2>

      <form onSubmit={inviaForm}>
        {modo === "registrazione" && (
          <input
            placeholder="Nome"
            value={nome}
            onChange={(evento) => setNome(evento.target.value)}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(evento) => setPassword(evento.target.value)}
          required
        />

        {errore && <p className="errore">{errore}</p>}

        <button type="submit">{modo === "login" ? "Accedi" : "Registrati"}</button>
      </form>

      <button
        className="link"
        onClick={() => setModo(modo === "login" ? "registrazione" : "login")}
      >
        {modo === "login" ? "Non hai un account? Registrati" : "Hai già un account? Accedi"}
      </button>
    </div>
  );
}