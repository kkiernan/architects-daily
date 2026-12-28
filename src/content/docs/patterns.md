---
title: Patterns & concepts
description: Durable architectural concepts and technical reading from the intelligence briefings.
---

## Trading integrity

- **Financial invariants:** enforce eligibility, transaction consistency, authorization and idempotency at the authoritative domain boundary.
- **Capability-level resiliency:** represent partial availability explicitly rather than presenting a binary system status.
- **Verifiable transaction intent:** bind client confirmation to a specific, deterministic transaction preview.

References: [OWASP Transaction Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html), [AWS Saga patterns](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga.html).

## Agentic enterprise integration

- **Read-only investigation agents:** keep model reasoning outside the critical transaction path.
- **Intent-bound authorization:** evaluate structured authorization requests, trusted approval and independent replay controls.
- **MCP governance:** treat capabilities as owned, versioned, authorized and observable enterprise interfaces.

References: [MCP documentation](https://modelcontextprotocol.io/), [OAuth RFC 9396](https://www.rfc-editor.org/rfc/rfc9396.html).

## Accountability and change

- **Business auditability:** preserve authoritative intent, decisions and execution evidence; sampled telemetry is not a substitute.
- **Data minimization:** model sensitive information flows separately from application dependencies.
- **Crypto-agility:** identify algorithm dependencies and make cryptographic change independently deployable.

References: [OpenTelemetry context propagation](https://opentelemetry.io/docs/concepts/context-propagation/), [NIST post-quantum cryptography](https://csrc.nist.gov/projects/post-quantum-cryptography), [AWS Well-Architected Security Pillar](https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html).
