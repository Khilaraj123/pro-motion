const fs = require('fs');
const path = require('path');
const https = require('https');

const LOGOS_DIR = path.resolve(__dirname, '../assets/logos');
const DEVICON_DIR = path.resolve(__dirname, '../node_modules/devicon/icons');

const deviconMap = {
  'csharp.svg': 'csharp/csharp-original.svg',
  'javascript.svg': 'javascript/javascript-original.svg',
  'typescript.svg': 'typescript/typescript-original.svg',
  'python.svg': 'python/python-original.svg',
  'go.svg': 'go/go-original.svg',
  'rust.svg': 'rust/rust-original.svg',
  'dotnet.svg': 'dotnetcore/dotnetcore-original.svg',
  'react.svg': 'react/react-original.svg',
  'angular.svg': 'angular/angular-original.svg',
  'vue.svg': 'vuejs/vuejs-original.svg',
  'nextjs.svg': 'nextjs/nextjs-original.svg',
  'fastapi.svg': 'fastapi/fastapi-original.svg',
  'docker.svg': 'docker/docker-original.svg',
  'kubernetes.svg': 'kubernetes/kubernetes-original.svg',
  'postgresql.svg': 'postgresql/postgresql-original.svg',
  'redis.svg': 'redis/redis-original.svg',
  'github.svg': 'github/github-original.svg',
  'vscode.svg': 'vscode/vscode-original.svg',
  'figma.svg': 'figma/figma-original.svg',
  'blender.svg': 'blender/blender-original.svg',
};

const cdnMap = {
  'openai.svg': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/openai.svg',
  'anthropic.svg': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/anthropic.svg',
  'huggingface.svg': 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/hugging-face.svg',
  'langchain.svg': 'https://raw.githubusercontent.com/langchain-ai/langchain/master/.github/images/logo-light.svg',
};

function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(fetchUrl(res.headers.location));
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to fetch ${url}, status: ${res.statusCode}`));
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function run() {
  console.log('Replacing simplified placeholders with 100% official vector logos...');

  // 1. Copy from devicon
  for (const [targetName, deviconPath] of Object.entries(deviconMap)) {
    const fullSource = path.join(DEVICON_DIR, deviconPath);
    if (fs.existsSync(fullSource)) {
      const content = fs.readFileSync(fullSource, 'utf8');
      fs.writeFileSync(path.join(LOGOS_DIR, targetName), content.trim());
      console.log(`✓ Replaced ${targetName} with official Devicon asset (${content.length} bytes)`);
    } else {
      console.error(`✗ Source missing for ${targetName}: ${fullSource}`);
    }
  }

  // 2. Fetch CDN logos (OpenAI, Anthropic, HuggingFace, LangChain)
  for (const [targetName, url] of Object.entries(cdnMap)) {
    try {
      const svg = await fetchUrl(url);
      fs.writeFileSync(path.join(LOGOS_DIR, targetName), svg.trim());
      console.log(`✓ Fetched & replaced ${targetName} with official asset (${svg.length} bytes)`);
    } catch (err) {
      console.error(`✗ Error fetching ${targetName}:`, err.message);
    }
  }

  console.log('Logo update complete.');
}

run();
