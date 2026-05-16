# Proposal C: Use-Case Segmented Verdict

## Direction
Differentiated by use case — the platform verdict depends on use case characteristics, with a clear mapping matrix for Prudential's five GenAI use cases.

## Thesis Statement
There is no single verdict for "Salesforce vs. direct access for generative AI" because the answer varies fundamentally by use case category. For CRM-proximate, low-customization use cases (pre-pitch, basic coaching), Salesforce Agentforce is adequate and faster to deploy with genuine adoption advantages. For high-customization, multi-source, or compliance-sensitive use cases (advanced coaching, personalized training), direct model access is clearly superior. Prudential should segment its GenAI roadmap into two tiers with explicit platform assignments, governance models, and cost accountability per tier.

## Evidence Base

### Tier 1 Use Cases: CRM-Embedded (Salesforce Adequate)

**Use Case 6 — AI Pre-Pitch Support**
- Requirements: Account/opportunity context, product matching, basic content generation
- Salesforce advantage: Data already in CRM; prebuilt record summary templates; Prompt Builder for custom pitch templates; zero additional data pipeline
- Evidence: Agentforce Sales Coach "launched directly from opportunity record" with automatic deal context ([YouTube](https://www.youtube.com/watch?v=O2HZH20CFYg))
- Limitation: Cannot draw on non-CRM intelligence (market data, competitor moves) without Data Cloud integration
- **Verdict**: Salesforce ADEQUATE — faster time-to-value, acceptable quality

**Use Case 8 — Live Sales Coaching**
- Requirements: Real-time conversation simulation, stage-appropriate feedback, methodology alignment
- Salesforce advantage: Agentforce Sales Coach provides role-play for Proposal/Negotiation stages; feedback on skills, product knowledge, next steps; pre-built templates customizable to sales culture
- Evidence: Salesforce deployed to entire sales team after 2-week pilot; 35% admin time reduction (G2 data)
- Limitation: Cannot fine-tune coaching behavior (prompt-level only); no reinforcement learning from coaching outcomes
- **Verdict**: Salesforce ADEQUATE for basic coaching — but ceiling reached quickly for advanced methodology enforcement

### Tier 2 Use Cases: Direct Model Access (Salesforce Insufficient)

**Use Case 16 — AI Coaching for Leaders**
- Requirements: Cross-team analytics, performance pattern recognition, strategic recommendation, multi-data-source synthesis
- Why direct access wins: Requires integration of CRM data + call analytics + HR performance data + market benchmarks; needs custom fine-tuned models for leadership coaching methodology; multi-modal analysis (call recordings, meeting transcripts, email patterns)
- Salesforce limitation: Data Cloud can ingest external data but Agentforce cannot reason across complex multi-source scenarios; no fine-tuning for leadership coaching patterns
- **Verdict**: Direct access SUPERIOR — Azure OpenAI with custom RAG pipeline

**Use Case 17 — Personalized Training Modules**
- Requirements: Adaptive learning paths, multi-modal content (video, interactive), knowledge assessment, personalization at individual agent level
- Why direct access wins: Requires multi-modal generation (Vertex AI Veo for video, Imagen for visuals); fine-tuned models for pedagogical methodology; complex personalization logic based on learning analytics
- Salesforce limitation: Agentforce cannot generate multi-modal training content; no adaptive learning framework; no video/audio generation capabilities
- **Verdict**: Direct access SUPERIOR — Vertex AI or Azure with multi-modal models

**Use Case 18 — Live Coaching Assistant**
- Requirements: Real-time inference during live calls, low-latency response, multi-channel deployment (mobile, desktop, standalone), integration with telephony
- Why direct access wins: Latency requirements favor direct API calls (Gemini 1.5 Pro at 1,200ms P99 vs. Salesforce intermediated calls); multi-channel deployment not constrained to Salesforce UI; custom fine-tuned models for real-time coaching prompts
- Salesforce limitation: Agentforce requires Salesforce UI context; intermediated LLM calls add latency; telephony integration complex
- **Verdict**: Direct access SUPERIOR — Bedrock or Azure with streaming inference

### Cross-Tier Governance Analysis

| Governance Dimension | Tier 1 (Salesforce) | Tier 2 (Direct Access) |
|---------------------|--------------------|-----------------------|
| PII masking | Trust Layer (but disabled for agents!) | Custom masking pipeline required |
| Data residency | Geo-aware routing; US fallback | Full regional lockdown available |
| Encryption | Salesforce-managed | Customer-managed keys |
| Audit trail | Data Cloud logs | Cloud-native monitoring |
| Compliance effort | Low (built-in) | High (must build) |
| Network isolation | Not available (SaaS) | Private Link/VNet |

**Critical finding**: The "data masking disabled for agents" issue affects Tier 1 use cases too — Agentforce Sales Coach operating without PII masking on sensitive policyholder data creates compliance risk that may require mitigation regardless of other considerations.

## Recommendation Structure

### Verdict: USE-CASE DEPENDENT (Salesforce not best-in-class overall)

### Two-Tier Architecture

```
┌─────────────────────────────────────────────────┐
│ TIER 1: CRM-Embedded GenAI (Salesforce)         │
│ • UC6: Pre-pitch (Agentforce + Prompt Builder)  │
│ • UC8: Basic coaching (Agentforce Sales Coach)  │
│ • Platform: Salesforce Einstein/Agentforce      │
│ • Governance: Trust Layer (with agent masking    │
│   workaround)                                    │
│ • Cost: $125/user/month (included users)        │
└─────────────────────────────────────────────────┘
         │ CRM data feed (MuleSoft/Data Cloud)
         ▼
┌─────────────────────────────────────────────────┐
│ TIER 2: Advanced GenAI (Direct Model Access)    │
│ • UC16: Leader coaching (Azure OpenAI + RAG)    │
│ • UC17: Training modules (Vertex AI multimodal) │
│ • UC18: Live assistant (Azure/Bedrock streaming)│
│ • Platform: Azure OpenAI primary + Vertex AI    │
│ • Governance: Private Link + CMK + custom audit │
│ • Cost: Pay-per-token + engineering investment  │
└─────────────────────────────────────────────────┘
```

### Implementation Phasing

| Phase | Timeline | Deliverable |
|-------|----------|-------------|
| Phase 1 | Months 1-3 | Deploy Agentforce Sales Coach for UC6 + UC8 (low-risk, fast value) |
| Phase 2 | Months 2-6 | Build Azure OpenAI foundation: RAG pipeline, fine-tuning, governance |
| Phase 3 | Months 4-9 | Deploy UC18 (coaching assistant) on Azure with SF integration |
| Phase 4 | Months 6-12 | Deploy UC16 (leader coaching) + UC17 (training modules) |
| Ongoing | Month 3+ | Evaluate migrating UC6/UC8 to direct access as models improve and Salesforce pricing increases |

### Cost Projection (Annual, 500 agents)

| Component | Cost |
|-----------|------|
| Tier 1: Agentforce (500 users × $125) | $750,000 |
| Tier 2: Azure OpenAI API consumption | $60,000-$240,000 |
| Tier 2: Engineering (2-3 ML engineers) | $400,000-$600,000 |
| Tier 2: Infrastructure (compute, vector DB) | $24,000-$120,000 |
| **Total Year 1** | **$1.2M-$1.7M** |
| **Total Year 2+** (reduced engineering) | **$900K-$1.2M** |

**Comparison**: All-Salesforce approach (Agentforce 1 at $550/user) = $3.3M annually for 500 users, with less capability for Tier 2 use cases.

## Risks and Mitigations

| Risk | Mitigation |
|------|-----------|
| Two-platform governance complexity | Unified AI governance committee; shared audit standards |
| Agent masking gap (Tier 1) | Pressure Salesforce for roadmap fix; implement field-level restrictions as interim |
| Tier 2 time-to-value longer | Start with UC6/UC8 on Salesforce for immediate wins |
| Skills gap (ML engineering) | Partner with SI for initial build; hire/train internal team |
| Platform proliferation | Clear ownership per tier; single integration layer (MuleSoft) |

## Estimated Confidence: 85%
This direction best matches the evidence granularity, provides actionable per-use-case guidance, and acknowledges both Salesforce's genuine strengths and clear limitations. The main risk is organizational complexity of maintaining two GenAI platforms.
