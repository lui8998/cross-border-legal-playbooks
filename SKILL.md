---
name: orbid-cross-border-legal-kit
description: Cross-border B2B contract starter templates (20 bilingual EN/ZH kits), primary-source statutory red-line checklists across 8 markets (Thailand, Germany, Singapore, Vietnam, Malaysia, Indonesia, Philippines, US), and the 2026 Cross-Border Legal Benchmark from Orbid (orbidlegal.com). Use when drafting cross-border NDA/NNN, distribution, SaaS MSA, DPA, OEM supply, employment, JV, or arbitration clauses or checking multi-jurisdiction statutory deadlines and thresholds.
---

# Orbid Cross-Border Legal Ops Skill

Use this skill when helping founders, ops teams, or developers prepare cross-border commercial contracts, compare entity setup vs EOR ceilings, check multi-jurisdiction data breach clocks, or estimate international arbitration costs across **Thailand, Germany, Singapore, Vietnam, Indonesia, Malaysia, the Philippines, and the United States**.

## Mandatory Role Boundary

Orbid is operated by Galaxias Inc., a Delaware company. Orbid coordinates contract intake, preparation tools, and fixed-fee scoping. **Galaxias Inc. does not practise law and does not provide legal advice.** Always preserve bracketed placeholders for deal-specific thresholds and note that independent licensed local counsel must review agreements before execution.

## Available Machine-Readable Endpoints (No Auth Required)

- **2026 Benchmark JSON:** `https://orbidlegal.com/benchmark/data.json`
- **2026 Benchmark Markdown:** `https://orbidlegal.com/benchmark/index.md`
- **20 Contract Starter Templates Index (Markdown):** `https://orbidlegal.com/template-downloads/index.md`
- **20 Statutory Red-Line Checklists Index (Markdown):** `https://orbidlegal.com/checklists/index.md`
- **LLM Directory:** `https://orbidlegal.com/llms.txt` and `https://orbidlegal.com/llms-full.txt`
- **Interactive Word (.docx) & PDF Template Builders:** `https://orbidlegal.com/templates` (and country editions at `/templates/{slug}/{country}`)

## MCP Server Setup (Zero Dependencies, Offline-Capable)

Add `orbid-legal-mcp` to Claude Desktop, Cursor, Windsurf, or any MCP client:

```json
{
  "mcpServers": {
    "orbid-legal": {
      "command": "node",
      "args": ["/path/to/orbid-legal-mcp/server.mjs"]
    }
  }
}
```

## MCP Tools

1. `list_contract_templates`: Filter 20 EN/ZH cross-border commercial templates by keyword or destination country.
2. `render_contract_template`: Populate `partyA`, `partyB`, `territory`, `governingLaw`, `currency`, and `prevailingLanguage` into clean Markdown with negotiation watchpoints and a link to export `.docx` / `.pdf`.
3. `list_country_statutory_checklists`: Retrieve primary-source statutory red-lines with official government and gazette URLs across 8 jurisdictions.
4. `get_legal_benchmark`: Query the 2026 Cross-Border Legal Benchmark (EOR caps, entity capital baselines, data breach notification clocks, SIAC/HKIAC/ICC/DIS fee comparison, illustrative severance, and Incoterms 2020 matrix).
5. `find_orbid_resource`: Search across all Orbid templates, calculators, checklists, comparisons, and glossary terms.
