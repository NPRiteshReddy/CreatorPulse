// Simple startup script for development
const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting CreatorPulse Backend...');

// Check if .env file exists
const fs = require('fs');
if (!fs.existsSync('.env')) {
  console.log('⚠️  No .env file found. Please copy env.example to .env and configure it.');
  process.exit(1);
}

// Start the development server
const child = spawn('npm', ['run', 'dev'], {
  stdio: 'inherit',
  shell: true
});

child.on('close', (code) => {
  console.log(`Backend process exited with code ${code}`);
});

child.on('error', (error) => {
  console.error('Failed to start backend:', error);
});
