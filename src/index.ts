import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import { connect } from "./mcpClient.js";

dotenv.config();

type ServersCfg = Record<string, { type: "http" | "sse"; url: string }>;

const cfgPath = path.resolve("mcp.config.json");
const cfg: { servers: ServersCfg } = JSON.parse(fs.readFileSync(cfgPath, "utf-8"));

function urlFor(name: string, raw: string): string {
  if (raw.startsWith("env:")) {
    const key = raw.slice(4);
    const val = process.env[key];
    if (!val) throw new Error(`Missing env ${key} for ${name}`);
    return val;
  }
  if (raw === "auto:exa") {
    const key = process.env.EXA_API_KEY || process.env.EXA_KEY;
    const direct = process.env.EXA_MCP_URL;
    if (direct) return direct;
    if (!key) throw new Error("Set EXA_API_KEY or EXA_MCP_URL");
    return `https://mcp.exa.ai/mcp?exaApiKey=${encodeURIComponent(key)}`;
  }
  if (raw === "auto:ref") {
    const key = process.env.REF_API_KEY || process.env.REFT_API_KEY;
    const direct = process.env.REF_MCP_URL;
    if (direct) return direct;
    if (!key) throw new Error("Set REF_API_KEY or REF_MCP_URL");
    return `https://api.ref.tools/mcp?apiKey=${encodeURIComponent(key)}`;
  }
  return raw;
}

async function main() {
  const entries = Object.entries(cfg.servers);
  const clients: Record<string, any> = {};
  for (const [name, def] of entries) {
    try {
      const url = urlFor(name, def.url);
      const client = await connect(name, { type: def.type, url });
      clients[name] = client;
      console.log(`✔ Connected to ${name} at ${url}`);
    } catch (e: any) {
      console.warn(`✖ Skipped ${name}: ${e.message}`);
    }
  }

  // Quick smoke test: list tools from each connected server
  for (const [name, client] of Object.entries(clients)) {
    try {
      const tools = await client.listTools();
      console.log(`\n== ${name.toUpperCase()} tools (${tools.tools.length}) ==`);
      for (const t of tools.tools.slice(0, 8)) {
        console.log(`- ${t.name} :: ${t.description ?? ""}`.trim());
      }
      if (tools.tools.length > 8) console.log(`... +${tools.tools.length - 8} more`);
    } catch (e: any) {
      console.warn(`(could not list tools for ${name}): ${e.message}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});