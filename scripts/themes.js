// Deck themes. Select with --theme <name> or T2S_THEME=<name>. Default: mono.
// --font "Name" changes the typeface in any theme.
// Colours: key = experimental group and key finding; ctl = control group. Journal colours come from ggsci (https://nanx.me/ggsci/), except JCO, which was measured.
// Table, flow, curve and forest rules were measured on published articles; see references/themes.md for the source of every element.
const base={fonts:{head:'Arial',body:'Arial',svg:'Inter',office:['Arial','Arial']},titleBold:true,
 key:'006F78',ctl:'999999',ctlText:'555555',ctlFill:'FFFFFF',ctlOn:'111111',ctlEdge:'111111',ink:'111111',gray:'555555',foot:'777777',mid:'999999',track:'DCDCDC',card:'FFFFFF',cardEdge:'111111',axis:'111111',band:'FFFFFF',hair:'999999',rule:'111111',
 square:false,grid:false,stripe:null,proportion:false,riskInColor:false,panel:'band',table:'rule',atRisk:['No. at risk',true],forest:{rows:'group',mark:'square',overall:'square',cap:false,nul:'solid',color:'key',whisker:'ink',groupBold:true,arrows:false},favors:g=>'Favors '+g,fmt:s=>s};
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
 jco:journal({label:'Journal of Clinical Oncology style',fonts:{head:'Roboto',body:'Roboto',svg:'Roboto',office:['Arial','Arial']},
  key:'0077A9',ctl:'AB1E2F',axis:'111111',track:'E8EAE9',stripe:'D0D2D1',card:'D3DFED',cardEdge:null,band:'E3E0E1',hair:'211E1F',rule:'211E1F',table:'jco',proportion:true,riskInColor:true,panel:'rules',
  forest:{rows:'stripe',mark:'circle',overall:'circle',cap:true,color:'key',whisker:'key',groupBold:true,arrows:true}}),
};
const fail=m=>{console.error(m);process.exit(1);};
function arg(argv,k){const i=argv.indexOf('--'+k),e=argv.find(a=>a.startsWith(`--${k}=`)),v=e?e.slice(k.length+3):i>0?argv[i+1]:undefined;if((e||i>0)&&(!v||v.startsWith('--')))fail(`--${k} needs a value`);return v;}
function pick(argv=process.argv,env=process.env){
 const n=(arg(argv,'theme')||env.T2S_THEME||'mono').toLowerCase();const font=arg(argv,'font')||env.T2S_FONT;if(font&&!/^[\w .-]+$/.test(font))fail(`Not a font name: ${font}`);
 const t=Object.hasOwn(THEMES,n)?THEMES[n]:fail(`Unknown theme "${n}". Available: ${Object.keys(THEMES).join(', ')}`);
 const office=argv.includes('--office-fonts')||env.T2S_OFFICE_FONTS==='1';
 return{name:n,...t,fonts:font?{...t.fonts,head:font,body:font,svg:font}:office?{...t.fonts,head:t.fonts.office[0],body:t.fonts.office[1]}:t.fonts};}
module.exports={THEMES,pick};
if(require.main===module){const [,,c,n]=process.argv;if(c==='fonts'){const f=(THEMES[n]||THEMES.mono).fonts;console.log([...new Set([f.head,f.body])].join('\n'));}
 else Object.entries(THEMES).forEach(([k,t])=>console.log(k.padEnd(8),t.label));}
