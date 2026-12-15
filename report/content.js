const C = {};
C.intro = [
"About 828 million adults had diabetes in 2022, and 59% of those aged 30 or over were untreated (NCD Risk Factor Collaboration, 2024). Insurance does not guarantee care: effective diabetes coverage in Thailand's Universal Coverage Scheme outside Bangkok was 11.7% in 2019 (Rajatanavin et al., 2022). Using type 2 diabetes as a tracer, this report evaluates three health economies (England, Thailand, Nepal), translates evidence into strategy and sets out a leadership research agenda for national NCD programme boards deciding where to invest first. I argue that universal entitlement is not effective coverage: the same disease breaks each system at a different stage of the care cascade (prevalence, diagnosis, treatment, control), so one standardised plan cannot work, yet standardised targets and definitions with locally adapted delivery can."
];
C.method = [
"I used a structured narrative synthesis with a comparative case design, following SANRA quality principles (Baethge et al., 2019) and SWiM reporting (Campbell et al., 2020), because heterogeneous designs and definitions prevented pooling.",
"I searched PubMed/MEDLINE, Scopus and Google Scholar (supplementary) with: (diabetes) AND (cascade OR \"effective coverage\" OR \"health system\") AND (England OR Thailand OR Nepal), between [insert search dates]. Official sources were the WHO Global Health Observatory, ONS, OHID, Nepal's Ministry of Health and Population and Health Insurance Board, and IHME. I included peer-reviewed or official, national or system-level sources from 2010 to 2026 in English, with older sources only for foundational theory.",
"Primary studies were appraised with the Mixed Methods Appraisal Tool (Hong et al., 2018); heterogeneity was flagged, for example I² = 97% in Nepal's pooled estimates (Shrestha et al., 2020). I extracted identical indicators for each country, coded them to control knobs (Roberts et al., 2004) and quality domains (Kruk et al., 2018), and calculated stage-to-stage cascade retention (stage n ÷ stage n−1). Evidence was mapped to challenges (Figure 2) and then strategies S1–S4. Only published secondary data were used, so ethical approval was not needed.",
"Limitations include unharmonised definitions, sparse provincial data for Nepal, a single reviewer and English-language restriction. As a Nepal-based researcher, I applied identical extraction rules to all three countries to limit familiarity bias, and sought disconfirming evidence on Nepal as deliberately as on England.",
"Generative AI (Claude) was used for planning, source suggestions and proofreading; all sources were located and read by me, all analysis and wording are my own, and a record of use is available on request."
];
C.t1 = {
head:["Indicator","England / UK","Thailand","Nepal"],
rows:[
["System and financing","Tax-funded NHS; 11.1% of GDP, 2024 (ONS, 2025)","Tax-funded Universal Coverage since 2002 (Tangcharoensathien et al., 2018)","Out-of-pocket ≈54–59%; 24.7% insured (Health Insurance Board, 2023)"],
["Delivery model","ICS-led primary care; hospital-to-community shift (DHSC, 2025)","District health system with service-plan networks","Free basic services; PEN protocols; local-government delivery (Wasti et al., 2023)"],
["Leadership","Collective system leadership (West et al., 2014)","Multi-stakeholder “triangle” (Tangcharoensathien et al., 2021)","Distributed across three tiers (Wasti et al., 2023)"],
["Diabetes burden","4.7 m diagnosed, UK (Diabetes UK, 2025)","10.1% of adults, 2020 (Aekplakorn et al., 2025)","8.5% of adults (Shrestha et al., 2022)"],
["Cascade","45.2% met all three targets (OHID, 2026)","Aware 62.8%, treated 42.9% (2020)","Aware 52.7%, treated 45.3% (Shrestha et al., 2020)"],
["Main challenge","Equity of prevention uptake","Detection; effective coverage","Financing, coordination, data"]
],
note:"Definitions and years differ; figures are indicative, not like-for-like."
};
C.profile = [
"Financing model does not predict cascade performance. England funds the NHS from taxation, Thailand has purchased care through tax-financed universal coverage since 2002, and Nepal expanded insurance to 24.7% of the population while out-of-pocket payments remained heavy (Health Insurance Board, 2023). England's 10 Year Health Plan moves resources towards community and digital care (DHSC, 2025).",
"Delivery models also diverge. England's integrated care systems (ICSs) commission primary-care-led services, Thailand relies on district health systems with service-plan networks (Tangcharoensathien et al., 2018), and Nepal provides free basic services through local governments, where PEN (Package of Essential NCD interventions) protocols are the main NCD tool (Wasti et al., 2023).",
"Leadership approaches differ in what they struggle with. England's challenge is aligning system leaders with national targets. Thailand's participatory model built reform legitimacy but did not by itself secure effective coverage (Rajatanavin et al., 2022). Nepal's federation creates many leaders but unclear accountability for NCDs (Wasti et al., 2023).",
"Burden estimates are not interchangeable: Nepal's 8.5% prevalence covers adults aged 20 or over in 2016–18, whereas STEPS 2019 reported 5.8% raised blood glucose at ages 15–69 (Bista et al., 2021). Figure 1 shows derived retention. In Thailand in 2014, 98% of aware people were treated and 78% of those treated were controlled, using a lenient fasting-glucose threshold (<183 mg/dL) (Yan et al., 2020). By 2020 only 68% of aware people were treated (Aekplakorn et al., 2025). Nepal retained 86% from awareness to treatment, but only 52.7% were aware and 36.7% of treated people were controlled (Shrestha et al., 2020). Thailand therefore loses people mainly at detection, Nepal at every stage, and England is best read through target attainment. These ratios are indicative: denominators and definitions differ."
];
C.fig1cap = "Figure 1. Diabetes care cascade indicators, Thailand and Nepal, with derived stage-to-stage retention. Source: author's calculations from Yan et al. (2020), Aekplakorn et al. (2025) and Shrestha et al. (2020). Definitions differ; England (45.2% met all three targets) is not comparable.";
C.qual = [
"Applying Kruk et al.'s (2018) quality domains, England measures well but achieves modestly: 45.2% reached all three treatment targets (OHID, 2026). The Diabetes Prevention Programme is associated with lower incidence (rate ratio 0.938; McManus et al., 2022), although early outcomes varied between groups (Valabhji et al., 2020). Thailand shows the sharpest gap between entitlement and quality: effective coverage was 11.7% in 2019 (Rajatanavin et al., 2022) and 74.0% of need was unmet in 2014 (Yan et al., 2020). Interviews in the former study point to workforce, opening hours and fragmented data, explaining what the surveys cannot. Nepal's evidence is thinnest: control among treated people is 36.7%, from a meta-analysis with I² = 97% (Shrestha et al., 2020). One alternative explanation for Thailand's figure is measurement, since insurance-claims data differ from surveys; I treat it as a signal, not proof. For boards, quality, not entitlement, is the binding constraint."
];
C.std = [
"Full standardisation ignores local conditions; full localisation entrenches inequity. Systems differ first. England has national audit and targets with local variation; Thailand's three schemes fragment data (Rajatanavin et al., 2022); Nepal's federal, provincial and local roles remain unclear and information systems weak (Wasti et al., 2023). Infrastructure follows. England is moving diagnostics into communities (DHSC, 2025); in Thailand, higher health-centre density was associated with diagnosis (aOR 1.58 per standard deviation); Nepal reports local gaps in medicines and testing (Wasti et al., 2023). Staff matter most: higher staff density was associated with diagnosis in Thailand (aOR 2.40 per standard deviation) (Yan et al., 2020), while Nepal reports deployment and recruitment problems (Wasti et al., 2023). These Thai associations are cross-sectional and do not show causation. Implementation science supplies a rule: protect an intervention's core function and adapt its delivery (Damschroder et al., 2022). I therefore standardise outcome targets, indicator definitions and minimum drug and diagnostic access, and localise workforce models, outreach and financing mechanics. Full standardisation could reduce responsiveness in Nepal's federation, while full localisation risks inequity; limiting standardisation to what must be comparable resolves this."
];
C.eth = [
"The sharpest ethical trade-off is rationing GLP-1 medicines against equity of access. WHO added them to its Essential Medicines List in 2025 (World Health Organization, 2025), but where budgets are fixed, funding them may displace cheaper proven care. Daniels and Sabin's (2008) accountability for reasonableness decides the argument: boards should publish their priority-setting criteria and allow appeal. A second trade-off pits screening reach against workload on thin workforces. Financial sustainability is uncertain: Diabetes UK (2025), a charity, projects rising NHS diabetes costs, but projections are scenarios, not outcomes. Donor dependence is a geopolitical risk: development assistance for health fell about 21% from 2024 to 2025, with US funding down 67% (Institute for Health Metrics and Evaluation, 2025), shifting risk to domestic financing, especially in Nepal."
];
C.f2 = {
head:["","England","Thailand","Nepal"],
rows:[
["Weakest cascade stage","Control; prevention reach","Detection; effective coverage","Awareness, treatment, financial access"],
["Dominant control knob (Roberts et al., 2004)","Organisation, behaviour","Organisation, payment, information","Financing, organisation"],
["Leadership constraint","Aligning leaders to national targets","Integrating three schemes' platforms","Accountability across three tiers"],
["Evidence gap","Equity of prevention uptake","Scheme-level effective coverage","Province-level cascade data"],
["Strategy link (Part 2)","S3, S4","S1, S2","S1, S3, S4"]
]};
C.f2cap = "Figure 2. Diagnostic matrix (author's synthesis).";
C.challenges = [
"Entitlement is not effective coverage: each system fails at a different stage, so strategy must be differentiated rather than uniform. The three evidence gaps, and the non-harmonised definitions behind them, form Part 2's research agenda."
];
C.framework = [
"Four frameworks serve distinct purposes. The WHO Global Action Plan for NCDs 2013–2030, extended by decision WHA72(11) in 2019 (World Health Organization, 2013), the 2022 World Health Assembly diabetes targets (World Health Organization, 2022) and the 2025 UN Political Declaration (United Nations General Assembly, 2025) set benchmarks. Roberts et al.'s (2004) control knobs design interventions. Collective leadership (West et al., 2014) with Kotter's (1996) sequencing guides change. RE-AIM (Glasgow et al., 1999) evaluates it."
];
C.t2 = {
head:["Strategy","Knob","Core action and adaptation","Lead","Evidence confidence","Decision asked","2030 indicator"],
rows:[
["S1 Standardise the what","Information, regulation","WHA75 targets and one HbA1c-based cascade definition; England links audit data, Thailand unifies scheme data, Nepal adds HMIS items","Ministries, WHO offices","Moderate: gaps documented; harmonisation untested","Endorse definitions; fund baseline survey","Data on all stages"],
["S2 Detect and treat in primary care","Organisation","PEN-style protocols; English community diagnostics; Thai extended-hours screening; Nepal municipal NCD focal staff","District and local leaders","Moderate–high (Thailand); low (Nepal models)","Fund first-contact staffing and testing","Diagnosed ≥80%"],
["S3 Affordable treatment, structural prevention","Financing, payment, regulation","Pool chronic-care funds; protect essential medicines; prevention programme; levy-type regulation","Finance and health ministries","Moderate: levy effects mixed","Insure chronic medicines; scale prevention","Out-of-pocket share; % treated"],
["S4 Lead collectively, build workforce","Organisation, behaviour","Collective leadership teams; audit-and-feedback; task-sharing","Ministers, municipal leaders, clinicians","Low–moderate: thin evidence (H2)","Name NCD leads at each tier","Staff coverage; audit completion"]
],
note:"Confidence rule (author's judgement): high = consistent national data or trials; moderate = single national or modelled data; low = qualitative or extrapolated."
};
C.t2cap = "Table 2. Four strategies for programme boards.";
C.strat = [
"S1. Comparability is the precondition for decisions. Yan et al. (2020) define control as fasting glucose below 183 mg/dL, Nepal's pooled estimate covers only treated people (Shrestha et al., 2020), and England uses a composite of HbA1c, blood pressure and statin targets (OHID, 2026). Adopting the 2030 targets of 80% diagnosed and 80% with good glycaemic control (World Health Organization, 2022) would make progress comparable. Hypothesis H1 follows: harmonised definitions will change the countries' relative ranking.",
"S2. Thai evidence supports front-line investment: higher staff and health-centre densities were associated with diagnosis (Yan et al., 2020), and interviews identified workforce shortages and limited opening hours (Rajatanavin et al., 2022). Evidence for municipal models in Nepal is low, so they are pilots to evaluate, not templates. England's community diagnostics should target the equity gradients seen in prevention programme uptake (Valabhji et al., 2020).",
"S3. Kutzin (2013) frames financing as pooling, purchasing and revenue raising. Nepal's 24.7% insurance coverage (Health Insurance Board, 2023) makes pooling chronic-care costs the priority. Regulation evidence is mixed: the UK soft drinks levy was associated with obesity changes in some groups only (Rogers et al., 2023), though modelling suggests narrower inequalities (Cobiac et al., 2024); the prevention programme's effect is population-level, not individual (McManus et al., 2022). WHO's updated best buys list cost-effective options (World Health Organization, 2024).",
"S4. Collective leadership shares responsibility across professions and organisations (West et al., 2014). Thailand's participatory triangle is a transferable principle, not a template (Tangcharoensathien et al., 2021); Nepal's accountability gaps (Wasti et al., 2023) suggest one named NCD lead per tier. Collaboration is built into delivery through clinical champions and municipal leaders. Leadership evidence for NCD outcomes is thin, which motivates H2 and makes S4's confidence rating low to moderate."
];
C.agenda = [
"Three studies address the Figure 2 gaps. First, a harmonised HbA1c-based cascade survey across the three countries tests H1: a harmonised definition will change their relative ranking. Second, a Thai scheme-level effective-coverage analysis extends Rajatanavin et al. (2022). Third, a Nepal municipal mixed-methods comparison tests H2: municipalities with funded NCD focal staff will show higher diagnosis rates and stronger local accountability. Ethical approval would come from the Nepal Health Research Council, a UK university committee and Thai committees, with data protection safeguards. Dissemination: a policy brief to Nepal's Ministry of Health and Population; an open-access preprint; a workshop with municipal leaders; a summary for WHO regional NCD advisers."
];
C.trends = [
"Aid contraction (development assistance for health down about 21%, 2024–25; Institute for Health Metrics and Evaluation, 2025) requires domestic NCD financing (S3). Generic semaglutide, following GLP-1 inclusion on WHO's Essential Medicines List (World Health Organization, 2025), may widen access in South Asia, but price, quality assurance and prescribing capacity remain unresolved. England's digital shift (DHSC, 2025) contrasts with fragile data systems elsewhere, so equity and data-governance checks are needed."
];
C.impl = [
"Following Kotter (1996), months 0–12 establish definitions and a dashboard (S1); months 12–30 build primary-care detection and leadership structures (S2, S4); months 30–48 deliver financing and prevention reforms (S3). Annual RE-AIM evaluation (Glasgow et al., 1999) tracks 2030 targets. Two risks are political turnover in Nepal's federation and fiscal shocks."
];
C.concl = [
"Universal entitlement is not effective coverage: England, Thailand and Nepal fail at different cascade stages, so delivery must be differentiated within shared targets and definitions. This synthesis rests on secondary, non-harmonised evidence and a single reviewer, so comparisons are indicative. Boards should adopt a common cascade dashboard and fund the three studies. Writing this showed me how far entitlement can sit from effective coverage; I plan to test H2 in a Nepali municipality."
];
module.exports = C;
