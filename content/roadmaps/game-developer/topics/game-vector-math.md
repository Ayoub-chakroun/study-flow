---
id: game-vector-math
title: Vector math for games, movement, aiming and smooth cameras
lang: en
minutes: 35
tags: [games, math, vectors, godot]
prereqs: [game-loop]
---

## Learn

Moving a character, aiming a turret, checking if a guard sees you and following the player with a camera all use the same few tools. You need vectors, the dot product, angles and interpolation. Engines give you these as functions, but you must know what they do to use them right.

The examples are plain Python so you can check every number. In Godot the same calls are `normalized()`, `dot()`, `angle_to()` and `lerp()` on a `Vector2`.

### A vector is a direction and a length

A 2D **vector** is a pair (x, y). It can mean a position, like where the player stands, or a direction with a length, like a velocity. The length of (3, 4) is √(3² + 4²) = 5.

To **normalize** a vector means to keep its direction and set its length to 1. You then multiply by the speed you want. This is how you stop diagonal movement being faster than straight movement.

```python
import math

def length(v):
    return math.hypot(v[0], v[1])

def normalize(v):
    n = length(v)
    return (v[0] / n, v[1] / n)

speed = 200  # pixels per second
for raw in [(1, 0), (1, 1)]:
    d = normalize(raw)
    print(raw, "raw length", round(length(raw), 3), "step", round(length((d[0] * speed / 60, d[1] * speed / 60)), 3))
```

Output:

```
(1, 0) raw length 1.0 step 3.333
(1, 1) raw length 1.414 step 3.333
```

Pressing right and down together gives (1, 1), which is 1.414 long. Without normalizing, the player would move 41% faster on diagonals. After normalizing, both steps are 200 / 60 = 3.333 pixels per frame at 60 fps.

In a real game you multiply by delta time, the seconds since the last frame, instead of dividing by 60. Then the speed is the same at any frame rate.

### The dot product: in front or behind?

The **dot product** of two vectors is a.x × b.x + a.y × b.y. For two normalized vectors, it equals the cosine of the angle between them. So it is 1 when they point the same way, 0 at right angles and -1 when opposite.

That gives a cheap test for "is the target in front of me?": the dot product of my facing direction and the direction to the target is positive.

```mermaid
flowchart LR
  F["guard faces (1, 0)"] --> D["dot with direction to player"]
  D --> A{"dot >= cos(45°) = 0.707?"}
  A -->|yes| S["inside the 90° view cone: seen"]
  A -->|no| N["outside: not seen"]
```

<p class="caption">One dot product and one comparison replace any angle maths for a view cone.</p>

### Worked example: a guard's view cone

Task: a guard at (0, 0) faces right, (1, 0), and sees 45° to each side. Which of three players can it see?

Step 1, for each player, get the direction from the guard to the player and normalize it.

Step 2, take the dot product with the facing direction.

Step 3, compare with cos(45°) = 0.707. A bigger dot product means a smaller angle.

```python
def dot(a, b):
    return a[0] * b[0] + a[1] * b[1]

guard, facing = (0, 0), (1, 0)
for player in [(5, 1), (-4, 0), (3, 4)]:
    to_player = normalize((player[0] - guard[0], player[1] - guard[1]))
    d = dot(facing, to_player)
    angle = math.degrees(math.acos(d))
    print(player, "dot", round(d, 3), "angle", round(angle, 1), "seen", d >= math.cos(math.radians(45)))
```

Output:

```
(5, 1) dot 0.981 angle 11.3 seen True
(-4, 0) dot -1.0 angle 180.0 seen False
(3, 4) dot 0.6 angle 53.1 seen False
```

Check the result. (5, 1) is almost straight ahead. (-4, 0) is directly behind, so the dot is -1.

(3, 4) is in front, since the dot is positive, but at 53.1° it is outside the 45° half-cone.

