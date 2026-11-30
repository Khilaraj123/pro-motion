#!/usr/bin/env bash
# Initialize a new Remotion motion graphics project using pro-motion
set -e

PROJECT_DIR="${1:-./motion-project}"

echo "Creating pro-motion project in: $PROJECT_DIR"
mkdir -p "$PROJECT_DIR/src"
mkdir -p "$PROJECT_DIR/out"

cat << 'EOF' > "$PROJECT_DIR/package.json"
{
  "name": "motion-graphics-video",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "start": "remotion preview src/index.ts",
    "build": "remotion render src/index.ts Main out/video.mp4"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "remotion": "^4.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "typescript": "^5.2.0"
  }
}
EOF

echo "Project scaffolding initialized. Run npm install and npx remotion preview."
