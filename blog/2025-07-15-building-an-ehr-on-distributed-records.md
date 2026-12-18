---
title: 'Building an EHR on Distributed Records'
slug: building-an-ehr-on-distributed-records
date: 2025-07-15
authors: [logicallymagic]
tags: [iehr, healthcare, interoperability]
image: /img/blog/building-an-ehr-on-distributed-records.jpg
description: 'Healthcare delivery is distributed; most records are not. Here is what a distributed electronic health record architecture looks like — and why it changes what organizations can build.'
---

![Building an EHR on Distributed Records](/img/blog/building-an-ehr-on-distributed-records.jpg)

Walk into any clinic, lab, pharmacy, or specialist office and you will see the same patient. Each of those organizations holds a slice of that person's health story: a test result here, a prescription there, a referral elsewhere. Care is delivered across a network of participants. The record that is supposed to describe it often lives in a single silo.

**iEHR** is built on the opposite assumption: the record should be distributed the way care is.

<!-- truncate -->

## The mismatch

Most electronic health record systems are centralized: one database, one vendor, one organization. That design worked when care was delivered by a hospital. It fits poorly when a patient's care is spread across clinics, labs, pharmacies, specialists, and telehealth services.

The symptoms are familiar:

- **Fragmented history.** Each participant sees only its own slice. Clinicians ask the patient to repeat what they already told someone else.
- **Integration projects.** Connecting a new participant means a bespoke interface project, often months long.
- **Duplicated records.** The same patient is re-registered at each site.
- **New services spawn new silos.** A telehealth offering builds its own record instead of using the existing one.

The root cause is architectural: a record designed for one organization cannot easily serve a network of them.

## The interoperability standards that matter

Healthcare is not short of standards. Any distributed record has to speak the ones that participants actually use — and the landscape is worth knowing.

**HL7 FHIR** (Fast Healthcare Interoperability Resources) is the dominant modern standard for exchanging healthcare data. It defines a set of **resources** — `Patient`, `Practitioner`, `Observation`, `MedicationRequest`, `DiagnosticReport`, `Condition`, and many more — and access patterns over a RESTful API, with XML and JSON representations. FHIR is now at Release 5, and its adoption is broad across clinics, hospitals, labs, and national programmes.

**HL7 v2** remains widespread for messaging between systems, particularly in hospital environments, and will coexist with FHIR for a long time. A distributed record has to handle both.

**DICOM** covers medical imaging. **ICD** and **SNOMED CT** cover diagnoses and clinical terminology; **LOINC** covers lab observations. A useful record links data to these terminologies so that a lab result means the same thing across providers.

For a distributed record, FHIR is the natural integration surface: resources give a shared vocabulary, the REST API gives a consistent access model, and the resource references (`Patient`, `Encounter`, `Organization`) naturally express the relationships care actually has.

## What a distributed record means

A distributed healthcare record treats the patient's history as a shared, coherent resource that multiple participants read and write — without forcing everyone through one central bottleneck.

That implies several properties:

- **One patient identity** across participants.
- **Shared access semantics** — who may read and write which fields.
- **Interoperability as the default**, so a new participant can join without a custom integration.
- **A delivery layer** on top, so new healthcare products and services can run on the same record.

In other words: the record is infrastructure, and the products are applications on top of it.

## Identity and consent are the hard parts

Architecture diagrams make distribution look easy. Two problems are genuinely hard in healthcare: **identity** and **consent**.

**Identity.** A patient may appear in multiple systems under different identifiers, names, and dates of birth. Matching records across participants — patient identity resolution — is a real engineering and safety problem. Linking the wrong records is not a data-quality bug; it is a clinical risk.

A distributed record needs an identifier strategy that is stable across participants, with careful matching rules and human review for ambiguous cases.

**Consent.** Who may access a patient's record, and under what conditions, is regulated differently across jurisdictions. Some systems rely on patient consent for sharing; others operate under implied consent for treatment; mental-health and substance-use records often have additional protections.

A distributed record has to make consent a first-class part of access — not an afterthought — so that access can be granted, restricted, and audited per patient and per category of data.

## Launching products on one record

Once the record is shared, the interesting question becomes what you can build on it.

A telehealth service, a remote-monitoring programme, a specialized clinic — each needs to see the patient's history and contribute to it. With a distributed record, those offerings reuse the record instead of spawning new silos. The platform becomes the place where healthcare products share a foundation.

That is a meaningful change for institutions. Instead of each new service being a separate records project, it becomes a product on a common platform.

It also changes the economics of partnership. In many healthcare organizations, interoperability is a programme: interfaces to build, standards to map, partners to connect. A distributed record that already speaks the ecosystem means partnership deals move from legal review to production quickly, because the technical work is largely done.

## The privacy and regulatory environment

Healthcare data is governed by the strictest privacy regimes in any sector, and those rules shape what a distributed record must do.

In the United States, **HIPAA** sets privacy and security requirements for protected health information, with rules governing how data can be used and disclosed. In Canada, provincial health privacy legislation governs the same territory. In the European Union, the **GDPR** treats health data as a special category with heightened protections. In Australia, the **My Health Records Act** and related privacy law apply.

The practical requirements these impose are consistent:

- **Access controls** that limit who can see which records, and for what purpose.
- **Audit trails** that record who accessed what, and when — for both clinical and regulatory oversight.
- **Data minimization** — sharing only the data required for the purpose.
- **Breach notification** obligations when data is improperly accessed.

That is why the "mandatory tenant isolation" and "complete audit trail" properties that Health8 inherits from Sentin8 are not optional features in healthcare — they map directly to regulatory obligations.

## The delivery layer

A distributed record is infrastructure, but healthcare organizations care about the products they deliver on top of it.

A delivery layer lets new services — telehealth, remote monitoring, specialised clinics, care coordination — run on the shared record. The record supplies the patient's history and the access model; the delivery layer supplies the workflow.

That separation matters because it changes the cost of launching a new service. Instead of a new records project, the new service is a product on a platform that already has the patient and the data.

## Production, not theory

Architecture claims are cheap in healthcare; what matters is whether the system is running with real institutions.

iEHR is deployed with healthcare organizations — production software rather than a concept — and is designed to help deliver any healthcare product or service on one distributed record.

## The Sentin8 connection

Healthcare data has the highest confidentiality bar of any domain. A tenancy leak is not a bug; it is an existential event.

**Health8**, the healthcare vertical of the Sentin8 platform currently in design, brings the same foundations as the rest of the portfolio: zero-static-secret security, mandatory tenant isolation, and live authorization. Because isolation is architectural, those properties are facts rather than configuration.

For organizations already running other Sentin8 verticals, healthcare workflows inherit the same identity plane, policy engine, and audit store — one security review, many products.

## What to look for in a distributed EHR

For organizations evaluating a distributed record platform:

1. **Is it actually distributed**, or a central database behind an API?
2. **Is patient identity shared** across participants cleanly?
3. **Can new products launch** on the existing record, or does each need its own store?
4. **Is interoperability native** rather than a set of bespoke interfaces?
5. **Is it in production** with real institutions?

## Sources

- iEHR documentation: [iEHR — a distributed healthcare platform](/products/ai/iehr)
- iEHR site: [iehr.ai](https://www.iehr.ai/)
- Health8 documentation: [Health8 — healthcare](/products/sentin8-platform/health8)
- Sentin8 platform: [sentin8.dev](https://sentin8.dev/)
- Platform source on GitHub: [github.com/Sentin8/sentin8](https://github.com/Sentin8/sentin8)
- iEHR source on GitHub: [github.com/iehr-ai](https://github.com/iehr-ai)
