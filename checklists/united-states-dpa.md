# United States DPA: CCPA/CPRA, State Privacy & HIPAA Guide

- Canonical HTML (EN): https://orbidlegal.com/to/united-states/dpa
- Canonical HTML (ZH): https://orbidlegal.com/zh/to/united-states/dpa
- Market Coverage: Scoped per matter (local counsel confirmed upfront)
- Matched Free Tool: https://orbidlegal.com/tools/data-breach-deadline
- Fixed-Fee Scoping: https://orbidlegal.com/quote?matter=contracts&to=united-states&category=data-privacy
- Last Verified: 2026-11-28

## Entity Summary

A US DPA should reflect the applicable state and federal rules and the parties’ roles. In California, service provider or contractor status depends on the required contract terms and actual processing. If those criteria are unmet, assess third-party disclosures and the statutory definitions of sale and sharing.

## Mandatory-Law Red Lines

### 1. California CCPA/CPRA mandatory service-provider terms (Cal. Civ. Code § 1798.100)

- Statutory Rule: To avoid reclassifying B2B data disclosures as a regulated 'sale' or 'sharing' under CPRA, the DPA must expressly specify the limited business purpose, ban retaining/using/disclosing personal information outside the contract, prohibit combining consumer data across clients, and grant audit plus unauthorized-use remediation rights.
- Commercial Action: Add a dedicated California CPRA Service Provider Exhibit containing every statutory Cal. Civ. Code § 1798.100(d) and § 1798.140(ag) covenant.
- Primary Source: [California Legislative Information: California Civil Code § 1798.100 & § 1798.140 (CCPA/CPRA)](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1798.100.)
- Verified: 2026-11-28

### 2. Multi-state US processor statutes (Virginia, Colorado, Texas, Connecticut & peers)

