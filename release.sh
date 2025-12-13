#!/bin/bash

# Release script for TubeGrab
# Follows Tauri release guidelines and best practices

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if we're in a git repository
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    print_error "Not in a git repository"
    exit 1
fi

# Check if we're on main branch
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "main" ] && [ "$CURRENT_BRANCH" != "master" ]; then
    print_warning "Not on main/master branch (current: $CURRENT_BRANCH)"
    read -p "Continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Check if there are uncommitted changes
if ! git diff-index --quiet HEAD --; then
    print_error "There are uncommitted changes. Please commit or stash them first."
    exit 1
fi

# Check if upstream is set
if ! git remote get-url origin > /dev/null 2>&1; then
    print_error "No remote 'origin' configured"
    exit 1
fi

# Get the current version from package.json
CURRENT_VERSION=$(node -p "require('./package.json').version")

print_info "Current version: $CURRENT_VERSION"

# Ask for version bump type
echo "Select version bump type:"
echo "1) patch (e.g., 1.0.0 -> 1.0.1)"
echo "2) minor (e.g., 1.0.0 -> 1.1.0)"
echo "3) major (e.g., 1.0.0 -> 2.0.0)"
echo "4) custom version"
read -p "Enter choice (1-4): " BUMP_TYPE

case $BUMP_TYPE in
    1)
        NEW_VERSION=$(node -p "const v=require('./package.json').version.split('.'); v[2]=parseInt(v[2])+1; v.join('.')")
        ;;
    2)
        NEW_VERSION=$(node -p "const v=require('./package.json').version.split('.'); v[1]=parseInt(v[1])+1; v[2]='0'; v.join('.')")
        ;;
    3)
        NEW_VERSION=$(node -p "const v=require('./package.json').version.split('.'); v[0]=parseInt(v[0])+1; v[1]='0'; v[2]='0'; v.join('.')")
        ;;
    4)
        read -p "Enter custom version: " NEW_VERSION
        ;;
    *)
        print_error "Invalid choice"
        exit 1
        ;;
esac

if [ -z "$NEW_VERSION" ]; then
    print_error "Version cannot be empty"
    exit 1
fi

# Validate version format
if ! echo "$NEW_VERSION" | grep -E "^[0-9]+\.[0-9]+\.[0-9]+(-[a-zA-Z0-9.-]+)?$" > /dev/null; then
    print_warning "Version format should be x.y.z or x.y.z-prerelease"
    read -p "Continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

print_info "New version will be: $NEW_VERSION"

# Confirm
read -p "Proceed with release? (y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    print_info "Release cancelled"
    exit 0
fi

# Update package.json version
print_info "Updating package.json version..."
npm version "$NEW_VERSION" --no-git-tag-version

# Update tauri.conf.json version
print_info "Updating tauri.conf.json version..."
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    sed -i '' "s/\"version\": \"[^\"]*\"/\"version\": \"$NEW_VERSION\"/" src-tauri/tauri.conf.json
else
    # Linux/Windows
    sed -i "s/\"version\": \"[^\"]*\"/\"version\": \"$NEW_VERSION\"/" src-tauri/tauri.conf.json
fi

# Commit changes
print_info "Committing version changes..."
git add package.json src-tauri/tauri.conf.json
git commit -m "chore: bump version to $NEW_VERSION"

# Create annotated tag
TAG="v$NEW_VERSION"
print_info "Creating annotated tag $TAG..."
git tag -a "$TAG" -m "Release $TAG

## Changes
- Version bump to $NEW_VERSION
- Automated release via GitHub Actions"

print_info "Pushing changes and tag..."
git push origin "$CURRENT_BRANCH"
git push origin "$TAG"

print_success "Release $TAG created and pushed successfully!"
print_info ""
print_info "🚀 GitHub Actions will now:"
print_info "   1. Build the app for macOS, Windows, and Linux"
print_info "   2. Create a draft release with all binaries"
print_info "   3. Upload installers for all platforms"
print_info ""
print_info "📋 Check the Actions tab in your repository:"
print_info "   https://github.com/$(git config --get remote.origin.url | sed 's/.*github.com[:/]\([^.]*\).*/\1/')/actions"
print_info ""
print_info "📦 After the build completes, review and publish the draft release:"
print_info "   https://github.com/$(git config --get remote.origin.url | sed 's/.*github.com[:/]\([^.]*\).*/\1/')/releases"