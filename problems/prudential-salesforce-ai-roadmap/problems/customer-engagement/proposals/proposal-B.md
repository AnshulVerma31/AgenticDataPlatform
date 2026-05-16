# Proposal B: Conditional Best-in-Class — Salesforce Leads But With Domain Gaps

**Category**: Moderate
**Direction**: Salesforce is best-in-class for orchestration/delivery but not for decisioning depth

## Executive Summary

Salesforce is best-in-class for the orchestration and delivery layer of customer engagement — getting the right recommendation to the right agent at the right moment within their workflow. However, it is NOT best-in-class for the decision science that determines WHAT to recommend in complex insurance scenarios. The honest verdict is: "Best-in-class for agent-facing orchestration; competitive but not leading in decision intelligence." This distinction matters for Prudential because different use cases draw differently on orchestration vs. decisioning capabilities.

## Argument Structure

### 1. The Orchestration vs. Decisioning Distinction

Customer engagement involves two distinct capabilities:
- **Orchestration**: Getting recommendations/actions to users at the right time, in the right context, through the right channel
- **Decisioning**: Determining WHAT the optimal action is, given complex inputs, constraints, and trade-offs

Salesforce excels at orchestration. Pega excels at decisioning. These are different technical challenges.

### 2. Where Salesforce IS Best-in-Class (Orchestration)

**Agent-facing delivery:**
- Recommendations appear directly in Sales/Service Console without context switching
- Flow Builder enables business users to configure recommendation strategies
- Financial Services Cloud provides insurance-specific agent workspace
- Agentforce handles entire workflows autonomously within the platform

**Journey execution:**
- Journey Builder: multi-step, event/API triggers, channel pivoting
- Smarter Journey Orchestration in Flow: dynamic routing
- "Daisy-chaining" journeys: automatic customer transitions
- Integration across Sales, Service, Marketing, Commerce clouds

**Ecosystem integration:**
- AppExchange: thousands of third-party integrations
- Data Cloud for real-time unification
- Pre-built insurance features (FSC for Brokerages, Insurance Service Assistant)

### 3. Where Salesforce is NOT Best-in-Class (Decisioning)

**Pega CDH superiority in decision science:**
- Arbitration layer simultaneously balances customer propensity against business value — a capability Einstein NBA lacks in sophistication
- Adaptive ML continuously updates models in real-time (not batch)
- Evaluates thousands of potential actions in milliseconds with regulatory constraint overlay
- Next-Best-Action Designer governs inbound AND outbound with unified logic
- T-Switch technology for AI transparency thresholds — critical for regulatory compliance

**Evidence of Pega's decisioning edge:**
- Coutts Bank: 140% increase in engagement through more precise NBA recommendations
- Life Event Detection module (CDH 25.2): identifies home purchases, childbirth, career transitions from transactional patterns
- 200+ financial services clients on CDH platform
- Forrester Leader in Real-Time Interaction Management (RTIM) Q1 2024

**Practical implication:** For Use Case 12 (next-best-action) specifically, the QUALITY of the recommendation may be higher with Pega's decision engine, even though the DELIVERY is smoother in Salesforce's embedded UX.

### 4. Use Case-by-Use Case Assessment

| Use Case | Orchestration Need | Decisioning Need | Best Platform |
|----------|-------------------|-----------------|---------------|
| 1. Hyper-personalized offering | High (in-workflow) | Medium | Salesforce |
| 3. Pre-sales intelligence | High (meeting prep) | Low | Salesforce |
| 6. AI pre-pitch support | High (real-time) | Low | Salesforce |
| 7. Customer service AI | High (case routing) | Medium | Salesforce |
| 12. NBA/goal-planning | Medium (display) | **High** (arbitration) | **Pega edge on decisioning; Salesforce on delivery** |

### 5. The Integration Reality

In practice, sophisticated insurers often deploy:
- Salesforce as the CRM and agent-facing layer (orchestration)
- Pega CDH or similar as the decisioning engine feeding INTO Salesforce
- Adobe for digital self-service personalization

This "best of breed" approach is validated by Hightouch's research showing that organizations commonly use both Salesforce and Adobe, with a data warehouse as the source of truth connecting them. The same pattern applies to Salesforce + Pega.

### 6. Analyst Perspective on This Split

Gartner's 2025 CRM CEC evaluation explicitly distinguishes:
- Salesforce: "benchmark for enterprise CRM" — unified data, AI, automation
- Pega: praised for "connecting customer journeys to operational workflows" and "workflow-centric AI for highly regulated industries"

The market recognizes these as different strengths. Pega's demotion to Visionary reflects the market's priority shift toward agentic AI (where Salesforce leads), not a judgment that Pega's decisioning is inferior.

## Verdict

**Hypothesis PARTIALLY SUPPORTED with important qualification.**

Salesforce is best-in-class for:
- Agent-facing engagement orchestration (delivery, UX, workflow embedding)
- Overall CRM platform for insurance (market leader, analyst consensus)
- Speed of deployment and ecosystem breadth

Salesforce is NOT best-in-class for:
- Complex decisioning logic with multi-variable arbitration (Pega leads)
- Digital-first personalization at scale (Adobe leads)
- Sophisticated real-time adaptive modeling (Pega leads)

**Recommended framing**: "Salesforce is best-in-class for customer engagement orchestration in the context where it matters most for Prudential — agent-facing workflows. For decisioning depth, a Pega CDH-type engine feeding recommendations into Salesforce's UX layer would represent the theoretically optimal architecture, though at significantly higher cost and complexity."

## Risks and Limitations

1. The orchestration/decisioning split may be artificial — Salesforce's Einstein is improving rapidly
2. "Best of breed" integration adds complexity and cost that may outweigh decisioning improvements
3. Pega's Gartner demotion may signal declining market relevance regardless of technical merit
4. For Prudential's ACTUAL use cases (mainly orchestration-heavy), the decisioning gap may be irrelevant
