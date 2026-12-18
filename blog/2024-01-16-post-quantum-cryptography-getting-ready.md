---
title: 'Post-Quantum Cryptography: Getting Ready Before You Must'
slug: post-quantum-cryptography-getting-ready
date: 2024-01-16
authors: [logicallymagic]
tags: [sentin8, post-quantum, security, cryptography]
image: /img/blog/post-quantum-cryptography-getting-ready.jpg
description: 'Quantum computing will not break today’s encryption tomorrow, but data captured today can be decrypted later. Here is what organizations should be doing about post-quantum cryptography now.'
---

![Post-Quantum Cryptography: Getting Ready Before You Must](/img/blog/post-quantum-cryptography-getting-ready.jpg)

The cybersecurity community has a phrase for the most uncomfortable property of quantum risk: **harvest now, decrypt later**. An adversary who records encrypted traffic today may be able to decrypt it years from now, once a sufficiently capable quantum computer exists. The data is already gone; the clock is only on the decryption.

That is why post-quantum cryptography is a present-tense problem rather than a future one. And 2024 is the year the standards landscape shifted from "promising" to "specified."

<!-- truncate -->

## What actually changes

Today's public-key cryptography rests on number-theoretic problems that conventional computers find hard: factoring large integers (RSA) and computing discrete logarithms in certain groups (elliptic-curve cryptography). A sufficiently capable quantum computer, running Shor's algorithm, would solve those problems efficiently.

Symmetric cryptography (like AES) fares differently. Grover's algorithm offers a quadratic speedup against brute force, which is a real but manageable concern — doubling key sizes addresses it. The sharp edge is asymmetric cryptography: key exchange, digital signatures, and the certificates that bind them.

## The standards arrive

In August 2024, NIST finalized its first principal set of post-quantum encryption standards — the capstone of an eight-year standardization effort that evaluated dozens of candidate algorithms from around the world. The three completed standards are:

- **FIPS 203** — **ML-KEM** (Module-Lattice-Based Key-Encapsulation Mechanism), based on the CRYSTALS-Kyber algorithm. The primary standard for general encryption, with comparatively small keys and fast operation.
- **FIPS 204** — **ML-DSA** (Module-Lattice-Based Digital Signature Algorithm), based on CRYSTALS-Dilithium. The primary standard for digital signatures.
- **FIPS 205** — **SLH-DSA** (Stateless Hash-Based Digital Signature Algorithm), based on SPHINCS+. A backup signature method built on a different mathematical approach.

A fourth standard, **FN-DSA** (based on FALCON), was planned for a later release. NIST also continued evaluating additional algorithms as backups. The message from the standardization project was straightforward: these are ready for immediate use, and organizations should begin integrating them rather than waiting for future standards.

## Why "getting ready" is the hard part

The algorithms are the easy layer. The difficulty is everything around them:

**Crypto-agility.** Can your system swap cryptographic primitives without re-architecting? A platform that hard-codes algorithms, key sizes, and protocol assumptions into every service will find the transition enormously painful. One that treats cryptography as a replaceable layer will not.

**Inventory.** You cannot migrate what you cannot see. The first practical step is knowing where asymmetric cryptography is used — TLS endpoints, certificate chains, signing services, token issuance, key exchange, hardware modules — and which of those uses are long-lived.

**Long-lived data.** The harvest-now-decrypt-later threat applies most acutely to data that must stay confidential for years: health records, financial histories, government data, intellectual property. Those are the systems to prioritize.

**Hybrid approaches.** Most practical deployments pair a post-quantum algorithm with a classical one, so the connection remains secure if either is broken. Supporting hybrid key exchange is a concrete, achievable milestone.

## Security posture, not just algorithms

Post-quantum readiness works best when it sits inside a broader security model rather than bolted on top of one. The platforms that will transition most cleanly are those that already minimize what can be stolen.

**Zero static secrets.** Long-lived keys and passwords are a liability in any threat model — and a migration problem in a post-quantum one, because every static secret must be re-keyed. A platform where secrets live only in live exchange has nothing to rotate and nothing to harvest.

**Live authorization.** When permission changes take effect immediately everywhere, a compromised token has a bounded blast radius. That property is valuable regardless of the cryptography underneath, and it compounds with post-quantum key exchange.

**Complete audit.** A transition you cannot verify is not a transition. Evidence-grade audit journaling tells you exactly which systems used which algorithms, when, and for what.

## How Sentin8 approaches it

**Sentin8**, the post-quantum, zero-static-secret platform from logically MAGIC, makes crypto-agility and post-quantum-safe key exchange part of its foundation rather than a future project.

- **Post-quantum cryptography** — crypto-agility and PQ-safe key exchange, designed ahead of regulatory deadlines.
- **Zero static secrets** — nothing to leak, rotate, or forget; secrets live only in live exchange.
- **One identity plane** — a single source of truth for subjects, roles, and policy across verticals.
- **Live authorization** — policy changes and revocations apply immediately everywhere.
- **Mandatory tenant isolation** — every workload is isolated by default, and multi-tenancy cannot be misconfigured away.
- **Complete audit trail** — evidence-grade audit journaling on every action.

The platform's verticals — Bank8, Exchange8, Hotel8, and the rest — inherit this security model, meaning post-quantum readiness is a property of the whole portfolio rather than a separate program.

## A practical checklist

For an organization starting now:

1. **Inventory asymmetric cryptography** across your estate, and flag what is long-lived.
2. **Identify crypto-agility gaps** — places where algorithms are hard-coded.
3. **Prioritize long-lived confidential data** for early migration.
4. **Adopt hybrid key exchange** where available.
5. **Re-key or eliminate static secrets** — they are the easiest thing to lose and the hardest to migrate.
6. **Track the standards** — FIPS 203, 204, 205 (and FN-DSA when it arrives) — and plan certification and interoperability testing.

The quantum computer may be years away. The data it will decrypt is being captured today.

## Sources

- NIST, *NIST Releases First 3 Finalized Post-Quantum Encryption Standards* (August 13, 2024)
- NIST, *What Is Post-Quantum Cryptography?*
- FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA)
- Sentin8 documentation: [Sentin8 — the post-quantum platform](/products/sentin8-platform/sentin8)
