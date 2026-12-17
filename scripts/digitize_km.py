#!/usr/bin/env python3
"""Read survival curves off a figure image and print checks against the published estimates.

Usage: digitize_km.py config.json out.json
config = {"image": "fig2.png",
  "panels": {"efs": {"x": [232,1028], "y": [80,549], "tmax": 66, "ymax": 100, "ymin": 0,
     "curves": {"a": {"rgb": [0,110,155]}, "b": {"rgb": [150,152,155], "tol": 22}},
     "ref": [50], "check": [24]}}}
x = pixel column of time 0 and of tmax; y = pixel row of ymax and of ymin (approximate, +/-6 px; refined on the axis ticks).
"a" is the experimental group. "ref" lists horizontal dashed lines to ignore. Pixel values are in the image's own size.
The bottom edge of the line is used, so censoring ticks above it do no harm.
Where a curve is hidden under the other, it follows the visible one until they separate.
"""
import sys,json,numpy as np
from PIL import Image
cfg=json.load(open(sys.argv[1]));img=np.asarray(Image.open(cfg["image"]).convert("RGB")).astype(int);dark=img.sum(2)<230
grp=lambda v:[float(q.mean()) for q in np.split(v,np.where(np.diff(v)>1)[0]+1)] if len(v) else []
def refine(approx,found):
    out=[]
    for a in approx:
        c=[f for f in found if abs(f-a)<=8]
        out.append(min(c,key=lambda f:abs(f-a)) if c else float(a))
    return out
res={}
for name,P in cfg["panels"].items():
    (x0,x1),(yt,yb)=P["x"],P["y"];s=max(6,round((x1-x0)/130))
    X0,X1=refine((x0,x1),grp(np.where(dark[min(yb+s+3,img.shape[0]-1),:])[0]));Y1,Y0=refine((yt,yb),grp(np.where(dark[:,max(x0-s-2,0)])[0]))
    ymax,ymin=P.get("ymax",100),P.get("ymin",0);tmax=P["tmax"];top,bot=int(Y1)-5,int(Y0)-7;row=lambda v:Y0-(v-ymin)/(ymax-ymin)*(Y0-Y1);out={}
    print(f"[{name}] axis x {X0:.0f}-{X1:.0f}, y {Y1:.0f}-{Y0:.0f}")
    for k,c in P["curves"].items():
        rgb=np.array(c["rgb"]);m=np.abs(img[top:bot]-rgb).max(2)<=c.get("tol",40);d={};th=[]
        for x in range(int(X0)+4,int(X1)-3):
            idx=np.where(m[:,x])[0]
            if not len(idx):continue
            runs=[q for q in np.split(idx,np.where(np.diff(idx)>1)[0]+1) if len(q)>=3]
            runs=[q for q in runs if not any(abs(q.mean()+top-row(r))<3.5 and len(q)<=6 for r in P.get("ref",[]))]
            if runs:d[x]=runs[-1].max()+top;th.append(len(runs[-1]))
        if not d:sys.exit(f"{name}/{k}: colour {list(rgb)} not found; sample the curve colour again")
        q=sorted(d);unit=(Y0-Y1)/100
        for u,v in zip(q,q[1:]):      # a legend swatch or label after a gap is not the curve
            if v-u>6 and abs(d[v]-d[u])>8*unit:
                for x in [x for x in q if x>=v]:d.pop(x)
                print(f"  {k}: ignored same-colour marks from pixel column {v} onward");break
        t=np.percentile(th,20);val=lambda p:ymax-(p-(t-1)/2-Y1)/(Y0-Y1)*(ymax-ymin);xs=sorted(d);pts=[[0,float(ymax)]];cur=float(ymax)
        for i,x in enumerate(xs):
            v=val(d[x])
            if v<cur-.12 and max(val(d[q]) for q in xs[i:i+4])<cur-.1:
                cur=float(v);pts.append([round(max(0,(x-X0)/(X1-X0)*tmax),3),round(cur,2)])
        if len(pts)>1 and pts[1][0]<tmax*.01 and ymax-pts[1][1]>3:pts[1][0]=0   # vertical fall at time 0
        out[k]={"p":pts,"end":round((xs[-1]-X0)/(X1-X0)*tmax,2)}
    ks=list(out)
    if len(ks)==2:
        for k,o in (ks,ks[::-1]):
            f=out[k]["p"][1] if len(out[k]["p"])>1 else None
            if f and f[0]>tmax*.01 and ymax-f[1]>2:
                out[k]["p"]=[q for q in out[o]["p"] if q[0]<f[0] and q[1]>f[1]]+out[k]["p"][1:];print(f"  {k}: hidden until t={f[0]:.1f}; follows {o} before that")
    for k,o in out.items():
        at=lambda q:[v for u,v in o["p"] if u<=q][-1];half=(ymax if ymax==100 else 100)/2;med=next((round(u,1) for u,v in o["p"] if v<half),None)
        print(f"  {k}: end {o['end']:.1f}, median {med}, "+", ".join(f"t={q}: {at(q):.1f}" for q in P.get("check",[])))
    res[name]=out
json.dump(res,open(sys.argv[2],"w"));print("wrote",sys.argv[2],"- compare every value above with the paper before using it")
