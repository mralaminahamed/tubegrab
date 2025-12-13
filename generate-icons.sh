#!/bin/bash

# Icon generation script for YouTube Video Downloader
# This script converts the SVG icon to various formats needed by Tauri

set -e

echo "🎨 Generating app icons from SVG..."

# Check if ImageMagick is installed
if ! command -v convert &> /dev/null; then
    echo "❌ ImageMagick is required. Please install it first:"
    echo "  macOS: brew install imagemagick"
    echo "  Ubuntu: sudo apt install imagemagick"
    echo "  Windows: Download from https://imagemagick.org/"
    exit 1
fi

# Create icons directory if it doesn't exist
mkdir -p src-tauri/icons

# Generate PNG icons in various sizes
echo "📸 Generating PNG icons..."
magick app-icon.svg -background transparent -size 32x32 -gravity center -extent 32x32 src-tauri/icons/32x32.png
magick app-icon.svg -background transparent -size 128x128 -gravity center -extent 128x128 src-tauri/icons/128x128.png
magick app-icon.svg -background transparent -size 256x256 -gravity center -extent 256x256 src-tauri/icons/128x128@2x.png
magick app-icon.svg -background transparent -size 512x512 -gravity center -extent 512x512 src-tauri/icons/icon.png

# Generate ICNS for macOS
echo "🍎 Generating macOS ICNS..."
if [[ "$OSTYPE" == "darwin"* ]]; then
    # Create iconset directory
    mkdir -p icon.iconset

    # Generate various sizes for iconset
    magick app-icon.svg -resize 16x16 icon.iconset/icon_16x16.png
    magick app-icon.svg -resize 32x32 icon.iconset/icon_16x16@2x.png
    magick app-icon.svg -resize 32x32 icon.iconset/icon_32x32.png
    magick app-icon.svg -resize 64x64 icon.iconset/icon_32x32@2x.png
    magick app-icon.svg -resize 128x128 icon.iconset/icon_128x128.png
    magick app-icon.svg -resize 256x256 icon.iconset/icon_128x128@2x.png
    magick app-icon.svg -resize 256x256 icon.iconset/icon_256x256.png
    magick app-icon.svg -resize 512x512 icon.iconset/icon_256x256@2x.png
    magick app-icon.svg -resize 512x512 icon.iconset/icon_512x512.png
    magick app-icon.svg -resize 1024x1024 icon.iconset/icon_512x512@2x.png

    # Create ICNS file
    iconutil -c icns icon.iconset -o src-tauri/icons/icon.icns

    # Clean up
    rm -rf icon.iconset
else
    echo "⚠️  Skipping ICNS generation (not on macOS)"
fi

# Generate ICO for Windows
echo "🪟 Generating Windows ICO..."
magick app-icon.svg -resize 16x16 icon-16.png
magick app-icon.svg -resize 32x32 icon-32.png
magick app-icon.svg -resize 48x48 icon-48.png
magick app-icon.svg -resize 256x256 icon-256.png

# Combine into ICO
magick icon-16.png icon-32.png icon-48.png icon-256.png src-tauri/icons/icon.ico

# Clean up temp files
rm -f icon-16.png icon-32.png icon-48.png icon-256.png

# Generate additional sizes for Windows Store
echo "🏪 Generating additional icon sizes..."
magick app-icon.svg -background transparent -size 30x30 -gravity center -extent 30x30 src-tauri/icons/Square30x30Logo.png
magick app-icon.svg -background transparent -size 44x44 -gravity center -extent 44x44 src-tauri/icons/Square44x44Logo.png
magick app-icon.svg -background transparent -size 71x71 -gravity center -extent 71x71 src-tauri/icons/Square71x71Logo.png
magick app-icon.svg -background transparent -size 89x89 -gravity center -extent 89x89 src-tauri/icons/Square89x89Logo.png
magick app-icon.svg -background transparent -size 107x107 -gravity center -extent 107x107 src-tauri/icons/Square107x107Logo.png
magick app-icon.svg -background transparent -size 142x142 -gravity center -extent 142x142 src-tauri/icons/Square142x142Logo.png
magick app-icon.svg -background transparent -size 150x150 -gravity center -extent 150x150 src-tauri/icons/Square150x150Logo.png
magick app-icon.svg -background transparent -size 284x284 -gravity center -extent 284x284 src-tauri/icons/Square284x284Logo.png
magick app-icon.svg -background transparent -size 310x310 -gravity center -extent 310x310 src-tauri/icons/Square310x310Logo.png

# Generate StoreLogo (no padding, for Windows Store)
magick app-icon.svg -resize 50x50 src-tauri/icons/StoreLogo.png

echo "✅ Icon generation complete!"
echo ""
echo "Generated icons:"
ls -la src-tauri/icons/