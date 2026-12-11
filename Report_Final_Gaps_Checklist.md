# Report: final gaps and polishing checklist (505IT)

I checked your draft against the assignment brief. I have not rewritten any of your report text. The brief says the written report must be entirely your own and that AI drafting or rewriting it counts as misconduct. Everything below is a gap, a flag, or a template for you to fill in with your real results.

Word count: the main body is about 2,350 words after excluding the title, captions and references. That is inside 2,000–2,500, but you have roughly 150 words of room. Adding the missing material below will push it over, so you will need to trim elsewhere (see section C).

---

## A. Must fix (these affect the marks)

1. **Usability evaluation is the biggest gap (brief section 3, learning outcome 1).**
   The brief asks you to "describe and apply" methods such as heuristic evaluation, usability testing and cognitive walkthrough, and to present findings that changed the design. At the moment you have:
   - WAVE, which is an automated check. It is good but it is only one method.
   - Section 5.3 only says a cognitive walkthrough "is a useful method" and "should be completed". There is also a leftover note: *"These checks should be completed and their actual findings recorded before submission."* **Delete that note**, because it reads as an unfinished draft.
   - Do at least one more method for real, and record the true results. The quickest option is a cognitive walkthrough of the 4 tasks you already list. A heuristic evaluation against Nielsen's 10 heuristics is another good one. If you can find 3–5 people, a short usability test is the strongest option.
   - Then add: what you found, which problems were serious, and **what you changed** (a before/after). Link this to the iterative-refinement item in the portfolio.
   - Templates are in section D below.
   - **Do not invent results.** The brief explicitly forbids fabricating or simulating test results.

2. **No AI Use Statement.** It is required as an appendix. Section E has a template. List every AI tool you used for code, wording or proofreading, what it was used for, and how you verified it. Declare all of it honestly, including any AI help on the website code.

3. **No Appendix with Design Process Portfolio links.** The brief requires verifiable, timestamped links (Padlet, GitHub, Drive and so on). Add an "Appendix A: Design Process Portfolio" with the links. Make sure they are open to the marker. It must show persona and research, 3 wireframes, peer feedback, one before/after change, and an accessibility check.

4. **Uncited references.** Fitts (1954) and Norman (2013) are in your reference list but I found no in-text citation for either. In APA every reference must be cited in the text, and every in-text citation must be in the list. Either cite them where they apply (for example Fitts for button size and target distance, Norman for feedback and affordance) or remove them.

5. **The UI options the brief names are barely discussed.** The brief says to present "UI options" such as card layout, accordion, multi-step form, calendar date-picker and hamburger menu, and to justify the choice. Your Designs A, B and C are page layouts. Add a short statement of which of these components you actually implemented and why (cards for news, calendar picker for events, hamburger menu on mobile, and so on), and which you rejected. Cover responsiveness on desktop, tablet and mobile. The report currently says only that "responsive CSS was used". Say how you checked it, for example by testing at certain widths.

## B. Should fix (clear marks gain)

6. **Evidence for the research is thin.** Research and feedback come from 3 and 2 people, and this is acknowledged honestly, which is good. Make sure the dates and who gave the feedback appear in the portfolio, because the brief requires this.
7. **More theory and sources.** The brief rewards "academic and industry sources" and research beyond the minimum. You have 6 references. Aim for 10–12. Candidates are the other Nielsen heuristics, WCAG contrast success criterion 1.4.3, Shneiderman's golden rules, Krug, and an accessibility or inclusive-design source for older users. Check each source yourself before you cite it, and read it.
8. **Be specific about WAVE.** State which pages were tested, what the original contrast error count was, the exact colours or ratio you changed (for example, to meet 4.5:1 for normal text), and the date. "Zero errors on the pages tested" needs the page list. You could also add a second tool, such as Lighthouse or axe, and a manual keyboard-only test, since you note that these are needed anyway.
9. **Connect principles to evidence.** Section 2 explains theories well, but some links to the actual design are generic. For each principle, point to one concrete thing in a figure, such as the search bar placement for Hick's Law.
10. **Section 7 (Conclusion)** is fine, but make sure it does not introduce anything new, and update it once the new evaluation is added.

