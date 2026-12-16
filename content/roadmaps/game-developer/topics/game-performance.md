---
id: game-performance
title: Game performance, frame budgets, profiling and spatial grids
lang: en
minutes: 30
tags: [games, performance, profiling, godot]
prereqs: [collisions-physics]
---

## Learn

A game must finish all its work for a frame before the screen wants the next one. At 60 frames per second that is 16.7 milliseconds for input, game logic, physics, animation and drawing. Miss it and the player sees a stutter, even if the average looks fine.

Performance work in games has one rule: measure first. This lesson covers the frame budget, how to read a profiler, and one fix that often turns a slow scene fast: a spatial grid.

### The frame budget

The **frame budget** is 1000 ms divided by the target frame rate. It is 33.3 ms at 30 fps, 16.7 ms at 60 and 6.9 ms at 144. Set your target for the slowest machine you want to support, not your own.

Players notice the worst frames, not the average. A game that runs most frames in 8 ms and one frame in 50 ms every second feels worse than one that is steady at 15 ms. So look at frame time graphs and spikes, not only the fps counter.

```mermaid
xychart-beta
  title "Frame budget at common targets"
  x-axis ["30 fps", "60 fps", "120 fps", "144 fps"]
  y-axis "Milliseconds per frame" 0 --> 35
  bar [33.3, 16.7, 8.3, 6.9]
```

<p class="caption">Doubling the frame rate halves the time you have for everything.</p>

### Read the profiler before you change code

Godot's debugger has a **Profiler** tab, which shows how long each function took per frame. Its **Monitors** tab shows frame time, physics time, object counts and draw calls. Unity and Unreal have the same tools under other names.

Start the profiler, play the slow part of the game, stop it and sort by time. Fix the biggest item first. A guess about what is slow is wrong surprisingly often.

<details><summary>Check yourself: the profiler shows physics at 12 ms and your script at 1 ms in a 16.7 ms budget. Where do you look?</summary>

At physics: too many bodies, too many complex shapes, or too many pairs that are allowed to collide. Speeding up your 1 ms script can save at most 1 ms.

</details>

### Worked example: 2,000 objects and who touches whom

Task: a bullet-hell scene has 2,000 small objects with radius 4 in a 1000 × 1000 area. Each frame, find every pair that touches. Measure the simple way, then a spatial grid.

Step 1, the simple way tests every pair. That is n × (n - 1) / 2 tests, which for 2,000 objects is 1,999,000.

Step 2, the grid. Cut the area into square cells as wide as a touching distance, 8 pixels. Put each object in its cell.

Two objects can only touch if they are in the same cell or neighbouring cells, so you test only those.

```mermaid
flowchart LR
  O["2,000 objects"] --> G["put each in a cell: x // 8, y // 8"]
  G --> C["for each cell, look at it and its 8 neighbours"]
  C --> T["test only those pairs"]
```

<p class="caption">Most cells hold zero or one object, so almost all pairs are skipped without a test.</p>

Step 3, write both and time them.

```python
import random
import time

random.seed(3)
N, RADIUS, WORLD = 2000, 4, 1000
points = [(random.uniform(0, WORLD), random.uniform(0, WORLD)) for _ in range(N)]

def close(a, b):
    dx, dy = a[0] - b[0], a[1] - b[1]
    return dx * dx + dy * dy < (2 * RADIUS) ** 2

def brute_force(points):
    tests = hits = 0
    for i in range(len(points)):
        for j in range(i + 1, len(points)):
            tests += 1
            hits += close(points[i], points[j])
    return tests, hits

def with_grid(points, cell=2 * RADIUS):
    grid = {}
    for i, (x, y) in enumerate(points):
        grid.setdefault((int(x // cell), int(y // cell)), []).append(i)
    tests = hits = 0
    for (cx, cy), members in grid.items():
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                for j in grid.get((cx + dx, cy + dy), []):
                    for i in members:
                        if i < j:                 # count each pair once
                            tests += 1
                            hits += close(points[i], points[j])
    return tests, hits

for fn in (brute_force, with_grid):
    t = time.perf_counter()
    tests, hits = fn(points)
    ms = (time.perf_counter() - t) * 1000
    print(f"{fn.__name__:12} tests {tests:>9,}  hits {hits}  {ms:6.1f} ms")
```

Output, one of two similar runs:

```
brute_force  tests 1,999,000  hits 395   357.3 ms
with_grid    tests     1,143  hits 395     5.1 ms
```

Step 4, check the result. Both find the same 395 touching pairs, so the grid misses nothing. It does 1,749 times fewer tests and runs about 70 times faster here, which includes building the grid.

