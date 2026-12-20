# A spasso nel tempo · Time Travel Grammar

Progetto web 3D interattivo in inglese B1: una passeggiata continua lungo una strada/linea del tempo. Ogni tempo verbale è un luogo completo e diverso, collegato al successivo da un portale del tempo. Niente timer, niente punizioni: si esplora e si studia.

## Le nove epoche

1. 🌅 **Morning Village** — Present Simple: villaggio del mattino, casa, torre dell'orologio, scuola e routine
2. 🛒 **Busy Market — Now!** — Present Continuous: mercato affollato, azioni in corso, pioggia
3. 🏛️ **Ancient Rome** — Past Simple: colonne, rovine, torce e storia finita
4. 🌉 **Bridge of Memories** — Present Perfect Simple: ponte tra passato e presente, foto, trofei, passaporto
5. 🚆 **Timetable Station** — Present Simple per orari futuri: stazione e tabellone partenze
6. ☕ **Café of Arrangements** — Present Continuous per piani fissati: café, agenda e calendario
7. ✈️ **Airport of Plans** — be going to: aeroporto, valigia, aereo e nuvole scure di previsione
8. 🔮 **Future City of Promises** — will: città del futuro, telefono, promesse e decisioni improvvise
9. 🔭 **Time Observatory** — ripasso finale: osservatorio, telescopio, macchina del tempo e portali di tutte le epoche

Camminando attraverso un portale cambiano cielo, luce, colori, vegetazione e architettura; il titolo dell'epoca appare grande all'ingresso e poi sparisce. La mappa in alto è una linea del tempo con le icone delle nove epoche.

Ogni epoca contiene personaggi in abiti coerenti, lettura B1, regola semplice, timeline visiva, esempi, parole segnale, errore comune, oggetto da trascinare nell'anello, mini-quiz, Hint e badge. Il portale successivo si apre completando oggetto + quiz; le epoche sbloccate si possono rivisitare.

## Come si gioca

- **Joystick virtuale grande** in basso a sinistra, vicino alla protagonista (touch o mouse); niente frecce touch. Su desktop anche WASD.
- Segui sempre la **barra dei 3 passi** in alto: **1 📖 Read the rule → 2 🎯 Move the object → 3 ❓ Answer the question**. Il passo corrente è giallo, quelli finiti hanno ✓.
- Usa i **pulsanti grandi** in basso a destra: **📖 Rule**, **🎯 Object** (vista larga con oggetto luminoso e anello), **❓ Question** (domanda subito, senza cercarla nel paesaggio), **💡 Hint**, **← Prev era**, **Next era →**.
- Dopo l'oggetto si apre automaticamente la domanda; dopo la risposta corretta compare **Walk to next era →**.
- Trascina sullo schermo per ruotare la camera; rotella per zoom.
- **Guided tour**: passeggiata guidata epoca per epoca.
- **2D accessible path**: le nove epoche in schede accessibili con letture, missioni e quiz.

Link diretti: `?mode=guided`, `?mode=2d`, `?mode=free&room=3`.

## Come aprirlo

Serve un piccolo server locale (i moduli JavaScript non funzionano bene da `file://`):

```bash
cd time-travel-grammar-3d
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`. In alternativa, pubblica la cartella su GitHub Pages (branch `main`, cartella root): non servono build né dipendenze esterne, Three.js è incluso in `assets/lib/`.

## Note didattiche e limiti

- Livello B1, esempi chiari, piccole note in italiano solo dove aiutano la regola.
- Confronti espliciti: Present Simple vs Continuous, Past Simple vs Present Perfect, quattro forme future distinte per significato.
- Nessun audio: i testi sono pensati anche per lettura ad alta voce in classe.
- Scenari 3D stilizzati ma ricchi (texture procedurali, ombre morbide, luci diverse per epoca, nuvole/pioggia/stelle animate), ottimizzati per browser scolastici: non è fotorealismo.
- I progressi non vengono salvati tra una visita e l'altra.
