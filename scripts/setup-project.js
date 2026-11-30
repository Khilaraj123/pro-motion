const fs = require('fs');
const path = require('path');

const targetDir = path.resolve(process.argv[2] || './motion-project');

console.log(`Setting up pro-motion Remotion project in: ${targetDir}`);

fs.mkdirSync(path.join(targetDir, 'src'), { recursive: true });
fs.mkdirSync(path.join(targetDir, 'out'), { recursive: true });

const pkgJson = {
  name: "motion-graphics-video",
  version: "1.0.0",
  private: true,
  scripts: {
    start: "remotion preview src/index.ts",
    build: "remotion render src/index.ts Main out/video.mp4"
  },
  dependencies: {
    react: "^18.2.0",
    "react-dom": "^18.2.0",
    remotion: "^4.0.0"
  },
  devDependencies: {
    "@types/react": "^18.2.0",
    typescript: "^5.2.0"
  }
};

fs.writeFileSync(path.join(targetDir, 'package.json'), JSON.stringify(pkgJson, null, 2));

const tsConfig = {
  compilerOptions: {
    target: "es2022",
    module: "commonjs",
    jsx: "react-jsx",
    strict: true,
    esModuleInterop: true,
    skipLibCheck: true,
    forceConsistentCasingInFileNames: true
  }
};

fs.writeFileSync(path.join(targetDir, 'tsconfig.json'), JSON.stringify(tsConfig, null, 2));

console.log("Successfully created project configuration and directory layout!");
