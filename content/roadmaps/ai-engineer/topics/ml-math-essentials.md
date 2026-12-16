---
id: ml-math-essentials
title: The math behind models, vectors, slopes and gradient descent
lang: en
minutes: 35
tags: [ai, math, linear-algebra, gradient-descent]
prereqs: [python-idioms]
---

## Learn

A model is a function with numbers inside it, called **weights**. Training means nudging those weights until the function's answers match the data. You need two pieces of math for that: vectors, to hold the data and weights, and derivatives, to know which way to nudge.

This lesson uses plain Python so you can see every step. NumPy does the same work faster, and you should switch to it once the ideas are clear.

### Vectors and the dot product

A **vector** is a list of numbers, like `[0.9, 0.8, 0.1]`. In machine learning, a vector usually describes one thing. It might be a house as size, rooms and age, or a word as an embedding.

The **dot product** multiplies two vectors item by item and adds the results. For `[1, 2]` and `[3, 4]` it is 1×3 + 2×4 = 11. A big positive result means the vectors point the same way.

Cosine similarity divides the dot product by both lengths, so only the direction counts. It runs from -1 (opposite) to 1 (same direction). Embedding search uses exactly this.

```python
import math

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

def norm(a):
    return math.sqrt(dot(a, a))

def cosine(a, b):
    return dot(a, b) / (norm(a) * norm(b))

cat = [0.9, 0.8, 0.1]
dog = [0.8, 0.9, 0.2]
car = [0.1, 0.2, 0.9]
print(round(cosine(cat, dog), 3), round(cosine(cat, car), 3))
```

Output:

```
0.99 0.303
```

"cat" and "dog" point almost the same way. "car" points somewhere else.

### A matrix is a stack of dot products

A **matrix** is a grid of numbers. Multiplying a matrix by a vector takes the dot product of each row with the vector. So a 2×3 matrix turns a 3-number vector into a 2-number vector.

That is exactly what one layer of a neural network does. Each row is one output neuron's weights.

```python
W = [[1, 0, 2],
     [0, 1, -1]]
x = [3, 4, 5]
print([dot(row, x) for row in W])
```

Output:

```
[13, -1]
```

Row one: 1×3 + 0×4 + 2×5 = 13. Row two: 0×3 + 1×4 + (-1)×5 = -1.

<details><summary>Check yourself: a matrix has 4 rows and 10 columns. What size vector does it take in, and what size comes out?</summary>

It takes a vector of 10 numbers, one per column. It returns 4 numbers, one dot product per row.

</details>

### A derivative is a slope

The **derivative** of a function at a point tells you how fast the output changes when you move the input a little. A positive slope means the output goes up as the input grows. A slope of zero means you are at a flat spot, often the bottom of a valley.

You can measure a slope without any calculus rules. Move the input a tiny step each way and divide the change by the distance.

```python
def f(w):
    return (w - 3) ** 2

def slope(f, w, h=1e-6):
    return (f(w + h) - f(w - h)) / (2 * h)

print(round(slope(f, 5), 4), round(slope(f, 3), 4), round(slope(f, 1), 4))
```

Output:

```
4.0 0.0 -4.0
```

At w = 5 the slope is 4, so going left lowers f.

At w = 3 it is 0, the bottom. At w = 1 it is -4, so going right lowers f. The rule (w - 3)² → 2(w - 3) gives the same numbers.

### The gradient points uphill

A model has many weights, not one. The **gradient** is the list of slopes, one per weight. Each entry says how the loss changes if you move only that weight.

The gradient points in the direction where the loss rises fastest. So you step the other way. That one idea is **gradient descent**.

```mermaid
flowchart LR
  P["predict with current weights"] --> L["measure the loss"]
  L --> G["compute the gradient"]
  G --> S["step each weight against its slope"]
  S --> P
```

<p class="caption">Every training loop, from a straight line to a language model, is this cycle.</p>

The **learning rate** sets the step size. Too small and training crawls. Too big and each step jumps over the valley and lands higher than before.

### Worked example: fitting a line with gradient descent

Task: the points (1, 3), (2, 5) and (3, 7) lie on y = 2x + 1. Start from w = 0 and b = 0 and let gradient descent find w and b.

Step 1, the model and the loss. The model predicts w·x + b. The loss is the mean squared error: the average of (prediction - y)².

Step 2, the gradient. The slope of the loss for w is the average of 2·(prediction - y)·x. For b it is the average of 2·(prediction - y).

Step 3, the first step by hand. At w = 0 and b = 0 every prediction is 0. The errors are -3, -5 and -7.

- Slope for w: 2·(-3·1 - 5·2 - 7·3) / 3 = -68/3 ≈ -22.67.
- Slope for b: 2·(-3 - 5 - 7) / 3 = -10.
- With a learning rate of 0.1: w = 0 - 0.1·(-22.67) = 2.267 and b = 0 - 0.1·(-10) = 1.0.

Step 4, let the loop run.

