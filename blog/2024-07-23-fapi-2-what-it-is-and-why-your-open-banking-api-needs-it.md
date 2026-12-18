---
title: 'FAPI 2.0: What It Is and Why Your Open Banking API Needs It'
slug: fapi-2-what-it-is-and-why-your-open-banking-api-needs-it
date: 2024-07-23
authors: [logicallymagic]
tags: [open-banking, fapi, security, oauth]
image: /img/blog/fapi-2-what-it-is-and-why-your-open-banking-api-needs-it.jpg
description: 'FAPI is the security profile regulators and banks trust for high-risk APIs. Here is what FAPI 2.0 requires, why it matters for open banking, and what compliance actually buys you.'
---

![FAPI 2.0: What It Is and Why Your Open Banking API Needs It](/img/blog/fapi-2-what-it-is-and-why-your-open-banking-api-needs-it.jpg)

Open banking APIs expose exactly what attackers want: account data and the ability to move money. Standard OAuth is not designed for that level of risk. The **Financial-grade API (FAPI)** security profile is.

FAPI is an OpenID Foundation specification that tightens OAuth 2.0 for high-risk APIs. If you are building or exposing an open banking API, FAPI conformance is not a nice-to-have — it is the security bar the ecosystem expects.

<!-- truncate -->

## What FAPI is

FAPI is a security profile applied on top of OAuth 2.0 and OpenID Connect. It is aimed at APIs "with high inherent risk" — the specification's own words — such as APIs that give access to highly sensitive data or that can initiate financial transactions.

The profile exists to close gaps in plain OAuth that are acceptable in low-risk contexts but dangerous in banking. It explicitly addresses attacks like authorization request tampering, authorization response tampering including code injection, state injection, and token request phishing.

## The attacks FAPI is designed to stop

It helps to understand FAPI by the threats it addresses. The FAPI 2.0 specification is explicit about them, and each maps to a concrete control.

**Authorization request tampering.** Standard OAuth sends authorization parameters in a URL query string. In a browser, that URL can be modified — an attacker can inject parameters or redirect the user. FAPI requires a signed request object, so any tampering breaks the signature.

**Authorization response tampering.** The authorization response — the code and state returned to the client — can likewise be intercepted or injected. FAPI protects it with JARM or an ID token acting as a detached signature over the response.

**Code injection and state injection.** An attacker captures a legitimate code and state and injects them into a different session. PKCE binds the authorization code to a code verifier known only to the client, which stops code interception, and response integrity protection stops state injection.

**Identity provider mix-up.** A client registered with multiple providers can be tricked into sending a code to the wrong token endpoint. Protection of the issuer identity in the response — via signed responses or JARM — lets the client verify it is talking to the provider it expects.

**Token request phishing.** The client's token endpoint itself can be spoofed. Strong client authentication with keys that never leave the client — `private_key_jwt` or mTLS — means a phished token request yields nothing useful.

**Access token phishing.** In plain OAuth, a stolen bearer token can be replayed by anyone. Sender-constrained tokens (DPoP or mTLS) make a stolen token useless without the corresponding key.

The specification also notes a set of attacks that are out of scope or mitigated by the underlying specs — for example, session fixation is countered by not executing privileged actions in the authorization step itself, and JWKS handling is constrained to avoid key confusion.

## FAPI 1.0 vs FAPI 2.0

FAPI has had two generations of security profiles.

**FAPI 1.0** introduced the baseline and advanced profiles and established the core protections: sender-constrained access tokens, signed request objects, and protection of authorization responses. It remains widely deployed and is what many open banking standards are built on. Its advanced profile relied heavily on mTLS and the hybrid flow, and its requirements were detailed and prescriptive.

**FAPI 2.0** carries those protections forward into a simpler, more adaptable security profile. It is the target for new deployments and is referenced as the profile implementers should follow when building on OAuth 2.0 security best current practice. Its design is modular, and it supports modern mechanisms such as DPoP alongside mTLS.

The OpenID Foundation describes FAPI's purpose precisely: to provide "specific implementation guidelines for security and interoperability" — a profile that can be applied to APIs in any market area that requires a higher level of security than standard OAuth or OpenID Connect.

## The protections that matter

Several properties define FAPI-conformant deployments. They are worth understanding because they are what an auditor or a counterparty will test.

### Sender-constrained access tokens

In plain OAuth, a bearer token is a bearer token — anyone who has it can use it. FAPI requires that access tokens be **sender-constrained**: bound to the client so that a stolen token cannot be replayed by someone else.

FAPI 2.0 builds on **DPoP** (OAuth 2.0 Demonstrating Proof of Possession). Every use of a token carries a proof that the client holds the corresponding private key, so a phished token is inert. Earlier profiles rely heavily on **mTLS** (mutual TLS) for the same purpose. Either way, the principle is the same: possession of the token string is not enough.

### Signed authorization requests

Standard OAuth sends authorization request parameters in the query string. FAPI requires a **signed JWT request object** — passed by value or by reference — so the parameters cannot be tampered with in the browser.

FAPI 2.0 also supports **Pushed Authorization Requests (PAR)**. The client sends the authorization request parameters over a back-channel to the authorization server, receiving a `request_uri` to continue the front channel with. PAR removes much of the front-channel tampering surface.

### Protected authorization responses

