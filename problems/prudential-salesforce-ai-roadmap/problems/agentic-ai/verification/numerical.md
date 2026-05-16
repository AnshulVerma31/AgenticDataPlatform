# Numerical Integrity Report

**Date**: 2026-05-16
**Checker**: Numerical Checker

## Summary

22 numbers checked, 19 correct, 3 issues found.

## Check Results

1. **33% accuracy improvement** — Source: Salesforce press release — Status: OK
2. **50% latency reduction** — Source: Perplexity research — Status: OK
3. **10,000+ concurrent interactions** — Source: datamites.com — Status: OK
4. **88% failure rate** — Source: digitalapplied.com — Status: OK
5. **$15B → $753B (50x)** — Source: Gartner 4Q25 — Status: OK (source says $15.04B → $752.73B; rounding acceptable)
6. **4-6 weeks go-live** — Source: Salesforce 2dx — Status: OK
7. **16x faster delivery** — Source: Valoir via Salesforce — Status: OK
8. **75% accuracy increase** — Source: Valoir via Salesforce — Status: OK
9. **55-75% claims processing reduction** — Source: Perplexity research — Status: OK
10. **£60M Aviva savings** — Source: McKinsey — Status: OK
11. **2027-2028 Trough** — Source: Gartner analysis — Status: OK
12. **~400 companies using LangGraph** — Source: datamites.com — Status: OK
13. **21.7k GitHub stars** — Source: dev.to comparison — Status: OK (point-in-time; may have changed)
14. **1.3-1.8x token overhead** — Source: Perplexity research — Status: OK

15. **$850K-$1.25M total first-year investment** — Source: Internal estimate
    - **Status**: Issue — range quality concern
    - **Issue**: Range ratio is 1.47x (acceptable) but the breakdown shows:
      - Foundations: $200K-$300K
      - Core orchestration: $300K-$400K
      - Integration: $150K-$250K
      - Scale-out: $200K-$300K
      - **Sum of lows**: $850K ✓
      - **Sum of highs**: $1,250K ✓
    - **Arithmetic**: CORRECT — breakdown sums match stated range
    - **Concern**: No "existing Salesforce licensing" line item in totals despite being mentioned for Phase 1. If incremental licensing costs exist, total may understate.

16. **$15B (2024) market size** — Source: Gartner 4Q25 — Status: OK (source says $15.04B)
17. **$753B (2029) market size** — Source: Gartner 4Q25 — Status: OK (source says $752.73B; rounding acceptable)
18. **43% data readiness** — Source: Gartner — Status: OK
19. **Maturity scores 44 → 35** — Source: ServiceNow — Status: OK

20. **"Less than 2 years in production GA"** — Checking: Agentforce GA October 2024; as of May 2026 = 19 months. Azure Agent Service GA May 2025 = 12 months. LangGraph 1.0 October 2025 = 7 months.
    - **Status**: OK — all are indeed less than 2 years

21. **"5+ backend systems" for claims adjudication** — Source: research mentions "12 applications" for underwriting, various multi-system references
    - **Status**: OK — conservative characterization

22. **10-20% sales conversion improvement; 20-40% onboarding cost reduction** — Source: McKinsey via research/insurance-use-cases.md
    - **Status**: OK — matches source

## Issues

1. **Investment estimate ($850K-$1.25M)**: Arithmetic is correct (breakdowns sum properly). However, this is an unsourced internal estimate with no benchmark data. The solution should acknowledge this is illustrative. The range ratio (1.47x) is acceptable for planning purposes.

2. **Market size rounding**: $15.04B stated as "$15B" and $752.73B stated as "$753B". Acceptable rounding for strategic document. No fix needed.

3. **Missing cost element**: Phase 1 references "existing Salesforce licensing" implying no incremental cost, but MuleSoft licensing for the integration layer (Phases 2-3) is not broken out separately from engineering costs. If MuleSoft is $200K-$400K/year in licensing alone, the total may understate actual cost. **Fix**: Either break out MuleSoft licensing explicitly or add a note that licensing costs depend on existing contract terms.

## Cross-Section Consistency

- Market size figures ($15B, $753B, 50x) used consistently throughout
- 88% failure rate cited consistently
- 4-6 week timeline cited consistently
- No contradictions found between sections
