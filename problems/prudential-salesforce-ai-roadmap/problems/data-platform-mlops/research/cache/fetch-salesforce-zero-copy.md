---
tool: download_file
date: 2026-05-16
url: https://www.salesforce.com/data/connectivity/zero-copy/
---

[

Skip to content

](#main-content)

# Why Data 360’s Zero Copy Makes Business and Technical Sense

*   Share the story
    
*   [
    
    
    
    ](<https://www.linkedin.com/shareArticle?mini=true&url=https://www.salesforce.com/data/connectivity/zero-copy/&title=Data Cloud - Zero Copy Connectivity>)
*   [
    
    
    
    ](<https://twitter.com/intent/tweet?text=Data Cloud - Zero Copy Connectivity&url=https://www.salesforce.com/data/connectivity/zero-copy/>)
*   [
    
    
    
    ](https://www.facebook.com/sharer/sharer.php?u=https://www.salesforce.com/data/connectivity/zero-copy/)
*   
    

Enterprises now store more data than ever. But data gaps still exist between data warehouses and business applications, including for Sales, Service, Marketing and Commerce. This challenge grows exponentially as AI agents are used in business applications. Customer interactions, automation and AI-driven insights require real-time access to data, but traditional integration methods including ETL or APIs create latency, complexity, and friction. Salesforce Data 360 bridges this gap with Salesforce zero copy.

Zero copy is a data federation technology that enables enterprises to access and query data without copying it. While some form of data federation has existed for years, adoption has been slow due to complexity and lack of seamless integration into enterprise platforms. Salesforce Data 360’s zero copy, however, differentiates itself not only because it removes the need for traditional ETL data replication, but also because it can scale to meet diverse business application and agentic needs. This means organizations can power _all_ their applications with the freshest data—without costly, time-consuming data movement.

## What are the advantages of zero copy?

Data 360 zero copy solves a number of key problems that enterprises face, including:

*   **Harmonized data across sources via metadata**

Traditional approaches often create data silos, making it difficult to unify and analyze data across Sales, Service, Commerce and Marketing platforms. zero copy eliminates this by enabling direct access to data without duplication or migration, keeping it within its original secure environment, and alleviating the risks and complexities of managing and migrating personally identifiable information (PII).

*   **Real-time insights and data synchronization**

With zero copy, businesses can query data across multiple systems in real time, ensuring that decision-making is always based on the most up-to-date information.

*   **Simplified monitoring and maintenance**

Legacy approaches require constant monitoring to address failures in data copying processes. zero copy removes this burden as data is not copied over.

*   [**Agentic AI**](https://www.salesforce.com/agentforce/ai-agents/) **apps powered with all your data and governance parameters**

Agentforce agents for customer experiences, sales, service, marketing, commerce, AI, analytics, and automation can access your enterprise structured and unstructured data via zero copy, with Governance, to power AI-based experiences internally and externally.

## Zero- copy connectivity choices

Let’s face it. Depending on data volume and velocity, sometimes a physical copy is the best answer and other times leaving data where it lives. Salesforce zero copy complements existing Data 360 capabilities to ingest data into the Data 360 Data Lake.

Data 360 customers have the choices below about how to access data and optimize performance and cost.

*   **Physical ingest:** Depending on the type, velocity, and volume of the data you can always choose to physically ingest a copy into Data 360.
*   **Zero copy Live Query:** In the true nature of zero copy, Live Query allows Data 360 to access your Data Lake’s tables dynamically, pulling only the required data based on system design and specified criteria. This streamlined method supports critical operations such as segmentation, unification, and the creation of actionable insights. This data is not hosted in Data 360’s Data Lake and the only records that persist are the Data 360 curated views, such as Unified Individual.
*   **Zero copy Cached Acceleration:** While zero copy does remove the need to persist External Data Lake tables in Data 360, that doesn’t mean that there aren’t processes and scenarios where temporarily persisting or caching a copy of the data may still be necessary or advantageous. With **Cached Acceleration**, Data 360 can temporarily cache the external data and periodically and incrementally refresh that copy. You can decide what option is best on a per-stream basis, avoiding a one-size-fits-all approach for each table or source. This is an optional optimization, not a requirement. When data caching is recommended, it’s to enhance query performance for large datasets or to help clients control cost based on query volume.

## Bi-directional zero copy: Federation and sharing

Data 360’s zero copy is bi-directional, meaning the data from external data lakes is available as if it were natively stored within [Data 360](https://www.salesforce.com/data/). Additionally, the enriched, unified data from Salesforce Data 360 can be effortlessly integrated or shared back into your data lake without copies, eliminating the need for any outbound ETL processes.

1.  **Data in (data federation):** External data sources (e.g., data warehouses or lakes) are queried live by Salesforce Data 360, which lets you access and use data without copying it into Salesforce systems. This federation capability works in two primary modes: query federation and file federation.
2.  **Data out (data sharing):** Insights generated within Salesforce Data 360 (e.g., segmentation, identity resolution, analytics) can be accessed by external platforms like Snowflake in real time, maintaining synchronization without duplication.



## Simultaneous, multi-source zero copy

Using advanced metadata management and query pushdown techniques, zero copy allows you to leverage tables from all major hyperscalers such as Snowflake, Data Bricks, Redshift or Big Query in Data 360 without having to create, persist and host a copy of the selected tables in Data 360. Zero copy supports not only querying external data in Data 360—it allows external data lakes to query enriched or unified Salesforce Data 360 tables, and generate insights in real time, without outbound duplication. This dual capability is distinctive to Data 360.



## Query or file federation

Salesforce Data 360 leverages Apache Iceberg, a high-performance open table format, to store, manage, and process large-scale data efficiently. Iceberg is designed to handle petabyte-scale datasets across cloud storage while enabling fast queries, optimized data versioning, and seamless data lakehouse architecture integration. Iceberg enables Salesforce zero copy, which allows external data to be federated into Data 360 without moving or duplicating it. This means Data 360 can query data where it resides, leveraging Iceberg’s indexing and metadata management for optimal performance.



Additionally, Iceberg plays a crucial role in File Federation _(In Beta Now)_, allowing Data 360 to directly access external storage without involving the external system’s compute resources, making it a foundational technology for zero copy’s ability to query and integrate data at scale.

Zero copy offers two approaches for federated data access.

1\. **Query federation**

Query federation enables Data 360 to access external data by federating queries directly to the external source via JDBC drivers. For example, when a query in Data 360 requires data, the query engine identifies the external source and leverages the Hyperscaler’s JDBC driver to fetch the data dynamically. The data is processed in memory and discarded after use—no data is stored in Data 360.

2\. **File federation** (In Beta Now)

File federation operates similarly to query federation but does not involve the external source’s compute resources. Unlike query federation—where the external system processes the query—file federation allows Data 360 to interact directly with external storage without engaging the compute layer of the external data warehouse. This approach provides efficient access to large datasets while preserving performance and cost efficiency.

## Serve all enterprise data to your CRM via zero copy

Salesforce CRM data is synched in near real-time to Data 360. Any updates—whether it's a new customer record, an opportunity change, or a support case—are reflected instantly in Data 360. This near real-time synchronization ensures that your most critical business data is always up to date and can be effortlessly joined with zero copy data from your external warehouses. All Salesforce applications (including Sales Cloud, Service Cloud, and Commerce Cloud) can leverage Zero Copied data for AI-powered insights, real-time personalization, llow automation, and agent recommendations. Think of this as double zero copy–once data is accessed in Data 360 via zero copy, it can be leveraged across the Salesforce ecosystem without being physically stored again. This deep integration ensures real-time insights and consistent data availability nda maintains governance and compliance standards.

Conversely, since zero copy is bi-directional, you can also project enriched data, AI-driven insights, or CRM-warehouse-joined datasets back to your data warehouse. With [Data 360 One](https://developer.salesforce.com/blogs/2024/10/data-cloud-one-is-now-generally-available), you can reference and use federated data across multiple connected Salesforce orgs.



## The importance of harmonization

Data 360 zero copy lets you access data where it lives without a copy but what happens when a table in an external system accessed via zero copy is changed—for example, a column is renamed or maybe deleted? This is where Data 360 shines. Data 360 explicitly separates the physical data model from the logical, business-friendly data model using Data Model Objects (DMOs). DMOs isolate downstream data consumers such as identity, segmentation, data activation and analytics from changes in the physical layer known as Data Lake Objects (DLOs).

Collectively, these Data 360 Data Model Objects and the built-in, AI-powered Data 360 data mapping experience are known as Data 360 Harmonization. Harmonization enables customers to build a business-friendly logical data model that normalizes data nomenclature and isolates critical business systems from physical data.

Without this harmonization, a change in an external Snowflake table could break hundreds of dashboards or segments. This is a key weakness of ‘composable’ solutions that expose physical data models to critical business systems, resulting in unexpected maintenance costs and outages. Data 360 zero copy works seamlessly with Data 360 Harmonization and protects you from these real-world situations where physical data is changed by one team without any awareness of the downstream impact.



## Centralized governance management with zero copy

With zero copy, data governance between Salesforce applications and external data sources can be managed within Data 360. This is critical because Salesforce application users, such as sales and service reps, do not interact directly with Snowflake or other data lakes.

By mapping warehouse metadata into Data 360, zero copy enables governance policies to be centrally defined and enforced in Data 360, ensuring secure and seamless access across Salesforce applications and external data sources.



## Zero copy delivers performance and security

Data 360 zero copy delivers on performance and security using a number of strategies including Advanced Query Pushdown for Query Federation, File Federation and Secure Data Transfer.

Here’s how:

*   **Advanced query pushdown:** Instead of creating full data replicas hosted in Data 360’s Data Lake, zero copy delegates data retrieval to the originating data warehouse or lake using an optimized pushdown query that retrieves just the data needed. This query pushdown optimization is critical and is what differentiates Salesforce zero copy from other solutions. This ensures streamlined data transfer leveraging the performance of platforms like Snowflake for query execution while minimizing data retrieval and response times.
*   **Secure data transfer:** Zero copy handles the Data Lake to Data 360 security end-to-end, relieving the integration team of this responsibility. Extra security can be enabled by leveraging Private Connect for Data 360, which enables Data 360 to reach data sources locked down in an AWS VPC, such as Redshift, Snowflake or Databricks.

### Zero copy is expanding

### Salesforce Data 360 was first to market with zero copy including out-of-the-box support for Snowflake, Databricks, Redshift and Big Query and we will continue to expand our support for key data lake vendors including Microsoft and others, but in order to maximize the zero copy ecosystem, Salesforce introduced the [zero copy partner network](https://www.salesforce.com/data/zero-copy-partner-network/?d=cta-body-promo-8) in 2024—an ecosystem dedicated to secure, bidirectional, zero-copy integration with Salesforce Data 360. The initiative launched with initial partners Amazon Web Services (AWS), Databricks, Google Cloud, and Snowflake, and later welcomed Microsoft and IBM, all committed to enabling seamless zero-copy integrations. The partner network aims to continuously expand its partnerships while optimizing integrations to deliver exceptional security and usability.

### Our Partner Network also includes 15 [data ecosystem partners](https://www.salesforce.com/data/zero-copy-partner-network/?d=cta-body-promo-8) with seamless and secure integrations to their data lakes and ISV data kits through our zero copy network. These partners provide access to high-value external data sources that can enhance analytics, AI models, and business insights. The [ecosystem partners](https://www.salesforce.com/data/zero-copy-partner-network/?d=cta-body-promo-8) include Dun & Bradstreet, Moody's, ZoomInfo, Workday, and The Weather Channel, which can be leveraged to enrich your Customer 360 for deeper intelligence and more comprehensive customer insights.

## Leverage your data your way

Salesforce Data 360’s zero copy is not merely a technical feature; it’s a strategic enabler for businesses aiming to achieve real-time insights and unified data management across their entire data estate. Zero copy addresses the critical challenges enterprises face today, offering scalability, flexibility, and unmatched integration within the Salesforce ecosystem and beyond. By offering the choice of how and when to ingest data, architects will be able to choose the best method to align to their business and operational needs. Salesforce Data 360 continues to push the boundaries of what’s possible in data federation and data sharing, making it the superior choice for organizations seeking to harness the full potential of their data.

Salesforce Data 360’s zero copy is not only innovative but also a practical solution that tackles real-world data challenges, expedites time to value, and reduces integration costs.

**Handle Massive Data Volumes:** Zero copy’s ability to process billions of rows in real time has been validated in live customer environments, processing over 11 trillion records from external sources in the past 11 months. Any suggestion that zero copy is incompatible with high-volume datasets is outdated.

**Metadata Management Layer:** Abstracts the origin of data for seamless integration, schema layer ensures that the marketer or end-users is shielded from underlying technical details or changes in data lake structure. Allows governance of Data that is accessed by users.

**User-Friendly Setup:** While initial implementation may involve effort, the long-term benefits of unified, real-time insights far outweigh the upfront investment.

**Scalable Solutions for Enterprises:** Salesforce Data 360 caters to the needs of data-intensive enterprises, delivering unmatched scale and performance.

[](tel:18006649073)