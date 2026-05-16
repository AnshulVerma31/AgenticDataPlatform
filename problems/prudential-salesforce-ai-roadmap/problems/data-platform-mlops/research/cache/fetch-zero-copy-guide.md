---
tool: download_file
date: 2026-05-16
url: https://xillentech.com/zero-copy-data-cloud-guide/
---

[](https://xillentech.com/)

*   [Home](https://xillentech.com/)
*   [Services](#)
    *   [Agentic AI & Automation](https://xillentech.com/salesforce-agentforce-ai/)
    *   [Salesforce Architecture](https://xillentech.com/salesforce-data-cloud-architecture/)
    *   [Unified Commerce](https://xillentech.com/unified-commerce-shopify-salesforce/)
    *   [Product Engineering](https://xillentech.com/product-engineering-pdo/)
*   [Success Stories](https://xillentech.com/testimonials)
*   [Work](https://xillentech.com/engineering-outcomes/)
*   [Insights](https://xillentech.com/blog-listing/)
*   [About](https://xillentech.com/about-us/)
*   [Schedule Free Call](https://xillentech.com/contact-us/)

[

#### Agentic AI & Automation

Engineer **Autonomous Agents** and **Large Action Models (LAMs)** that execute complex workflows without human intervention.





](https://xillentech.com/salesforce-agentforce-ai/)[

#### Salesforce Architecture

Specialized in **Data Cloud**, **Zero-Copy** integration, and **Industry Clouds** for Automotive, Manufacturing, and Public Sector.





](https://xillentech.com/salesforce-data-cloud-architecture/)[

#### Unified Commerce

Architect seamless **B2B** & **B2C** experiences on **Shopify Plus** and **Salesforce Commerce** with real-time ERP sync.





](https://xillentech.com/unified-commerce-shopify-salesforce/)[

#### Product  
Engineering

From MVP to IPO. We build scalable **SaaS Platforms**, **Flutter Mobile Apps**, and commercial **AppExchange Products**.





](https://xillentech.com/product-engineering-pdo/)

### Ready to Architect Your Digital Future?

Stop building static software. Partner with Xillentech to engineer autonomous workflows and scalable platforms that drive measurable ROI. Fill out the form to schedule your initial architecture review.

[Schedule Free Call](https://xillentech.com/contact-us/)

Stop Building Static Software. We Engineer Autonomous Agents And Large Action Models (LAMs)

×

By

Varunce

April 28, 2026

10–14 minutes

# Zero-Copy Architecture in Salesforce Data Cloud: The Definitive Guide



Table of Contents

*   [Zero-Copy Architecture in Salesforce Data Cloud: The Definitive Guide](#toc-1-zero-copy-architecture-in-salesforce-data-cloud-the-definitive-guide)
*   [What Zero-Copy Actually Means (The Architecture Under the Hood)](#toc-2-what-zero-copy-actually-means-the-architecture-under-the-hood)
*   [Three Zero-Copy Patterns: Query Federation, File Federation & Data Sharing](#toc-3-three-zero-copy-patterns-query-federation-file-federation-data-sharing)
*   [The Zero-Copy Partner Network: Every Major Cloud Platform](#toc-4-the-zero-copy-partner-network-every-major-cloud-platform)
*   [How Zero-Copy Powers Agentforce Agents](#toc-5-how-zero-copy-powers-agentforce-agents)
*   [When NOT to Use Zero-Copy (5 Scenarios Where ETL Still Wins)](#toc-6-when-not-to-use-zero-copy-5-scenarios-where-etl-still-wins)
*   [Implementation Checklist: Getting Zero-Copy Right](#toc-7-implementation-checklist-getting-zero-copy-right)
*   [Real-World Results: FedEx, Wyndham & Heathrow](#toc-8-real-world-results-fedex-wyndham-heathrow)
*   [How Xillentech Architects Zero-Copy for Enterprise Clients](#toc-9-how-xillentech-architects-zero-copy-for-enterprise-clients)
*   [Frequently Asked Questions](#toc-10-frequently-asked-questions)

### Ready to Build Agentic AI That Actually Works?



Move from chat experiments to production reality. Let’s engineer Autonomous Agents and Large Action Models that actually do the work for your enterprise.

[Book a free Architecture Review](https://xillentech.com/contact-us/)

## **Zero-Copy Architecture in Salesforce Data Cloud: The Definitive Guide**

**In Q3 FY2026, Salesforce [Data Cloud](https://xillentech.com/salesforce-data-cloud-architecture/) ingested 32 trillion records in a single quarter.** Of those, 15 trillion flowed through Zero-Copy connectors — a 341% year-over-year surge.

That ratio tells you everything: nearly half of all enterprise data entering Data Cloud never actually enters Data Cloud. It stays exactly where it is — in Snowflake, Databricks, BigQuery, or Redshift — and gets queried in place.

This is Zero-Copy architecture. And it’s fundamentally changing how enterprises think about data integration.

The traditional approach — extract data from your warehouse, transform it, load it into Salesforce, maintain the pipeline, reconcile the copies — costs 2,000 Data Cloud credits per million records. Zero-Copy federation costs 70 credits per million. That’s a 28.5x reduction in per-row credit costs.

But the cost savings aren’t even the biggest win. The biggest win is that your data is always current, always governed at the source, and never duplicated. No stale copies. No sync conflicts. No ETL pipelines to maintain at 3 AM.

This guide covers how Zero-Copy works under the hood, the three federation patterns you need to understand, which platforms are supported, when to use it versus traditional integration, how it powers [Agentforce](https://xillentech.com/salesforce-agentforce-ai/) agents, and a practical implementation checklist.



## **What Zero-Copy Actually Means (The Architecture Under the Hood)**

Zero-Copy is a bidirectional data federation technology built into Salesforce Data Cloud. Instead of moving data between systems, it uses advanced metadata management and query pushdown to access external tables without creating, persisting, or hosting copies.

The foundation enabling this is Apache Iceberg — the open table format that underpins Data Cloud’s internal lakehouse. Salesforce Engineering reports that Data Cloud currently manages 4 million Iceberg tables spanning 50 petabytes of data, powered by Spark, Hyper, and Trino processing engines.

Because Iceberg is an open standard, Data Cloud’s query engines can read external Iceberg tables natively. This is what makes storage-level file federation possible without proprietary lock-in. Your Snowflake data stays in Snowflake’s format. Your Databricks data stays in Delta Lake. Data Cloud reads both through the Iceberg abstraction.

The practical impact: a customer action at 8 PM — an abandoned cart, a warranty claim, a service request — **is immediately available to Agentforce agents, Marketing Cloud journeys, and Service Cloud workflows.** No waiting for the next-day batch sync. No reconciling stale copies. The data is live because it was never copied in the first place.

## **Three Zero-Copy Patterns: Query Federation, File Federation & Data Sharing**

### **Pattern 1: Query Federation (Data-In via External Compute)**

Data Cloud sends SQL queries via JDBC to the external system’s compute layer. Snowflake’s engine, Databricks SQL, BigQuery, or Redshift executes the query and returns only the result set. This is the simplest pattern to set up and supports all four major platforms.

Two sub-modes: **Live Query** (pure zero-copy, nothing persists, 70 credits per million rows) and **Cached Acceleration** (temporarily caches results in Data Cloud with configurable refresh from 15 minutes to 7 days, 2,000 credits per million rows). Use Live for real-time dashboards. Use Cached for frequently-read, semi-static data.

### **Pattern 2: File Federation (Data-In via External Storage)**

The newer and more powerful approach. Instead of querying the external compute layer, Data Cloud’s Hyper engine **reads Parquet data files directly from external storage** — bypassing the external system’s compute entirely. It uses the Iceberg REST Catalog to understand data layout, then accesses files in S3 or Azure Blob.

File Federation eliminates dual compute billing, supports change data feeds natively (enabling Data Actions without caching), and delivers near-native latencies when data and compute are co-located. Salesforce now recommends File Federation over Query Federation wherever the external platform supports it. Currently GA for Databricks and generic Iceberg catalogs.

### **Pattern 3: Data Sharing (Data-Out to External Systems)**

The reverse direction. External systems query Data Cloud’s enriched, unified data — profiles, segments, calculated insights — without outbound ETL. Snowflake uses Secure Data Sharing. Databricks uses Delta Sharing and Unity Catalog. BigQuery uses Analytics Hub. At 800 credits per million rows, it’s costlier than inbound federation but eliminates outbound pipeline maintenance entirely.

**Feature**

**Query Federation**

**File Federation**

**Data Sharing**

Direction

Data-In

Data-In

Data-Out

Compute used

**External engine**

**Data Cloud Hyper**

**External engine**

Credits/1M rows

**70 (Live) / 2,000 (Cached)**

**70**

**800**

Change feeds

**Not supported (Live)**

**Supported natively**

**N/A**

Best for

**Simple queries, all platforms**

**Large datasets, same region**

**Sharing enriched data out**

Platforms

**Snowflake, Databricks, BigQuery, Redshift**

**Databricks, Iceberg catalogs**

**Snowflake, Databricks, BigQuery**

## **The Zero-Copy Partner Network: Every Major Cloud Platform**

Salesforce launched the **Zero-Copy Partner Network on April 25, 2024**, at Salesforce World Tour NYC. The network now includes Snowflake (first partner, announced Dreamforce 2022), Google BigQuery (GA early 2024), Databricks (query + file federation), Amazon Redshift (query federation via Glue Data Catalog), Microsoft Fabric (under development), and IBM.

ISV Data Kit partners — companies distributing enrichment data through Zero-Copy — include Dun & Bradstreet, Moody’s, ZoomInfo, Workday, and The Weather Company. These partners deliver data directly to Data Cloud customers without any data movement. SI partners include Accenture, Deloitte, PwC, Capgemini, and Wipro.

Each platform uses native authentication: Snowflake via RSA key pairs, Databricks through Unity Catalog with credential vending, Redshift through Glue and Lake Formation, BigQuery through Analytics Hub. Private Connect is available for secure access to sources locked in an AWS VPC.



## **How Zero-Copy Powers Agentforce Agents**

Data Cloud is the heart of Agentforce’s intelligence. Here’s the chain: external data connects to Data Cloud via Zero-Copy, creating External Data Lake Objects (DLOs). These map to Data Model Objects (DMOs) — the canonical business model with 89+ standard objects. Agentforce’s Atlas Reasoning Engine queries DMOs through auto-launched Flows, grounding every AI response in live enterprise data.

The critical insight: an Agentforce agent can access real-time warranty data from Snowflake, loyalty data from Databricks, and CRM data from Sales Cloud through a single unified model — without any of these sources needing to move data. This is exactly how [DealerVogue](https://xillentech.com/product-engineering-pdo/) works: the agent queries OEM parts inventory via Zero-Copy while simultaneously accessing Automotive Cloud vehicle records natively.

Heathrow Airport demonstrates this at scale: Zero-Copy unifies millions of passenger records across Databricks, Azure, and Smart IVR databases, providing Agentforce’s “Hallie” agent with a complete passenger view — **achieving 90% chat resolution without human transfer.**

## **When NOT to Use Zero-Copy (5 Scenarios Where ETL Still Wins)**

**1\. Sub-second, high-frequency read patterns.** Live Query performance depends on the external system. If Snowflake is slow, your queries are slow. CRMA dashboards firing 10–12 concurrent queries can saturate external concurrency limits. Use physical ingestion or Cached Acceleration for these workloads.

**2\. Complex pre-consumption transformations.** External data must map to Salesforce’s Customer 360 Data Model. If transformation logic is heavy, design it outside Data Cloud first. Not all Data Cloud features work with federated data.

**3\. Availability-dependent workloads.** If the external source goes down, data access is disrupted — there’s no local fallback. Organizations requiring continuity during external outages need a local copy.

**4\. Trigger-dependent workflows (without File Federation).** In Live Query mode, zero-copy calls are initiated from Salesforce to the external system — external data changes cannot trigger Salesforce actions. File Federation with change data feeds solves this, but only for supported platforms.

**5\. High-volume, frequently-queried datasets.** Federation credits are charged per access — every query consumes credits, not just initial ingestion. Combined with dual billing from the external provider, frequently queried large datasets can become more expensive than one-time batch ingestion.

**The optimal architecture combines both:** federate the long tail of external data queried infrequently, ingest the high-velocity streams that power sub-second experiences, and use File Federation wherever Iceberg tables are available to minimize cost and latency.

## **Implementation Checklist: Getting Zero-Copy Right**

**1\. Data Cloud license:** Free provisioning available for Enterprise Edition and above (includes 250,000 credits and 1 TB storage). Verify your edition supports Data Cloud.

**2\. Region co-location:** Deploy Data Cloud and your external platform in the same cloud region. Data locality is the single biggest performance lever.

**3\. Credential setup:** RSA key pair for Snowflake, Unity Catalog for Databricks, Glue Data Catalog for Redshift, Analytics Hub for BigQuery.

**4\. Create the connection:** Data Cloud Setup → External Integrations → New Connection → Select platform → Enter credentials → Verify “Active.”

**5\. Configure Data Streams:** Select objects, assign category (Profile/Engagement/Other), set primary key, choose Live vs Cached mode.

**6\. Map DLOs to DMOs:** Map External Data Lake Objects to standard or custom Data Model Objects through the harmonization layer.

**7\. Keep related tables on the same method:** Mixing accelerated and live tables breaks query pushdown optimization. This is the #1 implementation mistake.

**8\. Monitor credit consumption:** Use the Digital Wallet to track federation credit usage by connection and stream. Set alerts for unusual consumption.

## **Real-World Results: FedEx, Wyndham & Heathrow**

**FedEx:** Implemented Zero-Copy with Databricks in under two weeks. Reported +2,000% ROI. Tasks that previously required hours of data synchronization now take seconds. Enabled quote abandonment recovery, dormant account reactivation, and international expansion targeting.

**Wyndham Hotels:** Unified 165 million guest records across Amazon Redshift, Sabre, and Salesforce Clouds. Achieved 90-second reduction in average handle times, 55% improvement in franchisee-resolved cases, and 33% reduction in days to close a case.

**Heathrow Airport:** Zero-Copy unifies passenger records across Databricks, Azure, and IVR databases. Agentforce’s “Hallie” agent achieves 90% chat resolution via WhatsApp for 83 million annual passengers.

## **How Xillentech Architects Zero-Copy for Enterprise Clients**

At Xillentech, Zero-Copy is the default data architecture for every Salesforce engagement:

**DealerVogue (Automotive):** Zero-Copy federation queries OEM warranty systems and parts inventory in real-time. The Agentforce agent checks warranty coverage, parts availability, and schedules service — all via federated data. No ETL. No stale copies.

**MedVogue (Healthcare):** Patient records from EHR systems accessed via Zero-Copy, with identity resolution unifying records across providers. HIPAA compliance maintained because data never leaves the governed source system.

**ConnectVogue (AppExchange):** BYOK architecture leverages Zero-Copy to connect customer data sources without requiring data to enter our infrastructure — a key differentiator for enterprise security reviews.

**Zero-Copy isn’t just a cost optimization. It’s an architecture decision that determines whether your Agentforce agents operate on stale snapshots or live enterprise data. We’ve made our choice. The 341% YoY adoption growth suggests the market is making the same one.**

## Frequently Asked Questions

#### ********************What is Zero-Copy in Salesforce Data Cloud?********************

Zero-Copy is a bidirectional data federation technology that allows Salesforce Data Cloud to query external data warehouses (Snowflake, Databricks, BigQuery, Amazon Redshift) without copying, moving, or duplicating the data. Instead of traditional ETL pipelines that extract and load data, Zero-Copy sends queries to external systems and receives only the results. This keeps data fresh, governed at the source, and eliminates redundant storage. Zero-Copy federation costs 70 credits per million records versus 2,000 for batch pipelines — a 28.5x cost reduction.

#### ********************How does Zero-Copy architecture work?********************

Zero-Copy uses advanced metadata management and query pushdown built on Apache Iceberg, the open table format underpinning Data Cloud’s lakehouse. Three patterns exist: Query Federation sends SQL via JDBC to the external system’s compute engine. File Federation reads Parquet files directly from external storage using Data Cloud’s Hyper engine, bypassing external compute entirely. Data Sharing exposes enriched Data Cloud data to external platforms without outbound ETL. All three directions operate without physical data movement — only metadata references and query results traverse the network.

#### ********************What is the difference between Zero-Copy and ETL?********************

ETL (Extract, Transform, Load) physically copies data from source systems into Salesforce, creating duplicate datasets that require storage, synchronization pipelines, and ongoing maintenance. Data is stale by hours or days. Zero-Copy leaves data in place and queries it live. ETL costs 2,000 Data Cloud credits per million rows; Zero-Copy federation costs 70. ETL requires pipeline maintenance and produces sync conflicts. Zero-Copy eliminates both. However, ETL is still preferred for high-frequency sub-second reads, complex transformations, and workloads requiring offline access.

#### ********************Which platforms support Zero-Copy with Data Cloud?********************

The Zero-Copy Partner Network (launched April 2024) includes Snowflake (query federation + data sharing), Databricks (query + file federation + data sharing), Google BigQuery (query federation + data sharing), Amazon Redshift (query federation via Glue Data Catalog), and Microsoft Fabric (under development). ISV Data Kit partners include Dun & Bradstreet, Moody’s, ZoomInfo, Workday, and The Weather Company. Each platform uses native authentication and governance mechanisms.

#### ********************What is the difference between query federation and file federation?********************

Query Federation sends SQL queries to the external platform’s compute engine (Snowflake, Databricks SQL) which executes the query and returns results. You pay both Salesforce credits and external compute costs. File Federation has Data Cloud’s Hyper engine read data files directly from external object storage (S3, Azure Blob), bypassing external compute entirely. File Federation eliminates dual compute billing, supports change data feeds natively, and delivers better latency when co-located. Salesforce recommends File Federation wherever supported.

#### ********************How does Zero-Copy power Agentforce?********************

External data connects to Data Cloud via Zero-Copy, creating External Data Lake Objects (DLOs) mapped to Data Model Objects (DMOs) — the canonical business model with 89+ standard objects. Agentforce’s Atlas Reasoning Engine queries DMOs through auto-launched Flows, grounding AI responses in live enterprise data from any federated source. An agent can simultaneously access warranty data from Snowflake, CRM data from Sales Cloud, and inventory data from Databricks through a unified model — all in real-time, without ETL.

#### **How much does Zero-Copy cost?**

Zero-Copy Query Federation (Live mode) costs 70 Data Cloud credits per million rows queried. Cached Acceleration costs 2,000 credits per million rows (same as batch ingestion). File Federation costs 70 credits per million rows. Data Sharing (outbound) costs 800 credits per million rows. At $0.005 per credit ($500 per 100,000 credits), federating a billion records costs approximately $350 versus $10,000 for batch ingestion. However, organizations also pay external platform compute costs for query federation — File Federation in the same cloud region eliminates this dual billing.

### ******************Ready to Eliminate ETL and Ground Your Agents in Live Data?******************

At Xillentech, Zero-Copy Data Cloud federation is the default architecture for every engagement. We’ve implemented it for automotive (DealerVogue), healthcare (MedVogue), and AppExchange (ConnectVogue). 15 trillion records per quarter flow through Zero-Copy for a reason — it’s faster, cheaper, and keeps your data live.

[************Book a Free Zero-Copy Architecture Assessment************](https://xillentech.com/contact-us/)



### Varun Patel

#### Founder & CEO of Xillentech

Founder & CEO of Xillentech, an IP-Led Product Engineering Studio specializing in Agentic AI, Salesforce Architecture, and Unified Commerce. Varun leads a team of 60+ engineers building autonomous enterprise systems using Agentforce, Data Cloud, and the Vogue Protocol. 8+ Agentforce certifications.

[](https://www.linkedin.com/in/thevarunpatel?originalSubdomain=in)

## Recommanded for you

[  
](https://xillentech.com/what-challenge-does-generative-ai-face-with-respect-to-data/)

  
September 22, 2025

#### [  
Why Agentic AI Fails Without Data Architecture](https://xillentech.com/what-challenge-does-generative-ai-face-with-respect-to-data/)  

Learn how to solve generative AI data challenges with expert…

[  
Read More  
](https://xillentech.com/what-challenge-does-generative-ai-face-with-respect-to-data/)

[  
](https://xillentech.com/llmops-operationalizing-large-language-models-for-scalable-application/)

  
April 16, 2026

#### [  
LLMOps for Enterprise: Operationalizing Large Action Models on Salesforce Data Cloud](https://xillentech.com/llmops-operationalizing-large-language-models-for-scalable-application/)  

LLMOps for Enterprise: Operationalizing Large Action Models on Salesforce Data…

[  
Read More  
](https://xillentech.com/llmops-operationalizing-large-language-models-for-scalable-application/)

[  
](https://xillentech.com/integrating-generative-ai-into-your-product-development/)

  
April 14, 2026

#### [  
Integrating Agentforce into Your Salesforce Org: Step-by-Step Architecture Guide](https://xillentech.com/integrating-generative-ai-into-your-product-development/)  

Integrating Agentforce into Your Salesforce Org: Step-by-Step Architecture Guide 8,000+…

[  
Read More  
](https://xillentech.com/integrating-generative-ai-into-your-product-development/)



[](https://xillentech.com/)

The Agentic AI Studio for Salesforce & Shopify. We engineer Autonomous Agents and Large Action Models (LAMs) that operationalize your data. Specialized in Agentforce, Headless Commerce, and Industry Cloud implementations for the modern enterprise.

## Subscribe to Our Newsletter

  

  
  
  

##### Services

[Specialized Industry Clouds](https://xillentech.com/salesforce-data-cloud-architecture/)

[Unified Commerce & Mobile](https://xillentech.com/unified-commerce-shopify-salesforce/)

[Agentforce & AI Automation](https://xillentech.com/salesforce-agentforce-ai/)

[Product Engineering](https://xillentech.com/product-engineering-pdo/)

##### Company

[About us](https://xillentech.com/about-us/)

[Work](https://xillentech.com/engineering-outcomes/)

[Insights](https://xillentech.com/blog-listing/)

Career

##### Get in Touch

[+1 (346) 666-7686](https://wa.link/8ese0i)

[Info@xillentech.com](mailto:Info@xillentech.com)

[Career@xillentech.com](mailto:Career@xillentech.com)

[](https://www.linkedin.com/company/xillentech/)

[](https://www.facebook.com/xillentech)

[](https://www.instagram.com/xillentech/)

[](https://x.com/XillenTech)









© Xillentech. All Rights Reserved

[T&C](https://xillentech.com/terms-conditions/)

[Privacy Policy](https://xillentech.com/privacy-policy/)



Online · Ready to help

×

Powered by Xillentech AI

