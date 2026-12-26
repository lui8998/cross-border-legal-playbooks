# Singapore Data Processing Agreement (DPA) checklist

- Canonical HTML (EN): https://orbidlegal.com/to/singapore/dpa
- Canonical HTML (ZH): https://orbidlegal.com/zh/to/singapore/dpa
- Market Coverage: Scoped per matter (local counsel confirmed upfront)
- Matched Free Tool: https://orbidlegal.com/tools/data-breach-deadline
- Fixed-Fee Scoping: https://orbidlegal.com/quote?matter=contracts&to=singapore&category=data-privacy
- Last Verified: 2026-11-27

## What to gather for a Singapore DPA

- **Draft and subprocessors**. Send the draft DPA, its current annexes and the list of vendors and services they perform.
- **Access from abroad**. Identify where data is hosted, backed up or accessed remotely, and by which teams.
- **Return and deletion**. Share the exit procedure, return format, deletion schedule and backup exceptions.
- **Incident support**. Name the incident contacts and gather the escalation process, log access and notification terms.

## Entity Summary

Processing personal data in Singapore under a Data Intermediary DPA requires aligning with the Personal Data Protection Act 2012 (PDPA): data intermediaries must notify the organization without undue delay (usually 24 hours contractually) so the organization meets its 30-day assessment and 3-calendar-day PDPC reporting clock once a breach causes significant harm or hits 500+ individuals, while overseas transfers require comparable-protection contracts. Orbid scopes Singapore DPAs upfront as Fixed-Fee Matter Packs with licensed local counsel confirmed per matter.

## Mandatory-Law Red Lines

### 1. PDPA Sections 26C–26E 30-day assessment & 3-calendar-day PDPC clock

