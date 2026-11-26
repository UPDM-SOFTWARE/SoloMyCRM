# SoloMyCRM · Laboratorio Visual (`promo-video`)

Espacio 100% separado del código de producción de **SoloMyCRM** para diseñar, probar y exportar **herramientas visuales** (componentes animados, mockups interactivos, tarjetas KPI, transiciones, cursores, fondos) que luego se ensamblarán en el video profesional del CRM.

Misma arquitectura probada que usamos en **AgendiNow** (`Remotion + React + TypeScript @ 1920×1080 60fps`).

## Estructura

```text
promo-video/
├── public/                 # Logos, capturas, audio y recursos estáticos
├── src/
│   ├── theme.ts            # Paleta SoloMyCRM, tipografías (Plus Jakarta Sans / JetBrains Mono) y constantes
│   ├── components/         # Herramientas visuales reutilizables (MotionPrimitives, mockups CRM, etc.)
│   ├── lab/                # Composiciones de prueba para previsualizar cada herramienta aislada
│   ├── scenes/             # (Futuro) Escenas del video promocional final
│   ├── Root.tsx            # Registro de composiciones visibles en Remotion Studio
│   └── index.ts            # Punto de entrada de Remotion
├── remotion.config.ts
├── tsconfig.json
└── package.json
```

## Comandos

Ejecuta siempre desde la carpeta `promo-video/`:

```bash
cd promo-video

# Abrir el estudio visual interactivo en el navegador
npm run studio

# Verificar tipos de TypeScript
npm run typecheck

# Exportar el showcase del laboratorio a MP4
npm run render:lab
```
