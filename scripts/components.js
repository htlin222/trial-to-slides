// Ready-made journal figures built on lib.js. All take plain data; see references/components.md.
const L=require('./lib.js');const {steps,rect,track,line,dot,text,card,element,diamond,theme:T}=L;const G=()=>L.cfg().groups;const mi='\u2212';
const wid=(s,z)=>String(s).length*z*0.56;
// colour key: experimental group in the key colour, control in the control colour
function legend(x,y,n){const a=G()[0]+(n?` (n = ${n[0]})`:''),b=G()[1]+(n?` (n = ${n[1]})`:'');rect(x,y+3,14,9,{fill:'teal',stroke:'teal',r:0});text(a,x+19,y,wid(a,9.5)+8,15);const x2=x+30+wid(a,9.5)+8;rect(x2,y+3,14,9,{fill:'ctlFill',stroke:'ctlEdge',r:0});text(b,x2+19,y,wid(b,9.5)+8,15);}
// Kaplan-Meier with number at risk and a result panel.
// curves:{a:{p:[[t,s]..],end},b:{..}} from digitize_km.py
function km(o){element(o);const K=o.curves,long=G()[0].length>11,x0=long?100:92,x1=424,y0=256,y1=66,step=o.step||6,X=t=>x0+t/o.max*(x1-x0),Y=p=>y0-p*(y0-y1)/100;
 text([{t:T.proportion?o.y.replace('% of','proportion of'):o.y,bold:true}],x0,50,330,13);if(T.grid)[25,50,75,100].forEach(p=>line(x0,Y(p),x1,Y(p),{sw:0.5,color:'hair'}));line(x0,y1,x0,y0,{color:'axis'});line(x0,y0,x1,y0,{color:'axis'});
 (T.proportion?[0,20,40,60,80,100]:[0,25,50,75,100]).forEach(p=>{line(x0-4,Y(p),x0,Y(p),{sw:0.8,color:'axis'});text(T.proportion?(p/100).toFixed(1):p+'%',x0-38,Y(p)-7,31,14,{align:'right',size:9,color:'gray'});});
 for(let t=0;t<=o.max;t+=step){line(X(t),y0,X(t),y0+4,{sw:0.8,color:'axis'});text(String(t),X(t)-12,y0+5,24,12,{align:'center',size:9,color:'gray'});}
 text(o.x||'Months since randomization',x0,y0+17,x1-x0,12,{align:'center',size:9,color:'gray'});
 if(o.landmark&&!o.inset){const t=o.landmark.t,v=o.landmark.v;line(X(t),Y(100),X(t),y0,{sw:0.7,dash:true});text([{t:v[0]+'%',bold:true,size:12,color:'teal'}],X(t)+4,Y(v[0])-19,48,14);text([{t:v[1]+'%',bold:true,size:10.5,color:'ctlText'}],X(t)+4,Y(v[1])+(o.landmark.below?4:-19),48,14);}
 if(o.median){line(x0,Y(50),X(o.median),Y(50),{sw:0.7,dash:true});line(X(o.median),Y(50),X(o.median),y0,{sw:0.7,dash:true});text([{t:(o.landmark?'':'median, ')+o.median+' months',size:9,color:'gray'}],X(o.median)+4,y0-15,100,12);}
 [['b','ctl'],['a','teal']].forEach(g=>{const P=K[g[0]].p.map(q=>[X(q[0]),Y(q[1])]);P.push([X(K[g[0]].end),P[P.length-1][1]]);steps(P,{color:g[1],sw:g[0]=='a'?2.4:1.6,name:'KM '+g[0]});});
 if(o.inset)inset(o,K,x0,x1,Y);else{const la=o.labelAt||[K.a.p.at(-1)[1],K.b.p.at(-1)[1]];text([{t:G()[0],bold:true,size:10.5,color:'teal'}],x1-110,Y(la[0])-17,110,14,{align:'right'});text([{t:G()[1],bold:true,size:10,color:'ctlText'}],x1-110,Y(la[1])+(o.labelBelow?3:-17),110,14,{align:'right'});}
 text([{t:T.atRisk[0],bold:T.atRisk[1],size:9}],26,288,100,12);[[G()[0],o.risk[0],'teal'],[G()[1],o.risk[1],'ctlText']].forEach((r,i)=>{text([{t:r[0],bold:true,size:long?8.5:8.8,color:r[2]}],26,301+i*13,long?72:54,12);r[1].forEach((n,k)=>text(String(n),X(k*step)-13,301+i*13,26,12,{align:'center',size:8.8,color:T.riskInColor?r[2]:'ink'}));});
 const ph=Math.max(226,92+o.blocks.reduce((a,b)=>a+24+13*b[1].length,0)+12);if(T.panel==='rules')[58,58+Math.min(ph,268)].forEach(q=>line(446,q,654,q,{sw:1.3}));else track(446,58,208,Math.min(ph,268),8);
 text([{t:o.hr.label,color:'gray',size:10.5},{t:o.hr.value,bold:true,size:30,color:'teal'},{t:o.hr.ci,size:10.5},{t:o.hr.p||'',size:10.5}].filter(l=>l.t),458,62,186,80);
 let y=146;o.blocks.forEach(b=>{line(458,y,642,y,{sw:0.6});text([{t:b[0],bold:true}],458,y+4,190,14);text(b[1],458,y+18,190,13*b[1].length);y+=24+13*b[1].length;});
 if(o.note)text(o.note,26,332,628,26,{color:'gray',size:9.2});}
