# Paran Regulatory Suite MCP (`paran-regulatory-mcp`)

Unified Model Context Protocol (MCP) stdio bridge federating **28 U.S. federal regulatory and procurement tools** across **6 authoritative public-domain intelligence APIs**:

| Prefix | Platform | Official Source | Tools |
| --- | --- | --- | --- |
| `cleardocket_*` | [**ClearDocket**](https://cleardocket.paran.app) | U.S. FDA 510(k) Clearances, Class I–III Recalls & MAUDE Trends | 4 |
| `rxdocket_*` | [**RxDocket**](https://rxdocket.paran.app) | U.S. FDA Drug Shortages, Pharma Recalls, Drugs@FDA & FAERS | 4 |
| `trialdocket_*` | [**TrialDocket**](https://trialdocket.paran.app) | NIH / NLM ClinicalTrials.gov Phase 2/3 Catalysts & Terminations | 5 |
| `safedocket_*` | [**SafeDocket**](https://safedocket.paran.app) | CPSC SaferProducts & FDA Class I Food Recalls | 5 |
| `filingdocket_*` | [**FilingDocket**](https://filingdocket.paran.app) | SEC EDGAR Form 8-K, Form 4, 10-K/10-Q & 13F-HR Filings | 5 |
| `awarddocket_*` | [**AwardDocket**](https://awarddocket.paran.app) | U.S. Treasury USAspending.gov Federal Contracts & Recompetes | 5 |

---

## Quickstart (Claude Desktop / Cursor / VS Code / Stdio MCP Clients, Node >= 18)

Add this configuration to `claude_desktop_config.json` or `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "paran-regulatory": {
      "command": "npx",
      "args": ["-y", "github:kaidos1111/paran-regulatory-mcp"],
      "env": {
        "CLEARDOCKET_API_KEY": "",
        "RXDOCKET_API_KEY": "",
        "TRIALDOCKET_API_KEY": "",
        "SAFEDOCKET_API_KEY": "",
        "FILINGDOCKET_API_KEY": "",
        "AWARDDOCKET_API_KEY": ""
      }
    }
  }
}
```

- **Free Discovery Mode ($0, zero signup):** Leave any API key blank to query all 28 tools (discovery-capped up to 5 rows/call).
- **Team Uncapped Mode:** Provide a Team API key for up to **50 rows per call** plus full CSV exports and 1-click JSON Data Packs.
- **Transport Security:** `paran-regulatory-mcp` refuses to transmit any API key over non-HTTPS endpoints (except loopback `127.0.0.1` / `localhost` during local testing).

---

## CLI Usage

```bash
# List all 28 federated tools
npx -y github:kaidos1111/paran-regulatory-mcp --list-tools

# Query expiring U.S. federal contract recompetes (90-day window)
npx -y github:kaidos1111/paran-regulatory-mcp --tool awarddocket_list_expiring_recompetes --args '{"window":"expiring_90d","limit":5}'

# Search FDA medical device 510(k) clearances
npx -y github:kaidos1111/paran-regulatory-mcp --tool cleardocket_search_510k --args '{"q":"glucose","limit":5}'

# Search recent SEC Form 8-K filings
npx -y github:kaidos1111/paran-regulatory-mcp --tool filingdocket_list_recent_8k_events --args '{"item":"5.02","limit":5}'
```
