# Cartella clinica (pagina web)

Versione HTML della cartella clinica, da aprire dal telefono o dal PC.

La pagina **non contiene dati**: misure, terapie, visite ed esami stanno nel Google Drive di chi la usa
(database `CartellaClinica_Portabile/diario_clinico.db` e cartelle Visite ed Esami). La pagina li legge e li
scrive direttamente su Drive dopo l'accesso con l'account Google; non passano da altri server.

Il file `index.html` è generato: i sorgenti e le verifiche stanno nel repository privato del progetto
(`DATI PRESSIONE CLAUDE/CartellaClinica_HTML`, comando `python costruisci.py`).
Librerie incluse: sql.js (MIT), Plotly.js (MIT), pdf.js (Apache 2.0).
