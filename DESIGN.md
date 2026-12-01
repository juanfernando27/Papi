---
name: Feliz 50, Papá
description: Un álbum familiar abierto para Luis Fernando Urbano Argoty.
colors:
  cream: "#faf7f0"
  ink: "#1b2430"
  gold: "#c9a227"
  green: "#2f5d50"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(3.3rem, 6.4vw, 5.75rem)"
    fontWeight: 400
    lineHeight: 1.13
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.4rem, 4.6vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.13
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "1.6rem"
    fontWeight: 400
    lineHeight: 1.13
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.08em"
rounded:
  action: "8px"
  dock: "14px"
  thumbnail: "16px"
  card: "18px"
  photo: "20px"
  panel: "24px"
spacing:
  compact: "12px"
  small: "16px"
  medium: "24px"
  large: "40px"
  panel: "64px"
  section: "108px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "white"
    rounded: "{rounded.action}"
    padding: "13px 25px"
  button-text:
    textColor: "{colors.ink}"
    padding: "9px 0"
  trait-card:
    backgroundColor: "{colors.cream}"
    rounded: "{rounded.card}"
    padding: "34px 30px"
  tribute-panel:
    backgroundColor: "{colors.green}"
    textColor: "{colors.cream}"
    rounded: "{rounded.panel}"
    padding: "64px"
  music-dock:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.green}"
    rounded: "{rounded.dock}"
    padding: "10px 16px"
---

# Design System: Feliz 50, Papá

## Overview

**Creative North Star: "Un álbum familiar abierto"**

Un álbum familiar abierto: elegante, cálido y cercano. El papel crema, la tipografía editorial y las fotografías reales sostienen el recuerdo; el verde aporta recogimiento y el dorado señala la celebración.

La interfaz acompaña la lectura con espacio generoso, controles discretos e ilustraciones familiares identificadas como tales. El movimiento es suave, se puede pausar y respeta la preferencia de movimiento reducido.

**Key Characteristics:**

- Fotografías y palabras familiares como protagonistas.
- Playfair Display para emoción; Inter para lectura y controles.
- Verde, crema y pequeños acentos dorados.
- Movimiento discreto con alternativas accesibles.

**The Family Album Rule.** Las fotografías, los nombres y la dedicatoria llevan el protagonismo; los detalles gráficos acompañan.

## Colors

La paleta combina papel cálido, tinta sobria, verde familiar y oro con uso contenido.

### Primary

- **Verde familiar:** botones, énfasis tipográfico y homenaje a Aura.

### Secondary

- **Oro de celebración:** acentos, puntos de la línea de vida y marcos finos. El texto dorado usa el tono oscuro ya implementado para mejorar contraste.

### Neutral

- **Papel crema:** fondo principal y superficies de lectura.
- **Tinta:** texto principal. La implementación añade tonos apagados y un verde profundo para lectura secundaria y cierre familiar.

**The Four Colors Rule.** La paleta principal queda fijada a crema, tinta, oro y verde. Los tonos auxiliares existentes sirven al contraste y la profundidad, sin crear nuevas identidades cromáticas.

## Typography

**Display Font:** Playfair Display, con Georgia y serif como respaldo.  
**Body Font:** Inter, con sans-serif como respaldo.

Los títulos conservan peso regular y énfasis en cursiva. Inter organiza párrafos, navegación y controles. La lectura se limita a (65ch); los textos secundarios suelen ocupar (0.75–0.9375rem). Las etiquetas de etapa usan mayúsculas, peso (600) y espaciado amplio. En móvil, el título principal usa `clamp(3.3rem, 12vw, 4.6rem)`, con ajuste adicional por debajo de (360px).

## Layout

Contenedor centrado de hasta (1180px), con márgenes laterales de (40px) en escritorio, (24px) bajo (1000px) y (20px) bajo (700px). Las secciones principales dejan (108px) verticales y (72px) en móvil.

El hero y el homenaje a Aura pasan de dos columnas a una bajo (700px). La línea vertical presenta seis etapas alternadas y se alinea a la izquierda en móvil, con texto antes de cada fotografía. Las seis cualidades pasan de tres a dos columnas y a una bajo (360px). El álbum pasa de cinco a tres y a dos columnas.

## Elevation & Depth

La profundidad se apoya en fondos verdes, contornos finos y fotografía. Las sombras son suaves: el sello de edad, las cualidades y el control musical flotante reciben elevación discreta. Sus valores exactos se conservan en el sidecar. El visor de fotos usa un fondo oscurecido y una superficie crema; no añade una estética nueva.

## Shapes

Botones de esquinas pequeñas; fotografías, tarjetas y paneles con curvas más amplias según los tokens. Los sellos y controles de flecha son circulares. El marco del hero se desplaza ligeramente detrás de la imagen. Las imágenes conservan un encuadre editorial y las del álbum se pueden abrir completas.

## Components

- **Botón principal:** verde con texto blanco, altura mínima de (50px). En dispositivos con hover se oscurece; al presionar reduce su escala a (.98). Foco visible con contorno de (3px) y separación de (5px).
- **Acción de texto:** subrayado con separación de (5px), altura mínima de (44px). Se usa para repetir escenas, pausar movimiento y guardar la carta.
- **Navegación:** marca serif y enlaces pequeños, sin barra fija. Mantiene anclas de sección y fecha.
- **Cualidades:** seis tarjetas crema, icono lineal y título serif. Se elevan (4px) al pasar el cursor en dispositivos compatibles.
- **Línea de vida:** seis etapas con etiquetas doradas oscuras, un eje fino y fotografías con pie. Las etapas sin fecha confirmada se nombran como etapas.
- **Álbum:** cinco miniaturas abren un diálogo nativo; flechas y teclado recorren las imágenes, Escape cierra y la foto se presenta con `object-fit: contain`.
- **Familia y pastel:** Andrea, Aura como ángel y Juan se identifican como ilustraciones. La entrada se reproduce al llegar a la escena; Aura flota suavemente y hay pausa/repetición. Luis Fernando tiene tres poses ilustradas para tomar aire y soplar la vela de 50; los estados y mensajes son accesibles.
- **Música:** control fijo discreto con reproducción/pausa y volumen desplegable; en móvil se compacta a iconos. La canción inicia al entrar si el navegador lo permite, o tras el primer gesto admitido. La pausa elegida por el visitante se respeta.
- **Movimiento:** apariciones de (650ms), entrada familiar de (1400ms) con desfase de (180ms) y flotación de Aura de (4500ms). Movimiento reducido elimina bucles y transiciones decorativas y acorta la escena del pastel.

## Do's and Don'ts

### Do:

- Do conservar los cuatro colores principales y la pareja Playfair Display / Inter.
- Do mantener las fotografías legibles y permitir abrir las del álbum completas.
- Do conservar foco visible, nombres accesibles y controles de pausa y volumen.
- Do mantener el contenido disponible sin depender de animaciones.

### Don't:

- Don't incorporar nuevos colores principales o fuentes sin una decisión explícita.
- Don't convertir las ilustraciones familiares en fotografías o recuerdos supuestamente reales.
- Don't imponer una puerta de entrada para escuchar la canción.
- Don't prometer autoplay con sonido cuando el navegador puede bloquearlo.

