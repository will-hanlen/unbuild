#!/bin/sh
# engine/numbers.c -> engine/numbers.wasm and engine/numbers-fused.wasm. Needs only zig (0.14.0 was used)
cd "$(dirname "$0")/../engine" && for f in "simd128 numbers.c -o numbers.wasm" "simd128+relaxed_simd -DRELAXED numbers.c -o numbers-fused.wasm"; do zig cc -target wasm32-freestanding -O3 -ffast-math -nostdlib -Wl,--no-entry -Wl,--import-memory -Wl,--strip-all -Wl,-z,stack-size=32768 -Wl,--global-base=1024 -mcpu=generic+$f || exit 1; done
