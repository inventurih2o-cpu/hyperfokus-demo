# Hyperfokus Demo

Spielbare Frontend-Demo einer ADHS-Community-Plattform mit drei Säulen: **Community**, **Events** und **Connection (Dating)**.

## Starten

```bash
npm install
npm run dev
```

Dann im Browser: [http://localhost:3000](http://localhost:3000)

## Smoketest-Checkliste

1. Landing: "Endlich verstanden." sichtbar, "Loslegen" funktioniert
2. Onboarding: 5 Schritte komplett durchklickbar
3. Feed: 3 Tabs (Hyperfokus-Talk, Alltag, Lounge), Reactions zählen hoch
4. Events: 6 Events sichtbar, Interessiert-Toggle funktioniert
5. Connections: Blur + Overlay vor Premium
6. Messages: Blur + Overlay vor Premium
7. Plus: Upgrade-Screen mit "14 Tage testen"
8. Premium aktivieren: Redirect zu Connections, Profile sichtbar
9. Messages nach Premium: Chat-Mockup spielbar, Nachrichten schreiben
10. Profil-Detail: Alle Felder sichtbar, Eisbrecher kopierbar
11. Eigenes Profil: Zeigt Onboarding-Daten
12. Mobile: Kein Overflow, Touch-Targets OK
13. Tonalität: Du-Form, direkt, keine therapeutische Sprache
14. Keine Konsolen-Fehler

## Premium testen / zurücksetzen

Premium aktivieren: Auf `/plus` gehen und "14 Tage testen" klicken.

Premium zurücksetzen: Browser-Konsole öffnen und eingeben:

```js
localStorage.removeItem('hyperfokus_premium')
location.reload()
```

Onboarding zurücksetzen:

```js
localStorage.removeItem('hyperfokus_onboarding')
location.href = '/'
```

## Vercel Deploy

```bash
npm run build
npx vercel
```

Oder: Repository auf GitHub pushen und mit Vercel verbinden.

## Tech-Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Sonner (Toasts)
- lucide-react (Icons)
- localStorage (State)
