# Cost Structure Comparison

## Summary

Salesforce uses per-user licensing (CapEx model) with AI features costing $50-$550/user/month. Hyperscaler platforms use pay-per-token pricing (OpEx model) with costs of $0.15-$15 per million tokens depending on model. For a 500-agent deployment, Salesforce's embedded AI minimum is ~$62,500/month while equivalent direct-access workloads may cost $5K-$20K/month in API fees — but require $200K-$500K+ in upfront engineering investment plus ongoing maintenance.

## Key Findings

### Salesforce Einstein/Agentforce Pricing

| Component | Price | Notes |
|-----------|-------|-------|
| Sales Cloud Einstein (add-on) | $50/user/month | Requires Enterprise Edition ($165/user/month base) |
| Agentforce for Service | $125/user/month | Per-user licensing |
| Agentforce for Sales | ~$125/user/month | Per-user licensing |
| Agentforce 1 Editions (premium) | $550/user/month | Post-August 2025 price increase |
| CRM Analytics | $140/user/month | Includes Data Platform + Analytics Studio |
| Revenue Intelligence | $220/user/month | Bundles CRM Analytics Plus |

**Cost model characteristics**:
- Fixed per-user/org licensing (predictable but high floor)
- Multiple pricing iterations since GA launch; 6% increase Aug 2025
- Credit-based consumption for some features (Flex Credits)
- Hidden costs: specialized Salesforce AI talent, implementation services
- Usage reporting makes cost-benefit analysis difficult

**Source**: "Salesforce Agentforce add-ons at $125/user/month, Agentforce 1 Editions at $550/user/month following August 2025 price increase" ([softwareseni.com](https://www.softwareseni.com/enterprise-ai-agent-platforms-compared/))

### Hyperscaler Token Pricing

| Model | Input (per 1M tokens) | Output (per 1M tokens) |
|-------|----------------------|------------------------|
| GPT-4o (Azure) | ~$5.00 | ~$15.00 |
| GPT-4o-mini (Azure) | ~$0.15 | ~$0.60 |
| Gemini 1.5 Pro (Vertex) | ~$3.50 | ~$10.50 |
| Claude 3.5 Sonnet (Bedrock) | ~$3.00 | ~$15.00 |
| GPT-4.1 (Azure) | Similar to GPT-4o tier | Similar to GPT-4o tier |

**Cost optimization options**:
- Batch API: 50% discount (24-hour turnaround)
- Provisioned Throughput: predictable pricing for steady workloads
- Model routing: use smaller models for simple tasks (30-75% savings)
- Caching: reduce repeated prompt costs
- Distillation: train smaller models from larger ones (up to 500% faster, 75% cheaper)

### Provisioned Capacity Costs

| Provider | Commitment | Cost |
|----------|-----------|------|
| AWS Bedrock | Hourly, 1/6/12 month | ~$39.60/hr (~$28K/month per MU) |
| Azure OpenAI PTUs | Hourly or 1/3yr | Up to 70% savings on reservations |
| Google Vertex AI | Weekly to 1yr | Shortest commitment (1 week) |

### Total Cost of Ownership Scenario: 500 Insurance Agents

**Scenario A: Salesforce-Embedded (Agentforce)**
- Agentforce for Sales: $125 × 500 = $62,500/month
- Data Cloud (required): Additional licensing
- Implementation/customization: $50K-$150K one-time
- **Annual recurring**: ~$750K-$900K+

**Scenario B: Direct Model Access (Azure OpenAI)**
- Estimated usage: 500 agents × 20 coaching sessions/month × ~2K tokens/session = 20M tokens/month
- GPT-4o cost: ~$100 input + $300 output = ~$400/month for coaching
- More realistic with RAG, multi-turn, and content generation: $5K-$20K/month
- Engineering: $200K-$500K upfront build
- Ongoing maintenance: $10K-$25K/month (ML engineering team)
- Infrastructure: $2K-$10K/month (compute, vector DB, etc.)
- **Annual recurring**: ~$200K-$660K (but with higher upfront investment)

**Scenario C: Hybrid (Salesforce + External models for advanced use cases)**
- Base Salesforce licensing (without Agentforce premium): lower tier
- Einstein Studio BYOM for specialized models
- Direct API for advanced training/coaching features
- Estimated: $400K-$700K annually (balances fixed + variable)

### Cost Model Characteristics

| Dimension | Salesforce (CapEx) | Direct Access (OpEx) |
|-----------|-------------------|---------------------|
| Predictability | High (fixed license) | Low without provisioned capacity |
| Scalability cost | Linear with user count | Scales with actual usage |
| Minimum commitment | High ($62.5K/month for 500 users) | Low (pay what you use) |
| Cost at low utilization | Same as high (per-user) | Proportionally lower |
| Engineering investment | Low (low-code) | High (custom development) |
| Hidden costs | Implementation staff, data quality | Infrastructure, ML team, monitoring |
| Optimization levers | Limited (negotiate license) | Many (model choice, caching, batching) |

## Key Insights

1. **Break-even analysis**: Direct access becomes more cost-effective when (a) utilization is uneven across users, (b) workload can be served by cheaper models (GPT-4o-mini at $0.15/1M), or (c) organization has existing ML engineering capacity

2. **Salesforce premium justified when**: Organization lacks ML engineering team, needs rapid deployment, values single-vendor governance, and has high per-user utilization

3. **Insurance-specific consideration**: Regulatory compliance costs are baked into Salesforce Trust Layer pricing but must be built separately for direct access — this narrows the cost gap

4. **Pricing trajectory**: Salesforce has increased prices (6% Aug 2025); model API prices consistently decreasing (GPT-4o-mini 99% cheaper than GPT-4 at launch). Long-term economics favor direct access for compute-intensive workloads.

## Sources
- [cirra.ai](https://cirra.ai/articles/salesforce-einstein-vs-third-party-ai) — Salesforce Einstein vs Third-Party AI cost analysis (Oct 2025)
- [softwareseni.com](https://www.softwareseni.com/enterprise-ai-agent-platforms-compared/) — Enterprise AI Agent pricing comparison (Apr 2026)
- [azure.microsoft.com](https://azure.microsoft.com/en-us/pricing/details/azure-openai/) — Azure OpenAI pricing (Apr 2025)
- [querio.ai](https://querio.ai/articles/ai-analytics-platforms-comparison) — AI Analytics platforms pricing (Apr 2026)
