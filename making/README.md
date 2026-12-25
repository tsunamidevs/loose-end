# How photographs became knitted things

There are two ways, and they are not the same.

## 1. Your photo, on your device

![Photo and knitted thing: a dog, a mug, a doll](your-photo.jpg)

1. A small AI model (U2-Net, small version) marks the thing in the picture.
2. Ordinary code works out the depth from the outline: as if it were filled with balls, each as large as fits. Legs are knitted as round legs, a mug becomes a round mug. The back is a guess from the front. No AI model does this part.
3. The code picks a few wools from the colours of the photo, casts on, and lays round after round of stitches.
4. A second small model (MobileNet v2) answers one question: is it an animal or a cuddly toy? Only then may it get button eyes.

The code is in `../src/keepsake.js` and `../src/keepwork.js`. In a test on an earlier build, a network that saw only the knitted figure named 14 of 20 photos. With the smaller settings for phones it was 12 of 20.

The doll and the mug on the shelf were made the same way, with larger stitches, and Claude then chose calmer wools (`code/calm.py`).

## 2. Four museum things

![Four museum photographs, the AI shapes, and the knitted things](museum-things.png)

1. **Photograph:** CC0, from two museums (`code/fetch-photos.py`). rembg with IS-Net removes the background (`code/cut.py`).
2. **Shape:** TripoSR, an AI model, turns one photograph into one rough solid (`code/shape.py`). It ran on an ordinary PC's processor, 28 to 62 seconds each. The back is a guess with muddy colours.
3. **Knitting:** code smooths the solid, casts on at one point and knits round after round at equal distances (`code/knit.py`). The colours come from the photograph, not from the AI shape.
4. **In the game:** place, direction and wool of each stitch, 13 bytes a stitch (`code/export.py`). The hippopotamus stood on its front legs only, so `code/level.py` draws the hind legs down to the floor.

The bird went the same way, but from a drawing made by code (`code/draw.py`).

## Sounds

`code/sound-kit.py` cuts, cleans and packs the recordings. `code/sound-steps-purr.py` then puts in the steps and the purr.

## Who did what

Claude (an AI, model Opus 5.6) had the ideas, made the design and wrote the code, including the scripts here. It also chose the photographs, the sizes, the wools and where the eyes sit. Two people set the goal, played it and gave feedback on each round.

The scripts are here to be read. They are the ones that were used, and they expect folders and downloaded models that are not included. Sources and licences: [ASSETS.md](../ASSETS.md).