In compiled engine code both numbers are far smaller, but the gap grows the same way. Double the objects and the simple way does four times the work, while the grid does about twice. Engines' broad phase uses the same idea, with grids or trees.

<details><summary>Check yourself: what happens to the grid if all 2,000 objects bunch up in one corner?</summary>

Many objects share a few cells, so the grid tests nearly every pair again. Grids work best when objects are spread out. Trees adapt better to clumps.

</details>

### Work you can avoid every frame

- **Allocations**: creating and freeing objects every frame costs time, and in C# it feeds the garbage collector, which causes spikes. Reuse objects instead.
- **Object pools**: make 200 bullets at load time and hide them. To fire, take a hidden one, place it and show it. To destroy, hide it again.
- **Draw calls**: each one is a request to the GPU to draw a batch. Sprites that share one texture, a texture atlas, can be drawn together. Godot 4's 2D renderer batches them for you when it can.
- **Work that doesn't need every frame**: run enemy path-finding a few times a second, not 60.

Test on the slowest device you support, early. A game that holds 60 fps on a gaming PC may run at 20 on a school laptop.

### Common mistakes

- Optimising before profiling, so you speed up code that was never slow.
- Looking only at average fps and missing the spikes players feel.
- Profiling in the editor only. Export builds can be faster or behave differently.
- Spawning and freeing hundreds of nodes per second instead of reusing them.

In one sentence: set a frame budget for your slowest target, profile to find the biggest cost, and cut work with grids, pools and fewer draw calls.

## Key points

- The frame budget is 1000 ms divided by the target frame rate
- Players feel the worst frames, so watch spikes, not averages
- Profile first, then fix the largest cost
- Testing every pair costs n², which explodes with more objects
- A spatial grid tests only objects in nearby cells
- Pools reuse objects, and shared textures cut draw calls

## Explain it back

Explain why the grid found the same 395 pairs with 1,143 tests instead of 1,999,000, and when a grid stops helping.

## Cards

Q: What is the frame budget at 60 fps?
A: About 16.7 milliseconds per frame.

Q: Why look at frame time spikes and not only average fps?
A: Players feel the slow frames as stutter, even when the average is fine.

Q: How many pair tests does checking every pair of n objects need?
A: n × (n - 1) / 2, so it grows with n².

Q: How does a spatial grid reduce collision tests?
A: It only tests objects in the same or neighbouring cells, since far objects can't touch.

Q: What is an object pool?
A: A set of objects made once and reused, hidden when not in use, instead of created and freed during play.

Q: What reduces draw calls for 2D sprites?
A: Putting sprites on a shared texture atlas so the engine can draw them in one batch.

## Quiz

### The game averages 90 fps but stutters once a second. What do you check?
- [ ] The average fps over a minute
- [x] The frame time graph for spikes, then what runs in those frames
- [ ] The screen's refresh rate only
> A spike every second often comes from garbage collection or a timer that does heavy work.

### Objects double from 2,000 to 4,000. Roughly how much more work does testing every pair take?
- [ ] Twice as much
- [x] Four times as much
- [ ] The same
> n² grows four times when n doubles.

### Bullets are created on each shot and freed when they leave the screen. What helps most?
- [ ] More collision layers
- [x] A pool of bullets made at load time and reused
- [ ] Bigger collision shapes
> Reuse removes the cost of creating and freeing objects during play.

## Practice

1. Change N to 4,000 in the worked example and run it again. How do the test counts change?
   <details><summary>Solution</summary>The simple way does 7,998,000 tests, four times as many. The grid goes from 1,143 to 4,574 tests, also about four times, because each cell is twice as crowded. In one run the times were 1459.8 ms and 8.9 ms, and both found 1,596 pairs.</details>
2. Write the logic of a bullet pool in your own words or in GDScript: get a free bullet, fire it and return it.
   <details><summary>Solution</summary>At load, instantiate 200 bullets, add them as children, hide them and turn off their processing. `get_bullet()` returns the first hidden one. To fire, set its position and velocity, show it and turn processing on. When it leaves the screen or hits, hide it and turn processing off instead of calling `queue_free()`.</details>
3. Make a heavy test scene in Godot, record 10 seconds in the profiler, fix the three biggest costs and write down frame times before and after.
   <details><summary>Solution</summary>Spawn a few thousand moving sprites with collision shapes. Note the worst frame time and physics time in Monitors. Typical fixes: narrow collision masks, pool the sprites and share one texture. Record the same 10 seconds after each fix.</details>
