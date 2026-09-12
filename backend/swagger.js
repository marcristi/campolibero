// Descrizione delle nostre API in formato OpenAPI 3.0.
// È un normale oggetto JavaScript che esportiamo.

const swaggerDocument = {
  openapi: "3.0.0",

  info: {
    title: "API CampoLibero",
    version: "1.0.0",
    description:
      "API REST per la prenotazione di campi sportivi. Progetto di Fondamenti del Web.",
  },

  servers: [
    { url: "https://campolibero.onrender.com", description: "Online (Render)" },
    { url: "http://localhost:3000", description: "Sviluppo locale" },
  ],

  // Qui dichiariamo che alcune rotte vogliono il token JWT
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },

  paths: {
    "/api/auth/register": {
      post: {
        tags: ["Autenticazione"],
        summary: "Registra un nuovo utente",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                nome: "Marco",
                email: "marco@test.it",
                password: "password123",
              },
            },
          },
        },
        responses: {
          201: { description: "Utente creato" },
          400: { description: "Campi mancanti" },
          409: { description: "Email già registrata" },
        },
      },
    },

    "/api/auth/login": {
      post: {
        tags: ["Autenticazione"],
        summary: "Effettua il login e restituisce il token JWT",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: { email: "marco@test.it", password: "password123" },
            },
          },
        },
        responses: {
          200: { description: "Login riuscito: token + dati utente" },
          401: { description: "Credenziali non valide" },
        },
      },
    },

    "/api/auth/profilo": {
      get: {
        tags: ["Autenticazione"],
        summary: "Restituisce i dati dell'utente collegato",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Dati dell'utente" },
          401: { description: "Token mancante o non valido" },
        },
      },
    },

    "/api/campi": {
      get: {
        tags: ["Campi"],
        summary: "Elenco di tutti i campi (pubblico)",
        responses: { 200: { description: "Array di campi" } },
      },
      post: {
        tags: ["Campi"],
        summary: "Crea un campo (solo gestore)",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: { nome: "Calcetto A", sport: "Calcetto", prezzo: 40 },
            },
          },
        },
        responses: {
          201: { description: "Campo creato" },
          400: { description: "Campi mancanti" },
          401: { description: "Token mancante" },
          403: { description: "Non sei gestore" },
        },
      },
    },

    "/api/campi/{id}": {
      get: {
        tags: ["Campi"],
        summary: "Dettaglio di un campo",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Il campo richiesto" },
          404: { description: "Campo non trovato" },
        },
      },
      delete: {
        tags: ["Campi"],
        summary: "Elimina un campo e le sue prenotazioni (solo gestore)",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Campo eliminato" },
          403: { description: "Non sei gestore" },
          404: { description: "Campo non trovato" },
        },
      },
    },

    "/api/prenotazioni/campo/{campoId}": {
      get: {
        tags: ["Prenotazioni"],
        summary: "Ore già occupate di un campo in una data (pubblico)",
        parameters: [
          {
            name: "campoId",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
          {
            name: "data",
            in: "query",
            required: true,
            schema: { type: "string", example: "2026-09-20" },
          },
        ],
        responses: { 200: { description: "Array di ore, es. [9, 14, 18]" } },
      },
    },

    "/api/prenotazioni/mie": {
      get: {
        tags: ["Prenotazioni"],
        summary: "Le prenotazioni dell'utente collegato",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Array di prenotazioni con il campo" },
          401: { description: "Token mancante" },
        },
      },
    },

    "/api/prenotazioni": {
      get: {
        tags: ["Prenotazioni"],
        summary: "Tutte le prenotazioni (solo gestore)",
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: "Array di prenotazioni" },
          403: { description: "Non sei gestore" },
        },
      },
      post: {
        tags: ["Prenotazioni"],
        summary: "Crea una prenotazione",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                campo: "ID_DEL_CAMPO",
                data: "2026-09-20",
                ora: 18,
              },
            },
          },
        },
        responses: {
          201: { description: "Prenotazione creata" },
          400: {
            description: "Dati non validi (ora fuori orario o data passata)",
          },
          404: { description: "Campo non trovato" },
          409: { description: "Ora già occupata" },
        },
      },
    },

    "/api/prenotazioni/{id}": {
      delete: {
        tags: ["Prenotazioni"],
        summary:
          "Annulla una prenotazione (la propria, o qualsiasi se gestore)",
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Prenotazione annullata" },
          403: { description: "Non è la tua prenotazione" },
          404: { description: "Prenotazione non trovata" },
        },
      },
    },
  },
};

module.exports = swaggerDocument;
