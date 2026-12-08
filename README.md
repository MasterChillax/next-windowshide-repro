# next dev opens a console window on Windows when started without a console

Minimal reproduction for Windows only.

## Steps

```sh
pnpm install
node launch-hidden.js
```

`launch-hidden.js` starts `next dev -p 3977` from a parent that has no console
(`detached: true, windowsHide: true`), the same situation as running under a
process manager such as PM2 or from a GUI app. Output goes to `dev.log`.

## Observed (Windows 11, Node 24.18.0, next 16.6.0-canary.6)

- A new console window titled `next-server (v16.6.0-canary.6)` appears.
- The server itself works (port 3977 listening, HTTP 200).

## Expected

No console window, as with `next start`-style single-process usage.

## Cause

The dev server worker is created with `fork(startServerPath, { ... })` in
`packages/next/src/cli/next-dev.ts` without `windowsHide: true`. Adding it
removes the window; the server still answers HTTP 200.

To stop the server: `taskkill /PID <pid printed by launch-hidden.js> /T /F`.
