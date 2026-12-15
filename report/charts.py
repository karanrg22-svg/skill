import zipfile, re, io, shutil
from openpyxl import Workbook
SRC="Health_Systems_Report.docx"; OUT="Health_Systems_Report_tmp.docx"
NS='xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"'
def col(n): return "ABCDEFG"[n]
def chart_xml(title,cats,series,bar_dir,colors,fmt,ymax,ytitle):
    n=len(cats)
    ser=""
    for i,(name,vals) in enumerate(series):
        c=col(i+1)
        catpts="".join(f'<c:pt idx="{k}"><c:v>{t}</c:v></c:pt>' for k,t in enumerate(cats))
        valpts="".join(f'<c:pt idx="{k}"><c:v>{v}</c:v></c:pt>' for k,v in enumerate(vals) if v is not None)
        ser+=f'''<c:ser><c:idx val="{i}"/><c:order val="{i}"/><c:tx><c:strRef><c:f>Sheet1!${c}$1</c:f><c:strCache><c:ptCount val="1"/><c:pt idx="0"><c:v>{name}</c:v></c:pt></c:strCache></c:strRef></c:tx>
<c:spPr><a:solidFill><a:srgbClr val="{colors[i]}"/></a:solidFill></c:spPr><c:invertIfNegative val="0"/>
<c:dLbls><c:numFmt formatCode="{fmt}" sourceLinked="0"/><c:spPr><a:noFill/></c:spPr><c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="800"/></a:pPr><a:endParaRPr lang="en-GB"/></a:p></c:txPr><c:showLegendKey val="0"/><c:showVal val="1"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="0"/><c:showBubbleSize val="0"/></c:dLbls>
<c:cat><c:strRef><c:f>Sheet1!$A$2:$A${n+1}</c:f><c:strCache><c:ptCount val="{n}"/>{catpts}</c:strCache></c:strRef></c:cat>
<c:val><c:numRef><c:f>Sheet1!${c}$2:${c}${n+1}</c:f><c:numCache><c:formatCode>General</c:formatCode><c:ptCount val="{n}"/>{valpts}</c:numCache></c:numRef></c:val></c:ser>'''
    legend='<c:legend><c:legendPos val="b"/><c:overlay val="0"/><c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="800"/></a:pPr><a:endParaRPr lang="en-GB"/></a:p></c:txPr></c:legend>' if len(series)>1 else ''
    txpr='<c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="800"/></a:pPr><a:endParaRPr lang="en-GB"/></a:p></c:txPr>'
    catpos,valpos=("b","l") if bar_dir=="col" else ("l","b")
    return f'''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<c:chartSpace {NS}><c:roundedCorners val="0"/><c:chart>
<c:title><c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="900" b="1"/></a:pPr><a:r><a:rPr lang="en-GB" sz="900" b="1"/><a:t>{title}</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title>
<c:autoTitleDeleted val="0"/><c:plotArea><c:layout/>
<c:barChart><c:barDir val="{bar_dir}"/><c:grouping val="clustered"/><c:varyColors val="0"/>{ser}<c:gapWidth val="80"/><c:axId val="111"/><c:axId val="222"/></c:barChart>
<c:catAx><c:axId val="111"/><c:scaling><c:orientation val="{'maxMin' if bar_dir=='bar' else 'minMax'}"/></c:scaling><c:delete val="0"/><c:axPos val="{catpos}"/><c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/>{txpr}<c:crossAx val="222"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/><c:noMultiLvlLbl val="0"/></c:catAx>
<c:valAx><c:axId val="222"/><c:scaling><c:orientation val="minMax"/><c:max val="{ymax}"/><c:min val="0"/></c:scaling><c:delete val="0"/><c:axPos val="{valpos}"/><c:majorGridlines><c:spPr><a:ln w="6350"><a:solidFill><a:srgbClr val="D9D9D9"/></a:solidFill></a:ln></c:spPr></c:majorGridlines>
<c:title><c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="800" b="0"/></a:pPr><a:r><a:rPr lang="en-GB" sz="800" b="0"/><a:t>{ytitle}</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title>
<c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="out"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/>{txpr}<c:crossAx val="111"/><c:crosses val="{'max' if bar_dir=='bar' else 'autoZero'}"/><c:crossBetween val="between"/></c:valAx>
</c:plotArea>{legend}<c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart>
<c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr><a:latin typeface="Arial"/></a:defRPr></a:pPr><a:endParaRPr lang="en-GB"/></a:p></c:txPr>
<c:externalData r:id="rId1"><c:autoUpdate val="0"/></c:externalData></c:chartSpace>'''
def xlsx(cats,series):
    wb=Workbook(); ws=wb.active; ws.title="Sheet1"
    ws.append([""]+[n for n,_ in series])
    for k,c in enumerate(cats): ws.append([c]+[v[k] for _,v in series])
    b=io.BytesIO(); wb.save(b); return b.getvalue()
