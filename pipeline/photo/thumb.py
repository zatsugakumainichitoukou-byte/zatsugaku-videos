#!/usr/bin/env python3
"""サムネ（1280x720）: thumb.py 元画像 出力.jpg "1行目|2行目…" [小さい文字] [--dx .15 絵を右へずらす割合] [--zoom 1.1] [--big 2 大きくする行]"""
import sys,argparse,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
p=argparse.ArgumentParser();p.add_argument('src');p.add_argument('out');p.add_argument('text');p.add_argument('sub',nargs='?',default='')
p.add_argument('--dx',type=float,default=.0);p.add_argument('--zoom',type=float,default=1.0);p.add_argument('--big',type=int,default=2);p.add_argument('--shade',type=float,default=.42);a=p.parse_args()
W,H=1280,720;I=cv2.imread(a.src,-1);I=(I>>8).astype('uint8') if I.dtype!='uint8' else I;I=I[...,:3];h,w=I.shape[:2];s=max(W/w,H/h)*a.zoom
M=np.float32([[s,0,W/2-w/2*s+a.dx*W],[0,s,H/2-h/2*s]]);I=cv2.warpAffine(I,M,(W,H),flags=cv2.INTER_CUBIC if s>1 else cv2.INTER_AREA,borderMode=cv2.BORDER_REFLECT_101)
g=np.linspace(a.shade,1.06 if a.shade<.6 else 1.0,W)[None,:,None];I=np.clip(((I/255.)**.92)*g*255,0,255).astype('uint8');im=Image.fromarray(I[...,::-1])
F='/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc';L=a.text.split('|');S=[];
for i,t in enumerate(L):
    z=230 if i+1==a.big else 118
    while ImageFont.truetype(F,z).getlength(t)>760:z-=4
    S.append(z)
tot=sum(z*1.18 for z in S)+(70 if a.sub else 0);y=(H-tot)/2-10;sh=Image.new('RGBA',(W,H));tx=Image.new('RGBA',(W,H));d=ImageDraw.Draw(sh);e=ImageDraw.Draw(tx)
for i,(t,z) in enumerate(zip(L,S)):
    f=ImageFont.truetype(F,z);d.text((56,y),t,font=f,fill=(0,0,0,255),stroke_width=10,stroke_fill=(0,0,0,255),anchor='la');e.text((56,y),t,font=f,fill=(255,214,92) if i+1==a.big else (255,255,255),stroke_width=3,stroke_fill=(20,14,8),anchor='la');y+=z*1.18+ (8 if i+1==a.big else 0)
if a.sub:f=ImageFont.truetype(F,46);d.text((60,y+14),a.sub,font=f,fill=(0,0,0,255),stroke_width=8,stroke_fill=(0,0,0,255));e.text((60,y+14),a.sub,font=f,fill=(255,255,255),stroke_width=1,stroke_fill=(20,14,8))
im=im.convert('RGBA');im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)));im.alpha_composite(tx);im.convert('RGB').save(a.out,quality=93)