## C. Polishing

- **Title:** the first line says "User-**Centered**" and the second says "User-**Centred**". Use UK spelling (Centred) throughout. The first line is also highlighted in yellow, so remove the highlight.
- **Figures 1, 6, 7, 8 are dark-background screenshots of text** (they look like code or terminal output). They are hard to read when printed and are not accessible. Re-do them as clean tables or figures, or add proper alt text. Figure 6 (the comparison) should ideally be a clean table.
- **Alt text:** add alt text to all 16 images. It is also good practice for an accessibility assignment.
- **Figure and caption placement:** the captions for Figures 1 and 2 appear on a different page or position from their images, and some captions sit above and some below. Make it consistent (APA: figure number and title above, but being consistent matters most). Cite each figure in the text ("see Figure 3").
- **Figure 10** looks like a small cropped strip, so it does not clearly show the three categories. Replace it with a better screenshot.
- **Phone number or email in the screenshots:** make sure they are clearly placeholders.
- Add a **page number and a contents list** if you want. They are not required.
- Run the Word spelling and grammar checker. Grammarly-style proofreading is allowed under the brief as long as it does not rewrite your paragraphs. Declare it in the AI statement.
- Reference list: check APA 7 details (hanging indent, italics on titles, DOI format as a link). The ISO entry should list "ISO 9241-210:2019" correctly.
- The word-count rules exclude references, appendices, the AI statement, portfolio links, and figures with captions or code excerpts. State your final word count at the end of the main body.

**Where to find 150+ words:** sections 2.3 and 2.5 each repeat the idea "the aim was to make the website straightforward". Section 6 and section 7 overlap a lot. Trimming those lets you fit in the new evaluation content.

---

## D. Evaluation kit (fill in with REAL results)

**Cognitive walkthrough.** For each task, answer these four questions at every step: (1) Will the user try to achieve the right effect? (2) Will they notice the correct action is available? (3) Will they connect the action with the effect they want? (4) After the action, will they understand the feedback?

Tasks:
1. Find mental health support for a young adult.
2. Find an upcoming event and see its date, time and location.
3. Register for an event.
4. Find a phone number to speak to a person.

Record, per step: pass/fail, the problem, severity (0–4), and the fix.

**Heuristic evaluation table.** Columns: Heuristic | Page | Problem found | Severity 0–4 | Fix made. Go through all 10 of Nielsen's heuristics.

**Usability test (optional but strongest).** 3–5 participants, ideally including one older person. Give the same 4 tasks. Record success (yes/no), time, errors and a short quote. Add two follow-up questions, such as "What was confusing?" and "What would you change?". Note the date and the participant's age band, not their name. Get verbal consent.

**Results table for the report:** Task | Success rate | Problems | Change made.

## E. AI Use Statement template (complete honestly)

| AI tool | What it was used for | How I verified and adapted the output |
|---|---|---|
| (e.g. Claude / ChatGPT / Copilot) | (e.g. suggesting code for the calendar filter) | (e.g. tested in browsers, rewrote and can explain every line) |
| (e.g. Grammarly / Word editor) | (e.g. spelling and grammar checking only) | (e.g. accepted only spelling corrections; wording is mine) |
| WAVE / Lighthouse / axe | Accessibility testing | Results are in the portfolio screenshots |

Add a line stating that the report text, wireframes and design artefacts are your own work.

## F. Submission check

- [ ] Report in Word format, to Turnitin
- [ ] ZIP of the website (HTML, CSS, JS, images) with a README that says how to open it (`index.html`)
- [ ] Appendix: AI Use Statement
- [ ] Appendix: Portfolio links, open and timestamped
- [ ] Deadline: Friday 11 December 2026, 18:00 UK time