A=dict(title="A. Cascade indicators (% of people with diabetes)",cats=["Thailand 2014","Thailand 2020","Nepal (pooled)"],
 series=[("Aware / diagnosed",[34.0,62.8,52.7]),("Treated",[33.3,42.9,45.3]),("Controlled",[26.0,20.5,36.7])],
 bar_dir="col",colors=["0072B2","E69F00","009E73"],fmt="0.0",ymax=80,ytitle="% of people with diabetes")
B=dict(title="B. Derived retention (stage n ÷ stage n−1, %)",cats=["Thailand 2014: treated ÷ aware","Thailand 2014: controlled ÷ treated","Thailand 2020: treated ÷ aware","Thailand 2020: controlled ÷ treated","Nepal: treated ÷ aware"],
 series=[("Retention (%)",[98,78,68,48,86])],bar_dir="bar",colors=["56B4E9"],fmt="0",ymax=100,ytitle="Retention (%)")
alts=["Clustered column chart of diabetes cascade indicators: Thailand 2014 aware 34.0, treated 33.3, controlled 26.0; Thailand 2020 aware 62.8, treated 42.9, controlled 20.5; Nepal aware 52.7, treated 45.3, controlled 36.7.",
 "Bar chart of derived retention: Thailand 2014 treated over aware 98%, controlled over treated 78%; Thailand 2020 treated over aware 68%, controlled over treated 48%; Nepal treated over aware 86%."]
def inline(rid,i,cy,alt):
    return f'<w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="5800000" cy="{cy}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="{100+i}" name="Figure 1 panel {i}" descr="{alt}"/><wp:cNvGraphicFramePr/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:id="{rid}"/></a:graphicData></a:graphic></wp:inline></w:drawing>'
zin=zipfile.ZipFile(SRC); zout=zipfile.ZipFile(OUT,"w",zipfile.ZIP_DEFLATED)
for it in zin.infolist():
    d=zin.read(it.filename)
    if it.filename=="word/document.xml":
        t=d.decode()
        m=re.search(r'<w:p>(?:(?!<w:p>).)*?@@FIG1@@.*?</w:p>',t,re.S); assert m
        p=lambda i,cy,rid:f'<w:p><w:pPr><w:keepNext/><w:spacing w:before="120" w:after="40"/><w:jc w:val="center"/></w:pPr><w:r>{inline(rid,i,cy,alts[i-1])}</w:r></w:p>'
        t=t[:m.start()]+p(1,2500000,"rIdChart1")+p(2,2300000,"rIdChart2")+t[m.end():]
        if 'xmlns:wp=' not in t[:2000]: raise SystemExit("no wp ns")
        d=t.encode()
    elif it.filename=="word/_rels/document.xml.rels":
        t=d.decode().replace("</Relationships>",'<Relationship Id="rIdChart1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart" Target="charts/chart1.xml"/><Relationship Id="rIdChart2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart" Target="charts/chart2.xml"/></Relationships>')
        d=t.encode()
    elif it.filename=="[Content_Types].xml":
        t=d.decode()
        if 'Extension="xlsx"' not in t: t=t.replace("<Override",'<Default Extension="xlsx" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"/><Override',1)
        t=t.replace("</Types>",'<Override PartName="/word/charts/chart1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/><Override PartName="/word/charts/chart2.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/></Types>')
        d=t.encode()
    zout.writestr(it.filename,d)
for i,cfg in enumerate([A,B],1):
    zout.writestr(f"word/charts/chart{i}.xml",chart_xml(cfg["title"],cfg["cats"],cfg["series"],cfg["bar_dir"],cfg["colors"],cfg["fmt"],cfg["ymax"],cfg["ytitle"]))
    zout.writestr(f"word/charts/_rels/chart{i}.xml.rels",f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/package" Target="../embeddings/Microsoft_Excel_Sheet{i}.xlsx"/></Relationships>')
    zout.writestr(f"word/embeddings/Microsoft_Excel_Sheet{i}.xlsx",xlsx(cfg["cats"],cfg["series"]))
zout.close(); shutil.move(OUT,SRC)
