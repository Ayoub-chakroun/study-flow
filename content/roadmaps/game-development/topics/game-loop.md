---
id: game-loop
title: The game loop
lang: en
minutes: 20
tags: [games, game-loop, delta-time]
prereqs: []
---

## Learn

Every game, from Pong to an open-world game, runs the same loop many times a second: read input, update the world, draw it. Engines hide the loop, but they still call your code from it. Knowing how it works explains why things move too fast on one computer, fall through walls, or stutter.

### The loop

```mermaid
flowchart LR
  A[Read input] --> B[Update the world]
  B --> C[Draw the frame]
  C --> A
```

```python
while running:
    dt = clock.tick(60) / 1000      # seconds since the last frame (pygame)
    handle_input()
    update(dt)
    draw()
```

At 60 frames per second, each frame has about 16.7 ms for all three steps.

### Delta time

If you move a player 5 pixels per frame, a computer running at 144 fps moves them more than twice as fast as one at 60 fps. Multiply movement by **delta time**, the seconds since the last frame:

```python
player.x += player.speed * dt      # speed in pixels per second
```

Now speed is the same on every machine.

### Fixed time step for physics

Variable `dt` makes physics unstable. One slow frame gives a huge `dt`, and a fast object jumps through a wall. Physics usually runs in fixed steps instead:

```python
STEP = 1 / 60
accumulator += dt
while accumulator >= STEP:
    physics_update(STEP)          # always the same step size
    accumulator -= STEP
draw()
```

Engines do this for you. In Unity it is `FixedUpdate`, in Godot `_physics_process`.

### Game states

A game is also a **state machine**: title screen, playing, paused, game over. Each state has its own input, update and draw. Switching state is just changing which set runs.

```python
states = {"title": TitleState(), "play": PlayState(), "over": GameOverState()}
current = states["title"]
# in the loop:
current.update(dt)
current.draw()
```

### Where engines put your code

| Engine | Each frame | Fixed physics step |
| --- | --- | --- |
| Godot | `_process(delta)` | `_physics_process(delta)` |
| Unity | `Update()` with `Time.deltaTime` | `FixedUpdate()` |
| pygame | Your own loop | Your own accumulator |

<details><summary>Check yourself: the player moves faster on a 144 Hz monitor than on a 60 Hz one. What is the fix?</summary>

Movement is counted per frame. Multiply speed by delta time, so speed is in pixels per second and the same at any frame rate.

</details>

### Common mistakes

- Moving things per frame without delta time.
- Running physics with a variable step.
- Loading files or doing heavy work inside the loop, which causes stutter.
- One giant update function instead of states.

In one sentence: input, update, draw, many times a second, scaled by delta time, with physics on a fixed step.

## Key points

- The loop is read input, update, draw, every frame
- At 60 fps a frame has about 16.7 ms
- Multiply movement by delta time so speed is the same on every machine
- Run physics on a fixed step with an accumulator
- Organise screens as states with their own update and draw
- Engines run the loop and call your per-frame and physics functions

## Explain it back

Explain why a game with no delta time runs faster on a gaming PC, and how to fix it.

## Cards

Q: What are the three steps of the game loop?
A: Read input, update the world, draw the frame.

Q: What is delta time?
A: The time since the last frame, used to scale movement.

Q: Why run physics on a fixed step?
A: A variable step makes physics unstable; large steps let objects pass through walls.

Q: Which Godot function runs on the fixed physics step?
A: _physics_process(delta)

Q: How many milliseconds is one frame at 60 fps?
A: About 16.7 ms.

## Quiz

### The player moves `x += 5` every frame. What happens at 120 fps compared with 60 fps?
- [ ] Same speed
- [x] Twice as fast
- [ ] Half as fast

## Practice

1. Make a square that moves with the arrow keys at 200 pixels per second, with a title state and a pause state.
   <details><summary>Solution</summary>Compute `dt` each frame, move by `200 * dt` per held direction, keep the square inside the window, and store states in a dict; Enter switches title to play, P toggles pause, and the pause state skips updates but still draws.</details>
