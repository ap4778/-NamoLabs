const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\yashm\\.gemini\\antigravity-ide\\brain\\d629bd21-ee25-4bd7-8b16-39d961b53d81';
const destDir = 'x:\\NamoLabs\\NamoLabs\\public\\images\\services';

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const map = {
  'ai_ml_dev': 'ai-ml-development.png',
  'blockchain_web3': 'blockchain-web3.png',
  'crypto_eng': 'cryptographic-engineering.png',
  'quantum_comp': 'quantum-computing.png',
  'embedded_iot': 'embedded-systems-iot.png',
  'fullstack_mobile': 'full-stack-mobile-development.png',
  'research_collab': 'research-collaborations.png',
  'custom_eng': 'custom-engineering.png'
};

const files = fs.readdirSync(srcDir);

for (const file of files) {
  for (const [prefix, targetName] of Object.entries(map)) {
    if (file.startsWith(prefix) && file.endsWith('.png')) {
      const srcFile = path.join(srcDir, file);
      const destFile = path.join(destDir, targetName);
      fs.copyFileSync(srcFile, destFile);
      console.log(`Copied ${file} -> ${targetName}`);
    }
  }
}
