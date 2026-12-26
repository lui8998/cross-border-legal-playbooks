# Germany GDPR DPA (AVV) & Cross-Border Transfer Checklist

- Canonical HTML (EN): https://orbidlegal.com/to/germany/dpa
- Canonical HTML (ZH): https://orbidlegal.com/zh/to/germany/dpa
- Market Coverage: Active coverage
- Matched Free Tool: https://orbidlegal.com/tools/data-breach-deadline
- Fixed-Fee Scoping: https://orbidlegal.com/quote?matter=contracts&to=germany&category=data-privacy
- Last Verified: 2026-11-27

## What to gather for a Germany DPA review

- **Draft and annexes**. Collect the AVV, processing description, security measures and current transfer annexes.
- **Subprocessors and remote access**. List subprocessors and mark the locations from which they or support teams access personal data.
- **Return and deletion**. Provide the existing return and deletion terms, including backup retention and how deletion is confirmed.

## Entity Summary

For a German DPA review, identify who processes data on the controller’s behalf, when the processor escalates a breach, and whether overseas access is a restricted transfer. Check separately whether the German BDSG requires a data protection officer.

## Mandatory-Law Red Lines

### 1. GDPR Article 28(3) mandatory AVV processor clauses

- Statutory Rule: Where a processor acts on behalf of a controller, a written contract or other legal act under EU or Member State law must bind the processor to the controller and specify the required terms.
- Commercial Action: Attach concrete Technical and Organizational Measures (Annex II) and a clean sub-processor notice/objection window so enterprise security teams sign off quickly.
- Primary Source: [EUR-Lex (Official Journal of the European Union): Regulation (EU) 2016/679 (GDPR) Article 28](https://eur-lex.europa.eu/eli/reg/2016/679/oj)
- Verified: 2026-11-27

### 2. EU SCCs (2021/914) + Transfer Impact Assessment (Schrems II)

- Statutory Rule: A transfer under GDPR Chapter V occurs when an exporter subject to the GDPR for the processing makes personal data available to a separate controller or processor in a third country. Same-entity remote access alone does not meet that test. If Chapter V applies, check for an adequacy decision or another valid transfer mechanism. For eligible transfers using EU SCCs, assess and document the risks and any necessary additional safeguards.
- Commercial Action: Select the right SCC module (Module 2 C2P or Module 3 P2P), align Annex I/II/III with real data flows, and prepare a concise TIA pack upfront.
- Primary Source: [European Commission: Implementing Decision (EU) 2021/914 — Standard Contractual Clauses](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj)
- Verified: 2026-11-27

### 3. GDPR Article 33 72-hour supervisory breach clock

- Statutory Rule: The controller must notify the competent authority without undue delay and, where feasible, within 72 hours of awareness unless risk to people’s rights and freedoms is unlikely. Give reasons with a late notice. The processor must notify the controller without undue delay after becoming aware.
- Commercial Action: Define who alerts the controller as soon as the processor becomes aware of the breach and how to send further details as they become available.
- Primary Source: [European Data Protection Board (EDPB): EDPB Guidelines 9/2022 on Personal Data Breach Notification](https://www.edpb.europa.eu/system/files/documents/2023-04/edpb_guidelines_202209_personal_data_breach_notification_v2.0_en.pdf)
- Verified: 2026-11-27

### 4. German BDSG Section 38 20-person DPO requirement

- Statutory Rule: Unlike the broader EU baseline, Germany mandates appointing a formal Data Protection Officer (Datenschutzbeauftragter) once at least 20 people regularly process personal data automatically.
- Commercial Action: Track German entity headcount against the 20-person threshold and verify whether an Article 27 EU Representative is needed for non-EU vendors.
- Primary Source: [Federal Ministry of Justice (BMJ — Gesetze im Internet): Bundesdatenschutzgesetz (BDSG) § 38](https://www.gesetze-im-internet.de/bdsg_2018/__38.html)
- Verified: 2026-11-27

## Domestic Intuition vs Destination Statutory Reality

| Clause or Issue | Common Assumption | Local Mandatory Rule | Negotiation & Matter Pack Fallback |
| :--- | :--- | :--- | :--- |
| Claiming EU hosting alone avoids GDPR Chapter V transfers | Putting AWS servers in Frankfurt means no SCCs or TIA are required. | A transfer under GDPR Chapter V occurs when an exporter subject to the GDPR for the processing makes personal data available to a separate controller or processor in a third country. Same-entity remote access alone does not meet that test. | Pair Frankfurt hosting with Module 2/3 EU SCCs, role-based access controls, and a documented TIA. |
| Accepting uncapped DPA data-breach liability | Signing the buyer's German AVV keeps the MSA general cap intact. | German enterprise DPAs frequently carve data breaches completely out of the MSA cap or leave liability uncapped under BGB/GDPR Art. 82. | Explicitly link the DPA to a calibrated Super Cap (for example 2x–3x ARR) compliant with BGB § 307. |
| Agreeing to unannounced on-site factory or HQ audits | Standard audit clauses are never exercised in practice. | Unrestricted physical audit rights create security conflicts with multi-tenant SaaS operations and other clients' confidentiality. | Replace open physical access with annual third-party security reports first, and on-site audits only for unresolved material concerns at customer expense. |
| Treating a suspected incident as a confirmed breach | An initial alert always establishes a breach. | Define when the processor has become aware of a personal data breach. | Define who alerts the controller as soon as the processor becomes aware of the breach and how to send further details as they become available. |

## Key Questions & Direct Answers

### If our servers sit in Frankfurt, do Chinese or US engineers accessing them still need EU SCCs?

A transfer under GDPR Chapter V occurs when an exporter subject to the GDPR for the processing makes personal data available to a separate controller or processor in a third country. Same-entity remote access alone does not meet that test. If Chapter V applies, check for an adequacy decision or another valid transfer mechanism. For eligible transfers using EU SCCs, assess and document the risks and any necessary additional safeguards.

### How fast must a data processor notify a German controller of a personal data breach?

The controller must notify the competent authority without undue delay and, where feasible, within 72 hours of awareness unless risk to people’s rights and freedoms is unlikely. Give reasons with a late notice. The processor must notify the controller without undue delay after becoming aware.

### When is a German subsidiary legally required to appoint a Data Protection Officer?

Under BDSG Section 38, a German entity must appoint a DPO whenever at least 20 employees regularly engage in automated processing of personal data—a much lower threshold than general GDPR defaults.

### Can DPA liability be capped under German law?

Yes, provided the cap is drafted cleanly under BGB Section 307 (carving out intent, gross negligence, injury, and core duties) and tied transparently into the main MSA liability framework—commonly structured as a dedicated Data Protection Super Cap.

## Chinese Executive Summary (中文核心结论)

向德国企业客户交付 SaaS、云端硬件或技术服务，必须配备符合 GDPR 第 28 条的数据处理协议（AVV）、可执行的数据泄露通报机制（配合控制者 72 小时第 33 条法定时限），并在涉及国内或非欧盟远程运维访问时配套欧盟标准合同条款（SCCs 2021/914）及传输影响评估（TIA），同时核验德国 BDSG 第 38 条 20 人 DPO 门槛。Orbid 在德国常态化覆盖市场提供固定费用事项包，由德国持牌律师独立把关。

## Scope & Legal Responsibility Boundary

- GDPR Article 28 AVV drafting or German buyer DPA redlining
- EU SCCs Module 2/3 configuration plus Transfer Impact Assessment checklist
- DPA liability Super Cap integration aligned with MSA and BGB § 307
- 24–48h breach workflow alignment and licensed German counsel sign-off

Germany is a live corridor; Orbid locks fixed-fee scope before work starts while independent licensed German Rechtsanwälte review and carry professional responsibility.

Legal notice: This checklist is an operational reference only and does not constitute legal advice or create an attorney-client relationship. Licensed local counsel independently review and carry professional responsibility for escalated matters.