// enlarged copy of the upper part of the curves, drawn in the empty lower part of the plot; from: lowest % shown (75 or more)
function inset(o,K,x0,x1,Y){const f=o.inset.from||75,bx=x0+14,by=Y(73),bw=x1-x0-8,bh=Y(4)-Y(73),ax=bx+36,ay=by+17,ah=bh-33,aw=bw-36-82,X=t=>ax+t/o.max*aw,Z=p=>ay+(100-p)/(100-f)*ah;
 rect(bx,by,bw,bh,{sw:0.7,r:5});text([{t:`Enlarged scale, ${f}% to 100%`,bold:true,size:9}],ax,by+2,200,12);line(ax,ay,ax,ay+ah,{sw:0.8});line(ax,ay+ah,ax+aw,ay+ah,{sw:0.8});
 for(let p=f;p<=100;p+=5){line(ax-3,Z(p),ax,Z(p),{sw:0.7});text(p+'%',ax-33,Z(p)-6,28,12,{align:'right',size:8.5,color:'gray'});}
 for(let t=0;t<=o.max;t+=(o.step||6)*2){line(X(t),ay+ah,X(t),ay+ah+3,{sw:0.7});text(String(t),X(t)-10,ay+ah+3,20,11,{align:'center',size:8.5,color:'gray'});}
 if(o.landmark)line(X(o.landmark.t),ay,X(o.landmark.t),ay+ah,{sw:0.7,dash:true});
 [['b','ctl'],['a','teal']].forEach(g=>{const P=K[g[0]].p.map(q=>[X(q[0]),Z(q[1])]);P.push([X(K[g[0]].end),P[P.length-1][1]]);steps(P,{color:g[1],sw:g[0]=='a'?2.2:1.6,name:'KM enlarged '+g[0]});});
 if(o.landmark){const t=o.landmark.t,v=o.landmark.v;text([{t:v[0]+'%',bold:true,size:11,color:'teal'}],X(t)+3,Z(v[0])-17,44,14);text([{t:v[1]+'%',bold:true,size:10.5,color:'ctlText'}],X(t)-44,Z(v[1])+4,40,14,{align:'right'});}
 ['a','b'].forEach((k,i)=>text([{t:G()[i],bold:true,size:9,color:i?'ctlText':'teal'}],X(K[k].end)+4,Z(K[k].p.at(-1)[1])-7,90,14));}
