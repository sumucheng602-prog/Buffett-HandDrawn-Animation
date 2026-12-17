# Buffett Hand-Drawn Animation

A 16:9 Remotion starter project for a Mandarin explainer about Warren Buffett. Art direction: warm ivory paper, black ink outlines, restrained orange accents, a recurring cartoon portrait and a cartoon marker hand that tracks the active drawing point.

## Build
Requires Node.js 20+, FFmpeg and Python 3.10+.

```bash
npm install
python -m pip install edge-tts
python scripts/make_voice.py
npm run render
```

Output: `out/buffett-intro.mp4` (1920x1080, 30 fps). Preview with `npm run preview`.

The animated hand is a stylized vector cartoon, not live-action footage or a detailed anatomical rig. This repository contains source code, not a pre-rendered MP4. Edge neural TTS requires network access. Educational content only; not investment advice.
