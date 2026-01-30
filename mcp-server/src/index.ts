import express from "express";
import { createMCPRouter } from "./mcpRouter.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api", createMCPRouter());

app.get("/", (req, res) => {
  res.json({
    message: "Demo MCP Server",
    endpoints: {
      health: "/api/health",
      mcp: "/api/mcp",
    },
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`MCP endpoint: http://localhost:${PORT}/api/mcp`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
