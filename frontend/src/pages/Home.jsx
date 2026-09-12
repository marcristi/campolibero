import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../api";

export default function Home() {
  const [campi, setCampi] = useState([]);
  const [caricamento, setCaricamento] = useState(true);
  const [errore, setErrore] = useState("");

  useEffect(() => {
    async function caricaCampi() {
      try {
        const risposta = await fetch(API_URL + "/campi");
        const dati = await risposta.json();

        if (risposta.ok) {
          setCampi(dati);
        } else {
          setErrore(dati.messaggio);
        }
      } catch (problema) {
        console.log(problema);
        setErrore("Impossibile contattare il server");
      }

      setCaricamento(false);
    }

    caricaCampi();
  }, []);

  if (caricamento) {
    return <p>Caricamento dei campi…</p>;
  }

  if (errore) {
    return <p className="errore">{errore}</p>;
  }

  return (
    <div>
      <h2>Campi disponibili</h2>

      {campi.length === 0 && <p>Non c'è ancora nessun campo.</p>}

      <div className="lista-campi">
        {campi.map((campo) => (
          <div key={campo._id} className="card">
            <h3>{campo.nome}</h3>
            <p>{campo.sport}</p>
            <p>{campo.prezzo} € / ora</p>
            <Link to={"/campi/" + campo._id}>Vedi disponibilità</Link>
          </div>
        ))}
      </div>
    </div>
  );
}