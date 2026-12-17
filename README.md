# Paran Regulatory Suite MCP (`paran-regulatory-mcp`)

Unified Model Context Protocol (MCP) stdio bridge federating **228 U.S. federal intelligence tools** across **46 authoritative public-domain intelligence APIs**:

| Prefix | Platform | Official Source | Tools |
| --- | --- | --- | --- |
| `cleardocket_*` | [**ClearDocket**](https://cleardocket.paran.app) | U.S. FDA 510(k) Clearances, Class I–III Recalls & MAUDE Trends | 4 |
| `rxdocket_*` | [**RxDocket**](https://rxdocket.paran.app) | U.S. FDA Drug Shortages, Pharma Recalls, Drugs@FDA & FAERS | 4 |
| `trialdocket_*` | [**TrialDocket**](https://trialdocket.paran.app) | NIH / NLM ClinicalTrials.gov Phase 2/3 Catalysts & Terminations | 5 |
| `safedocket_*` | [**SafeDocket**](https://safedocket.paran.app) | CPSC SaferProducts & FDA Class I Food Recalls | 5 |
| `filingdocket_*` | [**FilingDocket**](https://filingdocket.paran.app) | SEC EDGAR Form 8-K, Form 4, 10-K/10-Q & 13F-HR Filings | 5 |
| `awarddocket_*` | [**AwardDocket**](https://awarddocket.paran.app) | U.S. Treasury USAspending.gov Federal Contracts & Recompetes | 5 |
| `tradedocket_*` | [**TradeDocket**](https://tradedocket.paran.app) | U.S. ITA CSL (OFAC Corporate SDN, BIS Entity List, ITAR) & Notices | 5 |
| `grantdocket_*` | [**GrantDocket**](https://grantdocket.paran.app) | U.S. NIH RePORTER FY2025–FY2026 SBIR/STTR & R01 Research Grants | 5 |
| `cyberdocket_*` | [**CyberDocket**](https://cyberdocket.paran.app) | U.S. CISA Known Exploited Vulnerabilities (KEV) + FIRST.org EPSS | 5 |
| `bankdocket_*` | [**BankDocket**](https://bankdocket.paran.app) | U.S. FDIC Call Report Top 3,000 Banks & Failed Bank List | 5 |
| `ruledocket_*` | [**RuleDocket**](https://ruledocket.paran.app) | U.S. Federal Register Rules, Open Comments & CFR Tracker | 5 |
| `caredocket_*` | [**CareDocket**](https://caredocket.paran.app) | U.S. CMS Medicare Hospital Quality Stars & Mortality Benchmarks | 5 |
| `fleetdocket_*` | [**FleetDocket**](https://fleetdocket.paran.app) | U.S. DOT / NHTSA Vehicle Safety Recalls, Do-Not-Drive & Fire Risks | 5 |
| `pricedocket_*` | [**PriceDocket**](https://pricedocket.paran.app) | U.S. CMS Medicare Part D Drug Spending (2020–2024) & Unit-Cost Inflation | 5 |
| `fooddocket_*` | [**FoodDocket**](https://fooddocket.paran.app) | U.S. FDA Food Safety Enforcement Recalls, Class I Pathogens & Allergens | 5 |
| `carbondocket_*` | [**CarbonDocket**](https://carbondocket.paran.app) | U.S. EPA GHGRP Facility Scope 1 CO2e Emissions, Parent Rollups & YoY Deltas | 5 |
| `snfdocket_*` | [**SnfDocket**](https://snfdocket.paran.app) | U.S. CMS Medicare Skilled Nursing Facility Ratings, Fines, Staffing & Chains | 5 |
| `meatdocket_*` | [**MeatDocket**](https://meatdocket.paran.app) | U.S. USDA FSIS Meat, Poultry & Egg Recalls, Outbreak Flags & Establishments | 5 |
| `disasterdocket_*` | [**DisasterDocket**](https://disasterdocket.paran.app) | U.S. OpenFEMA Disaster Declarations, Incident Windows & Public Assistance Summaries | 5 |
| `renaldocket_*` | [**RenalDocket**](https://renaldocket.paran.app) | U.S. CMS Dialysis Facility Compare, Five-Star Quality Ratings & Mortality/Hospitalization Flags | 5 |
| `homedocket_*` | [**HomeDocket**](https://homedocket.paran.app) | U.S. CMS Home Health Agencies, PY2026 HHVBP Payment Penalties/Bonuses & HHCAHPS Surveys | 5 |
| `flooddocket_*` | [**FloodDocket**](https://flooddocket.paran.app) | U.S. OpenFEMA NFIP Sanctions, CRS Flood Insurance Discounts & HMGP Mitigation Grants | 5 |
| `hospicedocket_*` | [**HospiceDocket**](https://hospicedocket.paran.app) | U.S. CMS Medicare Hospice Providers, Hospice Care Index (HCI) & CAHPS Surveys | 5 |
| `ascdocket_*` | [**ASCDocket**](https://ascdocket.paran.app) | U.S. CMS Ambulatory Surgical Center Safety Measures (ASC-1..19) & OAS CAHPS | 5 |
| `rehabdocket_*` | [**RehabDocket**](https://rehabdocket.paran.app) | U.S. CMS Inpatient Rehabilitation Facilities (IRF), Readmissions, HAIs, MSPB & Case-Mix | 5 |
| `mitigatedocket_*` | [**MitigateDocket**](https://mitigatedocket.paran.app) | U.S. FEMA Hazard Mitigation Plans (HMP), Grant Eligibility & Municipal RFP Windows | 5 |
| `psychdocket_*` | [**PsychDocket**](https://psychdocket.paran.app) | U.S. CMS Inpatient Psychiatric Facilities (IPF), Restraint, Seclusion & 30d Readmissions | 5 |
| `firedocket_*` | [**FireDocket**](https://firedocket.paran.app) | U.S. OpenFEMA Firefighter & Preparedness Grants (AFG, SAFER, FP&S, HSGP) & Recipients | 5 |
| `ltacdocket_*` | [**LtacDocket**](https://ltacdocket.paran.app) | U.S. CMS Long-Term Care Hospitals (LTCH), CAUTI/CLABSI SIRs, Vent Weaning & MSPB | 5 |
| `rebuilddocket_*` | [**RebuildDocket**](https://rebuilddocket.paran.app) | U.S. OpenFEMA Public Assistance (PA) Disaster Grant Applicants, Projects & Obligations | 5 |
| `penaltydocket_*` | [**PenaltyDocket**](https://penaltydocket.paran.app) | U.S. CMS HAC Reduction Program (HACRP) 1% Medicare Payment Penalties, PSI-90 & HAI Z-Scores | 5 |
| `readmitdocket_*` | [**ReadmitDocket**](https://readmitdocket.paran.app) | U.S. CMS Hospital Readmissions Reduction Program (HRRP) 6-Condition Excess Readmission Ratios | 5 |
| `infectdocket_*` | [**InfectDocket**](https://infectdocket.paran.app) | U.S. CMS Healthcare-Associated Infections (HAI) CLABSI, CAUTI, SSI, MRSA &amp; C. diff SIRs | 5 |
| `maternaldocket_*` | [**MaternalDocket**](https://maternaldocket.paran.app) | U.S. CMS Maternal Health Cesarean (PC-02), Severe Obstetric Complications (PC-07a/b) &amp; SM-7 | 5 |
| `safetydocket_*` | [**SafetyDocket**](https://safetydocket.paran.app) | U.S. CMS Complications &amp; Deaths (PSI-90, ISCMR, Hip/Knee &amp; 30-Day Mortality) | 5 |
| `sepsisdocket_*` | [**SepsisDocket**](https://sepsisdocket.paran.app) | U.S. CMS SEP-1 Sepsis Bundles, ED Wait Times (OP-18b), LWBS (OP-22), Stroke &amp; VTE | 5 |
| `valuedocket_*` | [**ValueDocket**](https://valuedocket.paran.app) | U.S. CMS Payment &amp; Value of Care (PAYM_30 AMI/HF/PN &amp; PAYM_90 Hip/Knee) | 5 |
| `spenddocket_*` | [**SpendDocket**](https://spenddocket.paran.app) | U.S. CMS Medicare Spending Per Beneficiary (MSPB) &amp; 7 Post-30d Discharge Categories | 5 |
| `vbpdocket_*` | [**VbpDocket**](https://vbpdocket.paran.app) | U.S. CMS Hospital Value-Based Purchasing (HVBP) Total Performance Score &amp; 4 Domains | 5 |
| `revisitdocket_*` | [**RevisitDocket**](https://revisitdocket.paran.app) | U.S. CMS Unplanned Hospital Visits, EDAC-30 &amp; Hybrid Hospital-Wide Readmissions | 5 |
| `surveydocket_*` | [**SurveyDocket**](https://surveydocket.paran.app) | U.S. CMS HCAHPS Hospital Patient Survey Star Ratings &amp; 12 Domains | 5 |
| `imagingdocket_*` | [**ImagingDocket**](https://imagingdocket.paran.app) | U.S. CMS Hospital Outpatient Imaging Efficiency (OP-10 &amp; OP-39) | 5 |
| `finedocket_*` | [**FineDocket**](https://finedocket.paran.app) | U.S. CMS Nursing Home Civil Money Penalties (CMP) &amp; Payment Denials | 5 |
| `qipdocket_*` | [**QipDocket**](https://qipdocket.paran.app) | U.S. CMS ESRD QIP PY 2026 Total Performance Scores &amp; Payment Reductions | 5 |
| `snfvbpdocket_*` | [**SnfVbpDocket**](https://snfvbpdocket.paran.app) | U.S. CMS FY 2027 SNF VBP Multipliers, Ranks &amp; 8 Quality Measures | 5 |
| `oasdocket_*` | [**OasDocket**](https://oasdocket.paran.app) | U.S. CMS Hospital Outpatient OAS CAHPS Top-Box 9–10 &amp; 5 Linear Scores | 5 |

---

## Official MCP Registry (Streamable HTTP — Zero Install)

All 46 individual intelligence servers are published on the Official Model Context Protocol Registry (`registry.modelcontextprotocol.io`) under verified HTTPS domains:

- `app.paran.cleardocket/cleardocket` → `https://cleardocket.paran.app/mcp`
- `app.paran.rxdocket/rxdocket` → `https://rxdocket.paran.app/mcp`
- `app.paran.trialdocket/trialdocket` → `https://trialdocket.paran.app/mcp`
- `app.paran.safedocket/safedocket` → `https://safedocket.paran.app/mcp`
- `app.paran.filingdocket/filingdocket` → `https://filingdocket.paran.app/mcp`
- `app.paran.awarddocket/awarddocket` → `https://awarddocket.paran.app/mcp`
- `app.paran.tradedocket/tradedocket` → `https://tradedocket.paran.app/mcp`
- `app.paran.grantdocket/grantdocket` → `https://grantdocket.paran.app/mcp`
- `app.paran.cyberdocket/cyberdocket` → `https://cyberdocket.paran.app/mcp`
- `app.paran.bankdocket/bankdocket` → `https://bankdocket.paran.app/mcp`
- `app.paran.ruledocket/ruledocket` → `https://ruledocket.paran.app/mcp`
- `app.paran.caredocket/caredocket` → `https://caredocket.paran.app/mcp`
- `app.paran.fleetdocket/fleetdocket` → `https://fleetdocket.paran.app/mcp`
- `app.paran.pricedocket/pricedocket` → `https://pricedocket.paran.app/mcp`
- `app.paran.fooddocket/fooddocket` → `https://fooddocket.paran.app/mcp`
- `app.paran.carbondocket/carbondocket` → `https://carbondocket.paran.app/mcp`
- `app.paran.snfdocket/snfdocket` → `https://snfdocket.paran.app/mcp`
- `app.paran.meatdocket/meatdocket` → `https://meatdocket.paran.app/mcp`
- `app.paran.disasterdocket/disasterdocket` → `https://disasterdocket.paran.app/mcp`
- `app.paran.renaldocket/renaldocket` → `https://renaldocket.paran.app/mcp`
- `app.paran.homedocket/homedocket` → `https://homedocket.paran.app/mcp`
- `app.paran.flooddocket/flooddocket` → `https://flooddocket.paran.app/mcp`
- `app.paran.hospicedocket/hospicedocket` → `https://hospicedocket.paran.app/mcp`
- `app.paran.ascdocket/ascdocket` → `https://ascdocket.paran.app/mcp`
- `app.paran.rehabdocket/rehabdocket` → `https://rehabdocket.paran.app/mcp`
- `app.paran.mitigatedocket/mitigatedocket` → `https://mitigatedocket.paran.app/mcp`
- `app.paran.psychdocket/psychdocket` → `https://psychdocket.paran.app/mcp`
- `app.paran.firedocket/firedocket` → `https://firedocket.paran.app/mcp`
- `app.paran.ltacdocket/ltacdocket` → `https://ltacdocket.paran.app/mcp`
- `app.paran.rebuilddocket/rebuilddocket` → `https://rebuilddocket.paran.app/mcp`
- `app.paran.penaltydocket/penaltydocket` → `https://penaltydocket.paran.app/mcp`
- `app.paran.readmitdocket/readmitdocket` → `https://readmitdocket.paran.app/mcp`
- `app.paran.infectdocket/infectdocket` → `https://infectdocket.paran.app/mcp`
- `app.paran.maternaldocket/maternaldocket` → `https://maternaldocket.paran.app/mcp`
- `app.paran.safetydocket/safetydocket` → `https://safetydocket.paran.app/mcp`
- `app.paran.sepsisdocket/sepsisdocket` → `https://sepsisdocket.paran.app/mcp`
- `app.paran.valuedocket/valuedocket` → `https://valuedocket.paran.app/mcp`
- `app.paran.spenddocket/spenddocket` → `https://spenddocket.paran.app/mcp`
- `app.paran.vbpdocket/vbpdocket` → `https://vbpdocket.paran.app/mcp`
- `app.paran.revisitdocket/revisitdocket` → `https://revisitdocket.paran.app/mcp`
- `app.paran.surveydocket/surveydocket` → `https://surveydocket.paran.app/mcp`
- `app.paran.imagingdocket/imagingdocket` → `https://imagingdocket.paran.app/mcp`
- `app.paran.finedocket/finedocket` → `https://finedocket.paran.app/mcp`
- `app.paran.qipdocket/qipdocket` → `https://qipdocket.paran.app/mcp`
- `app.paran.snfvbpdocket/snfvbpdocket` → `https://snfvbpdocket.paran.app/mcp`
- `app.paran.oasdocket/oasdocket` → `https://oasdocket.paran.app/mcp`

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
        "AWARDDOCKET_API_KEY": "",
        "TRADEDOCKET_API_KEY": "",
        "GRANTDOCKET_API_KEY": "",
        "CYBERDOCKET_API_KEY": "",
        "BANKDOCKET_API_KEY": "",
        "RULEDOCKET_API_KEY": "",
        "CAREDOCKET_API_KEY": "",
        "FLEETDOCKET_API_KEY": "",
        "PRICEDOCKET_API_KEY": "",
        "FOODDOCKET_API_KEY": "",
        "CARBONDOCKET_API_KEY": "",
        "SNFDOCKET_API_KEY": "",
        "MEATDOCKET_API_KEY": "",
        "DISASTERDOCKET_API_KEY": "",
        "RENALDOCKET_API_KEY": "",
        "HOMEDOCKET_API_KEY": "",
        "FLOODDOCKET_API_KEY": "",
        "HOSPICEDOCKET_API_KEY": "",
        "ASCDOCKET_API_KEY": "",
        "REHABDOCKET_API_KEY": "",
        "MITIGATEDOCKET_API_KEY": "",
        "PSYCHDOCKET_API_KEY": "",
        "FIREDOCKET_API_KEY": "",
        "LTACDOCKET_API_KEY": "",
        "REBUILDDOCKET_API_KEY": "",
        "PENALTYDOCKET_API_KEY": "",
        "READMITDOCKET_API_KEY": "",
        "INFECTDOCKET_API_KEY": "",
        "MATERNALDOCKET_API_KEY": "",
        "SAFETYDOCKET_API_KEY": "",
        "SEPSISDOCKET_API_KEY": "",
        "VALUEDOCKET_API_KEY": "",
        "SPENDDOCKET_API_KEY": "",
        "VBPDOCKET_API_KEY": "",
        "REVISITDOCKET_API_KEY": "",
        "SURVEYDOCKET_API_KEY": "",
        "IMAGINGDOCKET_API_KEY": "",
        "FINEDOCKET_API_KEY": "",
        "QIPDOCKET_API_KEY": "",
        "SNFVBPDOCKET_API_KEY": "",
        "OASDOCKET_API_KEY": ""
      }
    }
  }
}
```

- **Free Discovery Mode ($0, zero signup):** Leave any API key blank to query all 228 tools (discovery-capped up to 5 rows/call).
- **Team Uncapped Mode:** Provide a Team API key for up to **50 rows per call** plus full CSV exports and 1-click JSON Data Packs.
- **Transport Security:** `paran-regulatory-mcp` refuses to transmit any API key over non-HTTPS endpoints (except loopback `127.0.0.1` / `localhost` during local testing).

---

## CLI Usage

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
