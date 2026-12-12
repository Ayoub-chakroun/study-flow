---
id: l1-mm-image-processing
title: Image synthesis, digitization and segmentation
lang: en
minutes: 25
tags: [multimedia, l1, image, segmentation]
prereqs: [l1-mm-digital-image]
---

## Learn

### Synthesis, analysis, processing

- **Computer graphics (infographie)**: using a computer to create, store and change images.
- **Image synthesis**: the computer generates an image from a model. It is interactive when the user controls it with a mouse, pen or keyboard.
- **Image analysis**: the computer interprets the world through images and extracts meaning or decisions.
- **Image processing**: transforming images to improve them or extract information.

Synthesis goes from a model to an image. Analysis goes from an image back to a model.

The three phases of synthesis:

1. **Modelling**: a mathematical description of the objects of the scene.
2. **Model management**: what must be seen and how.
3. **Rendering**: producing the image from the model.

### Acquisition

You need light sources and a camera. The optics focus the scene on a sensor (photo paper, CCD cells). To be processed by a computer, the image must then be digitized.

### Digitization: sampling and quantization

An image is continuous; its digital version is discrete. Two steps:

- **Sampling** (spatial): cut the image into pixels. It sets the spatial resolution. Too coarse and the image becomes useless; too fine and there are too many pixels. Under-sampling removes points, over-sampling adds points.
- **Quantization** (colour): code each sample on a limited number of bits. N bits give 2ᴺ levels from 0 (black) to 2ᴺ − 1 (white). Too few bits destroy information; too many are wasted.

The three size measures are linked: **Resolution = Definition / Dimension**, **Definition = Resolution × Dimension**, **Dimension = Definition / Resolution**.

### Segmentation

Segmentation splits an image into **homogeneous regions** by a criterion: colour, texture, grey level. It helps to identify objects, to search similar images, to compress, and to understand a scene.

Uses: medicine (tumours, organs), biometrics (face, fingerprint, iris), video surveillance, robotics, satellite images, character reading, quality control, document analysis.

### Segmentation methods

| Family | Methods |
| --- | --- |
| Global | histogram thresholding, pixel classification (supervised or not), clustering (k-means, c-means), contour extraction |
| Local, bottom-up | **region growing**: start from seeds and add similar neighbours |
| Local, top-down | **split and merge**: split while a region is not homogeneous, then merge similar neighbours |
| Mixed | active contours, region-contour cooperation |

### Thresholding

Choose a threshold s, by hand or automatically (Otsu's method). Each pixel becomes 1 if its value is at least s, else 0. This is binarization.

With s = 5:

```
2 7 3        0 1 0
6 5 1   ->   1 1 0
9 4 8        1 0 1
```

Histogram-based segmentation: find a peak (mode) of the histogram, threshold around it, keep the largest connected region, then repeat with the next peak.

Region-contour methods must solve two problems: **detecting** the contours and **closing** them to get complete regions.

## Learn (beginner)

### Two directions

Drawing a house from a plan is synthesis. Looking at a photo and saying "this is a house" is analysis.

### Thresholding as a sieve

Thresholding is a sieve: every pixel brighter than the mesh stays (1), the rest falls through (0). The result is a black-and-white image where objects stand out.

### Check yourself

Region growing: bottom-up or top-down?

<details><summary>Answer</summary>

Bottom-up. It starts from small seeds and grows. Split and merge is top-down.

</details>

### Common mistakes

- Mixing sampling (number of pixels) with quantization (number of bits per pixel).
- Forgetting to say which side of the threshold gets 1. State the rule.
- Calling split and merge bottom-up.

### In one sentence

Synthesis builds images from models, digitization samples space and quantizes colour, and segmentation cuts an image into homogeneous regions, for example by thresholding.

## Key points

- Synthesis: model to image (modelling, management, rendering). Analysis: image to meaning.
- Sampling sets the number of pixels; quantization sets the bits per pixel.
- Resolution = Definition / Dimension.
- Segmentation = partition into homogeneous regions.
- Thresholding (manual or Otsu), region growing (bottom-up), split and merge (top-down).

## Cards

Q: Difference between image synthesis and image analysis?
A: Synthesis generates an image from a model; analysis extracts information from an image.

Q: The three phases of image synthesis?
A: Modelling, model management, rendering.

Q: What does sampling set? and quantization?
A: Sampling sets the number of pixels; quantization sets the number of levels (bits) per pixel.

Q: What is segmentation?
A: Splitting an image into homogeneous regions by a criterion such as colour or texture.

Q: How does region growing work?
A: From seed pixels, it adds similar neighbours. It is bottom-up.

Q: How does split and merge work?
A: Split regions until each is homogeneous, then merge similar neighbours. It is top-down.

Q: Name an automatic thresholding method.
A: Otsu's method.

Q: Two problems of contour-based segmentation?
A: Detecting the contours and closing them.

## Quiz

### Which method is top-down?
- [ ] Region growing
- [x] Split and merge
- [ ] k-means
> It starts from the whole image and divides it.

### A 2 × 2 image [3 8; 5 1] is thresholded with s = 5 (1 if value ≥ 5). Result?
- [x] [0 1; 1 0]
- [ ] [1 0; 0 1]
- [ ] [0 1; 0 0]
> 8 and 5 reach the threshold.

### Too few bits in quantization gives
- [x] a loss of image information
- [ ] too many pixels
- [ ] a vector image
> Neighbouring shades merge into the same level.

## Practice

1. Binarize with s = 4 (1 if value ≥ 4): rows [1 4 6], [3 9 2], [5 0 4].
   <details><summary>Solution</summary>

   ```
   0 1 1
   0 1 0
   1 0 1
   ```

   </details>

2. Give one use of segmentation in medicine, one in biometrics and one in industry.
   <details><summary>Solution</summary>

   Outlining a tumour; recognising a face or a fingerprint; quality control on a production line.

   </details>
