// trial-to-slides drawing library.
// One drawing call -> a native, editable PowerPoint shape + an SVG twin (for transparent PNG export).
// Canvas units: 680 x 382.5 (1 unit = 1.41 pt; size 8.5 = 12 pt, the smallest body text).
// Text markup: *IDH1* = italic (gene names), {0.32} = teal bold (the key number in a sentence).
const pptxgen=require('pptxgenjs');const fs=require('fs');
const JSZip=(()=>{try{return require('jszip');}catch(e){return require(require.resolve('jszip',{paths:[require.resolve('pptxgenjs')]}));}})();
const TEAL='006F78';
const U=13.333/680, PT=72*U;
const THEME={name:'Mono minimal',headFontFace:'Arial',bodyFontFace:'Arial',colors:{dk1:'111111',lt1:'FFFFFF',dk2:'555555',lt2:'DCDCDC',accent1:TEAL,accent2:'555555',accent3:'777777',accent4:'999999',accent5:'BBBBBB',accent6:'DCDCDC',hlink:'111111',folHlink:'555555'}};
const pres=new pptxgen();pres.layout='LAYOUT_WIDE';pres.theme={headFontFace:'Arial',bodyFontFace:'Arial'};
const C=pres.SchemeColor;
const COL={teal:[C.accent1,'#'+TEAL],ink:[C.text1,'#111'],gray:[C.text2,'#555'],foot:[C.accent3,'#777'],track:[C.background2,'#DCDCDC'],white:[C.background1,'#fff'],mid:[C.accent4,'#999']};
const b=(x,y,w,h)=>({x:x*U,y:y*U,w:w*U,h:h*U});
pres.defineSlideMaster({title:'TITLE',background:{color:C.background1},objects:[
 {placeholder:{options:{name:'title',type:'title',...b(40,96,600,80),fontSize:38,bold:true,color:C.text1,align:'left',valign:'bottom',margin:0},text:''}},
 {placeholder:{options:{name:'body',type:'body',...b(40,190,600,90),fontSize:18,color:C.text2,align:'left',valign:'top',margin:0},text:''}}]});
pres.defineSlideMaster({title:'CONTENT',background:{color:C.background1},objects:[
 {placeholder:{options:{name:'title',type:'title',...b(26,8,628,38),fontSize:20,bold:true,color:C.text1,align:'left',valign:'middle',margin:0},text:''}},
 {placeholder:{options:{name:'source',type:'body',...b(26,361,590,14),fontSize:10,color:C.accent3,align:'left',valign:'middle',margin:0},text:''}}],
 slideNumber:{x:630*U,y:361*U,w:24*U,h:14*U,fontSize:10,color:C.accent3,align:'right',valign:'middle',margin:0}});
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let cur;const all=[];
const split=t=>String(t).split(/(\*[^*]+\*|\{[^}]+\})/).filter(x=>x!=='').map(x=>/^\*[^*]+\*$/.test(x)?{t:x.slice(1,-1),i:true}:/^\{[^}]+\}$/.test(x)?{t:x.slice(1,-1),k:true}:{t:x});
const runs=(t,o={},last)=>{const r=split(t);return r.map((q,k)=>({text:q.t,options:{...o,...(q.i?{italic:true}:{}),...(q.k?{bold:true,color:C.accent1}:{}),breakLine:k===r.length-1&&!last}}));};
const svgt=t=>split(t).map(q=>q.k?`<tspan fill="#${TEAL}" font-weight="600">${esc(q.t)}</tspan>`:q.i?`<tspan font-style="italic">${esc(q.t)}</tspan>`:esc(q.t)).join('');
let CFG={file:'deck.pptx',citation:'',groups:['Treatment','Placebo']},section=null;
// init({file, title, citation, groups:[experimental, control]})  -- call once, before any slide
function init(o){CFG={...CFG,...o};pres.title=o.title||'Trial deck';return CFG;}
function newSection(t){section=t;pres.addSection({title:t});}
const putTitle=(s,title)=>{const T=String(title).split('\n');s.addText(T.flatMap((t,i)=>runs(t,{},i===T.length-1)),{placeholder:'title'});};
// slide({id, title, source, notes}) -- source is appended to the citation in the footer
function slide({id='figure',title,source='',notes=''}){if(!section)newSection('Main talk');
 const src=(CFG.citation+(source?' '+source:'')).trim();const s=pres.addSlide({masterName:'CONTENT',sectionTitle:section});
 putTitle(s,title);s.addText(runs(src,{},true),{placeholder:'source'});if(notes)s.addNotes(notes);cur={s,svg:[],title,source:src,n:0,slug:id};all.push(cur);return s;}
