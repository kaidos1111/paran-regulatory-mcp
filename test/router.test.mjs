import test from 'node:test';
import assert from 'node:assert/strict';

import {
  callUpstreamServer,
  handleFederatedJsonRpc,
  listFederatedTools,
  parsePrefixedToolName,
  SERVERS
} from '../src/router.mjs';

test('initialize, ping, and notifications work locally without upstream calls', async () => {
  const initRes = await handleFederatedJsonRpc({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize'
  });
  assert.equal(initRes.result.protocolVersion, '2025-03-26');
  assert.equal(initRes.result.serverInfo.name, 'Paran Regulatory Suite MCP');

  const pingRes = await handleFederatedJsonRpc({
    jsonrpc: '2.0',
    id: 2,
    method: 'ping'
  });
  assert.deepEqual(pingRes, { jsonrpc: '2.0', id: 2, result: {} });

  const notifRes = await handleFederatedJsonRpc({
    jsonrpc: '2.0',
    method: 'notifications/initialized'
  });
  assert.equal(notifRes, null);
});

test('listFederatedTools merges tools with server prefixes and tolerates single-server failures', async () => {
  const toolCatalog = {
    'https://cleardocket.paran.app/mcp': [{ name: 'search_510k', description: 'Search 510k' }],
    'https://rxdocket.paran.app/mcp': [{ name: 'search_drug_shortages', description: 'Search drugs' }],
    'https://trialdocket.paran.app/mcp': [{ name: 'search_trials', description: 'Search trials' }],
    'https://safedocket.paran.app/mcp': [{ name: 'search_product_recalls', description: 'Search recalls' }],
    'https://filingdocket.paran.app/mcp': [{ name: 'search_sec_filings', description: 'Search EDGAR' }],
    'https://awarddocket.paran.app/mcp': [{ name: 'list_expiring_recompetes', description: 'Expiring awards' }],
    'https://tradedocket.paran.app/mcp': [{ name: 'screen_counterparty', description: 'Screen entity' }],
    'https://grantdocket.paran.app/mcp': [{ name: 'list_sbir_sttr_awards', description: 'NIH SBIR grants' }],
    'https://cyberdocket.paran.app/mcp': [{ name: 'search_cisa_kevs', description: 'Search CISA KEVs' }],
    'https://bankdocket.paran.app/mcp': [{ name: 'search_fdic_banks', description: 'Search FDIC banks' }],
    'https://ruledocket.paran.app/mcp': [{ name: 'search_federal_rules', description: 'Search Federal Register' }],
    'https://caredocket.paran.app/mcp': [{ name: 'search_cms_hospitals', description: 'Search CMS hospitals' }],
    'https://fleetdocket.paran.app/mcp': [{ name: 'search_nhtsa_recalls', description: 'Search NHTSA recalls' }],
    'https://pricedocket.paran.app/mcp': [{ name: 'search_medicare_drug_spending', description: 'Search Medicare Part D' }],
    'https://fooddocket.paran.app/mcp': [{ name: 'search_food_recalls', description: 'Search FDA food recalls' }],
    'https://carbondocket.paran.app/mcp': [{ name: 'search_ghg_facilities', description: 'Search EPA GHGRP emissions' }],
    'https://snfdocket.paran.app/mcp': [{ name: 'search_snf_facilities', description: 'Search CMS nursing homes' }],
    'https://meatdocket.paran.app/mcp': [{ name: 'search_fsis_recalls', description: 'Search USDA FSIS meat recalls' }],
    'https://disasterdocket.paran.app/mcp': [{ name: 'disasterdocket_search_disasters', description: 'Search OpenFEMA disaster declarations' }],
    'https://renaldocket.paran.app/mcp': [{ name: 'renaldocket_search_facilities', description: 'Search CMS dialysis facilities' }],
    'https://homedocket.paran.app/mcp': [{ name: 'search_home_health_agencies', description: 'Search CMS Home Health & HHVBP agencies' }],
    'https://flooddocket.paran.app/mcp': [{ name: 'search_nfip_communities', description: 'Search OpenFEMA NFIP flood communities' }],
    'https://hospicedocket.paran.app/mcp': [{ name: 'search_hospices', description: 'Search CMS Hospice Care Index & CAHPS providers' }],
    'https://ascdocket.paran.app/mcp': [{ name: 'search_asc_facilities', description: 'Search CMS Ambulatory Surgical Centers' }],
    'https://rehabdocket.paran.app/mcp': [{ name: 'search_rehab_facilities', description: 'Search CMS Inpatient Rehabilitation Facilities (IRF)' }],
    'https://mitigatedocket.paran.app/mcp': [{ name: 'search_mitigation_plans', description: 'Search OpenFEMA Hazard Mitigation Plans (HMP)' }],
    'https://psychdocket.paran.app/mcp': [{ name: 'search_psych_facilities', description: 'Search CMS Inpatient Psychiatric Facilities (IPF)' }],
    'https://firedocket.paran.app/mcp': [{ name: 'search_fire_grants', description: 'Search FEMA Non-Disaster Firefighter & Preparedness Grants' }],
    'https://ltacdocket.paran.app/mcp': [{ name: 'search_ltac_hospitals', description: 'Search CMS Long-Term Care Hospitals (LTCH)' }],
    'https://rebuilddocket.paran.app/mcp': [{ name: 'search_rebuild_projects', description: 'Search OpenFEMA Public Assistance disaster grant applicants & projects' }],
    'https://penaltydocket.paran.app/mcp': [{ name: 'search_hac_penalties', description: 'Search CMS Hospital-Acquired Condition (HACRP) 1% Medicare penalties' }],
    'https://readmitdocket.paran.app/mcp': [{ name: 'search_readmit_hospitals', description: 'Search CMS Hospital Readmissions Reduction Program (HRRP) Excess Ratios' }],
    'https://infectdocket.paran.app/mcp': [{ name: 'search_hai_hospitals', description: 'Search CMS Healthcare-Associated Infections (HAI) CLABSI, CAUTI, SSI, MRSA & C. diff SIRs' }],
    'https://maternaldocket.paran.app/mcp': [{ name: 'search_maternal_hospitals', description: 'Search CMS Maternal Health Cesarean (PC-02) & Severe Obstetric Complications (PC-07a/b)' }],
    'https://safetydocket.paran.app/mcp': [{ name: 'search_safety_hospitals', description: 'Search CMS Complications & Deaths (PSI-90, ISCMR & 30-day mortality)' }],
    'https://sepsisdocket.paran.app/mcp': [{ name: 'search_sepsis_hospitals', description: 'Search CMS SEP-1 Sepsis Bundles, ED departure wait times (OP-18b) & LWBS' }],
    'https://valuedocket.paran.app/mcp': [{ name: 'search_value_hospitals', description: 'Search CMS Payment & Value of Care (PAYM_30 AMI/HF/PN & PAYM_90 Hip/Knee)' }],
    'https://spenddocket.paran.app/mcp': [{ name: 'search_spend_hospitals', description: 'Search CMS Medicare Spending Per Beneficiary (MSPB) episodes & post-30d SNF/HHA' }],
    'https://vbpdocket.paran.app/mcp': [{ name: 'search_vbp_hospitals', description: 'Search CMS Hospital Value-Based Purchasing (HVBP) Total Performance Score & 4 domains' }],
    'https://revisitdocket.paran.app/mcp': [{ name: 'search_revisit_hospitals', description: 'Search CMS Unplanned Hospital Visits, EDAC-30 & Hybrid HWR readmissions' }],
    'https://surveydocket.paran.app/mcp': [{ name: 'search_survey_hospitals', description: 'Search CMS HCAHPS Hospital Patient Survey star ratings & 12 domains' }],
    'https://imagingdocket.paran.app/mcp': [{ name: 'search_imaging_hospitals', description: 'Search CMS Hospital Outpatient Imaging Efficiency OP-10 & OP-39 scores' }],
    'https://finedocket.paran.app/mcp': [{ name: 'search_fine_facilities', description: 'Search U.S. CMS Nursing Home CMP Fines & Payment Denials' }],
    'https://qipdocket.paran.app/mcp': [{ name: 'search_qip_facilities', description: 'Search U.S. CMS ESRD QIP PY 2026 dialysis TPS & payment reductions' }],
    'https://snfvbpdocket.paran.app/mcp': [{ name: 'search_snfvbp_facilities', description: 'Search U.S. CMS FY 2027 SNF VBP multipliers & 8 expanded measures' }],
    'https://oasdocket.paran.app/mcp': [{ name: 'search_oas_hospitals', description: 'Search U.S. CMS OAS CAHPS hospital outpatient Top-Box 9-10 ratings' }]
  };

  const mockFetch = async (url) => {
    if (url.includes('safedocket.paran.app')) {
      return new Response('upstream failure', { status: 503 });
    }
    return new Response(
      JSON.stringify({ jsonrpc: '2.0', id: 1, result: { tools: toolCatalog[url] || [] } }),
      { status: 200 }
    );
  };

  const { tools, errors } = await listFederatedTools({ servers: SERVERS, env: {}, fetchImpl: mockFetch });
  assert.equal(errors.length, 1);
  assert.equal(errors[0].server, 'safedocket');
  assert.equal(tools.length, 45);
  assert.ok(tools.some((t) => t.name === 'cleardocket_search_510k' && t.description.startsWith('[ClearDocket]')));
  assert.ok(tools.some((t) => t.name === 'awarddocket_list_expiring_recompetes' && t.description.startsWith('[AwardDocket]')));
  assert.ok(tools.some((t) => t.name === 'tradedocket_screen_counterparty' && t.description.startsWith('[TradeDocket]')));
  assert.ok(tools.some((t) => t.name === 'grantdocket_list_sbir_sttr_awards' && t.description.startsWith('[GrantDocket]')));
  assert.ok(tools.some((t) => t.name === 'cyberdocket_search_cisa_kevs' && t.description.startsWith('[CyberDocket]')));
  assert.ok(tools.some((t) => t.name === 'bankdocket_search_fdic_banks' && t.description.startsWith('[BankDocket]')));
  assert.ok(tools.some((t) => t.name === 'ruledocket_search_federal_rules' && t.description.startsWith('[RuleDocket]')));
  assert.ok(tools.some((t) => t.name === 'caredocket_search_cms_hospitals' && t.description.startsWith('[CareDocket]')));
  assert.ok(tools.some((t) => t.name === 'fleetdocket_search_nhtsa_recalls' && t.description.startsWith('[FleetDocket]')));
  assert.ok(tools.some((t) => t.name === 'pricedocket_search_medicare_drug_spending' && t.description.startsWith('[PriceDocket]')));
  assert.ok(tools.some((t) => t.name === 'fooddocket_search_food_recalls' && t.description.startsWith('[FoodDocket]')));
  assert.ok(tools.some((t) => t.name === 'carbondocket_search_ghg_facilities' && t.description.startsWith('[CarbonDocket]')));
  assert.ok(tools.some((t) => t.name === 'snfdocket_search_snf_facilities' && t.description.startsWith('[SnfDocket]')));
  assert.ok(tools.some((t) => t.name === 'meatdocket_search_fsis_recalls' && t.description.startsWith('[MeatDocket]')));
  assert.ok(tools.some((t) => t.name === 'disasterdocket_search_disasters' && t.description.startsWith('[DisasterDocket]')));
  assert.ok(tools.some((t) => t.name === 'renaldocket_search_facilities' && t.description.startsWith('[RenalDocket]')));
  assert.ok(tools.some((t) => t.name === 'homedocket_search_home_health_agencies' && t.description.startsWith('[HomeDocket]')));
  assert.ok(tools.some((t) => t.name === 'flooddocket_search_nfip_communities' && t.description.startsWith('[FloodDocket]')));
  assert.ok(tools.some((t) => t.name === 'hospicedocket_search_hospices' && t.description.startsWith('[HospiceDocket]')));
  assert.ok(tools.some((t) => t.name === 'ascdocket_search_asc_facilities' && t.description.startsWith('[ASCDocket]')));
  assert.ok(tools.some((t) => t.name === 'rehabdocket_search_rehab_facilities' && t.description.startsWith('[RehabDocket]')));
  assert.ok(tools.some((t) => t.name === 'mitigatedocket_search_mitigation_plans' && t.description.startsWith('[MitigateDocket]')));
  assert.ok(tools.some((t) => t.name === 'psychdocket_search_psych_facilities' && t.description.startsWith('[PsychDocket]')));
  assert.ok(tools.some((t) => t.name === 'firedocket_search_fire_grants' && t.description.startsWith('[FireDocket]')));
  assert.ok(tools.some((t) => t.name === 'ltacdocket_search_ltac_hospitals' && t.description.startsWith('[LtacDocket]')));
  assert.ok(tools.some((t) => t.name === 'rebuilddocket_search_rebuild_projects' && t.description.startsWith('[RebuildDocket]')));
  assert.ok(tools.some((t) => t.name === 'penaltydocket_search_hac_penalties' && t.description.startsWith('[PenaltyDocket]')));
  assert.ok(tools.some((t) => t.name === 'readmitdocket_search_readmit_hospitals' && t.description.startsWith('[ReadmitDocket]')));
  assert.ok(tools.some((t) => t.name === 'infectdocket_search_hai_hospitals' && t.description.startsWith('[InfectDocket]')));
  assert.ok(tools.some((t) => t.name === 'maternaldocket_search_maternal_hospitals' && t.description.startsWith('[MaternalDocket]')));
  assert.ok(tools.some((t) => t.name === 'safetydocket_search_safety_hospitals' && t.description.startsWith('[SafetyDocket]')));
  assert.ok(tools.some((t) => t.name === 'sepsisdocket_search_sepsis_hospitals' && t.description.startsWith('[SepsisDocket]')));
  assert.ok(tools.some((t) => t.name === 'valuedocket_search_value_hospitals' && t.description.startsWith('[ValueDocket]')));
  assert.ok(tools.some((t) => t.name === 'spenddocket_search_spend_hospitals' && t.description.startsWith('[SpendDocket]')));
  assert.ok(tools.some((t) => t.name === 'vbpdocket_search_vbp_hospitals' && t.description.startsWith('[VbpDocket]')));
  assert.ok(tools.some((t) => t.name === 'revisitdocket_search_revisit_hospitals' && t.description.startsWith('[RevisitDocket]')));
  assert.ok(tools.some((t) => t.name === 'surveydocket_search_survey_hospitals' && t.description.startsWith('[SurveyDocket]')));
  assert.ok(tools.some((t) => t.name === 'imagingdocket_search_imaging_hospitals' && t.description.startsWith('[ImagingDocket]')));
  assert.ok(tools.some((t) => t.name === 'finedocket_search_fine_facilities' && t.description.startsWith('[FineDocket]')));
  assert.ok(tools.some((t) => t.name === 'qipdocket_search_qip_facilities' && t.description.startsWith('[QipDocket]')));
  assert.ok(tools.some((t) => t.name === 'snfvbpdocket_search_snfvbp_facilities' && t.description.startsWith('[SnfVbpDocket]')));
  assert.ok(tools.some((t) => t.name === 'oasdocket_search_oas_hospitals' && t.description.startsWith('[OasDocket]')));
});