// Forest plot. rows:[group,level,aText,bText,est,lo,hi]; the first row is the overall estimate.
// scale:'log' (hazard/odds ratio) or 'linear' (difference); ticks include both axis limits.
function forest(o){element(o);const F=T.forest,R=o.rows,K=o.ticks,T0=K[0],T1=K.at(-1),log=o.scale!=='linear',f=log?v=>Math.log(v):v=>v,a=f(T0),z=f(T1),xl=458,xr=640,X=v=>xl+(f(v)-a)/(z-a)*(xr-xl),nul=o.nullValue??(log?1:0);
 const h=Math.min(18.6,(F.arrows?234:252)/R.length),y0=84,fs=h<17?9.2:9.5,dp=o.decimals??(log?2:1),fm=v=>(v<0?mi:'')+Math.abs(v).toFixed(dp);const sep=log?'–':' to ';
 [[G()[0],210],[G()[1],286]].forEach(c=>text([{t:c[0],bold:true},{t:o.countLabel,color:'gray',size:8.5}],c[1],52,76,27,{align:'center'}));text([{t:o.effectLabel||'Hazard ratio',bold:true},{t:o.effectSub||'(95% CI)',color:'gray',size:8.5}],360,52,94,27,{align:'center'});
 const aLeft=o.lowerFavorsA??log,fa=[{t:T.favors(G()[0].toLowerCase()),bold:true}],fb=T.favors(G()[1].toLowerCase());
 if(!F.arrows){text(aLeft?fa:fb,X(nul)-114,65,110,13,{align:'right',size:8.5,color:aLeft?'teal':'gray'});text(aLeft?fb:fa,X(nul)+5,65,110,13,{size:8.5,color:aLeft?'gray':'teal'});}
 let gi=-1,st=0;const spans=[];R.forEach((r,i)=>{if(r[0]){if(i)spans.push([st,i-st]);st=i;}});spans.push([st,R.length-st]);if(F.rows==='group')spans.forEach((g,i)=>{if(i%2==1)rect(26,y0+g[0]*h,628,g[1]*h,{fill:'track',stroke:null,r:4});});
 if(F.rows==='alternate')R.forEach((r,i)=>{if(i%2==0)rect(26,y0+i*h,628,h,{fill:'track',stroke:null,r:0});});if(F.rows==='stripe')R.forEach((r,i)=>rect(26,y0+i*h,628,h,{fill:i%2?'stripe':'track',stroke:null,r:0}));if(F.rows==='hairline')R.forEach((r,i)=>line(26,y0+(i+1)*h,454,y0+(i+1)*h,{sw:0.4,color:'hair'}));
 line(26,82,654,82,{sw:1.1});const yb=y0+R.length*h+2;line(X(nul),82,X(nul),yb,{sw:0.9,dash:F.nul==='dash',color:'axis'});if(F.nul!=='dash')line(X(R[0][4]),82,X(R[0][4]),yb,{sw:0.8,dash:true,color:'teal'});
 R.forEach((r,i)=>{const y=y0+i*h,m=y+h/2,k=i===0;if(r[0])text(r[0],32,y,104,h,{bold:k||F.groupBold,size:fs,color:k?'teal':'ink'});text(r[1],136,y,76,h,{size:fs});text(r[2],210,y,76,h,{align:'center',size:fs});text(r[3],286,y,76,h,{align:'center',size:fs});
  text(`${fm(r[4])} (${fm(r[5])}${sep}${fm(r[6])})`,354,y,106,h,{align:'center',size:fs,bold:k,color:k?'teal':'ink'});
  const lo=Math.max(r[5],T0),hi=Math.min(r[6],T1);const wc=F.whisker==='key'?'teal':'ink';line(X(r[4]),m,X(lo),m,{sw:1.1,color:wc,arrow:r[5]<T0});line(X(r[4]),m,X(hi),m,{sw:1.1,color:wc,arrow:r[6]>T1});const q=k?4.6:3.3,cx=X(r[4]),col=k||F.color==='key'?'teal':'ink',mk=k?F.overall:F.mark;
  if(F.cap){if(r[5]>=T0)line(X(lo),m-2.6,X(lo),m+2.6,{sw:1,color:wc});if(r[6]<=T1)line(X(hi),m-2.6,X(hi),m+2.6,{sw:1,color:wc});}
  if(mk==='diamond')diamond(cx,m,6.4,5,{fill:col});else if(mk==='circle')dot(cx,m,q,{fill:col,stroke:col});else if(mk==='boxdot'){rect(cx-4.2,m-4.2,8.4,8.4,{fill:'mid',stroke:null,r:0});dot(cx,m,1.8,{fill:col,stroke:col});}else rect(cx-q,m-q,2*q,2*q,{fill:col,stroke:col,r:0});});
 if(F.arrows){const nx=X(nul),yl=yb+21,A=G()[0]+' better',B=G()[1]+' better',bx=Math.min(nx+6,654-(aLeft?B:A).length*4.05);line(nx-6,yb+17,nx-60,yb+17,{arrow:true});line(nx+6,yb+17,nx+60,yb+17,{arrow:true});text(aLeft?A:B,Math.min(nx-6,bx-8)-108,yl-2,108,12,{align:'right',size:8.5,color:aLeft?'teal':'ctlText'});text(aLeft?B:A,bx,yl-2,108,12,{size:8.5,color:aLeft?'ctlText':'teal'});}
 line(xl,yb,xr,yb,{sw:0.9});K.forEach(v=>{line(X(v),yb,X(v),yb+3,{sw:0.7});text((v<0?mi:'')+Math.abs(v),X(v)-16,yb+3,32,12,{align:'center',size:8.5,color:'gray'});});
 text(['Marker: estimate'+(F.overall==='diamond'?' (diamond: overall)':'')+'. Line: 95% CI, exploratory, unadjusted; arrow: limit beyond the axis.',(F.nul==='dash'?'Dashed line: no difference.':'Dashed line: overall estimate.')+(log?' Log scale.':'')+(o.note?' '+o.note:'')],26,yb+1,424,22,{size:8.8,color:'gray'});}
