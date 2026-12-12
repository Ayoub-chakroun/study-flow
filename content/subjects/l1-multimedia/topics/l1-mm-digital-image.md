---
id: l1-mm-digital-image
title: Digital images and colour
lang: en
minutes: 30
tags: [multimedia, l1, image, pixel, rgb]
prereqs: [l1-mm-intro]
---

## Learn

### Image and digital image

An image is a 2D picture of a 3D scene. A **digital image** is a grid of small elements called **pixels** (picture elements; voxels in 3D). The pixel at (i, j) holds a value s(i, j), measured at its centre or averaged over its surface.

A digital image can be acquired (scanner, camera), created (mouse, graphics tablet, 3D modelling), processed (resize, recolour) and stored on a disk.

### Neighbourhood

- **4-neighbourhood**: the 4 pixels that share an edge.
- **8-neighbourhood**: the 8 pixels that share an edge or a corner.
- **6-neighbourhood**: on a hexagonal grid.

### Characteristics of an image

- **Dimension**: the size.
- **Resolution**: how fine the details are.
- **Noise**: a sudden jump of a pixel's intensity compared with its neighbours, caused by lighting or the sensor.
- **Histogram**: how often each grey level (or colour) appears.
- **Luminance**: how bright the points are.
- **Contrast**: the difference between dark and light regions.

### Definition and resolution

- **Definition** = number of pixels = columns × rows.
- **Resolution** = pixels per inch, in **ppp/ppi** (screen) or **dpi** (print). One inch (pouce) is 2,54 cm.
- Resolution = Definition / Dimension, so Definition = Resolution × Dimension.

A sheet of 8,5 × 11 inches scanned at 300 dpi gives 2550 × 3300 = 8 415 000 pixels.

### Grey levels and bits

Each pixel is coded on N bits, so it takes 2ᴺ values, from 0 (black) to 2ᴺ − 1 (white). 1 bit gives 2 values, 8 bits (one octet) give 256, 24 bits give 16 777 216.

1 Ko = 2¹⁰ = 1024 octets, 1 Mo = 2²⁰ octets, 1 Go = 2³⁰ octets.

### Four kinds of bitmap image

The course writes (p, M): p is the number of matrices (planes), M + 1 the number of intensity values.

| Kind | (p, M) | Bits per pixel | 640 × 480 size |
| --- | --- | --- | --- |
| Binary (black and white) | (1, 1) | 1 | 37,5 Ko |
| Grey levels | (1, 255) | 8 | 300 Ko |
| True colour (RGB) | (3, 255) | 24 | 900 Ko |
| Indexed colour | (1, n − 1) | index into a palette of n colours | depends on n |

Size = number of pixels × bits per pixel. 640 × 480 = 307 200 pixels; × 24 bits = 7 372 800 bits = 921 600 octets = 900 Ko.

### Colour: additive and subtractive

- **Additive synthesis (RGB)**: light on a screen. Start from black; red + green + blue gives white.
- **Subtractive synthesis (CMY)**: pigments on paper. Start from white; cyan + magenta + yellow gives black.

**RGB**: each colour is a triplet. {255, 255, 255} is white, {255, 0, 0} pure red, {100, 100, 100} a grey. With 8 bits per channel, 24 bits in total, a pixel can take 2²⁴ ≈ 16,7 million colours.

**Colour cube**: black at the origin, white at (255, 255, 255). The corners (255,0,0), (0,255,0), (0,0,255) are red, green, blue; the opposite corners are cyan, magenta, yellow. The diagonal from black to white is the grey axis.

**CMYK (CMJN)**: printing with cyan, magenta, yellow plus black (key), because mixing the three inks gives a poor and costly black.

Careful: with 16 bits per channel there are 65 536 shades (the slide writes 65 535) and 2⁴⁸ ≈ 281 000 billion colours, not 281,4 billion.

### Bitmap and vector images

| | Bitmap (matricielle) | Vector (vectorielle) |
| --- | --- | --- |
| Made of | a grid of pixels | shapes described by maths (points, lines, curves) |
| Zoom | loses quality (pixels show) | no loss of quality |
| Size | grows with resolution | usually smaller |
| Formats | BMP, JPEG, PNG, GIF, TIFF, RAW | SVG, EPS, WMF, EMF, Illustrator, AutoCAD |

