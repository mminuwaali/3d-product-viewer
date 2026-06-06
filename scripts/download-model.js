/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const https = require('https');
const path = require('path');

const MODEL_URL = 'https://raw.githubusercontent.com/adrianhajdin/project_threejs_ai/main/client/public/shirt_baked.glb';
const TARGET_PATH = path.join(__dirname, '../public/models/shirt.glb');

const downloadModel = () => {
  console.log('Downloading 3D shirt model...');
  
  const file = fs.createWriteStream(TARGET_PATH);
  
  https.get(MODEL_URL, (response) => {
    if (response.statusCode !== 200) {
      console.error(`Failed to download model: ${response.statusCode}`);
      process.exit(1);
    }
    
    response.pipe(file);
    
    file.on('finish', () => {
      file.close();
      console.log('Model downloaded successfully to public/models/shirt.glb');
    });
  }).on('error', (err) => {
    fs.unlink(TARGET_PATH, () => {});
    console.error(`Error downloading model: ${err.message}`);
    process.exit(1);
  });
};

// Ensure the directory exists
const dir = path.join(__dirname, '../public/models');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

downloadModel();
