import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

// 싱글톤 MCP Client
let client: Client | null = null;

export async function getMcpClient() {
  if (client) return client;

  client = new Client(
    {
      name: "discogs-backend",
      version: "1.0.0",
    },
    {
      capabilities: {},          // 특별한 capability 없으면 비워도 됨
    }
  );

  const transport = new StreamableHTTPClientTransport(
    new URL("http://localhost:8080/mcp") // 너 MCP 서버 HTTP endpoint
  );

  await client.connect(transport);

  console.log("[MCP] Connected to MCP server");
  return client;
}