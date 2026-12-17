# Paran Regulatory Suite MCP (`paran-regulatory-mcp`)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![MCP Servers](https://img.shields.io/badge/MCP%20Servers-46%20Live%20Endpoints-0ea5e9)](https://cleardocket.paran.app/directory)
[![Federated Tools](https://img.shields.io/badge/Federated%20Tools-228%20U.S.%20Federal%20APIs-10b981)](./catalog.json)
[![Data Posture](https://img.shields.io/badge/Data-17%20U.S.C.%20%C2%A7%20105%20%7C%20Zero--PII-6366f1)](https://cleardocket.paran.app/directory)
[![Transport](https://img.shields.io/badge/Transport-Streamable%20HTTP%20%2B%20stdio-f59e0b)](#10-second-quickstart)

Unified Model Context Protocol (MCP) router & federated stdio bridge connecting AI agents (**Claude Code**, **Claude Desktop**, **Cursor**, **Windsurf**, and custom MCP clients) to **228 U.S. federal regulatory & healthcare intelligence tools** across **46 live Streamable HTTP MCP endpoints** — plus a companion catalog of **21 Zero-Upload browser-local DevSecOps & legal Vault tools** (**67 production tools total**).

- **Live Master Directory (All 67 Tools):** https://cleardocket.paran.app/directory
- **Machine-Readable Suite Catalog:** [`catalog.json`](./catalog.json)
- **Public-Domain Federal Records (`17 U.S.C. § 105`):** FDA, CMS Medicare, SEC EDGAR, USAspending, OFAC/BIS, NIH RePORTER, CISA KEV+EPSS, FDIC, Federal Register, NHTSA, EPA GHGRP, USDA FSIS, and OpenFEMA. Zero personal PII.

---

## Inspect & Test Online (Glama)

[![kaidos1111/paran-regulatory-mcp MCP server](https://glama.ai/mcp/servers/kaidos1111/paran-regulatory-mcp/badges/score.svg)](https://glama.ai/mcp/servers/kaidos1111/paran-regulatory-mcp)

Try **paran-regulatory-mcp** before installing locally on [Glama MCP Server Directory](https://glama.ai/mcp/servers/kaidos1111/paran-regulatory-mcp):

- Browse all **228 federated U.S. regulatory tools** and check the live server quality score.
- Test any endpoint interactively in your browser using [Glama MCP Inspector](https://glama.ai/mcp/inspector).

---

## 10-Second Quickstart

### Option 1: Claude Code CLI (Direct Streamable HTTP — Zero Install)

Add any individual server directly over HTTPS in one command, or explore all 46 endpoints at [cleardocket.paran.app/directory](https://cleardocket.paran.app/directory):

```bash
# FDA 510(k) devices, recalls & MAUDE safety events
claude mcp add --transport http cleardocket https://cleardocket.paran.app/mcp

# U.S. federal contracts & 12-month expiring recompetes
claude mcp add --transport http awarddocket https://awarddocket.paran.app/mcp

# OFAC corporate sanctions, BIS Entity List & export controls
claude mcp add --transport http tradedocket https://tradedocket.paran.app/mcp

# SEC EDGAR Form 8-K, Form 4 & 10-K/10-Q filings
claude mcp add --transport http filingdocket https://filingdocket.paran.app/mcp

# CMS Medicare hospital star ratings & safety benchmarks
claude mcp add --transport http caredocket https://caredocket.paran.app/mcp
```

### Option 2: Claude Desktop (`claude_desktop_config.json` — Federated 228-Tool Stdio Bridge)

Connect all **46 MCP servers (228 tools)** at once via the federated stdio router (Node `>= 18`):

```json
{
  "mcpServers": {
    "paran-regulatory": {
      "command": "npx",
      "args": ["-y", "github:kaidos1111/paran-regulatory-mcp"],
      "env": {
        "ASCDOCKET_API_KEY": "",
        "AWARDDOCKET_API_KEY": "",
        "BANKDOCKET_API_KEY": "",
        "CARBONDOCKET_API_KEY": "",
        "CAREDOCKET_API_KEY": "",
        "CLEARDOCKET_API_KEY": "",
        "CYBERDOCKET_API_KEY": "",
        "DISASTERDOCKET_API_KEY": "",
        "FILINGDOCKET_API_KEY": "",
        "FINEDOCKET_API_KEY": "",
        "FIREDOCKET_API_KEY": "",
        "FLEETDOCKET_API_KEY": "",
        "FLOODDOCKET_API_KEY": "",
        "FOODDOCKET_API_KEY": "",
        "GRANTDOCKET_API_KEY": "",
        "HOMEDOCKET_API_KEY": "",
        "HOSPICEDOCKET_API_KEY": "",
        "IMAGINGDOCKET_API_KEY": "",
        "INFECTDOCKET_API_KEY": "",
        "LTACDOCKET_API_KEY": "",
        "MATERNALDOCKET_API_KEY": "",
        "MEATDOCKET_API_KEY": "",
        "MITIGATEDOCKET_API_KEY": "",
        "OASDOCKET_API_KEY": "",
        "PENALTYDOCKET_API_KEY": "",
        "PRICEDOCKET_API_KEY": "",
        "PSYCHDOCKET_API_KEY": "",
        "QIPDOCKET_API_KEY": "",
        "READMITDOCKET_API_KEY": "",
        "REBUILDDOCKET_API_KEY": "",
        "REHABDOCKET_API_KEY": "",
        "RENALDOCKET_API_KEY": "",
        "REVISITDOCKET_API_KEY": "",
        "RULEDOCKET_API_KEY": "",
        "RXDOCKET_API_KEY": "",
        "SAFEDOCKET_API_KEY": "",
        "SAFETYDOCKET_API_KEY": "",
        "SEPSISDOCKET_API_KEY": "",
        "SNFDOCKET_API_KEY": "",
        "SNFVBPDOCKET_API_KEY": "",
        "SPENDDOCKET_API_KEY": "",
        "SURVEYDOCKET_API_KEY": "",
        "TRADEDOCKET_API_KEY": "",
        "TRIALDOCKET_API_KEY": "",
        "VALUEDOCKET_API_KEY": "",
        "VBPDOCKET_API_KEY": ""
      }
    }
  }
}
```

> Leave any API key empty (`""`) to run in **Free Discovery Mode** (zero signup required).

### Option 3: Cursor / Windsurf (`.cursor/mcp.json` / `mcp_config.json` — Streamable HTTP)

Connect directly to one or more remote Streamable HTTP endpoints, or run the federated bridge via `"command": "npx"`:

```json
{
  "mcpServers": {
    "cleardocket": {
      "url": "https://cleardocket.paran.app/mcp"
    },
    "awarddocket": {
      "url": "https://awarddocket.paran.app/mcp"
    },
    "tradedocket": {
      "url": "https://tradedocket.paran.app/mcp"
    },
    "filingdocket": {
      "url": "https://filingdocket.paran.app/mcp"
    },
    "caredocket": {
      "url": "https://caredocket.paran.app/mcp"
    }
  }
}
```

### Option 4: Direct JSON-RPC / `curl` Test

```bash
curl -sS https://cleardocket.paran.app/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

---

## Free Explorer vs Paid Tiers

Every Paran Regulatory API runs on public-domain U.S. government data with instant unauthenticated discovery. Self-serve billing is handled per workspace via Polar (`/pricing`):

| Tier | Access & Quotas | Target Workflow |
| --- | --- | --- |
| **Free Explorer ($0)** | Full web search, zero-upload browser screening, public RSS/JSON feeds, and up to **5 rows/call** via MCP (`tools/call`) with zero signup | Individual evaluation, agent prototyping, and quick compliance lookups |
| **Pro ($49–$99/mo)** | Higher API rate limits, **50+ rows/call**, full CSV exports, and recurring compliance watchlists/digests | Compliance analysts, RA/QA teams, and automated monitoring |
| **One-Time Data Pack ($99–$199)** | Instant snapshot download (structured JSON / CSV bulk archive) without an ongoing subscription | Financial modeling, due diligence, market sizing, and offline analytics |
| **Team & MCP ($149–$299/mo)** | Uncapped Team API key (`Bearer` token), **50 rows/call** over Streamable HTTP or federated stdio MCP, and bulk CSV + Data Pack access | Multi-seat engineering, AI agent pipelines, and enterprise GRC |

> Paid Vault tiers (`VaultAudit`, `VaultSAML`, `VaultTF`, etc.) start at **$19–$29/mo Pro**, **$59–$99 one-time Lifetime**, and **$79–$99/mo Team** with 100% browser-RAM execution (zero server file uploads).

---

## All 46 Live Streamable HTTP MCP Servers (228 Tools)

Every individual server is published on the Official MCP Registry (`registry.modelcontextprotocol.io`) under verified `app.paran.*` HTTPS domains and mirrored in [`catalog.json`](./catalog.json).

### FDA & Life Sciences Intelligence (5 Servers)

| Tool Prefix | App | Streamable HTTP MCP Endpoint | Coverage | Tools | Plans |
| --- | --- | --- | --- | --- | --- |
| `cleardocket_*` | [**ClearDocket**](https://cleardocket.paran.app) | `https://cleardocket.paran.app/mcp` | Search U.S. FDA 510(k) device clearances, Class I–III recalls, enforcement actions, and MAUDE adverse-event trends. | 4 | [Pricing](https://cleardocket.paran.app/pricing) (Free $0 · Pro $49/mo · $149 Pack · Team $149/mo) |
| `fooddocket_*` | [**FoodDocket**](https://fooddocket.paran.app) | `https://fooddocket.paran.app/mcp` | Search U.S. FDA food recalls, Class I Listeria/Salmonella/allergen hazards, and screen private food vendor & ingredient rosters locally. | 5 | [Pricing](https://fooddocket.paran.app/pricing) (Free $0 · Pro $59/mo · $129 Pack · Team $199/mo) |
| `meatdocket_*` | [**MeatDocket**](https://meatdocket.paran.app) | `https://meatdocket.paran.app/mcp` | Search U.S. USDA FSIS meat, poultry, and egg recalls, outbreak alerts, Listeria/Salmonella hazards, and screen suppliers locally. | 5 | [Pricing](https://meatdocket.paran.app/pricing) (Free $0 · Pro $59/mo · $129 Pack · Team $199/mo) |
| `rxdocket_*` | [**RxDocket**](https://rxdocket.paran.app) | `https://rxdocket.paran.app/mcp` | Track U.S. FDA drug shortages, pharma recalls, Drugs@FDA approvals, and FAERS safety signals. | 4 | [Pricing](https://rxdocket.paran.app/pricing) (Free $0 · Pro $49/mo · $149 Pack · Team $149/mo) |
| `trialdocket_*` | [**TrialDocket**](https://trialdocket.paran.app) | `https://trialdocket.paran.app/mcp` | Track NIH ClinicalTrials.gov Phase 2/3 catalysts, trial terminations, and sponsor pipelines. | 5 | [Pricing](https://trialdocket.paran.app/pricing) (Free $0 · Pro $79/mo · $199 Pack · Team $199/mo) |

### CMS Medicare Hospital & Post-Acute Care (26 Servers)

| Tool Prefix | App | Streamable HTTP MCP Endpoint | Coverage | Tools | Plans |
| --- | --- | --- | --- | --- | --- |
| `ascdocket_*` | [**ASCDocket**](https://ascdocket.paran.app) | `https://ascdocket.paran.app/mcp` | Search Medicare Ambulatory Surgical Centers by ASC-1..ASC-19 complication rates, wrong-site/burn/fall events, OAS CAHPS patient scores, and screen provider networks locally. | 5 | [Pricing](https://ascdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $249/mo) |
| `caredocket_*` | [**CareDocket**](https://caredocket.paran.app) | `https://caredocket.paran.app/mcp` | Compare U.S. hospital quality ratings, mortality, safety, and readmissions across 5,400+ CMS hospitals with a zero-upload browser screener. | 5 | [Pricing](https://caredocket.paran.app/pricing) (Free $0 · Pro $79/mo · $149 Pack · Team $249/mo) |
| `finedocket_*` | [**FineDocket**](https://finedocket.paran.app) | `https://finedocket.paran.app/mcp` | Search CMS Nursing Home Civil Money Penalties (CMP), fine totals, and Medicare payment denial histories across U.S. skilled nursing facilities. | 5 | [Pricing](https://finedocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `homedocket_*` | [**HomeDocket**](https://homedocket.paran.app) | `https://homedocket.paran.app/mcp` | Search CMS Home Health agencies by 5-star rating, PY2026 HHVBP payment adjustments, HHCAHPS survey scores, readmissions, and screen referral networks locally. | 5 | [Pricing](https://homedocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $249/mo) |
| `hospicedocket_*` | [**HospiceDocket**](https://hospicedocket.paran.app) | `https://hospicedocket.paran.app/mcp` | Search Medicare hospice providers by Hospice Care Index (HCI), early live discharge rates, nursing visit gaps, CAHPS caregiver ratings, and screen networks locally. | 5 | [Pricing](https://hospicedocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $249/mo) |
| `imagingdocket_*` | [**ImagingDocket**](https://imagingdocket.paran.app) | `https://imagingdocket.paran.app/mcp` | Search CMS Outpatient Imaging Efficiency hospitals for OP-10 Abdomen CT double-scan contrast utilization and OP-39 breast cancer screening recall rates. | 5 | [Pricing](https://imagingdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `infectdocket_*` | [**InfectDocket**](https://infectdocket.paran.app) | `https://infectdocket.paran.app/mcp` | Search CMS Hospital HAI Standardized Infection Ratios across CLABSI, CAUTI, SSI Colon, SSI Hysterectomy, MRSA, and C. diff for 4,700+ U.S. hospitals. | 5 | [Pricing](https://infectdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `ltacdocket_*` | [**LtacDocket**](https://ltacdocket.paran.app) | `https://ltacdocket.paran.app/mcp` | Track CMS Long-Term Care Hospital (LTCH/LTAC) CLABSI, CAUTI, C. diff SIRs, ventilator liberation, readmissions, MSPB, and zero-upload network screening. | 5 | [Pricing](https://ltacdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `maternaldocket_*` | [**MaternalDocket**](https://maternaldocket.paran.app) | `https://maternaldocket.paran.app/mcp` | Search CMS Maternal Health PC-02 Cesarean rates, PC-07a/b Severe Obstetric Complications, and SM-7 Maternal Morbidity participation across 4,400+ U.S. hospitals. | 5 | [Pricing](https://maternaldocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `oasdocket_*` | [**OasDocket**](https://oasdocket.paran.app) | `https://oasdocket.paran.app/mcp` | Search CMS OAS CAHPS hospital outpatient Top-Box 9-10 ratings, recommendation scores, and 5 linear mean scores. | 5 | [Pricing](https://oasdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `penaltydocket_*` | [**PenaltyDocket**](https://penaltydocket.paran.app) | `https://penaltydocket.paran.app/mcp` | Search Medicare HAC Reduction Program 1% payment penalties, PSI-90 scores, CLABSI/CAUTI/SSI/CDI/MRSA SIRs, and Total HAC Scores across 3,000+ U.S. hospitals. | 5 | [Pricing](https://penaltydocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `pricedocket_*` | [**PriceDocket**](https://pricedocket.paran.app) | `https://pricedocket.paran.app/mcp` | Analyze CMS Medicare Part D 2020–2024 drug spending, unit price inflation, IRA thresholds, and pharma manufacturers. | 5 | [Pricing](https://pricedocket.paran.app/pricing) (Free $0 · Pro $79/mo · $149 Pack · Team $249/mo) |
| `psychdocket_*` | [**PsychDocket**](https://psychdocket.paran.app) | `https://psychdocket.paran.app/mcp` | Search all Medicare Inpatient Psychiatric Facilities by HBIPS restraint/seclusion hours, 30-day readmissions, FAPH follow-up care, and medication continuity. | 5 | [Pricing](https://psychdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `qipdocket_*` | [**QipDocket**](https://qipdocket.paran.app) | `https://qipdocket.paran.app/mcp` | Search CMS ESRD QIP PY 2026 Total Performance Scores, payment reduction percentages, 13 measure scores, and dialysis chain benchmarks. | 5 | [Pricing](https://qipdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `readmitdocket_*` | [**ReadmitDocket**](https://readmitdocket.paran.app) | `https://readmitdocket.paran.app/mcp` | Search Medicare HRRP Excess Readmission Ratios across AMI, CABG, COPD, Heart Failure, Hip/Knee, and Pneumonia for 3,055 U.S. hospitals. | 5 | [Pricing](https://readmitdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `rehabdocket_*` | [**RehabDocket**](https://rehabdocket.paran.app) | `https://rehabdocket.paran.app/mcp` | Search all Medicare Inpatient Rehabilitation Facilities (IRFs) by Discharge to Community rate, readmissions, CAUTI/CDI SIRs, MSPB efficiency, and diagnosis case-mix. | 5 | [Pricing](https://rehabdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `renaldocket_*` | [**RenalDocket**](https://renaldocket.paran.app) | `https://renaldocket.paran.app/mcp` | Search CMS Dialysis Facility Compare 5-star ratings, mortality/readmission outliers, infection SIR, chain scorecards, and screen networks locally. | 5 | [Pricing](https://renaldocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $249/mo) |
| `revisitdocket_*` | [**RevisitDocket**](https://revisitdocket.paran.app) | `https://revisitdocket.paran.app/mcp` | Search CMS Unplanned Hospital Visits, EDAC return days, Hybrid HWR, outpatient colonoscopy/chemo/surgery revisits, and 30-day readmissions. | 5 | [Pricing](https://revisitdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `safetydocket_*` | [**SafetyDocket**](https://safetydocket.paran.app) | `https://safetydocket.paran.app/mcp` | Search CMS PSI-90 patient safety composite, ISCMR surgical mortality, hip/knee complications, and 30-day condition mortality across 4,700+ U.S. hospitals. | 5 | [Pricing](https://safetydocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `sepsisdocket_*` | [**SepsisDocket**](https://sepsisdocket.paran.app) | `https://sepsisdocket.paran.app/mcp` | Search CMS SEP-1 sepsis care compliance, 3-hour shock bundles, ED wait times (OP-18b), and Left Without Being Seen (OP-22) across 4,600+ U.S. hospitals. | 5 | [Pricing](https://sepsisdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `snfdocket_*` | [**SnfDocket**](https://snfdocket.paran.app) | `https://snfdocket.paran.app/mcp` | Search CMS Care Compare nursing home 5-star ratings, Special Focus & abuse flags, fines, staffing turnover, corporate chain rollups, and screen SNF networks locally. | 5 | [Pricing](https://snfdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $249/mo) |
| `snfvbpdocket_*` | [**SnfVbpDocket**](https://snfvbpdocket.paran.app) | `https://snfvbpdocket.paran.app/mcp` | Search CMS FY 2027 SNF VBP incentive payment multipliers, performance scores, and 8 expanded nursing home quality measures. | 5 | [Pricing](https://snfvbpdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `spenddocket_*` | [**SpendDocket**](https://spenddocket.paran.app) | `https://spenddocket.paran.app/mcp` | Analyze hospital episode spending ratios, prior-3d, index inpatient, and post-30d SNF, Home Health, readmission, and carrier costs across U.S. hospitals. | 5 | [Pricing](https://spenddocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `surveydocket_*` | [**SurveyDocket**](https://surveydocket.paran.app) | `https://surveydocket.paran.app/mcp` | Search CMS HCAHPS Summary Star Ratings, 11 patient experience domain stars, Top-Box 9-10 overall rating percentages, and hospital recommendation rates. | 5 | [Pricing](https://surveydocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `valuedocket_*` | [**ValueDocket**](https://valuedocket.paran.app) | `https://valuedocket.paran.app/mcp` | Compare hospital episode payments and clinical value of care for Heart Attack (AMI), Heart Failure, Pneumonia, and Hip/Knee Replacement across 4,700+ hospitals. | 5 | [Pricing](https://valuedocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `vbpdocket_*` | [**VbpDocket**](https://vbpdocket.paran.app) | `https://vbpdocket.paran.app/mcp` | Benchmark FY2026 CMS HVBP Total Performance Scores and Clinical Outcomes, Person Engagement, Safety, and Efficiency domain scores across U.S. hospitals. | 5 | [Pricing](https://vbpdocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |

### GovCon, SEC, Finance & Sanctions (6 Servers)

| Tool Prefix | App | Streamable HTTP MCP Endpoint | Coverage | Tools | Plans |
| --- | --- | --- | --- | --- | --- |
| `awarddocket_*` | [**AwardDocket**](https://awarddocket.paran.app) | `https://awarddocket.paran.app/mcp` | Search USAspending.gov federal contracts, 12-month expiring recompete opportunities, and prime contractor rankings. | 5 | [Pricing](https://awarddocket.paran.app/pricing) (Free $0 · Pro $99/mo · $199 Pack · Team $299/mo) |
| `bankdocket_*` | [**BankDocket**](https://bankdocket.paran.app) | `https://bankdocket.paran.app/mcp` | Search FDIC Call Report capital ratios, compare U.S. banks side-by-side, inspect Failed Bank List records, and screen treasury counterparty cash concentrations locally. | 5 | [Pricing](https://bankdocket.paran.app/pricing) (Free $0 · Pro $79/mo · $149 Pack · Team $249/mo) |
| `filingdocket_*` | [**FilingDocket**](https://filingdocket.paran.app) | `https://filingdocket.paran.app/mcp` | Search U.S. SEC EDGAR Form 8-K material events, Form 4 insider trades, 10-K/10-Q, and 13F institutional disclosures. | 5 | [Pricing](https://filingdocket.paran.app/pricing) (Free $0 · Pro $49/mo · $99 Pack · Team $149/mo) |
| `grantdocket_*` | [**GrantDocket**](https://grantdocket.paran.app) | `https://grantdocket.paran.app/mcp` | Search NIH RePORTER FY2025–FY2026 SBIR/STTR and R01 biotech research grants (zero personal PII). | 5 | [Pricing](https://grantdocket.paran.app/pricing) (Free $0 · Pro $99/mo · $199 Pack · Team $299/mo) |
| `ruledocket_*` | [**RuleDocket**](https://ruledocket.paran.app) | `https://ruledocket.paran.app/mcp` | Search U.S. Federal Register Final Rules, Proposed Rules, public comment closing dates, and CFR obligations with a browser-local zero-upload matcher. | 5 | [Pricing](https://ruledocket.paran.app/pricing) (Free $0 · Pro $59/mo · $129 Pack · Team $199/mo) |
| `tradedocket_*` | [**TradeDocket**](https://tradedocket.paran.app) | `https://tradedocket.paran.app/mcp` | Screen counterparties against U.S. BIS Entity List, OFAC Corporate SDN, ITAR Debarred, and Federal Register export control notices — zero-upload batch screening, Data Packs, and MCP server. | 5 | [Pricing](https://tradedocket.paran.app/pricing) (Free $0 · Pro $49/mo · $149 Pack · Team $199/mo) |

### Safety, Cyber, FEMA & Climate (9 Servers)

| Tool Prefix | App | Streamable HTTP MCP Endpoint | Coverage | Tools | Plans |
| --- | --- | --- | --- | --- | --- |
| `carbondocket_*` | [**CarbonDocket**](https://carbondocket.paran.app) | `https://carbondocket.paran.app/mcp` | Search U.S. EPA GHGRP facility Scope 1 CO2e, methane intensity, parent corporate emissions rollups, and screen Scope 3 suppliers locally. | 5 | [Pricing](https://carbondocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $249/mo) |
| `cyberdocket_*` | [**CyberDocket**](https://cyberdocket.paran.app) | `https://cyberdocket.paran.app/mcp` | Search all CISA Known Exploited Vulnerabilities enriched with FIRST.org EPSS probabilities and screen vendor stacks locally in your browser. | 5 | [Pricing](https://cyberdocket.paran.app/pricing) (Free $0 · Pro $49/mo · $99 Pack · Team $199/mo) |
| `disasterdocket_*` | [**DisasterDocket**](https://disasterdocket.paran.app) | `https://disasterdocket.paran.app/mcp` | Search U.S. FEMA disaster declarations, Public Assistance & IHP obligated dollars, state risk scorecards, and screen properties locally. | 5 | [Pricing](https://disasterdocket.paran.app/pricing) (Free $0 · Pro $59/mo · $129 Pack · Team $199/mo) |
| `firedocket_*` | [**FireDocket**](https://firedocket.paran.app) | `https://firedocket.paran.app/mcp` | Track FY2022–FY2025 FEMA AFG, SAFER, FP&S, and preparedness grant awards, funded municipal agencies, state benchmarks, and zero-upload vendor screening. | 5 | [Pricing](https://firedocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `fleetdocket_*` | [**FleetDocket**](https://fleetdocket.paran.app) | `https://fleetdocket.paran.app/mcp` | Search U.S. NHTSA safety recalls, Do-Not-Drive and Park-Outside fire warnings, affected OEM units, and screen fleet rosters locally. | 5 | [Pricing](https://fleetdocket.paran.app/pricing) (Free $0 · Pro $59/mo · $129 Pack · Team $199/mo) |
| `flooddocket_*` | [**FloodDocket**](https://flooddocket.paran.app) | `https://flooddocket.paran.app/mcp` | Check FEMA NFIP Community Status Book sanctions, non-participating jurisdictions, CRS flood insurance discounts, and HMGP mitigation grants. | 5 | [Pricing](https://flooddocket.paran.app/pricing) (Free $0 · Pro $59/mo · $129 Pack · Team $199/mo) |
| `mitigatedocket_*` | [**MitigateDocket**](https://mitigatedocket.paran.app) | `https://mitigatedocket.paran.app/mcp` | Track all 37,000+ OpenFEMA Hazard Mitigation Plan statuses, expired jurisdictions ineligible for BRIC/HMGP grants, and upcoming 18-month RFP windows. | 5 | [Pricing](https://mitigatedocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `rebuilddocket_*` | [**RebuildDocket**](https://rebuilddocket.paran.app) | `https://rebuilddocket.paran.app/mcp` | Track FEMA Public Assistance obligated USD, municipal/utility/school disaster rebuild pipelines, disasters, and zero-upload customer territory screening. | 5 | [Pricing](https://rebuilddocket.paran.app/pricing) (Free $0 · Pro $69/mo · $149 Pack · Team $149/mo) |
| `safedocket_*` | [**SafeDocket**](https://safedocket.paran.app) | `https://safedocket.paran.app/mcp` | Monitor U.S. CPSC SaferProducts & openFDA Class I product and food recalls with zero-upload SKU screening. | 5 | [Pricing](https://safedocket.paran.app/pricing) (Free $0 · Pro $49/mo · $99 Pack · Team $149/mo) |

---

## 21 Zero-Upload Browser-Local DevSecOps & Legal Vaults

Every `Vault*` application executes 100% locally inside browser RAM (strict CSP `connect-src 'self'`, `X-Frame-Options: DENY`, zero customer payload transmission to backend storage):

| App | Live URL | Capabilities | Plans |
| --- | --- | --- | --- |
| [**VaultAudit**](https://vaultaudit.paran.app) | `https://vaultaudit.paran.app` | Reconcile HR termination rosters vs system user exports into 3-sheet Excel (.xlsx) SOC2 audit workbooks, diff IAM policies, and sign SHA-256 evidence packets locally in browser RAM. | [Pricing](https://vaultaudit.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $99/mo) |
| [**VaultCSP**](https://vaultcsp.paran.app) | `https://vaultcsp.paran.app` | Audit Content-Security-Policy, JSONP CDN script bypasses, unsafe-inline/eval, HSTS, COOP/COEP, CORS wildcard credentials, and cookie flags 100% locally in browser RAM. | [Pricing](https://vaultcsp.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $79/mo) |
| [**VaultDiff**](https://vaultdiff.paran.app) | `https://vaultdiff.paran.app` | Compare Word .docx contracts, redline legal changes, scan 16 B2B risk clauses, and package SHA-256 evidence ZIPs 100% offline in browser RAM. | [Pricing](https://vaultdiff.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $99/mo) |
| [**VaultDNS**](https://vaultdns.paran.app) | `https://vaultdns.paran.app` | Audit BIND/Cloudflare/Route53 DNS zones, SPF lookup limits, DKIM/DMARC/MTA-STS policies, CAA, DNSSEC & subdomain takeover risks across 32 rules in browser RAM. | [Pricing](https://vaultdns.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $79/mo) |
| [**VaultDocker**](https://vaultdocker.paran.app) | `https://vaultdocker.paran.app` | Audit Dockerfiles and Docker Compose YAML locally in browser RAM against 32 CIS Docker Benchmark, OWASP Container, and SLSA checks. | [Pricing](https://vaultdocker.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $99/mo) |
| [**VaultGHA**](https://vaultgha.paran.app) | `https://vaultgha.paran.app` | Audit GitHub Actions workflows (.yml) locally in browser RAM against 32 OWASP CI/CD Top 10, CIS GitHub Benchmark, and SLSA checks. | [Pricing](https://vaultgha.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $99/mo) |
| [**VaultGraphQL**](https://vaultgraphql.paran.app) | `https://vaultgraphql.paran.app` | Audit GraphQL schemas, executable operations, and Apollo Federation subgraphs for missing depth limits, @auth gaps, BOLA Int IDs, SSRF, and mass assignment locally in browser RAM. | [Pricing](https://vaultgraphql.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $79/mo) |
| [**VaultHelm**](https://vaulthelm.paran.app) | `https://vaulthelm.paran.app` | Audit Helm Chart values.yaml, Chart.yaml, rendered templates, RBAC ClusterRoles, Pod Security Standards, and image digests locally in browser RAM against 32 CIS & NSA/CISA rules. | [Pricing](https://vaulthelm.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $79/mo) |
| [**VaultIAM**](https://vaultiam.paran.app) | `https://vaultiam.paran.app` | Audit AWS IAM/SCP, GCP IAM, Azure RBAC, and Kubernetes RBAC locally against CIS, SOC 2 CC6.1, ISO 27001 A.5.15, and MITRE ATT&CK Cloud. | [Pricing](https://vaultiam.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $99/mo) |
| [**VaultJWT**](https://vaultjwt.paran.app) | `https://vaultjwt.paran.app` | Decode and audit JWTs (alg:none, jku/jwk injection, kid traversal, claim leaks), JWKS private key leaks, and OIDC Discovery metadata 100% locally in browser RAM. | [Pricing](https://vaultjwt.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $79/mo) |
| [**VaultKube**](https://vaultkube.paran.app) | `https://vaultkube.paran.app` | Audit Kubernetes Deployments, Pods, DaemonSets, Ingress, RBAC & Dockerfiles locally against 32 CIS K8s Benchmark, Pod Security Standards, SOC 2, and MITRE ATT&CK rules. | [Pricing](https://vaultkube.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $99/mo) |
| [**VaultNGINX**](https://vaultnginx.paran.app) | `https://vaultnginx.paran.app` | Audit nginx.conf and Kubernetes Ingress configs locally in browser RAM against 32 CIS NGINX, OWASP, TLS, and SSRF checks. | [Pricing](https://vaultnginx.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $79/mo) |
| [**VaultOpenAPI**](https://vaultopenapi.paran.app) | `https://vaultopenapi.paran.app` | Audit OpenAPI 3.0/3.1 and Swagger specs for OWASP API Security Top 10 (BOLA, Broken Auth, Mass Assignment, SSRF, Missing Rate Limits) locally in browser RAM. | [Pricing](https://vaultopenapi.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $79/mo) |
| [**VaultRedact**](https://vaultredact.paran.app) | `https://vaultredact.paran.app` | Redact HIPAA, PCI-DSS, GDPR PII & secrets, compare .docx legal contracts side-by-side, and burn sensitive document images 100% locally in your browser with SHA-256 audit certificates. | [Pricing](https://vaultredact.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $99/mo) |
| [**VaultSAML**](https://vaultsaml.paran.app) | `https://vaultsaml.paran.app` | Audit SAML 2.0 XML metadata, assertions, and Base64 SAMLResponse tokens for XSW, CVE-2017-11427, XXE, SHA-1, replay, and http:// ACS risks across 32 rules in browser RAM. | [Pricing](https://vaultsaml.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $79/mo) |
| [**VaultSBOM**](https://vaultsbom.paran.app) | `https://vaultsbom.paran.app` | Validate CycloneDX, SPDX, npm package-lock.json, requirements.txt, and go.mod manifests locally against NTIA EO 14028 & FDA 524B. | [Pricing](https://vaultsbom.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $99/mo) |
| [**VaultSheet**](https://vaultsheet.paran.app) | `https://vaultsheet.paran.app` | Convert bank statement PDFs, OFX/QFX & CSVs into clean Excel (.xlsx), QuickBooks CSV, and Xero CSV 100% locally in your browser with zero file uploads. | [Pricing](https://vaultsheet.paran.app/pricing) (Free $0 · Pro $19/mo · Lifetime $59 · Team $79/mo) |
| [**VaultSQL**](https://vaultsql.paran.app) | `https://vaultsql.paran.app` | Audit SQL migrations, Postgres Row-Level Security (RLS), RBAC grants, table locks, and unencrypted PII columns locally in browser RAM against 32 rules. | [Pricing](https://vaultsql.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $79/mo) |
| [**VaultSSH**](https://vaultssh.paran.app) | `https://vaultssh.paran.app` | Audit OpenSSH sshd_config, client ssh_config, and authorized_keys against 32 CIS & cryptographic hardening rules 100% locally in browser RAM. | [Pricing](https://vaultssh.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $79/mo) |
| [**VaultTF**](https://vaulttf.paran.app) | `https://vaulttf.paran.app` | Audit Terraform HCL (.tf) and Plan JSON (tfplan.json) locally in browser RAM against 32 CIS AWS/Azure/GCP, SOC 2, PCI-DSS, HIPAA, and FinOps checks. | [Pricing](https://vaulttf.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $99/mo) |
| [**VaultTLS**](https://vaulttls.paran.app) | `https://vaulttls.paran.app` | Audit NGINX/Apache TLS configs, cipher suites, mTLS verification flags, and X.509 PEM certificates against 32 security rules 100% locally in browser RAM. | [Pricing](https://vaulttls.paran.app/pricing) (Free $0 · Pro $29/mo · Lifetime $79 · Team $79/mo) |

---

## CLI Usage & Transport Security

```bash
# List all 228 federated tools
npx -y github:kaidos1111/paran-regulatory-mcp --list-tools

# Screen a corporate counterparty against OFAC / BIS Entity List
npx -y github:kaidos1111/paran-regulatory-mcp --tool tradedocket_screen_counterparty --args '{"name":"Huawei","limit":5}'

# List active NIH SBIR/STTR biotech grants
npx -y github:kaidos1111/paran-regulatory-mcp --tool grantdocket_list_sbir_sttr_awards --args '{"limit":5}'

# Query expiring U.S. federal contract recompetes (90-day window)
npx -y github:kaidos1111/paran-regulatory-mcp --tool awarddocket_list_expiring_recompetes --args '{"window":"expiring_90d","limit":5}'
```

- **HTTPS-Only Key Transport:** `paran-regulatory-mcp` refuses to transmit any API key over non-HTTPS endpoints (except loopback `127.0.0.1` / `localhost` during local development).
- **Zero External Dependencies:** Pure Node.js (`>= 18`) ESM with zero `npm` runtime supply-chain dependencies.
- **License:** MIT ([LICENSE](./LICENSE))
