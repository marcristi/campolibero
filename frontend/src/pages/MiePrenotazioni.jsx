import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../AuthContext";
import { API_URL } from "../api";

export default function MiePrenotazioni() {
  const { utente, token } = useContext(AuthContext);

  const [prenotazioni, setPrenotazioni] = useState([]);
  const [errore, setErrore] = useState("");

  useEffect(() => {
    async function caricaPrenotazioni() {
      try {
        const risposta = await fetch(API_URL + "/prenotazioni/mie", {
          headers: { Authorization: "Bearer " + token },
        });
        const dati = await risposta.json();

        if (risposta.ok) {
          setPrenotazioni(dati);
        } else {
          setErrore(dati.messaggio);
        }
      } catch (problema) {
        console.log(problema);
        setErrore("Impossibile contattare il server");
      }
    }

    if (token) {
      caricaPrenotazioni();
    }
  }, [token]);

  async function annulla(idPrenotazione) {
    setErrore("");

    try {
      const risposta = await fetch(API_URL + "/prenotazioni/" + idPrenotazione, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
      });
      const dati = await risposta.json();

      if (risposta.ok) {
        setPrenotazioni(prenotazioni.filter((p) => p._id !== idPrenotazione));
      } else {
        setErrore(dati.messaggio);
      }
    } catch (problema) {
      console.log(problema);
      setErrore("Impossibile contattare il server");
    }
  }

  if (!utente) {
    return <p>Devi accedere per vedere le tue prenotazioni.</p>;
  }

  return (
    <div>
      <h2>Le mie prenotazioni</h2>

      {errore && <p className="errore">{errore}</p>}
      {prenotazioni.length === 0 && <p>Non hai ancora prenotazioni.</p>}

      {prenotazioni.map((p) => (
        <div key={p._id} className="riga">
          <span>
            <strong>{p.campo ? p.campo.nome : "Campo eliminato"}</strong> · {p.data} · {p.ora}:00
          </span>
          <button onClick={() => annulla(p._id)}>Annulla</button>
        </div>
      ))}
    </div>
  );
}