# Weather Story — Audio Cues

Voice duration: 55.8s (1674 frames @ 30fps)

## Music
- **Style:** Gentle, storybook waltz (3/4 time), music box / celesta lead with soft strings
- **Loop:** 8-bar phrase, enters at frame 0, fades at frame 1000 (white sky), low drone continues to end
- **Level:** -6 dB vs voice (50% gated RMS)

## SFX Events (frame → time → description)

| Frame | Time | Event | Sound |
|-------|------|-------|-------|
| 0 | 0.0s | Hook - finger touches glass | Soft glass *ting* |
| 30 | 1.0s | Chalk sun bleeds to sky | Magic *shimmer* (rising pitch) |
| 105 | 3.5s | Cut to wide town | *Whoosh* (camera move) |
| 120 | 4.0s | Fields burning | Low *crackle* (fire) |
| 360 | 12.0s | Storm shot - roof tears off | *Ripping wood* + *wind howl* |
| 380 | 12.7s | Roof flies away | *Whoosh* + *thud* (distant) |
| 480 | 16.0s | Fog shot | *Fog horn* (distant, muffled) |
| 500 | 16.7s | Fleet vanishes | *Bubbles* + *water swallow* |
| 600 | 20.0s | Reactions shot | *Creak* (floorboard), *whisper* texture |
| 620 | 20.7s | Grandmother throws salt | *Granular scatter* |
| 750 | 25.0s | Pivot - wipes window | *Cloth wipe* (sharp) |
| 752 | 25.1s | Sky goes white | *Reverse suck* (silence vacuum) |
| 760 | 25.3s | White flash | *High sine* (4 frames) |
| 1000 | 33.3s | Final shot begins | *Breath in* |
| 1100 | 36.7s | Trembling chalk draws | *Chalk scratch* (irregular) |
| 1250 | 41.7s | Cloud completes | *Pop* (soft) |
| 1260 | 42.0s | First raindrop | *Plink* (on glass) |
| 1300 | 43.3s | Rain on window only | *Rain patter* (localized, stereo) |
| 1674 | 55.8s | End | *Final plink* + music drone fade |

## Mix Notes
- Music: -6 dB gated RMS vs voice
- SFX: -6 dB peaks capped at 0.7× voice peak
- Run `python mix.py voice.mp3 music.wav sfx.wav` → mix.wav
- Then `bash finish.sh "The Child Who Drew the Weather"`