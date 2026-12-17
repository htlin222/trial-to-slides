// Deck themes. Select with --theme <name> or T2S_THEME=<name>. Default: mono.
// Colours: key = experimental group and key finding; ctl = control group. Journal colours come from ggsci (https://nanx.me/ggsci/).
// Table, flow, curve and forest rules were measured on published articles; see references/themes.md for the source of every element.
const base={fonts:{head:'Arial',body:'Arial',svg:'Inter',office:['Arial','Arial']},titleBold:true,
 key:'006F78',ctl:'999999',ctlText:'555555',ctlFill:'FFFFFF',ctlOn:'111111',ctlEdge:'111111',ink:'111111',gray:'555555',foot:'777777',mid:'999999',track:'DCDCDC',card:'FFFFFF',cardEdge:'111111',axis:'111111',band:'FFFFFF',hair:'999999',rule:'111111',
 square:false,grid:false,table:'rule',atRisk:['No. at risk',true],forest:{rows:'group',mark:'square',overall:'square',cap:false,nul:'solid',color:'key',groupBold:true},favors:g=>'Favors '+g,fmt:s=>s};
const journal=(o)=>({...base,square:true,ctlText:o.ctl,ctlFill:o.ctl,ctlOn:'FFFFFF',ctlEdge:o.ctl,cardEdge:o.axis,...o,forest:{...base.forest,...o.forest}});
const THEMES={
 mono:{...base,label:'Black and white with one teal highlight (default)'},
 bw:{...base,key:'111111',label:'Black and white only'},
 nejm:journal({label:'NEJM style',fonts:{head:'Newsreader',body:'Cabin',svg:'Cabin',office:['Georgia','Calibri']},
  key:'0072B5',ctl:'BC3C29',ink:'1A1A1A',gray:'4D4D4D',axis:'636466',track:'F1F3F2',band:'FFF7EA',head:'F4EFE9',hair:'636466',rule:'636466',table:'nejm',atRisk:['No. at Risk',true],
  forest:{rows:'alternate',overall:'diamond',cap:true,nul:'dash',color:'ink',groupBold:false},favors:g=>g[0].toUpperCase()+g.slice(1)+' better'}),
 jama:journal({label:'JAMA style',fonts:{head:'Asap',body:'Asap',svg:'Asap',office:['Calibri','Calibri']},
  key:'B24745',ctl:'374E55',ink:'333333',gray:'555555',axis:'666666',track:'F5F5ED',card:'ECEFF4',cardEdge:'A9B0B3',band:'F5F5ED',hair:'DCDCD4',rule:'DA3C4A',table:'jama',grid:true,atRisk:['No. at risk',false],
  forest:{rows:'hairline',nul:'dash',color:'key',groupBold:false},fmt:s=>s.replace(/\b(P\s*[<=>]\s*)0\./g,'$1.')}),
 lancet:journal({label:'The Lancet style',fonts:{head:'Source Sans 3',body:'Source Sans 3',svg:'Source Sans 3',office:['Calibri','Calibri']},titleBold:false,
  key:'00468B',ctl:'ED0000',ink:'1B1919',gray:'505050',axis:'1B1919',track:'F2F4F5',band:'FFFFFF',hair:'E1E1E1',rule:'1B1919',table:'lancet',atRisk:['Number at risk',true],
  forest:{rows:'none',mark:'boxdot',overall:'diamond',color:'key',groupBold:true},favors:g=>'Favours '+g,
  fmt:s=>s.replace(/(\d)\.(?=\d)/g,'$1·').replace(/\bP(\s*[<=>])/g,'p$1')}),
 jco:journal({label:'Journal of Clinical Oncology style',fonts:{head:'Arimo',body:'Arimo',svg:'Arimo',office:['Arial','Arial']},
  key:'0073C2',ctl:'A73030',ink:'1A1A1A',gray:'4D4D4D',axis:'333333',track:'E8E8E9',band:'E6E6E7',hair:'333333',rule:'333333',table:'jco',atRisk:['No. at risk:',false],
  forest:{rows:'alternate',mark:'circle',overall:'circle',cap:true,color:'key',groupBold:false}}),
};
function pick(argv=process.argv,env=process.env){
 const i=argv.indexOf('--theme'),eq=argv.find(a=>a.startsWith('--theme='));const n=(eq?eq.slice(8):i>0?argv[i+1]:env.T2S_THEME||'mono').toLowerCase();
 const t=THEMES[n];if(!t){console.error(`Unknown theme "${n}". Available: ${Object.keys(THEMES).join(', ')}`);process.exit(1);}
 const office=argv.includes('--office-fonts')||env.T2S_OFFICE_FONTS==='1';
 return{name:n,...t,fonts:office?{...t.fonts,head:t.fonts.office[0],body:t.fonts.office[1]}:t.fonts};}
module.exports={THEMES,pick};
if(require.main===module){const [,,c,n]=process.argv;if(c==='fonts'){const f=(THEMES[n]||THEMES.mono).fonts;console.log([...new Set([f.head,f.body])].join('\n'));}
 else Object.entries(THEMES).forEach(([k,t])=>console.log(k.padEnd(8),t.label));}
