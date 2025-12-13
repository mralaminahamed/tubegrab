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

# Generate PNG icons in various sizes (RGBA format for Tauri)
echo "📸 Generating PNG icons..."
magick -background transparent app-icon.svg -resize 32x32 -type TrueColorAlpha src-tauri/icons/32x32.png
magick -background transparent app-icon.svg -resize 128x128 -type TrueColorAlpha src-tauri/icons/128x128.png
magick -background transparent app-icon.svg -resize 256x256 -type TrueColorAlpha src-tauri/icons/128x128@2x.png
magick -background transparent app-icon.svg -resize 512x512 -type TrueColorAlpha src-tauri/icons/icon.png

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
magick -background transparent app-icon.svg -resize 30x30 -type TrueColorAlpha src-tauri/icons/Square30x30Logo.png
magick -background transparent app-icon.svg -resize 44x44 -type TrueColorAlpha src-tauri/icons/Square44x44Logo.png
magick -background transparent app-icon.svg -resize 71x71 -type TrueColorAlpha src-tauri/icons/Square71x71Logo.png
magick -background transparent app-icon.svg -resize 89x89 -type TrueColorAlpha src-tauri/icons/Square89x89Logo.png
magick -background transparent app-icon.svg -resize 107x107 -type TrueColorAlpha src-tauri/icons/Square107x107Logo.png
magick -background transparent app-icon.svg -resize 142x142 -type TrueColorAlpha src-tauri/icons/Square142x142Logo.png
magick -background transparent app-icon.svg -resize 150x150 -type TrueColorAlpha src-tauri/icons/Square150x150Logo.png
magick -background transparent app-icon.svg -resize 284x284 -type TrueColorAlpha src-tauri/icons/Square284x284Logo.png
magick -background transparent app-icon.svg -resize 310x310 -type TrueColorAlpha src-tauri/icons/Square310x310Logo.png

# Generate StoreLogo (no padding, for Windows Store)
magick -background transparent app-icon.svg -resize 50x50 -type TrueColorAlpha src-tauri/icons/StoreLogo.png

echo "✅ Icon generation complete!"
echo ""
echo "Generated icons:"
ls -la src-tauri/icons/