# Task: verify the Nepal CW3 evidence from primary sources

Read this file and do exactly what it says. Today is 29 Nov 2026.

## Context
- `Starbucks_Nepal_Summative_Blueprint.docx`: plan for a 3,500-word BPP report recommending Starbucks' expansion into Nepal (target 85+).
- `Starbucks_Nepal_Summative_Data_Pack.docx`: evidence table graded A/B/C/D, calculations, scenario model, chart drafts. Read it first (`pip install python-docx` is allowed).
- Grades: **B** = only seen as a search excerpt earlier, NOT opened. Your job is to open the real pages and turn B items into verified (A), corrected, or rejected.
- Do not draft report prose. Do not invent numbers or scores. If a page cannot be opened, say so and keep the item as B or C.
- Network: this environment (`skill-coursework-sources`) allows only kathmandupost.com, investor.starbucks.com, about.starbucks.com, www.hofstede-insights.com, nepjol.info, www.sec.gov, investmentpolicy.unctad.org (plus package registries). If another host is needed, report it and propose it. Do not bypass the proxy or network rules.

## Verify (record exact figure, date, URL, access date 29 Nov 2026)
1. **Starbucks Q4/FY2026 results release** (investor.starbucks.com, 29 Oct 2026) and the FY2026 10-K on sec.gov if filed: total stores; company-operated vs licensed split; International stores, revenue, operating margin, comparable sales; China JV terms with Boyu; FY2027 net new store guidance. Resolve the conflicts in the Data Pack (498 vs 303 Q4 net openings; margin 12.3% vs 14% vs 19.7%).
2. **Starbucks FY2025 Global Impact Report PDF and Data Tables** (about.starbucks.com/uploads/2026/06/...): exact list of current sustainability goals; emissions vs FY2019 baseline; exact wording on reassessing the 2030 target (with page number); % coffee verified under C.A.F.E. Practices; FY2025 green coffee purchased; number and location of Farmer Support Centers; farmers reached; packaging and reusable-cup goals; any mention of Nepal.
3. **Hofstede Insights, Nepal**: all six dimensions, or confirm there is no Nepal entry. Also open Kandel et al. (2025) on nepjol.info (Nepalese Journal of Business and Management Studies): full citation, which Nepal scores it quotes, and exactly which source it attributes them to.
4. **Kathmandu Post, 30 Oct 2026** (UN extends Nepal's LDC preparatory period to Nov 2029) and the 22 May 2026 article: UN body, decision date, new dates.
5. **FITTA 2019 full text** (investmentpolicy.unctad.org): positive/negative list wording, whether trading is excluded, royalty/trademark cap and approving body, repatriation rules. Quote clauses with section numbers. State plainly whether a cafe/restaurant is addressed. Do not guess.
6. **Minimum wage**: Kathmandu Post 16 Nov 2026 article and any reachable official source for the private-sector minimum (expected NPR 19,550/month, NPR 101/hour from 17 Jul 2025).
7. Other Kathmandu Post pages cited in the Data Pack that are reachable (tourist spend $33.09/day, stay 16.34 days, Nepal coffee, LDC deferral).
8. **Starbucks store locator / press pages** for any Nepal presence (note what you could and could not reach).

Also record anything that contradicts the Data Pack or the Blueprint.

## Output
- Update `Starbucks_Nepal_Summative_Data_Pack.docx`: change grades (B to A where opened; keep C where not found), correct values, add exact quotes with page/section numbers and URLs with access date, and add a **Verification log** section (per source: opened yes/no, what was confirmed, what changed).
- Rebuild the derived calculations (latte-hours, sourcing scale test, scenario table) if any input changes.
- Update the Blueprint's evidence ledger and any statement the evidence overturns. Keep the layout.
- Commit on your own branch and push. Tell the user the branch name and summarise: confirmed / corrected / still unverified (with the reason).
- Be honest: never mark something verified that you did not open. Do not create a pull request.
