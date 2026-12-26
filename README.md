# Cross-Border Legal Ops Kit (Templates, Checklists, 2026 Benchmark & MCP Server)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25657808.svg)](https://doi.org/10.5281/zenodo.25657808) [![Glama MCP Server](https://glama.ai/mcp/servers/orbidlegal/cross-border-legal-playbooks/badges/score.svg)](https://glama.ai/mcp/servers/orbidlegal/cross-border-legal-playbooks)

Free, open-source starter contract templates (English and Simplified Chinese, customizable as **Word `.docx`**, **PDF**, and **Markdown**), statutory red-line checklists across 8 jurisdictions, the **2026 Cross-Border Legal Benchmark**, a zero-dependency **MCP Server / CLI** (`@orbidlegal/cross-border-legal-mcp`), and **Agent Skill (`SKILL.md`)** maintained by [Orbid Legal](https://orbidlegal.com/).

Official repository: [https://github.com/orbidlegal/cross-border-legal-playbooks](https://github.com/orbidlegal/cross-border-legal-playbooks)

Built for founders, finance leads, commercial teams, developers, and cross-border operations teams expanding across **Singapore, Germany, Thailand, Vietnam, Malaysia, Indonesia, the Philippines, and the United States**.

> **Important Scope Notice:** Orbid Legal is operated by Galaxias Inc., a Delaware corporation in the United States. Orbid Legal is not a law firm and does not give legal advice. It coordinates AI-assisted commercial intake, bilingual translation, and pre-screening paired with independent licensed local counsel sign-off in a confirmed 48 to 72-hour review window after KYC, conflict clearance, counsel acceptance, and direct engagement. Initial scoping is free; the client pays 100% of counsel's fixed legal fee directly to counsel; Orbid's intake/platform fee is billed separately with zero fee splitting and zero AI model training.

## Core Orbid Legal Resources

- **Fixed-Fee Cross-Border Contract Review:** [https://orbidlegal.com/fixed-fee-cross-border-contract-review](https://orbidlegal.com/fixed-fee-cross-border-contract-review)
- **Hourly Law Firm vs Matter Pack Comparison:** [https://orbidlegal.com/vs/hourly-law-firm-vs-matter-pack](https://orbidlegal.com/vs/hourly-law-firm-vs-matter-pack)
- **Pricing Overview:** [https://orbidlegal.com/pricing](https://orbidlegal.com/pricing)
- **Contract Template Library (Word .docx and PDF):** [https://orbidlegal.com/templates](https://orbidlegal.com/templates)
- **2026 Cross-Border Legal Benchmark:** [https://orbidlegal.com/benchmark](https://orbidlegal.com/benchmark) (JSON: [`/benchmark/data.json`](https://orbidlegal.com/benchmark/data.json), Markdown: [`/benchmark/index.md`](https://orbidlegal.com/benchmark/index.md))
- **Free Embeddable Legal Calculators:** [https://orbidlegal.com/tools](https://orbidlegal.com/tools)
- **Contact:** [founders@orbidlegal.com](mailto:founders@orbidlegal.com)

## What Is Inside

- **20 Bilingual Commercial Contract Starter Templates** (`templates/en/` and `templates/zh/`), plus **40 country-specific interactive Word (.docx) and PDF editions** at [https://orbidlegal.com/templates](https://orbidlegal.com/templates).
- **20 Statutory Red-Line Checklists** (`checklists/`) mapped to verified primary legislation across APAC, EU/Germany, and the US.
- **2026 Cross-Border Legal & Statutory Benchmark** (`benchmark/` and live at [https://orbidlegal.com/benchmark](https://orbidlegal.com/benchmark), raw JSON at [`/benchmark/data.json`](https://orbidlegal.com/benchmark/data.json)).
- **Zero-Dependency MCP Server + CLI + Agent Skill** (`mcp/server.mjs`, `@orbidlegal/cross-border-legal-mcp`, and `SKILL.md`) for Claude Desktop, Cursor, Windsurf, and AI ops workflows.
- **9 Embeddable Free Legal Calculators** (zero login, client-side, embeddable via `<iframe>` on any blog, Notion page, or founder handbook).
- **Citation Metadata:** [`CITATION.cff`](./CITATION.cff) and [`.zenodo.json`](./.zenodo.json) for academic and Zenodo DOI citation.
- **LLM-Ready Index:** Machine-readable documentation at [`https://orbidlegal.com/llms.txt`](https://orbidlegal.com/llms.txt) and [`https://orbidlegal.com/llms-full.txt`](https://orbidlegal.com/llms-full.txt).

## Quick Start: MCP Server & CLI (Zero Dependencies)

```bash
# Run via npx (once published)
npx @orbidlegal/cross-border-legal-mcp --list-templates nda
npx @orbidlegal/cross-border-legal-mcp --benchmark countries

# Or run directly from a clone
node ./mcp/server.mjs --list-templates nda
node ./mcp/server.mjs --benchmark countries
```

MCP client config (Claude Desktop, Cursor, Windsurf, Antigravity):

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

## 1. Free Contract Templates (20 Commercial Kits, Word .docx & PDF)

All templates can be customized live in the browser (no account, no server upload) and downloaded as **Word (.docx)**, **PDF**, plain text, or Markdown at [https://orbidlegal.com/templates](https://orbidlegal.com/templates).

| Template | Markdown Files | Interactive Word/PDF Builder | Chinese Title |
| :--- | :--- | :--- | :--- |
| NDA and NNN Template | [EN .md](./templates/en/bilingual-nda-nnn-template.md) / [ZH .md](./templates/zh/bilingual-nda-nnn-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/bilingual-nda-nnn-template) / [中文在线定制](https://orbidlegal.com/zh/templates/bilingual-nda-nnn-template) | 跨境 NDA 与 NNN 模板 |
| Distribution Agreement Template | [EN .md](./templates/en/international-distribution-agreement-template.md) / [ZH .md](./templates/zh/international-distribution-agreement-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/international-distribution-agreement-template) / [中文在线定制](https://orbidlegal.com/zh/templates/international-distribution-agreement-template) | 国际经销协议模板 |
| B2B SaaS MSA Template | [EN .md](./templates/en/b2b-saas-msa-template.md) / [ZH .md](./templates/zh/b2b-saas-msa-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/b2b-saas-msa-template) / [中文在线定制](https://orbidlegal.com/zh/templates/b2b-saas-msa-template) | SaaS MSA 协议模板 |
| Vendor DPA Template | [EN .md](./templates/en/cross-border-dpa-template.md) / [ZH .md](./templates/zh/cross-border-dpa-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/cross-border-dpa-template) / [中文在线定制](https://orbidlegal.com/zh/templates/cross-border-dpa-template) | 供应商 DPA 协议模板 |
| OEM Supply Agreement Template | [EN .md](./templates/en/oem-manufacturing-supply-agreement-template.md) / [ZH .md](./templates/zh/oem-manufacturing-supply-agreement-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/oem-manufacturing-supply-agreement-template) / [中文在线定制](https://orbidlegal.com/zh/templates/oem-manufacturing-supply-agreement-template) | OEM 采购供应模板 |
| Employment Offer & IP Template | [EN .md](./templates/en/international-employment-offer-ip-template.md) / [ZH .md](./templates/zh/international-employment-offer-ip-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/international-employment-offer-ip-template) / [中文在线定制](https://orbidlegal.com/zh/templates/international-employment-offer-ip-template) | 海外雇佣与 IP 模板 |
| Arbitration Clause Kit | [EN .md](./templates/en/governing-law-arbitration-clause-template.md) / [ZH .md](./templates/zh/governing-law-arbitration-clause-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/governing-law-arbitration-clause-template) / [中文在线定制](https://orbidlegal.com/zh/templates/governing-law-arbitration-clause-template) | 准据法与仲裁条款模板 |
| JV Term Sheet Template | [EN .md](./templates/en/cross-border-joint-venture-term-sheet-template.md) / [ZH .md](./templates/zh/cross-border-joint-venture-term-sheet-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/cross-border-joint-venture-term-sheet-template) / [中文在线定制](https://orbidlegal.com/zh/templates/cross-border-joint-venture-term-sheet-template) | 海外合资条款清单模板 |
| Contractor Agreement Template | [EN .md](./templates/en/independent-contractor-consultant-agreement-template.md) / [ZH .md](./templates/zh/independent-contractor-consultant-agreement-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/independent-contractor-consultant-agreement-template) / [中文在线定制](https://orbidlegal.com/zh/templates/independent-contractor-consultant-agreement-template) | 海外顾问承包商模板 |
| Reseller Partner Template | [EN .md](./templates/en/reseller-channel-partner-agreement-template.md) / [ZH .md](./templates/zh/reseller-channel-partner-agreement-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/reseller-channel-partner-agreement-template) / [中文在线定制](https://orbidlegal.com/zh/templates/reseller-channel-partner-agreement-template) | 跨境转售合作模板 |
| Payment & ROT Clause Kit | [EN .md](./templates/en/payment-credit-retention-of-title-clause-template.md) / [ZH .md](./templates/zh/payment-credit-retention-of-title-clause-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/payment-credit-retention-of-title-clause-template) / [中文在线定制](https://orbidlegal.com/zh/templates/payment-credit-retention-of-title-clause-template) | 跨境付款与所有权保留模板 |
| Tariff & Force Majeure Kit | [EN .md](./templates/en/force-majeure-tariff-hardship-clause-template.md) / [ZH .md](./templates/zh/force-majeure-tariff-hardship-clause-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/force-majeure-tariff-hardship-clause-template) / [中文在线定制](https://orbidlegal.com/zh/templates/force-majeure-tariff-hardship-clause-template) | 关税调价与不可抗力模板 |
| B2B SaaS SLA Template | [EN .md](./templates/en/saas-sla-service-level-agreement-template.md) / [ZH .md](./templates/zh/saas-sla-service-level-agreement-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/saas-sla-service-level-agreement-template) / [中文在线定制](https://orbidlegal.com/zh/templates/saas-sla-service-level-agreement-template) | SaaS SLA 协议模板 |
| Software License Template | [EN .md](./templates/en/software-licensing-agreement-template.md) / [ZH .md](./templates/zh/software-licensing-agreement-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/software-licensing-agreement-template) / [中文在线定制](https://orbidlegal.com/zh/templates/software-licensing-agreement-template) | 软件与 API 许可模板 |
| Shareholders Agreement Template | [EN .md](./templates/en/shareholders-agreement-cross-border-template.md) / [ZH .md](./templates/zh/shareholders-agreement-cross-border-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/shareholders-agreement-cross-border-template) / [中文在线定制](https://orbidlegal.com/zh/templates/shareholders-agreement-cross-border-template) | 海外股东协议 SHA 模板 |
| IP Assignment Template | [EN .md](./templates/en/ip-assignment-agreement-template.md) / [ZH .md](./templates/zh/ip-assignment-agreement-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/ip-assignment-agreement-template) / [中文在线定制](https://orbidlegal.com/zh/templates/ip-assignment-agreement-template) | 知识产权转让模板 |
| Termination & Settlement Template | [EN .md](./templates/en/settlement-termination-release-agreement-template.md) / [ZH .md](./templates/zh/settlement-termination-release-agreement-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/settlement-termination-release-agreement-template) / [中文在线定制](https://orbidlegal.com/zh/templates/settlement-termination-release-agreement-template) | 跨境解约与和解模板 |
| Intercompany Services Template | [EN .md](./templates/en/intercompany-services-transfer-pricing-template.md) / [ZH .md](./templates/zh/intercompany-services-transfer-pricing-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/intercompany-services-transfer-pricing-template) / [中文在线定制](https://orbidlegal.com/zh/templates/intercompany-services-transfer-pricing-template) | 关联公司服务协议模板 |
| 3PL Warehouse Template | [EN .md](./templates/en/warehouse-3pl-logistics-agreement-template.md) / [ZH .md](./templates/zh/warehouse-3pl-logistics-agreement-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/warehouse-3pl-logistics-agreement-template) / [中文在线定制](https://orbidlegal.com/zh/templates/warehouse-3pl-logistics-agreement-template) | 海外仓与 3PL 物流模板 |
| MOU & LOI Template | [EN .md](./templates/en/memorandum-of-understanding-mou-template.md) / [ZH .md](./templates/zh/memorandum-of-understanding-mou-template.md) | [Word/PDF Builder](https://orbidlegal.com/templates/memorandum-of-understanding-mou-template) / [中文在线定制](https://orbidlegal.com/zh/templates/memorandum-of-understanding-mou-template) | 合作备忘录 MOU 模板 |

## 2. Statutory Red-Line Checklists (20 Corridor x Contract Guides)

Every checklist below links to verified primary legislation and regulatory portals.

| Corridor and Contract | Markdown Checklist | Full Interactive Page |
| :--- | :--- | :--- |
| Thailand Distribution Agreement Red Lines & Checklist | [thailand-distribution.md](./checklists/thailand-distribution.md) | [Full Guide](https://orbidlegal.com/to/thailand/distribution) |
| Thailand Employment Contract Red Lines & Checklist | [thailand-employment.md](./checklists/thailand-employment.md) | [Full Guide](https://orbidlegal.com/to/thailand/employment) |
| Vietnam Employment Contract & EOR Legal Red Lines | [vietnam-employment.md](./checklists/vietnam-employment.md) | [Full Guide](https://orbidlegal.com/to/vietnam/employment) |
| Indonesia Distribution Agreement Red Lines & Checklist | [indonesia-distribution.md](./checklists/indonesia-distribution.md) | [Full Guide](https://orbidlegal.com/to/indonesia/distribution) |
| Germany Distribution Agreement: BGB 307 & HGB 89b Checklist | [germany-distribution.md](./checklists/germany-distribution.md) | [Full Guide](https://orbidlegal.com/to/germany/distribution) |
| Germany Employment Contract & AÜG Red Lines | [germany-employment.md](./checklists/germany-employment.md) | [Full Guide](https://orbidlegal.com/to/germany/employment) |
| Germany GDPR DPA (AVV) & Cross-Border Transfer Checklist | [germany-dpa.md](./checklists/germany-dpa.md) | [Full Guide](https://orbidlegal.com/to/germany/dpa) |
| Singapore Master Services Agreement (MSA) checklist | [singapore-msa.md](./checklists/singapore-msa.md) | [Full Guide](https://orbidlegal.com/to/singapore/msa) |
| Singapore Data Processing Agreement (DPA) checklist | [singapore-dpa.md](./checklists/singapore-dpa.md) | [Full Guide](https://orbidlegal.com/to/singapore/dpa) |
| US Enterprise MSA Red Lines & Uncapped Indemnity Playbook | [united-states-msa.md](./checklists/united-states-msa.md) | [Full Guide](https://orbidlegal.com/to/united-states/msa) |
| Thailand NDA: Trade Secrets Act & UCTA Checklist | [thailand-nda.md](./checklists/thailand-nda.md) | [Full Guide](https://orbidlegal.com/to/thailand/nda) |
| Singapore Employment Agreement: EA, CPF & COMPASS Checklist | [singapore-employment.md](./checklists/singapore-employment.md) | [Full Guide](https://orbidlegal.com/to/singapore/employment) |
| Vietnam Distribution Law and Contract Checklist | [vietnam-distribution.md](./checklists/vietnam-distribution.md) | [Full Guide](https://orbidlegal.com/to/vietnam/distribution) |
| Malaysia Distribution Agreement: Franchise Act & MyCC Guide | [malaysia-distribution.md](./checklists/malaysia-distribution.md) | [Full Guide](https://orbidlegal.com/to/malaysia/distribution) |
| Malaysia Employment Agreement: EA 1955, EPF & Dismissal Guide | [malaysia-employment.md](./checklists/malaysia-employment.md) | [Full Guide](https://orbidlegal.com/to/malaysia/employment) |
| Indonesia Employment Agreement: PKWT, PKWTT & Severance | [indonesia-employment.md](./checklists/indonesia-employment.md) | [Full Guide](https://orbidlegal.com/to/indonesia/employment) |
| Germany Master Services Agreement: BGB 631 & UrhG 31 Guide | [germany-msa.md](./checklists/germany-msa.md) | [Full Guide](https://orbidlegal.com/to/germany/msa) |
| Thailand Master Services Agreement: FBA, WHT & CCC Checklist | [thailand-msa.md](./checklists/thailand-msa.md) | [Full Guide](https://orbidlegal.com/to/thailand/msa) |
| Philippines Master Services Agreement: SEC, BIR & DOLE 174 | [philippines-msa.md](./checklists/philippines-msa.md) | [Full Guide](https://orbidlegal.com/to/philippines/msa) |
| United States DPA: CCPA/CPRA, State Privacy & HIPAA Guide | [united-states-dpa.md](./checklists/united-states-dpa.md) | [Full Guide](https://orbidlegal.com/to/united-states/dpa) |

## 3. 2026 Cross-Border Legal Benchmark & Embeddable Calculators

- Live 8-Country Benchmark Table (DOCX, CSV, Markdown, JSON, iframe): [https://orbidlegal.com/benchmark](https://orbidlegal.com/benchmark)
- Open JSON API: [`https://orbidlegal.com/benchmark/data.json`](https://orbidlegal.com/benchmark/data.json)
- Open Markdown Table: [`https://orbidlegal.com/benchmark/index.md`](https://orbidlegal.com/benchmark/index.md)

Every calculator below runs locally in the browser with no login wall and supports 1-click iframe embedding plus Word (.docx) brief export:

```html
<iframe
  src="https://orbidlegal.com/embed/en/tools/eor-vs-entity"
  width="100%"
  height="760"
  style="border: 1px solid #e0e0e0;"
  loading="lazy"
  title="EOR vs Local Entity Calculator"
></iframe>
```

| Calculator | Live Tool | Embeddable Route |
| :--- | :--- | :--- |
| Data Breach Deadline Calculator | [Open Tool](https://orbidlegal.com/tools/data-breach-deadline) | [Embed Snippet](https://orbidlegal.com/embed/en/tools/data-breach-deadline) |
| Thailand BOI vs FBL vs Amity Wizard | [Open Tool](https://orbidlegal.com/tools/thailand-market-entry) | [Embed Snippet](https://orbidlegal.com/embed/en/tools/thailand-market-entry) |
| EOR vs Local Entity Statutory Checker | [Open Tool](https://orbidlegal.com/tools/eor-vs-entity) | [Embed Snippet](https://orbidlegal.com/embed/en/tools/eor-vs-entity) |
| Retainer vs Hourly Legal ROI Calculator | [Open Tool](https://orbidlegal.com/tools/retainer-vs-hourly) | [Embed Snippet](https://orbidlegal.com/embed/en/tools/retainer-vs-hourly) |
| Multi-Entity Firewall & Clause Pitfall Diagnostic | [Open Tool](https://orbidlegal.com/tools/multi-entity-firewall) | [Embed Snippet](https://orbidlegal.com/embed/en/tools/multi-entity-firewall) |
| Cross-Border Outbound Readiness Checklist | [Open Tool](https://orbidlegal.com/tools/outbound-readiness) | [Embed Snippet](https://orbidlegal.com/embed/en/tools/outbound-readiness) |
| APAC & Germany Severance Cost Calculator | [Open Tool](https://orbidlegal.com/tools/severance-cost) | [Embed Snippet](https://orbidlegal.com/embed/en/tools/severance-cost) |
| SIAC vs HKIAC vs ICC vs DIS Arbitration Cost Comparator | [Open Tool](https://orbidlegal.com/tools/arbitration-cost) | [Embed Snippet](https://orbidlegal.com/embed/en/tools/arbitration-cost) |
| Incoterms 2020 Risk & Tariff Clause Selector | [Open Tool](https://orbidlegal.com/tools/incoterms-selector) | [Embed Snippet](https://orbidlegal.com/embed/en/tools/incoterms-selector) |

## Citation

If you cite this dataset, checklists, or MCP server in research, documentation, or software, use [`CITATION.cff`](./CITATION.cff) or [`.zenodo.json`](./.zenodo.json) and link to [https://orbidlegal.com/benchmark](https://orbidlegal.com/benchmark) and [https://github.com/orbidlegal/cross-border-legal-playbooks](https://github.com/orbidlegal/cross-border-legal-playbooks).

## License

MIT License. See [LICENSE](./LICENSE).
