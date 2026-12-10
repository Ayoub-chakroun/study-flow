---
id: compilation-phases
title: What a compiler does, phase by phase
lang: en
minutes: 15
tags: [compilation, compiler, interpreter, phases]
---

## Learn

### Compiler or interpreter

A program in a high-level language must be translated into machine instructions.

- An **interpreter** reads the source line by line, converts each instruction and runs it at once. You see results and errors immediately. Typical languages: Python, PHP, Ruby, Perl, BASIC.
- A **compiler** translates the **whole** program before it runs and produces machine code (or intermediate code). Execution is faster, but you need the extra steps of compiling and linking. Typical languages: C, C++, Pascal.
- A **hybrid (JIT, just-in-time)** compiler translates during execution. Java compiles to bytecode, and the JVM turns hot parts into machine code while the program runs. It gives speed close to a compiler and a development cycle close to an interpreter.

Other tools around a compiler: a **preprocessor** (in C, handles `#include`, `#define` macros and conditional compilation before compiling) and an **assembler** (turns assembly into machine code).

**Bootstrapping** means writing a compiler for a language in that same language. A simple first compiler builds a better one, which then builds the next versions of itself.

### The phases

A compiler works in phases. Each phase takes the output of the previous one.

| Phase | Input | Output | Checks |
| --- | --- | --- | --- |
| Lexical analysis (scanner) | characters | tokens | unknown characters, invalid tokens |
| Syntax analysis (parser) | tokens | syntax tree | grammar rules |
| Semantic analysis | syntax tree | annotated tree | declarations, types, scope, argument counts |
| Intermediate code generation | annotated tree | pseudo-code | none |
| Code optimisation | pseudo-code | better pseudo-code | none |
| Code generation | pseudo-code | machine or assembly code | memory and registers are assigned |

Two services run through all the phases:

- the **symbol table** keeps one record per identifier (type, scope, memory place);
- the **error handler** reports lexical, syntax and semantic errors. A **warning** does not stop code generation.

### Example

For `area = width * length / 2`:

1. The scanner produces the tokens `area`, `=`, `width`, `*`, `length`, `/`, `2`.
2. The parser builds a tree where `=` has `area` on the left and `/` on the right. The `/` has `*` (with width and length) and 2 below it.
3. The semantic analysis checks that the three identifiers were declared and that their types allow `*` and `/`.
4. The intermediate code is something like `t1 = width * length`, `t2 = t1 / 2`, `area = t2`.

## Learn (beginner)

### Translating a book

An interpreter is a live interpreter at a conference: it translates each sentence as it is spoken. A compiler is a translator who takes the whole book, translates it, and gives you the finished translation to read later. The second is slower to start but then you read at full speed.

### An assembly line

A compiler is a factory line. The first worker cuts the text into words (lexical). The second checks the sentence is well built (syntax). The third checks it makes sense (semantic). The next ones write it in a simple form, polish it and finally print it in the machine's language.

### Words, grammar, meaning

- "Cat the on sits mat": all words exist but the grammar is wrong, so a **syntax** error.
- "The mat eats the sky": the grammar is fine but the meaning is odd, so a **semantic** problem.
- "Thx caat ?? 5": some words are not valid at all, so a **lexical** error.

### Check yourself

What is JIT compilation?

<details><summary>Answer</summary>

Translation to machine code during execution, as Java does with bytecode.

</details>

### In one sentence

A compiler turns characters into tokens, tokens into a tree, checks the tree makes sense, then produces and improves code.

## Key points

- Interpreter: line by line, immediate. Compiler: whole program first, faster to run.
- JIT compilation combines both. Java is the usual example.
- Phases: lexical, syntax, semantic, intermediate code, optimisation, code generation.
- The symbol table and error handling work with all phases.
- Errors: lexical (bad token), syntax (bad structure), semantic (bad meaning such as types).

## Cards

Q: Compiler versus interpreter?
A: A compiler translates the whole program before execution. An interpreter translates and runs it line by line.

Q: What is JIT compilation?
A: Translation to machine code during execution, as Java does with bytecode.

Q: What does the preprocessor do in C?
A: It handles directives starting with #: file inclusion, macro substitution and conditional compilation.

Q: What does lexical analysis produce?
A: A stream of tokens from the source characters.

Q: What does syntax analysis produce?
A: A syntax tree, after checking the tokens follow the grammar.

Q: What does semantic analysis check?
A: Declarations, types, scope and function call arguments.

Q: What is the symbol table?
A: A data structure with one record per identifier: type, scope, memory location.

Q: What is bootstrapping?
A: Building a compiler for a language using a simpler compiler, often written in the same language.

Q: Does a warning stop code generation?
A: No, only errors do.

## Quiz

### Which phase finds the use of an undeclared variable?
- [ ] Lexical analysis
- [ ] Syntax analysis
- [x] Semantic analysis
> The tokens and the structure are fine. The meaning is wrong.

### Which language is typically compiled to machine code before running?
- [ ] Python
- [x] C
- [ ] PHP
> C is a compiled language.

### What is the output of the scanner?
- [ ] A syntax tree
- [x] A sequence of tokens
- [ ] Assembly code
> The tree comes from the parser.

### Why does Java use JIT compilation?
- [x] To get speed close to compiled code while keeping bytecode portable
- [ ] To avoid having a compiler
- [ ] To skip syntax analysis
> The JVM compiles the hot code to machine code at run time.

## Practice

1. Classify each error: (a) `int 3x = 5;` (b) `if (x > 3 { y = 1; }` (c) `int a = "hello";`
   <details><summary>Solution</summary>

   (a) `3x` is not a valid identifier or number token: lexical. (b) The parenthesis is not closed so the structure is wrong: syntax. (c) The syntax is correct but a string cannot be assigned to an int: semantic.

   </details>

2. Write the intermediate code for `x = a + b * c`.
   <details><summary>Solution</summary>

   Multiplication goes first: `t1 = b * c`, then `t2 = a + t1`, then `x = t2`.

   </details>
