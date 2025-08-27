import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { HttpClientTransport } from "@modelcontextprotocol/sdk/client/http.js";
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js";

export type ServerDef = { type: "http" | "sse", url: string };

export async function connect(name: string, def: ServerDef): Promise<Client> {
  const client = new Client({ name: `replit-mcp-${name}`, version: "0.1.0" });
  if (def.type === "http") {
    await client.connect(new HttpClientTransport({ url: def.url }));
  } else {
    await client.connect(new SSEClientTransport(new URL(def.url)));
  }
  return client;
}