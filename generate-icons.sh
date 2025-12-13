#!/bin/bash

# Icon generation script for TubeGrab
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

# Generate PNG icons in various sizes (8-bit RGBA format for Tauri)
echo "📸 Generating PNG icons..."
magick app-icon.svg -density 300 -resize 32x32 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/32x32.png
magick app-icon.svg -density 300 -resize 128x128 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/128x128.png
magick app-icon.svg -density 300 -resize 256x256 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/128x128@2x.png
magick app-icon.svg -density 300 -resize 512x512 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/icon.png

# Generate ICNS for macOS
echo "🍎 Generating macOS ICNS..."
if [[ "$OSTYPE" == "darwin"* ]]; then
    # Create iconset directory
    mkdir -p icon.iconset

    # Generate various sizes for iconset
    magick app-icon.svg -density 300 -resize 16x16 -depth 8 -define png:color-type=6 -quality 100 icon.iconset/icon_16x16.png
    magick app-icon.svg -density 300 -resize 32x32 -depth 8 -define png:color-type=6 -quality 100 icon.iconset/icon_16x16@2x.png
    magick app-icon.svg -density 300 -resize 32x32 -depth 8 -define png:color-type=6 -quality 100 icon.iconset/icon_32x32.png
    magick app-icon.svg -density 300 -resize 64x64 -depth 8 -define png:color-type=6 -quality 100 icon.iconset/icon_32x32@2x.png
    magick app-icon.svg -density 300 -resize 128x128 -depth 8 -define png:color-type=6 -quality 100 icon.iconset/icon_128x128.png
    magick app-icon.svg -density 300 -resize 256x256 -depth 8 -define png:color-type=6 -quality 100 icon.iconset/icon_128x128@2x.png
    magick app-icon.svg -density 300 -resize 256x256 -depth 8 -define png:color-type=6 -quality 100 icon.iconset/icon_256x256.png
    magick app-icon.svg -density 300 -resize 512x512 -depth 8 -define png:color-type=6 -quality 100 icon.iconset/icon_256x256@2x.png
    magick app-icon.svg -density 300 -resize 512x512 -depth 8 -define png:color-type=6 -quality 100 icon.iconset/icon_512x512.png
    magick app-icon.svg -density 300 -resize 1024x1024 -depth 8 -define png:color-type=6 -quality 100 icon.iconset/icon_512x512@2x.png

    # Create ICNS file
    iconutil -c icns icon.iconset -o src-tauri/icons/icon.icns

    # Clean up
    rm -rf icon.iconset
else
    echo "⚠️  Skipping ICNS generation (not on macOS)"
fi

# Generate ICO for Windows
echo "🪟 Generating Windows ICO..."
magick app-icon.svg -density 300 -resize 16x16 -depth 8 -define png:color-type=6 -quality 100 icon-16.png
magick app-icon.svg -density 300 -resize 32x32 -depth 8 -define png:color-type=6 -quality 100 icon-32.png
magick app-icon.svg -density 300 -resize 48x48 -depth 8 -define png:color-type=6 -quality 100 icon-48.png
magick app-icon.svg -density 300 -resize 256x256 -depth 8 -define png:color-type=6 -quality 100 icon-256.png

# Combine into ICO
magick icon-16.png icon-32.png icon-48.png icon-256.png src-tauri/icons/icon.ico

# Clean up temp files
rm -f icon-16.png icon-32.png icon-48.png icon-256.png

# Generate additional sizes for Windows Store
echo "🏪 Generating additional icon sizes..."
magick app-icon.svg -density 300 -resize 30x30 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/Square30x30Logo.png
magick app-icon.svg -density 300 -resize 44x44 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/Square44x44Logo.png
magick app-icon.svg -density 300 -resize 71x71 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/Square71x71Logo.png
magick app-icon.svg -density 300 -resize 89x89 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/Square89x89Logo.png
magick app-icon.svg -density 300 -resize 107x107 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/Square107x107Logo.png
magick app-icon.svg -density 300 -resize 142x142 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/Square142x142Logo.png
magick app-icon.svg -density 300 -resize 150x150 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/Square150x150Logo.png
magick app-icon.svg -density 300 -resize 284x284 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/Square284x284Logo.png
magick app-icon.svg -density 300 -resize 310x310 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/Square310x310Logo.png

# Generate StoreLogo (no padding, for Windows Store)
magick app-icon.svg -density 300 -resize 50x50 -depth 8 -define png:color-type=6 -quality 100 src-tauri/icons/StoreLogo.png

echo "✅ Icon generation complete!"
echo ""
echo "Generated icons:"
ls -la src-tauri/icons/