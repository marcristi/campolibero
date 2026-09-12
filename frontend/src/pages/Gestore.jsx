import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../AuthContext";
import { API_URL } from "../api";
import { socket } from "../socket";

export default function Gestore() {
  const { utente, token } = useContext(AuthContext);

  const [campi, setCampi] = useState([]);
  const [prenotazioni, setPrenotazioni] = useState([]);

  const [nome, setNome] = useState("");
  const [sport, setSport] = useState("calcetto");
  const [prezzo, setPrezzo] = useState("");

  const [messaggio, setMessaggio] = useState("");
  const [errore, setErrore] = useState("");

  async function caricaCampi() {
    const risposta = await fetch(API_URL + "/campi");
    const dati = await risposta.json();

    if (risposta.ok) {
      setCampi(dati);
    }
  }

  async function caricaPrenotazioni() {
    const risposta = await fetch(API_URL + "/prenotazioni", {
      headers: { Authorization: "Bearer " + token },
    });
    const dati = await risposta.json();

    if (risposta.ok) {
      setPrenotazioni(dati);
    }
  }

  useEffect(() => {
    if (!token) {
      return;
    }

    caricaCampi();
    caricaPrenotazioni();

    socket.on("prenotazioni-aggiornate", caricaPrenotazioni);

    return () => {
      socket.off("prenotazioni-aggiornate", caricaPrenotazioni);
    };
  }, [token]);

  async function creaCampo(evento) {
    evento.preventDefault();
    setMessaggio("");
    setErrore("");

    const risposta = await fetch(API_URL + "/campi", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ nome: nome, sport: sport, prezzo: Number(prezzo) }),
    });
    const dati = await risposta.json();

    if (risposta.ok) {
      setMessaggio("Campo creato");
      setNome("");
      setPrezzo("");
      caricaCampi();
    } else {
      setErrore(dati.messaggio);
    }
  }

  async function eliminaCampo(idCampo) {
    if (!window.confirm("Eliminare il campo e tutte le sue prenotazioni?")) {
      return;
    }

    const risposta = await fetch(API_URL + "/campi/" + idCampo, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token },
    });
    const dati = await risposta.json();

    if (risposta.ok) {
      setMessaggio("Campo eliminato");
      caricaCampi();
      caricaPrenotazioni();
    } else {
      setErrore(dati.messaggio);
    }
  }

  async function annullaPrenotazione(idPrenotazione) {
    const risposta = await fetch(API_URL + "/prenotazioni/" + idPrenotazione, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token },
    });
    const dati = await risposta.json();

    if (risposta.ok) {
      caricaPrenotazioni();
    } else {
      setErrore(dati.messaggio);
    }
  }

  if (!utente || utente.ruolo !== "gestore") {
    return <p>Questa pagina è riservata al gestore.</p>;
  }

  return (
    <div>
      <h2>Area gestore</h2>

      {messaggio && <p className="ok">{messaggio}</p>}
      {errore && <p className="errore">{errore}</p>}

      <div className="riquadro">
        <h3>Nuovo campo</h3>
        <form onSubmit={creaCampo}>
          <input
            placeholder="Nome del campo"
            value={nome}
            onChange={(evento) => setNome(evento.target.value)}
            required
          />

          <select value={sport} onChange={(evento) => setSport(evento.target.value)}>
            <option value="calcetto">Calcetto</option>
            <option value="padel">Padel</option>
            <option value="tennis">Tennis</option>
            <option value="basket">Basket</option>
          </select>

          <input
            type="number"
            placeholder="Prezzo all'ora"
            value={prezzo}
            onChange={(evento) => setPrezzo(evento.target.value)}
            required
          />

          <button type="submit">Crea campo</button>
        </form>
      </div>

      <h3>I campi</h3>
      {campi.map((campo) => (
        <div key={campo._id} className="riga">
          <span>
            <strong>{campo.nome}</strong> · {campo.sport} · {campo.prezzo} €
          </span>
          <button onClick={() => eliminaCampo(campo._id)}>Elimina</button>
        </div>
      ))}

      <h3>Tutte le prenotazioni</h3>
      {prenotazioni.length === 0 && <p>Nessuna prenotazione.</p>}

      {prenotazioni.map((p) => (
        <div key={p._id} className="riga">
          <span>
            <strong>{p.campo ? p.campo.nome : "Campo eliminato"}</strong> · {p.data} · {p.ora}:00 ·{" "}
            {p.utente ? p.utente.nome : "utente eliminato"}
          </span>
          <button onClick={() => annullaPrenotazione(p._id)}>Annulla</button>
        </div>
      ))}
    </div>
  );
}