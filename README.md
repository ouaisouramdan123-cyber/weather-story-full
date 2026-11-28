# The Child Who Drew the Weather
Animated vertical cartoon short (1080×1920, 30 fps, 55.8s) — Remotion + Three.js

## Story
Whatever Leila draws on her bedroom window becomes the weather. Sun burns fields, storm flings roofs, fog swallows fleets. Until she wipes the glass clean — sky goes white, world holds its breath. One trembling chalk cloud. Rain falls on her window only.

## Quick Start
```bash
npm install
npm run start        # Opens Remotion Studio for preview
npm run render       # Renders final 2K video to out/weather/
```

## Project Structure
```
weather-story/
├── package.json
├── remotion.config.ts
├── tsconfig.json
├── finish.sh
├── public/
│   └── voice.mp3          # ElevenLabs voiceover (55.8s)
├── script.txt             # Narration script
├── audio/
│   ├── cues.md            # SFX/music timing table
│   ├── mix.py             # Audio mixer (music -6dB, SFX -6dB)
│   ├── music.py           # Procedural music generator
│   ├── sfx.py             # SFX definitions
│   ├── sfx_gen.py         # SFX synthesizer
│   ├── dsp.py             # DSP utilities
│   ├── instruments.py     # Synth instruments
│   └── timeline.py        # Audio timeline
├── scripts/
│   ├── render-stills.mjs  # Look-check stills
│   ├── short_qa.py        # Frame-by-frame QA
│   └── sbs_sheet.py       # Side-by-side comparison sheets
└── src/
    ├── index.ts
    ├── Root.tsx
    └── videos/weather-story/
        ├── WeatherShort.tsx    # Main composition
        ├── story.ts            # Shots, camera, DOF, actors, FX (55.8s timed)
        ├── world.ts            # 3D world, sky, fog, lighting
        ├── build.ts            # Town, props, Kenney kit
        ├── paint.ts            # Canvas2D painted textures
        ├── toon.ts             # Bean-head character drawing (Pen API)
        ├── cast.ts             # Billboard characters, crowds, effects
        ├── ink.ts              # Ink outline pass
        ├── lensblur.ts         # Depth of field
        ├── grade.ts            # Color grade
        ├── lights.ts           # Light presets (day/golden/white/storm)
        ├── shade.ts            # Two-tone shading
        └── cardshade.ts        # Character card lighting
```

## Render Pipeline
1. **Preview:** `npm run start` → Remotion Studio at http://localhost:3000
2. **Look check:** `node scripts/render-stills.mjs out/weather x_ "0,105,360,480,600,750,1000,1250,1674" 0.5`
3. **Full render:** `npm run render` (outputs `out/weather/video.mp4`)
4. **Audio mix:** `python3 audio/mix.py public/voice.mp3 audio/music.wav audio/sfx.wav`
5. **Finalize:** `bash finish.sh "The Child Who Drew the Weather"`

## Requirements
- Node 22+
- Python 3.10+ with numpy, Pillow
- ffmpeg
- Chrome/Chromium (for Remotion rendering)

## Output
- `out/weather/The_Child_Who_Drew_the_Weather.mp4` — H.264 CRF 17, AAC 192k, 1080×1920
- `out/weather/qa/qa_sheet.jpg` — QA contact sheet

## Style Reference
Based on "The Bridge That Fell for a Song" look:
- Flat 2D bean-head characters (plum ink outlines) in painted 3D world
- Black ink lines, depth-of-field, gliding cameras
- Music & SFX at 50% voice level (-6 dB gated RMS)

## License
MIT — code and generated assets. Voice file excluded (ElevenLabs TOS).