---
title: 'Verifiable Credentials in Practice'
slug: verifiable-credentials-in-practice
date: 2025-05-20
authors: [logicallymagic]
tags: [wallet8, credentials, identity, standards]
image: /img/blog/verifiable-credentials-in-practice.jpg
description: 'What verifiable credentials are, which standards matter — OID4VCI, OID4VP, SD-JWT, mdoc — and what it takes to ship a wallet that presents the minimum claim set every time.'
---

![Verifiable Credentials in Practice](/img/blog/verifiable-credentials-in-practice.jpg)

The digital-credential stack has reached a moment where the standards are final enough to build on and the use cases are concrete: mobile driving licences, professional credentials, bank-issued identity, guest and member cards. The question for most organizations is no longer *whether* to support verifiable credentials but *which standards* to implement and *how*.

<!-- truncate -->

## What a verifiable credential is

A verifiable credential (VC) is a signed set of claims issued by an authority about a holder — a licence, a diploma, a membership, an access right. The issuer signs it; the holder stores it; the holder can later present it to a verifier without involving the issuer.

That is the key architectural property: **issuance and verification are decoupled**. The issuer does not need to be online when the credential is shown, and the verifier does not need a relationship with the issuer beyond trusting its signature.

The model has three roles:

- **Issuer** — creates and signs credentials.
- **Holder** — receives, stores, and presents them (in a wallet).
- **Verifier** — requests and validates presentations.

## The three roles, and why decoupling matters

The Issuer–Holder–Verifier model is worth contrasting with the identity systems it replaces.

In a traditional login, the identity provider is involved every time the user authenticates — it is the verifier's counterparty on every session. That means the identity provider sees every service the user accesses.

In a verifiable-credential model, the issuer is involved **once**, at issuance. After that, the holder presents the credential directly to verifiers. The verifier validates the issuer's signature without contacting the issuer, and the issuer does not learn where its credential is being used.

That shift has privacy consequences: a credential issued for one purpose can be presented elsewhere without the issuer tracking it. Combined with selective disclosure, it allows a holder to prove a specific claim without revealing the rest.

## The standards that matter

A production wallet needs to speak several protocol layers.

### Issuance — OID4VCI

**OpenID for Verifiable Credential Issuance (OID4VCI) 1.0** is the standard for issuing credentials. It defines an OAuth-protected API that a wallet uses to request credentials from an issuer, with two main flow variations:

- **Authorization Code Flow** — the end-user authenticates and consents at the issuer's authorization endpoint, and the wallet receives an access token to request the credential.
- **Pre-Authorized Code Flow** — the issuer prepares issuance ahead of time (for example, after an in-person identity check) and gives the wallet a short-lived, single-use code, optionally with a transaction code from a second channel to prevent replay.

OID4VCI supports deferred issuance: the issuer may return a transaction ID and a polling interval when it cannot issue immediately, and the wallet retrieves the credential later.

The protocol has a few notable details:

- **Credential offer** — the issuer can offer a credential through a QR code or deep link, carrying either the offer itself or a reference (`credential_offer_uri`) the wallet fetches.
- **Proof of possession** — the wallet proves control of a key during the credential request, so the credential is bound to the holder's device (cryptographic key binding).
- **Nonce endpoint** — the issuer can require a fresh nonce in each proof, which prevents replay of a proof.
- **Notification endpoint** — the wallet can tell the issuer whether a credential was accepted, deleted, or failed, which closes the lifecycle loop.
- **Encryption** — credential requests and responses can be encrypted at the application layer on top of TLS, using a key published in the issuer's metadata.

### Presentation — OID4VP

**OpenID for Verifiable Presentations (OID4VP) 1.0** is the standard for presenting credentials to a verifier. It includes **DCQL** (the Digital Credentials Query Language), which lets a verifier describe exactly which claims it needs — and lets a wallet select the minimum matching credential.

DCQL is what makes **selective disclosure** practical: a verifier who needs "over 18" gets a proof of age, not the holder's date of birth.

The presentation flow has its own set of important mechanisms:

- **`direct_post`** — the verifier's request is submitted to an endpoint, and the wallet posts the presentation back through a back-channel, so the presentation is not exposed in a browser URL.
- **Encrypted responses** — the presentation response can be encrypted to the verifier's key, protecting claims from intermediaries.
- **Digital Credentials API** — a browser API that lets a web verifier invoke the wallet directly, rather than relying on redirects.

### Formats — SD-JWT and mdoc

Two credential formats dominate the ecosystem:

- **IETF SD-JWT VC** (`dc+sd-jwt`) — a JSON-based format with selectively disclosable claims.
- **ISO/IEC 18013-5** (`mso_mdoc`) — the format used for mobile driving licences and other mobile documents.

The two differ in how they represent selective disclosure. **SD-JWT** uses salts and hashes: each disclosable claim is salted and hashed into the main JWT, and the holder reveals only the claims (and salts) the verifier asked for. The verifier checks each revealed claim against its hash.

**mdoc** uses a CBOR-based data model with an issuer signature over a set of namespace-scoped data elements. The holder constructs a presentation containing only the requested elements, and the verifier verifies the issuer's signature over the mobile security object.

A conformant wallet must support the formats its issuers use, and present them via the protocol the verifier speaks.

### Revocation and status