A vector line stores a start point, an end point, a thickness, a pattern and a colour.

## Learn (beginner)

### A mosaic

A bitmap image is a mosaic of tiny tiles. Each tile has one colour. Zoom in and you see the tiles. A vector image is a recipe: "draw a red circle of radius 3 here". Zoom in and the computer just redraws it bigger.

### Counting the size

Multiply three things: width in pixels, height in pixels, bits per pixel. Divide by 8 for octets, then by 1024 for Ko.

### Check yourself

Size of a 100 × 100 grey-level image?

<details><summary>Answer</summary>

10 000 pixels × 8 bits = 80 000 bits = 10 000 octets ≈ 9,8 Ko.

</details>

### Common mistakes

- Using 1000 instead of 1024 for Ko in this course.
- Forgetting the ×3 (24 bits) for a colour image.
- Mixing up additive (screen, gives white) and subtractive (ink, gives black).

### In one sentence

A digital image is a grid of pixels coded on N bits each, its size is pixels × bits, and colour comes from RGB light or CMY(K) ink.

## Key points

- Definition = columns × rows; resolution = pixels per inch (2,54 cm).
- N bits per pixel give 2ᴺ levels, 0 is black and 2ᴺ − 1 white.
- Binary 1 bit, grey 8 bits, true colour 24 bits, indexed = palette index.
- Size = pixels × bits per pixel.
- RGB is additive (gives white), CMY is subtractive (gives black); CMYK adds black ink.
- Bitmap loses quality when zoomed; vector does not.

## Cards

Q: What is the definition of an image?
A: Its number of pixels: columns × rows.

Q: What is resolution and its unit?
A: Pixels per inch (ppp, ppi, or dpi for print). One inch is 2,54 cm.

Q: Definition of an 8,5 × 11 inch sheet scanned at 300 dpi?
A: 2550 × 3300 = 8 415 000 pixels.

Q: Size of a 640 × 480 black-and-white image?
A: 307 200 bits = 38 400 octets = 37,5 Ko.

Q: Size of a 640 × 480 true-colour image?
A: 307 200 × 24 bits = 921 600 octets = 900 Ko.

Q: (p, M) for a grey-level image? for RGB?
A: (1, 255) and (3, 255).

Q: How many colours with 8 bits per RGB channel?
A: 2²⁴ ≈ 16,7 million.

Q: Additive or subtractive: a screen? a printer?
A: A screen is additive (RGB). A printer is subtractive (CMY, plus black).

Q: What is on the diagonal of the RGB cube?
A: The greys, from black (0,0,0) to white (255,255,255).

Q: Why add black (K) to CMY?
A: Mixing cyan, magenta and yellow gives an imperfect, costly black.

Q: Bitmap or vector for a logo you will print at many sizes?
A: Vector. It scales with no loss of quality.

Q: What is the 8-neighbourhood of a pixel?
A: The 8 pixels that touch it by an edge or a corner.

## Quiz

### What colour is {0, 255, 255} in RGB?
- [ ] Yellow
- [x] Cyan
- [ ] Magenta
> Green + blue give cyan.

### Which format is vector?
- [ ] PNG
- [ ] JPEG
- [x] SVG
> PNG and JPEG are bitmaps.

### What does an indexed-colour pixel store?
- [ ] Three values R, G, B
- [x] An index into a palette
- [ ] One bit
> The palette holds the real colours.

### A 40 × 40 pixel image measures 4 × 4 inches. Its resolution?
- [x] 10 dpi
- [ ] 160 dpi
- [ ] 1600 dpi
> Resolution = definition / dimension = 40 / 4.

## Practice

1. Compute the size in Ko of an 800 × 600 image in grey levels, then in true colour.
   <details><summary>Solution</summary>

   480 000 pixels. Grey: 480 000 octets ≈ 468,75 Ko. Colour: 1 440 000 octets ≈ 1406,25 Ko.

   </details>

2. A photo of 3000 × 2000 pixels is printed at 300 dpi. What size is the print in inches and in cm?
   <details><summary>Solution</summary>

   Dimension = definition / resolution: 10 × 6,67 inches, about 25,4 × 16,9 cm.

   </details>

3. How many grey levels with 4 bits per pixel? What value is white?
   <details><summary>Solution</summary>

   2⁴ = 16 levels; white is 15.

   </details>
