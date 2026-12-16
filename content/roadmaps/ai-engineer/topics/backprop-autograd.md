---
id: backprop-autograd
title: Neural networks and backpropagation, built by hand
lang: en
minutes: 40
tags: [ai, neural-networks, backpropagation, autograd]
prereqs: [ml-math-essentials]
---

## Learn

A neural network is gradient descent on a function made of many small pieces. The hard part is the gradient: how does each of millions of weights change the loss? **Backpropagation** answers that with the chain rule, working backwards from the loss.

Once you have done it by hand for one neuron and written a tiny engine that does it for you, PyTorch stops being magic. PyTorch does the same steps, faster and on a GPU.

### One neuron

A **neuron** takes inputs, computes a dot product with its weights, adds a bias and passes the result through an **activation** function. Here we use tanh, which squashes any number into the range -1 to 1.

```mermaid
flowchart LR
  X1["x1 = 2"] --> Z["z = w1·x1 + w2·x2 + b"]
  X2["x2 = -1"] --> Z
  Z --> A["a = tanh(z)"]
  A --> L["loss = (a - target)²"]
```

<p class="caption">The forward pass runs left to right. Backpropagation runs the same graph right to left.</p>

A **layer** is many neurons reading the same inputs, which is a matrix times a vector. A network stacks layers, with an activation between them.

### Why the activation matters

Without an activation, two layers collapse into one. W2 times (W1 times x) is the same as (W2 times W1) times x, so the stack is still one linear map.

```python
def matvec(M, v):
    return [sum(m * x for m, x in zip(row, v)) for row in M]

def matmul(A, B):
    cols = list(zip(*B))
    return [[sum(a * b for a, b in zip(row, col)) for col in cols] for row in A]

W1 = [[1, 2], [3, -1]]
W2 = [[2, 0], [1, 1]]
x = [1, 1]
print(matvec(W2, matvec(W1, x)), matvec(matmul(W2, W1), x))
```

Output:

```
[6, 5] [6, 5]
```

A linear map can only draw straight boundaries. The bend of tanh or ReLU between layers lets a network draw curved ones.

<details><summary>Check yourself: a network has 10 layers and no activations. How powerful is it?</summary>

No more powerful than one linear layer. All 10 matrices multiply into one.

</details>

### The chain rule, backwards

The loss depends on a, a depends on z, and z depends on w1. The **chain rule** says the slope of the loss for w1 is the product of the slopes along that path.

So you start at the loss with a slope of 1. Then you walk back through each piece and multiply by its local slope. Every piece only needs to know its own small rule.

- For `out = x + y`, the slope passes through unchanged to both x and y.
- For `out = x * y`, x gets y times the slope, and y gets x times the slope.
- For `out = tanh(x)`, x gets (1 - out²) times the slope.

### Worked example: one neuron by hand

Task: inputs x1 = 2 and x2 = -1, weights w1 = 0.5 and w2 = 1.0, bias b = 0.1, target 1. Find the slope of the loss for each weight.

Step 1, forward. z = 0.5·2 + 1.0·(-1) + 0.1 = 0.1. a = tanh(0.1) = 0.0997.

The loss is (0.0997 - 1)² = 0.8106.

Step 2, loss to a. The slope of (a - 1)² is 2·(a - 1) = -1.8007.

Step 3, a to z. tanh gives 1 - a² = 0.9901. Multiply: -1.8007 × 0.9901 = -1.7828.

That is the slope for z.

Step 4, z to the weights. z = w1·x1 + w2·x2 + b, so the slope for w1 is x1 times the slope for z.

- w1: -1.7828 × 2 = -3.5656
- w2: -1.7828 × (-1) = 1.7828
- b: -1.7828 × 1 = -1.7828

Check the result by nudging w1 a tiny bit, as in the math lesson.

```python
import math

x1, x2, w2, b, target = 2.0, -1.0, 1.0, 0.1, 1.0

def loss(w1):
    return (math.tanh(w1 * x1 + w2 * x2 + b) - target) ** 2

h = 1e-6
print(round((loss(0.5 + h) - loss(0.5 - h)) / (2 * h), 4))
```

Output:

```
-3.5656
```

It matches. The negative slope says raising w1 lowers the loss, which makes sense: a is too small, and x1 is positive.

<details><summary>Check yourself: why is the slope for w2 positive when the slope for w1 is negative?</summary>

x2 is negative. Raising w2 makes z smaller, which moves a further from the target, so the loss goes up.

</details>

### A tiny autograd engine

Doing this by hand for a million weights is impossible. An **autograd** engine records every operation as it runs forward. Then it walks the recorded graph backwards, applying each local rule.

Each `Value` holds a number, its gradient, its parents and a small function that pushes its gradient to its parents.

```python
import math

class Value:
    def __init__(self, data, parents=()):
        self.data = data
        self.grad = 0.0
        self.parents = parents
        self.backward_step = lambda: None

    def __add__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        out = Value(self.data + other.data, (self, other))
        def step():
            self.grad += out.grad
            other.grad += out.grad
        out.backward_step = step
        return out

    def __mul__(self, other):
        other = other if isinstance(other, Value) else Value(other)
        out = Value(self.data * other.data, (self, other))
        def step():
            self.grad += other.data * out.grad
            other.grad += self.data * out.grad
        out.backward_step = step
        return out

    def tanh(self):
        t = math.tanh(self.data)
        out = Value(t, (self,))
        def step():
            self.grad += (1 - t * t) * out.grad
        out.backward_step = step
        return out

    def backward(self):
        order, seen = [], set()
        def visit(v):
            if v not in seen:
                seen.add(v)
                for p in v.parents:
                    visit(p)
                order.append(v)
        visit(self)
        self.grad = 1.0
        for v in reversed(order):
            v.backward_step()
```