// Adverse-event dumbbells from counts. rows:[label,sub,nA,nB]; key:[indexes of the rows named in the title]
function dumbbell(o){element(o);const R=o.rows,[NA,NB]=o.n,two=R.some(r=>r[1]),c1=two?244:228,x=two?396:390,h=Math.min(two?34:20,245/R.length),y0=84,tk=o.ticks||[0,50,100],mx=o.max||tk.at(-1),k=(590-x)/mx,X=p=>x+p*k,rr=two?4.5:3.8;
 [[G()[0],NA,c1],[G()[1],NB,c1+72]].forEach(c=>text([{t:c[0],bold:true},{t:'n = '+c[1],color:'gray',size:9}],c[2],52,72,27,{align:'center'}));
 dot(X(0)+4,66,4,{fill:'teal',stroke:'teal'});text(G()[0],X(0)+12,58,76,15,{size:9});const x2=X(0)+24+wid(G()[0],9)+6;dot(x2,66,4,{fill:'ctlFill',stroke:'ctlEdge'});text(G()[1],x2+8,58,60,15,{size:9});text([{t:'Difference',bold:true},{t:'% points',color:'gray',size:9}],600,52,54,27,{align:'center'});line(26,82,654,82,{sw:1.1});
 R.forEach((r,i)=>{const y=y0+i*h,m=y+h/2,kb=(o.key||[]).includes(i),kc=kb?'teal':'ink',a=r[2]/NA*100,b=r[3]/NB*100,f=v=>v>=99.95?'100':v.toFixed(1),d=a-b;if(i%2==0)rect(26,y,628,h,{fill:'track',stroke:null,r:4});
  text(r[1]?[{t:r[0],bold:true,size:10,color:kc},{t:r[1],size:8.8,color:'gray'}]:[{t:r[0],bold:true,size:two?10:9.5,color:kc}],34,y,c1-36,h);text(`${r[2]} (${f(a)})`,c1,y,72,h,{align:'center',color:kc,bold:kb});text(`${r[3]} (${f(b)})`,c1+72,y,72,h,{align:'center',color:kc,bold:kb});
  line(X(0),m,X(mx),m,{sw:0.4,color:'mid'});line(X(Math.min(a,b)),m,X(Math.max(a,b)),m,{sw:1.8});dot(X(b),m,rr,{fill:'ctlFill',stroke:'ctlEdge',sw:1});dot(X(a),m,rr,{fill:'teal',stroke:'teal'});text([{t:(d>0.04?'+':d<-0.04?mi:'')+Math.abs(d).toFixed(1),bold:true,color:kc}],600,y,54,h,{align:'center'});});
 const yb=y0+R.length*h;tk.forEach(p=>text(p+'%',X(p)-16,yb+1,32,12,{align:'center',size:9,color:'gray'}));if(o.note)text(o.note,26,yb+14,628,o.note.length>1?24:13,{color:'gray',size:9});}
