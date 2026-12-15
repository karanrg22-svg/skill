const fs=require('fs');
const d=require('docx');
const C=require('./content.js');
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,ShadingType,HeadingLevel,AlignmentType,ImageRun,Footer,PageNumber,BorderStyle}=d;
const F="Arial";
let words=0;const wc=s=>s.trim().split(/\s+/).filter(Boolean).length;
const cnt=s=>{words+=wc(s);return s;};
const H=(t,l)=>new Paragraph({heading:l,children:[new TextRun(cnt(t))]});
const P=(t,o={})=>new Paragraph({spacing:{after:120,line:276},alignment:AlignmentType.LEFT,...o,children:[new TextRun({text:cnt(t),italics:o.i,size:o.size})]});
const bd={style:BorderStyle.SINGLE,size:4,color:"999999"};
const borders={top:bd,bottom:bd,left:bd,right:bd};
function table(t,widths,fs=17){
 const tot=widths.reduce((a,b)=>a+b,0);
 const cell=(txt,w,head)=>new TableCell({width:{size:w,type:WidthType.DXA},borders,margins:{top:50,bottom:50,left:80,right:80},
  shading:head?{type:ShadingType.CLEAR,fill:"DCE6F1",color:"auto"}:undefined,
  children:[new Paragraph({children:[new TextRun({text:cnt(txt),bold:head,size:fs})]})]});
 return new Table({width:{size:tot,type:WidthType.DXA},columnWidths:widths,rows:[
  new TableRow({tableHeader:true,children:t.head.map((h,i)=>cell(h,widths[i],true))}),
  ...t.rows.map(r=>new TableRow({cantSplit:true,children:r.map((c,i)=>cell(c,widths[i],false))}))]});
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
add(cap("Table 1. Health-system and diabetes indicators"));
add(table(C.t1,[1500,2500,2500,2500]),note(C.t1.note));
add(...C.profile.map(t=>P(t)));
const img=fs.readFileSync('fig1.png');
add(new Paragraph({alignment:AlignmentType.CENTER,spacing:{before:120,after:60},keepNext:true,children:[new ImageRun({type:"png",data:img,transformation:{width:560,height:252},altText:{title:"Figure 1",description:"Bar charts of diabetes cascade indicators (aware, treated, controlled) for Thailand 2014, Thailand 2020 and Nepal, and derived retention ratios: Thailand 2014 treated÷aware 98%, controlled÷treated 78%; Thailand 2020 treated÷aware 68%; Nepal treated÷aware 86%.",name:"fig1"}})]}));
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
add(H("2.6 Conclusion",HeadingLevel.HEADING_2),...C.concl.map(t=>P(t)));
const bodyWords=words;
add(new Paragraph({children:[new d.PageBreak()]}));
add(new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun("References")]}));
const refs=fs.readFileSync('refs.txt','utf8').split('\n').filter(Boolean);
refs.forEach(r=>{
 const m=r.split('*');
 body.push(new Paragraph({spacing:{after:80},indent:{left:360,hanging:360},children:m.map((t,i)=>new TextRun({text:t,italics:i%2==1,size:20}))}));
});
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
