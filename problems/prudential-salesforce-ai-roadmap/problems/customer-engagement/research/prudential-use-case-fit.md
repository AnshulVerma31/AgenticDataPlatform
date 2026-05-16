# Prudential Use Case Fit: Do Priority Use Cases Favor Salesforce?

## Key Finding

Prudential's priority use cases (1, 3, 6, 7, 12) are overwhelmingly agent-facing, CRM-native workflows that structurally favor Salesforce's embedded AI approach. This is not merely theoretical — Prudential Financial is already using Salesforce Financial Services Cloud + Agentforce for precisely these types of workflows, with measurable results.

## Use Case Mapping

### Use Case 1: Hyper-personalized product offering

**Requirement**: AI analyzes customer data to suggest right product at right moment during agent interaction

**Salesforce fit**: **Strong**
- Einstein NBA displays personalized recommendations directly in agent console
- Einstein Decisions applies ML to predict offer value per individual
- FSC provides unified client profile with policy, claims, interaction history
- Agent sees recommendation without leaving workflow
- 26% improvement in digital engagement reported by FSC adopters

**Alternative fit**:
- Pega CDH: Strong decisioning but weaker agent UX integration
- Adobe AEP: Optimized for digital self-service, not agent-facing

### Use Case 3: Pre-sales intelligence engine

**Requirement**: Synthesize client data, identify opportunities, prepare agents for meetings

**Salesforce fit**: **Strong**
- Agentforce Client Prospect Agent: analyzes engagement + firmographic data
- Automated multi-source data aggregation reduces research time
- Prudential case: Agentforce auto-generates meeting prep with advisor info in one place
- "Anything that can make our wholesalers more efficient makes a difference" — Prudential VP

**Alternative fit**:
- Pega: Not specifically designed for pre-meeting intelligence
- Adobe: Not agent workflow oriented

### Use Case 6: AI pre-pitch support

**Requirement**: Generate talking points, surface relevant client history, suggest approach

**Salesforce fit**: **Strong**
- Agentforce transcribes voice notes, extracts key insights (names, products, values)
- Logs meetings into FSC automatically, creates follow-up tasks
- Mobile activity capture: voice → transcription → CRM entry
- Prudential saves ~half day/week per wholesaler on this exact workflow

**Alternative fit**:
- Pega: Possible but requires custom implementation
- Adobe: Not in scope of platform capabilities

### Use Case 7: Customer service AI (implied from group 1.1)

**Requirement**: Intelligent case routing, agent assist, automated resolution

**Salesforce fit**: **Strong**
- Service Cloud AI + Agentforce Insurance Service Assistant
- 80% of service questions resolved by AI agents (Salesforce deployment)
- Banking/Insurance Service Agents handle routine requests autonomously
- 31% reduction in call handling time, 27% better first-contact resolution

**Alternative fit**:
- Pega: Strong (12-year Gartner Leader in CRM CEC until 2025)
- ServiceNow: Strong (Gartner Leader 2025)

### Use Case 12: Next-best-action and goal-planning

**Requirement**: Real-time recommendations during interaction + financial goal planning support

**Salesforce fit**: **Strong**
- Einstein NBA: core Salesforce capability, works across all clouds
- Connected to Einstein Prediction Builder for churn risk, LTV
- FSC Financial Advisor Agent: AI-driven guidance on goals
- Smarter Journey Orchestration: dynamic routing based on profiles/behaviors

**Alternative fit**:
- Pega CDH: **Strongest** for pure NBA sophistication (arbitration, adaptive ML)
- Adobe: Not designed for in-conversation agent recommendations

## Structural Analysis: Why CRM-Native Matters for These Use Cases

All five priority use cases share common characteristics:
1. **Agent is the user**: The AI consumer is an insurance agent/advisor, not a customer on a website
2. **In-workflow context needed**: Recommendations must appear during live interaction
3. **CRM data is primary input**: Client history, policies, interactions drive recommendations
4. **Speed matters**: Agent can't switch apps during a call
5. **Compliance tracking required**: All recommendations must be logged and auditable

These characteristics structurally favor the platform where agents already work. For Prudential, this is Salesforce Financial Services Cloud.

## Prudential Context

### Prudential Financial (US)
- Already on Salesforce FSC
- Active Agentforce customer (early adopter)
- "Wholesalers are in Salesforce all day"
- Sales lifecycle runs entirely on FSC
- Chose Agentforce over building own agentic AI

### Prudential plc (Asia/Africa)
- 67,000 active agents across Asia/Africa
- Building unified data platform
- Digital platform for agent engagement (notifications, recommendations)
- McKinsey interview: investing in AI for agents to access right information per customer
- ICT spending ~$145.4M (2023)
- Partnership with Google Cloud for GenAI (claims processing)
- Multi-channel distribution: agency + bancassurance + digital

## Insurance Distribution Channel Requirements

The agency model has specific requirements that CRM-embedded solutions address:

| Requirement | Why It Matters | Salesforce Fit |
|-------------|---------------|----------------|
| Agent-facing UX | Agents won't adopt tools outside their workflow | FSC is where they work |
| Real-time context | Recommendations during live customer interaction | Einstein NBA in console |
| Multi-relationship management | Agents manage 100s-1000s of clients | CRM is designed for this |
| Mobile access | Field agents need mobile-first | Salesforce Mobile + Agentforce |
| Compliance logging | Regulators require AI decision documentation | Native audit in Salesforce |
| Cross-sell identification | Revenue growth from existing book | Einstein prediction + NBA |

## Verdict

**Prudential's specific use cases strongly favor Salesforce.** The alignment is structural, not incidental:
- All priority use cases are agent-facing → embedded AI wins
- CRM data is primary input → the platform holding that data has inherent advantage
- Prudential (Financial) has already validated this with Agentforce

The one exception is Use Case 12 (NBA), where Pega's decisioning sophistication may be superior for complex arbitration scenarios. However, the UX advantage of in-CRM delivery likely outweighs Pega's decisioning edge for adoption and practical impact.

**Overall assessment**: Salesforce is best-in-class for Prudential's priority customer engagement use cases. The hypothesis (H5) is supported with nuance — Salesforce wins on agent-facing orchestration and ecosystem integration, even if Pega offers deeper decisioning logic in isolation.