Credentials can be revoked or suspended. The **IETF Token Status List** provides an efficient mechanism: a wallet checks the status before presenting, and a revoked credential stops working rather than being presented in error.

The status list is a bitstring published by the issuer, with a credential referencing an index into it. A verifier (or the wallet) checks the bit at that index. It is efficient — one list can cover many credentials — and it can be updated without reissuing credentials.

### Interoperability targets

**HAIP** (OpenID Foundation's High Assurance Interoperability Profile) and the **W3C Digital Credentials API** are the interop targets that wallets are tested against, with **eIDAS 2.0 / EUDI** on the same protocol layer in the EU.

The EU's digital identity framework is a major driver of the ecosystem: eIDAS 2.0 requires member states to make a digital identity wallet available to citizens, and the EUDI wallet architecture is built on the same OID4VCI/OID4VP and credential-format standards. That means a wallet built to those standards is positioned for both public-sector and private-sector use cases.

## What "consent-first" means in a wallet

A wallet is a concentration of highly personal data. The design question is whether it *protects* the holder or merely stores their credentials.

Consent-first means:

- **No presentation leaves the wallet without an explicit consent step** showing the exact requested claims — never the whole credential.
- **The holder sees the minimum claim set** being asked for, and approves exactly that.
- **Presentation history records every verification event** — who saw what, and when.

The alternative (handing over an entire credential because the verifier asked for a claim inside it) undermines the whole point of selective disclosure.

## The sealed vault and device binding

Credentials are only as private as the storage. Two properties matter most.

**Sealed storage.** Credentials are stored as AES-256-GCM envelopes in the holder service; plaintext credentials never sit in an application table. Secrets are referenced, not returned on the API surface.

**Device binding.** One device key per wallet means issuance proofs and DPoP tokens are **sender-constrained** — a stolen credential or token is inert on another device.

## How Wallet8 is built

**Wallet8**, the wallet vertical of the Sentin8 platform, is the reusable wallet platform that other verticals — Bank8, Hotel8, Health8, and beyond — build branded wallets on.

It ships as the components a vertical actually needs:

| Component | What it does |
|---|---|
| **wallet8-sdk** | The Rust SDK: OID4VCI issuance client, OID4VP presentation client, holder-service contracts. |
| **wallet8-flutter** | The Flutter wallet SDK: credential store, issuance/presentation drivers, and status sync. |
| **wallet8-holder** | The holder backend: sealed credential vault, device-key registration, presentation history, status sync. |
| **wallet8-wallet** | The reference Flutter web wallet: scan intake, the vault, the consent preview, and the Digital Credentials API shim. |

It is spec-first — every protocol function cites the section it implements — and supports OID4VCI 1.0, OID4VP 1.0 (including DCQL, `direct_post`, encrypted responses, and the Digital Credentials API), mdoc and SD-JWT formats, and the OAuth/JOSE substrate of PKCE, PAR, JAR, DPoP, and Token Status List.

## The privacy properties that make it worth building

It is worth being explicit about the privacy gains, because they are the reason verifiable credentials exist rather than just being a more complex way to show a loyalty card.

**Data minimization.** Instead of showing an ID document and revealing the holder's name, address, and date of birth, a verifier can request exactly the claim it needs. "Over 18" is a proof, not a date of birth.

**Unlinkability.** A holder can present a different derived proof each time, so two verifiers cannot correlate the presentations as the same person — if the credential format and issuer support it. Batch issuance of credentials with distinct keys is one mechanism.

**No issuer tracking.** Because the issuer is not involved in presentation, it does not learn where or when its credential was used.

**Holder control.** The holder decides what to present and approves the exact claim set. The wallet is not a passive store; it is the holder's agent.

None of these is automatic. A wallet that ignores selective disclosure and presents the whole credential would defeat the purpose — which is why the consent-first design matters.

## How a wallet can defeat these properties

The privacy properties depend on implementation choices, not just protocol support.

- **Presenting the whole credential** when a subset would do — the verifier gets more than it needed.
- **Reusing the same credential instance** across verifiers, enabling correlation.
- **Storing plaintext credentials** in an application database rather than an encrypted vault.
- **Failing to check revocation**, so a revoked credential is still presented.
- **Presenting without an explicit consent screen**, so the holder does not see what was shared.

That is why a wallet has to be evaluated on its design as well as its protocol conformance.

## Who should be building this

- **Vertical and platform teams** that need a compliant wallet as a component rather than a project.
- **Banks, hotels, and health plans** issuing branded credentials to their customers.
- **Ecosystems and trust frameworks** pursuing OIDF wallet-role conformance with a real client under test.

## Sources

- OpenID Foundation, *OpenID for Verifiable Credential Issuance 1.0* (final, September 2025)
- OpenID Foundation, *OpenID for Verifiable Presentations 1.0*
- ISO/IEC 18013-5 (mDL / mdoc); IETF SD-JWT VC
- Wallet8 documentation: [Wallet8 — the digital wallet vertical](/products/sentin8-platform/wallet8)
- Sentin8 platform: [sentin8.dev](https://sentin8.dev/)
- Platform source on GitHub: [github.com/Sentin8/sentin8](https://github.com/Sentin8/sentin8)
- Wallet8 website: [wallet8.dev](https://wallet8.dev/)
- Wallet8 source on GitHub: [github.com/Wallet8-dev/wallet8](https://github.com/Wallet8-dev/wallet8)
