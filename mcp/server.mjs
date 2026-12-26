#!/usr/bin/env node
/**
 * Orbid Cross-Border Legal MCP Server & Zero-Dependency CLI
 *
 * Exposes Orbid's open-source commercial contract starter templates, primary-source
 * statutory checklists across 8 jurisdictions, and the 2026 Cross-Border Legal
 * Benchmark over standard JSON-RPC 2.0 MCP stdio transport (or CLI flags).
 *
 * Role boundary: Orbid is operated by Galaxias Inc., a Delaware company that
 * coordinates contract scoping and does not practise law. All outputs are
 * commercial planning references only; licensed local counsel review legal work.
 */

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_CATALOG_PATH = path.join(__dirname, "data", "catalog.json");

const SERVER_INFO = {
  name: "orbid-legal-mcp",
  version: "1.0.0",
};

const PROTOCOL_VERSION = "2024-11-05";

export const MCP_TOOLS = [
  {
    name: "list_contract_templates",
    description:
      "List or filter Orbid's 20 free bilingual cross-border B2B contract starter templates (NDA/NNN, distribution, SaaS MSA, DPA, OEM supply, employment, JV, arbitration, etc.) with country editions and Word/PDF builder URLs on orbidlegal.com.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "Optional keyword filter (e.g. 'nda', 'distribution', 'saas', 'thailand', 'germany', 'oem')",
        },
        country: {
          type: "string",
          description:
            "Optional destination country slug (thailand, germany, singapore, vietnam, indonesia, malaysia, philippines, united-states)",
        },
        locale: {
          type: "string",
          enum: ["en", "zh"],
          description: "Output language (default: en)",
        },
      },
    },
  },
  {
    name: "render_contract_template",
    description:
      "Customize one of Orbid's 20 cross-border contract starter templates with party names, territory, governing law, currency, and prevailing language. Returns Markdown draft, negotiation watchpoints, preparation checklist, and canonical Word/PDF builder URL.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description:
            "Template slug from list_contract_templates (e.g. 'bilingual-nda-nnn-template')",
        },
        locale: {
          type: "string",
          enum: ["en", "zh"],
          description: "Draft language (default: en)",
        },
        partyA: { type: "string", description: "Party A legal entity name" },
        partyB: { type: "string", description: "Party B legal entity name" },
        territory: { type: "string", description: "Target market or territory" },
        governingLaw: { type: "string", description: "Proposed governing law" },
        currency: { type: "string", description: "Contract currency (e.g. USD, EUR, SGD)" },
        prevailingLanguage: {
          type: "string",
          description: "Prevailing contract language",
        },
      },
      required: ["slug"],
    },
  },
  {
    name: "list_country_statutory_checklists",
    description:
      "Retrieve Orbid's verified primary-source Country x Contract statutory red-line checklists across Thailand, Germany, Singapore, Vietnam, Malaysia, Indonesia, Philippines, and United States with official legislation URLs.",
    inputSchema: {
      type: "object",
      properties: {
        country: {
          type: "string",
          description:
            "Optional country slug filter (thailand, germany, singapore, vietnam, indonesia, malaysia, philippines, united-states)",
        },
        contract: {
          type: "string",
          description:
            "Optional contract type filter (nda, distribution, employment, msa, dpa)",
        },
      },
    },
  },
  {
    name: "get_legal_benchmark",
    description:
      "Return the 2026 Cross-Border Legal & Statutory Benchmark dataset across 8 markets: entity capital rules, EOR statutory caps, 5-jurisdiction data breach clocks, SIAC/HKIAC/ICC/DIS institutional arbitration fee comparison, illustrative severance, and Incoterms 2020 matrix.",
    inputSchema: {
      type: "object",
      properties: {
        section: {
          type: "string",
          enum: ["all", "countries", "data_breach", "arbitration", "incoterms"],
          description: "Benchmark section to return (default: all)",
        },
        country: {
          type: "string",
          description: "Optional country slug filter for the countries section",
        },
      },
    },
  },
  {
    name: "find_orbid_resource",
    description:
      "Search across all Orbid templates, calculators, country statutory checklists, X-vs-Y comparisons, and glossary terms to find canonical interactive URLs on orbidlegal.com.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search keywords (e.g. 'HGB 89b', 'BOI', 'DDP', 'SIAC', 'severance')",
        },
        limit: {
          type: "number",
          description: "Maximum items to return (default: 10, max: 25)",
        },
      },
      required: ["query"],
    },
  },
];