A full game also casts a ray to check that no wall is in the way. The dot product only answers the angle question.

<details><summary>Check yourself: why compare the dot product with cos(45°) instead of computing the angle with acos?</summary>

acos is slower and the comparison gives the same answer. Bigger cosine means smaller angle, so `dot >= 0.707` is the same as `angle <= 45°`.

</details>

### Turning toward a target

`atan2(dy, dx)` gives the angle of a direction, from -180° to 180°. A turret turns from its current angle toward that angle, but only so far each frame.

The trap is the wrap-around. Going from 150° to -150° looks like turning 300° one way. The short way is 60° the other way, through 180°.

```python
def angle_to(src, dst):
    return math.atan2(dst[1] - src[1], dst[0] - src[0])

def wrap(a):
    return (a + math.pi) % (2 * math.pi) - math.pi      # into -180..180 degrees

def turn_toward(current, wanted, max_step):
    diff = wrap(wanted - current)                       # shortest way round
    return wrap(current + max(-max_step, min(max_step, diff)))

heading = math.radians(150)
wanted = angle_to((0, 0), (-10, -5.77))
print("wanted", round(math.degrees(wanted), 1))
for frame in range(4):
    heading = turn_toward(heading, wanted, math.radians(25))
    print(frame, round(math.degrees(heading), 1))
```

Output:

```
wanted -150.0
0 175.0
1 -160.0
2 -150.0
3 -150.0
```

The turret goes 150°, 175°, then past 180° to -160° and stops at -150°. That is 60° in total, never the 300° the long way round. Godot's `rotate_toward` and `angle_difference` do the wrapping for you.

### Smooth follow that ignores frame rate

A camera that snaps to the player feels harsh. A common trick moves it a fraction of the remaining gap each frame. Written as "10% per frame", it runs faster on faster machines.

The fix is to use `1 - exp(-sharpness × dt)` as the fraction. This test follows a target at 100 for half a second.

```python
def naive(fps, seconds=0.5):
    pos, target = 0.0, 100.0
    for _ in range(int(fps * seconds)):
        pos += (target - pos) * 0.1          # 10% of the gap each frame
    return pos

def smooth(fps, seconds=0.5, sharpness=6.0):
    pos, target, dt = 0.0, 100.0, 1 / fps
    for _ in range(int(fps * seconds)):
        pos += (target - pos) * (1 - math.exp(-sharpness * dt))
    return pos

for fps in (30, 60, 144):
    print(fps, "fps  naive", round(naive(fps), 1), " smooth", round(smooth(fps), 1))
```

Output:

```
30 fps  naive 79.4  smooth 95.0
60 fps  naive 95.8  smooth 95.0
144 fps  naive 99.9  smooth 95.0
```

```mermaid
xychart-beta
  title "Camera position after 0.5 s"
  x-axis ["30 fps", "60 fps", "144 fps"]
  y-axis "Position (target 100)" 70 --> 100
  line [79.4, 95.8, 99.9]
  line [95.0, 95.0, 95.0]
```

<p class="caption">The rising line is "10% per frame". The flat line uses delta time, so every player gets the same feel.</p>

### Transforms: from the object's space to the world

A **transform** stores an object's position, rotation and scale. It converts points from the object's own space to the world. A gun tip one unit in front of a ship is always (1, 0) in ship space, wherever the ship is and however it is turned.

```python
def transform(point, angle_deg, offset):
    a = math.radians(angle_deg)
    x, y = point
    rx = x * math.cos(a) - y * math.sin(a)     # rotate around the object's origin
    ry = x * math.sin(a) + y * math.cos(a)
    return (round(rx + offset[0], 3), round(ry + offset[1], 3))   # then move it

gun_tip = (1, 0)          # one unit in front of the ship, in the ship's own space
print(transform(gun_tip, 0, (5, 2)))
print(transform(gun_tip, 90, (5, 2)))
```

Output:

