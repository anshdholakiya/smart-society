const { spawn } = require('node:child_process');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const isWindows = process.platform === 'win32';
const npmCommand = isWindows ? 'npm.cmd' : 'npm';
const services = [
  {
    name: 'backend',
    directory: 'backend',
    args: ['run', 'dev'],
    env: {
      PORT: '5001',
      FRONTEND_URL: 'http://127.0.0.1:5174'
    }
  },
  {
    name: 'frontend',
    directory: 'frontend',
    args: ['run', 'dev', '--', '--host', '127.0.0.1', '--port', '5174', '--strictPort'],
    env: {
      VITE_API_URL: 'http://localhost:5001/api'
    }
  }
];

const children = [];
let stopping = false;

function stopAll(signal = 'SIGINT') {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    if (child.exitCode === null) child.kill(signal);
  }
}

for (const service of services) {
  const child = spawn(npmCommand, service.args, {
    cwd: path.join(root, service.directory),
    env: { ...process.env, ...service.env },
    stdio: 'inherit',
    shell: isWindows
  });
  children.push(child);
  child.on('error', (error) => {
    console.error(`[${service.name}] Failed to start: ${error.message}`);
    process.exitCode = 1;
    stopAll('SIGTERM');
  });
  child.on('exit', (code) => {
    if (stopping) return;
    console.error(`[${service.name}] Exited unexpectedly with code ${code}.`);
    process.exitCode = code || 1;
    stopAll();
  });
}

process.once('SIGINT', () => stopAll('SIGINT'));
process.once('SIGTERM', () => stopAll('SIGTERM'));

console.log('Frontend: http://127.0.0.1:5174');
console.log('Backend:  http://localhost:5001');
