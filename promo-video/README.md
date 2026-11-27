# SoloMyCRM · Estudio de Video Promocional (`promo-video`)

Subproyecto **100% aislado** del código productivo de SoloMyCRM para generar el video promocional estilo **Screen Studio / Linear / Stripe** de **32 segundos a 60 fps**, con **cero voz en off** (100% ritmo visual, micro-interacciones, subtítulos cinéticos y diseño sonoro SFX + música).

---

## 1. Composiciones Disponibles

Al abrir `npm run studio`, verás dos carpetas en el panel lateral:

### `Produccion-Oficial`
1. **`SoloMyCRM-WebHero`** (`1920×1080`, `16:9`, `60 fps`, `32 s` / `1920 frames`)
   - Diseñada para el Hero de `www.solomycrm.com` (funciona tanto con sonido como en reproducción automática silenciosa gracias a los *Kinetic Captions* y la barra de progreso).
2. **`SoloMyCRM-AdsVertical`** (`1080×1920`, `9:16`, `60 fps`, `32 s` / `1920 frames`)
   - Con cámara inteligente re-encuadrada y subtítulos en la **zona segura superior** para Reels, TikTok y Meta Ads.

### `Herramientas-Visuales`
- **`ToolkitShowcase`**: banco de pruebas modular para calibrar primitivas aisladas.

---

## 2. Coreografía de 32 Segundos

| Tiempo | Escena | Módulo Representado | Acción Clave |
| :--- | :--- | :--- | :--- |
| `0:00 – 0:03` | `Scene1Intro.tsx` | `Dashboard.jsx` | Zoom de entrada + KPIs y embudo animándose en 5s |
| `0:03 – 0:10` | `Scene2Kanban.tsx` | `KanbanOportunidades.jsx` | Semáforo (Rojo/Amarillo/Verde), clic de *Modo Escáner* a *Modo Operativo* y drag & drop a *Venta Ganada* |
| `0:10 – 0:16` | `Scene3WhatsApp.tsx` | `ProspectoDetalle.jsx` + `PlantillasMensajesModal.jsx` | Selección de plantilla autocompletando `{{nombre}}` y `{{empresa}}` + clic directo a WhatsApp |
| `0:16 – 0:21` | `Scene4ModulosCalendario.tsx` | `ModulosCliente.jsx` + `Calendario.jsx` | Contratos PDF, Pagos y Suscripciones + corte dinámico agendando cita sincronizada con Google Calendar |
| `0:21 – 0:27` | `Scene5DashboardTemas.tsx` | `Dashboard.jsx` + `themeStore.js` | Embudo y gráficas con **4 cambios rítmicos de tema al beat** (`Azul` → `Midnight` → `Cyberpunk` → `Sunset` → `SoloMyCRM`) |
| `0:27 – 0:32` | `Scene6MobileCTA.tsx` | Desktop + `DashboardMobile.jsx` | Sincronía Web/Móvil, clic en *"Probar Demo Gratis"* y cierre con logo + `www.solomycrm.com` |

---

## 3. Cómo Ajustar Tiempos, Textos, Zooms y Sonidos (`timeline.config.ts`)

Toda la configuración editable está centralizada en **`src/timeline.config.ts`**:
- **`AUDIO_FILES`**: rutas a los archivos dentro de `public/audio/`.
- **`SCENES`**: inicio/fin en segundos (`sec(...)`), textos de los *Kinetic Captions* y colores de acento.
- **`CHOREO`**: frames exactos de cada clic, drag & drop y los 4 beats de cambio de tema.
- **`CAMERA_KEYFRAMES`**: coordenadas `(focusX, focusY, scale)` separadas para `landscape` (16:9) y `vertical` (9:16).
- **`CURSOR_TIMELINE`**: waypoints Bézier y frames de clic con ondas *ripple*.
- **`SFX_CUES`**: disparo y volumen individual de cada efecto de sonido.

---

## 4. Audio en `/public/audio` (Sintético Incluido + Guía para MP3 Propios)

El comando `npm run audio` ejecuta `scripts/generate-audio.mjs` y genera automáticamente **6 pistas WAV estéreo a 48 kHz** sin dependencias externas para que puedas previsualizar y renderizar de inmediato:

- `public/audio/bg-beat.wav` — Pista instrumental tech/upbeat minimalista a **120 BPM** (32s, con cierre limpio en el segundo 30).
- `public/audio/whoosh.wav` — Barrido suave para entradas y transiciones de cámara.
- `public/audio/click.wav` — Clic mecánico limpio de interfaz.
- `public/audio/pop.wav` — Pop orgánico al arrastrar/soltar tarjetas y abrir vistas.
- `public/audio/chime.wav` — Sonido corto de logro al ganar venta o confirmar cita en Google Calendar.
- `public/audio/snap.wav` — Snap rítmico para los 4 cambios de tema en Escena 5.

### Si quieres usar tus propios MP3 libres de derechos (Pixabay / Uppbeat / Artlist / Freesound):
1. Coloca tus archivos en `promo-video/public/audio/`:
   - `bg-beat.mp3` *(recomendado: 120 BPM tech/minimal house o indie-electronic instrumental sin voz)*
   - `whoosh.mp3` *(short soft air transition, < 0.5s)*
   - `click.mp3` *(clean tactile mouse/key switch click, < 0.1s)*
   - `pop.mp3` *(soft UI bubble/card pop, < 0.2s)*
   - `chime.mp3` *(subtle SaaS notification/success bell, < 0.8s)*
   - `snap.mp3` *(crisp finger snap / camera shutter switch, < 0.2s)*
2. Actualiza las extensiones `.wav` → `.mp3` en `AUDIO_FILES` dentro de `src/timeline.config.ts`.

---

## 5. Comandos Rápidos

```bash
cd promo-video

# 1. (Ya ejecutado) Generar pistas base de audio y SFX en public/audio/
npm run audio

# 2. Abrir Remotion Studio para previsualizar en tiempo real a 60 fps
npm run studio

# 3. Exportar versión Hero Web 16:9 (1920x1080)
npm run render:web

# 4. Exportar versión Ads Vertical 9:16 (1080x1920)
npm run render:vertical
```
