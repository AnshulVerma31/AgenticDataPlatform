# Hypothesis Tree

## Initial Hypothesis

**Salesforce AI capabilities (Einstein, Data Cloud, Agentforce) are genuinely best-in-class only in Customer Engagement orchestration — where deep CRM integration creates structural advantage — and should be adopted there. For Predictive Analytics, Generative AI, Agentic AI, Data Platform, and MLOps, Azure/Databricks/GCP/OSS alternatives are superior and should be preferred as Prudential's primary platforms.**

This hypothesis reflects the guiding principle's skepticism: Salesforce earns its place only where it demonstrably outperforms or matches best alternatives. The burden of proof is on Salesforce to justify adoption in each domain.

## Hypothesis Structure

### H1: Salesforce is NOT best-in-class for Predictive Analytics

*Salesforce Einstein Prediction Builder and Einstein Discovery are inferior to Azure ML / Databricks / GCP Vertex AI for insurance-grade predictive models (underwriting risk, claims prediction, CLV, churn).*

#### H1.1: Einstein's modeling capabilities are constrained relative to full ML platforms
- **Test**: Compare model types, feature engineering, custom algorithm support, and scalability across platforms
- **Data needed**: Einstein Discovery feature limits vs. Databricks/Azure ML/Vertex AI capabilities; benchmark studies
- **Priority**: Must — determines whether Salesforce can even serve the use case

#### H1.2: Insurance-specific predictive models require data volumes and complexity beyond Salesforce's architecture
- **Test**: Assess data volume limits, real-time scoring throughput, and ability to incorporate external data (IoT, claims history, medical data)
- **Data needed**: Data Cloud ingestion limits; comparative throughput benchmarks; insurance ML case studies
- **Priority**: Must — insurance underwriting models are data-intensive by nature

#### H1.3: Prudential's priority use cases (hyper-personalized offering, value-based segmentation) require capabilities that favor open platforms
- **Test**: Map use cases 1, 7, 12 from the agent experience roadmap to platform capability requirements
- **Data needed**: Feature requirements for next-best-action scoring, customer segmentation at scale, real-time personalization
- **Priority**: Should — connects platform choice to actual business priority

### H2: Salesforce is NOT best-in-class for Generative AI

*Einstein GPT and Salesforce's generative AI capabilities are wrappers around foundation models (primarily OpenAI) with limited differentiation vs. direct Azure OpenAI, GCP Vertex AI, or OSS deployments — and with meaningful constraints on customization, model choice, and data governance.*

#### H2.1: Einstein GPT provides limited model choice and fine-tuning capability compared to Azure OpenAI or direct model access
- **Test**: Compare available models, fine-tuning options, prompt engineering tooling, and model switching flexibility
- **Data needed**: Einstein GPT model catalog vs. Azure OpenAI / Bedrock / Vertex AI model availability; fine-tuning APIs
- **Priority**: Must — model flexibility is critical for insurance-specific language tasks

#### H2.2: GenAI use cases in Prudential's roadmap (pre-pitch support, coaching, content generation) can be served equally or better by direct model access
- **Test**: Map use cases 6, 8, 16-18 to platform requirements; assess whether Salesforce's CRM-embedded GenAI adds genuine value vs. standalone deployment
- **Data needed**: Comparative cost, latency, customization depth for agent-facing GenAI features
- **Priority**: Should — tests whether CRM embedding justifies the constraints

#### H2.3: Data governance and IP protection requirements favor direct model deployments over Salesforce-intermediated access
- **Test**: Compare data residency, model isolation, prompt/completion logging, and IP retention policies
- **Data needed**: Salesforce Trust Layer specifications vs. Azure/GCP private endpoint capabilities
- **Priority**: Should — critical for regulated financial services

### H3: Salesforce Agentforce is NOT best-in-class for Agentic AI

*Agentforce is an early-stage orchestration layer that lacks the flexibility, tool-use breadth, and enterprise-grade reliability of Azure AI Agent Service, LangChain/LangGraph, CrewAI, or custom agent frameworks for complex insurance workflows.*

#### H3.1: Agentforce's tool-use and multi-step reasoning capabilities are more constrained than open frameworks
- **Test**: Compare agent architecture flexibility — number of tool integrations, reasoning chain depth, error handling, human-in-the-loop patterns
- **Data needed**: Agentforce GA capabilities (tool limits, supported actions, orchestration patterns) vs. LangGraph/Azure Agent architectures
- **Priority**: Must — determines whether complex claims/servicing workflows can be automated

#### H3.2: Agentforce is best suited for CRM-bounded tasks but inadequate for cross-system insurance processes
- **Test**: Assess whether Agentforce agents can orchestrate actions across non-Salesforce systems (policy admin, claims, underwriting engines)
- **Data needed**: Integration architecture, connector availability, API call patterns for cross-system orchestration
- **Priority**: Must — insurance workflows span many systems beyond CRM

#### H3.3: The agentic AI space is evolving too rapidly for platform lock-in to be prudent
- **Test**: Assess pace of change in agent frameworks, risk of betting on a single vendor's architecture
- **Data needed**: Release cadence comparison, community adoption metrics, enterprise case studies
- **Priority**: Could — strategic consideration rather than capability test

### H4: Salesforce Data Cloud is NOT best-in-class as a Data Platform / Lakehouse, and its MLOps capabilities are inferior

*Data Cloud is a customer data platform (CDP) optimized for CRM unification, not a general-purpose lakehouse. For unified data architecture, governance, and MLOps (model training, deployment, monitoring), Databricks/Azure Fabric/Snowflake are superior.*

