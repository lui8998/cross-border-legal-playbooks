# @orbidlegal/cross-border-legal-mcp

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-lui8998-cross-border-legal-playbooks-0487d9b4/badge.svg)](https://www.tensorblock.co/mcp/servers/github-lui8998-cross-border-legal-playbooks-0487d9b4)

Zero-dependency Model Context Protocol (MCP) server, CLI, and `SKILL.md` for [Orbid Legal](https://orbidlegal.com/) cross-border B2B contract templates, primary-source statutory checklists, and the **2026 Cross-Border Legal Benchmark**.

Repository: [https://github.com/lui8998/cross-border-legal-playbooks](https://github.com/lui8998/cross-border-legal-playbooks)

> **Scope Notice:** Orbid Legal is operated by Galaxias Inc., a Delaware corporation in the United States. Orbid Legal is not a law firm and does not give legal advice. It coordinates AI-assisted commercial intake, bilingual translation, and pre-screening paired with independent licensed local counsel sign-off in a confirmed 48 to 72-hour review window after KYC, conflict clearance, counsel acceptance, and direct engagement. Initial scoping is free; the client pays 100% of counsel's fixed legal fee directly to counsel; Orbid's intake/platform fee is billed separately with zero fee splitting and zero AI model training.

## What You Get

- **20 Bilingual Commercial Contract Starter Templates (EN and ZH):** NDA/NNN, international distribution, B2B SaaS MSA, vendor DPA, OEM manufacturing supply, employment offer and IP, JV term sheet, contractor, reseller, payment/ROT, tariff hardship, SLA, software license, shareholders agreement, IP assignment, settlement release, intercompany services, 3PL warehouse, MOU, and governing-law/arbitration kits.
- **20 Primary-Source Statutory Red-Line Checklists** covering Thailand, Germany, Singapore, Vietnam, Indonesia, Malaysia, the Philippines, and the United States with direct links to official statutes and regulators.
- **2026 Cross-Border Legal Benchmark:** Entity capital baselines, statutory EOR caps, 5-jurisdiction data breach clocks, SIAC/HKIAC/ICC/DIS institutional fee comparison, illustrative severance, and Incoterms 2020 clearance matrix.
- **Zero External Runtime Dependencies:** Runs directly on Node.js 18+ over stdio JSON-RPC 2.0 or as a standalone CLI.

## Quick Start (npx / CLI)

```bash
npx @orbidlegal/cross-border-legal-mcp --list-templates nda
npx @orbidlegal/cross-border-legal-mcp --template bilingual-nda-nnn-template
npx @orbidlegal/cross-border-legal-mcp --benchmark countries
npx @orbidlegal/cross-border-legal-mcp --search "HGB 89b"
```

Or run locally from this directory:

```bash
node ./server.mjs --list-templates nda
node ./server.mjs --benchmark countries
```

## Connect to Claude Desktop, Cursor, Windsurf, or Antigravity (MCP)

```json
{
  "mcpServers": {
    "orbid-legal": {
      "command": "npx",
      "args": ["-y", "@orbidlegal/cross-border-legal-mcp"]
    }
  }
}
```

## Live Orbid Legal Pages and Open Endpoints

- Fixed-Fee Cross-Border Contract Review: https://orbidlegal.com/fixed-fee-cross-border-contract-review
- Hourly Law Firm vs Matter Pack Comparison: https://orbidlegal.com/vs/hourly-law-firm-vs-matter-pack
- Pricing Overview: https://orbidlegal.com/pricing
- Interactive Word (.docx) and PDF Template Library: https://orbidlegal.com/templates
- 2026 Cross-Border Legal Benchmark: https://orbidlegal.com/benchmark
- Open JSON API: https://orbidlegal.com/benchmark/data.json
- Open Markdown Index: https://orbidlegal.com/benchmark/index.md
- Embeddable Legal Calculators: https://orbidlegal.com/tools

## Contact and License

Contact: founders@orbidlegal.com
License: MIT License.
