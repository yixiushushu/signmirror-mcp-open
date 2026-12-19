#!/usr/bin/env node
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createSignMirrorServer } from "./server.js";

serveStdio(() => createSignMirrorServer(), { onerror: (err) => { console.error("signmirror-mcp error:", err); } });
