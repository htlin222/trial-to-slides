"""Make four static styles from a Google Fonts family folder. Usage: static_fonts.py <folder> <family> <out folder>"""
import sys,glob,os,shutil
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
src,fam,out=sys.argv[1:4];base=fam.replace(' ','')
for style,wt,it in (('Regular',400,0),('Bold',700,0),('Italic',400,1),('Bold Italic',700,1)):
    dst=os.path.join(out,f"{base}-{style.replace(' ','')}.ttf")
    static=glob.glob(os.path.join(src,f"*-{style.replace(' ','')}.ttf"))
    if static: shutil.copy(static[0],dst);continue
    var=[f for f in glob.glob(os.path.join(src,'*[[]*.ttf')) if ('Italic' in os.path.basename(f))==bool(it)]
    if not var: continue
    f=TTFont(var[0]);f=instancer.instantiateVariableFont(f,{a.axisTag:(wt if a.axisTag=='wght' else a.defaultValue) for a in f['fvar'].axes})
    n=f['name']
    for i in (16,17,21,22,25): n.removeNames(nameID=i)
    for i,v in ((1,fam),(2,style),(3,f'{base}-{style}'),(4,f'{fam} {style}' if style!='Regular' else fam),(6,f"{base}-{style.replace(' ','')}")): n.setName(v,i,3,1,0x409)
    if 'STAT' in f: del f['STAT']
    f['OS/2'].usWeightClass=wt;b=wt==700
    f['OS/2'].fsSelection=(f['OS/2'].fsSelection&~0b1100001)|(1 if it else 0)|(32 if b else 0)|(0 if it or b else 64)
    f['head'].macStyle=(1 if b else 0)|(2 if it else 0);f.save(dst)
