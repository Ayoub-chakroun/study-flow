---
id: l1-mm-video
title: Video, compression and formats
lang: en
minutes: 20
tags: [multimedia, l1, video, compression]
prereqs: [l1-mm-digital-image]
---

## Learn

### What a video is

A video is a series of images shown at a set rate. Above about 20 images per second the eye sees continuous motion. In multimedia it usually comes with sound. Smoothness is measured in **FPS** (frames per second).

### Analog video

Analog video is a continuous signal made for TV screens. The standards depend on the mains frequency (50 Hz in Europe, 60 Hz in the USA and Japan). They all use **interlaced** display: odd lines first, then even lines. They rely on the persistence of tube screens.

| Standard | Where | Frequency |
| --- | --- | --- |
| PAL | Europe, Africa, parts of Asia | 50 Hz |
| NTSC | USA, Canada, Japan, Central America | 60 Hz |
| SECAM | Europe | 50 Hz |

PAL/SECAM codes 625 lines but shows 576 (8% are kept for synchronisation), at 25 images per second, in 4:3.

### Digital video

Digital video is a sequence of frames, each a rectangular matrix of pixels. Interlacing is usually not used; digital monitors refresh 75 times per second or more.

### Compression: remove redundancy

- **Spatial redundancy**: repeated information inside one image, such as a plain area. Each image can be coded as a JPEG on its own: this is **MJPEG** (Motion JPEG). Any frame can be reached directly, which suits video editing (8 to 10 Mbps).
- **Temporal redundancy**: two neighbouring images are almost the same. Store only what changes.
  - **I images** (intra-coded): full images coded in JPEG, the key images.
  - **P images** (predictive): only the pixels that changed since the previous image.

### Formats

| Format | Notes |
| --- | --- |
| AVI (.avi) | Windows; many codecs such as DivX; light files |
| MPEG (.mpg) | standards from the Moving Picture Experts Group (1988) |
| MOV / QT (.mov) | Apple QuickTime; macOS and Windows; rival of AVI |
| RA (.ra) | Real Audio; audio streaming at low bit rate |
| VDO (.vdo) | proprietary, live video over the Internet |
| VIV (.viv) | VivoActive, real-time video streaming |

MPEG family: **MPEG-1** 1,5 Mbps, VHS quality, Video CD. **MPEG-2** digital TV and DVD, up to 40 Mbps, 5.1 audio. **MPEG-4** web and mobile. **MPEG-7** describing and searching audio and video content.

## Learn (beginner)

### A flip book

A video is a flip book. Each page is a picture; flip fast enough (more than 20 pages a second) and the drawing moves.

### Why P images save space

In a news broadcast the background hardly moves. Instead of saving the whole picture 25 times a second, save one full picture (I) and then only the changes (P).

### Check yourself

Which kind of compression does MJPEG use?

<details><summary>Answer</summary>

Only spatial: each frame is a separate JPEG.

</details>

### Common mistakes

- Thinking MPEG-7 is a better video codec. It is for describing and searching content.
- Swapping the frequencies: PAL and SECAM 50 Hz, NTSC 60 Hz.
- Forgetting that P images depend on the previous image.

### In one sentence

A video is more than 20 images per second, and compression removes spatial redundancy (JPEG per frame) and temporal redundancy (I and P images).

## Key points

- Above about 20 images per second motion looks continuous; fluidity in FPS.
- Analog: interlaced; PAL and SECAM 50 Hz, NTSC 60 Hz; PAL/SECAM 625 lines, 576 shown, 25 images/s, 4:3.
- Spatial redundancy: MJPEG. Temporal redundancy: I (full) and P (changes) images.
- MPEG-1 VCD, MPEG-2 DVD and TV, MPEG-4 web and mobile, MPEG-7 content description.

## Cards

Q: What is FPS?
A: Frames per second, the measure of a video's smoothness.

Q: What is interlaced display?
A: Odd lines are shown first, then even lines.

Q: Frequency of PAL, SECAM and NTSC?
A: PAL and SECAM 50 Hz, NTSC 60 Hz.

Q: How many lines does PAL/SECAM code and show?
A: It codes 625 lines and shows 576, at 25 images per second.

Q: What is spatial redundancy?
A: Repeated information inside one image, such as a plain area.

Q: What is MJPEG and what is it good for?
A: Each frame coded as a JPEG; good for editing because any frame is reached directly.

Q: I image vs P image?
A: I is a full key image (JPEG); P holds only the pixels that changed since the previous image.

Q: What is MPEG-2 used for?
A: Digital TV and DVD, up to 40 Mbps, with 5.1 audio.

Q: What is MPEG-7 for?
A: Describing and searching audio and video content.

## Quiz

### Which standard runs at 60 Hz?
- [ ] PAL
- [x] NTSC
- [ ] SECAM
> NTSC is used in the USA, Canada and Japan.

### Which images store only the changes?
- [ ] I images
- [x] P images
- [ ] JPEG images
> P means predictive.

### Which format belongs to Apple?
- [ ] AVI
- [x] MOV
- [ ] RA
> QuickTime movie.

## Practice

1. A video at 25 images per second lasts 2 minutes. How many images does it have?
   <details><summary>Solution</summary>

   25 × 120 = 3000 images.

   </details>

2. Raw size of 1 second of 640 × 480 true-colour video at 25 images per second, in Mo.
   <details><summary>Solution</summary>

   One image is 921 600 octets. × 25 = 23 040 000 octets ≈ 22 Mo. This is why compression is needed.

   </details>
