#!/usr/bin/env node
// Paran Regulatory Suite Federated MCP Stdio Server & CLI

import readline from 'node:readline';
import {
  handleFederatedJsonRpc,
  listFederatedTools,
  SERVERS
} from '../src/router.mjs';

function parseCliArgs(argv) {
  const opts = {
    help: false,
    listTools: false,
    tool: '',
    argsJson: '{}'
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--list-tools') {
      opts.listTools = true;
    } else if (arg === '--tool' && argv[i + 1]) {
      opts.tool = argv[++i];
    } else if (arg === '--args' && argv[i + 1]) {
      opts.argsJson = argv[++i];
    }
  }
  return opts;
}

function printHelp() {
  process.stdout.write(
    [
      'paran-regulatory-mcp — Unified U.S. Federal Regulatory, Sanctions, Grants, NHTSA & Medicare MCP Server (68 Tools)',
      '',
      'Usage:',
      '  paran-regulatory-mcp                              Start MCP JSON-RPC 2.0 stdio server',
      '  paran-regulatory-mcp --list-tools                 List federated tools across all 14 servers',
      '  paran-regulatory-mcp --tool <name> --args <json>  Run a prefixed tool (e.g. awarddocket_list_expiring_recompetes)',
      '',
      'Optional Team API Keys (unauthenticated free discovery mode works with $0 setup):',
      ...SERVERS.map((s) => `  ${s.envKey.padEnd(20)} ${s.label} (${s.endpointUrl})`),
      ''
    ].join('\n')
  );
}

async function runStdioBridge() {
  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity
  });

  for await (const rawLine of rl) {
    const line = rawLine.trim();
    if (!line) continue;

    let response;
    try {
      const msg = JSON.parse(line);
      response = await handleFederatedJsonRpc(msg, { env: process.env });
    } catch {
      response = {
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error' }
      };
    }

    if (response !== null) {
      process.stdout.write(`${JSON.stringify(response)}\n`);
    }
  }
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));

  if (opts.help) {
    printHelp();
    return;
  }

  if (opts.listTools) {
    const { tools, errors } = await listFederatedTools({ env: process.env });
    process.stdout.write(`${JSON.stringify({ totalTools: tools.length, errors, tools }, null, 2)}\n`);
    if (tools.length === 0 && errors.length > 0) process.exitCode = 1;
    return;
  }

  if (opts.tool) {
    let parsedArgs;
    try {
      parsedArgs = JSON.parse(opts.argsJson);
    } catch {
      throw new Error('Invalid JSON supplied to --args');
    }
    const res = await handleFederatedJsonRpc(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call',
        params: { name: opts.tool, arguments: parsedArgs }
      },
      { env: process.env }
    );
    if (res?.error) {
      throw new Error(res.error.message || 'MCP tool call failed');
    }
    process.stdout.write(`${JSON.stringify(res.result ?? res, null, 2)}\n`);
    return;
  }

  await runStdioBridge();
}

main().catch((err) => {
  process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});
