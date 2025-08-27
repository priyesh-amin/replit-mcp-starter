# Replit MCP Starter (Exa, Ref, Semgrep, Playwright, Pieces)

A Replit-friendly starter that connects a Node.js MCP client to five servers:

- **ExaSearch** (remote, Streamable HTTP)
- **Ref** (remote, Streamable HTTP)
- **Semgrep** (remote, Streamable HTTP)
- **Playwright** (local, SSE)
- **Pieces** (optional, SSE via your tunnel to PiecesOS)

## 1) Create the Repl
- New Repl → **Node.js (Nix)**.
- Upload all files from this repo (or unzip the provided archive).
- In **Secrets**, add: `EXA_API_KEY`, `REF_API_KEY` (and optionally `PIECES_SSE_URL`).

## 2) Install deps
```bash
npm i
```

## 3a) Run (remote servers only)
```bash
npm run dev
```
This connects to Exa, Ref, Semgrep and prints their tools. Playwright & Pieces are skipped unless available.

## 3b) Run with Playwright MCP
```bash
npm run dev:with-playwright
```
This will start the Playwright MCP server (headless, port 8765) and the demo client together.

If the browser is missing, the server will prompt to install. If needed, open the Replit Shell and run:
```bash
npx playwright install chromium
```

## Notes
- **Semgrep** remote: `https://mcp.semgrep.ai/mcp` (no token needed for basic scanning).
- **Pieces** requires PiecesOS running on your machine; to use it from Replit, expose it via a secure tunnel and set `PIECES_SSE_URL`.
- Edit `src/index.ts` to call specific tools (we default to listing tools).

## File map
- `src/index.ts` — connects to servers + prints tool lists
- `src/mcpClient.ts` — thin transport wrapper
- `mcp.config.json` — which servers to connect to
- `.env.example` — required secrets
- `package.json` — scripts for local dev and Playwright MCP
- `replit.nix`, `.replit` — Replit config