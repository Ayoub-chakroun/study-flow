---
id: l1-mm-sound
title: Sound, digitization and audio formats
lang: en
minutes: 30
tags: [multimedia, l1, sound, audio, compression]
prereqs: [l1-mm-intro]
---

## Learn

### What sound is

Sound is a wave caused by the mechanical vibration of a medium, fluid or solid. It travels through the elasticity of the medium as **longitudinal** waves. Our ears feel it as moving air. Without a **sound source** (an instrument, a voice, a speaker, wind or thunder) nothing vibrates, so there is no sound.

### The four characteristics

| Characteristic | What it tells | Unit or fact |
| --- | --- | --- |
| Frequency | high or low pitch | Hertz (Hz), vibrations per second |
| Timbre | piano or violin at the same note | made of harmonics |
| Intensity | loud or soft | decibels (dB), linked to amplitude |
| Speed | depends on the medium | air about 343 m/s, water about 1500 m/s |

- Human hearing goes from **20 Hz to 20 kHz**. Below is infrasound, above is ultrasound.
- A complex sound is a sum of sine waves. The **fundamental** is the main note; the other harmonics give the timbre.
- The denser the medium, the faster sound travels.

### Digitizing sound

A computer needs numbers. An analog-to-digital converter (CAN, *convertisseur analogique-numérique*) does it in three steps:

1. **Sampling** (échantillonnage): measure the signal at regular intervals. The sampling rate Fe sets the quality: higher Fe, better sound.
2. **Quantization** (quantification): give each sample a binary code on n bits, so 2ⁿ possible levels between −Vm and +Vm. The quantization step sets the precision.
3. **Coding** (codage): link the signal to its binary form. **PCM** codes each sample's real value; **delta** coding stores the differences between samples; there are also predictive and adaptive codings.

### Shannon's theorem

To lose no information, sample at least twice the highest frequency: **Fe ≥ 2 × Fmax**. Music on a CD reaches Fmax = 20 kHz, so Fe = 44,1 kHz is enough. Voice on the phone reaches 3700 Hz, so the minimum is 7400 Hz, and phones use 8 kHz.

Usual rates: CD 44,1 kHz, DVD 48 kHz, phone 8 kHz, digital radio 22,5 kHz.

Careful: the slide writes "Fe ≥ Fmax". The CD example (20 kHz → 44,1 kHz) only works with the factor 2.

### File size and bit rate

- Size in bits = **Fe × N × D × V**: rate, bits per sample, duration in seconds, number of channels (mono 1, stereo 2).
- Bit rate in bits per second = **Fe × N × V**.

A CD is 44 100 samples per second, 16 bits, stereo: 44 100 × 16 × 2 = 1 411 200 bit/s. One minute is about 10 Mo.

Multichannel sound is written X.Y: X main speakers, Y low-frequency channels (subwoofer). 1.0 is mono, 2.0 stereo.

### Compression

Compression makes a shorter file that sounds almost the same. It saves storage and bandwidth and speeds up transfers.

**Compression rate = compressed size / original size × 100.** 25 out of 100 gives 25%. With this definition, a high rate means a lightly compressed file close to the original, and a low rate means a small file with lower quality.

| Lossless | Lossy |
| --- | --- |
| The file after decompression is identical | The file differs a little, but sounds similar |
| Text, executables, data | Images, sound, video |
| RLE, LZW, FLAC, ALAC | MP3, AAC, ATRAC, PASC, Dolby AC-3 |

**RLE** replaces a run by (count, character): AAAAAAAAZZZEEEE becomes 8A3Z4E.

### How MP3 works

1. Cut the file into small chunks of equal length.
2. Analyse each chunk's spectrum (Fourier transform).
3. Remove the sounds we cannot hear, using a psychoacoustic model.
4. Code what is left with Huffman (lossless, like ZIP).

128 kbit/s was the classic rate; 192 to 320 kbit/s gives good quality. **VBR** (variable bit rate) spends fewer bits on simple parts, such as silence at 64 kbit/s.

### Formats