export function loadCatalog(catalogPath = DEFAULT_CATALOG_PATH) {
  const raw = fs.readFileSync(catalogPath, "utf-8");
  return JSON.parse(raw);
}

function fillPlaceholders(text, fields) {
  return text
    .replaceAll("{{partyA}}", fields.partyA || "[Party A]")
    .replaceAll("{{partyB}}", fields.partyB || "[Party B]")
    .replaceAll("{{territory}}", fields.territory || "[Target Market]")
    .replaceAll("{{governingLaw}}", fields.governingLaw || "[Governing Law]")
    .replaceAll("{{currency}}", fields.currency || "[Currency]")
    .replaceAll(
      "{{prevailingLanguage}}",
      fields.prevailingLanguage || "[Prevailing Language]",
    );
}

export function executeTool(name, args = {}, catalog = loadCatalog()) {
  const safeArgs = args && typeof args === "object" ? args : {};

  switch (name) {
    case "list_contract_templates": {
      const q = String(safeArgs.query ?? "").trim().toLowerCase();
      const country = String(safeArgs.country ?? "").trim().toLowerCase();
      const locale = safeArgs.locale === "zh" ? "zh" : "en";

      const matches = catalog.templates.filter((tpl) => {
        if (country && !tpl.countryEditions.includes(country) && !tpl.relatedCountries.includes(country)) {
          return false;
        }
        if (!q) return true;
        const hay = [
          tpl.slug,
          tpl.category,
          tpl.en.shortLabel,
          tpl.en.h1,
          tpl.zh.shortLabel,
          tpl.zh.h1,
          ...tpl.relatedCountries,
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });

      const lines = [
        `Found ${matches.length} Orbid cross-border contract starter templates (${locale}):`,
        "",
        ...matches.map((tpl) => {
          const loc = tpl[locale];
          const url = locale === "zh" ? tpl.zhUrl : tpl.enUrl;
          const editions = tpl.countryEditions.length
            ? ` | Country editions: ${tpl.countryEditions.join(", ")}`
            : "";
          return `- \`${tpl.slug}\`: ${loc.shortLabel} (${url})${editions}`;
        }),
        "",
        `Scope notice: ${catalog.scopeNotice}`,
      ];
      return { text: lines.join("\n"), count: matches.length };
    }

    case "render_contract_template": {
      const slug = String(safeArgs.slug ?? "").trim();
      const locale = safeArgs.locale === "zh" ? "zh" : "en";
      const tpl = catalog.templates.find((item) => item.slug === slug);
      if (!tpl) {
        return {
          isError: true,
          text: `Unknown template slug "${slug}". Call list_contract_templates first to view valid slugs.`,
        };
      }
      const loc = tpl[locale];
      const fields = {
        partyA: String(safeArgs.partyA ?? tpl.defaults.partyA).trim(),
        partyB: String(safeArgs.partyB ?? tpl.defaults.partyB).trim(),
        territory: String(safeArgs.territory ?? tpl.defaults.territory).trim(),
        governingLaw: String(
          safeArgs.governingLaw ?? tpl.defaults.governingLaw,
        ).trim(),
        currency: String(safeArgs.currency ?? tpl.defaults.currency).trim(),
        prevailingLanguage: String(
          safeArgs.prevailingLanguage ?? tpl.defaults.prevailingLanguage,
        ).trim(),
      };
      const url = locale === "zh" ? tpl.zhUrl : tpl.enUrl;
      const mdLines = [
        `# ${loc.documentTitle}`,
        "",
        fillPlaceholders(loc.preamble, fields),
        "",
        ...loc.clauses.flatMap((cl, idx) => [
          `## ${idx + 1}. ${cl.heading}`,
          "",
          fillPlaceholders(cl.body, fields),
          "",
        ]),
        "## Negotiation Watchpoints",
        "",
        "| Clause | Counterparty Push | Counsel Verification |",
        "| :--- | :--- | :--- |",
        ...loc.negotiationRows.map(
          (row) => `| ${row.clause} | ${row.counterpartyAsk} | ${row.counselCheck} |`,
        ),
        "",
        "## Preparation Checklist",
        "",
        ...loc.preparationChecklist.map((item) => `- ${item}`),
        "",
        "## Interactive Word (.docx) & PDF Builder",
        "",
        `Customize and download as Word (.docx) or PDF: ${url}`,
        "",
        `Scope notice: ${catalog.scopeNotice}`,
      ];
      return { text: mdLines.join("\n") };
    }

    case "list_country_statutory_checklists": {
      const country = String(safeArgs.country ?? "").trim().toLowerCase();
      const contract = String(safeArgs.contract ?? "").trim().toLowerCase();

      const matches = catalog.checklists.filter((item) => {
        if (country && item.country !== country) return false;
        if (contract && item.contract !== contract) return false;
        return true;
      });

      const lines = [
        `Found ${matches.length} verified primary-source statutory checklists:`,
        "",
        ...matches.flatMap((item) => [
          `### ${item.h1} (${item.url})`,
          `Raw Markdown: ${item.markdownUrl}`,
          ...item.redLines.map(
            (rl) => `- ${rl.title}: ${rl.rule} (Source: ${rl.sourceName} - ${rl.sourceUrl})`,
          ),
          "",
        ]),
        `Scope notice: ${catalog.scopeNotice}`,
      ];
      return { text: lines.join("\n"), count: matches.length };
    }

    case "get_legal_benchmark": {
      const section = String(safeArgs.section ?? "all");
      const country = String(safeArgs.country ?? "").trim().toLowerCase();
      const bench = catalog.benchmark;

      const payload = {
        canonicalUrl: bench.canonicalUrl,
        jsonEndpoint: `${catalog.primarySite}/benchmark/data.json`,
        markdownEndpoint: `${catalog.primarySite}/benchmark/index.md`,
        generatedAt: bench.generatedAt,
        scopeNotice: catalog.scopeNotice,
      };

      if (section === "all" || section === "countries") {
        payload.countries = country
          ? bench.countries.filter((c) => c.country === country)
          : bench.countries;
      }
      if (section === "all" || section === "data_breach") {
        payload.breachDeadlines = bench.breachDeadlines;
      }
      if (section === "all" || section === "arbitration") {
        payload.arbitration = bench.arbitrationByDisputeAmount;
      }
      if (section === "all" || section === "incoterms") {
        payload.incoterms = bench.incoterms;
      }

      return { text: JSON.stringify(payload, null, 2) };
    }

    case "find_orbid_resource": {
      const q = String(safeArgs.query ?? "").trim().toLowerCase();
      const limit = Math.min(25, Math.max(1, Number(safeArgs.limit ?? 10) || 10));
      const tokens = q.split(/\s+/).filter(Boolean);

      const scored = catalog.resources
        .map((item) => {
          const hay = `${item.title} ${item.zhTitle} ${item.keywords} ${item.path}`.toLowerCase();
          const score = tokens.reduce(
            (acc, tok) => (hay.includes(tok) ? acc + 1 : acc),
            0,
          );
          return { item, score };
        })
        .filter((entry) => (tokens.length === 0 ? true : entry.score > 0))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);

      const lines = [
        `Matched ${scored.length} Orbid resources for "${q}":`,
        "",
        ...scored.map(
          ({ item }) =>
            `- [${item.kind}] ${item.title} / ${item.zhTitle}: ${catalog.primarySite}${item.path}`,
        ),
        "",
        `Full benchmark: ${catalog.primarySite}/benchmark`,
        `Scope notice: ${catalog.scopeNotice}`,
      ];
      return { text: lines.join("\n"), count: scored.length };
    }

    default:
      return {
        isError: true,
        text: `Unknown tool: ${name}`,
      };
  }
}