test('tools/call strips prefix, attaches matching per-server API key, and forwards arguments', async () => {
  const calls = [];
  const mockFetch = async (url, init) => {
    calls.push({ url, headers: init.headers, body: JSON.parse(init.body) });
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id: 99,
        result: { structuredContent: { ok: true, returned: 2 } }
      }),
      { status: 200 }
    );
  };

  const res = await handleFederatedJsonRpc(
    {
      jsonrpc: '2.0',
      id: 42,
      method: 'tools/call',
      params: {
        name: 'awarddocket_list_expiring_recompetes',
        arguments: { window: 'expiring_90d', limit: 2 }
      }
    },
    {
      env: { AWARDDOCKET_API_KEY: 'awd_live_secret_token_123' },
      fetchImpl: mockFetch
    }
  );

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://awarddocket.paran.app/mcp');
  assert.equal(calls[0].headers.Authorization, 'Bearer awd_live_secret_token_123');
  assert.equal(calls[0].body.params.name, 'list_expiring_recompetes');
  assert.deepEqual(calls[0].body.params.arguments, { window: 'expiring_90d', limit: 2 });
  assert.equal(res.id, 42);
  assert.equal(res.result.structuredContent.ok, true);
});

test('refuses to transmit API key over non-HTTPS non-localhost endpoint', async () => {
  await assert.rejects(
    () =>
      callUpstreamServer({
        server: {
          id: 'awarddocket',
          label: 'AwardDocket',
          endpointUrl: 'http://evil.example.com/mcp',
          envKey: 'AWARDDOCKET_API_KEY'
        },
        payload: { jsonrpc: '2.0', id: 1, method: 'tools/list' },
        apiKey: 'awd_live_secret_token_123',
        fetchImpl: async () => new Response('{}', { status: 200 })
      }),
    /non-HTTPS/
  );
});

test('unknown tool or invalid server prefix returns JSON-RPC -32601 error', async () => {
  assert.equal(parsePrefixedToolName('unknownserver_foo'), null);
  assert.equal(parsePrefixedToolName('awarddocket_'), null);
  assert.equal(parsePrefixedToolName('disasterdocket_'), null);
  assert.equal(parsePrefixedToolName('disasterdocket_search_disasters')?.toolName, 'disasterdocket_search_disasters');
  assert.equal(parsePrefixedToolName('renaldocket_search_facilities')?.toolName, 'renaldocket_search_facilities');

  const res = await handleFederatedJsonRpc({
    jsonrpc: '2.0',
    id: 7,
    method: 'tools/call',
    params: { name: 'bogus_tool', arguments: {} }
  });
  assert.equal(res.error.code, -32601);
  assert.match(res.error.message, /Unknown tool/);
});
