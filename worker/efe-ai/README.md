# Efe AI auf Cloudflare Workers

Der Worker empfängt Chatnachrichten der Portfolioseite und ergänzt die Anfrage mit den Portfolioinformationen aus [src/index.js](src/index.js). Das Frontend beantwortet einige Projektfragen selbst. Die Modellanbindung bleibt im Worker.

## Einrichtung

1. Im Ordner `worker/efe-ai` die Kontozuordnung und den erlaubten Ursprung in [wrangler.toml](wrangler.toml) prüfen.
2. Im berechtigten Cloudflare-Konto mit `npx wrangler login` anmelden. Mit `npx wrangler deploy` wird die Worker-Version veröffentlicht. Das GitHub-Pages-Deployment erledigt diesen Schritt nicht.
3. Die öffentliche Worker-URL in der Vite-Variable `VITE_EFE_AI_API_URL` setzen. Bei einer URL-Änderung das Frontend neu bauen. Keine geheimen Schlüssel in Vite-Variablen speichern.
4. Eine freie Frage wie «Was ist EcoCharge?» und eine Folgefrage ausprobieren. Eine lokal beantwortete Projektfrage allein bestätigt die Worker-Verbindung nicht.

Für lokale Versuche einen gesonderten Test-Worker mit passendem `ALLOWED_ORIGIN` verwenden. Für die automatisierten Tests im Projektstamm genügen `npm ci` und `npm test`. Die KI und das Rate-Limit werden simuliert.

## Betrieb

- Die Bindung `AI` liefert die Modellantwort. `AI_RATE_LIMITER` begrenzt Anfragen mit einem gemeinsamen Schlüssel auf 20 pro 60 Sekunden je Cloudflare-Standort. Das ist kein garantiertes Tagesbudget.
- Erlaubt sind bis zu zehn Nachrichten, maximal 500 Zeichen pro Nutzerfrage und 2500 pro früherer Modellantwort. Der gesamte Request darf 24000 Bytes umfassen. Der Browser sendet bewusst einen kleineren Verlauf für die Kompatibilität mit älteren Deployments.
- Der Worker prüft Ursprung, Rollen und Länge. Die Origin-Prüfung ist keine Benutzeranmeldung. Bei HTTP 429 später erneut versuchen. Bei HTTP 503 die Bindungen, die Modellverfügbarkeit und das Kontingent prüfen.
- Der Browser weist auf die Übertragung an Cloudflare hin. Keine persönlichen, internen oder vertraulichen Daten eingeben. Das Löschen im Chat betrifft die aktuelle Browseransicht.
