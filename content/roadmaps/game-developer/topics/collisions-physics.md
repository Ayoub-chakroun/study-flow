---
id: collisions-physics
title: Collisions and physics, what the engine does each step
lang: en
minutes: 30
tags: [games, physics, collisions, godot]
prereqs: [game-vector-math, godot-basics]
---

## Learn

Every engine runs a physics step many times a second. It moves bodies, finds which shapes overlap, pushes them apart and tells your code what touched what. Most "the bullet went through the wall" and "the coin doesn't get picked up" bugs come from not knowing how that step works.

This lesson builds the core checks by hand in Python, then maps each one to what Godot does for you. Unity and Unreal work the same way with other names.

### Bodies, shapes and triggers

A **collision shape** is the simple outline the physics engine uses, like a box, a circle or a capsule. It is not the sprite. Keep shapes simple, because the engine tests them many times per step.

Engines have a few kinds of objects. Static bodies never move, like walls.

Character bodies move where your code says and stop at walls. Rigid bodies are moved by forces and gravity.

A **trigger**, called an Area2D in Godot, detects overlaps but never blocks. Coins, damage zones and doors that open as you approach are triggers. They send a signal such as `body_entered` when something enters.

```mermaid
flowchart TD
  S["physics step, 60 times a second"] --> M["move every body"]
  M --> B["broad phase: which pairs are close?"]
  B --> N["narrow phase: do their shapes overlap?"]
  N --> R["solid bodies: push apart"]
  N --> T["triggers: send body_entered"]
```

<p class="caption">The broad phase skips far-apart pairs cheaply. Only close pairs get the exact shape test.</p>

### Overlap tests

The simplest shape test is two axis-aligned boxes, boxes that are not rotated. They overlap when they overlap on the x axis and on the y axis at the same time.

```python
def overlaps(a, b):
    # boxes are (x, y, width, height), x and y at the top-left corner
    return (a[0] < b[0] + b[2] and b[0] < a[0] + a[2] and
            a[1] < b[1] + b[3] and b[1] < a[1] + a[3])
```

Two circles overlap when the distance between their centres is less than the sum of their radii. Compare squared distances to skip the square root.

### Worked example: the bullet that passes through the wall

Task: a 4-pixel bullet flies right at 3000 pixels per second toward a wall 10 pixels thick at x = 100. Physics runs at 60 steps per second. Does it hit?

Step 1, work out the step size. 3000 / 60 = 50 pixels per step. That is five times thicker than the wall.

Step 2, simulate four steps and test for overlap at each one.

```python
wall = (100, 0, 10, 200)            # a wall 10 pixels thick at x = 100
bullet_size = 4
speed = 3000                        # pixels per second
dt = 1 / 60                         # one physics step

x = 60.0
for step in range(4):
    box = (x, 50, bullet_size, bullet_size)
    print(step, "x =", round(x, 1), "hit" if overlaps(box, wall) else "-")
    x += speed * dt
```

Output:

```
0 x = 60.0 -
1 x = 110.0 -
2 x = 160.0 -
3 x = 210.0 -
```

Step 3, read it. At step 0 the bullet's right edge is at 64, before the wall.

At step 1 it starts at 110, just past the wall's far side at 110. It was never inside the wall at a step, so no overlap was found. This is called **tunnelling**.

Step 4, test the path instead of the end point. A **swept test** checks whether the space covered between two steps crosses the wall.

```python
def swept_hit(x0, x1, wall):
    return x0 < wall[0] + wall[2] and x1 + bullet_size > wall[0]
print("swept", swept_hit(60.0, 110.0, wall))
```

Output:

```
swept True
```

Check the result. The path from 60 to 114 covers the wall from 100 to 110, so the swept test finds the hit the step test missed.

```mermaid
xychart-beta
  title "Bullet position at each physics step"
  x-axis ["step 0", "step 1", "step 2", "step 3"]
  y-axis "x (wall from 100 to 110)" 0 --> 220
  line [60, 110, 160, 210]
  line [100, 100, 100, 100]
```

<p class="caption">The bullet jumps from before the wall to after it in one step. The flat line is the wall's front.</p>

In Godot, fix it with a raycast from the old position to the new one, or turn on continuous collision detection on a RigidBody2D. Making the wall thicker or slowing the bullet also works.

<details><summary>Check yourself: at what speed can this bullet no longer tunnel through the 10-pixel wall at 60 steps per second?</summary>

When each step is shorter than the wall plus the bullet, 14 pixels. That means under 14 × 60 = 840 pixels per second.

</details>

### Layers and masks

Not everything should collide with everything. Enemy bullets should hit the player and walls, not other enemies. Engines use two sets of bits per object.

The **layer** says what an object is. The **mask** says what it looks for. Object A detects B when A's mask has a bit that is in B's layer.