```
(6.0, 2.0)
(5.0, 3.0)
```

Rotate first, then move. Engines store this as a matrix, and Godot's `to_global()` applies it. In Godot 2D, y points down, so a positive angle turns clockwise on screen.

<details><summary>Check yourself: the ship is at (5, 2) and turned 180°. Where is the gun tip?</summary>

Rotating (1, 0) by 180° gives (-1, 0). Adding (5, 2) gives (4, 2), one unit to the left of the ship.

</details>

### Common mistakes

- Moving diagonally without normalizing, so diagonals are 41% faster.
- Normalizing a zero vector, which divides by zero. Check the length first.
- Comparing angles without wrapping, so turrets spin the long way round.
- Using a fixed fraction per frame for smoothing, so the game feels different at each frame rate.

In one sentence: normalize directions, scale by speed and delta time, use the dot product for in-front tests and wrap angle differences.

## Key points

- Normalizing keeps a direction and sets its length to 1
- Multiply by speed and delta time for the same speed at any frame rate
- The dot product of unit vectors is the cosine of the angle between them
- A view cone test is dot(facing, to_target) >= cos(half angle)
- Wrap angle differences to -180..180 to turn the short way
- Smooth with 1 - exp(-sharpness × dt), not a fixed fraction per frame

## Explain it back

Explain how the guard decides it can see (5, 1) but not (3, 4), using only the dot product. Then explain why "move 10% closer each frame" feels different on a 144 Hz screen.

## Cards

Q: What does normalizing a vector do?
A: It keeps the direction and sets the length to 1.

Q: How long is the vector (1, 1)?
A: About 1.414, the square root of 2.

Q: What is the dot product of two unit vectors?
A: The cosine of the angle between them: 1 same way, 0 at right angles, -1 opposite.

Q: How do you test if a target is in a 90° view cone?
A: Check dot(facing, direction to target) >= cos(45°), about 0.707, with both vectors normalized.

Q: Why wrap the difference between two angles?
A: So an object turns the short way, for example 60° instead of 300°.

Q: What smoothing fraction gives the same result at any frame rate?
A: 1 - exp(-sharpness × dt).

## Quiz

### An enemy's facing and the direction to the player have a dot product of -0.9. Where is the player?
- [ ] Almost straight ahead
- [ ] Exactly to the side
- [x] Mostly behind the enemy
> A negative dot product means more than 90° away from the facing direction.

### Movement input is (1, 1) and speed is 300. What velocity do you use?
- [ ] (300, 300)
- [x] About (212, 212)
- [ ] (150, 150)
> Normalize to about (0.707, 0.707), then multiply by 300.

### A follow camera uses `pos += (target - pos) * 0.2` each frame. What goes wrong?
- [x] It catches up faster at higher frame rates
- [ ] It never moves
- [ ] It overshoots the target
> More frames per second means more 20% steps per second. Use delta time.

## Practice

1. A homing missile at (0, 0) moves at 300 pixels per second toward a target at (400, 300). Where is it after 0.5 seconds?
   <details><summary>Solution</summary>The direction is (400, 300), length 500, normalized (0.8, 0.6). In 0.5 s it moves 150 pixels, so it is at (120, 90).</details>
2. Change the guard to see 60° to each side. Which of the three players does it see now?
   <details><summary>Solution</summary>Compare with cos(60°) = 0.5. (5, 1) has 0.981 and (3, 4) has 0.6, so both are seen. (-4, 0) has -1 and is not.</details>
3. In Godot, build a turret that turns toward the mouse at most 90° per second and fires only when the mouse is within 10° of its aim.
   <details><summary>Solution</summary>In `_process(delta)`, get `wanted = global_position.angle_to_point(get_global_mouse_position())`. Set `rotation = rotate_toward(rotation, wanted, deg_to_rad(90) * delta)`. Fire when `abs(angle_difference(rotation, wanted)) < deg_to_rad(10)`.</details>
