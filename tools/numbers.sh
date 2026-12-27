#!/bin/sh
# engine/numbers.c -> engine/numbers.wasm. Needs only zig (0.14.0 was used)
cd "$(dirname "$0")/../engine" && zig cc -target wasm32-freestanding -O3 -ffast-math -nostdlib -Wl,--no-entry -Wl,--import-memory -Wl,--strip-all -Wl,-z,stack-size=32768 -Wl,--global-base=1024 -mcpu=generic+simd128 numbers.c -o numbers.wasm
