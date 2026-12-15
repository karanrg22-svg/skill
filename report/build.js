const fs=require('fs');
const d=require('docx');
const C=require('./content.js');
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,ShadingType,HeadingLevel,AlignmentType,ImageRun,Footer,PageNumber,BorderStyle}=d;
const F="Arial";
let words=0;const wc=s=>s.trim().split(/\s+/).filter(Boolean).length;
const cnt=s=>{words+=wc(s);return s;};
const H=(t,l)=>new Paragraph({heading:l,children:[new TextRun(cnt(t))]});
const hl=(t,o={})=>t.split(/(\[[^\]]*\])/).filter(Boolean).map(x=>new TextRun({text:x,italics:o.italics,size:o.size,shading:/^\[/.test(x)?{type:ShadingType.CLEAR,fill:"FFFF00",color:"auto"}:undefined}));
const P=(t,o={})=>new Paragraph({spacing:{after:120,line:276},alignment:AlignmentType.LEFT,...o,children:hl(cnt(t),{italics:o.i,size:o.size})});
const bd={style:BorderStyle.SINGLE,size:4,color:"999999"};
const borders={top:bd,bottom:bd,left:bd,right:bd};
function table(t,widths,fs=17){
 const tot=widths.reduce((a,b)=>a+b,0);
 const cell=(txt,w,head,kn=true)=>new TableCell({width:{size:w,type:WidthType.DXA},borders,margins:{top:50,bottom:50,left:80,right:80},
  shading:head?{type:ShadingType.CLEAR,fill:"DCE6F1",color:"auto"}:undefined,
  children:[new Paragraph({keepNext:kn,keepLines:true,children:[new TextRun({text:cnt(txt),bold:head,size:fs})]})]});
 return new Table({width:{size:tot,type:WidthType.DXA},columnWidths:widths,rows:[
  new TableRow({tableHeader:true,children:t.head.map((h,i)=>cell(h,widths[i],true))}),
  ...t.rows.map((r,ri)=>new TableRow({cantSplit:true,children:r.map((c,i)=>cell(c,widths[i],false,ri<t.rows.length-1))}))]});
}
const cap=t=>new Paragraph({spacing:{before:160,after:80},keepNext:true,children:[new TextRun({text:cnt(t),bold:true,size:19})]});
const note=t=>new Paragraph({spacing:{before:60,after:160},children:[new TextRun({text:cnt(t),italics:true,size:17})]});
const body=[];
const add=(...x)=>body.push(...x);
body.push(new Paragraph({heading:HeadingLevel.TITLE,children:[new TextRun("Universal entitlement is not effective coverage: diabetes as a tracer of health-system performance in England, Thailand and Nepal")]}));
add(H("Part 1: Research report",HeadingLevel.HEADING_1));
add(H("1.1 Introduction",HeadingLevel.HEADING_2),...C.intro.map(t=>P(t)));
add(H("1.2 Methodology and researcher position",HeadingLevel.HEADING_2),...C.method.map(t=>P(t)));
add(H("1.3 Country profiles and comparison",HeadingLevel.HEADING_2));
add(...C.profile.slice(0,2).map(t=>P(t)));
add(cap("Table 1. Health-system and diabetes indicators"));
add(table(C.t1,[1500,2500,2500,2500]),note(C.t1.note));
add(...C.profile.slice(2).map(t=>P(t)));
add(new Paragraph({children:[new TextRun("@@FIG1@@")]}));
add(new Paragraph({spacing:{after:160},children:[new TextRun({text:cnt(C.fig1cap),italics:true,size:17})]}));
add(H("1.4 Critical analysis",HeadingLevel.HEADING_2));
add(H("(a) Quality of care",HeadingLevel.HEADING_3),...C.qual.map(t=>P(t)));
add(H("(b) Standardisation versus local needs: systems, infrastructure and staff",HeadingLevel.HEADING_3),...C.std.map(t=>P(t)));
add(H("(c) Ethics and sustainability",HeadingLevel.HEADING_3),...C.eth.map(t=>P(t)));
add(H("1.5 Challenges and implications",HeadingLevel.HEADING_2));
add(cap(C.f2cap),table(C.f2,[2100,2300,2300,2300]),new Paragraph({spacing:{after:80},children:[]}));
add(...C.challenges.map(t=>P(t)));
add(H("Part 2: Strategy proposal",HeadingLevel.HEADING_1));
add(H("2.1 Framework and rationale",HeadingLevel.HEADING_2),...C.framework.map(t=>P(t)));
add(H("2.2 Four strategies",HeadingLevel.HEADING_2));
add(cap(C.t2cap),table(C.t2,[1250,1100,2050,1150,1450,1250,1000],15),note(C.t2.note));
add(...C.strat.map(t=>P(t)));
add(H("2.3 Hypotheses, research agenda and dissemination",HeadingLevel.HEADING_2),...C.agenda.map(t=>P(t)));
add(H("2.4 Emerging trends and risks",HeadingLevel.HEADING_2),...C.trends.map(t=>P(t)));
add(H("2.5 Implementation, monitoring and evaluation",HeadingLevel.HEADING_2),...C.impl.map(t=>P(t)));
add(H("2.6 Conclusion and reflection",HeadingLevel.HEADING_2),...C.concl.map(t=>P(t)));
const bodyWords=words;
add(new Paragraph({children:[new d.PageBreak()]}));
add(new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun("References")]}));
const refs=fs.readFileSync('refs.txt','utf8').split('\n').filter(Boolean);
refs.forEach(r=>{
 const m=r.split('*');
 body.push(new Paragraph({spacing:{after:80},indent:{left:360,hanging:360},children:m.flatMap((t,i)=>hl(t,{italics:i%2==1,size:20}))}));
});

