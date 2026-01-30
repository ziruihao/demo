import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function createMCPServer(): McpServer {
  const server = new McpServer({
    name: "Demo MCP Server",
    version: "1.0.0",
  });

  server.registerTool(
    "echo",
    {
      title: "Echo Tool",
      description: "Echoes back the input text",
      inputSchema: z.object({
        message: z.string().describe("Message to echo"),
      }),
    },
    async ({ message }) => {
      return {
        content: [{ type: "text", text: `Echo: ${message}` }],
      };
    }
  );

  server.registerTool(
    "add_numbers",
    {
      title: "Add Numbers",
      description: "Adds two numbers together",
      inputSchema: z.object({
        a: z.number().describe("First number"),
        b: z.number().describe("Second number"),
      }),
    },
    async ({ a, b }) => {
      const result = a + b;
      return {
        content: [{ type: "text", text: `${a} + ${b} = ${result}` }],
      };
    }
  );

  server.registerTool(
    "get_time",
    {
      title: "Get Current Time",
      description: "Returns the current date and time",
      inputSchema: z.object({}),
    },
    async () => {
      const now = new Date().toISOString();
      return {
        content: [{ type: "text", text: `Current time: ${now}` }],
      };
    }
  );

  server.registerTool(
    "greet",
    {
      title: "Greet User",
      description: "Greets a user by name",
      inputSchema: z.object({
        name: z.string().describe("User name"),
        formal: z.boolean().optional().describe("Use formal greeting"),
      }),
    },
    async ({ name, formal = false }) => {
      const greeting = formal ? `Good day, ${name}!` : `Hey ${name}!`;
      return {
        content: [{ type: "text", text: greeting }],
      };
    }
  );

  server.registerTool(
    "random_number",
    {
      title: "Random Number",
      description: "Generates a random number between min and max",
      inputSchema: z.object({
        min: z.number().optional().describe("Minimum value (default 0)"),
        max: z.number().optional().describe("Maximum value (default 100)"),
      }),
    },
    async ({ min = 0, max = 100 }) => {
      const random = Math.floor(Math.random() * (max - min + 1)) + min;
      return {
        content: [{ type: "text", text: `Random number between ${min} and ${max}: ${random}` }],
      };
    }
  );

  return server;
}