| Format | Compression | Note |
| --- | --- | --- |
| CDA (.cda) | none | CD quality, large |
| WAV (.wav) | none (PCM) | Microsoft and IBM, limited to 2 Go |
| AIFF (.aif) | none | the Mac equivalent of WAV |
| MP3 (.mp3) | lossy | fast, very compatible |
| WMA (.wma) | lossy | Windows Media, DRM |
| OGG (.ogg) | lossy (Vorbis) | open source |
| FLAC (.flac) | lossless | free, keeps the original quality |

## Learn (beginner)

### Taking photos of a wave

Sampling is like taking photos of a moving wave many times per second. Take too few and you miss the fast wiggles. Shannon says: take at least two photos per wiggle of the fastest sound.

### Ruler with marks

Quantization is like measuring each photo with a ruler. A ruler with more marks (more bits) gives a more precise value.

### Check yourself

What is the bit rate of a mono sound at 8 kHz, 8 bits?

<details><summary>Answer</summary>

8000 × 8 × 1 = 64 000 bit/s, so 64 kbit/s.

</details>

### Common mistakes

- Forgetting the number of channels V in the size formula.
- Mixing bits and bytes: divide by 8 to get bytes.
- Thinking a high compression rate means a small file. With the course's definition it is the opposite.

### In one sentence

Sound is a wave described by frequency, timbre, intensity and speed, digitized by sampling, quantization and coding, then often compressed with or without loss.

## Key points

- Hearing: 20 Hz to 20 kHz; infrasound below, ultrasound above.
- Digitization: sampling, quantization, coding.
- Shannon: Fe ≥ 2 Fmax (CD 44,1 kHz, phone 8 kHz).
- Size = Fe × N × D × V bits; rate = Fe × N × V bit/s.
- Lossless: RLE, LZW, FLAC, ALAC. Lossy: MP3, AAC, WMA, OGG.
- MP3: chunks, Fourier, remove inaudible sounds, Huffman.

## Cards

Q: What are the four characteristics of a sound?
A: Frequency, timbre, intensity and speed.

Q: What is the range of human hearing?
A: 20 Hz to 20 kHz. Below is infrasound, above is ultrasound.

Q: What lets you tell a piano from a violin playing the same note?
A: The timbre, given by the harmonics.

Q: What are the three steps of digitizing sound?
A: Sampling, quantization and coding.

Q: State Shannon's theorem.
A: Sample at least twice the highest frequency: Fe ≥ 2 × Fmax.

Q: Formula for the size of a sound file?
A: Fe × N × D × V bits (rate, bits per sample, seconds, channels).

Q: Bit rate of a CD?
A: 44 100 × 16 × 2 = 1 411 200 bit/s.

Q: How is the compression rate computed in the course?
A: Compressed size / original size × 100.

Q: RLE of AAAAAAAAZZZEEEE?
A: 8A3Z4E.

Q: Name two lossless audio formats.
A: FLAC and ALAC.

Q: What does VBR do in MP3?
A: It changes the bit rate with the complexity of the sound, for example fewer bits for silence.

## Quiz

### Which unit measures intensity?
- [ ] Hertz
- [x] Decibel
- [ ] Bit
> Frequency is in Hz, intensity in dB.

### A voice goes up to 3700 Hz. What is the minimum sampling rate?
- [ ] 3700 Hz
- [x] 7400 Hz
- [ ] 44 100 Hz
> Twice the highest frequency. Phones use 8 kHz.

### Which format is lossless?
- [ ] MP3
- [ ] WMA
- [x] FLAC
> FLAC keeps the original quality.

### What does PCM code?
- [x] Each sample at its real value
- [ ] The difference between samples
- [ ] Only the silences
> Delta coding stores differences.

## Practice

1. Size of 3 minutes of stereo sound at 44,1 kHz, 16 bits, in Mo.
   <details><summary>Solution</summary>

   44 100 × 16 × 180 × 2 = 254 016 000 bits = 31 752 000 octets, about 30,3 Mo (1 Mo = 1024 × 1024 octets).

   </details>

2. A 40 Mo file becomes 4 Mo in MP3. Compute the compression rate.
   <details><summary>Solution</summary>

   4 / 40 × 100 = 10%.

   </details>

3. Write the RLE code of WWWWBBBWW.
   <details><summary>Solution</summary>

   4W3B2W.

   </details>
