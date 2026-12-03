# Weimar-Pass

Lern-App für die Studienfahrt nach Weimar und zur Gedenkstätte Buchenwald (11./12. Februar 2027) – Geschichte-, Deutsch-, Kunst- und Englisch-LK, Jahrgangsstufe 13.

**Live:** https://nb-gsn.github.io/weimarpass/

## Inhalt
- **Hinfahrt:** Zeitstrahl 1775–1945, Spurensuche „Wo war das?“ und vier Dossiers mit Kontext, Quellen und Aufgaben (Geschichte, Deutsch, Kunst, English). Für jedes Kapitel gibt es einen Stempel im Pass.
- **Unterwegs freigeschaltet:** „Auf dem Weg nach Buchenwald“ und „Rückfahrt: Nachdenken“ – ohne Punkte, per Codewort geöffnet. Die Inhalte sind verschlüsselt (AES-GCM) und ohne Codewort auch im Quelltext nicht lesbar.

## Technik
Eine einzelne HTML-Datei, keine Anmeldung, kein Server. Fortschritt und Notizen bleiben im Browser des jeweiligen Geräts (localStorage).

## QR-Code
`qr/weimarpass-qr.png` (quadratisch) und `qr/weimarpass-qr-plakat.png` (A4-Aushang).