add(new Paragraph({children:[new d.PageBreak()]}));
add(new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun("Appendix A: Evidence appraisal (supplementary)")]}));
add(new Paragraph({spacing:{after:120},children:[new TextRun({text:"Mixed Methods Appraisal Tool, version 2018 (Hong et al., 2018). Both screening questions (clear research question; data able to address it) were met by all four studies. Criteria met are out of five; no overall score is calculated. Ratings are the author's judgement from the full texts.",size:19})]}));
add(table({head:["Study","Design category","Criteria met","Main limitation noted","How it affected my use"],rows:[
["Aekplakorn et al. (2025)","Quantitative descriptive (survey)","5 of 5","Single fasting glucose, no HbA1c; control defined as <130 mg/dL on treatment","Used for the 2020 cascade; not compared directly with the <183 mg/dL threshold in Yan et al. (2020)"],
["Yan et al. (2020)","Quantitative descriptive (survey)","4 of 5 (nonresponse unclear)","15,663 of 22,095 adults analysed; no response rate; self-reported screening and diagnosis; lenient control threshold (<183 mg/dL)","Used for the 2014 cascade; retention shown as indicative; staff and facility associations treated as cross-sectional"],
["Shrestha et al. (2022)","Quantitative descriptive (survey)","5 of 5","Cross-sectional; no diet or physical activity data","Used for the 8.5% prevalence (adults 20+, 2016–18); it does not report the cascade"],
["Wasti et al. (2023)","Qualitative (interviews and workshops)","4 of 5 (coherence unclear)","Pre-set building-block themes; three of seven provinces; no patient participants","Used for stakeholder views on tiers, roles, data and procurement; not for NCD-specific claims"],
["Shrestha et al. (2020)","Systematic review and meta-analysis (MMAT not applicable)","n/a","I² = 97%; only two nationwide studies; half of studies good quality on Newcastle–Ottawa scale; no sensitivity analysis excluding poor-quality studies","Used as an indicative range, not a point estimate; control is among treated people"]]},[1450,1500,1050,2700,2598],15));
add(new Paragraph({spacing:{before:300},heading:HeadingLevel.HEADING_1,children:[new TextRun("Appendix B: Cascade-retention worksheet (supplementary)")]}));
add(new Paragraph({spacing:{after:120},children:[new TextRun({text:"Indicative retention ratios, calculated from published estimates with differing denominators and definitions; they are not precise and should not be multiplied across rows.",size:19})]}));
add(table({head:["Country and year","Aware or diagnosed (%)","Treated (%)","Controlled (%)","Treated ÷ aware","Controlled ÷ treated","Definition notes"],rows:[
["Thailand 2014 (Yan et al., 2020)","34.0","33.3","26.0","98%","78%","Survey; % of people with diabetes; control = fasting glucose <183 mg/dL"],
["Thailand 2020 (Aekplakorn et al., 2025)","62.8","42.9","20.5","68%","48%","Survey; control = on medication with fasting glucose <130 mg/dL, among all with diabetes"],
["Nepal pooled (Shrestha et al., 2020)","52.7","45.3","36.7 (among treated)","86%","Already among treated","Meta-analysis; I² = 97%; do not treat as exact"],
["England (OHID, 2026)","n/a","n/a","45.2 met all three targets","n/a","n/a","Composite; different construct; shown separately"]]},[1650,1000,800,1100,900,1100,2748],15));
const doc=new Document({
 styles:{default:{document:{run:{font:F,size:22}}},paragraphStyles:[
  {id:"Title",name:"Title",basedOn:"Normal",run:{font:F,size:32,bold:true},paragraph:{spacing:{before:0,after:200}}},
  {id:"Heading1",name:"Heading 1",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:F,size:30,bold:true,color:"1F3864"},paragraph:{spacing:{before:300,after:120},keepNext:true,outlineLevel:0}},
  {id:"Heading2",name:"Heading 2",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:F,size:25,bold:true,color:"1F3864"},paragraph:{spacing:{before:220,after:100},keepNext:true,outlineLevel:1}},
  {id:"Heading3",name:"Heading 3",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:F,size:22,bold:true,italics:true},paragraph:{spacing:{before:160,after:80},keepNext:true,outlineLevel:2}}]},
 sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1304,bottom:1304,left:1304,right:1304}}},
  footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({children:[PageNumber.CURRENT],size:18})]})]})},
  children:body}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync('Health_Systems_Report.docx',b);console.log('body words incl headings/tables/captions:',bodyWords);});
