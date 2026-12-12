---
id: godot-basics
title: Godot basics, nodes, scenes and signals
lang: en
minutes: 25
tags: [games, godot, gdscript]
prereqs: []
---

## Learn

Godot is a free game engine that is light enough to learn in a week. Everything in it is built from three ideas: **nodes**, **scenes** and **signals**. Once those click, the official tutorial and the rest of the docs make sense. The examples use Godot 4 and its language, GDScript.

### Nodes: small parts with one job

A node does one thing: draw a sprite, play a sound, detect a collision, run a timer. You build objects by stacking nodes in a tree.

```mermaid
flowchart TD
  P["Player (CharacterBody2D)"] --> S["Sprite (AnimatedSprite2D)"]
  P --> C["Hitbox (CollisionShape2D)"]
  P --> A["Jump sound (AudioStreamPlayer2D)"]
```

<p class="caption">The player is not one big object. It is a body node with a sprite, a shape and a sound attached below it.</p>

### Scenes: a saved tree you can reuse

A **scene** is a tree of nodes saved as a `.tscn` file. A player, an enemy, a coin and a whole level are each a scene. A level places copies (instances) of the enemy scene, so changing the enemy scene changes every enemy.

```gdscript
const Enemy = preload("res://enemy.tscn")

func spawn_enemy(pos: Vector2) -> void:
    var e = Enemy.instantiate()
    e.position = pos
    add_child(e)
```

### Scripts: code on a node

A script extends a node type and fills in functions the engine calls for you:

```gdscript
extends CharacterBody2D

@export var speed := 300.0        # editable in the Inspector

func _ready() -> void:
    print("player ready")         # runs once, when the node enters the game

func _physics_process(delta: float) -> void:
    var dir := Input.get_vector("move_left", "move_right", "move_up", "move_down")
    velocity = dir * speed
    move_and_slide()              # moves and stops at walls
```

`_process(delta)` runs every frame and `_physics_process(delta)` on the fixed physics step, as in the game loop lesson.

### Signals: "something happened"

A **signal** is a message a node sends when something happens, such as a button pressed or a body entering an area. Other nodes connect to it. The sender does not need to know who listens.

```gdscript
# coin.gd, on an Area2D
signal collected

func _ready() -> void:
    body_entered.connect(_on_body_entered)

func _on_body_entered(body: Node2D) -> void:
    collected.emit()
    queue_free()                  # remove the coin
```

The level connects each coin's `collected` signal to a function that adds to the score. To restart a round, call `get_tree().reload_current_scene()`.

### Finding bugs

- `print()` shows values in the Output panel.
- Click left of a line number to set a **breakpoint**, then step through the code.
- While the game runs, the **Remote** tab of the Scene panel shows the live node tree, so you can check what really exists.

<details><summary>Check yourself: the score label should go up when the player picks a coin. Should the coin script change the label directly?</summary>

No. The coin emits a signal, and the level or the score label listens. Then the coin works in any scene, with or without a label.

</details>

### Common mistakes

- One giant scene with all the code in one script.
- Coins or enemies that reach across the tree with long paths to change other nodes. Use signals.
- Moving bodies in `_process` instead of `_physics_process`.
- Forgetting `queue_free()`, so collected items stay in memory.

In one sentence: nodes do one job, scenes save a tree you can reuse, scripts fill in engine callbacks, and signals tell others that something happened.

## Key points

- Nodes are small parts with one job, arranged in a tree
- A scene is a saved tree you can instance many times
- _ready runs once; _process each frame; _physics_process on the physics step
- @export makes a variable editable in the Inspector
- Signals announce events so nodes stay independent
- Use print, breakpoints and the Remote tree to debug

## Explain it back

Explain how a coin, the player and the score label work together using a scene and a signal.

## Cards

Q: What is a scene in Godot?
A: A tree of nodes saved to a file, which you can instance many times.

Q: Which function runs once when a node enters the game?
A: _ready()

Q: Where should a moving body's code run?
A: In _physics_process(delta).

Q: What is a signal for?
A: Telling other nodes that something happened, without knowing who listens.

Q: How do you remove a node safely?
A: Call queue_free().

## Quiz

### How should a coin tell the level that it was collected?
- [ ] Find the score label by path and change its text
- [x] Emit a signal that the level connects to
- [ ] Restart the scene

## Practice

1. Make a coin scene that emits collected when the player touches it, and a level that counts coins and shows the count.
   <details><summary>Solution</summary>Coin: an Area2D with a sprite and a CollisionShape2D, a `signal collected`, and `body_entered` connected to a function that emits `collected` and calls `queue_free()`. Level: when it creates or finds each coin, `coin.collected.connect(_on_coin_collected)`, where that function adds 1 and updates a Label's text.</details>
