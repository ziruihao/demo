import express, { Request, Response } from 'express';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { createMCPServer } from './mcpServer.js';
import { randomUUID } from 'crypto';

// Store active transports per session
const sessions = new Map<string, StreamableHTTPServerTransport>();

export function createMCPRouter(): express.Router {
  const router = express.Router();

  const mcpServer = createMCPServer();

  router.post('/mcp', express.json(), async (req: Request, res: Response) => {
    try {
      // Get or create session ID from header
      let sessionId = req.headers['mcp-session-id'] as string;
      
      if (!sessionId) {
        // Generate new session ID
        sessionId = randomUUID();
      }

      // Get or create transport for this session
      let transport = sessions.get(sessionId);
      
      if (!transport) {
        // Create new transport for this session
        transport = new StreamableHTTPServerTransport({
          sessionIdGenerator: () => sessionId,
        });
        
        // Connect server to transport
        mcpServer.connect(transport);
        
        // Store session
        sessions.set(sessionId, transport);
      }

      // Set session ID in response header
      res.setHeader('Mcp-Session-Id', sessionId);

      // Handle the request
      await transport.handleRequest(req, res, req.body);
    } catch (error: any) {
      console.error('[MCP Server] Error:', error);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Internal server error' });
      }
    }
  });

  // Health check endpoint
  router.get('/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      server: 'Demo MCP Server',
      version: '1.0.0',
      mcpEndpoint: '/api/mcp',
      sessionManagement: 'server-generated',
      activeSessions: sessions.size,
    });
  });

  return router;
}
