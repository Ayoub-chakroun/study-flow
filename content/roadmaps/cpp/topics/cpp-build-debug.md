---
id: cpp-build-debug
title: Building, testing and debugging C++
lang: en
minutes: 20
tags: [cpp, cmake, gdb, testing]
prereqs: [c-pointers-memory]
---

## Learn

A single `g++ main.cpp` stops working once a project has many files, libraries and tests. C++ projects use **CMake** to describe the build, a **debugger** to find crashes, **sanitizers** to catch memory bugs and a **test framework** to keep it all working.

### CMake

```cmake
cmake_minimum_required(VERSION 3.20)
project(imagetool CXX)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_library(imagelib src/image.cpp src/filters.cpp)
target_include_directories(imagelib PUBLIC include)

add_executable(imagetool src/main.cpp)
target_link_libraries(imagetool PRIVATE imagelib)
```

```bash
cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug
cmake --build build
./build/imagetool in.ppm out.ppm
```

Build in a separate `build/` folder and never commit it. `Debug` builds keep the information the debugger needs. `Release` builds are optimised.

```mermaid
flowchart LR
  S[CMakeLists.txt] -->|"cmake -S . -B build"| B[build folder]
  B -->|"cmake --build build"| E[imagetool and tests]
  E -->|ctest| T[Test results]
  E -->|gdb| G[Step through a crash]
```

<p class="caption">CMake writes the build files once. After that you rebuild, test and debug from the build folder.</p>

### Warnings and sanitizers

```cmake
target_compile_options(imagelib PRIVATE -Wall -Wextra -Wpedantic)
```

For a debug build, add `-fsanitize=address,undefined` to both compile and link options. AddressSanitizer stops at the exact line of an out-of-bounds access or use after free.

### The debugger

```bash
gdb ./build/imagetool
(gdb) run in.ppm out.ppm
(gdb) bt                 # after a crash: which functions led here
(gdb) frame 2            # look at one of them
(gdb) print width
(gdb) break filters.cpp:42
(gdb) next / step / continue
```

`lldb` works the same way with slightly different commands. Most editors can drive either one with buttons.

### Tests

With GoogleTest:

```cpp
#include <gtest/gtest.h>
#include "filters.h"

TEST(Invert, FlipsEachChannel) {
    Image img(1, 1);
    img.set(0, 0, {10, 20, 30});
    invert(img);
    EXPECT_EQ(img.get(0, 0).r, 245);
}
```

```cmake
enable_testing()
add_executable(tests tests/filters_test.cpp)
target_link_libraries(tests PRIVATE imagelib GTest::gtest_main)
include(GoogleTest)
gtest_discover_tests(tests)
```

Run with `ctest --test-dir build`. GoogleTest can be found with `find_package(GTest REQUIRED)` when installed, or downloaded with CMake's `FetchContent`.


<details><summary>Check yourself: the program crashes with "Segmentation fault" and nothing else. What are your first two steps?</summary>

Rebuild in Debug with `-fsanitize=address,undefined`, which usually names the exact line. Or run it in gdb and type `bt` after the crash to see the calls that led there.

</details>

### Common mistakes

- Committing the `build/` folder.
- Debugging a Release build, where variables are optimised away.
- Ignoring warnings until there are hundreds.
- Fixing a crash without adding a test that would catch it again.

In one sentence: CMake builds, warnings and sanitizers catch bugs early, gdb explains crashes, and tests keep fixes fixed.

## Key points

- CMake describes targets: libraries, executables and their links
- Build out of source in build/, and never commit it
- Debug builds for debugging, Release builds for speed
- Turn on -Wall -Wextra and sanitizers while developing
- bt in gdb shows how the program reached a crash
- Tests with GoogleTest or Catch2 run through ctest

## Explain it back

Explain what you would do, step by step, when the program crashes with "Segmentation fault".

## Cards

Q: Which CMake command makes a program from sources?
A: add_executable

Q: How do you link a library to a target in CMake?
A: target_link_libraries

Q: What does bt do in gdb?
A: Shows the backtrace, the chain of calls that led to the current point.

Q: Why use a Debug build when debugging?
A: It keeps the symbols and avoids optimisations that confuse the debugger.

Q: Which command runs CMake-registered tests?
A: ctest

## Quiz

### Your program crashes with a segmentation fault. What is the fastest first step?
- [ ] Add print statements everywhere
- [x] Run it in gdb or with AddressSanitizer and read the backtrace
- [ ] Switch to a Release build

## Practice

1. Move a two-file program to CMake with a library and an executable, add one GoogleTest test, and run it with ctest.
   <details><summary>Solution</summary>Write the CMakeLists.txt shown above, fetch GoogleTest with `FetchContent_Declare(googletest URL ...)` and `FetchContent_MakeAvailable(googletest)` or use `find_package(GTest REQUIRED)`, add the test target and `gtest_discover_tests`, then `cmake -S . -B build && cmake --build build && ctest --test-dir build`.</details>
