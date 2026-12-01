# Feliz 50, Papá — Luis Fernando Urbano Argoty

Homenaje familiar de Juan Fernando Urbano a su padre. Una sola página: `index.html` incluye todo el HTML, CSS y JavaScript. Fotos, ilustraciones y canción se guardan en `assets/`. Las fotos del sitio anterior se conservan en `Imagenes/`.

## Abrir y editar

Abre esta carpeta en Visual Studio Code. Requiere Node.js para la vista local:

```powershell
npm run dev
```

Visita http://127.0.0.1:4174. El contenido estático también puede abrirse con `index.html`. No requiere instalar paquetes. Los estilos están en `<style>` y las interacciones en `<script>` dentro del mismo archivo.

## Publicar

```powershell
npm run check
npm run build
npx vercel deploy --prod
```

Vercel publica `dist/`, que contiene solo `index.html` y `assets/`. Los documentos de diseño no se sirven. El repositorio es `juanfernando27/Papi`.

## Contenido

Hero, homenaje a Aura, timeline de seis etapas, álbum de fotografías, seis cualidades, dedicatoria familiar ilustrada, pastel con vela de 50, caricatura de Luis Fernando soplando y carta del hijo descargable. Los contenedores `.photo-slot` permiten sustituir fotos sin rehacer el diseño. Las fechas de graduación, matrimonio y otros hitos no se inventaron; se usan etapas.

La música intenta arrancar al abrir. Las restricciones de autoplay del navegador pueden requerir un primer toque en cualquier parte de la página; no hay pantalla ni botón obligatorio para entrar. El control de pausa y volumen permite detenerla. Una pausa manual evita que las interacciones posteriores la reactiven.

## Verificación

Chrome automatizado a 1440, 390 y 320 píxeles; modo de movimiento reducido; contenido legible sin JavaScript. Comprobaciones de desbordamiento, seis etapas, seis tarjetas, imágenes con alt, primera interacción de audio, pausa y volumen, galería con teclado, controles de escena familiar, fases del soplido, apagado y encendido de vela 50, y descarga de la carta. Las pruebas en tamaños móviles no equivalen a una sesión en un teléfono físico.

Fuentes, fotografías, ilustraciones y canción: `ASSETS.md`.