Authorization responses must be protected against modification. FAPI supports two mechanisms: **JARM** — the JWT Secured Authorization Response Mode, which wraps the whole authorization response in a JWT — or returning an ID token alongside the code that binds the response.

### PKCE

Where public clients or PAR are involved, **PKCE** (Proof Key for Code Exchange) is required, with S256 as the code challenge method. It prevents authorization code interception attacks.

### Strict client authentication

Confidential clients must authenticate with a strong method — `private_key_jwt` or mTLS — not a shared client secret. Public clients are not supported in the advanced profile.

### TLS and algorithm constraints

FAPI sets minimum TLS versions and permitted cipher suites, and it constrains JWS algorithms. It requires PS256 or ES256, discourages RSASSA-PKCS1-v1_5, and prohibits `none`. For encryption it prohibits RSA1_5. It also constrains the cipher suites — for TLS below 1.3, only a small set of GCM suites is allowed, with adequate key lengths.

## What a FAPI 2.0 flow looks like

Walking through a typical flow makes the controls concrete:

1. **Client metadata and keys.** The client is registered with a client ID, a JWKS or key material, a redirect URI, and permitted grant types.
2. **PAR (optional but recommended).** The client sends the authorization request to the back-channel PAR endpoint — including the signed request object — and receives a `request_uri`.
3. **Authorization.** The user is sent to the authorization endpoint with the `request_uri` (or a signed request object). The authorization server authenticates the user and obtains consent.
4. **Authorization response.** The response is protected — through JARM or an ID token — and the client verifies its integrity and the issuer.
5. **Token request.** The client authenticates with `private_key_jwt` or mTLS, sends the code and PKCE verifier, and receives a **sender-constrained** access token (DPoP-bound or certificate-bound).
6. **Resource access.** Each call to the resource server presents the token plus a DPoP proof or the mTLS certificate, and the resource server verifies both.

Every step has a corresponding control: signed requests, protected responses, PKCE, strong client authentication, and sender constraint.

## Consent is a FAPI layer, not a FAPI feature

It is important to be clear about what FAPI does not do. FAPI secures the *authorization* — who may call what, and how. It does not define *consent* — whether the customer agreed to share data, for which scope, and for how long.

In open banking, the two are distinct but must be composed. A token can be perfectly sender-constrained and still exceed the customer's consent if scope is not checked. That is why open banking platforms pair a FAPI-conformant authorization server with a consent layer — authPRIME plus the Open Banking platform's consent management, for example.

## Why it matters for open banking

Open banking is the canonical FAPI use case. It is literally what the profile was designed for: customer data access and payment initiation, where the risk of a compromised token is severe.

Meeting FAPI out of the box has practical advantages:

- **Regulators and banks accept it.** FAPI is the security profile that regulated financial institutions expect from open banking and payments integrations.
- **It removes a certification detour.** Building to FAPI from the start avoids a 12–18 month remediation programme later.
- **It supports dynamic client registration.** Partners can onboard through the standard DCR flow instead of an email thread with the security team.
- **Edge cases are covered.** RP-initiated logout, back-channel logout, and token revocation are the details that decide whether an identity deployment survives a security review.

The last point is often understated in planning. A proof of concept demonstrates the happy path; a security review tests logout, revocation, expired tokens, and malformed requests. FAPI and the surrounding standards specify behaviour for exactly those cases.

## How logically MAGIC covers FAPI

Two products address this space.

**authPRIME** is an OAuth 2.0 Authorization Server with OpenID Connect support and **FAPI 1 and FAPI 2** profiles. Beyond the profiles, it implements the full modern standards stack: OIDC Discovery, Dynamic Client Registration (RFC 7591 and RFC 7592), RP-Initiated Logout and Back-Channel Logout, Token Revocation (RFC 7009), Token Introspection (RFC 7662), PKCE (RFC 7636), the Device Authorization Grant (RFC 8628), and the native-app BCP (RFC 8252). This is the same engine behind the Open Banking platform.

**Open Banking AI Data Access Platform** is a fully **FAPI 2.0 compliant** data access platform — usable by both fintechs and enterprises around the world — that adds consent management and an AI analytics layer on top of standards-compliant access.

## A sensible implementation order

If you are building an open banking API from scratch, a practical sequence is:

1. **Pick FAPI 2.0** as the target profile, and design for DPoP sender-constrained tokens and PAR from the start.
2. **Use a conformant authorization server** rather than implementing OAuth profiles by hand — conformance is where the edge cases live.
3. **Implement consent management** alongside token issuance, so authorization and consent are the same governance question.
4. **Test against OpenID Foundation conformance tooling** before a partner or regulator does.

## Sources

- OpenID Foundation, *FAPI 2.0 Security Profile* (final, 2025) and *Financial-grade API Security Profile 1.0 — Part 2: Advanced*
- OpenID Foundation, *Financial-grade API* working group specifications
- authPRIME documentation: [authPRIME — OAuth 2.0 / OIDC authorization server](/products/ai/authprime)
- Open Banking platform: [Open Banking AI Data Access Platform](/products/ai/openbanking)
- authPRIME docs: [sentin8.dev/docs/services/auth](https://sentin8.dev/docs/services/auth/)
- authPRIME source on GitHub: [github.com/Sentin8/sentin8-auth](https://github.com/Sentin8/sentin8-auth)