export function handleMcpRequest(msg, catalog = loadCatalog()) {
  if (!msg || typeof msg !== "object") {
    return {
      jsonrpc: "2.0",
      id: null,
      error: { code: -32600, message: "Invalid Request" },
    };
  }

  const { id, method, params } = msg;

  // Notifications have no id and expect no response
  if (id === undefined && typeof method === "string" && method.startsWith("notifications/")) {
    return null;
  }

  switch (method) {
    case "initialize":
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO,
        },
      };
    case "ping":
      return { jsonrpc: "2.0", id, result: {} };
    case "tools/list":
      return { jsonrpc: "2.0", id, result: { tools: MCP_TOOLS } };
    case "tools/call": {
      const toolName = params?.name;
      const toolArgs = params?.arguments ?? {};
      const out = executeTool(toolName, toolArgs, catalog);
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: out.text }],
          isError: Boolean(out.isError),
        },
      };
    }
    default:
      return {
        jsonrpc: "2.0",
        id: id ?? null,
        error: { code: -32601, message: `Method not found: ${String(method)}` },
      };
  }
}

function runCli(argv) {
  const catalog = loadCatalog();
  if (argv.includes("--help") || argv.includes("-h")) {
    console.log(`orbid-legal-mcp v${SERVER_INFO.version}`);
    console.log("Usage:");
    console.log("  orbid-legal-mcp                          Run MCP stdio server");
    console.log("  orbid-legal-mcp --list-templates [query] List 20 contract starter templates");
    console.log("  orbid-legal-mcp --template <slug>        Render starter template Markdown");
    console.log("  orbid-legal-mcp --benchmark [section]    Print 2026 8-country benchmark JSON");
    console.log("  orbid-legal-mcp --search <query>         Search all Orbid legal resources");
    return true;
  }
  const listIdx = argv.indexOf("--list-templates");
  if (listIdx !== -1) {
    const query = argv[listIdx + 1] && !argv[listIdx + 1].startsWith("--") ? argv[listIdx + 1] : "";
    console.log(executeTool("list_contract_templates", { query }, catalog).text);
    return true;
  }
  const tplIdx = argv.indexOf("--template");
  if (tplIdx !== -1 && argv[tplIdx + 1]) {
    console.log(executeTool("render_contract_template", { slug: argv[tplIdx + 1] }, catalog).text);
    return true;
  }
  const benchIdx = argv.indexOf("--benchmark");
  if (benchIdx !== -1) {
    const section = argv[benchIdx + 1] && !argv[benchIdx + 1].startsWith("--") ? argv[benchIdx + 1] : "all";
    console.log(executeTool("get_legal_benchmark", { section }, catalog).text);
    return true;
  }
  const searchIdx = argv.indexOf("--search");
  if (searchIdx !== -1 && argv[searchIdx + 1]) {
    console.log(executeTool("find_orbid_resource", { query: argv.slice(searchIdx + 1).join(" ") }, catalog).text);
    return true;
  }
  return false;
}

function startStdioServer() {
  const catalog = loadCatalog();
  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
  });

  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      process.stdout.write(
        `${JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } })}\n`,
      );
      return;
    }
    const response = handleMcpRequest(parsed, catalog);
    if (response !== null) {
      process.stdout.write(`${JSON.stringify(response)}\n`);
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const handled = runCli(process.argv.slice(2));
  if (!handled) {
    startStdioServer();
  }
}
