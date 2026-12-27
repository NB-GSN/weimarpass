# Weimar-Pass

Lernapp für die Studienfahrt nach Weimar und zur Gedenkstätte Buchenwald (11./12. Februar 2027), Jahrgangsstufe 13.

**Live:** https://nb-gsn.github.io/weimarpass/

## Inhalt
- **Vier Dossiers** (Geschichte, Deutsch, Kunst, English) mit Kontext, Quellen und Aufgaben. Jedes endet mit einem Fundwort. Alle vier Fundwörter zusammen öffnen das Kapitel zum Theaterplatz.
- **Zwei Spiele:** Fundstücke datieren und Orte nach Entfernung und Himmelsrichtung auf der Karte finden.
- **In Weimar:** Fragen für vor Ort mit Platz für Notizen, Termine der Geschichtsgruppe mit Google-Maps-Links.
- **Mit Codewort:** ein ruhiges Kapitel für den Weg nach Buchenwald und eins für die Rückfahrt. Beide sind verschlüsselt (AES-GCM) und ohne Codewort auch im Quelltext nicht lesbar.

## Technik
`index.html`, die Schriften in `fonts/`, die Titelbilder in `bilder/` (mit KI erzeugt) und `sw.js` für den Betrieb ohne Netz. Keine Anmeldung, kein Server, keine Verbindung zu Google Fonts. Fortschritt und Notizen bleiben im Browser des jeweiligen Geräts.

Schriften: Jost und Source Serif 4, beide unter der SIL Open Font License (Lizenztexte in `fonts/`).

Die Karte im Spiel „Lies die Karte“ (`bilder/karte-hell.webp`, `bilder/karte-dunkel.webp`) ist aus Daten von OpenStreetMap gezeichnet, © OpenStreetMap-Mitwirkende, Open Database License (ODbL), https://www.openstreetmap.org/copyright.

## QR-Code
`qr/weimarpass-qr.png` (quadratisch) und `qr/weimarpass-qr-plakat.png` (A4-Aushang).
