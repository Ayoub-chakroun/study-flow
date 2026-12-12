---
id: cpp-raii-smart-pointers
title: RAII and smart pointers in C++
lang: en
minutes: 25
tags: [cpp, raii, memory, smart-pointers]
prereqs: [c-pointers-memory]
---

## Learn

Modern C++ code almost never calls `new` and `delete` by hand. It ties every resource to an object whose destructor releases it. This idea is called **RAII** (Resource Acquisition Is Initialization), and it removes most of the bugs you met in C.

### The idea

When an object goes out of scope, C++ calls its **destructor**, always, even when an exception is thrown. So put cleanup in the destructor:

```cpp
class File {
public:
    explicit File(const char* path) : f_(std::fopen(path, "r")) {
        if (!f_) throw std::runtime_error("cannot open file");
    }
    ~File() { std::fclose(f_); }          // runs automatically
    File(const File&) = delete;            // no copies: two closes would be a bug
    File& operator=(const File&) = delete;
    std::FILE* get() const { return f_; }
private:
    std::FILE* f_;
};

void read_config() {
    File f("config.txt");
    // ... use f.get() ...
}   // closed here, whatever happened
```

The standard library already does this for you: `std::string`, `std::vector`, `std::fstream` and `std::lock_guard` all release what they hold.

### Smart pointers

| Type | Owner | Use for |
| --- | --- | --- |
| `std::unique_ptr<T>` | Exactly one | The default for heap objects |
| `std::shared_ptr<T>` | Many; freed when the last one goes | Truly shared objects |
| `std::weak_ptr<T>` | Watches without owning | Breaking cycles of shared_ptr |
| `T&` or `T*` | Not an owner | Borrowing for a while |

```cpp
auto img = std::make_unique<Image>(640, 480);   // no new, no delete
process(*img);                                    // lend it by reference
```

A `unique_ptr` cannot be copied, only **moved**, which hands ownership on:

```cpp
std::vector<std::unique_ptr<Shape>> shapes;
shapes.push_back(std::make_unique<Circle>(2.0));
auto s = std::move(shapes[0]);   // shapes[0] is now empty
```

```mermaid
flowchart LR
  A["shapes 0: unique_ptr"] -->|"std::move"| B["s: unique_ptr"]
  B --> C["Circle on the heap"]
  A -.->|"after the move"| N["empty"]
```

<p class="caption">Moving hands ownership over. There is still exactly one owner, so the Circle is freed exactly once.</p>

### Move semantics

Moving steals the insides of an object instead of copying them. A `std::vector` of a million items moves in constant time. After a move, the old object is valid but empty, so do not use its value.

### The rule of zero

If your class only holds standard types and smart pointers, write **no** destructor, copy or move functions. The defaults do the right thing. Write them only for a class that manages a raw resource, like the File above, and then think about all five.

<details><summary>Check yourself: two objects hold shared_ptrs to each other, and memory use keeps growing. Why?</summary>

Each one keeps the other's count above zero, so neither is ever freed. Make one of the two links a `weak_ptr`.

</details>

### Common mistakes

- Calling `new` and `delete` by hand.
- Using `shared_ptr` everywhere "to be safe". It is slower and hides who owns what.
- Two shared_ptrs pointing at each other, so neither is ever freed. Make one weak.
- Using an object after `std::move`.

In one sentence: tie every resource to an object's lifetime, use unique_ptr by default, and let destructors clean up.

## Key points

- RAII: acquire in the constructor, release in the destructor
- Destructors run on scope exit, even with exceptions
- unique_ptr is the default owner; shared_ptr only for real sharing
- References and raw pointers borrow; they do not own
- Moving hands ownership on; do not use a moved-from value
- Rule of zero: let the defaults work when you hold only standard types

## Explain it back

Explain how RAII prevents a file from staying open when an exception is thrown halfway through a function.

## Cards

Q: What does RAII stand for?
A: Resource Acquisition Is Initialization.

Q: When does a destructor run?
A: When the object goes out of scope, including during an exception.

Q: Which smart pointer is the default?
A: std::unique_ptr

Q: How do you give a unique_ptr to someone else?
A: std::move it; it cannot be copied.

Q: What breaks a reference cycle of shared_ptrs?
A: Making one of the links a weak_ptr.

Q: What is the rule of zero?
A: If a class holds only standard types and smart pointers, write no destructor, copy or move functions.

## Quiz

### Which line has the clearest ownership?
- [ ] Image* img = new Image(640, 480);
- [x] auto img = std::make_unique<Image>(640, 480);
- [ ] auto img = std::make_shared<Image>(640, 480); for one owner

## Practice

1. Rewrite a C-style linked list that uses malloc and free so each node owns the next with std::unique_ptr, and check there is no leak.
   <details><summary>Solution</summary>`struct Node { int value; std::unique_ptr<Node> next; };` Push to the front with `auto n = std::make_unique<Node>(); n->value = v; n->next = std::move(head); head = std::move(n);`. No destructor needed. For very long lists, free in a loop to avoid deep recursion. Check with `-fsanitize=address`.</details>
