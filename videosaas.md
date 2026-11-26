# Especificación: Tour Animado Cinematográfico para `ProBookFrame` (Portal UPDM)

Este documento describe los requisitos técnicos y visuales para crear una **animación tipo video de lanzamiento SaaS** (estilo Apple / Linear / Screen Studio) que se reproducirá dentro del componente `ProBookFrame` en la vista `/maqueta` de **Portal UPDM**.

---

## 1. Objetivo
Construir un recorrido visual fluido y cinematográfico (en código o exportado a `.mp4`/`.webm`) para cada uno de los **3 proyectos** de UPDM:
1. **SoloMyCRM** — Gestión comercial, leads, tareas y embudos de venta.
2. **Art Market** — Galería digital de arte, salón virtual y catálogo en tiempo real.
3. **AcademyOS** — Gestión integral de academias, alumnos, horarios y cobros.

El resultado debe sentirse como un **video real de producto**: con movimiento de cámara virtual, zoom suave en zonas clave, cursor animado con clics sincronizados y transiciones limpias a 60 fps.

---

## 2. Contexto Técnico del Proyecto Actual
- **Stack:** React + TypeScript + Vite + Tailwind CSS.
- **Componente de la laptop:** `src/components/ui/ProBookFrame.tsx`
  - Relación de pantalla: `aspect-[16/10]`.
  - Acepta `videoSrc` (`.mp4` / `.webm`), `posterSrc` o `children` personalizados dentro de la pantalla.
  - Ya cuenta con controles de **Play / Pausa**, **barra de progreso** y **silencio**.
- **Sección contenedora:** `src/components/sections/SoftwareShowcaseSection.tsx` (accesible en la ruta `/maqueta`).
- **Imágenes / Capturas disponibles en `src/assets/`:**
  - **SoloMyCRM:** `solomycrm-1.png`, `solomycrm-2.png`, `solomycrm-3.png`, `solomycrm-4.png`
  - **Art Market:** `artmarket-1.webp`, `artmarket-2.webp`, `artmarket-3.webp`
  - **AcademyOS:** `academyos-1.png`, `academyos-2.png`, `academyos-3.png`, `academyos-4.png`

---

## 3. Dirección Visual y Mecánica de Animación

### A. Cámara Virtual (Zoom & Paneo)
- Usar curvas de aceleración suaves (`cubic-bezier(0.22, 1, 0.36, 1)`), nunca lineales.
- Alternar entre **vista completa** (`scale(1)`) y **acercamiento focalizado** (`scale(1.25)` a `scale(1.45)`) hacia áreas específicas de la UI (por ejemplo: tabla de leads, tarjetas del embudo, métricas o calendario).
- Incluir un ligero *ken burns* / desplazamiento suave mientras la escena está en foco para evitar que la imagen se sienta estática.

### B. Cursor Animado e Interacción Simulada
- Renderizar un cursor vectorial limpio (estilo macOS/pointer moderno con sombra sutil).
- El cursor debe desplazarse con trayectoria fluida hacia los botones o pestañas clave de cada captura.
- Al llegar al objetivo, ejecutar una micro-animación de **clic** (escala `0.88` -> `1` + onda sutil translúcida) que dispare la transición a la siguiente pantalla o estado.

### C. Ritmo y Duración
- **Duración total por proyecto:** 12 a 16 segundos en bucle (*loop* continuo y sin cortes bruscos).
- **Estructura por proyecto:** 3 a 4 escenas de ~3.5 a 4 segundos cada una.
- **Sincronización:** debe poder pausarse/reanudarse desde el botón Play/Pausa de `ProBookFrame` y reflejar el avance en la barra de progreso inferior.

### D. Estética General
- Fondo oscuro coherente con la paleta del portal (`#0d0d10` / `#111113`).
- Sin bordes gruesos ni colores neón estridentes.
- Enfoque limpio en la interfaz del software, con máxima nitidez.

---

## 4. Formatos de Implementación Válidos
La solución puede entregarse de cualquiera de estas dos maneras:

1. **En código dentro de React (preferido si se busca peso mínimo y nitidez infinita):**
   - Componente reutilizable (ej. `SoftwareAnimatedTour.tsx`) usando React + CSS/Framer Motion (o GSAP), alimentado por escenas configurables (`src`, `focusPoint`, `cursorTarget`, `duration`).
   - Se pasa como `children` a `ProBookFrame`.
2. **Renderizado a video con Remotion (`.mp4` / `.webm`):**
   - Composición en Remotion (`16:10`, 60 fps, alta nitidez) usando las capturas o componentes reales del código fuente, exportado a `.mp4`/`.webm` ligero para pasarse por la prop `videoSrc` de `ProBookFrame`.

---

## 5. Prompt Listo para Copiar y Pasar a Otra IA

> Actúa como un especialista en Motion Design para productos SaaS y desarrollador Frontend Senior (React + TypeScript + Tailwind CSS).
>
> Necesito crear una animación cinematográfica de producto estilo Apple / Linear / Screen Studio para mostrar 3 plataformas web (**SoloMyCRM**, **Art Market** y **AcademyOS**) dentro de un marco de laptop (`ProBookFrame` con relación `aspect-[16/10]`).
>
> **Requisitos:**
> 1. Cada proyecto tendrá un recorrido animado de 12–16 segundos en loop compuesto por 3–4 escenas basadas en sus pantallas/componentes reales.
> 2. Debe incluir:
>    - Cámara virtual con zoom y paneo suave (`cubic-bezier(0.22, 1, 0.36, 1)`) enfocado en zonas clave de cada pantalla.
>    - Un cursor animado que se mueve de forma natural hacia elementos de la interfaz, simula un clic (con micro-escala y onda sutil) y dispara el cambio de escena.
>    - Transiciones limpias entre pantallas (fade + ligero desplazamiento o escala).
>    - Soporte para controlar Play/Pausa y progreso desde el componente padre (`ProBookFrame`).
> 3. Estética dark minimalista (`#0d0d10`), sin bordes contrastantes ni colores chillones, priorizando la nitidez del software.
>
> Propón la arquitectura del componente (o composición en Remotion) y escribe el código completo en TypeScript listo para integrar en React.

