# COSMOS — Beyond the Known

A 35-second cinematic space sequence built entirely with code using Remotion and React.

## Film specifications

- Duration: 35 seconds
- Resolution: 1920 × 1080 (Full HD)
- Frame rate: 30 fps
- Total frames: 1,050
- Format: MP4 (H.264, rendered by Remotion)
- Audio: silent by design

## Visual chapters

1. **The Infinite** — a distant point of light emerges in a deep starfield.
2. **Beyond the Known** — cinematic title reveal.
3. **New Worlds** — luminous planets, atmospheric glow and orbital rings.
4. **The Portal** — a rotating interstellar gateway.
5. **Keep Looking Up** — final title and closing frame.

All visuals are generated procedurally in React and SVG. No stock footage or external image assets are required.

## Requirements

- Node.js 20 or newer
- npm

## Install

```bash
npm install
```

## Preview in Remotion Studio

```bash
npm run start
```

## Render the MP4

```bash
npm run render
```

The output is written to:

`public/cosmos-beyond-the-known.mp4`

## Render a poster frame

```bash
npm run still
```

The poster is written to:

`public/cosmos-poster.png`

## Project structure

```
remotion-random-cinematic/
├── public/
├── src/
│   ├── index.ts
│   ├── Root.tsx
│   └── SpaceFlight.tsx
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```