```python
PLAYER, ENEMY, WORLD, PICKUP = 1, 2, 4, 8
enemy_bullet_mask = PLAYER | WORLD
for name, layer in [("player", PLAYER), ("enemy", ENEMY), ("world", WORLD), ("pickup", PICKUP)]:
    print(name, bool(enemy_bullet_mask & layer))
print(bin(enemy_bullet_mask))
```

Output:

```
player True
enemy False
world True
pickup False
0b101
```

The mask 0b101 has bits 1 and 3 set, the player and world layers. In Godot you set these as named checkboxes in the inspector, and name the layers in Project Settings.

<details><summary>Check yourself: a coin Area2D never fires body_entered for the player. What do you check first?</summary>

That the coin's mask includes the player's layer, and that the Area2D's monitoring is on. A missing bit is the most common cause.

</details>

### Frame update and physics step

`_process(delta)` runs once per drawn frame, and its delta changes. `_physics_process(delta)` runs at a fixed rate, 60 per second by default, with a fixed delta. Movement and collisions go in the physics step so they behave the same on every machine.

Read input in `_process` or `_unhandled_input`, and move bodies in `_physics_process`. With `move_and_slide()` on a CharacterBody2D, Godot moves, detects walls and slides along them in one call.

### Keeping data across scenes

Changing scenes with `get_tree().change_scene_to_file()` frees the old scene and everything in it. Data that must survive, like the score or the inventory, belongs in an **autoload**: a script Godot creates once and keeps alive for the whole game.

### Common mistakes

- Moving physics bodies in `_process`, so movement depends on frame rate.
- Using the sprite as the collision shape. Use simple boxes, circles and capsules.
- Setting the layer when you meant the mask, so nothing detects anything.
- Fast bullets without a raycast or continuous detection, so they tunnel.

In one sentence: physics runs at a fixed rate, masks decide who checks whom, and fast objects need a swept test or a raycast.

## Key points

- Collision shapes are simple outlines, separate from the sprite
- Triggers detect overlaps and send signals but never block
- Box overlap needs overlap on both axes at once
- Fast objects can skip past thin walls between two steps
- A swept test or raycast checks the path, not just the end point
- An object detects another when its mask shares a bit with the other's layer

## Explain it back

Explain why the bullet passed through the wall even though the overlap test was correct, and two ways to fix it.

## Cards

Q: What is a trigger in a game engine?
A: An area that detects overlaps and sends a signal but does not block movement, such as Area2D in Godot.

Q: When do two axis-aligned boxes overlap?
A: When they overlap on the x axis and on the y axis at the same time.

Q: What is tunnelling?
A: A fast object moving past a thin obstacle between two physics steps, so no overlap is ever seen.

Q: What is the difference between a collision layer and a mask?
A: The layer says what the object is; the mask says which layers it detects.

Q: Where should a CharacterBody2D's movement code go in Godot?
A: In _physics_process, which runs at a fixed rate.

Q: How do you keep the score when changing scenes in Godot?
A: Store it in an autoload, which stays alive across scene changes.

## Quiz

### A player falls through a thin platform only when the game lags. What is the likely cause?
- [ ] The platform's sprite is too small
- [x] Movement uses a large frame delta, so the player skips past the platform
- [ ] The platform's layer is wrong
> A long frame means a big step. Move in _physics_process, which keeps a fixed step.

### Enemy bullets have mask = PLAYER | WORLD. Which do they detect?
- [x] The player and the walls
- [ ] Other enemies and pickups
- [ ] Everything
> Only layers whose bits are set in the mask.

### Which object should be an Area2D?
- [ ] A wall
- [x] A spike zone that hurts the player on contact
- [ ] The player
> It must detect the player but not block them.

## Practice

1. Write a circle overlap test and check that circles at (0, 0) and (3, 4), each with radius 2.5, touch.
   <details><summary>Solution</summary>`dx, dy = 3, 4`, so the squared distance is 25. The radii sum to 5, squared 25. Use `<=` so touching counts: 25 <= 25 is True.</details>
2. Extend the swept test to work for a bullet moving left as well as right.
   <details><summary>Solution</summary>Use the smaller and larger of the two x values: `lo, hi = min(x0, x1), max(x0, x1) + bullet_size`, then test `lo < wall_right and hi > wall_left`.</details>
3. In Godot, make a coin with Area2D, connect `body_entered`, add one to a score in an autoload, and free the coin. Then change scenes and check the score is kept.
   <details><summary>Solution</summary>Make `Game.gd` with `var score = 0` and add it as an autoload named Game. In the coin, connect `body_entered`, check the body is the player, do `Game.score += 1` and `queue_free()`. After `change_scene_to_file`, print `Game.score`.</details>
