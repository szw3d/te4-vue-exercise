# TE4 Vue Exercise

TE4 Vue Exercise är en responsiv webbapplikation som fungerar som en enkel projektmanager. Applikationen gör det möjligt att skapa och organisera olika projekt, lägga till beskrivningar, följa projektens status och hantera befintliga projekt.

Projektet är utvecklat med Vue 3, TypeScript och Vite.

## Funktioner

* Skapa nya projekt
* Lägga till titel och beskrivning
* Visa en lista över alla projekt
* Ange status för varje projekt
* Ändra status på befintliga projekt
* Ta bort projekt
* Spara projekt automatiskt i LocalStorage
* Behålla projekten efter att sidan har laddats om
* Modernt dark mode
* Responsivt gränssnitt för olika skärmstorlekar

## Projektstatus

Varje projekt har en status som kan ändras under projektets gång.

Exempel på statusar:

* Att göra
* Pågående
* Slutfört

Det gör det enkelt att snabbt se hur långt varje projekt har kommit.

## LocalStorage

Projektinformationen sparas lokalt i webbläsaren med hjälp av `LocalStorage`.

Det innebär att:

* Projekten finns kvar efter att sidan laddas om
* Informationen sparas mellan besök
* Applikationen inte behöver någon backend eller databas

## Tekniker

* Vue 3
* TypeScript
* Vite
* HTML
* CSS
* LocalStorage API

## Responsiv design

Applikationen är byggd för att fungera på olika typer av enheter:

* Dator
* Laptop
* Tablet
* Mobil

Layouten anpassas automatiskt efter skärmens storlek för att ge en bra användarupplevelse oavsett enhet.

## Dark Mode

Applikationen har ett modernt dark mode med en ren och tydlig design. Gränssnittet är anpassat för att vara lätt att använda även i mörkare miljöer.

## Installation

Klona repositoryt:

```bash
git clone https://github.com/szw3d/te4-vue-exercise.git
```

Gå till projektmappen:

```bash
cd te4-vue-exercise/te4-vue-exercise
```

Installera dependencies:

```bash
npm install
```

Starta utvecklingsservern:

```bash
npm run dev
```

Applikationen blir sedan tillgänglig på adressen som visas av Vite, vanligtvis:

```text
http://localhost:5173
```

## Production Build

Skapa en production build:

```bash
npm run build
```

Förhandsvisa production-versionen:

```bash
npm run preview
```

## Projektstruktur

```text
src/
├── components/   # Vue-komponenter
├── services/     # Applikationslogik och datahantering
├── types/        # TypeScript-typer
├── App.vue       # Huvudkomponent
├── main.ts       # Applikationens entry point
└── style.css     # Globala styles
```

## Syfte

Projektet är skapat som en övning i Vue 3 och TypeScript. Syftet är att få praktisk erfarenhet av komponentbaserad utveckling, datahantering med LocalStorage, statushantering och skapandet av ett responsivt och modernt användargränssnitt.

## Repository

https://github.com/szw3d/te4-vue-exercise
