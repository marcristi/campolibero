import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../AuthContext";
import { API_URL } from "../api";
import { socket } from "../socket";

const ORE = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];

export default function Campo() {
  const { id } = useParams();
  const { utente, token } = useContext(AuthContext);

  const oggi = new Date().toISOString().split("T")[0];

  const [campo, setCampo] = useState(null);
  const [data, setData] = useState(oggi);
  const [oreOccupate, setOreOccupate] = useState([]);
  const [messaggio, setMessaggio] = useState("");
  const [errore, setErrore] = useState("");

  // 1. Carica i dati del campo (una volta sola)
  useEffect(() => {
    async function caricaCampo() {
      try {
        const risposta = await fetch(API_URL + "/campi/" + id);
        const dati = await risposta.json();

        if (risposta.ok) {
          setCampo(dati);
        } else {
          setErrore(dati.messaggio);
        }
      } catch (problema) {
        console.log(problema);
        setErrore("Impossibile contattare il server");
      }
    }

    caricaCampo();
  }, [id]);

  // 2. Carica le ore occupate e ascolta gli aggiornamenti in tempo reale
  useEffect(() => {
    async function caricaOre() {
      try {
        const risposta = await fetch(API_URL + "/prenotazioni/campo/" + id + "?data=" + data);
        const dati = await risposta.json();

        if (risposta.ok) {
          setOreOccupate(dati);
        }
      } catch (problema) {
        console.log(problema);
        setErrore("Impossibile contattare il server");
      }
    }

    caricaOre();

    socket.on("prenotazioni-aggiornate", caricaOre);

    return () => {
      socket.off("prenotazioni-aggiornate", caricaOre);
    };
  }, [id, data]);

  async function prenota(ora) {
    setMessaggio("");
    setErrore("");

    try {
      const risposta = await fetch(API_URL + "/prenotazioni", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ campo: id, data: data, ora: ora }),
      });
      const dati = await risposta.json();

      if (risposta.ok) {
        setMessaggio("Prenotazione confermata alle " + ora + ":00");
        setOreOccupate([...oreOccupate, ora]);
      } else {
        setErrore(dati.messaggio);
      }
    } catch (problema) {
      console.log(problema);
      setErrore("Impossibile contattare il server");
    }
  }

  if (!campo) {
    return <p>{errore ? errore : "Caricamento…"}</p>;
  }

  return (
    <div>
      <h2>{campo.nome}</h2>
      <p>
        {campo.sport} · {campo.prezzo} € / ora
      </p>

      <label>
        Data:{" "}
        <input
          type="date"
          value={data}
          min={oggi}
          onChange={(evento) => setData(evento.target.value)}
        />
      </label>

      {!utente && <p>Accedi per poter prenotare.</p>}
      {messaggio && <p className="ok">{messaggio}</p>}
      {errore && <p className="errore">{errore}</p>}

      <div className="griglia-ore">
        {ORE.map((ora) => {
          const occupata = oreOccupate.includes(ora);

          return (
            <button
              key={ora}
              className={occupata ? "ora occupata" : "ora libera"}
              disabled={occupata || !utente}
              onClick={() => prenota(ora)}
            >
              {ora}:00
            </button>
          );
        })}
      </div>
    </div>
  );
}