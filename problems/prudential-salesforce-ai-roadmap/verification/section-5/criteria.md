# Criteria Coverage Report — Section 5

**Date**: 2026-05-16
**Section**: section-5 (Use-Case-to-Platform Mapping)
**Checker**: Criteria Checker

## Summary

5 criteria checked against this section.

## Coverage

1. **Platform verdict per domain** — Status: **Covered**
   - Evidence: All 21 use cases mapped to specific platforms with AI domain tags (Predictive, Generative, Agentic, Engagement). Platform Distribution Summary: 8 Salesforce primary, 7 hybrid, 5 Azure OpenAI/Vertex primary, 1 Databricks primary. Each assignment includes explicit rationale referencing domain verdicts.
   - Notes: Granular application of domain verdicts to specific use cases validates the assessments.

2. **Decision framework articulated** — Status: **Partial**
   - Evidence: Closing paragraph articulates the pattern: "Salesforce dominates where the workflow is conversational, CRM-native, and orchestration-focused. External platforms lead where the requirement involves deep modeling, fine-tuning, multi-modal content, or cross-system backend orchestration."
   - Notes: Demonstrates consistent framework application across 21 decisions.

3. **Board-readiness** — Status: **Covered**
   - Evidence: Tables organized by priority group. Each use case has a single row with Primary Platform, AI Domain, and Rationale. Platform Distribution Summary provides executive count. Clear visual-ready format.
   - Notes: Actionable reference table for implementation teams and executives.

4. **Intellectual honesty** — Status: **Covered**
   - Evidence: UC12 (Next best action) explicitly notes "optional Pega CDH overlay" acknowledging potential Salesforce limitation. UC10 (Automated servicing) uses hybrid approach acknowledging Salesforce cannot handle cross-system orchestration alone. UC8 (Live sales coach) recommends Salesforce, acknowledging its strength for standard coaching scenarios.
   - Notes: Nuanced assignments — not all-Salesforce or all-external.

5. **Actionable next steps identifiable** — Status: **Covered**
   - Evidence: Every use case row specifies the primary platform and whether hybrid configuration is needed. Rationale column explains the architectural decision. Priority groups imply sequencing. This directly enables implementation planning.
   - Notes: Most granularly actionable section in the solution.
