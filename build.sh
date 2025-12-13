#!/bin/bash
set -e

ZOLA_VERSION="0.19.2"

echo "Installing Zola v${ZOLA_VERSION}..."
curl -sL "https://github.com/getzola/zola/releases/download/v${ZOLA_VERSION}/zola-v${ZOLA_VERSION}-x86_64-unknown-linux-gnu.tar.gz" | tar xz

echo "Zola version:"
./zola --version

echo "Building site..."
./zola build

echo "Checking CSS output..."
ls -la public/*.css || echo "No CSS files found!"

echo "Build complete!"