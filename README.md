# Yūgen Chaya 幽玄茶屋 — proyecto para GitHub + APK

## Compilar el APK con GitHub (sin instalar nada en tu ordenador)

1. Entra en https://github.com y crea cuenta si no la tienes.
2. Pulsa **New repository**. Nombre: `yugen-chaya`. Déjalo **Public** (así las compilaciones son gratis e ilimitadas). Crear.
3. En el repositorio nuevo pulsa **uploading an existing file**.
4. Descomprime este zip y arrastra TODO su contenido a la ventana de GitHub, **incluida la carpeta oculta `.github`**
   (Mac: Cmd+Shift+. para ver ocultos · Windows: Ver → Mostrar → Elementos ocultos).
   Sin esa carpeta no hay compilación. Pulsa **Commit changes** (rama `main`).
5. Ve a la pestaña **Actions**. Si pide habilitar workflows, acepta.
6. Se lanzará solo **Build APK**; si no, entra en él y pulsa **Run workflow**. Tarda unos 5–10 min.
7. Al terminar (check verde), abre la ejecución y, abajo en **Artifacts**, descarga **yugen-chaya-apk** (es un zip con `app-debug.apk`).
8. Pasa el `.apk` al móvil, ábrelo y permite "instalar apps desconocidas" cuando te lo pida.

## Notas
- Es un APK *debug*: sirve para instalar en tu móvil, no para Play Store (eso requiere firmar una versión release).
- El progreso del APK es independiente del de la web (cada uno guarda en su dispositivo). Usa Menú → exportar/importar copia para pasar la partida.
- El inicio de sesión con Google no funciona dentro del APK; usa la copia de seguridad.
- Si el workflow falla (X roja), abre el paso en rojo, copia el error y pásamelo.

## Opcional: web gratis con GitHub Pages
Settings → Pages → Source: **GitHub Actions**; luego Actions → **Publicar web (opcional)** → Run workflow.
Para Google Drive, pon tu Client ID en `www/config.js` (`window.YC_GOOGLE_CLIENT_ID="..."`).

## Estructura
`www/` el juego · `capacitor.config.json` y `package.json` configuración Android · `assets/` iconos · `.github/workflows/` compilación automática.
