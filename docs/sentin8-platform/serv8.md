---
title: Serv8 — AI-driven IT service management
sidebar_label: Serv8
sidebar_position: 6
description: Serv8 is the AI-driven IT service management vertical of the Sentin8 platform — the fourteen FitSM processes as eleven Rust services, every process executed by agents bound to a named human owner.
image: /img/project-grid/serv8.png
keywords: [itsm, service management, fitsm, incident management, cmdb, change management, service catalogue, sla, ai agents, mcp]
---

import Link from '@docusaurus/Link';

# Serv8

<div className="doc-image-frame">
  <img src="/img/project-grid/serv8.png" alt="Serv8" />
</div>

Serv8 is the AI-driven IT service management vertical of the Sentin8 platform:
the fourteen FitSM processes — service portfolio, service level, reporting,
availability and continuity, capacity, customer relationship, supplier,
incident and service request, problem, configuration, change, release,
information security, and continual improvement — implemented as eleven Rust
services.

## What it is

The distinguishing property of the vertical is that every process is executed
by AI agents bound to a **named human process owner**. An agent proposes,
correlates, drafts, and executes within a declared autonomy level; a human owns
the process, approves the risky step, and remains accountable for the outcome.

It is a system of record first — API-first, row-level-security isolated, and
event-driven — and an automation layer second.

| Service | Process area |
| --- | --- |
| **Serv8:Catalog** | Service portfolio and service level management |
| **Serv8:Ticket** | Incident and service request management |
| **Serv8:Problem** | Problem management and the known error database |
| **Serv8:CMDB** | Configuration management and the dependency graph |
| **Serv8:Change** | Change and release management |
| **Serv8:SecOps** | Information security management |
| **Serv8:Ops** | Availability, capacity, and customer relationship |
| **Serv8:Supplier** | Supplier management |
| **Serv8:CSI** | Continual service improvement |
| **Serv8:Agent** | Governance: owners, bindings, and autonomy levels |
| **Serv8:MCP** | The governed Model Context Protocol surface |

## Why it matters to your business

- **Accountability is data, not a slide.** The owner, the executor, the
  autonomy level, and the approval record are first-class records — so "who is
  accountable for Incident Management" is a query, not an org-chart ritual.
- **Automation an auditor can reconstruct.** Every agent decision is recorded
  with its input, retrieved context, confidence, actions taken, and output. An
  auditor can explain why a ticket was closed or a change approved.
- **Risky actions stop for a human.** Low confidence, high spend, or a
  high-risk production write all require human approval before the write.
- **Trust is earned, one rung at a time.** No agent starts with write access —
  it starts in shadow mode, and the process owner promotes it with evidence.
- **The workload reduction is the payoff.** Standard requests and routine
  triage target a 70–90% cut in manual handling, leaving humans the
  exceptions, the approvals, and the improvement work.
- **Machine-readable by design.** Catalogue, contracts, CMDB graph, and change
  history share one domain with a stable API and an MCP surface, so agents
  reason over real data instead of screen-scraping forms.

## Core capabilities

| Capability | Why it matters |
| --- | --- |
| **Service catalogue** | A machine-readable register of live, pipeline, and retired services, each with an owner and eligibility rules. |
| **Service levels** | SLAs, OLAs, and underpinning contracts sharing one business-hours calculator — deadlines computed once, never reimplemented. |
| **Incident & request** | Omnichannel intake, classification, priority assignment, standard fulfilment, and major incident handling. |
| **Problem management** | Recurring-incident clustering, problem records, and a known error database queried automatically during triage. |
| **CMDB** | A live configuration-item graph reconciled against discovery sources, with drift flagged. |
| **Change management** | Standard, normal, and emergency changes with AI-computed blast radius, risk briefs, and human CAB approval. |
| **Governance** | Named owners, agent bindings, autonomy levels, risk classes, approval gates, and the full decision trail. |
| **Multi-tenant isolation** | Every environment is its own tenant; agent authority and calendars never cross by accident. |

## Governance model

An agent binding names a process, and a process names a human. A binding
against an ownerless process is refused in storage — not merely in a handler —
so no path can create an unowned delegation. Autonomy moves one rung at a time,
on evidence, by the owner's decision; and the policy matrix fails closed by
construction, resolving a missing binding, missing owner, or absent confidence
to deny or park rather than allow.

## Who it's for

- **IT organisations** that want service management their agents can operate
  without losing auditability.
- **Regulated enterprises** where an agent acting on production requires a
  named human in the chain.
- **Platform teams** already running other Sentin8 verticals who want ITSM on
  the same identity, tenancy, and audit plane.

## Product website

<Link to="https://serv.sentin8.dev/">serv.sentin8.dev</Link> — the vertical
site, plus harvested design and business documentation for every service.
