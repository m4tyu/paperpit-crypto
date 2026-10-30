(function(root){
function disclosure(title,body){const d=document.createElement('details'),summary=document.createElement('summary');summary.textContent=title;summary.setAttribute('aria-expanded','false');d.append(summary);if(body)d.append(body);d.addEventListener('toggle',()=>summary.setAttribute('aria-expanded',String(d.open)));return d}
function spark(values,label){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg'),c=BantayRules.homeUI.sparkline;svg.classList.add('pp-spark');svg.setAttribute('viewBox',`0 0 ${c.width} ${c.height}`);svg.setAttribute('role','img');svg.setAttribute('aria-label',label);const points=PaperPitHomeModel.points(values);if(points){const line=document.createElementNS(svg.namespaceURI,'polyline');line.setAttribute('points',points);line.setAttribute('fill','none');line.setAttribute('stroke','currentColor');line.setAttribute('stroke-width','2');line.setAttribute('vector-effect','non-scaling-stroke');svg.append(line)}return svg}
function progress(value,max,label){const p=document.createElement('progress');p.value=value;p.max=max;p.setAttribute('aria-label',label);return p}
root.PaperPitUI={disclosure,spark,progress};
})(globalThis);
