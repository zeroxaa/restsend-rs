#!/usr/bin/env bash
# build-ios.sh — produce swift/restsendFFI.xcframework from the Rust core.
#
# Invoked manually after each restsend-sdk source change. Builds three slices,
# lipos the two simulator slices into one universal .a, and bundles everything
# (plus the UniFFI-generated module map + headers from swift/) into an
# xcframework that the RestsendSdk podspec already points at.
#
# Requires rust targets: aarch64-apple-ios, aarch64-apple-ios-sim, x86_64-apple-ios.
# OpenSSL is vendored via the openssl crate's `vendored` feature (added to the
# iOS/macOS branch of crates/restsend/Cargo.toml) so the build works on a fresh
# machine with no system OpenSSL.

set -euo pipefail

cd "$(dirname "$0")"

TARGETS=(aarch64-apple-ios aarch64-apple-ios-sim x86_64-apple-ios)

echo "[build-ios] Ensuring rust targets…"
rustup target add "${TARGETS[@]}" >/dev/null

for triple in "${TARGETS[@]}"; do
    echo "[build-ios] cargo build --release --target $triple"
    cargo build --release -p restsend-sdk --target "$triple" --features mobile
done

BUILD_DIR=target/ios-build
SIM_DIR=$BUILD_DIR/sim
HEADERS_DIR=$BUILD_DIR/Headers

rm -rf "$BUILD_DIR"
mkdir -p "$SIM_DIR" "$HEADERS_DIR"

echo "[build-ios] lipo simulator slices → universal"
lipo -create \
    target/aarch64-apple-ios-sim/release/librestsend_sdk.a \
    target/x86_64-apple-ios/release/librestsend_sdk.a \
    -output "$SIM_DIR/librestsend_sdk.a"

cp swift/module.h "$HEADERS_DIR/"
cp swift/module.modulemap "$HEADERS_DIR/"

rm -rf swift/restsendFFI.xcframework
xcodebuild -create-xcframework \
    -library target/aarch64-apple-ios/release/librestsend_sdk.a \
    -headers "$HEADERS_DIR" \
    -library "$SIM_DIR/librestsend_sdk.a" \
    -headers "$HEADERS_DIR" \
    -output swift/restsendFFI.xcframework

echo "[build-ios] Done → swift/restsendFFI.xcframework"