`backward` first sorts the graph so each node comes after its parents. Then it runs the steps in reverse, so a node's gradient is complete before it is passed on. The `+=` matters: a value used twice collects gradient from both uses.

Now the same neuron, with no hand work:

```python
w1, w2, b = Value(0.5), Value(1.0), Value(0.1)
a = (w1 * 2.0 + w2 * -1.0 + b).tanh()
loss = (a + -1.0) * (a + -1.0)
loss.backward()
print(round(w1.grad, 4), round(w2.grad, 4), round(b.grad, 4))
```

Output:

```
-3.5656 1.7828 -1.7828
```

The same three numbers as the hand calculation.

### Training: the same loop as before

Training is the gradient descent loop from the math lesson. The only new rule is to reset every gradient to zero before each backward pass, because `+=` would keep adding to old ones.

```python
for step in range(50):
    for p in (w1, w2, b):
        p.grad = 0.0
    a = (w1 * 2.0 + w2 * -1.0 + b).tanh()
    loss = (a + -1.0) * (a + -1.0)
    loss.backward()
    for p in (w1, w2, b):
        p.data -= 0.1 * p.grad
    if step in (0, 9, 49):
        print(step, round(loss.data, 4))
```

Output:

```
0 0.8106
9 0.0095
49 0.0021
```

### The same thing in PyTorch

In PyTorch, a tensor made with `requires_grad=True` plays the role of `Value`. You call `loss.backward()`, read `w.grad`, and step with an optimizer such as `torch.optim.SGD`. `optimizer.zero_grad()` is the reset you just wrote.

The real gains are speed and scale. Tensors hold whole matrices, run on a GPU, and come with ready layers like `nn.Linear` and losses like `nn.CrossEntropyLoss`.

### Reading a loss curve

Plot the training loss and the validation loss after each pass over the data, called an **epoch**. Both falling is good. Training falling while validation rises means overfitting: stop earlier, add data or add regularisation such as dropout.

A loss that jumps around or turns into nan usually means the learning rate is too high.

### Common mistakes

- Forgetting to zero the gradients, so each step uses the sum of all past gradients.
- Using `=` instead of `+=` in a backward step, which breaks values used twice.
- Leaving out the activation and wondering why depth does not help.
- Judging the model by training loss alone. Always plot validation loss too.

In one sentence: backpropagation applies the chain rule from the loss backwards through every operation, and an autograd engine does that bookkeeping so training is just gradient descent.

## Key points

- A neuron is a dot product plus a bias, passed through an activation
- Without activations, stacked layers collapse into one linear map
- Backpropagation multiplies local slopes from the loss back to each weight
- An autograd engine records operations and replays them in reverse
- Gradients add up when a value is used twice, so reset them each step
- Training loss falling while validation loss rises means overfitting

## Explain it back

Explain how the slope of the loss for w1 = 0.5 came out as -3.5656, one piece at a time, and what `loss.backward()` does to get the same number.

## Cards

Q: What does a neuron compute?
A: A dot product of inputs and weights, plus a bias, passed through an activation function.

Q: Why does a network need a nonlinear activation?
A: Without it, any stack of layers equals one linear layer and can only draw straight boundaries.

Q: What is the local gradient rule for out = x * y?
A: x gets y times out's gradient, and y gets x times out's gradient.

Q: What is the derivative of tanh, written with its output t?
A: 1 - t².

Q: Why must gradients be reset to zero before each backward pass?
A: Backward steps add with +=, so old gradients would pile up.

Q: Training loss falls and validation loss rises. What is happening?
A: The network is overfitting the training data.

## Quiz

### In backpropagation, which gradient is computed first?
- [x] The gradient of the loss for itself, which is 1
- [ ] The gradient for the first layer's weights
- [ ] All gradients at the same time
> The walk starts at the loss and moves backwards, so the first layer is reached last.

### A value v is used in two places in the graph. What is v's gradient?
- [ ] The gradient from the first use only
- [x] The sum of the gradients from both uses
- [ ] The average of the two gradients
> Each use is a separate path to the loss. The chain rule adds the paths.

### Your loss is nan after 30 steps. What do you try first?
- [ ] Add more layers
- [x] Lower the learning rate
- [ ] Remove the activation functions
> Exploding values usually come from steps that are too large.

## Practice

1. Add a `__pow__` method to `Value` so `(a + -1.0) ** 2` works, with its backward rule.
   <details><summary>Solution</summary>For `out = self ** n`, set `out.data = self.data ** n`. In its step, do `self.grad += n * self.data ** (n - 1) * out.grad`. Run the neuron again with `** 2` and check that the gradients are still -3.5656, 1.7828 and -1.7828.</details>
2. Do the hand calculation again for target = -1. What is the slope for w1?
   <details><summary>Solution</summary>The slope of the loss for a is 2·(0.0997 + 1) = 2.1993. Multiply by 0.9901 to get 2.1775 for z. Then w1 gets 2.1775 × 2 = 4.355. It is positive, so w1 should go down.</details>
3. Follow Karpathy's micrograd video, build a two-layer network with your `Value`, and train it to learn XOR: (0,0)→-1, (0,1)→1, (1,0)→1, (1,1)→-1.
   <details><summary>Solution</summary>Make a hidden layer of 4 neurons and one output neuron, each with tanh. Sum the squared errors over the four examples into one loss. Zero the gradients, call backward, step with a learning rate near 0.1, and repeat a few hundred times. A single neuron cannot learn XOR, but two layers can.</details>
