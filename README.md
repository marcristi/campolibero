# CampoLibero

Web app per prenotare campi sportivi a ore. I giocatori vedono i campi disponibili, scelgono giorno e ora e prenotano; il gestore aggiunge o rimuove i campi e vede tutte le prenotazioni. Gli orari occupati si aggiornano in tempo reale su tutti i browser aperti, senza ricaricare la pagina.

Progetto di gruppo realizzato per l'esame di Fondamenti di web, Politecnico di Bari. Ho sviluppato la maggior parte del codice, sia del frontend sia del backend.

## Tecnologie

| Parte | Tecnologie |
| --- | --- |
| Frontend | React 19, Vite, React Router (HashRouter) |
| Backend | Node.js, Express 5, API REST |
| Database | MongoDB con Mongoose |
| Autenticazione | JWT, password cifrate con bcrypt |
| Tempo reale | Socket.IO |
| Documentazione API | Swagger (OpenAPI), su `/api-docs` |
| Pubblicazione | backend su Render |

## Funzionalità

- Registrazione e accesso con token JWT; due ruoli: **giocatore** e **gestore**
- Elenco dei campi con sport e prezzo orario
- Prenotazione di un'ora tra le 9 e le 22, con controlli lato server: niente date passate, niente doppie prenotazioni sulla stessa ora (risposta `409 Conflict`)
- Pagina "Le mie prenotazioni" con cancellazione
- Area gestore: creazione ed eliminazione dei campi, elenco di tutte le prenotazioni
- Aggiornamento in tempo reale: quando qualcuno prenota o cancella, il server invia un evento Socket.IO e le pagine aperte ricaricano gli orari

## Struttura

```
backend/
  index.js          avvio del server, Express e Socket.IO
  routes/           definizione degli endpoint
  controllers/      logica di ogni endpoint
  models/           schemi Mongoose (Utente, Campo, Prenotazione)
  middlewares/      verifica del token e del ruolo gestore
  swagger.js        documentazione delle API
frontend/
  src/pages/        Home, Campo, Login, MiePrenotazioni, Gestore
  src/components/   Navbar
  src/AuthContext.jsx  stato dell'utente collegato
  src/api.js        indirizzo del backend
```

## API principali

| Metodo | Percorso | Accesso | Cosa fa |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | pubblico | registra un utente |
| POST | `/api/auth/login` | pubblico | restituisce il token JWT |
| GET | `/api/campi` | pubblico | elenco dei campi |
| POST | `/api/campi` | gestore | crea un campo |
| DELETE | `/api/campi/:id` | gestore | elimina un campo |
| GET | `/api/prenotazioni/campo/:campoId?data=` | pubblico | ore occupate in un giorno |
| GET | `/api/prenotazioni/mie` | utente | prenotazioni dell'utente |
| GET | `/api/prenotazioni` | gestore | tutte le prenotazioni |
| POST | `/api/prenotazioni` | utente | crea una prenotazione |
| DELETE | `/api/prenotazioni/:id` | utente | cancella una prenotazione |

La documentazione completa e provabile è su `/api-docs`.

## Avvio in locale

Servono Node.js e un database MongoDB (locale o Atlas).

**Backend**

```bash
cd backend
npm install
```

Crea un file `backend/.env`:

```
MONGODB_URI=mongodb://localhost:27017/campolibero
JWT_SECRET=una-stringa-segreta-lunga
PORT=3000
```

Poi:

```bash
npm run dev
```

**Frontend**

In `frontend/src/api.js` e `frontend/src/socket.js` usa l'indirizzo `http://localhost:3000`, poi:

```bash
cd frontend
npm install
npm run dev
```

## Autore

Marco Pio Cristiano · [GitHub](https://github.com/marcristi)
