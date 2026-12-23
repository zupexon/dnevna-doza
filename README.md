# Dnevna doza

Vsak dan: svetovne novice z ozadjem, pet zanimivosti, psihologija, filozofija, šport in beseda dneva.

Stran je statična: `index.html` prebere `issues.json` (najnovejša številka je prva v seznamu).

## Odmerek

Dnevna igra na `odmerek.html`. Nove čaše pridejo ob 7.50 po slovenskem času (`odmerek-dan.js`), skupaj z novo številko. Uganke se izračunajo iz datuma in podatkov v `odmerek-podatki.js`, zato je ob objavi nove številke ni treba posodabljati. Naslovi NBA in lige prvakov ter število prebivalcev se spreminjajo: osveži jih enkrat na leto, po koncu sezone.

Lestvica (`odmerek-lestvica.js`) hrani imena in točke v Cloud Firestore. ID projekta je v spremenljivki `PROJEKT`; dokler je prazna, je lestvica skrita. Pravila v `firestore.rules` je treba prilepiti v konzolo Firebase. Točke pošlje brskalnik, zato jih je z nekaj znanja mogoče ponarediti; neprimeren vpis izbrišeš v konzoli.