// Grouped bars with centred 95% CI bars. groups:[{label,a:[v,lo,hi],b:[v,lo,hi],sub:[lines],muted}]
function bars(o){element(o);const y0=262,k=1.9,Y=p=>y0-p*k,n=o.groups.length,slot=592/n,bw=Math.min(96,slot*0.39),gap=8;text([{t:o.y,bold:true}],62,50,400,14);legend(470,50);
 [0,25,50,75,100].forEach(p=>{line(62,Y(p),654,Y(p),{sw:p?0.4:1.1,color:p?(T.grid?'hair':'track'):'axis'});text(p+'%',26,Y(p)-7,30,14,{align:'right',size:9,color:'gray'});});
 o.groups.forEach((g,i)=>{const cx=62+slot*(i+.5),x=cx-bw-gap/2;[[0,g.a,1],[bw+gap,g.b,0]].forEach(([dx,v,t])=>{const bx=x+dx,c=bx+bw/2,ic=t?'white':'ctlOn';rect(bx,Y(v[0]),bw,v[0]*k,{fill:t?'teal':'ctlFill',stroke:t?'teal':'ctlEdge',r:0,sw:1});
   line(c,Y(v[2]),c,Y(v[0]),{sw:1.1});line(c-5,Y(v[2]),c+5,Y(v[2]),{sw:1.1});line(c,Y(v[0]),c,Y(v[1]),{sw:1.1,color:ic});line(c-5,Y(v[1]),c+5,Y(v[1]),{sw:1.1,color:ic});text([{t:v[0].toFixed(1)+'%',bold:true,size:14}],bx,Y(v[1])+6,bw,20,{align:'center',color:ic});});
  text([{t:g.label,bold:true,size:10.5}],cx-slot/2,268,slot,16,{align:'center'});text(g.sub.map((t,j)=>({t,bold:j==0&&!g.muted,color:g.muted?'gray':j==0?'teal':'ink'})),cx-slot/2,286,slot,40,{align:'center',valign:'top'});});
 if(o.note)text(o.note,26,336,628,14,{color:'gray',size:9.2});}
// Two columns of four statements. left/right:{title,items:[[head,sub]..],key:[indexes in teal]}
function twoColumns(left,right){[[26,left],[346,right]].forEach(([x,c])=>{track(x,58,308,290,8);text([{t:c.title,bold:true,size:12}],x+12,66,280,18);c.items.forEach((r,i)=>{const y=92+i*62,k=(c.key||[]).includes(i);rect(x+10,y,288,56,k?{stroke:'teal',sw:1.6}:{});text([{t:r[0],bold:true,size:10.5,color:k?'teal':'ink'},{t:r[1],color:'gray'}],x+20,y,272,56);});});}
// Conclusion bands. rows:[[heading,[line,..]]..]; mark key numbers with {0.32}
function conclusions(rows){const h=(290-10*(rows.length-1))/rows.length;rows.forEach((r,i)=>{const y=62+i*(h+10);track(26,y,628,h,8);text([{t:r[0],bold:true,size:15}],42,y,100,h);text(r[1].map(t=>({t,size:11.5})),146,y,500,h);});}
module.exports={legend,km,forest,dumbbell,bars,twoColumns,conclusions};