#### H4.1: Data Cloud lacks lakehouse-grade capabilities (open formats, SQL analytics, ML workloads) compared to Databricks/Fabric
- **Test**: Compare storage formats, query engines, support for Delta/Iceberg, compute scalability, and analytical workloads
- **Data needed**: Data Cloud architecture documentation vs. Databricks Unity Catalog / Azure Fabric capabilities
- **Priority**: Must — determines whether Data Cloud can serve as a primary data platform

#### H4.2: MLOps capabilities (experiment tracking, model registry, CI/CD for models, monitoring) are absent or primitive in Salesforce
- **Test**: Compare Einstein model lifecycle management vs. MLflow/Databricks/Vertex AI/SageMaker MLOps toolchains
- **Data needed**: Einstein model deployment options, monitoring capabilities, retraining automation vs. full MLOps platforms
- **Priority**: Must — Prudential needs production-grade ML lifecycle management

#### H4.3: Data Cloud has legitimate value as a real-time customer profile layer that complements (but does not replace) a primary lakehouse
- **Test**: Assess Data Cloud's strengths in identity resolution, real-time profile unification, and CRM data activation
- **Data needed**: CDP-specific capability comparison (Data Cloud vs. Segment, mParticle, Amperity); integration patterns with external lakehouses
- **Priority**: Should — identifies where Salesforce adds incremental value without being primary

#### H4.4: Data governance and lineage capabilities in Data Cloud are insufficient for regulated financial services
- **Test**: Compare data cataloging, lineage tracking, access controls, audit trails against Databricks Unity Catalog / Purview
- **Data needed**: Compliance certifications, governance feature comparison, regulatory audit support
- **Priority**: Should — insurance regulatory requirements are stringent

### H5: Salesforce IS best-in-class for Customer Engagement orchestration within CRM-centric workflows

*For omnichannel orchestration, next-best-action within CRM context, and agent-facing engagement tools, Salesforce's integrated platform (Marketing Cloud, Einstein NBA, Service Cloud + AI) provides genuine structural advantage that alternatives cannot easily replicate.*

#### H5.1: Salesforce's embedded AI-in-CRM delivers superior agent experience for engagement use cases
- **Test**: Assess whether the tight coupling of AI recommendations within the agent workflow (Service/Sales Cloud UI) creates meaningfully better UX than bolting external AI into CRM
- **Data needed**: Agent productivity benchmarks, adoption rates for embedded vs. external AI tools, UX friction comparison
- **Priority**: Must — validates the core claim that CRM integration matters

#### H5.2: Next-best-action and journey orchestration are more mature in Salesforce than standalone alternatives for insurance distribution
- **Test**: Compare Marketing Cloud + Einstein NBA capabilities vs. Adobe AEP, Pega CDH, or custom-built NBA engines
- **Data needed**: Feature comparison (journey builder, decisioning, real-time triggers); insurance-specific case studies
- **Priority**: Must — tests whether Salesforce is actually best-in-class, not just good enough

#### H5.3: Prudential's priority agent experience use cases (1.1) align strongly with Salesforce's strengths in embedded engagement
- **Test**: Map use cases 1, 3, 6, 7, 12 to Salesforce capabilities; assess whether they are better served by Salesforce or by external AI piped into CRM
- **Data needed**: Detailed capability mapping; assessment of whether "embedded" vs. "integrated" matters for these specific use cases
- **Priority**: Should — connects platform verdict to actual business priorities

## MECE Check

| Branch | Mutually Exclusive? | Collectively Exhaustive? |
|--------|---------------------|--------------------------|
| H1 (Predictive) vs H2 (GenAI) | Yes — different model types, different capabilities, different platform requirements | — |
| H3 (Agentic) vs H1-H2 | Yes — agentic is orchestration layer, not model capability | — |
| H4 (Data/MLOps) vs H1-H3 | Yes — infrastructure/platform layer vs. application-layer AI | — |
| H5 (Engagement) vs H1-H4 | Yes — business outcome layer (CRM-embedded) vs. horizontal AI capabilities | — |
| H1-H5 collectively | — | Covers all 6 scoped domains (MLOps merged into H4 as infrastructure) |

**Exhaustiveness note**: The six evaluation domains map as follows: Predictive Analytics (H1), Generative AI (H2), Agentic AI (H3), Data Platform + MLOps (H4, combined as related infrastructure), Customer Engagement (H5). All domains covered.

## Key Uncertainties

- **H3 (Agentic AI)**: Highest uncertainty — Agentforce is newest and evolving fastest; mid-2026 GA capabilities may surprise in either direction
- **H5 (Customer Engagement)**: Highest impact if wrong — if Salesforce is NOT best-in-class even here, the recommendation becomes "limit Salesforce to core CRM only"
- **H4.3 (Data Cloud as complement)**: Determines the nuance of the recommendation — whether Salesforce has ANY data platform role

## Sub-Problems Created

| Hypothesis | Sub-Problem | Path |
|------------|-------------|------|
| H1: Predictive Analytics | Salesforce vs. alternatives for insurance predictive models | `prudential-salesforce-ai-roadmap/predictive-analytics` |
| H2: Generative AI | Salesforce GenAI vs. direct model access for insurance use cases | `prudential-salesforce-ai-roadmap/generative-ai` |
| H3: Agentic AI | Agentforce vs. open agent frameworks for insurance workflows | `prudential-salesforce-ai-roadmap/agentic-ai` |
| H4: Data Platform & MLOps | Data Cloud vs. lakehouse platforms for data infrastructure and ML lifecycle | `prudential-salesforce-ai-roadmap/data-platform-mlops` |
| H5: Customer Engagement | Salesforce engagement orchestration vs. alternatives for agent-facing workflows | `prudential-salesforce-ai-roadmap/customer-engagement` |
