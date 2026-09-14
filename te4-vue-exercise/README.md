# te4-vue-exercise

Den här mallen hjälper dig att komma igång med utveckling i Vue 3 och Vite.

## Rekommenderad IDE-konfiguration

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Rekommenderad webbläsarkonfiguration

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Aktivera Custom Object Formatter i Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Aktivera Custom Object Formatter i Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Typstöd för `.vue`-importer i TypeScript

TypeScript kan inte hantera typinformation för `.vue`-importer som standard. Därför ersätter vi `tsc` med `vue-tsc` för typkontroll. I redigerare behöver vi [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) för att göra TypeScript-språktjänsten medveten om `.vue`-typer.

## Anpassa konfigurationen

Se [Vites konfigurationsreferens](https://vite.dev/config/).

## Projektkonfiguration

```sh
npm install
```

### Kompilera och ladda om automatiskt under utveckling

```sh
npm run dev
```

### Typkontroll, kompilering och minifiering för produktion

```sh
npm run build
```
