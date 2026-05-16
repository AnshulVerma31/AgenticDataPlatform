# Perplexity Search: Einstein Discovery & Prediction Builder Capabilities

Source: Perplexity Search, 2026-05-16

## Key Sources Found

### 1. Einstein Discovery Capacities and Requirements (Salesforce Help)
URL: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&language=en_US&type=5

**CRM Analytics Dataset Requirements:**
- Rows: Min 400, Max 20,000,000
- Columns: Min 3, Max 50

**Model Limits:**
- Models created/trained per org per day: 100
- Models per org per month: 500 (can purchase more in blocks of 1,000)
- Concurrent model creation/training: 2
- Models queued at one time: 5

**Prediction Definition Limits:**
- CRM Analytics Plus: Unlimited active definitions
- Einstein Prediction license: 10
- Unique prediction definitions per entity: 3
- Active models per prediction definition: 10

**Prediction Limits (Automated Writeback):**
- Predictions per org per rolling 24h: 5,000,000 (500,000 without high-volume writeback)
- Records scored per org per rolling 24h via Score Data tab: 1,000,000

**On-Demand Prediction Limits:**
- Per org per rolling 24h: 50,000
- Per user per hour: 2,000
- Concurrent requests (native models): 25
- Concurrent requests (BYOM models): 1

**Other Limitations:**
- Multivalue fields not supported

### 2. Einstein Prediction Builder (Cyntexa Guide 2025)
URL: https://cyntexa.com/blog/salesforce-einstein-prediction-builder-guide/
- Point-and-click interface, no coding needed
- Pre-built templates and guided workflows
- Automated feature engineering
- Automated model training and evaluation
- Continuous learning with retraining on new data
- No ETL, data wrangling, or algorithm selection required

### 3. Einstein Model Builder / BYOM
URL: https://atrium.ai/resources/what-is-salesforce-einstein-your-2024-guide-to-einstein-ai-products-and-capabilities/
- Einstein Studio in Data Cloud: build custom predictive AI models
- Integrate models from Databricks
- Connect with LLMs from OpenAI and Azure OpenAI
- Models usable in batch processing, flow actions, Prompt Builder
- Einstein Model Builder: integrates with Google Vertex and Amazon SageMaker
- Live Prediction with Snowflake

### 4. Einstein Discovery Model Types
- Binary classification (yes/no)
- Regression (numeric outcomes)
- Multiclass classification (up to 10 categories)
- Algorithms: GLM, GBM, XGBoost, Random Forest (automatic tournament)
- External models: TensorFlow and Python (scikit-learn) via BYOM
- Bias detection for sensitive variables
- Model cards for transparency
