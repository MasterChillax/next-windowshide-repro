// Start `next dev` from a parent that has no console, the way PM2 (windowsHide) or a GUI app does.
const { spawn } = require('child_process');
const path = require('path');
const nextBin = path.join(__dirname, 'node_modules', 'next', 'dist', 'bin', 'next');
const child = spawn(process.execPath, [nextBin, 'dev', '-p', '3977'], {
  cwd: __dirname, detached: true, windowsHide: true, stdio: ['ignore', require('fs').openSync(path.join(__dirname, 'dev.log'), 'w'), require('fs').openSync(path.join(__dirname, 'dev.log'), 'a')],
});
child.unref();
console.log('launched pid', child.pid);
