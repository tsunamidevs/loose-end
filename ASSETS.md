# Every picture, model, sound and font

Licences read at their source on 24 December 2026. "Ads" means: may be used commercially and in advertising. CC0 asks for nothing; MIT and Apache 2.0 ask that the licence text stays with the work ([licences/](licences/)).

| What | Where it is used | Author or owner | Licence | Commercial and ads | Source |
|---|---|---|---|---|---|
| **Pictures** | | | | | |
| Hippopotamus ("William"), 17.9.1 | knitted on the shelf; `making/` | The Metropolitan Museum of Art | CC0 (Open Access) | yes | [page](https://www.metmuseum.org/art/collection/search/544227) |
| Rabbit, 1966.449 | knitted on the shelf; `making/` | The Cleveland Museum of Art | CC0 | yes | [page](https://clevelandart.org/art/1966.449) |
| Frog-Shaped Guttus (Oil Flask), 1985.176 | knitted on the shelf; `making/` | The Cleveland Museum of Art | CC0 | yes | [page](https://clevelandart.org/art/1985.176) |
| Teapot with Begonias, 2022.168 | knitted on the shelf; `making/` | The Cleveland Museum of Art | CC0 | yes | [page](https://clevelandart.org/art/2022.168) |
| Frog Amulet, 1980.123 | `keepsake/1.jpg` | The Cleveland Museum of Art | CC0 | yes | [page](https://clevelandart.org/art/1980.123) |
| Turtle Bell Push, 1966.473 | `keepsake/2.jpg` | The Cleveland Museum of Art | CC0 | yes | [page](https://clevelandart.org/art/1966.473) |
| Vessel in the Shape of a Wild Boar, 1977.42 | `keepsake/3.jpg` | The Cleveland Museum of Art | CC0 | yes | [page](https://clevelandart.org/art/1977.42) |
| Cat, 1942.776 | `keepsake/4.jpg` | The Cleveland Museum of Art | CC0 | yes | [page](https://clevelandart.org/art/1942.776) |
| Bulldog (a small stone figure), 1966.450 | `keepsake/5.jpg` | The Cleveland Museum of Art | CC0 | yes | [page](https://clevelandart.org/art/1966.450) |
| Knitted rag doll | knitted on the shelf; film; `making/` | Petey21, who also made the doll | CC0 | yes | [page](https://commons.wikimedia.org/wiki/File:Knitted_rag_doll.jpg) |
| Coffee - Massachusetts (red mug) | knitted on the shelf; film; `making/` | Daderot | CC0 | yes | [page](https://commons.wikimedia.org/wiki/File:Coffee_-_Massachusetts.jpg) |
| Pembroke Welsh Corgi, aged 14 (cropped) | film, preview picture, README; `making/` | Sean Dudley | public domain by the photographer, and CC0 | yes | [page](https://commons.wikimedia.org/wiki/File:Pembroke_Welsh_Corgi,_aged_14_(cropped).jpg) |
| Bird | on the post | drawn by our code (`making/code/draw.py`) | MIT | yes | this project |
| `first.jpg`, `first-tall.jpg`, `og.jpg`, `loose-end.webp`, `making/*.jpg`, `making/*.png` | loading picture, preview, README | pictures of the game and of the steps, with the photographs above | MIT; the photographs as above | yes | this project |
| `icon.png` | browser tab | drawn by our code | MIT | yes | this project |
| **3D** | | | | | |
| House, bridge, land, trees, cat, figure, furniture | the game | built by our code, no model files | MIT | yes | this project |
| Rough solids of the hippopotamus, rabbit, flask, teapot and bird | only the stitches laid over them are in `src/knits.js` | made with TripoSR (Tripo AI, Stability AI) | MIT (code and weights) | yes | [code](https://github.com/VAST-AI-Research/TripoSR), [weights](https://huggingface.co/stabilityai/TripoSR) |
| Doll and mug | `src/knits.js` | our code, from the photographs above | MIT | yes | this project |
| **AI models and their runtime** | | | | | |
| U2-Net, small version (u2netp) | `keepsake/find.onnx`, changed: takes any picture size, gives only the first of its seven answers | Xuebin Qin and others; file from rembg by Daniel Gatis | Apache 2.0; rembg MIT | yes | [model](https://github.com/xuebinqin/U-2-Net), [file](https://github.com/danielgatis/rembg) |
| MobileNet v2, int8 | `keepsake/creature.onnx` | ONNX Model Zoo | Apache 2.0 | yes | [page](https://github.com/onnx/models/tree/main/validated/vision/classification/mobilenet) |
| ONNX Runtime Web 1.31.1 | `keepsake/ort.js`, `ort-load.js`, `ort.wasm` | Microsoft | MIT, with notices of others | yes | [page](https://github.com/microsoft/onnxruntime) |
| TripoSR; rembg with IS-Net | used while making, not in this folder | Tripo AI and Stability AI; Daniel Gatis; Xuebin Qin and others | MIT; MIT and Apache 2.0 | yes | [TripoSR](https://github.com/VAST-AI-Research/TripoSR), [rembg](https://github.com/danielgatis/rembg), [IS-Net](https://github.com/xuebinqin/DIS) |
| three.js 0.188 | inside `app.js` | three.js authors | MIT | yes | [page](https://threejs.org) |
| **Sounds in `sound.mp3`**, also in the film, cut and softened by code | | | | | |
| Stove: Campfire Crackling | the game | Nicholas A. Judy | CC0 1.0 | yes | [page](https://archive.org/details/Designers-Choice-Collection-Fire) |
| Needles: Sticks, Popsicle, Drop | the game | Nicholas A. Judy | CC0 1.0 | yes | [page](https://archive.org/details/Designers-Choice-Collection-Wood) |
| Running wool, wings: Flag, Large, Flapping | the game | Nicholas A. Judy | CC0 1.0 | yes | [page](https://archive.org/details/Designers-Choice-Collection-Cloth) |
| Cat: Kitten, Meow | the game | Nicholas A. Judy | CC0 1.0 | yes | [page](https://archive.org/details/Designers-Choice-Collection-Animals) |
| Purring: Cat Purring, Looped | the game | Nicholas A. Judy | CC0 1.0 | yes | [page](https://archive.org/details/Designers-Choice-Collection-Animals) |
| Steps on snow and wool: Footsteps, Snow, Crunchy | the game | Nicholas A. Judy | CC0 1.0 | yes | [page](https://archive.org/details/designers-choice-complete) |
| Music, wind, kettle | the game, the film | made by our code while the game runs; the melody was written for it by Claude | MIT | yes | this project |
| **Fonts** | | | | | |
| Georgia, or Times New Roman, or another serif | the page | the font already on the visitor's device; no font file is shipped | none needed | yes | - |