function cover({title,lines,notes=''}){if(!section)newSection('Main talk');const s=pres.addSlide({masterName:'TITLE',sectionTitle:section});putTitle(s,title);
 s.addText(lines.flatMap((t,i)=>runs(t,{},i===lines.length-1)),{placeholder:'body'});if(notes)s.addNotes(notes);cur={s,svg:[],title,source:'',n:0};all.push(cur);return s;}
const nm=p=>p+' '+(++cur.n);
function rect(x,y,w,h,o={}){const {fill='white',stroke='ink',sw=0.6,r=3,dash,name}=o;
 const sh=r?pres.ShapeType.roundRect:pres.ShapeType.rect;
 cur.s.addShape(sh,{...b(x,y,w,h),...(r?{rectRadius:r*U}:{}),...(fill?{fill:{color:COL[fill][0]}}:{}),...(stroke?{line:{color:COL[stroke][0],width:sw*PT,...(dash?{dashType:'dash'}:{})}}:{}),objectName:name||nm('Box')});
 cur.svg.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill?COL[fill][1]:'none'}" ${stroke?`stroke="${COL[stroke][1]}" stroke-width="${sw}"`:''} ${dash?'stroke-dasharray="3 2"':''}/>`);}
const track=(x,y,w,h,r=8)=>rect(x,y,w,h,{fill:'track',stroke:null,r,name:nm('Track')});
function line(x1,y1,x2,y2,o={}){const {sw=0.9,arrow,dash,color='ink'}=o;
 cur.s.addShape(pres.ShapeType.line,{x:Math.min(x1,x2)*U,y:Math.min(y1,y2)*U,w:Math.abs(x2-x1)*U,h:Math.abs(y2-y1)*U,flipH:x2<x1,flipV:y2<y1,line:{color:COL[color][0],width:sw*PT,...(dash?{dashType:'dash'}:{}),...(arrow?{endArrowType:'arrow'}:{})},objectName:nm('Line')});
 cur.svg.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${COL[color][1]}" stroke-width="${sw}" ${dash?'stroke-dasharray="3 2"':''} ${arrow?'marker-end="url(#a)"':''}/>`);}
// step curve from [x,y] canvas points -> native freeform
function steps(P,o={}){const {sw=1.6,color='ink',name}=o;const Q=[P[0]];for(let i=1;i<P.length;i++){Q.push([P[i][0],P[i-1][1]]);Q.push(P[i]);}
 const xs=Q.map(p=>p[0]),ys=Q.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
 cur.s.addShape(pres.ShapeType.custGeom,{...b(x,y,w,h),line:{color:COL[color][0],width:sw*PT},points:Q.map((p,i)=>({x:(p[0]-x)*U,y:(p[1]-y)*U,...(i?{}:{moveTo:true})})),objectName:name});
 cur.svg.push(`<polyline points="${Q.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join(' ')}" fill="none" stroke="${COL[color][1]}" stroke-width="${sw}"/>`);}
function dot(cx,cy,r,o={}){const {fill='ink',stroke='ink',sw=0.9}=o;
 cur.s.addShape(pres.ShapeType.ellipse,{...b(cx-r,cy-r,2*r,2*r),fill:{color:COL[fill][0]},line:{color:COL[stroke][0],width:sw*PT},objectName:nm('Dot')});
 cur.svg.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${COL[fill][1]}" stroke="${COL[stroke][1]}" stroke-width="${sw}"/>`);}
// lines: string | [ string | {t,size,bold,color} ]
function text(lines,x,y,w,h,o={}){const {size=9.5,bold=false,color='ink',align='left',valign='middle'}=o;
 const L=(Array.isArray(lines)?lines:String(lines).split('\n')).map(l=>typeof l==='string'?{t:l}:l).map(l=>({size,bold,color,...l}));
 cur.s.addText(L.flatMap((l,i)=>runs(l.t,{fontSize:Math.round(l.size*PT*2)/2,bold:l.bold,color:COL[l.color][0]},i===L.length-1)),{...b(x,y,w,h),align,valign,margin:0,isTextBox:true,objectName:nm('Text')});
 const lh=L.map(l=>l.size*1.2),tot=lh.reduce((a,c)=>a+c,0);let yy=valign==='top'?y:valign==='bottom'?y+h-tot:y+(h-tot)/2;
 const ax=align==='center'?x+w/2:align==='right'?x+w:x;
 L.forEach((l,i)=>{cur.svg.push(`<text x="${ax}" y="${(yy+l.size*0.94).toFixed(2)}" font-size="${l.size}" font-weight="${l.bold?500:400}" fill="${COL[l.color][1]}" text-anchor="${{left:'start',center:'middle',right:'end'}[align]}">${svgt(l.t)}</text>`);yy+=lh[i];});}
function card(lines,x,y,w,h,o={}){rect(x,y,w,h,{...o,fill:o.teal?'teal':o.black?'ink':(o.fill||'white'),stroke:o.teal?'teal':(o.stroke||'ink')});
 text(lines,x+(o.pad??6),y,w-2*(o.pad??6),h,{align:'center',...o,color:(o.black||o.teal)?'white':(o.color||'ink')});}
// native table; cells string or {t,bold,color,align,black}
function table(x,y,cw,rh,rows,o={}){const {size=9.5,header=true,align=[]}=o;const W=cw.reduce((a,c)=>a+c,0);const R=Array.isArray(rh)?rh:rows.map(()=>rh);
 cur.s.addTable(rows.map((r,i)=>r.map((c,j)=>{c=typeof c==='string'?{t:c}:c;const hd=header&&i===0;
  return{text:runs(c.t,{bold:hd||!!c.bold,color:COL[c.color||'ink'][0],fontSize:Math.round(size*PT*2)/2},true),options:{align:c.align||align[j]||'left',valign:'middle',fontSize:Math.round(size*PT*2)/2,margin:[0,0.06,0,0.06],...(c.span?{colspan:c.span}:{}),
   border:[{type:'none'},{type:'none'},{type:'solid',pt:hd?1.5:0.5,color:hd?'111111':'999999'},{type:'none'}]}}})),
  {x:x*U,y:y*U,w:W*U,colW:cw.map(v=>v*U),rowH:R.map(v=>v*U),objectName:nm('Table')});
 let yy=y;rows.forEach((r,i)=>{let xx=x,j=0;const hd=header&&i===0;r.forEach(c=>{c=typeof c==='string'?{t:c}:c;const w=cw.slice(j,j+(c.span||1)).reduce((a,d)=>a+d,0);const al=c.align||align[j]||'left';
   const ls=c.t.split('\n');ls.forEach((t,k)=>{const ax=al==='center'?xx+w/2:al==='right'?xx+w-3:xx+3;cur.svg.push(`<text x="${ax}" y="${(yy+R[i]/2-ls.length*size*0.6+size*0.94+k*size*1.2).toFixed(2)}" font-size="${size}" font-weight="${hd||c.bold?500:400}" fill="${COL[c.color||'ink'][1]}" text-anchor="${{left:'start',center:'middle',right:'end'}[al]}">${svgt(t)}</text>`);});xx+=w;j+=(c.span||1);});
  yy+=R[i];cur.svg.push(`<line x1="${x}" y1="${yy}" x2="${x+W}" y2="${yy}" stroke="${hd?'#111':'#999'}" stroke-width="${hd?1.1:0.4}"/>`);});}
// write scheme colours into the theme so the deck can be recoloured in PowerPoint
async function applyTheme(f){const z=await JSZip.loadAsync(fs.readFileSync(f));
 for(const n of Object.keys(z.files).filter(n=>/^ppt\/theme\/theme\d+\.xml$/.test(n))){let x=await z.file(n).async('string');
  const body=['dk1','lt1','dk2','lt2','accent1','accent2','accent3','accent4','accent5','accent6','hlink','folHlink'].map(k=>`<a:${k}><a:srgbClr val="${THEME.colors[k]}"/></a:${k}>`).join('');
  x=x.replace(/<a:clrScheme[^>]*>[\s\S]*?<\/a:clrScheme>/,`<a:clrScheme name="${THEME.name}">${body}</a:clrScheme>`);z.file(n,x);}
 Object.keys(z.files).filter(n=>n.endsWith('/')).forEach(n=>{delete z.files[n];}); // folder entries upset some cloud editors
 fs.writeFileSync(f,await z.generateAsync({type:'nodebuffer',compression:'DEFLATE'}));}
async function save(){const f=CFG.file;await pres.writeFile({fileName:f});await applyTheme(f);fs.rmSync('svg',{recursive:true,force:true});fs.mkdirSync('svg',{recursive:true});
 all.forEach((c,i)=>{if(!c.svg.length)return;const id=String(i+1).padStart(2,'0');
 fs.writeFileSync(`svg/${id}-${c.slug||'figure'}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 680 382.5" font-family="Inter, Noto Sans CJK TC"><defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M2 1L8 5L2 9" fill="none" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><g transform="translate(0,-18)">${c.svg.join('\n')}</g><text x="664" y="376" font-size="${Math.min(8.5,1300/(c.source||"x").length).toFixed(1)}" fill="#777" text-anchor="end">${svgt(c.source||'')}</text></svg>`);});}
module.exports={pres,init,cfg:()=>CFG,newSection,slide,cover,steps,rect,track,line,dot,text,card,table,save};
