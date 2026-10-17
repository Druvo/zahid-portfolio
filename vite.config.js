// port pinned off Windows' default 5173 (falls inside a Hyper-V/WSL dynamic port-exclusion range
// on this machine, causing EACCES) - local dev tooling only, doesn't affect the production build.
export default { base: './', server: { port: 4300 } };
