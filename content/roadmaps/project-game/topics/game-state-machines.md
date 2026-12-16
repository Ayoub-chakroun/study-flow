---
id: game-state-machines
title: State machines for players and enemies
lang: en
minutes: 25
tags: [games, godot, gdscript, state-machine]
prereqs: [godot-basics]
---

## Learn

Your player can run, jump and attack. Soon the code checks `is_jumping and not is_attacking and not is_hurt` everywhere, and a bug lets the player jump while dead. A **state machine** fixes this. The player is always in exactly one state, each state has its own code, and only clear rules move it to another state.

### States and transitions

A **state** is one mode of behaviour, like Idle, Run, Jump or Fall. A **transition** is the rule that moves between two states, like "on the floor and pressing a direction: Idle to Run". Draw them before you code, because the drawing shows missing rules at once.

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Run: direction pressed
  Run --> Idle: no direction
  Idle --> Jump: jump pressed
  Run --> Jump: jump pressed
  Jump --> Fall: moving down
  Fall --> Idle: on the floor
```

<p class="caption">Every arrow is a rule. A state with no arrow out is a place the player gets stuck.</p>

### The simplest version: an enum and match

Store the state in one variable and run only that state's code each physics frame. Each state function returns the next state, so transitions live in one place.

```gdscript
enum State { IDLE, RUN, JUMP, FALL }
var state := State.IDLE

func _physics_process(delta: float) -> void:
    var next := state
    match state:
        State.IDLE: next = idle(delta)
        State.RUN: next = run(delta)
        State.JUMP: next = jump(delta)
        State.FALL: next = fall(delta)
    if next != state:
        change_state(next)
    move_and_slide()
```

Notice that only `change_state` ever sets `state`. That makes every transition easy to find and to log.

### Enter and exit

Some work should happen once, when a state starts or ends. Starting an animation, playing a sound or setting the jump speed belong in an enter step, not in the per-frame code.

```gdscript
func change_state(next: State) -> void:
    match next:
        State.JUMP:
            velocity.y = -jump_speed
            $Sprite.play("jump")
        State.RUN:
            $Sprite.play("run")
    state = next
```

<details><summary>Check yourself: why does calling play("run") every frame in run() look broken?</summary>
Each call can restart the animation, so it may freeze on its first frame. Play it once, on enter.
</details>

### Worked example: adding an attack

1. Add ATTACK to the enum and draw its arrows: Idle and Run can go to Attack, and Attack goes back to Idle when the animation ends.
2. Write `attack(delta)`: stop horizontal movement and return IDLE once the animation finished signal has fired.
3. In idle() and run(), return ATTACK when the attack button is pressed.
4. In change_state, play the attack animation and turn the hitbox on when entering ATTACK, and turn it off otherwise.
5. Test that you cannot attack mid-air. Since jump() never returns ATTACK, you cannot, with no extra flag.

### Enemies use the same idea

A simple enemy AI is a state machine too: Patrol, Chase and Attack. Patrol walks between two points. It switches to Chase when the player comes within range, and to Attack when close enough. It goes back to Patrol when the player escapes.

<details><summary>Check yourself: an enemy flickers between Chase and Patrol at the edge of its range. How do you fix it?</summary>
Use two distances: start chasing at 200 pixels but give up only beyond 300. The gap stops it switching every frame.
</details>

### When to move to nodes

When each state grows past about 50 lines, give every state its own node and script, with enter, exit and physics functions. A parent node keeps the current state and calls it. The idea stays the same, only the files change.

### Common mistakes

- Setting state from many places, so you cannot tell why it changed.
- Running enter work, like playing a sound, every frame.
- Forgetting a way out of a state, so the player gets stuck in it.
- Keeping old boolean flags next to the state machine, so the two disagree.

In one sentence: keep the player in exactly one named state, run only that state's code, and change state in one place.

## Key points

- A state machine keeps an object in exactly one state at a time
- Draw states and transitions before you code
- An enum plus match is enough for a first game
- Change state in one function, with enter work there
- Enemy AI like Patrol, Chase and Attack is a state machine too
- Use two distances to stop states flickering

## Explain it back

Explain how your player goes from standing still to jumping and landing, naming each state and the rule that moves it.

## Cards

Q: What problem does a state machine solve?
A: Tangled boolean flags that allow impossible combinations, like jumping while dead.

Q: What is a transition?
A: A rule that moves the object from one state to another.

Q: Where should an animation start?
A: When entering the state, not in its per-frame code.

Q: What are the states of a simple enemy AI?
A: Patrol, Chase and Attack.

Q: How do you stop an enemy flickering between two states?
A: Use a larger distance to leave a state than to enter it.

## Quiz

### The player can attack while falling, but should not. What is the cleanest fix?
- [ ] Add an is_falling flag and check it in attack()
- [x] Make sure fall() never returns ATTACK
- [ ] Disable the attack button while velocity.y is positive

## Practice

1. Draw the state diagram for a player that can also crouch and slide, then code it with an enum.
   <details><summary>Solution</summary>Add CROUCH (from Idle when down is held, back to Idle when released) and SLIDE (from Run when down is pressed, back to Run or Crouch when it slows down). Each state function returns the next state, and change_state plays the matching animation and shrinks the collision shape for both.</details>
