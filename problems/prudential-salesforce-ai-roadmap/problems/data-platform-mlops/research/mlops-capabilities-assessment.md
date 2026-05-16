# MLOps Capabilities: Salesforce vs. Dedicated Platforms

## Summary

Salesforce has no meaningful MLOps story. Its Einstein/Data Cloud offerings provide low-code, CRM-specific prediction capabilities (lead scoring, case classification) and a BYOM integration layer — but zero experiment tracking, no model CI/CD, no drift detection, and no retraining automation. For production ML lifecycle management, organizations must use Databricks MLflow, SageMaker, Azure ML, or Vertex AI, with Salesforce serving only as a data source and prediction consumer.

## Salesforce's ML Capabilities (What Actually Exists)

### Einstein Discovery / Prediction Builder
- Low-code model creation for CRM predictions (lead scoring, opportunity insights)
- AutoML-style: data selected, model auto-built, predictions embedded in records
- No experiment tracking, no hyperparameter logging, no A/B testing framework
- Retraining: manual refresh on schedule, no automated drift triggers

### Model Builder (BYOM)
- Integration layer connecting external ML platforms to Salesforce
- Supported platforms: Databricks, SageMaker, Vertex AI (announced 2023-2024)
- Workflow: Data Cloud zero-copy → external training → model registered → predictions scored in Salesforce
- Provides: endpoint registration, prediction scoring, CRM workflow integration
- Does NOT provide: experiment management, model versioning, monitoring, CI/CD

### What Salesforce Explicitly Lacks
| MLOps Capability | Salesforce Status | Industry Standard |
|-----------------|-------------------|-------------------|
| Experiment tracking | None | MLflow, W&B, SageMaker Experiments |
| Model registry (versioned) | Basic (BYOM endpoint list) | MLflow Registry + Unity Catalog |
| Feature store | None | Databricks Feature Store, Feast |
| Model monitoring/drift | None | SageMaker Model Monitor, Arize, Evidently |
| CI/CD for models | None | Databricks Workflows, SageMaker Pipelines |
| Retraining automation | None | Orchestrated via pipelines + drift triggers |
| A/B testing / canary | None | SageMaker endpoints, Vertex AI |
| Model explainability | Basic (Einstein Discovery) | SHAP, SageMaker Clarify, Responsible AI |
| GPU training compute | None | All major platforms |

## Dedicated MLOps Platform Comparison (2026)

### Databricks (MLflow + Mosaic AI)
- **Experiment tracking**: MLflow native — best-in-class, 30-40% reduction in management overhead [aiadvisorypractice.com]
- **Model registry**: Unity Catalog integration — unified governance across data AND models
- **Feature store**: Built on Delta Lake, integrated with Unity Catalog
- **Monitoring**: Lakehouse Monitoring for drift detection
- **CI/CD**: Databricks Workflows for automated pipelines
- **GenAI**: MosaicML, Vector Search, AI Gateway, Agent Framework
- **Differentiator**: Unified data + ML platform — no data movement between systems

### AWS SageMaker
- **Model Monitor**: Strongest production monitoring (data quality, bias drift, feature attribution) [aiadvisorypractice.com]
- **Pipelines**: Production-grade ML workflow orchestration
- **Limitation**: Collection of services requiring significant configuration; needs experienced AWS ML engineers
- **Best for**: SR 11-7 compliance, EU AI Act documentation for regulated industries

### Azure ML
- **MLflow integration**: Native support for experiment tracking
- **Responsible AI dashboard**: Model documentation and governance
- **Microsoft integration**: Azure DevOps, Power BI, Fabric
- **Best for**: Microsoft-centric regulated enterprises

### Google Vertex AI
- **Feature Store**: Strong online+offline feature serving
- **Gemini/Model Garden**: Access to Google's foundation models
- **Best for**: GCP-native teams with BigQuery data

## Verdict on H4.2

**CONFIRMED**: MLOps capabilities are absent in Salesforce. The platform provides:
- No experiment tracking
- No model CI/CD
- No drift detection or monitoring
- No retraining automation
- No feature store
- No GPU training compute

Salesforce's BYOM/Model Builder is an integration interface, not an MLOps platform. For any organization running production ML (especially regulated financial services requiring SR 11-7 compliance), a dedicated MLOps platform is mandatory.

## Recommended Architecture for Prudential

```
┌─────────────────────────────────────────────────────────────┐
│ PRIMARY MLOps PLATFORM (Databricks/Azure ML)                │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────────┐  │
│ │Experiment│ │  Model   │ │ Feature  │ │   Model       │  │
│ │Tracking  │ │ Registry │ │  Store   │ │ Monitoring    │  │
│ └──────────┘ └──────────┘ └──────────┘ └───────────────┘  │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────────┐  │
│ │  CI/CD   │ │  GPU     │ │Retraining│ │  Governance   │  │
│ │Pipelines │ │ Training │ │Automation│ │ (Unity Cat.)  │  │
│ └──────────┘ └──────────┘ └──────────┘ └───────────────┘  │
└────────────────────────┬────────────────────────────────────┘
                         │ Zero-copy data flow + BYOM predictions
                         ▼
┌─────────────────────────────────────────────────────────────┐
│ SALESFORCE DATA CLOUD                                        │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────────┐  │
│ │  Zero-   │ │  Model   │ │Prediction│ │   CRM         │  │
│ │  Copy    │ │ Builder  │ │ Scoring  │ │ Activation    │  │
│ │  (data)  │ │ (BYOM)   │ │ (infer)  │ │ (workflows)   │  │
│ └──────────┘ └──────────┘ └──────────┘ └───────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Sources
- aiadvisorypractice.com - MLOps Platform Comparison 2026
- mlai.qa - MLOps Platform Comparison 2026
- developer.salesforce.com - Model Builder Databricks Integration (March 2024)
- khired.com - Best MLOps Tools 2026
- tinyctl.dev - Best Machine Learning Platforms 2026
- addepto.com - Best MLOps Platforms 2026
