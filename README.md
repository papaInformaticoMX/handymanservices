# Christmas Handyman — Sitio público

Sitio bilingüe (EN/ES) de servicios de handyman y decoración navideña en la
Ciudad de México. Construido con **Angular 22** (signals, standalone
components) y publicado en **GitHub Pages** y **Firebase Hosting**.

- Horario: 2:00 PM – 3:00 PM y 5:00 PM – 7:00 PM (cita previa por WhatsApp).
- Único contacto: botón de WhatsApp (`wa.me`), sin números a la vista.

## Desarrollo

```bash
npm install
npm start        # http://localhost:4200
```

## Producción

```bash
npm run build    # genera dist/handyman-site/browser
```

## Publicar en GitHub Pages

**Sitio en vivo: https://papainformaticomx.github.io/handymanservices/**

Configuración actual:
- Repositorio: `papaInformaticoMX/handymanservices` (público).
- Pages sirve la rama **`gh-pages`** (rama huérfana con el contenido de
  `dist/handyman-site/browser`), configurada en *Settings → Pages →
  Deploy from a branch → `gh-pages` / (root)*.
- El `baseHref` de producción es `/handymanservices/` (ver
  `angular.json`), porque el sitio vive en un subdirectorio.

Para republicar tras cambios, basta con subir a `main`: el workflow
`.github/workflows/deploy-gh-pages.yml` compila y actualiza `gh-pages`
automáticamente. También se puede lanzar a mano desde la pestaña *Actions*.

Publicación manual (sin Actions):

```bash
npm run build
# copiar dist/handyman-site/browser a la rama gh-pages
```

## Publicar en Firebase Hosting

**Sitio en vivo: https://christmas-handyman.web.app**

Configuración actual:
- Proyecto Firebase: `myflashcard-2fb38` (ver `.firebaserc`).
- Sitio de hosting: `christmas-handyman` (sitio adicional dentro del proyecto;
  no afecta al sitio por defecto `myflashcard-2fb38.web.app`).

Para republicar tras cambios:

```bash
npm run build
firebase deploy --only hosting
```

## Personalización rápida

- **Textos EN/ES**: `src/app/app.ts` (objeto `CONTENT`).
- **Enlace de WhatsApp**: constante `WHATSAPP_URL` en `src/app/app.ts`
  (formato `https://wa.me/52<10 dígitos>`).
- **Colores**: variables `--brand-dark` y `--accent-gold` en `src/styles.scss`.
