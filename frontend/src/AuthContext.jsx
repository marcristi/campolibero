import { createContext, useState } from "react";

// 1. Creiamo il contesto: è la "scatola" che conterrà i dati dell'utente
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null);

// 2. Legge l'utente salvato nel browser (se c'è)
function leggiUtenteSalvato() {
  const testo = localStorage.getItem("utente");

  if (testo) {
    return JSON.parse(testo);
  }

  return null;
}

// 3. Legge il token salvato nel browser (se c'è)
function leggiTokenSalvato() {
  const testo = localStorage.getItem("token");

  if (testo) {
    return testo;
  }

  return "";
}

// 4. Il componente che mette i dati dentro la scatola
export function AuthProvider(props) {
  const [utente, setUtente] = useState(leggiUtenteSalvato());
  const [token, setToken] = useState(leggiTokenSalvato());

  // Chiamata dopo un login riuscito
  function entra(nuovoToken, nuovoUtente) {
    setToken(nuovoToken);
    setUtente(nuovoUtente);
    localStorage.setItem("token", nuovoToken);
    localStorage.setItem("utente", JSON.stringify(nuovoUtente));
  }

  // Chiamata quando l'utente clicca "Esci"
  function esci() {
    setToken("");
    setUtente(null);
    localStorage.removeItem("token");
    localStorage.removeItem("utente");
  }

  // Questo è ciò che tutte le pagine potranno leggere
  const valore = { utente, token, entra, esci };

  return (
    <AuthContext.Provider value={valore}>
      {props.children}
    </AuthContext.Provider>
  );
}