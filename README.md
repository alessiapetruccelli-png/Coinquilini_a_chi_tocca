# Coinquilini: a chi tocca?
App per la gestione, tra coinquilini, delle varie faccende domestiche: spese, bollette, turni delle pulizie, lista della spesa e bacheca.

Sito: https://alessiapetruccelli-png.github.io/Coinquilini_a_chi_tocca/

## Database e accessi (Firebase)

Senza configurazione l'app funziona in **modalità prova**: i dati restano solo nel browser.
Per avere **dati condivisi tra coinquilini** e **accesso con email e password** si collega a Firebase (gratuito).

### 1. Crea il progetto
1. Vai su https://console.firebase.google.com e accedi con un account Google.
2. **Aggiungi progetto** → scegli un nome (es. `coinquilini`) → Google Analytics si può disattivare → **Crea progetto**.

### 2. Attiva gli accessi con email e password
1. Menu a sinistra: **Build → Authentication** → **Inizia**.
2. Scheda **Metodo di accesso** → **Email/password** → attiva il primo interruttore → **Salva**.
3. Scheda **Impostazioni** → **Domini autorizzati** → **Aggiungi dominio** → `alessiapetruccelli-png.github.io`.

### 3. Crea il database
1. Menu a sinistra: **Build → Firestore Database** → **Crea database**.
2. Posizione: `eur3 (europe-west)` → **Avanti** → **Avvia in modalità di produzione** → **Crea**.
3. Scheda **Regole**: cancella tutto, incolla il contenuto del file [`firestore.rules`](firestore.rules) → **Pubblica**.

### 4. Collega l'app
1. Icona ⚙️ in alto a sinistra → **Impostazioni progetto** → in fondo, **Le tue app** → icona **`</>`** (Web).
2. Dai un nome (es. `coinquilini-web`), **non** serve Firebase Hosting → **Registra app**.
3. Copia l'oggetto `firebaseConfig` che compare e incollalo nel file [`firebase-config.js`](firebase-config.js) al posto di `null`:
   ```js
   window.FIREBASE_CONFIG = { apiKey: "...", authDomain: "...", projectId: "...", storageBucket: "...", messagingSenderId: "...", appId: "..." };
   ```
4. Salva il file su GitHub: dopo 1–2 minuti il sito usa il database.

Questi dati di configurazione non sono segreti: chi può leggere o scrivere lo decidono le regole di `firestore.rules`
(ognuno modifica solo il proprio profilo, e spese, turni e bacheca di una casa li vedono solo i suoi coinquilini).

## File
| File | A cosa serve |
|---|---|
| `index.html` | L'app |
| `firebase-config.js` | Collegamento al progetto Firebase |
| `firestore.rules` | Regole di sicurezza del database |
| `manifest.webmanifest`, `icona-*.png` | Installazione sul telefono |
| `sw.js` | Funzionamento senza internet |
