# Loose End

**Show it a photo of something you love. It is knitted in front of you, the wind takes it, and you unravel your house into a bridge to bring it home.**

### [Play it in the browser](https://tsunamidevs.github.io/loose-end/)

![A photo of a corgi becomes a knitted corgi; the house becomes a bridge; the house is knitted again](loose-end.webp)

Phone: joystick at the bottom left, drag to look around. Computer: W, A, S, D and drag. Nothing to install. Your photo is handled on your own device and is not sent anywhere. No tracking.

The [film](film/loose-end.mp4) shows it in one minute, with sound.

## How it is made

- An AI (Claude, model Opus 5.6) had the ideas, made the design and wrote the code. Two people set the goal, played it and gave feedback on each round.
- The house, the bridge and the new house are the same stitches. Each one has a place in all three.
- Your photo: a small AI model finds the thing in the picture. Ordinary code then works out the depth from its outline, as if it were filled with balls, each as large as fits, picks the wools and knits it, round by round. No AI model makes the shape.
- Four things in the house began as museum photographs. There an AI model (TripoSR) made the rough solid, and code knitted over it. [See how](making/README.md).

**Tools:** Claude, TripoSR, rembg with IS-Net, U2-Net (small), MobileNet v2, ONNX Runtime Web, three.js, Python with NumPy, SciPy and scikit-image, esbuild, Playwright, ffmpeg. Gemini gave opinions on film versions and made nothing in the game.

## What is untested, and what does not work

- **Nobody has worn a headset with it yet.** The VR mode has only passed in an emulator.
- Automatic tests ran in Chromium browsers only.
- The photo part loads 12 MB when you ask for it. It is switched off in VR and on the first Quest.
- Not every photo works. In a test on an earlier build, 14 of 20 photos could be named from the knitted thing alone. One whole thing on a calm background works best.

## Build it

Needs Node.js.

```
cd src
npm install
npm run build
npm start
```

`build` writes `app.js` and `keepsake/work.js`; `start` shows the page at http://localhost:8080. The page itself is plain files and runs from any web server. VR needs https.

| Folder | What is in it |
|---|---|
| `src/` | the source |
| `keepsake/` | the photo part: two small models, their runtime, five museum photographs to try |
| `making/` | how photographs became knitted things |
| `film/` | the film |
| `licences/` | licence texts of other people's work |

## Licence

Our code is under the [MIT licence](LICENSE).

**These files are not ours** and keep their own licences: `keepsake/find.onnx`, `keepsake/creature.onnx`, `keepsake/ort.js`, `keepsake/ort-load.js`, `keepsake/ort.wasm`, the photographs `keepsake/1.jpg` to `5.jpg` and everything in `making/photos/`, and the recordings in `sound.mp3`. `app.js` contains three.js. Every picture, model and sound, with its source and licence, is in [ASSETS.md](ASSETS.md).