- Statutory Rule: Once there are credible grounds to believe a breach occurred, assess promptly. PDPC guidance generally expects assessment within 30 calendar days. For a notifiable breach, notify the PDPC as soon as practicable and by the end of the third calendar day after the determination day. Significant harm or significant scale, including likely harm or scale, can trigger PDPC notice. The PDPA excludes specified unauthorized acts confined to one organization. Where individual notice is required, give it as soon as practicable at the same time as or after notifying PDPC.
- Commercial Action: Align DPA incident clauses to a 24–36 hour confirmed-incident notice to the controller and define joint forensic cooperation clearly.
- Primary Source: [Personal Data Protection Commission Singapore (PDPC): PDPA Sections 26C and 26D & Mandatory Data Breach Notification](https://www.pdpc.gov.sg/-/media/Files/PDPC/PDF-Files/Other-Guides/Guide-on-Managing-and-Notifying-Data-Breaches-under-the-PDPA-15-Mar-2021.pdf)
- Verified: 2026-11-27

### 2. Significant-scale threshold (>= 500 individuals) & significant-harm list

- Statutory Rule: Notify the PDPC if the breach causes or is likely to cause significant harm, or is or is likely to be of significant scale, including when it affects at least 500 individuals. Section 26B(4) excludes specified unauthorised access, collection, use, disclosure, copying or modification confined to one organisation.
- Commercial Action: Map data fields in the DPA schedule to isolate whether NRIC or financial identifiers are processed and minimize unnecessary sensitive-field storage.
- Primary Source: [Singapore Statutes Online (AGC): Personal Data Protection (Notification of Data Breaches) Regulations 2021](https://sso.agc.gov.sg/)
- Verified: 2026-11-27

### 3. PDPA Section 26 Transfer Limitation Obligation

- Statutory Rule: Transferring personal data outside Singapore (including remote access by overseas engineering teams) requires legally enforceable obligations ensuring a standard of protection comparable to the PDPA.
- Commercial Action: Incorporate ASEAN Model Contractual Clauses (MCCs) or PDPA-tailored binding transfer addenda alongside technical encryption controls.
- Primary Source: [Personal Data Protection Commission Singapore (PDPC): PDPA Transfer Limitation Obligation & ASEAN MCCs](https://www.pdpc.gov.sg/)
- Verified: 2026-11-27

### 4. Section 48J enhanced financial penalty (up to 10% Singapore turnover)

- Statutory Rule: PDPC may impose financial penalties up to S$1 million, or up to 10% of annual Singapore turnover for organizations whose local annual turnover exceeds S$10 million.
- Commercial Action: Pair strict Protection and Retention obligations (PDPA Sections 24 & 25—which apply directly to Data Intermediaries) with a balanced MSA/DPA Super Cap.
- Primary Source: [Singapore Statutes Online (AGC): Personal Data Protection Act 2012 Section 48J](https://sso.agc.gov.sg/)
- Verified: 2026-11-27

## Domestic Intuition vs Destination Statutory Reality

| Clause or Issue | Common Assumption | Local Mandatory Rule | Negotiation & Matter Pack Fallback |
| :--- | :--- | :--- | :--- |
| Reusing a GDPR DPA verbatim without Singapore PDPA terminology | GDPR is stricter so a European DPA automatically covers Singapore. | Singapore uses distinct statutory concepts (Data Intermediary, 3 calendar days vs 72 hours, >=500 scale rule, NRIC advisory rules, and ASEAN MCCs rather than EU SCCs). | Attach a crisp Singapore PDPA Addendum mapping Data Intermediary duties, 3-day reporting support, and PDPA transfer clauses. |
| Confusing 3 calendar days with 3 business days | Weekends and public holidays pause the PDPC notification clock. | PDPA counts 3 calendar days (including weekends) starting the day after determining the breach is notifiable. | Verify multi-jurisdiction breach clocks with our free Data Breach Deadline Calculator and set 24/7 incident escalation contacts. |
| Assuming Data Intermediaries have zero direct PDPA liability | Only the customer controller faces PDPC enforcement. | Under PDPA Section 4(2), Data Intermediaries remain directly liable to PDPC for the Protection Obligation (s.24), Retention Limitation (s.25), and Data Breach Notification to the organization (s.26C(3)). | Document reasonable security arrangements and automatic retention-deletion schedules directly inside the DPA. |
| Collecting full NRIC numbers inside SaaS onboarding logs | National ID numbers make KYC easier across APAC. | PDPC strictly restricts collecting or retaining full NRIC numbers unless required by law or high-fidelity identity verification, and the breach rules assess prescribed combinations of data and circumstances. | Avoid collecting full NRIC numbers or use masked/last-4 formats where permitted. |

## Key Questions & Direct Answers

### How does Singapore PDPA 3-calendar-day breach reporting differ from GDPR 72 hours?

Once there are credible grounds to believe a breach occurred, assess promptly. PDPC guidance generally expects assessment within 30 calendar days. For a notifiable breach, notify the PDPC as soon as practicable and by the end of the third calendar day after the determination day. Significant harm or significant scale, including likely harm or scale, can trigger PDPC notice. The PDPA excludes specified unauthorized acts confined to one organization. Where individual notice is required, give it as soon as practicable at the same time as or after notifying PDPC.

### Can a SaaS vendor rely solely on its EU GDPR DPA for Singapore enterprise clients?

Using an unmodified GDPR DPA leaves gaps around Singapore PDPA Data Intermediary terminology, Section 26 overseas transfer obligations, and the 500-individual / NRIC breach rules. Adding a concise Singapore PDPA schedule closes enterprise procurement objections cleanly.

### Are Data Intermediaries directly regulated by Singapore PDPC?

Yes. While Data Intermediaries are exempt from several general obligations when acting solely under a written contract, they remain directly bound by the Protection Obligation (s.24), Retention Limitation Obligation (s.25), and mandatory breach notification to the organization (s.26C(3)).

### What transfer mechanism works best for transferring Singapore personal data to overseas R&D teams?

Singapore PDPA Section 26 permits transfers backed by legally enforceable obligations providing comparable protection—commonly implemented via the ASEAN Model Contractual Clauses (MCCs) or a PDPA-tailored binding transfer addendum.

## Chinese Executive Summary (中文核心结论)

在新加坡作为数据中介（Data Intermediary）处理个人数据，必须符合《2012 年个人数据保护法》（PDPA）：一旦发现疑似泄露，数据中介须无不当延误通知客户，以支持客户完成 30 天评估并在触及 500 人规模或重大损害清单时于 3 个自然日内向 PDPC 通报；向境外传输数据则须签署具同等保护效力的合同条款（如东盟 MCCs）。Orbid 在新加坡按单评估市场提供固定费用事项包并确认当地持牌律师把关。

## Scope & Legal Responsibility Boundary

- Singapore PDPA Data Intermediary DPA or GDPR-to-PDPA regional addendum
- 30-day assessment and 3-calendar-day PDPC breach support clause drafting
- PDPA Section 26 overseas transfer clauses (ASEAN MCCs alignment)
- Protection/Retention schedules and licensed Singapore counsel review

Singapore is a listed destination; Orbid agrees fixed-fee scope upfront and confirms independent licensed Singapore counsel per matter.

Legal notice: This checklist is an operational reference only and does not constitute legal advice or create an attorney-client relationship. Licensed local counsel independently review and carry professional responsibility for escalated matters.