- Statutory Rule: Over a dozen US states (including VCDPA, CPA, TDPSA, and CTDPA) mandate written controller-processor contracts covering processing instructions, confidentiality, return or deletion at exit, subprocessor objection notice, and assistance with data protection assessments (DPIAs).
- Commercial Action: Build a unified US State Privacy Addendum mapping common processor duties across CPRA and active state laws instead of signing conflicting state-by-state riders.
- Primary Source: [California Privacy Protection Agency (CPPA): California CCPA Regulations, §§ 7050–7053](https://cppa.ca.gov/regulations/pdf/ccpa_statute_eff_20260101.pdf)
- Verified: 2026-11-28

### 3. 50-state breach notification windows & FTC Section 5 security enforcement

- Statutory Rule: State breach laws vary in trigger, timing and recipients. Separately, the FTC can bring enforcement actions under FTC Act Section 5 for unfair or deceptive security practices.
- Commercial Action: Map breach duties by applicable state, sector and role. Record the trigger, recipient and statutory deadline for each duty, and set a vendor escalation window that lets the customer comply.
- Primary Source: [Federal Trade Commission (FTC): Privacy and Security Enforcement](https://www.ftc.gov/news-events/topics/protecting-consumer-privacy-security/privacy-security-enforcement)
- Supporting guidance: [FTC Data Breach Response Guide](https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business)
- Verified: 2026-11-28

### 4. Federal sectoral rules (HIPAA BAA, GLBA) & DOJ Bulk Sensitive Data Rule

- Statutory Rule: A HIPAA business associate generally needs a written arrangement with the covered entity or upstream business associate that satisfies 45 CFR § 164.504(e), subject to applicable exceptions. A DPA may incorporate the required BAA terms. Separately, assess whether cross-border access triggers the DOJ Data Security Program under 28 CFR Part 202.
- Commercial Action: Prohibit customers from uploading PHI or regulated financial records unless a separate HIPAA BAA or GLBA addendum is signed, and screen cross-border engineering access against 28 CFR Part 202 thresholds.
- Primary Source: [U.S. Department of Health and Human Services (HHS): HIPAA Business Associate Contracts (45 CFR § 164.504)](https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html)
- Supporting authority: [U.S. Department of Justice Data Security Program](https://www.justice.gov/nsd/data-security)
- Verified: 2026-11-28

## Domestic Intuition vs Destination Statutory Reality

| Clause or Issue | Common Assumption | Local Mandatory Rule | Negotiation & Matter Pack Fallback |
| :--- | :--- | :--- | :--- |
| Sending an EU-only GDPR DPA to a California enterprise buyer | GDPR is the strictest global standard, so it automatically covers US privacy. | EU GDPR templates omit California's mandatory 'no selling or sharing' and 'no cross-client data combining' statutory language under Cal. Civ. Code § 1798.100(d). | Attach a tailored US State Privacy & CPRA Service Provider Schedule alongside EU SCCs. |
| Accepting a '24-hour notification upon any suspected security event' clause | Fast incident reporting reassures enterprise procurement teams. | Triggering 24-hour legal breach clocks on unverified alerts causes constant technical defaults and premature admissions discoverable in US class actions. | Map breach duties by applicable state, sector and role. Record the trigger, recipient and statutory deadline for each duty, and set a vendor escalation window that lets the customer comply. |
| Allowing unrestricted AI model training on customer data inside a US DPA | Aggregated usage analytics automatically cover LLM fine-tuning. | Training shared models on personal data violates CPRA's strict business-purpose boundary and can turn a SaaS vendor into a third-party 'buyer' of personal data. | Limit vendor analytics strictly to genuinely de-identified or aggregated telemetry meeting Cal. Civ. Code § 1798.140(m) standards. |
| Handling healthcare client data under a standard SaaS DPA without a HIPAA BAA | Strong encryption and a signed DPA satisfy US hospital privacy rules. | A HIPAA business associate generally needs a written arrangement with the covered entity or upstream business associate that satisfies 45 CFR § 164.504(e), subject to applicable exceptions. A DPA may incorporate the required BAA terms. | Include a clear prohibited-data clause barring PHI unless an executed HIPAA BAA is in place. |

## Key Questions & Direct Answers

### Does an EU GDPR DPA automatically comply with California's CCPA/CPRA?

A US DPA should reflect the applicable state and federal rules and the parties’ roles. In California, service provider or contractor status depends on the required contract terms and actual processing. If those criteria are unmet, assess third-party disclosures and the statutory definitions of sale and sharing.

### Can a SaaS vendor use customer data to train AI models under a US DPA?

Not with identifiable personal information unless separately authorized outside service-provider status. Vendors should restrict product-improvement use strictly to data de-identified under Cal. Civ. Code § 1798.140(m) with public re-identification bans.

### Does the US have a single 72-hour federal breach notification deadline like the GDPR?

Map breach duties by applicable state, sector and role. Record the trigger, recipient and statutory deadline for each duty, and set a vendor escalation window that lets the customer comply.

### When is a HIPAA Business Associate Agreement (BAA) required?

A HIPAA business associate generally needs a written arrangement with the covered entity or upstream business associate that satisfies 45 CFR § 164.504(e), subject to applicable exceptions. A DPA may incorporate the required BAA terms.

## Chinese Executive Summary (中文核心结论)

美国数据处理协议须按适用的州法、联邦法及双方角色起草。在加州，服务提供商或承包商身份取决于法定合同条款和实际处理行为。不符合条件时，应按法定出售、共享定义评估第三方披露。

## Scope & Legal Responsibility Boundary

- California CCPA/CPRA Cal. Civ. Code § 1798.100(d) Service Provider & multi-state US privacy exhibit
- Realistic breach-notification, subprocessor, and AI/de-identification carve-out redlining
- HIPAA BAA boundary, FTC Section 5 security schedule calibration, and DOJ 28 CFR Part 202 check
- US DPA liability super-cap alignment reviewed by licensed US privacy counsel

The United States is a listed destination scoped per matter; Orbid confirms fixed fees and the independent licensed US attorney before starting.

Legal notice: This checklist is an operational reference only and does not constitute legal advice or create an attorney-client relationship. Licensed local counsel independently review and carry professional responsibility for escalated matters.