```python
xs = [1, 2, 3]
ys = [3, 5, 7]

def loss(w, b):
    return sum((w * x + b - y) ** 2 for x, y in zip(xs, ys)) / len(xs)

def grads(w, b):
    n = len(xs)
    gw = sum(2 * (w * x + b - y) * x for x, y in zip(xs, ys)) / n
    gb = sum(2 * (w * x + b - y) for x, y in zip(xs, ys)) / n
    return gw, gb

w, b, lr = 0.0, 0.0, 0.1
for step in range(1000):
    gw, gb = grads(w, b)
    w, b = w - lr * gw, b - lr * gb
    if step in (0, 1, 2, 999):
        print(step, round(w, 3), round(b, 3), round(loss(w, b), 4))
```

Output:

```
0 2.267 1.0 0.3319
1 2.018 0.893 0.0053
2 2.044 0.908 0.0013
999 2.0 1.0 0.0
```

Check the result. Step 0 matches the hand calculation. After 1000 steps, w = 2 and b = 1, which is the true line.

```mermaid
xychart-beta
  title "Loss after each of the first steps"
  x-axis ["start", "1", "2", "3"]
  y-axis "Loss" 0 --> 30
  line [27.67, 0.33, 0.0053, 0.0013]
```

<p class="caption">The loss falls fast at first, then slowly. Most real loss curves look like this.</p>

With a learning rate of 0.5 instead, the loss after five steps is 571.85, 11820.38, 244331.82, 5050434.14 and 104394445.13. Each step overshoots further, so the loss explodes.

<details><summary>Check yourself: your loss goes up every step and soon becomes nan. What do you change first?</summary>

Lower the learning rate, often by 10 times. A rising loss usually means the steps overshoot the valley.

</details>

### Common mistakes

- Picking a learning rate once and never testing others. Try a few, like 0.1, 0.01 and 0.001.
- Forgetting to scale inputs. If one feature runs to 100,000 and another to 1, one learning rate cannot suit both.
- Mixing up rows and columns. Write the shape of every matrix next to it.
- Thinking you must derive every gradient by hand. Libraries do it for you, but you must know what they compute.

In one sentence: a model is weights inside a function, the gradient says which way makes the loss worse, and training steps the other way again and again.

## Key points

- A vector is a list of numbers that describes one thing
- The dot product measures how much two vectors point the same way
- A matrix times a vector is one dot product per row, which is a network layer
- A derivative is a slope, and you can measure it with two nearby points
- The gradient holds one slope per weight and points uphill
- Gradient descent steps against the gradient, scaled by the learning rate

## Explain it back

Explain to a friend how a program finds w = 2 and b = 1 for the points (1, 3), (2, 5) and (3, 7) without solving an equation. Use the words loss, gradient and learning rate.

## Cards

Q: What does the dot product of two vectors measure?
A: How much they point the same way. Multiply item by item and add.

Q: What does cosine similarity add to the dot product?
A: It divides by both lengths, so only the direction counts. The result runs from -1 to 1.

Q: What does multiplying a 4×10 matrix by a vector give?
A: A vector of 4 numbers, one dot product per row.

Q: What is a gradient?
A: The list of slopes of the loss, one per weight. It points where the loss rises fastest.

Q: What is the gradient descent update for one weight?
A: weight = weight - learning rate × slope of the loss for that weight.

Q: What happens when the learning rate is too big?
A: Each step overshoots the minimum, and the loss grows instead of falling.

## Quiz

### The slope of the loss for a weight is -4. Which way should the weight move?
- [x] Up, because the loss falls as the weight grows
- [ ] Down, because the slope is negative
- [ ] It should not move
> A negative slope means the loss gets smaller as the weight gets bigger. Gradient descent subtracts the slope, so the weight grows.

### Two embedding vectors have a cosine similarity of 0.98. What does that mean?
- [ ] They are 98% the same length
- [x] They point in almost the same direction, so their meanings are close
- [ ] One is 0.98 times the other
> Cosine similarity ignores length and only compares direction.

### Why does a neural network layer use a matrix?
- [ ] Matrices store more data than lists
- [x] Each row holds one output's weights, so one multiplication computes every output
- [ ] Matrices make the network nonlinear
> A matrix times a vector is a batch of dot products. Nonlinearity comes from the activation function, not the matrix.

## Practice

1. By hand, multiply W = [[2, -1], [0, 3], [1, 1]] by x = [4, 2]. Then check your answer with the `dot` function.
   <details><summary>Solution</summary>Row one: 2×4 - 1×2 = 6. Row two: 0×4 + 3×2 = 6. Row three: 1×4 + 1×2 = 6. The answer is [6, 6, 6]. `[dot(row, [4, 2]) for row in W]` prints the same.</details>
2. Change the worked example to fit y = -3x + 10, using the points (0, 10), (1, 7), (2, 4) and (3, 1). Which learning rates work?
   <details><summary>Solution</summary>Set `xs = [0, 1, 2, 3]` and `ys = [10, 7, 4, 1]`. With 0.1 and enough steps it reaches w = -3 and b = 10. Try 0.3 and the loss grows, because the steps overshoot. Print the loss every 100 steps to see it.</details>
3. Use NumPy to redo the worked example in a few lines, then plot the loss with matplotlib.
   <details><summary>Solution</summary>Make `x = np.array([1, 2, 3.0])` and `y = np.array([3, 5, 7.0])`. Inside the loop: `err = w * x + b - y`, then `gw = 2 * (err * x).mean()` and `gb = 2 * err.mean()`. Append `(err ** 2).mean()` to a list each step and call `plt.plot(losses)`.</details>
