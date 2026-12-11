---
title: "505IT Report: 85+ Scoring Blueprint"
---

# 1. How to use this

Work top to bottom. Each row says what is missing, what to do, the evidence a harsh marker needs to see, and a word budget. Write the text in your own words. Every number, quote and finding must come from your real work.

**Honest note on the target:** an 85+ means "exceptional, beyond the minimum, originality, critical analysis" in the generic criteria. Nobody can guarantee that mark. This blueprint closes every gap so that no criterion in the brief is left weak. The report must also be backed by the real evaluation work in section 3.

# 2. Criteria map: where you are and what 85+ needs

| Brief criterion | Now | 85+ needs | Action ID |
|---|---|---|---|
| Clear application of HCI and usability theory to design decisions | Good: Nielsen, Hick, ISO, WCAG | Each principle tied to a specific, visible design decision plus a figure reference. Wider and more critical source base | A1, A2 |
| Well-reasoned justification of the chosen UI from a range of options | Good on layouts | Weighted comparison against stated criteria and user needs. Interaction components (cards, accordion, wizard form, date-picker, hamburger) each justified or rejected | B1, B2 |
| Effectively applies evaluation methods (heuristic, testing, walkthrough) | Weak: WAVE only | At least 2 further methods applied for real, with method, participants, tasks and results | C1 to C4 |
| Communicates findings and explains how they informed design changes | Weak: one contrast fix | Findings table, then before/after changes linked to specific findings, then re-test result | C5, C6 |
| Critically reflects on strengths and limitations | Good | Reflection that cites your own evaluation evidence, rates severity, and compares with alternatives or prior work | D1 |
| Academic writing, structure, referencing | Mixed | Every reference cited, 12 or more quality sources, consistent APA 7, readable figures, captions, cross-references | E1 to E5 |
| AI Use Statement and portfolio links (required by the brief) | Missing | Both appendices completed truthfully | F1, F2 |

# 3. Do this evidence work first (nothing below works without it)

You must do this yourself with real people and your real site. Using AI to simulate results is prohibited by the brief.

1. **Cognitive walkthrough** (about 1 hour). Tasks: find mental health support, find an event, register, find a phone number. For each step, answer the four walkthrough questions and record pass or fail, the problem and the fix.
2. **Heuristic evaluation** (about 1 hour). Go through all 10 Nielsen heuristics on every page. Record page, problem, severity 0 to 4, and the fix. Ideally one other person also does it independently, so you can compare.
3. **Usability test** (3 to 5 people, 15 minutes each). Include at least one older adult, because your own persona study said older users matter most. Same 4 tasks. Record success, time, errors, and one short quote each. Record the date and age band, with consent. Do not use names.
4. **Re-test after fixes.** Re-run the failed tasks or re-run WAVE, Lighthouse or axe, and record the result.
5. **Keyboard-only test and a screen-reader spot check** on the main pages (NVDA or VoiceOver). Your report itself says these are needed. Do them.
6. **Responsive check** at about 360 px, 768 px and 1280 px widths. Screenshot each.
7. **Save all of it in your portfolio** (Padlet, GitHub, Drive) with timestamps.

# 4. Section-by-section actions

## A. Section 2: HCI and usability principles (budget: about 550 words, trim 100)

