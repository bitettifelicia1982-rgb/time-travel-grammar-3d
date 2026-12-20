# Time Travel Grammar Rooms

Progetto web 3D interattivo in inglese B1 per esplorare i tempi verbali inglesi come un viaggio nel tempo: nove stanze cronologiche/didattiche in stile escape room, senza timer e senza punizioni.

## Stanze

1. **Routine Town** — Present Simple
2. **Now Market** — Present Continuous
3. **Yesterday Museum** — Past Simple
4. **Experience Gallery** — Present Perfect Simple
5. **Timetable Station** — Present Simple per orari futuri
6. **Arrangement Café** — Present Continuous per piani fissati
7. **Plan & Prediction Bay** — be going to
8. **Promise Office** — will
9. **Time Control Room** — ripasso misto finale

Ogni stanza contiene scenografia 3D, personaggi, testo da leggere, regola semplice, timeline, esempi, parole segnale, errore comune, oggetto da trascinare, mini-quiz, pulsante Hint e badge. La porta successiva si sblocca completando oggetto + quiz; le stanze sbloccate si possono rivisitare dalla mappa o tornando indietro.

## Come si gioca

- **Joystick virtuale** in basso a sinistra per muoversi (touch o mouse); niente frecce touch.
- Segui sempre la **barra dei 3 passi** in alto: **1 📖 Read the rule → 2 🎯 Move the object → 3 ❓ Answer the question**. Il passo corrente è giallo, quelli finiti hanno ✓.
- Usa i **pulsanti grandi** in basso a destra: **📖 Rule** apre la regola, **🎯 Object** ti porta all'oggetto luminoso con freccia/fascio di luce, **❓ Question** apre subito la domanda in qualsiasi momento. Non devi cercare le domande nella stanza.
- Dopo l'oggetto si apre automaticamente la domanda; dopo la risposta corretta compare il grande pulsante **Go to next room →**. Ci sono anche **← Prev room**, **Next room →** e **💡 Hint** sempre visibili.
- Trascina sullo schermo per ruotare la camera; rotella per zoom.
- **Guided tour**: percorso guidato stanza per stanza.
- **2D accessible path**: stesse stanze, letture, missioni oggetto e quiz in schede accessibili da tastiera/screen reader.

Link diretti: `?mode=guided`, `?mode=2d`, `?mode=free&room=3`.

## Come aprirlo

Serve un piccolo server locale (i moduli JavaScript non funzionano bene da `file://`):

```bash
cd time-travel-grammar-3d
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`. In alternativa, pubblica la cartella su GitHub Pages (branch `main`, cartella root): non servono build né dipendenze esterne, Three.js è incluso in `assets/lib/`.

## Note didattiche

- Livello B1, esempi chiari, piccole note in italiano solo dove aiutano la regola.
- Confronti espliciti: Present Simple vs Continuous, Past Simple vs Present Perfect, quattro forme future distinte per significato.
- Nessun audio: i testi sono pensati anche per lettura ad alta voce in classe.
- Personaggi e scenari sono 3D stilizzati ma dettagliati, ottimizzati per browser scolastici.
- **Realismo visivo**: pavimenti e pareti con texture procedurali diverse per stanza (legno, pietra, piastrelle, marmo, carta da parati, mattoni), battiscopa, cornici e pannelli alle pareti, finestre con tende e vista esterna, travi, lampade a sospensione e da terra, tappeti, quadri, librerie, sedie, piante e oggetti quotidiani a tema (casse di frutta, binari, bancone café, colonne museo, valigie).
- Personaggi con volti, capelli, abiti con dettagli, mani e scarpe più curati; oggetti enigma riconoscibili e dettagliati (sveglia con tacche e lancette, cestino intrecciato con frutta, chiave antica con gemma, passaporto, biglietto, agenda a spirale, valigia con ruote ed etichetta, telefono con tastierino, cristallo su base di marmo).
- Luce calda/fredda variabile per stanza, ombre morbide e riflessi leggeri su marmo, vetro e metalli; resta un 3D da browser scolastico, non fotorealismo.
