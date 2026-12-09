# Webshop

## Over het project

Dit project is mijn webshop voor het Web Rookie Eindproject. Bezoekers kunnen de producten bekijken, zoeken en producten toevoegen aan hun winkelwagen. In de winkelwagen kunnen ze aantallen aanpassen, producten verwijderen, een kortingscode gebruiken en een bestelling plaatsen.

De webshop heeft ook een adminpagina. Daar kan ik producten toevoegen, wijzigen, verwijderen en terugzetten naar de originele productlijst. Geplaatste bestellingen zijn zichtbaar op de adminpagina.

## De webshop online bekijken

**URL:** [https://eindprojectwebrookie.netlify.app/]

## Functionaliteiten

- Producten bekijken en zoeken.
- Producten toevoegen aan de winkelwagen.git 
- Aantallen in de winkelwagen aanpassen en producten verwijderen.
- De winkelwagen leegmaken.
- De kortingscode `joost10` gebruiken voor 10% korting.
- Een bestelling plaatsen en een bevestiging zien.
- Producten beheren via de adminpagina.
- Bestellingen bekijken via de adminpagina.

Producten, de winkelwagen en bestellingen worden lokaal in de browser opgeslagen met `localStorage`.

## Design

Ik heb bij het designen voor een moderne, minimalistische stijl gekozen die de muziekinstrumenten centraal zet. De productafbeeldingen krijgen veel ruimte en de combinatie van zwart, wit en grijstinten houdt de pagina rustig. De pagina's zijn responsive opgebouwd, zodat de webshop ook op mobiel prettig te gebruiken is.

![Screenshot van het webshopdesign](/design.png)

## Lokaal uitvoeren

### Benodigdheden

- Node.js en npm.
- Een editor-extensie die een lokale webserver start, zoals Live Server in Visual Studio Code.

### Installeren en starten

1. Download of clone dit project en open de projectmap in een terminal.
2. Installeer de dependencies:

   ```bash
   npm install
   ```

3. Start de Tailwind CSS watcher in de projectmap:

   ```bash
   npm run dev
   ```

   Laat deze terminal openstaan terwijl je de website gebruikt.

4. Stel `pub/` in als hoofdmap van je lokale webserver en open de URL die de server toont. Gebruik je Live Server, open dan `pub/` als map in Visual Studio Code en start Live Server vanuit `index.html`.

Netlify voert `npm run build` uit om Tailwind te compileren naar `pub/output.css` en publiceert daarna `pub/`.