| ID | Gap | What to write (your own words) | Evidence needed |
|---|---|---|---|
| A1 | Principles stay general | For every principle (consistency, Hick, Fitts, feedback, recognition over recall, accessibility) write a "principle, then decision, then where to see it" chain. Example question to answer: which exact element of your page reduces the number of choices, and by how much? | Reference to a figure (for example "see Figure 9, search bar") |
| A2 | Thin source base | Add 6 or more sources and use them critically. Mention at least one limitation or criticism of a theory (for example, the limits of Hick's Law in real interfaces, or the limits of automated testing). Candidates: Nielsen's ten heuristics, Shneiderman's rules, WCAG 1.4.3, an inclusive-design source for older users, a source on the digital divide. Read each one before citing it. | APA reference plus in-text citation |
| A3 | Uncited references | Cite Fitts (button size and target distance) and Norman (feedback, affordance, mental model) where they apply, or delete them. | Every reference cited, and every citation in the list |
| A4 | Persona link | State which persona drove which design decision, in a short table. | Persona name, decision, figure |

## B. Section 3: UI design justification (budget: about 600 words, trim 80)

| ID | Gap | What to write | Evidence needed |
|---|---|---|---|
| B1 | Options are only layouts; the brief names interaction components | Add one compact table with the components the brief lists (card layout, accordion, multi-step booking form, calendar date-picker, hamburger menu). For each: used or not, why (user need, accessibility, device), and the trade-off. | Table, with cross-reference to screenshots |
| B2 | Comparison is a dark image (Figure 6) | Replace with a real table: criteria weighted by importance (such as service discovery, event visibility, accessibility, mobile fit), score for A, B and C, and a one-line reason for each score. Say how you chose the weights, using your research. | Clean table; scores consistent with the text |
| B3 | Justify for devices | Explain how the chosen design behaves on mobile, tablet and desktop, and why (touch target size, hamburger on small screens). | Three width screenshots from step 6 |
| B4 | Feedback shown as images only | Summarise feedback in a short table: who (age band), when, what they said, what you changed. | Dates matching the portfolio |

## C. Section 5: Usability evaluation (budget: about 700 words; this is the largest addition, roughly +450)

| ID | Gap | What to write | Evidence needed |
|---|---|---|---|
| C1 | No method statement | One short paragraph per method: what it is, why you chose it over alternatives, and one limitation (cite a source). | Method citations |
| C2 | Cognitive walkthrough not done | Task list, a summary table (task, steps, where users could fail), and the top problems. | Portfolio link |
| C3 | Heuristic evaluation not done | Table: heuristic, problem, severity, fix. Report the number of problems found and the number you fixed. | Portfolio link |
| C4 | No user test | Participants (number and age bands), tasks, success rate per task, time, errors, quotes. State plainly that the sample is small and what that means for the claims. | Portfolio link |
| C5 | Findings to changes link is weak | One table: Finding, evidence (which method), severity, change made, re-test result. Aim for 4 to 6 rows including your contrast fix. | Before/after screenshots (Figure pair) |
| C6 | WAVE reporting is vague | Name the pages tested, the initial error and contrast count, the exact colour change and the ratio achieved (check against 4.5:1), the date, and the final count. Add Lighthouse or axe as a second tool. | Screenshots with dates |

## D. Section 6: Critical reflection (budget: about 350 words, trim 100)

| ID | Gap | What to write |
|---|---|---|
| D1 | Reflection is generic | For each strength and limitation, point to your evidence (for example, "3 of 4 testers completed registration, but the one who failed..."). |
| D2 | No alternatives | Say what you would have done differently in method or design, and why. |
| D3 | Improvement plan | Prioritise improvements (impact against effort) instead of listing them. Include ethics and data protection (GDPR) for the booking form. |
| D4 | Overlap with Section 7 | Cut repeated points from the conclusion. Add nothing new there. |

## E. Writing, referencing and figures

| ID | Task |
|---|---|
| E1 | Spelling: "Centred" throughout (fixed in the copy). |
| E2 | Replace dark text-screenshot Figures 1, 6, 7, 8 and the thin Figure 10 with clean tables or readable images. |
| E3 | Every figure and table: numbered, captioned consistently, referred to in the text, and given alt text. |
| E4 | APA 7: hanging indent, italics, DOI links, and every citation matched to the list. |
| E5 | Proofread. Grammar tools are allowed for checking only. Declare them. State your final main-body word count. |

## F. Required appendices

| ID | Task |
|---|---|
| F1 | Appendix A: portfolio links for all 5 required evidence types, timestamped and open to the marker (scaffold already in `Report_Polished_Draft.docx`). |
| F2 | Appendix B: AI Use Statement listing tool, purpose and how you verified it. Declare everything, including any AI help with the website code, and be ready to explain that code. |

# 5. Word budget (limit 2,500, main body only)

| Section | Now | Target |
|---|---|---|
| 1 Introduction | about 190 | 150 |
| 2 HCI principles | about 650 | 550 |
| 3 UI justification | about 680 | 600 |
| 4 Implementation | about 250 | 200 |
| 5 Evaluation | about 400 | 700 |
| 6 Reflection | about 450 | 350 |
| 7 Conclusion | about 200 | 150 |
| **Total** | **about 2,350** | **about 2,450** |

Tables, figures, captions, references and appendices are excluded from the count. Put findings in tables where you can, and write the argument in prose.

# 6. Harsh-marker traps

- A claim without evidence ("feedback helped", "improved usability"). Give a number, a quote or a figure.
- A tool used with no method, such as WAVE alone. Markers want several methods.
- A tiny sample presented as proof. Name the limit and keep your claims modest.
- A theory named but not applied. Always connect it to a specific design decision.
- A reference listed but not cited, or the reverse.
- Unreadable figures, or screenshots with no discussion in the text.
- Any mismatch between the report, the portfolio timestamps and the website code. Markers may check.
- Undeclared AI use, or code you can't explain. Both may trigger an integrity investigation and a viva.

# 7. Final checklist before submitting

- [ ] Real walkthrough, heuristic evaluation and user test done and written up
- [ ] Findings, changes and re-test table included
- [ ] UI components table included
- [ ] Weighted comparison table replaces Figure 6
- [ ] 12 or more references, all cited
- [ ] All figures readable, captioned, cross-referenced, with alt text
- [ ] Appendix A links open and timestamped
- [ ] Appendix B AI statement complete and honest
- [ ] Word count 2,000 to 2,500 (main body)
- [ ] Website ZIP with README and clear viewing instructions
- [ ] Deadline: Friday 11 December 2026, 18:00 UK time
